# Changelog

## 2.25.1 - 2026-12-30 (stable)

- **Lab tutor:** with local_labtutor 0.5.1 the tutor learns from the exercise whether the last run and the tests passed, and says why the AI is paused during a quiz.

## 2.25.0 - 2026-12-27 (stable)

- **Faster page loads:** uses `tiny_algorithm/codegenmeta` instead of eagerly loading the full code generator.
- **Translations & tests:** completed all 15 language packs (including live broadcast and privacy strings), added `tests/privacy/provider_test.php` and a baseline Behat test (`tests/behat/viewer.feature`).
- Requires tiny_algorithm 2.49.0.

## 2.24.0 - 2026-12-22 (stable)

- **Exercises with the teacher's choices:** the wrong blocks of a Parsons exercise and the chosen gaps of a fill-the-gaps exercise, made with *Make an exercise* of tiny_algorithm 2.48.0, are part of the exercise a reader gets. Requires tiny_algorithm 2.48.0.

## 2.23.0 - 2026-12-22 (stable)

- **Parsons and fill-the-gaps exercises on a page** (made in the tiny_algorithm dialog): the diagram opens as the exercise, with its own order or gaps for each reader, the same after a reload and on another device. *Check order* says how many blocks are in their place and marks the others; Run, the tests, Restore original, Class work and Follow the teacher work as for other exercises. Requires tiny_algorithm 2.47.0.

## 2.22.1 – 2026-12-13 (stable)

- **Tutor sees the failed tests:** the tutor now gets the number of passed tests and, for the first failed tests, the inputs,
  the expected and the actual output and the notes of the lab. Without AI it shows the same facts (for example
  `5: 15 ≠ 10`) under its generic hint.

## 2.22.0 – 2026-12-13 (stable)

- **The tutor (optional):** with the plugin local_labtutor installed and switched on, an exercise gets a tutor character
  (Tesla) above it. The student clicks Ask and gets a hint in three levels (a question, the place, what to change); the
  tutor sees the student's flowchart as pseudo-code, the exercise text and the last errors of the run and tests, and never
  gives the finished solution. Never in quizzes. Without local_labtutor nothing changes.

## 2.21.0 – 2026-12-02 (stable)

- **Follow the teacher:** a teacher with the capability filter/algorithm:broadcast (teachers and managers) gets a
  Broadcast live button above an exercise or a running diagram. While it is on, the students of the page are offered
  Follow the teacher: their diagram then shows the teacher's algorithm and the step of the teacher's run (the run is
  repeated with the same Random numbers and inputs). Following is never automatic; Take a copy keeps the teacher's
  algorithm as the student's own copy, and Stop following brings back the student's copy. The end of the broadcast
  ends following. In a course with separate groups a student follows only a teacher of their groups.
- Short web service calls and polling, so it works on every host: filter_algorithm_live_publish and
  filter_algorithm_live_get; the table filter_algorithm_live keeps one row per exercise and teacher while it lasts
  (removed when the broadcast ends, or by the daily task two hours after the last change).
- The privacy API describes the broadcasts; the daily task also removes copies of pages that no longer exist.
- Requires tiny_algorithm 2.32.0.

## 2.20.0 – 2026-11-17 (stable)

- **Twelve new languages:** German, French, Spanish, Italian, Portuguese, Polish, Croatian, Bosnian, Slovenian,
  Macedonian, Slovak and Czech (lang/de, fr, es, it, pt, pl, hr, bs, sl, mk, sk, cs), every string of the plugin. A
  language works once the site has its Moodle language pack. The translations were made with the help of AI and
  checked for the placeholders and HTML of every string; they will also be offered to AMOS (lang.moodle.org).
- Bosnian and Croatian start from the Serbian translation (ijekavian, Croatian words and infinitives).

## 2.19.0 – 2026-11-16 (stable)

- **The student's copy follows the student:** the copy of an exercise the server keeps (since 2.15) now also comes back
  to the student on another device or browser. With tiny_algorithm 2.19 the workspace asks for it when the page opens
  and uses the newer of the two copies (the one of this browser or the one of the server), says so with a short note,
  and never replaces a copy the student is editing. Restore original removes the copy everywhere.
- New web service filter_algorithm_get_my_work (AJAX, only the user's own copy, capability filter/algorithm:sharework).
- The copies are removed with their activity or course (observers of course_module_deleted and course_deleted).
- Privacy texts describe what the server keeps; PHPUnit tests/my_work_test.php; requires tiny_algorithm 2.19.0.

## 2.15.0 – 2026-11-11 (stable)

- **Class work:** in an exercise (Students can edit and test the algorithm), the copy a student changed is kept on the
  server too (table filter_algorithm_work, the last copy of each student for each exercise; removed when the student
  restores the original). The teacher gets a Class work button with the copies of the class: small diagrams with the
  name, the time and the result of the tests, refreshed every 10 seconds; a click shows one large to run on the
  projector, and the names can be hidden.
- Capabilities filter/algorithm:sharework (students) and filter/algorithm:viewclasswork (teachers, managers); in a
  course with separate groups a teacher who cannot access all groups sees only the students of their groups.
- Web services filter_algorithm_save_work and filter_algorithm_get_class_work (AJAX); the privacy API now describes,
  exports and deletes the copies.
- PHPUnit tests of the services, the groups and the privacy API; new strings in English, Serbian Latin and Serbian
  Cyrillic. Requires tiny_algorithm 2.15.0 (2026111514).

## 2.8.0 – 2026-11-10 (stable)

- **Code language of a course:** the local settings of the filter (Course, More, Filters, Algorithm viewer, Settings)
  choose the language of the generated code for a course, a category or an activity, may use it for every algorithm and
  may lock it for students. The viewer gets these settings from the page.
- Requires tiny_algorithm 2.8.0 (2026111507).

## 2.5.3 – 2026-11-09 (stable)

- **Comments switch** (with tiny_algorithm 2.5.3): diagrams with commented blocks can show all the comments at once,
  numbered, under the diagram.
- **One viewer per page:** the viewer module is loaded once per page, however many texts with algorithms the page has.
- **No leftover object URLs:** a diagram that is drawn again uses a data URI, so nothing stays in the browser's memory.
- Version number 2.5.3, the same as tiny_algorithm and qtype_algorithm. Requires tiny_algorithm 2.5.3 (2026111503),
  which also makes Run and Step fast with big arrays and limits strings and arrays.

## 2.5.1 – 2026-11-08 (stable)

- Requires tiny_algorithm 2.5.1 (2026111501).

## 2.5.0 – 2026-11-08 (stable)

- **Synchronized 2.5.0 release:** unified versioning and build alignment with tiny_algorithm and qtype_algorithm (build 2026111500).
- **Dependencies update:** requires tiny_algorithm 2.5.0 (2026111500).
- **Maintenance & QA:** rebuilt AMD modules with Moodle Grunt, validated copyright headers across all files.

## 2.2.0 – 2026-11-05 (stable)

- **Older diagrams get the current look:** algorithm images that are not interactive are drawn again from the model
  they store, so diagrams inserted before tiny_algorithm 2.1 show the arrows without being edited. The saved text
  is not changed; the viewer replaces only the picture in the page.

## 2.0.0 – 2026-11-02 (stable)

- With tiny_algorithm 2.0.0: diagrams stored only in their SVG (read with the classes `tiny_algorithm-image` /
  `tiny_algorithm-run`), matrices, function tests in the exercises. Diagrams from 1.x keep working.
- Requires `tiny_algorithm` 2.0.0 (2026110203).

## 1.2.0 – 2026-11-02 (stable)

- **Fixed: interactive diagrams in forum posts, assignment text and other cleaned content.** The filter also loads the viewer
  for images with the `tiny_algorithm-run` class, and the viewer reads the model and the options from the SVG file when the
  cleaning removed the `data-algorithm` attributes (diagrams inserted with tiny_algorithm 1.2.0).
- Lazy mount: a diagram is built when it comes near the screen (IntersectionObserver), so long pages open quickly.
- CSS class of the viewer host renamed to `tiny_algorithm-viewer-host`.
- PHPUnit test with a text cleaned by `purify_html`.
- Requires `tiny_algorithm` 1.2.0 (2026110201).

## 1.1.0 – 2026-11-01 (stable)

- With tiny_algorithm 1.1.0: error messages in the user's language, keyboard use of the student editor, the running block
  marked by its border too.
- `privacy:metadata` mentions the display settings and the student's copy that the browser keeps in its local storage.
- PHPUnit tests for `text_filter` (the text is unchanged; the viewer is loaded only for interactive diagrams).
- Screenshots in `docs/screenshots/`.
- Requires `tiny_algorithm` 1.1.0 (2026110100).

## 1.0.0 – 2026-10-31 (stable)

- **Stable release.**
- The viewer loads the widget texts from the language files of tiny_algorithm before it builds the diagrams, so they follow
  the user's language and can be translated in AMOS; the generated code is also available in C++, JavaScript and Pascal.
- `amd/src/viewer.js` has the Moodle GPL boilerplate (Fixes #1).
- Requires `tiny_algorithm` 1.0.0 (2026103100).

## 0.5.0 – 2026-10-28 (alpha)

- Diagrams with `data-algorithm-edit="1"` get the student workspace of `tiny_algorithm` 0.5.0: edit an own copy, run the
  teacher's tests, restore the original, full screen and (when allowed) show the solution.
- Requires `tiny_algorithm` 0.5.0 (2026102800).

## 0.4.0 – 2026-10-16 (alpha)

- Supports **Moodle 4.5 LTS** (`requires` lowered to 4.5, `supported` 4.5 – 5.3); tested on 4.5, 5.0 – 5.3.
- Moodle coding standard: phpcs, ESLint and stylelint report no problems; GitHub Actions (moodle-plugin-ci) added.
- New README and `description.html` for the Moodle plugins directory.
- **Serbian Cyrillic (sr_cr)** language files and UI strings; the UI picks Latin or Cyrillic from the Moodle language.

## 0.3.0 – 2026-10-17 (alpha)

- Variable watch panel and a code panel that can be hidden, both honouring the per-diagram options (`data-algorithm-code="0"`,
  `data-algorithm-watch="0"`).
- The styles are now part of `tiny_algorithm` (they belong to its runner module).

## 0.2.0 – 2026-10-16 (alpha)

- Shows the generated code (Python, C, Java, C#) next to the diagram with a language selector, Copy and a Code toggle button.
  Two-column layout on wide screens, stacked on narrow ones.

## 0.1.0 – 2026-10-16 (alpha)

- Replaces diagrams inserted with the **Interactive** option (`data-algorithm-run`) with a diagram that has Run / Step / Reset,
  a speed slider, zoom buttons and a console.
- Input blocks show an input field in the console.
- Wide diagrams start fitted to the available width.
- Runs entirely in the reader's browser.
- English and Serbian (Latin) strings.
