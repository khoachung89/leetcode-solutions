#!/usr/bin/env node
/* Builds the bilingual animation pages: node tools/build_anim.js [number ...]

   tools/anim/NNNN.js   one problem: its examples, the code shown, record(input) and draw(step, g)
   tools/anim/shell.html   the page and player they all share
   -> <problem folder>/animation.html, one self-contained page

   Before writing a page, its record() is run on every case of the problem's tests.json (up to
   `limit` characters of input) and must give the expected answer; on 200 random inputs it must
   agree with solution.js. When a scene takes the input in another form it has input(args) (for a
   class, input([ops, args])) to convert a test, expected(case) to convert its output, and raw(input)
   to turn a random input back into the arguments of solution.js.
   Run tools/gen_readme.py and tools/build_book.py afterwards. */
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const ROOT = path.join(__dirname, "..");
const DIR = path.join(__dirname, "anim");
const wanted = process.argv.slice(2).map((n) => n.padStart(4, "0"));
const shell = fs.readFileSync(path.join(DIR, "shell.html"), "utf8").replace(/\r\n/g, "\n");
const plain = (x) => x === undefined ? x : JSON.parse(JSON.stringify(x));

for (const file of fs.readdirSync(DIR).filter((f) => /^\d{4}\.js$/.test(f)).sort()) {
  const id = file.slice(0, 4);
  if (wanted.length && !wanted.includes(id)) continue;
  const source = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n").trim();
  const problem = new Function(source + "\nreturn PROBLEM;")();
  const folder = ["easy", "medium", "hard"].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => f.startsWith(id + "-")).map((f) => path.join(ROOT, d, f)))[0];
  const meta = JSON.parse(fs.readFileSync(path.join(folder, "meta.json"), "utf8"));

  const tests = JSON.parse(fs.readFileSync(path.join(folder, "tests.json"), "utf8")), { cases } = tests;
  const unordered = (tests.judge?.mode || "").startsWith("unordered");
  const same = (x) => unordered && Array.isArray(x) ? x.map((v) => JSON.stringify(v)).sort() : plain(x);
  const args = (c) => c.input ?? [c.ops, c.args];
  let checked = 0;
  const check = (input, expected) => {
    const run = problem.record(input);
    if (expected !== undefined) assert.deepStrictEqual(same(run.answer), same(expected), `${id}: ${JSON.stringify(input)}`);
    for (const s of run.steps) for (const words of [s.title, s.text, ...(s.calc || []).map((c) => c.t)]) {
      if (Array.isArray(words)) assert(words.length === 2 && words.every(Boolean), `${id}: needs both languages: ${words}`);
      assert(!/undefined|NaN|\[object/.test(words), `${id}: ${words}`);
    }
    assert.deepStrictEqual([...new Set(run.steps.map((s) => s.part))], [0, 1, 2, 3], `${id}: parts out of order`);
    checked++;
    return run;
  };
  for (const c of cases) if (JSON.stringify(args(c)).length <= (problem.limit || 400)) check(problem.input ? problem.input(args(c)) : args(c), problem.expected ? problem.expected(c) : c.output);
  // Random inputs are compared with solution.js, unless a test needs a judge or shared structures.
  const raw = problem.raw || (problem.input || problem.expected ? null : (x) => x);
  const solve = raw && tests.function && !tests.types && (!tests.judge || unordered) ? require(path.join(folder, "solution.js"))[tests.function] : null;
  for (let i = 0; i < 200; i++) { const input = problem.random(); check(input, solve ? solve(...plain(raw(plain(input)))) : undefined); }
  const counts = Object.entries(problem.samples).map(([k, s]) => `${k} ${check(s.input).steps.length} steps`);

  const fill = { ID: String(meta.id), TITLE: meta.title, SLUG: meta.slug, SEARCH: problem.search, PROBLEM: source };
  fs.writeFileSync(path.join(folder, "animation.html"), shell.replace(/__(ID|TITLE|SLUG|SEARCH|PROBLEM)__/g, (_, k) => fill[k]));
  console.log(`${id} ${meta.title}: ${checked} runs checked${solve ? "" : " (random ones not compared with solution.js)"}; ${counts.join(", ")}`);
}
