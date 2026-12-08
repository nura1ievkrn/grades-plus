// =====================================================
//  i18n.js — ПАНЕЛЬДІҢ МӘТІНДЕРІ (KAZ / RU / EN)
//  {x} — орнына сан немесе атау қойылатын жер.
// =====================================================

(function (root) {
  const STRINGS = {
    kk: {
      subtitle: "Емтиханнан неше балл керек?",
      modeLetters: "Әріптер", modeStipend: "Стипендия · 70+", modeHigh: "Жоғарылатылған · 90+",
      goalStipend: "Стипендия", goalHigh: "Жоғарылатылған стипендия",
      colSubject: "Пән", colAbs: "Жоқ", colR1: "Р1", colTk2: "ТК2: қазір → болжам", colRk2: "РК2", colR2: "Р2",
      colAdm: "Допуск", colExamNeed: "Емтиханнан керек", colRk2Min: "РК2 кемінде", colStatus: "Күйі",
      colExam: "Емтихан", colOurs: "Grades+ есебі", colPlatonus: "Platonus", colLetter: "Әріп", colMatch: "Сәйкес",
      lessons: { L: "дәріс", SRO: "СӨЖ", Lab: "зертхана", P: "практика", PP: "өндірістік практика" },
      status: { safe: "Қауіпсіз", watch: "Назар аудар", risk: "Қауіпті", impossible: "Мүмкін емес", blocked: "Допуск < 50", unknown: "—" },
      absTitle: "{n} рет «жоқ»: әрқайсысы 0 балл болып есептеледі", absNone: "«Жоқ» белгісі жоқ",
      tk2Title: "Platonus әлі өтпеген сабақтарды 0 деп санайды. Болжамда қалған {n} сабаққа сенің орташа бағаң қойылады.",
      approx: " Сабақ түрлерінің салмағы расталмаған, сондықтан болжам шамамен.",
      rk2Title: "РК2 әлі қойылмаған. Әдепкі мән — РК1. Өзгертуге болады.",
      srcManual: "қолмен", srcTotal: "= ТК ОБЩ", srcLesson: "= {lesson} ТК",
      srcTitle: "РК2 қайдан алынады: не өзің қолмен енгізесің, не оқытушы рубежканы ағымдағы бақылау бойынша қояды — жалпы ТК2 (ТК ОБЩ) бойынша немесе белгілі бір сабақ түрінің ТК2-сі бойынша (мысалы, СӨЖ). Таңдау әр пән үшін сақталады.",
      r2Real: "Platonus-тағы нақты Р2", r2Calc: "Р2 = (болжамды ТК2 + РК2) / 2",
      admRounded: "Нақты мәні: {x}. Platonus бүтін санға дөңгелектейді.",
      admLow: "Допуск 50-ден төмен: емтиханға жіберілмейді",
      examImpossible: "Емтиханнан 100 алсаң да жетпейді", examNeed: "Емтиханнан кемінде {x} алу керек",
      examEdge: "Кепілді балл: {x}. Platonus қорытындыны жоғары қарай дөңгелектесе, {e} балл да жетуі мүмкін, бірақ бұл — шекаралық балл, кепіл жоқ.",
      edgeOnly: "{x} балл тек Platonus қорытындыны жоғары қарай дөңгелектесе ғана жетеді (шекаралық балл). Кепілді балл жоқ.",
      rk2MinTitle: "Емтиханнан 100 алған жағдайда да мақсатқа жету үшін РК2 кемінде осынша болуы керек",
      radar: "{goal}: {ok} / {total} пән қолжетімді", radarWorst: " · Ең қауіпті пән: {name} — {detail}",
      radarAllSafe: " · Барлық пән қауіпсіз аймақта", needExam: "емтиханнан кемінде {x} керек",
      costsTitle: "Бір бағаның құны",
      costsHint: "Қай төмен баға немесе «жоқ» нәтижеңе ең көп әсер етеді: егер ол сенің әдеттегі деңгейіңде болса, допуск пен «{goal}» үшін керекті емтихан балы қалай өзгерер еді.",
      costsNone: "Төмен баға немесе «жоқ» табылмады 👌",
      costLine: "{subject} · {lesson} · {week}-апта: ", absentWord: "«жоқ»",
      costChange: "{from} → {to} болса, допуск +{gain}", costExam: ", емтиханнан {before} орнына {after} жеткілікті",
      costReach: ", мақсат қолжетімді болады (емтиханнан {after})",
      tagEditable: "түзетуге болады", tagFirstHalf: "1-жартысы: оқытушымен келісу керек",
      checksOk: "✓ Қорытынды баға формуласы {ok} / {total} пәнде Platonus-пен дәл сәйкес келді",
      checksBad: "⚠ Қорытынды баға {bad} пәнде сәйкес келмеді: бұл пәндерде басқа ереже болуы мүмкін",
      firstVisit: "Бағалар есте сақталды. Келесі кіргенде жаңа бағалар осында және кестеде белгіленеді.",
      newGrades: "Соңғы кіргеннен бері {n} жаңа баға: ", newItem: "{subject} ({lesson}, {week}-апта): {value}", seen: "Көрдім",
      sessionTitle: "Сессия нәтижелері", forecastTitle: "Әлі аяқталмаған пәндер",
      examCoursework: "{x} (курстық)", examPractice: "{x} (практика)",
      note: "Есептеу: Р = (ТК ОБЩ + РК) / 2, допуск = (Р1 + Р2) / 2, қорытынды = допуск × 0.6 + емтихан × 0.4 (бүтін санға дөңгелектенеді), емтиханнан кемінде 50. Үлкен сан — кепілді балл; «/ 91» сияқты сұр сан — шекаралық балл, ол тек Platonus қорытындыны жоғары қарай дөңгелектесе ғана жетеді. Курстық жұмысы бар пәнде емтиханның орнына курстық жұмыстың бағасы алынады. «Жоқ» 0 балл болып есептеледі. ТК2 болжамы әлі қойылмаған сабақтарды сенің орташа бағаңмен толтырады. РК2 әлі жоқ болса, РК1-ге тең деп алынады; оқытушы рубежканы ағымдағы бақылау бойынша қойса, РК2 жанындағы тізімнен «= ТК ОБЩ» немесе «= СӨЖ ТК» сияқты көзді таңда. ✕ — мүмкін емес, «—» — допуск 50-ден төмен. Бейресми есептеу: университет ережесімен салыстырып көр."
    },
    ru: {
      subtitle: "Сколько баллов нужно на экзамене?",
      modeLetters: "Буквы", modeStipend: "Стипендия · 70+", modeHigh: "Повышенная · 90+",
      goalStipend: "Стипендия", goalHigh: "Повышенная стипендия",
      colSubject: "Дисциплина", colAbs: "Н/б", colR1: "Р1", colTk2: "ТК2: сейчас → прогноз", colRk2: "РК2", colR2: "Р2",
      colAdm: "Допуск", colExamNeed: "Нужно на экзамене", colRk2Min: "РК2 не ниже", colStatus: "Статус",
      colExam: "Экзамен", colOurs: "Расчёт Grades+", colPlatonus: "Platonus", colLetter: "Буква", colMatch: "Совпадает",
      lessons: { L: "лекция", SRO: "СРО", Lab: "лаб.", P: "практика", PP: "производственная практика" },
      status: { safe: "Безопасно", watch: "Внимание", risk: "Рискованно", impossible: "Невозможно", blocked: "Допуск < 50", unknown: "—" },
      absTitle: "Пропусков: {n}, каждый считается как 0 баллов", absNone: "Пропусков нет",
      tk2Title: "Platonus считает ещё не прошедшие занятия нулём. В прогнозе оставшиеся занятия ({n}) заполняются твоим средним баллом.",
      approx: " Веса видов занятий не подтверждены, поэтому прогноз приблизительный.",
      rk2Title: "РК2 ещё не выставлен. По умолчанию — РК1. Можно изменить.",
      srcManual: "вручную", srcTotal: "= ТК ОБЩ", srcLesson: "= ТК {lesson}",
      srcTitle: "Откуда берётся РК2: либо вводишь сам, либо преподаватель ставит рубежку по текущему контролю — по общему ТК2 или по ТК2 одного вида занятий (например, СРО). Выбор сохраняется для каждой дисциплины.",
      r2Real: "Фактический Р2 в Platonus", r2Calc: "Р2 = (прогноз ТК2 + РК2) / 2",
      admRounded: "Точное значение: {x}. Platonus округляет до целого.",
      admLow: "Допуск ниже 50: к экзамену не допустят",
      examImpossible: "Не хватит даже при 100 на экзамене", examNeed: "Нужно минимум {x} на экзамене",
      examEdge: "Гарантированный балл: {x}. Если Platonus округлит итог вверх, может хватить и {e}, но это граничный балл — без гарантии.",
      edgeOnly: "{x} хватит, только если Platonus округлит итог вверх (граничный балл). Гарантированного балла нет.",
      rk2MinTitle: "Чтобы достичь цели даже при 100 на экзамене, РК2 должен быть не ниже этого значения",
      radar: "{goal}: достижимо в {ok} из {total} дисц.", radarWorst: " · Самая рискованная: {name} — {detail}",
      radarAllSafe: " · Все дисциплины в безопасной зоне", needExam: "нужно минимум {x} на экзамене",
      costsTitle: "Цена одной оценки",
      costsHint: "Какая низкая оценка или пропуск сильнее всего влияет на результат: как изменятся допуск и нужный балл на экзамене для цели «{goal}», если бы она была на твоём обычном уровне.",
      costsNone: "Низких оценок и пропусков нет 👌",
      costLine: "{subject} · {lesson} · {week}-я нед.: ", absentWord: "пропуск",
      costChange: "{from} → {to}: допуск +{gain}", costExam: ", на экзамене хватит {after} вместо {before}",
      costReach: ", цель станет достижимой (экзамен {after})",
      tagEditable: "можно исправить", tagFirstHalf: "1-я половина: по согласованию с преподавателем",
      checksOk: "✓ Формула итоговой оценки точно совпала с Platonus в {ok} из {total} дисц.",
      checksBad: "⚠ Итоговая оценка не совпала в {bad} дисц.: возможно, там другое правило",
      firstVisit: "Оценки сохранены. В следующий раз новые оценки будут отмечены здесь и в таблице.",
      newGrades: "Новых оценок с прошлого входа: {n} — ", newItem: "{subject} ({lesson}, {week}-я нед.): {value}", seen: "Понятно",
      sessionTitle: "Итоги сессии", forecastTitle: "Незавершённые дисциплины",
      examCoursework: "{x} (курсовая)", examPractice: "{x} (практика)",
      note: "Расчёт: Р = (ТК ОБЩ + РК) / 2, допуск = (Р1 + Р2) / 2, итог = допуск × 0.6 + экзамен × 0.4 (округляется до целого), на экзамене минимум 50. Крупное число — гарантированный балл; серое «/ 91» — граничный, его хватит, только если Platonus округлит итог вверх. Для дисциплин с курсовой вместо экзамена берётся оценка за курсовую. Пропуск (н/б) считается как 0. Прогноз ТК2 заполняет ещё не выставленные занятия твоим средним баллом. Если РК2 ещё нет, он принимается равным РК1; если преподаватель ставит рубежку по текущему контролю, выбери в списке рядом с РК2 «= ТК ОБЩ» или, например, «= ТК СРО». ✕ — невозможно, «—» — допуск ниже 50. Неофициальный расчёт: сверяйся с правилами университета."
    },
    en: {
      subtitle: "What exam score do you need?",
      modeLetters: "Letters", modeStipend: "Stipend · 70+", modeHigh: "Increased stipend · 90+",
      goalStipend: "Stipend", goalHigh: "Increased stipend",
      colSubject: "Subject", colAbs: "Absent", colR1: "R1", colTk2: "CC2: now → forecast", colRk2: "MT2", colR2: "R2",
      colAdm: "Admission", colExamNeed: "Exam needed", colRk2Min: "MT2 at least", colStatus: "Status",
      colExam: "Exam", colOurs: "Grades+ calc", colPlatonus: "Platonus", colLetter: "Letter", colMatch: "Match",
      lessons: { L: "lecture", SRO: "self-study", Lab: "lab", P: "practice", PP: "internship" },
      status: { safe: "Safe", watch: "Caution", risk: "Risky", impossible: "Impossible", blocked: "Admission < 50", unknown: "—" },
      absTitle: "{n} absence(s), each counted as 0", absNone: "No absences",
      tk2Title: "Platonus counts lessons that haven't happened yet as 0. The forecast fills the remaining lessons ({n}) with your average mark.",
      approx: " Lesson-type weights are unconfirmed, so the forecast is approximate.",
      rk2Title: "MT2 is not set yet. Default: MT1. You can change it.",
      srcManual: "manual", srcTotal: "= CC total", srcLesson: "= {lesson} CC",
      srcTitle: "Where MT2 comes from: either you enter it yourself, or the teacher sets the midterm from current control — the CC2 total or the CC2 of one lesson type (e.g. self-study). Your choice is saved for each subject.",
      r2Real: "Actual R2 in Platonus", r2Calc: "R2 = (CC2 forecast + MT2) / 2",
      admRounded: "Exact value: {x}. Platonus rounds to a whole number.",
      admLow: "Admission below 50: you won't be admitted to the exam",
      examImpossible: "Not enough even with 100 on the exam", examNeed: "You need at least {x} on the exam",
      examEdge: "Guaranteed: {x}. If Platonus rounds the final grade up, {e} may also be enough, but that's borderline — not guaranteed.",
      edgeOnly: "{x} is enough only if Platonus rounds the final grade up (borderline). No guaranteed score.",
      rk2MinTitle: "To reach the goal even with 100 on the exam, MT2 must be at least this",
      radar: "{goal}: {ok} of {total} subjects reachable", radarWorst: " · Riskiest: {name} — {detail}",
      radarAllSafe: " · All subjects are safe", needExam: "needs at least {x} on the exam",
      costsTitle: "Cost of a single mark",
      costsHint: "Which low mark or absence hurts you most: how your admission and the exam score needed for “{goal}” would change if it were at your usual level.",
      costsNone: "No low marks or absences 👌",
      costLine: "{subject} · {lesson} · week {week}: ", absentWord: "absence",
      costChange: "{from} → {to}: admission +{gain}", costExam: ", {after} on the exam would be enough instead of {before}",
      costReach: ", the goal becomes reachable (exam {after})",
      tagEditable: "can be corrected", tagFirstHalf: "1st half: ask your teacher",
      checksOk: "✓ Final-grade formula matched Platonus exactly in {ok} of {total} subjects",
      checksBad: "⚠ Final grade did not match in {bad} subject(s): a different rule may apply",
      firstVisit: "Grades saved. Next time new grades will be highlighted here and in the table.",
      newGrades: "{n} new grade(s) since your last visit: ", newItem: "{subject} ({lesson}, week {week}): {value}", seen: "Got it",
      sessionTitle: "Session results", forecastTitle: "Subjects still in progress",
      examCoursework: "{x} (coursework)", examPractice: "{x} (internship)",
      note: "Formulas: R = (CC total + MT) / 2, admission = (R1 + R2) / 2, final = admission × 0.6 + exam × 0.4 (rounded to a whole number), exam minimum 50. The large number is the guaranteed score; the grey “/ 91” is borderline and works only if Platonus rounds the final grade up. For subjects with coursework, the coursework grade replaces the exam. Absences count as 0. The CC2 forecast fills lessons not graded yet with your average. If MT2 is not set, it equals MT1; if the teacher sets the midterm from current control, pick “= CC total” or e.g. “= self-study CC” next to MT2. ✕ — impossible, “—” — admission below 50. Unofficial calculation: check your university's rules."
    }
  };

  function make(lang) {
    const dict = STRINGS[lang] || STRINGS.kk;
    return (key, params = {}) => {
      const v = key.split(".").reduce((o, k) => (o ? o[k] : undefined), dict);
      if (typeof v !== "string") return v ?? key;
      return v.replace(/\{(\w+)\}/g, (_, k) => (params[k] ?? ""));
    };
  }

  root.PlatonusI18n = { STRINGS, make, LANGS: [["kk", "KAZ"], ["ru", "RU"], ["en", "EN"]] };
})(typeof globalThis !== "undefined" ? globalThis : this);
