#!/usr/bin/env node
/* Builds the bilingual animation pages: node tools/build_anim.js [number ...]

   tools/anim/NNNN.js   one problem: its examples, the code shown, record(input) and draw(step, g)
   tools/anim/shell.html   the page and player they all share
   -> <problem folder>/animation.html, one self-contained page

   Before writing a page, its record() is run on every case of the problem's tests.json (up to
   `limit` characters of input) and on random inputs, and must give the expected answer.
   Run tools/gen_readme.py and tools/build_book.py afterwards. */
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const ROOT = path.join(__dirname, "..");
const DIR = path.join(__dirname, "anim");
const wanted = process.argv.slice(2).map((n) => n.padStart(4, "0"));
const shell = fs.readFileSync(path.join(DIR, "shell.html"), "utf8").replace(/\r\n/g, "\n");
const sorted = (x) => Array.isArray(x) ? [...x].sort((a, b) => a - b) : x;

for (const file of fs.readdirSync(DIR).filter((f) => /^\d{4}\.js$/.test(f)).sort()) {
  const id = file.slice(0, 4);
  if (wanted.length && !wanted.includes(id)) continue;
  const source = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n").trim();
  const problem = new Function(source + "\nreturn PROBLEM;")();
  const folder = ["easy", "medium", "hard"].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => f.startsWith(id + "-")).map((f) => path.join(ROOT, d, f)))[0];
  const meta = JSON.parse(fs.readFileSync(path.join(folder, "meta.json"), "utf8"));

  const { cases } = JSON.parse(fs.readFileSync(path.join(folder, "tests.json"), "utf8"));
  let checked = 0;
  const check = (input, expected) => {
    const run = problem.record(input);
    if (expected !== undefined) assert.deepStrictEqual(sorted(run.answer), sorted(expected), `${id}: ${JSON.stringify(input)}`);
    for (const s of run.steps) for (const words of [s.title, s.text, ...(s.calc || []).map((c) => c.t)]) {
      if (Array.isArray(words)) assert(words.length === 2 && words.every(Boolean), `${id}: needs both languages: ${words}`);
      assert(!/undefined|NaN|\[object/.test(words), `${id}: ${words}`);
    }
    assert.deepStrictEqual([...new Set(run.steps.map((s) => s.part))], [0, 1, 2, 3], `${id}: parts out of order`);
    checked++;
    return run;
  };
  for (const c of cases) if (JSON.stringify(c.input).length <= (problem.limit || 400)) check(problem.input ? problem.input(c.input) : c.input, problem.expected ? problem.expected(c) : c.output);
  for (let i = 0; i < 200; i++) check(problem.random());
  const counts = Object.entries(problem.samples).map(([k, s]) => `${k} ${check(s.input).steps.length} steps`);

  const fill = { ID: String(meta.id), TITLE: meta.title, SLUG: meta.slug, SEARCH: problem.search, PROBLEM: source };
  fs.writeFileSync(path.join(folder, "animation.html"), shell.replace(/__(ID|TITLE|SLUG|SEARCH|PROBLEM)__/g, (_, k) => fill[k]));
  console.log(`${id} ${meta.title}: ${checked} runs checked; ${counts.join(", ")}`);
}
