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
import {deserialize} from 'tiny_algorithm/model';
import {AlgorithmRunner} from 'tiny_algorithm/runner';
import {renderProgram} from 'tiny_algorithm/render';
import {AlgorithmWorkspace} from 'tiny_algorithm/workspace';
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
let work = {contextid: 0, share: false, view: false, broadcast: false, follow: false};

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
    const bar = document.createElement('div');
    bar.className = 'filter_algorithm-live';
    host.prepend(bar);
    const args = {bar, target, contextid: work.contextid, workkey: liveKey(model)};
    if (work.broadcast) {
        broadcaster(args);
    } else {
        follower(args);
    }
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
        starter: program,
        solution,
        tests: deserializeTests(img.getAttribute('data-algorithm-tests')),
        showSolution: img.getAttribute('data-algorithm-showsolution') === '1',
        scope: (window.M && window.M.cfg && window.M.cfg.contextid) || '',
        share: work.share && work.contextid ? shareWork : null,
        loadClass: work.view && work.contextid ? loadClass : null,
        loadMine: work.share && work.contextid ? loadMine : null,
    });
    liveFor(host, workspace.liveTarget(), img.getAttribute('data-algorithm'));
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
 * @param {Object} [classWork] the class view and follow the teacher: {contextid, share, view, broadcast, follow}
 */
export const init = async(config = {}, classWork = {}) => {
    codeConfig = config || {};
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
