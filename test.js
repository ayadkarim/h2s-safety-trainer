"use strict";
/* Node tests for H2S Safety Trainer. Run: node test.js  (or npm test) */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert(match, "index.html must contain a script block");

const sandbox = { console, globalThis: {} };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(match[1], sandbox);
const core = sandbox.H2S_CORE;
assert(core, "H2S_CORE must be exported by the page script");

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log("  ok - " + name); }
  catch (e) { console.error("  FAIL - " + name + ": " + e.message); process.exitCode = 1; }
}

console.log("H2S Safety Trainer tests");

test("at least 12 branching scenarios", () => {
  assert(core.SCENARIOS.length >= 12, "got " + core.SCENARIOS.length);
});
test("scenario structure is valid (bilingual, choices, branch targets, full-marks path)", () => {
  const errors = core.validateScenarios(core.SCENARIOS);
  assert.strictEqual(errors.length, 0, errors.join("; "));
});
test("every scenario branches to more than one node", () => {
  core.SCENARIOS.forEach((s) => {
    const targets = new Set();
    s.nodes.forEach((n) => n.choices.forEach((c) => { if (c.next) targets.add(c.next); }));
    assert(targets.size >= 2, s.id + " branches to " + targets.size + " node(s)");
  });
});
test("scenario ids are unique", () => {
  const ids = core.SCENARIOS.map((s) => s.id);
  assert.strictEqual(new Set(ids).size, ids.length);
});
test("scenario max score is positive and reachable-best-path sane", () => {
  core.SCENARIOS.forEach((s) => {
    const max = core.scenarioMaxScore(s);
    assert(max >= 20, s.id + " max=" + max); // two full-marks decisions
    assert(max <= 30, s.id + " max=" + max);
  });
});
test("alarm thresholds are 10 / 20 / 100 ppm", () => {
  assert.deepStrictEqual({ ...core.ALARM_THRESHOLDS }, { low: 10, high: 20, idlh: 100 });
});
test("alarmLevel boundaries", () => {
  assert.strictEqual(core.alarmLevel(0), "normal");
  assert.strictEqual(core.alarmLevel(9.9), "normal");
  assert.strictEqual(core.alarmLevel(10), "low");
  assert.strictEqual(core.alarmLevel(19.9), "low");
  assert.strictEqual(core.alarmLevel(20), "high");
  assert.strictEqual(core.alarmLevel(99.9), "high");
  assert.strictEqual(core.alarmLevel(100), "idlh");
  assert.strictEqual(core.alarmLevel(500), "idlh");
  assert.strictEqual(core.alarmLevel(-1), "invalid");
  assert.strictEqual(core.alarmLevel("x"), "invalid");
});
test("quiz has 15 bilingual questions with valid answers", () => {
  assert.strictEqual(core.QUIZ.length, 15);
  core.QUIZ.forEach((q, i) => {
    assert(q.q.ar && q.q.en, "q" + i + " bilingual question");
    assert.strictEqual(q.options.ar.length, q.options.en.length, "q" + i + " option parity");
    assert(q.answer >= 0 && q.answer < q.options.ar.length, "q" + i + " answer in range");
  });
});
test("gradeQuiz: perfect score passes at 100%", () => {
  const answers = core.QUIZ.map((q) => q.answer);
  const r = core.gradeQuiz(answers, core.QUIZ);
  assert.strictEqual(JSON.stringify(r), JSON.stringify({ correct: 15, total: 15, percent: 100, passed: true }));
});
test("gradeQuiz: all wrong fails at 0%", () => {
  const answers = core.QUIZ.map((q) => (q.answer + 1) % q.options.ar.length);
  const r = core.gradeQuiz(answers, core.QUIZ);
  assert.strictEqual(r.percent, 0);
  assert.strictEqual(r.passed, false);
});
test("gradeQuiz: pass boundary at 80% (12/15 passes, 11/15 fails)", () => {
  const mk = (n) => core.QUIZ.map((q, i) => (i < n ? q.answer : (q.answer + 1) % q.options.ar.length));
  assert.strictEqual(core.gradeQuiz(mk(12), core.QUIZ).passed, true);
  assert.strictEqual(core.gradeQuiz(mk(12), core.QUIZ).percent, 80);
  assert.strictEqual(core.gradeQuiz(mk(11), core.QUIZ).passed, false);
});
test("gradeQuiz: unanswered (-1) counts as wrong", () => {
  const r = core.gradeQuiz(core.QUIZ.map(() => -1), core.QUIZ);
  assert.strictEqual(r.correct, 0);
});
test("lessons cover required topics bilingually", () => {
  assert(core.LESSONS.length >= 6);
  core.LESSONS.forEach((l) => {
    assert(l.title.ar && l.title.en);
    assert(l.body.ar.length >= 2 && l.body.en.length >= 2);
  });
  const tags = core.LESSONS.map((l) => l.tag.en).join(" ");
  ["Properties", "Exposure limits", "Detection", "Breathing apparatus", "Wind", "Rescue"]
    .forEach((k) => assert(tags.includes(k), "missing lesson: " + k));
});
test("decision timer and pass mark constants", () => {
  assert.strictEqual(core.DECISION_SECONDS, 30);
  assert.strictEqual(core.PASS_PERCENT, 80);
});
test("page is a single self-contained file (no external resources)", () => {
  assert(!/<script[^>]+src=/i.test(html), "external script found");
  assert(!/<link[^>]+href=/i.test(html), "external stylesheet found");
  assert(!/https?:\/\//i.test(html), "external URL found");
});
test("RTL/LTR and viewport present for iPhone", () => {
  assert(/dir="rtl"/.test(html));
  assert(/viewport-fit=cover/.test(html));
});

console.log(passed + " tests passed" + (process.exitCode ? " (with failures above)" : ""));
if (process.exitCode) process.exit(process.exitCode);
