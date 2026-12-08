// =====================================================
//  calc.test.js — формулаларды тексеретін тесттер
//  Іске қосу:  node calc.test.js   (немесе  npm test)
//  test/fixture-enu.json — нақты ЕҰУ журналынан алынған мәндер
//  (аты-жөн мен оқытушылар алынып тасталған).
// =====================================================

const assert = require("assert");
const C = require("./calc.js");
const subjects = require("./test/fixture-enu.json");
const oldSemester = require("./test/fixture-enu-old.json");

let passed = 0;
function test(name, fn) { fn(); passed++; console.log("✓ " + name); }
const close = (a, b, eps = 0.01) => Math.abs(a - b) <= eps;
const byName = n => subjects.find(s => s.name === n);

test("Ұяшықтар: баға, е.а., бос, жоқ (ж / н / n)", () => {
  assert.deepStrictEqual(C.cellKind("91"), { kind: "mark", value: 91 });
  assert.deepStrictEqual(C.cellKind("е.а."), { kind: "skip" });
  assert.deepStrictEqual(C.cellKind(""), { kind: "empty" });
  for (const a of ["ж", "Ж", "н", "n", "Н/Б"]) assert.strictEqual(C.cellKind(a).kind, "absent", a);
});

test("ТК: әр сабақ түрінде Platonus мәнімен сәйкес (барлық 17 жол)", () => {
  for (const s of subjects) for (const g of s.groups) {
    if (g.tk1Page != null) assert.ok(close(C.groupTK(g.h1).current, g.tk1Page), `${s.name} ${g.code}`);
  }
});

test("«Жоқ» 0 болып есептеледі: Жүйелік программалау, дәріс → 76.0", () => {
  const g = byName("Жүйелік программалау").groups[0];
  const tk = C.groupTK(g.h1);
  assert.ok(close(tk.current, 76));
  assert.strictEqual(tk.absent, 1);
});

test("Салмақтар ТК1 ОБЩ және ТК2 ОБЩ арқылы расталады (5 пән)", () => {
  for (const s of subjects) {
    const a = C.analyze(s);
    assert.ok(a.verified, s.name);
    const tk2 = C.analyze({ ...s, tk2TotalPage: null }).tk2Now;
    assert.ok(close(tk2, s.tk2TotalPage, 0.02), s.name + " " + tk2);
  }
});

test("Р1 = (ТК1 ОБЩ + РК1) / 2 және допуск (Р2 = 0) Platonus-пен сәйкес", () => {
  for (const s of subjects) {
    assert.ok(close(C.rating(s.tk1TotalPage, s.rk1), s.r1Page), s.name);
    assert.strictEqual(Math.round(C.admission(s.r1Page, 0)), s.admPage, s.name);
  }
});

test("ТК2 болжамы: бос сабақтар орташамен толады", () => {
  const a = C.analyze(byName("Жүйелік программалау"));
  assert.ok(close(a.tk2Proj, 92.58));
});

test("Емтиханнан қажетті балл: кепілді және шекаралық", () => {
  // допуск 91: кепілді 89 (89 × 0.4 + 54.6 = 90.2), шекаралық 88 (89.8 → 90)
  assert.deepStrictEqual(C.examNeeded(91, 90), { exam: 89, edge: 88 });
  assert.deepStrictEqual(C.examNeeded(90, 95), { impossible: true });
  assert.deepStrictEqual(C.examNeeded(95, 50), { exam: 50, edge: 50 });
  // Пайдаланушы сценарийі: допуск 88.50 → кепілді 93, шекаралық 91
  assert.deepStrictEqual(C.examNeeded(88.5, 90), { exam: 93, edge: 91 });
});

test("РК2 = ТК ОБЩ: Жүйелік программалау → A− үшін кепілді 91", () => {
  const a = C.analyze(byName("Жүйелік программалау"), { rk2Source: "total" });
  assert.ok(close(a.adm, 89.58));
  assert.deepStrictEqual(C.examNeeded(a.adm, 90), { exam: 91, edge: 90 });
});

test("Стипендия радары: 70 және 90 мақсаттары", () => {
  const all = subjects.map(s => C.analyze(s));
  assert.strictEqual(C.radar(all, C.GOALS.stipend.min).reachable, 5);
  const plan = C.goalPlan(C.analyze(byName("Жүйелік программалау")), 90);
  assert.strictEqual(plan.exam, 94);        // РК2 = РК1 (84) болса, кепілді балл
  assert.ok(plan.rk2Min > 0 && plan.rk2Min < 100);
});

test("Бір бағаның құны: 13-аптадағы 40 ең әсерлі бағалардың бірі", () => {
  const costs = C.markCosts(byName("Жүйелік программалау"), {}, 90);
  assert.ok(costs.length >= 2);
  const w13 = costs.find(c => c.week === 13 && c.from === "40");
  assert.ok(w13 && w13.admGain > 0 && w13.examAfter < w13.examBefore);
});

test("Қорытынды баға формуласын өзін-өзі тексеру", () => {
  const fake = { ...byName("Ақпарат және кодтау теориясы"), admPage: 90, examPage: 80, finalPage: 86 };
  assert.ok(C.analyze(fake).check.ok);                          // 90 × 0.6 + 80 × 0.4 = 86
  assert.ok(!C.analyze({ ...fake, finalPage: 70 }).check.ok);
});

test("Әріптік баға", () => {
  assert.strictEqual(C.letterFor(95), "A");
  assert.strictEqual(C.letterFor(89.9), "B+");
  assert.strictEqual(C.letterFor(49), "FX");
});

test("Өткен семестр: қорытынды баға 7 пәннің 7-уінде Platonus-пен сәйкес", () => {
  let checked = 0;
  for (const s of oldSemester) {
    const a = C.analyze(s);
    assert.ok(a.check, s.name);
    assert.ok(a.check.ok, `${s.name}: ${a.check.computed} ≠ ${a.check.page}`);
    assert.ok(a.check.admOk, s.name + " допуск");
    checked++;
  }
  assert.strictEqual(checked, 7);
});

test("Өткен семестр: курстық жұмыс емтиханның орнына алынады", () => {
  const a = C.analyze(oldSemester.find(s => s.name.startsWith("Алгоритмдер")));
  assert.ok(a.check.coursework);
  assert.strictEqual(a.check.computed, 98);   // 97.36 × 0.6 + 100 × 0.4 = 98.4 → 98
});

test("Өткен семестр: салмақтар барлық пәнде расталады (дәріс/СӨЖ/практика жаңа құрылымы)", () => {
  for (const s of oldSemester.filter(s => s.groups.length > 1)) assert.ok(C.analyze(s).verified, s.name);
});

test("ЕҰУ құрылымдарының бәрі: Д+СӨЖ+Зерт, Д+СӨЖ+Пр, Д+СӨЖ+Пр+Зерт, Пр+СӨЖ", () => {
  const cases = [
    [["L", "SRO", "Lab"], [80, 90, 100], 0.2 * 80 + 0.3 * 90 + 0.5 * 100],
    [["L", "SRO", "P"], [80, 90, 100], 0.2 * 80 + 0.3 * 90 + 0.5 * 100],
    [["L", "SRO", "P", "Lab"], [80, 90, 100, 70], 0.2 * 80 + 0.3 * 90 + 0.2 * 100 + 0.3 * 70],
    [["P", "SRO"], [80, 90], 85]
  ];
  for (const [types, tk, total] of cases) {
    const { weights, verified } = C.pickWeights(types, tk, total);
    assert.ok(verified, types.join(","));
    assert.ok(close(C.weightedTotal(types, tk, weights), total), types.join(","));
  }
});

test("Бір түр екі жолда (екі зертхана тобы): салмақ тең бөлінеді", () => {
  const types = ["L", "SRO", "Lab", "Lab"];
  const tk = [80, 90, 100, 60];
  const total = 0.2 * 80 + 0.3 * 90 + 0.5 * 80;   // зертхана орташасы 80
  const { weights, verified } = C.pickWeights(types, tk, total);
  assert.ok(verified);
  assert.ok(close(C.weightedTotal(types, tk, weights), total));
});

test("РК2 = СӨЖ-дің ТК2-сі: Жүйелік программалау → A− үшін кепілді 94", () => {
  const s = byName("Жүйелік программалау");
  const a = C.analyze(s, { rk2Source: "SRO" });
  assert.ok(close(a.rk2, 85.83));                  // (95+95+100+100+85+40) / 6
  assert.deepStrictEqual(C.examNeeded(a.adm, 90), { exam: 94, edge: 92 });
  // СӨЖ 14-апта = 80 болса: СӨЖ ТК2 = 85
  const s80 = JSON.parse(JSON.stringify(s));
  s80.groups[1].h2[6] = "80";
  s80.tk2TotalPage = null;
  const b = C.analyze(s80, { rk2Source: "SRO" });
  assert.ok(close(b.rk2, 85));
  assert.deepStrictEqual(C.examNeeded(b.adm, 90), { exam: 94, edge: 93 });
});

console.log(`\nБарлығы ${passed} тест өтті ✅`);
