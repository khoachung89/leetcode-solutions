#!/usr/bin/env node
/* expand.js 1408 1413 ... : build/anim-src/NNNN.txt (short form, about 30% less to write) -> tools/anim/NNNN.js (full, self-contained).
   check.js runs it by itself when the .txt is newer than the .js. The format is explained in short.md. */
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const ROOT = path.resolve(spawnSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" }).stdout.trim());
const folderOf = (id) => { for (const d of ["easy", "medium", "hard"]) { const f = fs.readdirSync(path.join(ROOT, d)).find((x) => x.startsWith(id + "-")); if (f) return path.join(ROOT, d, f); } throw new Error("no problem " + id); };
function expand(id) {
const src = fs.readFileSync(path.join(ROOT, "build", "anim-src", id + ".txt"), "utf8").replace(/\r/g, "");
const title = JSON.parse(fs.readFileSync(path.join(folderOf(id), "meta.json"))).title;
const cut = (a, b) => { const m = src.match(new RegExp(`^${a}(.*)$`, "m")); if (!m) return null; const from = m.index, rest = src.slice(from + m[0].length + 1), e = b ? rest.search(new RegExp(`^(${b})`, "m")) : rest.length; return [m[1], rest.slice(0, e < 0 ? undefined : e).replace(/\s+$/, "")]; };
const q = JSON.stringify, two = (s) => { const [a, b] = s.split(/ \|\| ?/); return b === undefined ? q(a) : `[${q(a)}, ${q(b)}]`; };
const [search, toy] = cut("search: ")[0].split(" ~ ");
const NAMES = { main: ["Ví dụ chính", "Main example"], leet: ["Ví dụ LeetCode", "LeetCode example"] };
const head = src.slice(0, src.search(/^random:/m)).split("\n").slice(1), samples = [], opts = []; let k = 0;
for (const l of head) { const m = l.match(/^(.+?) = (.*)$/); if (!m) continue; if (["limit", "raw", "input", "expected", "minWidth"].includes(m[1])) { opts.push(`  ${m[1]}: ${m[2]},`); continue; } const nm = NAMES[m[1]] || m[1].split("|"); samples.push(`    ${NAMES[m[1]] ? m[1] : "ex" + ++k}: { name: [${q(nm[0])}, ${q(nm[1])}], input: ${m[2]} },`); }
const rnd = cut("random: ?", "code:"), R = (rnd[0] + "\n" + rnd[1]).trim();
const code = cut("code:", "record")[1].split("\n").map((l) => `    ${two(l)},`).join("\n");
const [ra, rb0] = cut("record ", "draw "), [da, db] = cut("draw ");
let ret = ""; const rb = rb0.replace(/^ret: (.*)$/m, (_, x) => { ret = x; return ""; }).trim(), indent = (s) => s.split("\n").map((l) => (l ? "    " + l : l)).join("\n");
const uses = (s0, w, s = s0.replaceAll("...", " ")) => new RegExp(`(?<![.\\w])${w}\\(`).test(s) || new RegExp(`[(,] ?${w}[,)]`).test(s);
const REC = {
  num: `num = (x) => String(x).replace("-", "−").replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".")`, numE: `numE = (x) => String(x).replace("-", "−").replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",")`,
  es: `es = (x) => (x === 1 ? "" : "s")`,
};
const DRAW = {
  look: `const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };`,
  sizeOf: `const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));`,
  note: `const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };`,
  cells: `const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };`,
  chips: `const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };`,
  table: `const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };`,
  bars: `const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };`,
  graph: `const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };`,
  tree: `const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };`,
  spans: `const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };`,
  ring: `const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };`,
  ans: `const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };`,
};
const need = new Set(), add = (s) => { for (const w of Object.keys(DRAW)) if (!need.has(w) && uses(s, w)) { need.add(w); add(DRAW[w].slice(12)); } }; add(db);
const endU = /(?<![.\w])end\(/.test(rb);
const all = rb;
const pre = [`steps = []`, ...["num", "numE", "es"].filter((w) => uses(all, w)).map((w) => REC[w])];
const push = `push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\\/?b>)/g, "&lt;")), ...extra }); }`;
pre.push(push); if (endU) pre.push(`end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); }`);
const out = `const PROBLEM = {
  search: ${q(`A step-by-step animation, in Vietnamese and English, of LeetCode ${+id}, ${title}. ${search.trim()} Viewers play, pause, step or scrub, switch language, change speed and try random ${toy.trim()}.`)},
  samples: {
${samples.join("\n")}
  },
${opts.length ? opts.join("\n") + "\n" : ""}  random() {
${/\br\(/.test(R) ? "    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));\n" : ""}${/\barr\(/.test(R) ? "    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));\n" : ""}${indent(/^\{/.test(R) ? R.slice(1, -1).trim() : `return ${R.replace(/;$/, "")};`)}
  },
  code: [
${code}
  ],

  record(${ra.replace(/:$/, "")}) {
    const ${pre.join(",\n      ")};
${indent(rb)}
    return { answer, steps${ret ? ", " + ret : ""} };
  },

  draw(st, g, ${da.replace(/:$/, "")}) {
    const { W } = g;
    let y = 0;
${Object.keys(DRAW).filter((w) => need.has(w)).map((w) => "    " + DRAW[w]).join("\n")}
${indent(db)}
    g.text("floor", 0, y, "");
  },
};
`;
fs.writeFileSync(`${ROOT}/tools/anim/${id}.js`, out);
{ const P = new Function(out + "\nreturn PROBLEM;")(), a = Object.values(P.samples)[0].input, b = P.random(); if (!P.input && (!Array.isArray(b) || b.length !== a.length)) { console.log(id + ": random() must return the argument list, like the samples"); process.exit(1); } }
}
for (const a of process.argv.slice(2)) expand(a.padStart(4, "0"));
