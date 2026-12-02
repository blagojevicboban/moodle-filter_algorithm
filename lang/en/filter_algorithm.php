<?php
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
 * Strings for component 'filter_algorithm', language 'en'.
 *
 * @package    filter_algorithm
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['algorithm:broadcast'] = 'Broadcast an exercise live for the students to follow';
$string['algorithm:sharework'] = 'Keep one\'s own copy of an exercise on the server (class view, other devices)';
$string['algorithm:viewclasswork'] = 'See the copies of an exercise the students changed (class view)';
$string['codeforce'] = 'Use this language for every algorithm, also those that chose another one';
$string['codelang'] = 'Code language';
$string['codelang_help'] = 'The programming language of the generated code in this course (or category, or activity). An algorithm that chose its own language keeps it, unless the next option is ticked. A student can change the language in the code panel unless it is locked; the choice is remembered in this course.';
$string['codelang_inherit'] = 'As set above (category or site)';
$string['codelock'] = 'Students cannot change the language';
$string['filtername'] = 'Algorithm viewer (Run / Step)';
$string['livebadge'] = 'Live';
$string['livebroadcast'] = 'Broadcast live';
$string['livebroadcaststop'] = 'Stop the broadcast';
$string['liveended'] = 'The broadcast ended.';
$string['livefollow'] = 'Follow the teacher';
$string['livefollowers'] = 'about {$a} following';
$string['livefollowing'] = 'Following {$a}: the diagram shows the teacher\'s algorithm and steps.';
$string['liveoffer'] = '{$a} is showing this exercise live.';
$string['livereconnecting'] = 'Reconnecting…';
$string['livestop'] = 'Stop following';
$string['livetakecopy'] = 'Take a copy';
$string['pluginname'] = 'Algorithm viewer (Run / Step)';
$string['privacy:metadata'] = 'The Algorithm viewer filter keeps the students\' changed copies of exercises on the server. The browser keeps a few display settings and, in editable diagrams, the student\'s own copy of the algorithm in its local storage.';
$string['privacy:metadata:live'] = 'The teacher\'s algorithm of an exercise while the teacher broadcasts it live (follow the teacher), removed when the broadcast ends or two hours later.';
$string['privacy:metadata:live:contextid'] = 'The page with the exercise';
$string['privacy:metadata:live:program'] = 'The teacher\'s algorithm';
$string['privacy:metadata:live:timemodified'] = 'The last change';
$string['privacy:metadata:live:userid'] = 'The teacher';
$string['privacy:metadata:work'] = 'The last copy of an exercise each student changed, so the teacher can see the work of the class while it is done and the student can continue on another device.';
$string['privacy:metadata:work:contextid'] = 'The page with the exercise.';
$string['privacy:metadata:work:program'] = 'The student\'s algorithm.';
$string['privacy:metadata:work:timemodified'] = 'When the copy was saved.';
$string['privacy:metadata:work:userid'] = 'The student.';
$string['privacy:path'] = 'Algorithm exercises';
$string['privacy:pathlive'] = 'Live broadcasts';
$string['taskcleanupwork'] = 'Delete old copies of Algorithm exercises';
