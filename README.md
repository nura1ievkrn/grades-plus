# Grades+

Unofficial browser extension for the **Platonus** gradebook at L.N. Gumilyov Eurasian National University. Not affiliated with Platonus or the university.
It shows how many exam points you need for each grade, forecasts your admission rating and tells you whether you can keep your stipend.

> Қазақша сипаттама төменде.

![Grades+ forecast](docs/screenshot-high-stipend.png)

![Grades+ session check](docs/screenshot-session.png)

## Features

- **Exam targets.** For every subject: the guaranteed exam score for A, A−, B+ … D, plus the borderline score that works only if Platonus rounds in your favour.
- **Stipend radar.** Pick a goal (stipend 70+ or high stipend 90+) and see which subjects are safe, which need attention and which one is the riskiest.
- **Cost of a single mark.** Finds your low marks and absences and shows how much each one costs you in admission points and in the exam score you need.
- **Honest TK2 forecast.** Platonus counts lessons that have not happened yet as 0. Grades+ shows both the current value and the end-of-semester forecast.
- **Midterm source.** Some teachers set the midterm (РК2) from current control: the CC2 total or the CC2 of one lesson type (e.g. self-study). Pick the source per subject; the choice is remembered.
- **New marks since your last visit** are highlighted in the gradebook.
- **Absences** (`ж`, `н`, `n`, `нб`) are counted as 0, exactly like Platonus does.
- **Session results.** After the session, every subject shows the Grades+ calculation next to the real Platonus grade, with a ✓ when they match.
- **Three languages.** Kazakh, Russian and English, detected from Platonus and switchable in the panel.

## Formulas

All formulas were verified against real gradebooks: the current semester (5 subjects, 17 lesson rows, ±0.01) and a finished semester (7 of 7 final grades match exactly).

| Value | Formula |
|---|---|
| Current control (per lesson type) | sum of marks / number of counted lessons (`е.а.` excluded, empty and absence = 0) |
| ТК ОБЩ | weighted: lecture 20%, SRO 30%, the remaining 50% for lab/practice (lab + practice: 30/20) |
| Rating Р1, Р2 | (ТК ОБЩ + РК) / 2 |
| Admission | (Р1 + Р2) / 2, rounded, must be ≥ 50 |
| Final score | admission × 0.6 + exam × 0.4, rounded to a whole number (89.5 → 90); exam must be ≥ 50 |
| Coursework subjects | the coursework grade replaces the exam |
| Internship | final = internship grade |

## Privacy

Grades+ runs only on `edu.enu.kz`, never reads your login or password and sends nothing anywhere.
Settings are stored locally in your browser. See [PRIVACY.md](PRIVACY.md).

## Install

**https://nura1ievkrn.github.io/grades-plus/** — one link for every device. The page detects your device and shows the steps.

- **Phone (Android, iPhone):** a bookmark, set up once in about a minute. No extension needed.
- **Computer:** drag a button to the bookmarks bar, or install the extension from [Releases](https://github.com/nura1ievkrn/grades-plus/releases/latest).
- **Demo without login:** [current semester](https://nura1ievkrn.github.io/grades-plus/demo/current.html), [finished semester](https://nura1ievkrn.github.io/grades-plus/demo/session.html).

Step-by-step guide in Kazakh, Russian and English: [INSTALL.md](INSTALL.md).

## Development

```bash
npm test                 # or: node calc.test.js
python tools/build.py    # store packages in dist/ (Chrome/Edge and Firefox)
```

| File | Purpose |
|---|---|
| `calc.js` | All formulas, independent of the page |
| `content.js` | Reads the gradebook table and draws the panel |
| `panel.css` | Panel styles (`pp-` prefix) |
| `i18n.js` | Panel texts in Kazakh, Russian and English |
| `tools/build.py` | Store packages, demo scripts and the bookmark bundle (`docs/app/grades-plus.js`) |
| `docs/` | Website (GitHub Pages) |
| `calc.test.js` | 18 tests on real, anonymized data from two semesters (`test/`) |

## Roadmap

- [x] Store packages for Chrome, Edge and Firefox (`tools/build.py`)
- [ ] Pilot with ENU students
- [ ] Published in Chrome Web Store, Edge Add-ons and Firefox Add-ons
- [ ] Other universities using Platonus

---

## Қазақша

**Grades+** — ЕҰУ-дің Platonus журналына арналған Chrome кеңейтімі. Ол әр пәннен әр бағаға емтиханнан неше балл керегін көрсетеді, допускті болжайды және стипендияда қалуға болатын-болмайтынын айтады.

**Мүмкіндіктері:**
- **Емтихан мақсаттары:** A, A−, B+ … D үшін емтиханнан ең аз балл.
- **Стипендия радары:** мақсатты таңда (стипендия 70+ немесе жоғарылатылған 90+). Кеңейтім қай пән қауіпсіз, қайсысына назар аудару керек, ең қауіптісі қайсы екенін көрсетеді.
- **Бір бағаның құны:** төмен бағалар мен «жоқтар» нәтижеңе қаншалықты әсер ететінін есептейді.
- **Шынайы ТК2 болжамы:** Platonus өтпеген сабақтарды 0 деп санайды, кеңейтім қазіргі мәнді де, семестр соңындағы болжамды да көрсетеді.
- **РК2 көзі:** оқытушы рубежканы ТК2 ОБЩ-пен немесе белгілі бір сабақ түрінің (мысалы, СӨЖ) ТК2-сімен қойса, соны таңдайсың.
- **Жаңа бағалар:** соңғы кіргеннен бері қойылған бағалар кестеде белгіленеді.
- **Сессия нәтижелері:** сессиядан кейін әр пән бойынша Grades+ есебі Platonus-тағы нақты бағамен қатар көрсетіледі (өткен семестрде 7/7 дәл сәйкес).
- **Үш тіл:** қазақша, орысша, ағылшынша.

**Орнату:** https://nura1ievkrn.github.io/grades-plus/ — сайт құрылғыңды өзі анықтап, қадамдарды көрсетеді. Телефонда да жұмыс істейді.

**Құпиялылық:** кеңейтім тек `edu.enu.kz` сайтында жұмыс істейді, логин мен құпиясөзді оқымайды және ешқандай деректі ешқайда жібермейді.

**Бейресми құрал:** есептеу жалпы ережеге сүйенеді. Маңызды шешім қабылдамас бұрын университет ережесін тексеріңіз.

## License

MIT © 2026 Kayrali Nuraliyev
