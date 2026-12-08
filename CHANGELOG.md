# Changelog

## 1.4.0 — 2026-12-08
- Website with one link for every device: https://nura1ievkrn.github.io/grades-plus/ (KAZ / RU / EN)
- Bookmark version for phones (Android, iPhone) and any desktop browser, no extension needed
- Settings are kept in the site's local storage when running as a bookmark

## 1.3.0 — 2026-12-08
- Renamed to **Grades+** (unofficial; not affiliated with Platonus or the university)
- Anonymized demo gradebooks in `docs/demo/` for reviewers and the website

## 1.2.2 — 2026-12-08
- Kazakh, Russian and English texts reviewed by an editor: natural wording, correct case endings and number agreement, consistent informal “you”, unified terms (e.g. “Increased stipend”, MT/CC abbreviations, internship)

## 1.2.1 — 2026-12-08
- Exam targets now show the guaranteed score first; the borderline score that works only through Platonus rounding is shown in grey (e.g. `93 / 91`)

## 1.2.0 — 2026-12-08
- Midterm 2 source selector per subject: manual, CC2 total, or the CC2 of one lesson type (e.g. self-study)
- Cost of a single mark accounts for marks that also feed midterm 2
- 18 tests

## 1.1.1 — 2026-12-08
- All ENU lesson structures covered: lecture + SRO + lab, lecture + SRO + practice, lecture + SRO + practice + lab, practice + SRO
- Repeated lesson type (e.g. two lab groups) shares its weight equally
- 17 tests

## 1.1.0 — 2026-12-08
- Final-grade rules verified on a finished semester: 7 of 7 subjects match Platonus exactly
- Admission and final score rounded like Platonus (89.5 → 90); exam targets use this rounding
- Coursework replaces the exam; internship grade is the final grade
- New lesson-weight pattern: lecture 20%, SRO 30%, practice 50%
- Session results view: Platonus+ calculation next to the real Platonus grade
- Panel in Kazakh, Russian and English (auto-detected, switchable)
- 15 tests on data from two semesters

## 1.0.0 — 2026-12-08
- Stipend radar: goals 70+ and 90+, riskiest subject, minimum midterm (РК2)
- Cost of a single mark: impact of low marks and absences
- Absences (`ж`, `н`, `n`, `нб`) counted as 0 and shown per subject
- New marks since the last visit are highlighted
- Self-check of the final-grade formula when exam scores exist
- Icons, README, privacy policy, 12 tests on anonymized real data

## 0.2.2
- `= ТК` option: midterm equals current-control average, remembered per subject
- Wider table

## 0.2.0
- TK2 forecast (lessons not held yet are no longer counted as 0)
- Lesson-type weights verified against ТК1 ОБЩ

## 0.1.0
- First version: admission forecast and exam score needed for each letter grade
