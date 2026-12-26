#!/usr/bin/env node
/* The check without a browser, for machines where Chrome is missing or cannot start (cloud containers).
   check.js calls it by itself; do not run it directly. It plays the real page in jsdom (every sample, both
   languages, random inputs) and measures text with estimated letter widths, so it is a little stricter than
   Chrome about words near an edge and cannot see fonts. The contact sheet is drawn with resvg.

   node lite.js NNNN page.html source.js sheet.png|- sample phone(0|1) randoms   -> prints REPORT{...}END
   Needs jsdom and @resvg/resvg-js in build/anim-tools (see SKILL.md) or in the folder named by ANIM_TOOLS. */
const fs = require("fs"), path = require("path");
const [id, pageFile, sourceFile, sheet, sample, phoneSheet, randoms] = process.argv.slice(2);
const mod = (n) => require(path.join(path.resolve(process.env.ANIM_TOOLS || "build/anim-tools"), "node_modules", n));
const html = fs.readFileSync(pageFile, "utf8"), P = new Function(fs.readFileSync(sourceFile, "utf8") + "\nreturn PROBLEM;")();
const bad = { phone: new Map(), desk: new Map() }, LANG = ["vi", "en"], PHONE = [320, 360], DESK = [700, 1100];
const report = (where, kind, detail) => { if (!bad[where].has(kind)) bad[where].set(kind, detail); };
const runs = { phone: 0, desk: 0 };

/* 1. the real page: does every step show, without an error or a hole in the words? */
const { JSDOM, VirtualConsole } = mod("jsdom");
for (const [where, width] of [["phone", 340], ["desk", 1100]]) {
  const vc = new VirtualConsole();
  for (const e of ["jsdomError", "error"]) vc.on(e, (x) => report(where, "page error: " + (x.message || x), ""));
  const dom = new JSDOM(html.replace(/<link rel="stylesheet"[^>]*>/, ""), { runScripts: "dangerously", virtualConsole: vc, url: "https://animation.test/", beforeParse(w) {
    w.matchMedia = () => ({ matches: true }); w.ResizeObserver = class { observe() {} };
    Object.defineProperty(w.Element.prototype, "clientWidth", { get: () => width }); } });
  const A = dom.window.animation, d = dom.window.document;
  if (!A) { report(where, "the page did not start", ""); continue; }
  for (const l of LANG) {
    d.querySelector(`#lang [lang=${l}]`).click();
    for (const k of [...Object.keys(P.samples), "random"]) {
      d.querySelector(`#samples [data-k=${k}]`).click(); A.stop();
      for (let i = 0; i < A.run.steps.length; i++) { A.show(i); if (/undefined|NaN|\[object/.test(d.querySelector("main").textContent)) report(where, "hole in the words", `step ${i + 1} [${l} ${k}]`); }
    }
  }
  dom.window.close();
}

/* 2. geometry, from the calls that draw() makes */
const wide = (s, size, bold) => [...String(s)].reduce((a, c) => a + (/[ .,:;'il|()\[\]!]/.test(c) ? .3 : /[mwMW→≤≥×∞%]/.test(c) ? .85 : /[A-ZĐ]/.test(c) ? .68 : .53), 0) * size * (bold ? 1.05 : 1);
function scene(run, st, W, lang, say = () => {}) {
  const g = { W, H: 0, t: (x) => (Array.isArray(x) ? x[lang] : x), boxes: [], texts: [], lines: [] }, keys = new Set(), grow = (y) => { if (y > g.H) g.H = y; };
  const key = (k, ...n) => { if (keys.has(k)) say("the same key twice: " + k); keys.add(k); if (!n.every(Number.isFinite)) say("not a number: " + k); };
  g.box = (k, x, y, w, h, o = {}) => { key(k, x, y, w, h); grow(y + h / 2 + 3); g.boxes.push({ k, x, y, w, h, o }); };
  g.text = (k, x, y, s, o = {}) => { const size = o.size || 15, t = String(g.t(s) ?? ""); key(k, x, y); grow(y + size * .7); g.texts.push({ k, x, y, t, size, o, w: wide(t, size, o.bold) }); };
  g.line = (k, x1, y1, x2, y2, o = {}) => { key(k, x1, y1, x2, y2); grow(Math.max(y1, y2) + 2); g.lines.push({ k, x1, y1, x2, y2, o }); };
  g.tag = (k, x, from, y, words, c = "red") => { g.line(k + "|", x, from, x, y + (y > from ? -9 : 9), { c, w: 2 }); const wd = g.t(words).length * 8.2 + 4; g.text(k + "_", Math.max(wd / 2, Math.min(W - wd / 2, x)), y, words, { c, bold: true, size: 14 }); };
  P.draw(st, g, run);
  return g;
}
const boxSize = (b) => b.o.size || Math.min(b.w, b.h) * .46;
function measure(run, name, W, lang, where) {
  run.steps.forEach((st, i) => {
    const say = (s) => report(where, s.replace(/\d+/g, "#"), `step ${i + 1} [${LANG[lang]} ${name}] ${s}`), g = scene(run, st, W, lang, say), T = [];
    for (const t of g.texts) if (t.t) {
      const l = t.o.a === "start" ? t.x : t.o.a === "end" ? t.x - t.w : t.x - t.w / 2;
      if (l < -3 || l + t.w > W + 3 || t.y - t.size * .6 < -2) say("out: " + t.t);
      if (t.size < 9) say("too small to read: " + t.t);
      T.push({ k: t.k, l, r: l + t.w, u: t.y - t.size * .42, d: t.y + t.size * .42, t: t.t });
    }
    for (const b of g.boxes) {
      if (b.x - b.w / 2 < -3 || b.x + b.w / 2 > W + 3 || b.y - b.h / 2 < -3) say("box out: " + b.k);
      const s = b.o.t === undefined ? "" : String(g.t(b.o.t)), size = boxSize(b), w = wide(s, size, b.o.bold || b.o.fill === "solid");
      if (s && w > b.w + 1) say("wider than box: " + s);
      if (s) T.push({ k: b.k, l: b.x - w / 2, r: b.x + w / 2, u: b.y - size * .42, d: b.y + size * .42, t: s });
    }
    T.forEach((p, a) => T.slice(a + 1).forEach((q) => { if (Math.min(p.r, q.r) - Math.max(p.l, q.l) > 2 && Math.min(p.d, q.d) - Math.max(p.u, q.u) > 2) say(`overlap: ${p.t} / ${q.t}`); }));
    for (const t of T) for (const b of g.boxes) if (b.k !== t.k && (b.o.layer ?? 1) >= 1) {
      const ox = Math.min(t.r, b.x + b.w / 2) - Math.max(t.l, b.x - b.w / 2), oy = Math.min(t.d, b.y + b.h / 2) - Math.max(t.u, b.y - b.h / 2);
      if (ox > 2 && oy > 2 && (ox < (t.r - t.l) * .95 || oy < (t.d - t.u) * .95)) say(`words cross the edge of box ${b.k}: ${t.t}`);
    }
  });
}
for (const [name, input] of [...Object.entries(P.samples).map(([k, s]) => [k, s.input]), ...Array.from({ length: +randoms }, () => ["random", P.random()])]) {
  let run;
  try { run = P.record(input); for (const [where, list] of [["phone", PHONE], ["desk", DESK]]) for (const W of list) for (const lang of [0, 1]) { measure(run, name, W, lang, where); runs[where]++; } }
  catch (e) { report("phone", `[${name}] throws: ${e.message}`, `[${name}] throws: ${e.message}, input ${JSON.stringify(input).slice(0, 200)}`); }
}

/* 3. the contact sheet: every step of one sample with its words */
const C = { ink: "#10131a", soft: "#5a606c", line: "#cfd4dc", pane: "#f3f5f8", red: "#c1121f", g0: "#0b4f8a", g1: "#a85400", g2: "#00756a", g3: "#7a3ea1", g4: "#5b6b00" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"), tint = (c) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(C[c].slice(i, i + 2), 16) * .2 + 204).toString(16).padStart(2, "0")).join("");
const plain = (s) => String(s).replace(/<sup>/g, "^").replace(/<[^>]*>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const wrap = (s, W, size) => { const lines = [""]; for (const w of plain(s).split(" ")) if (wide(lines.at(-1) + " " + w, size) > W) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; return lines; };
function picture(g) {
  const out = [[], [], []], dim = (o) => (o.dim ? (o.dim === true ? .32 : o.dim) : 1);
  for (const { x1, y1, x2, y2, o } of g.lines) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, b = (o.bend || 0) * 2, cx = (x1 + x2) / 2 + dy / len * b, cy = (y1 + y2) / 2 - dx / len * b, a = Math.atan2(y2 - cy, x2 - cx), c = C[o.c || "soft"], tip = (t) => `${x2 - Math.cos(a + t) * 7} ${y2 - Math.sin(a + t) * 7}`;
    out[o.layer ?? 0].push(`<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}${o.arrow ? ` M${tip(.5)} L${x2} ${y2} L${tip(-.5)}` : ""}" fill="none" stroke="${c}" stroke-width="${o.w || 2}" ${o.dash ? 'stroke-dasharray="5 5"' : ""} opacity="${dim(o)}"/>`);
  }
  for (const b of g.boxes) {
    const { o } = b, c = o.c || "line", solid = o.fill === "solid", size = boxSize(b), fill = { pane: C.pane, tint: tint(c), solid: C[c], none: "none" }[o.fill || "pane"];
    out[o.layer ?? 1].push(`<g transform="translate(${b.x} ${b.y})" opacity="${dim(o)}"><rect x="${-b.w / 2}" y="${-b.h / 2}" width="${Math.max(0, b.w)}" height="${Math.max(0, b.h)}" rx="${o.r ?? 6}" fill="${fill}" stroke="${C[c]}" stroke-width="${o.on ? 3 : o.edge ?? 1}" ${o.dash ? 'stroke-dasharray="5 4"' : ""}/><text y="${size * .33}" font-size="${size}" font-weight="${o.bold || solid ? 600 : 400}" fill="${o.ink ? C[o.ink] : solid ? "#fff" : C.ink}" text-anchor="middle">${esc(o.t === undefined ? "" : g.t(o.t))}</text></g>`);
  }
  for (const t of g.texts) out[t.o.layer ?? 2].push(`<text x="${t.x}" y="${t.y + t.size * .33}" font-size="${t.size}" font-weight="${t.o.bold ? 600 : 400}" fill="${C[t.o.c || "soft"]}" text-anchor="${t.o.a || "middle"}" opacity="${dim(t.o)}">${esc(t.t)}</text>`);
  return out.flat().join("");
}
if (sheet !== "-") {
  const run = P.record(sample === "random" ? P.random() : (P.samples[sample] || P.samples.main).input), W = +phoneSheet ? 336 : 440, cols = W < 400 ? 5 : 4;
  const cards = run.steps.map((st, i) => {
    const g = scene(run, st, W, 0), words = [...wrap(`${i + 1}. ${st.title[0]}`, W, 16).map((s) => [s, 16, C.red]), ...wrap(st.text[0], W, 13.5).map((s) => [s, 13.5, C.ink]), ...(st.calc ? wrap(st.calc.map((c) => g.t(c.t)).join("   |   "), W, 13.5).map((s) => [s, 13.5, C.g0]) : [])];
    return { top: words.length * 18 + 10, H: g.H + words.length * 18 + 24, body: words.map(([s, size, c], j) => `<text x="0" y="${j * 18 + 14}" font-size="${size}" fill="${c}">${esc(s)}</text>`).join("") + `<g transform="translate(0 ${words.length * 18 + 10})">${picture(g)}</g>` };
  });
  let y = 0, body = "";
  for (let r = 0; r < cards.length; r += cols) { const row = cards.slice(r, r + cols), H = Math.max(...row.map((c) => c.H)); row.forEach((c, j) => (body += `<g transform="translate(${j * (W + 22) + 11} ${y + 8})"><rect x="-7" y="-6" width="${W + 14}" height="${H}" fill="none" stroke="#bbb"/>${c.body}</g>`)); y += H + 8; }
  const { Resvg } = mod("@resvg/resvg-js"), full = cols * (W + 22);
  fs.writeFileSync(sheet, new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${full}" height="${y + 6}" font-family="Liberation Serif, Georgia, serif"><rect width="100%" height="100%" fill="#fff"/>${body}</svg>`, { font: { loadSystemFonts: true } }).render().asPng());
}
const list = (w) => ({ runs: runs[w], bad: [...bad[w]].slice(0, 12).map(([k, d]) => d || k), more: Math.max(0, bad[w].size - 12) });
console.log("REPORT" + JSON.stringify([list("phone"), list("desk")]) + "END");
