// =====================================================
//  content.js — ОҚУ МОДУЛІ + ПАНЕЛЬ
//  Platonus бетінің ішінде жұмыс істейді:
//  1) үлгерім кестесін табады,  2) бағаларды оқиды,
//  3) calc.js арқылы есептейді,  4) кестенің үстіне панель қосады.
//  Деректер ешқайда жіберілмейді: бәрі осы браузердің ішінде.
// =====================================================

(function () {
  const C = window.PlatonusCalc;
  const I18N = window.PlatonusI18n;
  const PANEL_ID = "grades-plus-panel";
  const LETTERS = ["A", "A-", "B+", "B", "B-", "C+", "C", "D"];
  let t = I18N.make("kk");

  // ---------- 0. БАПТАУЛАР (тек осы браузерде сақталады) ----------
  let settings = { lang: null, mode: "letters", subjects: {}, snapshot: null };
  // Кеңейтімде chrome.storage, бетбелгі нұсқасында осы сайттың localStorage-і қолданылады
  const extStorage = typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;
  const LS_KEY = "grades-plus";
  function loadSettings() {
    return new Promise(resolve => {
      const apply = pp => { if (pp) settings = { ...settings, ...pp, subjects: pp.subjects || {} }; resolve(); };
      try {
        if (extStorage) extStorage.get("pp", r => apply(r && r.pp));
        else apply(JSON.parse(localStorage.getItem(LS_KEY) || "null"));
      } catch { resolve(); }
    });
  }
  function saveSettings() {
    try {
      if (extStorage) extStorage.set({ pp: settings });
      else localStorage.setItem(LS_KEY, JSON.stringify(settings));
    } catch {}
  }
  const subjectSetting = name => settings.subjects[name] || (settings.subjects[name] = {});

  // Тіл: таңдалмаған болса, Platonus кестесінің тақырыбынан анықталады
  function detectLang(table) {
    const first = (table.querySelector("thead td, thead th")?.textContent || "").trim().toLowerCase();
    if (/дисциплина|предмет/.test(first)) return "ru";
    if (/discipline|subject|course/.test(first)) return "en";
    return "kk";
  }

  // ---------- 1. КЕСТЕНІ ТАБУ ----------
  const isR1 = h => /^(Р|R)1$/i.test(h);
  const isRK1 = h => /^(РК|RK|MT)1$/i.test(h);
  function findTable() {
    for (const table of document.querySelectorAll("table")) {
      if (table.closest("#" + PANEL_ID)) continue;
      const head = Array.from(table.querySelectorAll("thead td, thead th")).map(c => c.textContent.trim());
      if (head.some(isR1) && head.some(isRK1)) return table;
    }
    return null;
  }

  // ---------- 2. БАҒАНДАРДЫҢ ОРНЫ ----------
  // Атаулар табылмаса — ЕҰУ журналындағы стандарт орындар қолданылады.
  function columnMap(table) {
    const head = Array.from(table.querySelector("thead tr").children).map(c => c.textContent.trim());
    const find = (test, fallback) => { const i = head.findIndex(test); return i >= 0 ? i : fallback; };
    const total = h => /(ОБЩ|общ|tot)/i.test(h);
    const r2 = find(h => /^(Р|R)2$/i.test(h), 25);
    return {
      w1: find(h => h === "1", 3),
      tk1: find(h => /^(ТК|TK|CC)1$/i.test(h), 10),
      tk1Total: find(h => /^(ТК|TK|CC)1/i.test(h) && total(h), 11),
      rk1: find(isRK1, 12),
      r1: find(isR1, 13),
      w8: find(h => h === "8", 14),
      tk2: find(h => /^(ТК|TK|CC)2$/i.test(h), 22),
      tk2Total: find(h => /^(ТК|TK|CC)2/i.test(h) && total(h), 23),
      rk2: find(h => /^(РК|RK|MT)2$/i.test(h), 24),
      r2,
      coursework: r2 + 1, practice: r2 + 2, admission: r2 + 4, exam: r2 + 5
    };
  }

  // ---------- 3. ПӘНДЕРДІ ОҚУ ----------
  function readSubjects(table) {
    const col = columnMap(table);
    const half1 = col.tk1 - col.w1, half2 = col.tk2 - col.w8;
    const subjects = [];

    // tds: [топ коды, оқытушы, 1–7 апталар..., ТК1, 8–15 апталар..., ТК2]
    function toGroup(tds) {
      const text = tds.map(td => td.textContent.trim());
      const green = tds.map(td => /lightgreen/i.test(td.getAttribute("style") || ""));
      const h1 = [2, 2 + half1], h2 = [3 + half1, 3 + half1 + half2];
      return {
        code: text[0],
        h1: text.slice(...h1), tk1Page: C.num(text[2 + half1]), h2: text.slice(...h2),
        editable: { h1: green.slice(...h1), h2: green.slice(...h2) },
        cells: { h1: tds.slice(...h1), h2: tds.slice(...h2) }
      };
    }

    for (const row of table.querySelectorAll("tbody tr")) {
      const tds = Array.from(row.children);
      const text = tds.map(td => td.textContent.trim());
      if (row.classList.contains("subject")) {
        subjects.push({
          name: text[0],
          tk1TotalPage: C.num(text[col.tk1Total]), rk1: C.num(text[col.rk1]), r1Page: C.num(text[col.r1]),
          tk2TotalPage: C.num(text[col.tk2Total]), rk2Page: C.num(text[col.rk2]), r2Page: C.num(text[col.r2]),
          courseworkPage: C.num(text[col.coursework]), practicePage: C.num(text[col.practice]),
          admPage: C.num(text[col.admission]), examPage: C.num(text[col.exam]),
          finalPage: C.num(text[text.length - 2]), letterPage: text[text.length - 1],
          groups: [toGroup(tds.slice(1, col.tk1 + 1).concat(tds.slice(col.w8, col.tk2 + 1)))]
        });
      } else if (row.classList.contains("subject_study_groups") && subjects.length) {
        subjects[subjects.length - 1].groups.push(toGroup(tds));
      }
    }
    return subjects.filter(s => s.name);
  }

  // РК2 көзі: "manual" (қолмен), "total" (ТК2 ОБЩ) немесе сабақ түрі ("SRO", "L", "Lab", "P")
  function optsFor(subject) {
    const st = subjectSetting(subject.name);
    const source = st.source || (st.avg ? "total" : "manual");
    if (source !== "manual") return { rk2Source: source, source };
    return { rk2: st.rk2 ?? subject.rk1 ?? undefined, source };
  }

  // ---------- 4. ЖАҢА БАҒАЛАР (соңғы кіргеннен бері) ----------
  function snapshotOf(subjects) {
    const snap = {};
    for (const s of subjects) for (const g of s.groups) for (const half of ["h1", "h2"]) {
      g[half].forEach((v, i) => { snap[`${s.name}|${g.code}|${half}|${i}`] = v; });
    }
    return snap;
  }
  function findNewGrades(subjects) {
    if (!settings.snapshot) return [];
    const found = [];
    for (const s of subjects) for (const g of s.groups) for (const half of ["h1", "h2"]) {
      g[half].forEach((v, i) => {
        const before = settings.snapshot[`${s.name}|${g.code}|${half}|${i}`];
        const k = C.cellKind(v);
        if (before !== undefined && before !== v && (k.kind === "mark" || k.kind === "absent")) {
          found.push({ subject: s.name, type: C.typeOf(g.code), week: (half === "h1" ? 1 : 1 + g.h1.length) + i, value: v, td: g.cells[half][i] });
        }
      });
    }
    return found;
  }

  // ---------- 5. ПАНЕЛЬ ----------
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  const fmt = n => (n == null ? "—" : (Math.round(n * 100) / 100).toString());
  const lesson = type => t("lessons")[type] || type;
  const goalLabel = mode => t(mode === "high" ? "goalHigh" : "goalStipend");
  const target = () => settings.mode === "letters" ? 90 : C.GOALS[settings.mode].min;

  function examCell(adm, min) {
    const td = el("td");
    if (adm == null || adm < C.ADMISSION_MIN) { td.textContent = "—"; td.className = "pp-na"; return td; }
    const res = C.examNeeded(adm, min);
    if (res.impossible) { td.textContent = "✕"; td.className = "pp-na"; td.title = t("examImpossible"); return td; }
    td.textContent = res.exam;
    td.className = res.exam <= 70 ? "pp-easy" : res.exam <= 90 ? "pp-mid" : "pp-hard";
    td.title = t("examNeed", { x: res.exam });
    if (res.edge < res.exam || res.edgeOnly) {
      // Шекаралық балл: тек Platonus дөңгелектегенде жетуі мүмкін
      td.appendChild(el("span", "pp-edge", res.edgeOnly ? "*" : ` / ${res.edge}`));
      td.title = res.edgeOnly ? t("edgeOnly", { x: res.exam }) : t("examEdge", { x: res.exam, e: res.edge });
    }
    return td;
  }
  const STATUS_CLS = { safe: "pp-easy", watch: "pp-mid", risk: "pp-hard", impossible: "pp-hard", blocked: "pp-hard", unknown: "pp-na" };

  function rk2Cell(subject, a, opts) {
    const td = el("td", "pp-rk2");
    if (a.rk2Known) { td.textContent = fmt(a.rk2); return td; }
    const manual = opts.source === "manual";
    const input = el("input", "pp-input");
    input.type = "number"; input.min = 0; input.max = 100;
    input.value = manual ? Math.round(a.rk2) : fmt(a.rk2);
    input.disabled = !manual;
    input.dataset.subject = subject.name;
    input.title = t("rk2Title");
    input.addEventListener("input", () => {
      subjectSetting(subject.name).rk2 = C.num(input.value);
      saveSettings();
      scheduleRender(subject.name);
    });

    // РК2 көзін таңдау: қолмен / ТК2 ОБЩ / әр сабақ түрінің ТК2-сі
    const select = el("select", "pp-select");
    select.title = t("srcTitle");
    const options = [["manual", t("srcManual")], ["total", t("srcTotal")],
      ...[...new Set(a.types)].filter(ty => a.tk2ByType[ty] != null)
        .map(ty => [ty, t("srcLesson", { lesson: lesson(ty) }) + " · " + fmt(a.tk2ByType[ty])])];
    for (const [value, label] of options) {
      const o = el("option", null, label);
      o.value = value;
      if (value === opts.source) o.selected = true;
      select.appendChild(o);
    }
    select.addEventListener("change", () => {
      const st = subjectSetting(subject.name);
      st.source = select.value;
      delete st.avg;
      saveSettings();
      render();
    });
    td.append(input, select);
    return td;
  }

  function admCell(a) {
    const td = el("td", "pp-adm", a.adm == null ? "—" : String(C.roundHalfUp(a.adm)));
    td.title = a.adm == null ? "" : t("admRounded", { x: fmt(a.adm) });
    if (a.adm != null && a.adm < C.ADMISSION_MIN) { td.classList.add("pp-warn"); td.title = t("admLow"); }
    return td;
  }

  // Әлі аяқталмаған пәндер: болжам кестесі
  function buildForecastTable(subjects, analyses) {
    const goal = settings.mode !== "letters";
    const table = el("table", "pp-table");
    const hr = el("tr");
    [t("colSubject"), t("colAbs"), t("colR1"), t("colTk2"), t("colRk2"), t("colR2"), t("colAdm"),
      ...(goal ? [t("colExamNeed"), t("colRk2Min"), t("colStatus")] : LETTERS)].forEach(h => hr.appendChild(el("th", null, h)));
    table.appendChild(el("thead")).appendChild(hr);
    const tbody = table.appendChild(el("tbody"));

    subjects.forEach((s, i) => {
      const a = analyses[i], opts = optsFor(s);
      const tr = tbody.appendChild(el("tr"));
      tr.appendChild(el("td", "pp-name", s.name));
      const abs = el("td", a.absences ? "pp-abs" : "pp-na", String(a.absences));
      abs.title = a.absences ? t("absTitle", { n: a.absences }) : t("absNone");
      tr.appendChild(abs);
      tr.appendChild(el("td", null, fmt(a.r1)));
      const tk2 = el("td", "pp-tk2");
      tk2.append(el("span", "pp-muted", fmt(a.tk2Now)), document.createTextNode(" → "),
        el("strong", null, (a.verified ? "" : "≈") + fmt(a.tk2Proj)));
      tk2.title = t("tk2Title", { n: a.emptyLeft }) + (a.verified ? "" : t("approx"));
      tr.appendChild(tk2);
      tr.appendChild(rk2Cell(s, a, opts));
      const r2 = el("td", "pp-r2", fmt(a.r2));
      r2.title = a.r2Known ? t("r2Real") : t("r2Calc");
      tr.appendChild(r2);
      tr.appendChild(admCell(a));

      if (!goal) {
        LETTERS.forEach(l => tr.appendChild(examCell(a.adm, C.minFor(l))));
      } else {
        const plan = C.goalPlan(a, target());
        tr.appendChild(plan.exam ? examCell(a.adm, target()) : el("td", "pp-na", plan.status === "impossible" ? "✕" : "—"));
        const rk = el("td", null, plan.rk2Min == null ? "—" : plan.rk2Min === Infinity ? "✕" : String(plan.rk2Min));
        rk.title = t("rk2MinTitle");
        tr.appendChild(rk);
        tr.appendChild(el("td", "pp-status " + STATUS_CLS[plan.status], t("status")[plan.status]));
      }
    });
    return table;
  }

  // Сессиясы аяқталған пәндер: Grades+ есебі мен Platonus-тағы нақты баға қатар
  function buildSessionTable(items) {
    const table = el("table", "pp-table pp-session");
    const hr = el("tr");
    [t("colSubject"), t("colR1"), t("colR2"), t("colAdm"), t("colExam"), t("colOurs"), t("colPlatonus"), t("colLetter"), t("colMatch")]
      .forEach(h => hr.appendChild(el("th", null, h)));
    table.appendChild(el("thead")).appendChild(hr);
    const tbody = table.appendChild(el("tbody"));
    for (const { s, a } of items) {
      const c = a.check;
      const tr = tbody.appendChild(el("tr"));
      tr.appendChild(el("td", "pp-name", s.name));
      tr.appendChild(el("td", null, fmt(a.r1)));
      tr.appendChild(el("td", null, a.r2Known ? fmt(a.r2) : "—"));
      tr.appendChild(el("td", "pp-adm", c.practice ? "—" : String(C.roundHalfUp(c.adm))));
      tr.appendChild(el("td", null, c.practice ? t("examPractice", { x: fmt(c.exam) }) : c.coursework ? t("examCoursework", { x: fmt(c.exam) }) : fmt(c.exam)));
      const ours = el("td", "pp-r2", String(c.computed));
      if (!c.practice) ours.title = `${fmt(c.adm)} × 0.6 + ${fmt(c.exam)} × 0.4 = ${fmt(C.finalScore(c.adm, c.exam))} → ${c.computed}`;
      tr.appendChild(ours);
      tr.appendChild(el("td", null, fmt(c.page)));
      tr.appendChild(el("td", "pp-letter", c.letter));
      tr.appendChild(el("td", c.ok ? "pp-easy" : "pp-hard", c.ok ? "✓" : "✕"));
    }
    return table;
  }

  function buildRadar(analyses) {
    const r = C.radar(analyses, target());
    const box = el("div", "pp-radar " + (r.reachable === r.total ? "pp-radar-ok" : "pp-radar-bad"));
    box.appendChild(el("strong", null, t("radar", { goal: goalLabel(settings.mode), ok: r.reachable, total: r.total })));
    const w = r.worst;
    if (w && w.plan.status !== "safe") {
      const detail = w.plan.exam ? t("needExam", { x: w.plan.exam }) : t("status")[w.plan.status].toLowerCase();
      box.appendChild(el("span", null, t("radarWorst", { name: w.name, detail })));
    } else {
      box.appendChild(el("span", null, t("radarAllSafe")));
    }
    return box;
  }

  function buildMarkCosts(subjects) {
    const tgt = target();
    const all = subjects.flatMap(s => C.markCosts(s, optsFor(s), tgt, 10)).sort((x, y) => y.admGain - x.admGain).slice(0, 6);
    const box = el("div", "pp-costs");
    box.appendChild(el("h4", null, t("costsTitle")));
    const goal = settings.mode === "letters" ? "A− (90)" : `${goalLabel(settings.mode)} (${tgt})`;
    box.appendChild(el("p", "pp-hint", t("costsHint", { goal })));
    if (!all.length) { box.appendChild(el("p", "pp-muted", t("costsNone"))); return box; }
    const ul = box.appendChild(el("ul"));
    for (const c of all) {
      const li = ul.appendChild(el("li"));
      li.appendChild(el("strong", null, t("costLine", { subject: c.subject, lesson: lesson(c.type), week: c.week })));
      let text = t("costChange", { from: c.absent ? t("absentWord") : c.from, to: c.to, gain: fmt(c.admGain) });
      if (c.examBefore != null && c.examAfter != null && c.examAfter !== c.examBefore) text += t("costExam", { before: c.examBefore, after: c.examAfter });
      else if (c.examBefore == null && c.examAfter != null) text += t("costReach", { after: c.examAfter });
      li.appendChild(document.createTextNode(text));
      if (c.editable) li.appendChild(el("span", "pp-tag", t("tagEditable")));
      else if (c.half === "h1") li.appendChild(el("span", "pp-tag pp-tag-muted", t("tagFirstHalf")));
    }
    return box;
  }

  function buildChecks(checks) {
    if (!checks.length) return null;
    const ok = checks.filter(c => c.ok).length;
    return el("div", ok === checks.length ? "pp-banner pp-banner-ok" : "pp-banner pp-banner-warn",
      ok === checks.length ? t("checksOk", { ok, total: checks.length }) : t("checksBad", { bad: checks.length - ok }));
  }

  function buildNewGrades(found) {
    if (!settings.snapshot) return el("div", "pp-banner", t("firstVisit"));
    if (!found.length) return null;
    const box = el("div", "pp-banner pp-banner-new");
    box.appendChild(el("strong", null, t("newGrades", { n: found.length })));
    box.appendChild(document.createTextNode(found.slice(0, 5)
      .map(f => t("newItem", { subject: f.subject, lesson: lesson(f.type), week: f.week, value: f.value })).join(" · ") + (found.length > 5 ? " ..." : "")));
    const ok = el("button", "pp-btn", t("seen"));
    ok.type = "button";
    ok.addEventListener("click", () => { settings.snapshot = snapshotOf(lastSubjects); saveSettings(); render(); });
    box.appendChild(ok);
    found.forEach(f => f.td && f.td.classList.add("pp-new-cell"));
    return box;
  }

  function segmented(items, current, onPick, cls) {
    const box = el("div", "pp-modes " + (cls || ""));
    for (const [id, label] of items) {
      const b = el("button", id === current ? "pp-mode pp-mode-on" : "pp-mode", label);
      b.type = "button";
      b.addEventListener("click", () => onPick(id));
      box.appendChild(b);
    }
    return box;
  }

  let lastSubjects = [];
  let currentTable = null;

  function render(focusSubject) {
    const table = currentTable;
    if (!table) return;
    const subjects = readSubjects(table);
    if (!subjects.length) return;
    lastSubjects = subjects;
    if (!settings.lang) settings.lang = detectLang(table);
    t = I18N.make(settings.lang);

    const analyses = subjects.map(s => C.analyze(s, optsFor(s)));
    const finished = [], open = [], openAnalyses = [];
    subjects.forEach((s, i) => {
      const a = analyses[i];
      if (a.check) finished.push({ s, a });
      else if (a.adm != null) { open.push(s); openAnalyses.push(a); }
    });

    document.querySelectorAll(".pp-new-cell").forEach(td => td.classList.remove("pp-new-cell"));
    document.getElementById(PANEL_ID)?.remove();
    const panel = el("section", "pp-panel");
    panel.id = PANEL_ID;
    panel.lang = settings.lang;

    const header = panel.appendChild(el("div", "pp-header"));
    header.appendChild(el("strong", "pp-title", "Grades+"));
    header.appendChild(el("span", "pp-sub", t("subtitle")));
    const controls = header.appendChild(el("div", "pp-controls"));
    if (open.length) {
      controls.appendChild(segmented(
        [["letters", t("modeLetters")], ["stipend", t("modeStipend")], ["high", t("modeHigh")]],
        settings.mode, id => { settings.mode = id; saveSettings(); render(); }));
    }
    controls.appendChild(segmented(I18N.LANGS, settings.lang, id => { settings.lang = id; saveSettings(); render(); }, "pp-langs"));

    const news = buildNewGrades(findNewGrades(subjects));
    if (news) panel.appendChild(news);
    if (!settings.snapshot) { settings.snapshot = snapshotOf(subjects); saveSettings(); }
    const checks = buildChecks(finished.map(f => f.a.check));
    if (checks) panel.appendChild(checks);

    if (finished.length) {
      if (open.length) panel.appendChild(el("h4", "pp-section", t("sessionTitle")));
      panel.appendChild(el("div", "pp-scroll")).appendChild(buildSessionTable(finished));
    }
    if (open.length) {
      if (finished.length) panel.appendChild(el("h4", "pp-section", t("forecastTitle")));
      if (settings.mode !== "letters") panel.appendChild(buildRadar(openAnalyses));
      panel.appendChild(el("div", "pp-scroll")).appendChild(buildForecastTable(open, openAnalyses));
      panel.appendChild(buildMarkCosts(open));
    }
    panel.appendChild(el("p", "pp-note", t("note")));

    table.parentNode.insertBefore(panel, table);

    if (focusSubject) {
      const input = panel.querySelector(`.pp-input[data-subject="${CSS.escape(focusSubject)}"]`);
      if (input) { input.focus(); const v = input.value; input.value = ""; input.value = v; }
    }
  }

  let renderTimer = null;
  function scheduleRender(focusSubject) {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(() => render(focusSubject), 350);
  }

  // ---------- 6. БЕТТІ БАҚЫЛАУ ----------
  // Platonus кестені кейін жүктеуі немесе семестр ауысқанда қайта салуы мүмкін.
  let lastSignature = "";
  let observerTimer = null;
  function check() {
    const table = findTable();
    if (!table) return;
    const body = table.querySelector("tbody");
    const signature = (body ? body.textContent.length : 0) + ":" + table.querySelectorAll("tbody tr").length;
    if (table === currentTable && signature === lastSignature && document.getElementById(PANEL_ID)) return;
    currentTable = table;
    lastSignature = signature;
    render();
  }

  loadSettings().then(() => {
    new MutationObserver(mutations => {
      if (mutations.every(m => m.target.closest && m.target.closest("#" + PANEL_ID))) return;
      clearTimeout(observerTimer);
      observerTimer = setTimeout(check, 300);
    }).observe(document.body, { childList: true, subtree: true });
    check();
  });
})();
