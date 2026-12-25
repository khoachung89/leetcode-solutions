const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2998, Minimum Number of Operations to Make X and Y Equal. Below y only adding helps. Above y, either subtract all the way or divide: before dividing by 5 or 11 only the nearest multiple below or above is worth visiting. So very few numbers ever appear. Viewers play, pause, step or scrub, switch language, change speed and try random two numbers x and y.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [54, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [26, 1] },
    ex1: { name: ["Chỉ có thể cộng lên", "Only adding is possible"], input: [25, 30] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 130), r(1, 12)];
  },
  code: [
    ["f(v):   v ≤ y:   trả về y − v          (chia chỉ làm xa thêm)", "f(v):   v ≤ y:   return y − v          (dividing only moves away)"],
    ["    tốt = v − y          (trừ dần)", "    best = v − y          (just subtract)"],
    ["    với d = 5 và d = 11,     dư = v mod d:", "    for d = 5 and d = 11,     r = v mod d:"],
    ["        xuống bội gần nhất rồi chia:   dư + 1 + f(⌊v / d⌋)", "        down to the nearest multiple, divide:   r + 1 + f(⌊v / d⌋)"],
    ["        lên bội gần nhất rồi chia:   d − dư + 1 + f(⌊v / d⌋ + 1)", "        up to the nearest multiple, divide:   d − r + 1 + f(⌊v / d⌋ + 1)"],
    ["    nhớ và trả về số nhỏ nhất", "    store and return the smallest"],
  ],

  record([x, y0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(), W0 = new Map(), OP = []; const go = (v) => { if (v <= y0) { if (!M.has(v)) { M.set(v, y0 - v); W0.set(v, null); } return y0 - v; } if (M.has(v)) return M.get(v); const o = [{ k: "s", c: v - y0, t: y0 }]; for (const d of [5, 11]) { const q = v % d, a = Math.floor(v / d); o.push({ k: "d", d, c: q + 1 + go(a), t: a, st: -q }); o.push({ k: "d", d, c: d - q + 1 + go(a + 1), t: a + 1, st: d - q }); } const b = o.reduce((p, z) => (z.c < p.c ? z : p)); M.set(v, b.c); W0.set(v, b); OP.push({ v, o, b }); return b.c; }; const answer = go(x); const path = [[x, ""]]; let v = x; while (v !== y0) { const w = W0.get(v); if (!w || w.k === "s") { path.push([y0, v > y0 ? `−${v - y0}` : `+${y0 - v}`]); break; } if (w.st) path.push([v + w.st, w.st > 0 ? `+${w.st}` : `−${-w.st}`]); path.push([w.t, `÷${w.d}`]); v = w.t; }
    const TT = OP.length > 7 ? [...OP.slice(0, 3), ...OP.slice(-3)] : OP, KN = [...M.keys()].length;
    push(0, [`Biến ${num(x)} thành ${num(y0)}`, `Turn ${numE(x)} into ${numE(y0)}`], ["Mỗi bước: <b>+1</b>, <b>−1</b>, hoặc <b>chia 5</b>, <b>chia 11</b> khi chia hết. Ít bước nhất là mấy?", "Each step: <b>+1</b>, <b>−1</b>, or <b>divide by 5</b> or <b>11</b> when exact. What is the fewest?"], {});
    push(0, [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`], answer ? ["Đường đi ở hình dưới.", "The path is shown below."] : ["Hai số đã bằng nhau.", "The numbers are already equal."], { path });
    push(1, ["Cứ chia khi chia được?", "Divide whenever possible?"], ["Có khi nên <b>cộng thêm</b> để tới bội gần nhất, có khi nên trừ. Phải so sánh.", "Sometimes <b>adding</b> to reach a multiple is better, sometimes subtracting. Compare."], {});
    push(2, ["Chỉ có 5 hướng đáng xét", "Only 5 options are worth trying"], ["Trừ thẳng tới y, hoặc tới bội <b>gần nhất</b> dưới hay trên của 5 hay 11 rồi chia.", "Subtract straight to y, or visit the <b>nearest</b> multiple of 5 or 11 below or above and divide."], { lines: [1, 2, 3, 4] });
    if (x <= y0) push(2, [`${num(x)} ≤ ${num(y0)}: chỉ cộng`, `${numE(x)} ≤ ${numE(y0)}: only add`], [`Chia làm số nhỏ đi, xa y hơn. Cần <b>${num(y0 - x)}</b> bước.`, `Dividing makes it smaller and farther from y. That takes <b>${numE(y0 - x)}</b>.`], { path, lines: [0] });
    TT.forEach((t) => push(2, [`f(${num(t.v)}) = ${num(t.b.c)}`, `f(${numE(t.v)}) = ${numE(t.b.c)}`], [t.b.k === "s" ? "Trừ dần là tốt nhất." : `Tốt nhất: ${t.b.st ? `${t.b.st > 0 ? `cộng ${t.b.st}` : `trừ ${-t.b.st}`} rồi ` : ""}chia ${t.b.d}, còn <b>${num(t.b.t)}</b>.`, t.b.k === "s" ? "Just subtracting is best." : `Best: ${t.b.st ? `${t.b.st > 0 ? `add ${t.b.st}` : `subtract ${-t.b.st}`}, then ` : ""}divide by ${t.b.d}, leaving <b>${numE(t.b.t)}</b>.`], { v: t.v, o: t.o.map((z) => ({ ...z, w: z === t.b, f: M.get(z.t) })), lines: [1, 2, 3, 4, 5] }));
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], [`Chỉ gặp <b>${num(KN)}</b> số khác nhau: <b>O(log x)</b> trạng thái.`, `Only <b>${numE(KN)}</b> different number${es(KN)} came up: <b>O(log x)</b> states.`], ["Phép chia làm số <b>nhỏ rất nhanh</b>: đệ quy có nhớ là đủ, không cần BFS.", "Division <b>shrinks fast</b>: memoized recursion is enough, no BFS needed."], { path, lines: [5] });
    return { answer, steps, x, y0, path, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { x, y0, path, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("z", [`x = ${x}`, `y = ${y0}`], (_, i) => (i ? "g2" : "g0"), { size: 16 });
    if (st.path) { note("pn", ["đường đi:", "the path:"], { size: 13 }); const n = path.length, c = Math.min(82, (W - 50) / Math.max(1, Math.min(n, 5) - 1)), R = Math.ceil(n / 5); path.forEach(([v, o], i) => { const q = Math.floor(i / 5), j = i % 5, m = Math.min(n, 5), px = W / 2 + (j - (m - 1) / 2) * c, py = y + 26 + q * 62; g.box("p" + i, px, py, Math.min(46, c - 22), 30, { t: v, size: 15, bold: true, r: 7, ...look(i === n - 1 ? "g2#" : i ? "g1" : "g0#") }); if (i && j) { g.line("pl" + i, px - c + 25, py, px - 25, py, { c: "soft", w: 2, arrow: true }); g.text("po" + i, px - c / 2, py - 20, o, { size: 13, bold: true, c: "g3" }); } else if (i) g.text("po" + i, px, py - 24, o, { size: 13, bold: true, c: "g3" }); }); y += R * 62 - 8; }
    if (st.o) { note("on", [`các hướng từ ${st.v}:`, `options from ${st.v}:`], { size: 13 }); st.o.forEach((z, i) => { const t = z.k === "s" ? [`trừ dần tới ${z.t}`, `subtract down to ${z.t}`] : [`${z.st ? (z.st > 0 ? "+" : "−") + Math.abs(z.st) + ", " : ""}÷${z.d} → ${z.t}`, `${z.st ? (z.st > 0 ? "+" : "−") + Math.abs(z.st) + ", " : ""}÷${z.d} → ${z.t}`], e = z.k === "s" ? `${z.c}` : `${Math.abs(z.st) + 1} + f(${z.t}) = ${z.c}`; g.box("o" + i, W / 2, y + 16, Math.min(300, W - 14), 28, { t: "", r: 6, ...look(z.w ? "g2!" : "") }); g.text("oa" + i, W / 2 - Math.min(150, W / 2 - 7) + 12, y + 16, t, { size: 14, bold: true, c: "ink", a: "start" }); g.text("oc" + i, W / 2 + Math.min(150, W / 2 - 7) - 12, y + 16, e, { size: 14, bold: true, c: z.w ? "g2" : "soft", a: "end" }); y += 33; }); y += 6; }
    if (st.done) ans([`${out} bước`, `${outE} ${one ? "step" : "steps"}`]);
    g.text("floor", 0, y, "");
  },
};
