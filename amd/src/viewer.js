// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Replaces interactive algorithm images with a diagram that can be run and stepped through,
 * or, when the teacher allowed it, with a workspace where students edit and test their own copy.
 *
 * @module filter_algorithm/viewer
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {restoreAttributes} from 'tiny_algorithm/embed';
import {buildExercise, exerciseAttribute, exerciseOf, parseChoices, seedFor} from 'tiny_algorithm/exercise-lazy';
import {deserialize} from 'tiny_algorithm/model';
import {AlgorithmRunner} from 'tiny_algorithm/runner';
import {renderProgram} from 'tiny_algorithm/render';
import {AlgorithmWorkspace} from 'tiny_algorithm/workspace';
import {pseudoText} from 'tiny_algorithm/codegenmeta';
import {deserializeTests} from 'tiny_algorithm/tests';
import {load as loadStrings} from 'tiny_algorithm/langstrings';
import {eventTypes} from 'core_filters/events';
import Ajax from 'core/ajax';
import {broadcaster, follower} from 'filter_algorithm/live';

// The class marks images whose attributes were removed by Moodle's HTML cleaning; they are read back from the SVG file.
const SELECTOR = 'img[data-algorithm][data-algorithm-run], img.tiny_algorithm-run';
// Images that are not interactive are drawn again from their model, so older diagrams get the current look (arrows).
const STATIC = 'img[data-algorithm]:not([data-algorithm-run]), img.tiny_algorithm-image:not(.tiny_algorithm-run)';
// Diagrams are built when they come near the screen, so a page with many of them opens quickly.
const MARGIN = '300px';
const seen = new WeakSet();
let initialised = false;
let observer = null;
// Code languages of the site and the course (tiny_algorithm/codelang).
let codeConfig = {};
// The class view: the context of the page, whether the user sends their copies and whether they see the class.
let work = {contextid: 0, share: false, view: false, broadcast: false, follow: false, userid: 0};
// The tutor character (local_labtutor): its settings, or null when it is off on this page.
let tutor = null;

/**
 * Send the student's copy of an exercise to the class view.
 *
 * @param {string} workkey which exercise
 * @param {string} program the copy (JSON), '' when it is back to the original
 * @returns {Promise}
 */
const shareWork = (workkey, program) => Ajax.call([{methodname: 'filter_algorithm_save_work',
    args: {contextid: work.contextid, workkey, program}}])[0];

/**
 * The student's own copy of an exercise as the server keeps it (another device may have changed it).
 *
 * @param {string} workkey which exercise
 * @returns {Promise<{program: string, timemodified: number}>}
 */
const loadMine = (workkey) => Ajax.call([{methodname: 'filter_algorithm_get_my_work',
    args: {contextid: work.contextid, workkey}}])[0];

/**
 * The copies of an exercise the class changed.
 *
 * @param {string} workkey which exercise
 * @returns {Promise<Array>}
 */
const loadClass = (workkey) => Ajax.call([{methodname: 'filter_algorithm_get_class_work',
    args: {contextid: work.contextid, workkey}}])[0].then((r) => r.copies);

/**
 * A key that tells the exercise apart on the page, the same for the teacher and the students (a hash of its model).
 *
 * @param {string} text the model of the exercise
 * @returns {string}
 */
const liveKey = (text) => {
    let h = 7;
    for (let i = 0; i < text.length; i++) {
        h = (h * 31 + text.charCodeAt(i)) % 4294967296;
    }
    return `l${h.toString(16)}`;
};

/**
 * What follow the teacher needs of a plain diagram: the step of the run.
 *
 * @param {AlgorithmRunner} runner
 * @returns {Object}
 */
const runnerTarget = (runner) => ({
    editable: false,
    getState: () => ({program: '', position: runner.position()}),
    onChange: (callback) => {
        runner.onPosition = callback;
    },
    apply: (program, position) => runner.follow(position),
    stop: () => runner.reset(),
});

/**
 * Follow the teacher (filter_algorithm/live): the teacher's button Broadcast live, or the students' offer to follow.
 *
 * @param {HTMLElement} host the diagram
 * @param {Object} target the diagram as follow the teacher sees it
 * @param {string} model the model of the exercise
 */
const liveFor = (host, target, model) => {
    if (!work.contextid || (!work.broadcast && !work.follow)) {
        return;
    }
    const wsBar = host.querySelector('.tiny_algorithm-ws-bar');
    const bar = document.createElement(wsBar ? 'span' : 'div');
    bar.className = 'filter_algorithm-live';
    if (wsBar) {
        wsBar.append(bar);
    } else {
        host.prepend(bar);
    }
    const args = {bar, target, contextid: work.contextid, workkey: liveKey(model)};
    if (work.broadcast) {
        broadcaster(args);
    } else {
        follower(args);
    }
};

/**
 * Collect up to three text blocks right before an element, stopping at another algorithm exercise.
 *
 * @param {HTMLElement} node
 * @returns {string[]}
 */
const prevTaskBlocks = (node) => {
    const parts = [];
    for (let el = node.previousElementSibling; el && parts.length < 3; el = el.previousElementSibling) {
        if (el.matches('.tiny_algorithm-viewer-host') || el.querySelector('.tiny_algorithm-viewer-host')) {
            break;
        }
        if (el.matches('p, h1, h2, h3, h4, ul, ol')) {
            const text = el.textContent.trim();
            if (text) {
                parts.unshift(text);
            }
        }
    }
    return parts;
};

/**
 * The exercise text for the tutor: explicit data-algorithm-task attribute if present, otherwise up to three text blocks
 * before the diagram (stepping out of a single-exercise wrapper paragraph/div such as TinyMCE's <p><img></p>).
 *
 * @param {HTMLElement} host
 * @param {string} [explicitTask]
 * @returns {string}
 */
const taskText = (host, explicitTask = '') => {
    if (explicitTask && explicitTask.trim()) {
        return explicitTask.trim().slice(0, 1500);
    }
    let parts = prevTaskBlocks(host);
    if (!parts.length && host.parentElement && host.parentElement.matches('p, div') &&
            host.parentElement.querySelectorAll('.tiny_algorithm-viewer-host').length === 1) {
        parts = prevTaskBlocks(host.parentElement);
    }
    return parts.join('\n').slice(0, 1500);
};

/**
 * The tests the student has run, as the lab shows them: the pass or fail mark, the inputs, both outputs and the notes of
 * the lab (the first wrong line, the block that wrote it, the values before it).
 *
 * @param {HTMLElement} host
 * @returns {{pass: number, total: number, failed: Object[]}}
 */
const testState = (host) => {
    const rows = [...host.querySelectorAll('li.tiny_algorithm-test')]
        .filter((row) => row.querySelector('.tiny_algorithm-test-mark'));
    const failed = rows.filter((row) => row.querySelector('.tiny_algorithm-test-mark.tiny_algorithm-fail')).map((row) => {
        const outs = [...row.querySelectorAll('.tiny_algorithm-test-out')].map((e) => e.textContent.trim());
        const inputs = row.querySelector('.tiny_algorithm-test-inputs');
        return {
            inputs: inputs ? inputs.textContent.trim() : '',
            expected: outs[0] || '',
            actual: outs[1] || '',
            notes: [...row.querySelectorAll('.tiny_algorithm-error, .tiny_algorithm-test-note')]
                .map((e) => e.textContent.trim()).filter(Boolean),
        };
    });
    return {pass: rows.length - failed.length, total: rows.length, failed};
};

/**
 * The last error of a run outside the tests, if any.
 *
 * @param {HTMLElement} host
 * @returns {string}
 */
const runError = (host) => {
    const errors = [...host.querySelectorAll('.tiny_algorithm-error')].filter((e) => !e.closest('li.tiny_algorithm-test'));
    return errors.length ? errors[errors.length - 1].textContent.trim() : '';
};

/**
 * What the lab said last, for the prompt of the tutor: the error of a run and the failed tests with inputs, expected
 * and actual output and the notes of the lab, as the student sees them.
 *
 * @param {HTMLElement} host
 * @returns {string}
 */
const problemText = (host) => {
    const lines = [runError(host)].filter(Boolean);
    const state = testState(host);
    if (state.total) {
        lines.push(`Tests passed: ${state.pass} of ${state.total}`);
    }
    state.failed.slice(0, 2).forEach((t, i) => {
        lines.push(`Failed test ${i + 1}: input ${t.inputs || '(none)'}`, `Expected output: ${t.expected}`,
            `Actual output: ${t.actual || '(nothing)'}`, ...t.notes.slice(0, 3));
    });
    return lines.join('\n');
};

/**
 * Build a compact DOM block for the rule-based hints of the tutor (no AI needed): a run error, the result of the
 * checks, and for the first failed test its input, both outputs and the notes of the lab.
 *
 * @param {HTMLElement} host
 * @returns {?HTMLElement}
 */
const explainProblem = (host) => {
    const box = document.createElement('div');
    const add = (text) => {
        const p = document.createElement('div');
        p.textContent = text;
        box.append(p);
    };
    const error = runError(host);
    if (error) {
        add(error);
    }
    const state = testState(host);
    if (state.total) {
        add(`${state.pass} / ${state.total}`);
    }
    const first = state.failed[0];
    if (first) {
        const flat = (text) => text.replace(/\s+/g, ' ');
        add(`${first.inputs}: ${flat(first.expected)} \u2260 ${flat(first.actual) || '-'}`);
        first.notes.slice(0, 3).forEach(add);
    }
    return box.childElementCount ? box : null;
};

/**
 * Outcome of the last run or tests: 'error', 'ok', or '' when nothing has been run yet or the algorithm has changed since
 * the tests.
 *
 * @param {HTMLElement} host
 * @returns {string}
 */
const outcomeOf = (host) => {
    if (runError(host)) {
        return 'error';
    }
    const state = testState(host);
    if (state.total && !host.querySelector('.tiny_algorithm-tests-stale')) {
        return state.failed.length ? 'error' : 'ok';
    }
    return '';
};

/**
 * Add the tutor character to an exercise, when the site has local_labtutor and it is on for this page. The tutor gets the
 * student's flowchart as pseudo-code and answers with hints, never with the solution.
 *
 * @param {HTMLElement} host the exercise
 * @param {AlgorithmWorkspace} workspace
 * @param {string} [explicitTask] optional task text from data-algorithm-task
 */
const addTutor = async(host, workspace, explicitTask = '') => {
    if (!tutor) {
        return;
    }
    try {
        const {mount: mountTutor} = await import('local_labtutor/avatar');
        await mountTutor(host, {
            contextid: tutor.contextid,
            kind: 'algorithm',
            name: tutor.name,
            ai: tutor.ai,
            openquiz: tutor.openquiz || '',
            speech: Boolean(tutor.speech),
            speechlang: tutor.speechlang || '',
            lang: () => '',
            getTask: () => taskText(host, explicitTask),
            getWork: () => {
                const p = workspace.current();
                const hasBlocks = (p.functions || []).some((f) => f.body && f.body.length > 0);
                return hasBlocks ? pseudoText(p) : '';
            },
            getProblem: () => problemText(host),
            getOutcome: () => outcomeOf(host),
            explain: () => explainProblem(host),
            first: true,
        });
    } catch (e) {
        // The tutor is an extra: without its module the exercise works as before.
    }
};

/**
 * What the reader starts from: the algorithm of the page or, for a Parsons or fill-the-gaps exercise, one made from the
 * solution, the same for a reader every time.
 *
 * @param {HTMLImageElement} img
 * @param {Object} program the algorithm of the image
 * @param {?Object} solution
 * @returns {{starter: Object, exercise: ?Object, key: ?string}}
 */
const startOf = (img, program, solution) => {
    const exercise = solution ? exerciseOf(img.classList) : null;
    if (!exercise) {
        return {starter: program, exercise: null, key: null};
    }
    const source = img.getAttribute('data-algorithm-solution');
    // The wrong blocks and the gaps the teacher chose.
    const choices = img.getAttribute(exerciseAttribute) || '';
    const starter = buildExercise(solution, {...exercise, ...parseChoices(choices)}, seedFor(`${work.userid}:${source}`));
    return {starter, exercise, key: JSON.stringify([exercise.kind, exercise.gaps, source, ...(choices ? [choices] : [])])};
};

/**
 * Replace an algorithm image with its interactive diagram.
 *
 * @param {HTMLImageElement} img
 */
const show = async(img) => {
    if (!img.isConnected || !(await restoreAttributes(img)) || !img.hasAttribute('data-algorithm-run')) {
        return;
    }
    let program;
    try {
        program = deserialize(img.getAttribute('data-algorithm'));
    } catch (e) {
        return; // Leave the static image in place when the model cannot be read.
    }
    const host = document.createElement('div');
    host.className = 'tiny_algorithm-viewer-host';
    img.replaceWith(host);
    const opts = {
        lang: document.documentElement.lang,
        showCode: img.getAttribute('data-algorithm-code') !== '0',
        showWatch: img.getAttribute('data-algorithm-watch') !== '0',
        codeConfig,
    };
    if (img.getAttribute('data-algorithm-edit') !== '1') {
        const runner = new AlgorithmRunner(host, program, opts);
        liveFor(host, runnerTarget(runner), img.getAttribute('data-algorithm'));
        return;
    }
    let solution = null;
    try {
        const text = img.getAttribute('data-algorithm-solution');
        solution = text ? deserialize(text) : null;
    } catch (e) {
        solution = null; // A broken solution only hides the Show solution button.
    }
    const workspace = new AlgorithmWorkspace(host, {
        ...opts,
        ...startOf(img, program, solution),
        solution,
        tests: deserializeTests(img.getAttribute('data-algorithm-tests')),
        showSolution: img.getAttribute('data-algorithm-showsolution') === '1',
        scope: (window.M && window.M.cfg && window.M.cfg.contextid) || '',
        share: work.share && work.contextid ? shareWork : null,
        loadClass: work.view && work.contextid ? loadClass : null,
        loadMine: work.share && work.contextid ? loadMine : null,
    });
    liveFor(host, workspace.liveTarget(), img.getAttribute('data-algorithm'));
    addTutor(host, workspace, img.getAttribute('data-algorithm-task') || '');
};

/**
 * Draw a static algorithm image again from the model it stores.
 *
 * @param {HTMLImageElement} img
 */
const redraw = async(img) => {
    if (!img.isConnected || !(await restoreAttributes(img))) {
        return;
    }
    if (img.hasAttribute('data-algorithm-run')) {
        show(img); // The SVG says the diagram is interactive after all.
        return;
    }
    try {
        const svg = renderProgram(deserialize(img.getAttribute('data-algorithm')));
        // A data URI needs no clean-up (an object URL would stay in memory as long as the page is open).
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    } catch (e) {
        // Keep the saved picture when the model cannot be drawn.
    }
};

const handle = (img) => (img.matches(SELECTOR) ? show(img) : redraw(img));

const mount = (root) => {
    if (!root || !root.querySelectorAll) {
        return;
    }
    if (!observer && 'IntersectionObserver' in window) {
        observer = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach((e) => {
            observer.unobserve(e.target);
            handle(e.target);
        }), {rootMargin: MARGIN});
    }
    const all = `${SELECTOR}, ${STATIC}`;
    const images = root.matches && root.matches(all) ? [root] : [...root.querySelectorAll(all)];
    images.filter((img) => !seen.has(img)).forEach((img) => {
        seen.add(img);
        if (observer) {
            observer.observe(img);
        } else {
            handle(img);
        }
    });
};

/**
 * Start the viewer on the page.
 *
 * @param {Object} [config] code languages of the site and the course
 * @param {Object} [classWork] the class view and follow the teacher: {contextid, share, view, broadcast, follow, userid}
 * @param {?Object} [tutorConfig] the tutor character of local_labtutor: {contextid, name, ai}, null when it is off
 */
export const init = async(config = {}, classWork = {}, tutorConfig = null) => {
    codeConfig = config || {};
    tutor = tutorConfig || null;
    work = {...work, ...(classWork || {})};
    await loadStrings();
    mount(document);
    if (!initialised) {
        initialised = true;
        document.addEventListener(eventTypes.filterContentUpdated, (e) => {
            Array.from((e.detail && e.detail.nodes) || []).forEach(mount);
        });
    }
};
