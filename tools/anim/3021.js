const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3021, Alice and Bob Playing Flower Game. Every turn removes exactly one flower, so the game always lasts x + y turns and no choice matters. Alice takes the odd turns, so she wins when x + y is odd: a checkerboard, half of all pairs. Viewers play, pause, step or scrub, switch language, change speed and try random two limits n and m.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2] },
    ex1: { name: ["Chỉ một cặp", "Only a single pair"], input: [1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 8), r(1, 8)];
  },
  code: [
    ["trò chơi luôn kéo dài x + y lượt,     Alice đi lượt 1, 3, 5, ...", "the game always lasts x + y turns,     Alice takes turns 1, 3, 5, ..."],
    ["Alice hái bông cuối     ⇔     x + y lẻ", "Alice takes the last flower     ⇔     x + y is odd"],
    ["trả về ⌊n · m / 2⌋", "return ⌊n · m / 2⌋"],
  ],

  record([n, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 8 && m <= 8, answer = Math.floor(n * m / 2), x = Math.min(n, 2), y = Math.min(m, x === 2 ? 3 : 2), t = x + y, G = []; let a = x, b = y; for (let i = 0; i <= t; i++) { G.push([a, b]); if (i % 2 === 0 ? a : !b) a--; else b--; } const od = Math.ceil(n / 2) * Math.floor(m / 2) + Math.floor(n / 2) * Math.ceil(m / 2);
    push(0, ["Hái bông cuối cùng là thắng", "Whoever takes the last flower wins"], [`Hai luống có x và y bông (x ≤ ${num(n)}, y ≤ ${num(m)}). Mỗi lượt hái <b>một bông</b>, Alice đi trước. Bao nhiêu cặp (x, y) Alice thắng?`, `Two lanes hold x and y flowers (x ≤ ${numE(n)}, y ≤ ${numE(m)}). Each turn takes <b>one flower</b>, Alice first. For how many pairs (x, y) does she win?`], { G: [x, y] });
    push(0, [`Alice thắng ${num(answer)} cặp`, `Alice wins ${numE(answer)} pair${es(answer)}`], [`Trong tất cả <b>${num(n * m)}</b> cặp.`, `Out of <b>${numE(n * m)}</b> pairs in all.`], { all: true });
    push(1, ["Tính thắng thua cho từng cặp?", "Work out win or lose for each pair?"], ["Tới 100.000 × 100.000 cặp: <b>10 tỉ</b>. Quá nhiều.", "Up to 100,000 × 100,000 pairs: <b>10 billion</b>. Too many."], { G: [x, y] });
    G.slice(1).forEach(([p, q], i) => push(2, [`Lượt ${i + 1}: ${i % 2 ? "Bob" : "Alice"} hái`, `Turn ${i + 1}: ${i % 2 ? "Bob" : "Alice"} picks`], i + 1 === t ? [`Hết hoa. Ván dài đúng ${x} + ${y} = <b>${t}</b> lượt, hái luống nào cũng vậy.`, `No flowers left. The game took ${x} + ${y} = <b>${t}</b> turns, whichever lanes were used.`] : [`Còn <b>${p + q}</b> bông. Hái luống nào thì tổng cũng chỉ <b>bớt 1</b>.`, `<b>${p + q}</b> left. Either lane, the total just <b>drops by 1</b>.`], { G: [p, q], tn: i + 1, lines: [0] }));
    push(2, ["Alice đi các lượt lẻ", "Alice takes the odd turns"], ["Nên Alice thắng đúng khi <b>x + y lẻ</b>. Các ô ấy xếp thành <b>bàn cờ</b>.", "So she wins exactly when <b>x + y is odd</b>. Those cells form a <b>checkerboard</b>."], { all: true, lines: [1] });
    push(2, ["Đúng một nửa số ô, làm tròn xuống", "Half of the cells, rounded down"], [`Lẻ + chẵn hoặc chẵn + lẻ: ${num(od)} = ⌊${num(n * m)} / 2⌋.`, `Odd + even or even + odd: ${numE(od)} = ⌊${numE(n * m)} / 2⌋.`], { all: true, lines: [1, 2] });
    end([`Alice thắng <b>${num(answer)}</b> cặp.`, `Alice wins <b>${numE(answer)}</b> pair${es(answer)}.`], ["Một phép nhân: <b>O(1)</b>.", "One multiplication: <b>O(1)</b>."], ["Trước khi tính chiến thuật, hỏi: người chơi có <b>thật sự chọn</b> được gì không?", "Before planning a strategy ask: do the players <b>really choose</b> anything?"], { all: true, lines: [2] });
    return { answer, steps, n, m, sm, x0: x, y0: y, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { n, m, sm, x0, y0, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.G) { note("wn", [`ván mẫu với x = ${x0}, y = ${y0}:`, `a sample game with x = ${x0}, y = ${y0}:`], { size: 13 }); [[x0, st.G[0], "x"], [y0, st.G[1], "y"]].forEach(([all, left, nm], q) => { const cx = W / 2 + (q - 0.5) * Math.min(150, W / 2 - 10); g.box("ln" + q, cx, y + 26, 128, 48, { t: "", r: 8, ...look("soft") }); for (let i = 0; i < all; i++) g.box("f" + q + "_" + i, cx + (i - (all - 1) / 2) * 32, y + 26, 24, 24, { t: "", r: 12, layer: 2, ...look(i < left ? (q ? "g3#" : "g1#") : "~") }); g.text("lt" + q, cx, y + 62, `${nm} = ${left}`, { size: 13, bold: true, c: "ink" }); }); y += 78; if (st.tn) chips("t", Array.from({ length: x0 + y0 }, (_, i) => (i % 2 ? "Bob" : "Alice")), (_, i) => (i < st.tn ? (i % 2 ? "g4" : "g2") + (i === st.tn - 1 ? "!" : "") : "-"), { size: 12.5, h: 24 }); }
    if (st.all) { if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { note("an", ["x là hàng, y là cột; ô xanh lá: Alice thắng", "x is the row, y the column; green: Alice wins"], { size: 12.5 }); table("t", Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => i + j + 2)), (v) => (v % 2 ? "g2!" : ""), { top: Array.from({ length: m }, (_, j) => j + 1), side: Array.from({ length: n }, (_, i) => i + 1), sw: 20, max: 40, h: 28, size: 15 }); note("sn", ["số trong ô là x + y", "each cell shows x + y"], { size: 12.5 }); } }
    if (st.done) ans([`${out} cặp`, `${outE} ${one ? "pair" : "pairs"}`]);
    g.text("floor", 0, y, "");
  },
};
