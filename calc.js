// =====================================================
//  calc.js — ЕСЕПТЕУ МОДУЛІ
//  Барлық формулалар осында. Беттің HTML құрылымына тәуелсіз,
//  сондықтан оны Node-та бөлек тестілеуге болады (calc.test.js).
// =====================================================

(function (root) {
  // ---------- Шкалалар мен шектер ----------
  const SCALE = [
    { min: 95, letter: "A" },  { min: 90, letter: "A-" },
    { min: 85, letter: "B+" }, { min: 80, letter: "B" },  { min: 75, letter: "B-" },
    { min: 70, letter: "C+" }, { min: 65, letter: "C" },  { min: 60, letter: "C-" },
    { min: 55, letter: "D+" }, { min: 50, letter: "D" },
    { min: 25, letter: "FX" }, { min: 0,  letter: "F" }
  ];

  const EXAM_MIN = 50;        // емтиханнан кемінде осынша алу керек
  const ADMISSION_MIN = 50;   // емтиханға жіберілу үшін керек допуск

  // Стипендия радарының мақсаттары: қорытынды баға (допуск × 0.6 + емтихан × 0.4)
  const GOALS = {
    stipend: { min: 70, label: "Стипендия" },
    high:    { min: 90, label: "Жоғарылатылған стипендия" }
  };

  // ---------- Ұяшықтарды түсіну ----------
  const ABSENCE = ["ж", "н", "n", "нб", "н/б", "nb", "н/я"];
  const NOT_COUNTED = ["е.а.", "e.a.", "е.а", "e.a"];

  function num(text) {
    if (text == null) return null;
    const t = String(text).trim().replace(",", ".");
    if (t === "") return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
  }

  // Ұяшық түрі: skip (есепке алынбайды), empty (әлі қойылмаған), absent (жоқ = 0), mark (баға)
  function cellKind(text) {
    const t = String(text ?? "").trim().toLowerCase();
    if (NOT_COUNTED.includes(t)) return { kind: "skip" };
    if (t === "") return { kind: "empty" };
    if (ABSENCE.includes(t)) return { kind: "absent", value: 0 };
    const n = num(t);
    return n == null ? { kind: "skip" } : { kind: "mark", value: n };
  }

  // ---------- Негізгі формулалар ----------
  const rating = (tkTotal, rk) => (tkTotal + rk) / 2;          // Р = (ТК ОБЩ + РК) / 2
  const admission = (r1, r2) => (r1 + r2) / 2;                 // Допуск = (Р1 + Р2) / 2
  const finalScore = (adm, exam) => adm * 0.6 + exam * 0.4;    // Қорытынды = допуск × 0.6 + емтихан × 0.4

  // Platonus допуск пен қорытынды бағаны бүтін санға дөңгелектейді
  // (өткен семестрдің 6 пәнінде расталды: 89.85 → 90, 92.4 → 92, 94.8 → 95).
  const roundHalfUp = x => Math.floor(x + 0.5 + 1e-9);
  const finalRounded = (adm, exam) => roundHalfUp(finalScore(adm, exam));

  // Мақсатқа жету үшін емтиханнан неше керек.
  //   exam — КЕПІЛДІ балл: дөңгелектеусіз-ақ қорытынды ≥ мақсат (басты көрсетілетін сан);
  //   edge — ШЕКАРАЛЫҚ балл: Platonus қорытындыны дөңгелектегенде ғана жетуі мүмкін
  //          (мысалы, 89.5 → 90). Допуск қалай дөңгелектенетініне байланысты жетпей қалуы мүмкін.
  // Ешқайсысы 100-ден аспаса — { impossible: true }.
  function examNeeded(adm, target) {
    const raw = (target - adm * 0.6) / 0.4;
    const safe = Math.max(EXAM_MIN, Math.ceil(raw - 1e-9));
    let edge = null;
    for (let exam = EXAM_MIN; exam <= 100; exam++) {
      if (finalRounded(adm, exam) >= target) { edge = exam; break; }
    }
    if (edge == null) return { impossible: true };
    return safe <= 100 ? { exam: safe, edge } : { exam: edge, edge, edgeOnly: true };
  }

  const letterFor = score => SCALE.find(s => score >= s.min).letter;
  const minFor = letter => SCALE.find(s => s.letter === letter).min;

  // ---------- Бір сабақ түрінің ТК-сы ----------
  // Platonus: ТК = бағалар қосындысы / «е.а.»-дан басқа ұяшықтар саны.
  // Бос ұяшық пен «жоқ» — 0. Болжамда бос ұяшықтар қазіргі орташа бағамен толады.
  function groupTK(cells, fallback) {
    let sum = 0, planned = 0, graded = 0, empty = 0, absent = 0;
    for (const c of cells) {
      const k = cellKind(c);
      if (k.kind === "skip") continue;
      planned++;
      if (k.kind === "empty") { empty++; continue; }
      if (k.kind === "absent") absent++;
      sum += k.value; graded++;
    }
    if (planned === 0) return { current: null, projected: null, planned, empty, absent, avg: null };
    const avg = graded ? sum / graded : (fallback ?? 0);
    return { current: sum / planned, projected: (sum + avg * empty) / planned, planned, empty, absent, avg };
  }

  // ---------- Сабақ түрі және салмақтар ----------
  function typeOf(groupCode) {
    const last = String(groupCode).trim().split("-").pop().toLowerCase();
    return { l: "L", sro: "SRO", lab: "Lab", p: "P", pp: "PP" }[last] || last;
  }

  const KNOWN_WEIGHTS = {
    "L,Lab,SRO":   { L: 0.2, SRO: 0.3, Lab: 0.5 },
    "L,Lab,P,SRO": { L: 0.2, SRO: 0.3, P: 0.2, Lab: 0.3 },
    "L,P,SRO":     { L: 0.2, SRO: 0.3, P: 0.5 }
  };

  // Жалпы заңдылық: дәріс 20%, СӨЖ 30%, қалған 50% басқа сабақ түрлеріне тең бөлінеді
  function generalWeights(types) {
    types = [...new Set(types)];
    if (!types.includes("L") || !types.includes("SRO") || types.length < 3) return null;
    const rest = types.filter(t => t !== "L" && t !== "SRO");
    return Object.fromEntries(types.map(t => [t, t === "L" ? 0.2 : t === "SRO" ? 0.3 : 0.5 / rest.length]));
  }

  // Бір сабақ түрі бірнеше жолда кездессе (мысалы, екі зертхана тобы), оның салмағы олардың арасында тең бөлінеді
  const weightedTotal = (types, values, w) => {
    const count = types.reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {});
    return types.reduce((s, t, i) => s + ((w[t] ?? 0) / count[t]) * (values[i] ?? 0), 0);
  };

  // Салмақтарды таңдап, ТК1 ОБЩ арқылы тексереміз. Белгісіз құрылымда 2 түр болса,
  // салмақты ТК1-ден шешіп табамыз: w·a + (1−w)·b = ТК1 ОБЩ.
  function pickWeights(types, tk1Values, tk1TotalOnPage) {
    if (new Set(types).size === 1) return { weights: { [types[0]]: 1 }, verified: true };
    const key = [...new Set(types)].sort().join(",");
    const unique = [...new Set(types)];
    const equal = Object.fromEntries(unique.map(t => [t, 1 / unique.length]));
    const candidates = [KNOWN_WEIGHTS[key], generalWeights(types), equal].filter(Boolean);
    if (types.length === 2 && tk1TotalOnPage != null) {
      const [a, b] = tk1Values;
      if (a != null && b != null && Math.abs(a - b) > 0.5) {
        const w = (tk1TotalOnPage - b) / (a - b);
        if (w > 0 && w < 1) candidates.push({ [types[0]]: Math.round(w * 20) / 20, [types[1]]: Math.round((1 - w) * 20) / 20 });
      }
    }
    for (const w of candidates) {
      if (tk1TotalOnPage != null && Math.abs(weightedTotal(types, tk1Values, w) - tk1TotalOnPage) < 0.1) {
        return { weights: w, verified: true };
      }
    }
    return { weights: candidates[0], verified: false };
  }

  // ---------- Пәнді толық талдау ----------
  // subject: { name, groups: [{ code, h1: [...], h2: [...], tk1Page }],
  //            tk1TotalPage, rk1, r1Page, tk2TotalPage, rk2Page, r2Page, admPage, examPage, finalPage }
  // opts: { rk2: сан, rk2Source: "total" | сабақ түрі } — РК2 әлі қойылмаса қолданылатын мән (жоқ болса — РК1)
  function analyze(subject, opts = {}) {
    const types = subject.groups.map(g => typeOf(g.code));
    const tk1Groups = subject.groups.map(g => groupTK(g.h1));
    const tk1Values = subject.groups.map((g, i) => (subject._modified ? null : g.tk1Page) ?? tk1Groups[i].current);
    const { weights, verified } = pickWeights(types, subject.groups.map((g, i) => g.tk1Page ?? tk1Groups[i].current), subject.tk1TotalPage);

    // Р1: беттегі мән. Бірінші жартыдағы баға өзгертілсе (бағаның құны) — айырмашылықты қосамыз.
    let r1 = subject.r1Page ?? (subject.rk1 != null && subject.tk1TotalPage != null ? rating(subject.tk1TotalPage, subject.rk1) : null);
    if (subject._modified && r1 != null) {
      const before = weightedTotal(types, subject.groups.map((g, i) => g.tk1Page ?? tk1Groups[i].current), weights);
      const after = weightedTotal(types, tk1Values, weights);
      r1 += (after - before) / 2;
    }

    const tk2Groups = subject.groups.map((g, i) => groupTK(g.h2, tk1Groups[i].avg ?? tk1Values[i]));
    const tk2Now = subject.tk2TotalPage ?? weightedTotal(types, tk2Groups.map(t => t.current), weights);
    const tk2Proj = weightedTotal(types, tk2Groups.map(t => t.projected ?? 0), weights);

    // Әр сабақ түрінің болжамды ТК2-сі (мысалы, оқытушы РК2-ні СӨЖ-дің ТК2-сімен қойса)
    const byType = {};
    types.forEach((t, i) => (byType[t] ||= []).push(tk2Groups[i].projected ?? 0));
    const tk2ByType = Object.fromEntries(Object.entries(byType).map(([t, v]) => [t, v.reduce((a, b) => a + b, 0) / v.length]));

    // РК2 көзі: "total" — ТК2 ОБЩ, "L"/"SRO"/"Lab"/"P" — сол сабақ түрінің ТК2-сі, әйтпесе — сан
    let rk2Forecast = opts.rk2;
    if (opts.rk2Source === "total") rk2Forecast = tk2Proj;
    else if (opts.rk2Source && tk2ByType[opts.rk2Source] != null) rk2Forecast = tk2ByType[opts.rk2Source];
    const rk2Known = subject.rk2Page != null && subject.rk2Page > 0;
    const rk2 = rk2Known ? subject.rk2Page : (rk2Forecast ?? subject.rk1 ?? tk2Proj);
    const r2Known = subject.r2Page != null && subject.r2Page > 0;
    const r2 = r2Known ? subject.r2Page : rating(tk2Proj, rk2);
    const adm = r1 != null ? admission(r1, r2) : null;

    const absences = [...tk1Groups, ...tk2Groups].reduce((s, t) => s + t.absent, 0);
    const emptyLeft = tk2Groups.reduce((s, t) => s + t.empty, 0);

    // Сессия және формуланы өзін-өзі тексеру.
    // Курстық жұмысы бар пәндерде емтиханның орнына курстық жұмыстың бағасы алынады.
    const examEff = subject.examPage > 0 ? subject.examPage : (subject.courseworkPage > 0 ? subject.courseworkPage : null);
    let check = null;
    if (examEff == null && subject.practicePage > 0 && subject.finalPage > 0) {
      // Өндірістік практика: қорытынды баға = практиканың бағасы
      check = { practice: true, exam: subject.practicePage, computed: subject.practicePage, page: subject.finalPage,
                letter: subject.letterPage || letterFor(subject.finalPage), ok: Math.abs(subject.practicePage - subject.finalPage) < 0.5, admOk: true };
    }
    if (examEff != null && subject.finalPage > 0) {
      const admExact = r1 != null && r2Known ? admission(r1, r2) : subject.admPage;
      const computed = finalRounded(admExact, examEff);
      check = {
        exam: examEff, coursework: !(subject.examPage > 0), adm: admExact, computed,
        page: subject.finalPage, letter: subject.letterPage || letterFor(subject.finalPage),
        ok: Math.abs(computed - subject.finalPage) < 0.5,
        admOk: subject.admPage == null || roundHalfUp(admExact) === subject.admPage
      };
    }

    return { name: subject.name, types, weights, verified, r1, tk2Now, tk2Proj, tk2ByType, rk2, rk2Known, r2, r2Known, adm, absences, emptyLeft, check };
  }

  // ---------- Стипендия радары ----------
  // Мақсатқа жету үшін: емтиханнан неше керек және РК2 кемінде неше болуы керек
  function goalPlan(a, target) {
    if (a.adm == null) return { status: "unknown" };
    if (a.adm < ADMISSION_MIN) return { status: "blocked" };
    const need = examNeeded(a.adm, target);
    // Емтиханнан 100 алғандағы ең төменгі допуск → Р2 → РК2
    const admNeed = Math.max(ADMISSION_MIN, (target - 40) / 0.6);
    const r2Need = 2 * admNeed - a.r1;
    const rk2Need = a.r2Known || a.rk2Known ? null : 2 * r2Need - a.tk2Proj;
    const rk2Min = rk2Need == null ? null : (rk2Need <= 0 ? 0 : rk2Need > 100 ? Infinity : Math.ceil(rk2Need));
    if (need.impossible) return { status: "impossible", rk2Min };
    const status = need.exam <= 75 ? "safe" : need.exam <= 90 ? "watch" : "risk";
    return { status, exam: need.exam, edge: need.edge, rk2Min };
  }

  function radar(analyses, target) {
    const plans = analyses.map(a => ({ name: a.name, plan: goalPlan(a, target) }));
    const reachable = plans.filter(p => ["safe", "watch", "risk"].includes(p.plan.status)).length;
    const order = { blocked: 5, impossible: 4, risk: 3, watch: 2, safe: 1, unknown: 0 };
    const worst = [...plans].sort((x, y) => (order[y.plan.status] - order[x.plan.status]) || ((y.plan.exam ?? 0) - (x.plan.exam ?? 0)))[0];
    return { plans, reachable, total: plans.length, worst };
  }

  // ---------- Бір бағаның құны ----------
  // Төмен бағалар мен «жоқтарды» тауып, әрқайсысы әдеттегі деңгейде болса
  // допуск пен мақсатқа керекті емтихан балы қалай өзгеретінін есептейміз.
  function markCosts(subject, opts, target, limit = 5) {
    const base = analyze(subject, opts);
    if (base.adm == null) return [];
    const result = [];
    subject.groups.forEach((g, gi) => {
      for (const half of ["h1", "h2"]) {
        const marks = g[half].map(cellKind).filter(k => k.kind === "mark" && k.value > 0).map(k => k.value);
        const usual = marks.length ? marks.reduce((s, v) => s + v, 0) / marks.length : 90;
        g[half].forEach((text, wi) => {
          const k = cellKind(text);
          const low = k.kind === "mark" && k.value < Math.min(75, usual - 10);
          if (k.kind !== "absent" && !low) return;
          const replacement = Math.round(usual);
          const clone = JSON.parse(JSON.stringify(subject));
          clone.groups[gi][half][wi] = String(replacement);
          if (half === "h1") clone._modified = true;
          else clone.tk2TotalPage = null;
          const after = analyze(clone, opts);
          const before = examNeeded(base.adm, target), afterNeed = examNeeded(after.adm, target);
          result.push({
            subject: subject.name, type: typeOf(g.code), half,
            week: (half === "h1" ? 1 : 1 + g.h1.length) + wi,
            from: String(text).trim(), to: replacement, absent: k.kind === "absent",
            editable: !!(g.editable && g.editable[half] && g.editable[half][wi]),
            admGain: after.adm - base.adm,
            examBefore: before.impossible ? null : before.exam,
            examAfter: afterNeed.impossible ? null : afterNeed.exam
          });
        });
      }
    });
    return result.sort((x, y) => y.admGain - x.admGain).slice(0, limit);
  }

  const api = {
    SCALE, EXAM_MIN, ADMISSION_MIN, GOALS,
    num, cellKind, rating, admission, finalScore, finalRounded, roundHalfUp, examNeeded, letterFor, minFor,
    groupTK, typeOf, pickWeights, weightedTotal, analyze, goalPlan, radar, markCosts
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PlatonusCalc = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
