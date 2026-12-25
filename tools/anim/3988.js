const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3988, Create Grid With Exactly K Paths I. Force the path everywhere except for one choice with exactly k options: the column where it steps down from row 0 to row 1. Every path is drawn and counted. Viewers play, pause, step or scrub, switch language, change speed and try random sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 5, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 3, 2] },
    ex1: { name: ["Hình kim cương", "The diamond"], input: [3, 3, 4] },
    ex2: { name: ["Không thể", "Impossible"], input: [1, 4, 2] },
  },
  expected: () => undefined,
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 8), r(1, 8), r(1, 4)];
  },
  code: [
    ["nếu lưới chỉ có 1 hàng hoặc 1 cột:   được khi k = 1", "if the grid is 1 cell wide:   possible only for k = 1"],
    ["nếu k ≤ n:   dải hai hàng", "if k ≤ n:   the two-row strip"],
    ["    mở k ô đầu của hàng 0,  cả hàng 1,  cột cuối từ hàng 1 xuống", "    open the first k cells of row 0,  all of row 1,  the last column below"],
    ["nếu k ≤ m:   làm dải hai cột (xoay lại)", "if k ≤ m:   the same strip along the columns"],
    ["nếu m, n ≥ 3:   mở hết, chặn góc trên phải và góc dưới trái", "if m, n ≥ 3:   open all, block the top-right and bottom-left corners"],
    ["còn lại:   trả về []", "otherwise:   return []"],
  ],

  record([m, n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const strip = (m, n) => Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => ((i === 0 && j < k) || i === 1 || (i > 0 && j === n - 1) ? "." : "#")));
    let kind, G; if (Math.min(m, n) === 1) { kind = k === 1 ? "one" : "no"; G = k === 1 ? Array.from({ length: m }, () => Array(n).fill(".")) : null; } else if (k <= n) { kind = "row"; G = strip(m, n); } else if (k <= m) { kind = "col"; const t = strip(n, m); G = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => t[j][i])); } else if (m >= 3 && n >= 3) { kind = "dia"; G = Array.from({ length: m }, () => Array(n).fill(".")); G[0][n - 1] = "#"; G[m - 1][0] = "#"; } else { kind = "no"; G = null; }
    const answer = G ? G.map((q) => q.join("")) : [], open = Array.from({ length: m }, () => Array(n).fill(".")), cnt = (g) => { const C = g.map((q) => q.map(() => 0)); g.forEach((q, i) => q.forEach((v, j) => { if (v === ".") C[i][j] = i + j ? (i ? C[i - 1][j] : 0) + (j ? C[i][j - 1] : 0) : 1; })); return C; }, most = cnt(open)[m - 1][n - 1], P = [];
    if (G) { const go = (i, j, w) => { if (i >= m || j >= n || G[i][j] === "#") return; w = [...w, [i, j]]; if (i === m - 1 && j === n - 1) { P.push(w); return; } go(i, j + 1, w); go(i + 1, j, w); }; go(0, 0, []); if (P.length !== k) throw new Error("wrong number of paths"); }
    const CG = G && cnt(G);
    push(0, ["Đi từ góc trên trái tới góc dưới phải", "From the top-left to the bottom-right"], [`Lưới ${m} × ${n}, chỉ được đi <b>sang phải</b> hoặc <b>xuống dưới</b>, và không qua ô bị chặn.`, `A ${m} × ${n} grid, moving only <b>right</b> or <b>down</b>, never through blocked cells.`], { g: "open" });
    push(0, [`Dựng lưới có đúng ${k} đường`, `Build a grid with exactly ${k} path${es(k)}`], G ? [`Một lưới đúng như hình: có <b>đúng ${k}</b> đường đi.`, `The grid shown works: it has <b>exactly ${k}</b> path${es(k)}.`] : [`Không lưới nào làm được, nên trả về <b>danh sách rỗng</b>.`, "No grid can do it, so the answer is <b>an empty list</b>."], { g: G ? "ans" : "open" });
    push(1, ["Để trống hết?", "Leave everything open?"], [`Lưới trống có <b>${num(most)}</b> đường${most > k ? `, nhiều hơn ${k}` : most === k ? ", ở đây vừa khớp" : `, ít hơn ${k}`}. Chặn ô chỉ làm số đường <b>giảm đi</b>.`, `The open grid has <b>${numE(most)}</b> path${es(most)}${most > k ? `, more than ${k}` : most === k ? ", which fits here" : `, fewer than ${k}`}. Blocking cells only <b>lowers</b> the number.`], { g: "open", cnt: true });
    push(1, ["Thử chặn đủ kiểu?", "Try every way to block?"], ["Lưới 10 × 10 có <b>2¹⁰⁰</b> cách chặn. Phải tự dựng, không thể dò.", "A 10 × 10 grid has <b>2¹⁰⁰</b> ways to block. We must build one, not search."], { g: "open" });
    if (kind === "no") push(2, ["Không đủ chỗ", "Not enough room"], [`Nhiều nhất chỉ có ${num(most)} đường, kể cả khi mở hết. <b>Không thể</b> có ${k}.`, `Even fully open there ${most === 1 ? "is" : "are"} at most ${numE(most)} path${es(most)}. <b>${k} is impossible</b>.`], { g: "open", cnt: true, lines: [Math.min(m, n) === 1 ? 0 : 5] });
    else if (kind === "one") push(2, ["Lưới rộng 1 ô", "A grid one cell wide"], ["Chỉ có <b>một đường thẳng</b>, vừa đúng k = 1.", "There is just <b>one straight way</b>, exactly k = 1."], { g: "ans", path: 0, lines: [0] });
    else { if (kind === "dia") { push(2, ["Không đủ chỗ cho dải", "The strip does not fit"], [`k = ${k} lớn hơn cả ${m} và ${n}. Cần một mẫu khác: <b>hai lựa chọn nối tiếp</b> hai lựa chọn.`, `k = ${k} is larger than both ${m} and ${n}. Another pattern is needed: <b>two choices after two choices</b>.`], { g: "open", lines: [1, 3] }); push(2, ["Chặn hai góc chéo", "Block two opposite corners"], ["Mọi đường phải qua <b>ô giữa</b>: 2 cách vào × 2 cách ra = <b>4</b>.", "Every path must cross <b>the middle cell</b>: 2 ways in × 2 ways out = <b>4</b>."], { g: "ans", lines: [4] }); }
      else { const c = kind === "col"; push(2, ["Chỉ để lại một lựa chọn", "Leave just one choice"], [`Ép đường đi ở mọi chỗ, trừ một chỗ có đúng <b>${k}</b> khả năng: ${c ? "bước từ cột 0 sang cột 1 ở hàng nào" : "bước từ hàng 0 xuống hàng 1 ở cột nào"}.`, `Force the path everywhere except one place with exactly <b>${k}</b> option${es(k)}: ${c ? "the row where it steps from column 0 to column 1" : "the column where it steps from row 0 to row 1"}.`], { g: "none", lines: [c ? 3 : 1] });
        push(2, c ? [`Mở ${k} ô đầu của cột 0`, `Open ${k} cell${es(k)} of column 0`] : [`Mở ${k} ô đầu của hàng 0`, `Open ${k} cell${es(k)} of row 0`], [`Mỗi ô này là <b>một chỗ rẽ</b> có thể chọn.`, "Each of them is <b>one place to turn</b>."], { g: "s1", lines: [2] });
        push(2, c ? ["Mở cả cột 1 và hàng cuối", "Open column 1 and the last row"] : ["Mở cả hàng 1 và cột cuối", "Open row 1 and the last column"], ["Sau khi rẽ, <b>chỉ còn một lối</b> tới đích.", "After the turn, <b>only one way</b> leads to the target."], { g: "ans", hot: true, lines: [2] }); }
      P.forEach((p, q) => push(2, [`Đường thứ ${q + 1}`, `Path ${q + 1}`], kind === "dia" ? ["Vào ô giữa rồi đi ra, <b>mỗi lần hai lối</b>.", "Into the middle and out again, <b>two ways each time</b>."] : (() => { const c = kind === "col", at = c ? p.find((z, i) => p[i + 1][1] === 1 && z[1] === 0)[0] : p.find((z, i) => p[i + 1][0] === 1 && z[0] === 0)[1]; return [`Rẽ ở ${c ? "hàng" : "cột"} <b>${at}</b>.`, `It turns at ${c ? "row" : "column"} <b>${at}</b>.`]; })(), { g: "ans", path: q, lines: [kind === "dia" ? 4 : 2] }));
      push(2, ["Đếm lại cho chắc", "Count to be sure"], [`Mỗi ô = số đường từ trên + số đường từ trái. Góc cuối được <b>${k}</b>.`, `Each cell = paths from above + paths from the left. The last corner shows <b>${k}</b>.`], { g: "ans", cnt: true, lines: [kind === "dia" ? 4 : 2] }); }
    end(G ? [`Lưới có đúng <b>${k}</b> đường.`, `The grid has exactly <b>${k}</b> path${es(k)}.`] : ["Trả về <b>[]</b>.", "Return <b>[]</b>."], ["Chỉ tốn công <b>ghi lưới</b>: m × n ô.", "The only work is <b>writing the grid</b>: m × n cells."], ["Bài dựng hình: tìm một mẫu mà mọi thứ bị ép, chỉ còn <b>một lựa chọn đếm được</b>.", "To construct with an exact count, force everything but <b>one choice you can count</b>."], { g: G ? "ans" : "open", cnt: true, lines: [kind === "row" || kind === "col" ? 2 : kind === "dia" ? 4 : kind === "one" ? 0 : Math.min(m, n) === 1 ? 0 : 5] });
    return { answer, steps, m, n, k, G, kind, P, CO: cnt(open), CG };
  },

  draw(st, g, { m, n, k, G, kind, P, CO, CG }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c0 = kind === "col", cell = (i, j) => (st.g === "open" ? "." : st.g === "none" ? "#" : st.g === "s1" ? ((c0 ? j === 0 && i < k : i === 0 && j < k) ? "." : "#") : G[i][j]), p = st.path !== undefined ? P[st.path] : null, on = (i, j) => p && p.some(([a, b]) => a === i && b === j), C = st.g === "open" ? CO : CG;
    const N = (q) => Array.from({ length: q }, (_, i) => i), t = table("g", N(m).map((i) => N(n).map((j) => (st.cnt && cell(i, j) === "." ? C[i][j] : cell(i, j) === "#" ? "#" : ""))), (v, i, j) => (cell(i, j) === "#" ? "soft" : on(i, j) ? "g2!" : st.cnt && i === m - 1 && j === n - 1 ? "g2!" : (st.hot || st.g === "s1") && (c0 ? j === 0 : i === 0) ? "g1" : "g0"), { top: N(n), side: N(m), sw: 20, max: 48, h: m > 6 ? 30 : 40 });
    if (p) p.slice(1).forEach(([a, b], i) => g.line("p" + i, t.X(p[i][1]), t.Y(p[i][0]), t.X(b), t.Y(a), { c: "g2", w: 4, layer: 2, arrow: i === p.length - 2 }));
    note("n", st.cnt ? ["số: bao nhiêu đường tới ô đó", "numbers: how many paths reach the cell"] : ["xanh: ô mở, #: ô chặn", "blue: open, #: blocked"], { size: 13 }); chips("k", [[`cần ${k} đường`, `need ${k} path${k === 1 ? "" : "s"}`]], () => "g3");
    if (st.done) ans(G ? [`đúng ${k} đường`, `exactly ${k} path${k === 1 ? "" : "s"}`] : ["không thể: []", "impossible: []"]);
    g.text("floor", 0, y, "");
  },
};
