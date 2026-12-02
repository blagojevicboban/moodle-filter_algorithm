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
 * Follow the teacher: a teacher broadcasts an exercise live (the algorithm and the step of the run, at most once a
 * second while it changes, at once at each step), and the students of the page are offered to follow it. Following is
 * never automatic: the diagram then shows the teacher's algorithm and step, Take a copy keeps the algorithm as the
 * student's own copy and Stop following brings back the student's copy. Short web service calls and polling, so it
 * works on every host.
 *
 * @module     filter_algorithm/live
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Ajax from 'core/ajax';
import {getStrings} from 'core/str';

/** Milliseconds between the polls of a student: looking for a broadcast, following one; and after failures. */
export const POLL = 5000;
export const FOLLOW_POLL = 1500;
export const BACKOFF = [5000, 10000, 30000];

/** Milliseconds between the sends of the teacher while the algorithm changes, and the least between two sends. */
export const SEND = 1000;
export const MIN_GAP = 250;

const KEYS = ['livebroadcast', 'livebroadcaststop', 'livebadge', 'livefollowers', 'liveoffer', 'livefollow',
    'livefollowing', 'livetakecopy', 'livestop', 'livereconnecting', 'liveended'];
let strings = null;

/**
 * The strings of follow the teacher.
 *
 * @returns {Promise<Object<string, string>>}
 */
const loadStrings = async() => {
    if (!strings) {
        const values = await getStrings(KEYS.map((key) => ({key, component: 'filter_algorithm'})));
        strings = Object.fromEntries(KEYS.map((key, i) => [key, values[i]]));
    }
    return strings;
};

/**
 * Call a web service of the filter.
 *
 * @param {string} name without the prefix filter_algorithm_live_
 * @param {Object} args
 * @returns {Promise<Object>}
 */
const call = (name, args) => Ajax.call([{methodname: `filter_algorithm_live_${name}`, args}])[0];

/**
 * The delay of the next poll of a student after failures in a row.
 *
 * @param {number} failures
 * @param {boolean} following
 * @returns {number} milliseconds
 */
export const nextDelay = (failures, following) => {
    if (failures > 0) {
        return BACKOFF[Math.min(failures, BACKOFF.length) - 1];
    }
    return following ? FOLLOW_POLL : POLL;
};

/**
 * The position of a run as the server keeps it.
 *
 * @param {?Object} position
 * @returns {string} JSON, empty for none
 */
const packPosition = (position) => (position ? JSON.stringify(position) : '');

/**
 * Read the position back.
 *
 * @param {string} text
 * @returns {?Object}
 */
export const unpackPosition = (text) => {
    try {
        return text ? JSON.parse(text) : null;
    } catch (e) {
        return null;
    }
};

/**
 * The teacher's button Broadcast live and the badge with the followers.
 *
 * @param {Object} args
 * @param {HTMLElement} args.bar the element that receives the button and the badge
 * @param {Object} args.target {getState(), onChange(callback)} of the diagram
 * @param {number} args.contextid
 * @param {string} args.workkey
 */
export const broadcaster = async({bar, target, contextid, workkey}) => {
    const s = await loadStrings();
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'btn btn-secondary btn-sm filter_algorithm-live-toggle';
    toggle.textContent = s.livebroadcast;
    toggle.setAttribute('aria-pressed', 'false');
    const badge = document.createElement('span');
    badge.className = 'filter_algorithm-live-badge';
    badge.hidden = true;
    badge.setAttribute('role', 'status');
    bar.append(toggle, badge);
    let on = false;
    let sent = '';
    let timer = null;
    let last = 0;
    const send = async(force = false) => {
        // A fast run changes the step many times a second: a step goes at once, but not more than four times a second
        // (the timer sends the rest).
        if (!force && Date.now() - last < MIN_GAP) {
            return;
        }
        const state = target.getState();
        const args = {program: state.program, position: packPosition(state.position)};
        const key = JSON.stringify(args);
        if (!on || (!force && key === sent)) {
            return;
        }
        sent = key;
        last = Date.now();
        try {
            const result = await call('publish', {contextid, workkey, ...args, ended: false});
            badge.textContent = `${s.livebadge} · ${s.livefollowers.replace('{$a}', String(result.followers))}`;
        } catch (e) {
            sent = '';
        }
    };
    // A step is sent at once.
    target.onChange(() => send());
    const end = () => {
        const args = {contextid, workkey, program: '', position: '', ended: true};
        // Leaving the page: the end is sent with the page going away (sendBeacon), so followers stop at once.
        const url = `${M.cfg.wwwroot}/lib/ajax/service.php?sesskey=${M.cfg.sesskey}&info=filter_algorithm_live_publish`;
        const body = JSON.stringify([{index: 0, methodname: 'filter_algorithm_live_publish', args}]);
        if (!navigator.sendBeacon?.(url, new Blob([body], {type: 'application/json'}))) {
            call('publish', args).catch(() => null);
        }
    };
    toggle.addEventListener('click', () => {
        on = !on;
        toggle.setAttribute('aria-pressed', String(on));
        toggle.textContent = on ? s.livebroadcaststop : s.livebroadcast;
        toggle.classList.toggle('btn-danger', on);
        badge.hidden = !on;
        if (on) {
            badge.textContent = s.livebadge;
            sent = '';
            send(true);
            timer = setInterval(() => send(), SEND);
        } else {
            clearInterval(timer);
            end();
        }
    });
    window.addEventListener('pagehide', () => {
        if (on) {
            end();
        }
    });
};

/**
 * The students' side: polling for a broadcast of the exercise, the offer to follow it, and following.
 *
 * @param {Object} args
 * @param {HTMLElement} args.bar the element that receives the offer
 * @param {Object} args.target {editable, apply(program, position), stop(keep)} of the diagram
 * @param {number} args.contextid
 * @param {string} args.workkey
 */
export const follower = async({bar, target, contextid, workkey}) => {
    const s = await loadStrings();
    bar.className = 'filter_algorithm-live-bar alert alert-info py-1 px-2 mb-1';
    bar.setAttribute('role', 'status');
    bar.hidden = true;
    const text = document.createElement('span');
    const button = (label, action) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-sm btn-primary';
        b.textContent = label;
        b.addEventListener('click', action);
        return b;
    };
    const state = {seq: 0, following: false, failures: 0, teacher: '', timer: null};
    const followButton = button(s.livefollow, () => follow());
    const copyButton = button(s.livetakecopy, () => stop(true));
    const stopButton = button(s.livestop, () => stop(false));
    bar.append(text, followButton, copyButton, stopButton);
    const show = (live) => {
        bar.hidden = !live && !state.following;
        followButton.hidden = state.following;
        copyButton.hidden = !state.following || !target.editable;
        stopButton.hidden = !state.following;
        text.textContent = state.following ? s.livefollowing.replace('{$a}', state.teacher)
            : s.liveoffer.replace('{$a}', state.teacher);
    };
    const schedule = (delay) => {
        clearTimeout(state.timer);
        state.timer = setTimeout(poll, delay);
    };
    const follow = () => {
        state.following = true;
        state.seq = 0;
        show(true);
        schedule(0);
    };
    const stop = (keep) => {
        state.following = false;
        target.stop(keep);
        state.seq = 0;
        show(false);
        schedule(nextDelay(0, false));
    };
    const poll = async() => {
        if (document.hidden) {
            schedule(POLL);
            return;
        }
        try {
            const result = await call('get', {contextid, workkey, since: state.following ? state.seq : 0,
                following: state.following});
            state.failures = 0;
            if (!result.live) {
                const was = state.following;
                if (was) {
                    stop(false);
                }
                bar.hidden = !was;
                if (was) {
                    text.textContent = s.liveended;
                    [followButton, copyButton, stopButton].forEach((b) => {
                        b.hidden = true;
                    });
                    setTimeout(() => {
                        bar.hidden = true;
                    }, POLL);
                }
            } else {
                if (!result.unchanged) {
                    state.teacher = result.teacher;
                    if (state.following) {
                        state.seq = result.seq;
                        target.apply(result.program, unpackPosition(result.position));
                    }
                }
                show(true);
            }
        } catch (e) {
            state.failures++;
            if (!bar.hidden) {
                text.textContent = s.livereconnecting;
            }
        }
        schedule(nextDelay(state.failures, state.following));
    };
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            schedule(0);
        }
    });
    schedule(POLL);
};
