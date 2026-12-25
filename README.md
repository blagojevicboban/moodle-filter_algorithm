# Algorithm Viewer - Run / Step for Flowcharts (Moodle Filter)

**Website:** [Algorithm on CodeLab Edu](https://codelabedu.com/flowchart-algorithm-moodle) · [playground](https://codelabedu.com/play-algorithm) · [free question packs](https://codelabedu.com/packs)

[![Moodle Plugin CI](https://github.com/blagojevicboban/moodle-filter_algorithm/actions/workflows/ci.yml/badge.svg)](https://github.com/blagojevicboban/moodle-filter_algorithm/actions/workflows/ci.yml)
[![Moodle](https://img.shields.io/badge/Moodle-4.5%20to%205.3-orange.svg)](https://moodle.org)
[![PHP](https://img.shields.io/badge/PHP-8.2%2B-purple.svg)](https://php.net)
[![License](https://img.shields.io/badge/License-GPL%20v3-blue.svg)](LICENSE)

**Algorithm Viewer** is a Moodle text filter that makes flowcharts created with
[tiny_algorithm](https://github.com/blagojevicboban/moodle-tiny_algorithm) **interactive for readers**. Wherever the filtered
text is shown (a Page, course summary, forum post, quiz text…), the diagram gets **Run**, **Step** and **Reset** buttons.

> Status: **stable** (2.21).
>
> 🌐 **Live demo:** [demo.codelabedu.com](https://demo.codelabedu.com) (log in as a guest, or use `teacher` / `student` with password `Demo-2026`; reset every night)
>
> **Video:** [Algorithm for Moodle walkthrough](https://youtu.be/RA2PL18nB7o)

![Algorithm for Moodle interactive demo](docs/screenshots/hero.gif)

## ✨ Features

| Feature | Description |
|---------|-------------|
| ▶️ **Run / Step / Reset** | Run the whole algorithm or step one block at a time, the current block is highlighted |
| ⌨️ **Console with Input** | *Output* blocks print to a console, *Input* blocks show an input field |
| 💻 **Code Beside the Diagram** | Pseudo-code, Python, C, C++, Java, C#, JavaScript, TypeScript, PHP, Pascal, Visual Basic .NET, Go, Rust or Kotlin with a language selector and **Copy**; below the diagram on narrow pages; a **Text description** (pseudo-code) under the diagram |
| 🔍 **Variable Watch** | Value of every variable at the current step, changed values highlighted |
| 🐢 **Speed Slider** | Slow down to follow the logic, or speed up |
| 🔎 **Zoom** | **−**, **+**, **100%**, **Fit** or **Ctrl + mouse wheel**; wide diagrams start fitted |
| 🧳 **Runs in the Browser** | The algorithm runs in the browser; in an exercise a student's changed copy is kept in the browser and on the server, so it follows the student to another device (the newer copy wins) |
| ✍️ **Edit and Test** | When the teacher allows it: **Edit** an own copy, **Test** against the teacher's tests (✓ / ✗ with the differences), **Restore original**, **Full screen**, **Show solution** |
| 💬 **Forums and Assignments** | Also works where Moodle cleans the HTML (forum posts, assignment text…), for diagrams inserted with tiny_algorithm 1.2.0 or newer |
| 🚀 **Fast Pages** | A diagram is built only when it comes near the screen, so a page with many diagrams opens quickly |
| ✅ **Opt-in per Diagram** | Only diagrams inserted with **Interactive** are replaced; others stay normal images |
| 🌐 **Languages** | English, Serbian Latin and Serbian Cyrillic, German, French, Spanish, Italian, Portuguese, Polish, Croatian, Bosnian, Slovenian, Macedonian, Slovak and Czech |
| 🔒 **Privacy** | GDPR compliant: the Privacy API describes, exports and deletes the students' copies of exercises kept on the server; display settings stay in the browser |

## 🖼️ Screenshots

| | |
|---|---|
| **Page: Step, the current block, the branch taken and its line of code** | **Exercise: the student's own copy and the teacher's tests** |
| ![Page](docs/screenshots/reader-view.png) | ![Exercise](docs/screenshots/exercise.png) |
| ![Class work](docs/screenshots/class-work.png) | |

## 📋 Requirements

- **Moodle**: 4.5 LTS or newer (4.5, 5.0, 5.1, 5.2 and 5.3 tested)
- **PHP**: 8.2+
- **[tiny_algorithm](https://github.com/blagojevicboban/moodle-tiny_algorithm) 2.15.0+**: must be installed first (this filter reuses its
  `runner`, `render`, `model`, `interpreter` and `zoom` modules)

## 🚀 Installation

### Via Git
```bash
cd /path/to/moodle/public/filter          # Moodle 5.1+; use filter/ in the Moodle root before 5.1
git clone https://github.com/blagojevicboban/moodle-filter_algorithm.git algorithm
php admin/cli/upgrade.php
```

### Via Download
1. Install **tiny_algorithm** first
2. Download the [latest release](https://github.com/blagojevicboban/moodle-filter_algorithm/releases)
3. Extract to `filter/algorithm` (`public/filter/algorithm` in Moodle 5.1+)
4. Visit Site Administration → Notifications

Then go to **Site administration → Plugins → Filters → Manage filters** and set **Algorithm viewer (Run / Step)** to **On**.
It can be switched off for a single course or activity there as well. The compiled AMD module is included in `amd/build`.

## 📖 Usage

### For Teachers

1.  In the TinyMCE editor open a diagram with the **Algorithm** button (or double-click an existing one).
2.  Tick **Interactive** and click **Insert**, then save the page.
3.  To change an old diagram, open it again, tick the option and insert it again.
4.  For an exercise, tick **Students can edit and test the algorithm** and add tests (and optionally a starting template) in
    the dialog - see the `tiny_algorithm` README.

### For Students

1.  Open the page: the diagram has **Run / Step / Reset**, a speed slider, zoom buttons, a console and the generated code.
2.  Use **Code** and **Variables** to hide or show the panels (the choice is remembered).
3.  Type values into the console when an *Input* block asks for them.
4.  In an exercise, click **Edit** to change your copy, **Test** to run the teacher's tests, **Restore original** to start over.
    Your copy stays in this browser after a reload.

If the model cannot be read, the original image is left in place.

## 🔑 Permissions

The filter needs no capabilities and no settings. Who can create interactive diagrams is controlled by the editor plugin
(`tiny/algorithm:viewplugin`).

## 🛠️ Development

```bash
# Rebuild the AMD module after changing amd/src/viewer.js (from the Moodle root)
npx grunt amd --root=public/filter/algorithm
```

## 📁 Structure

```
filter/algorithm/
├── amd/
│   ├── src/          # viewer.js
│   └── build/        # Compiled module
├── classes/          # text_filter, privacy provider
├── lang/             # en, sr_lt, sr_cr and 12 more
├── styles.css
└── version.php       # Plugin metadata
```

## 🌍 Languages

- 🇬🇧 English
- 🇷🇸 Srpski (Serbian, Latin: sr_lt)
- 🇷🇸 Српски (Serbian, Cyrillic: sr_cr)
- 🇩🇪 Deutsch (de), 🇫🇷 Français (fr), 🇪🇸 Español (es), 🇮🇹 Italiano (it), 🇵🇹 Português (pt), 🇵🇱 Polski (pl)
- 🇭🇷 Hrvatski (hr), 🇧🇦 Bosanski (bs), 🇸🇮 Slovenščina (sl), 🇲🇰 Македонски (mk), 🇸🇰 Slovenčina (sk), 🇨🇿 Čeština (cs)

The twelve translations of 2.23 were made with the help of AI and checked for the Moodle placeholders; corrections are
welcome as issues or on [AMOS](https://lang.moodle.org).

## 📝 Changelog

See [CHANGELOG.md](CHANGELOG.md).

## 📄 License

GNU GPL v3 or later - see [LICENSE](LICENSE).

## 👤 Author

**Boban Blagojević**  
[GitHub](https://github.com/blagojevicboban)

## 🙏 Credits

- [tiny_algorithm](https://github.com/blagojevicboban/moodle-tiny_algorithm) - the editor and runner this filter builds on
- [Flowgorithm](https://www.flowgorithm.org/) - the flowchart style that inspired the project

---

Made with ❤️ for teaching programming

## Class work (2.15)

In an exercise, students' changed copies are kept on the server (the last copy of each student). Teachers with
`filter/algorithm:viewclasswork` get a **Class work** button: the copies of the class as small diagrams with their test
results, refreshed every 10 seconds; a click shows one large on the projector, and the names can be hidden. Students
need `filter/algorithm:sharework` (given to the student role). In separate groups, a teacher sees only their groups.

## The copy follows the student (2.19)

When a student opens an exercise, the workspace (tiny_algorithm 2.19) also asks the server for the student's copy and
uses the newer one: a copy changed at school continues at home. A copy that is being edited is never replaced, and
**Restore original** removes the copy in the browser and on the server. Without `filter/algorithm:sharework` the copy
stays in the browser only. The copies are deleted with their activity or course.

## Follow the teacher (2.21)

Teachers with `filter/algorithm:broadcast` (teacher, editing teacher and manager roles) get a **Broadcast live** button
above an exercise or a running diagram. While it is on, the other users of the page are offered **Follow the teacher**:
their diagram shows the teacher's algorithm and the step of the teacher's run. Following is never automatic; **Take a
copy** keeps the algorithm as the student's own copy and **Stop following** brings back the student's copy. It uses
short web service calls and polling (no extra server). In separate groups a student follows only a teacher of their
groups. Requires tiny_algorithm 2.32.0.

## Support the project

This plugin is free and open source, and every feature in it stays free. If it is useful in your teaching, you can support its development:

- [Sponsor on GitHub](https://github.com/sponsors/blagojevicboban)
- [Donate via PayPal](https://paypal.me/blagojevicboban)

A donation is voluntary. It does not unlock features or buy support. Bug reports and ideas are just as welcome in the issue tracker of this repository.
