const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1277, Count Square Submatrices with All Ones. Give every square to its bottom-right corner. If the largest all-ones square ending at a cell has side k, exactly k squares end there, so the answer is the sum of those sides. Viewers play, pause, step or scrub, switch language, change speed and try random 0/1 grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0, 1], [1, 1, 0], [1, 1, 0]]] },
    ex1: { name: ["Toàn số 1", "All ones"], input: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); return [arr(r(1, 4), () => arr(n, () => (r(0, 4) ? 1 : 0)))];
  },
  code: [
    ["với từng ô (i, j) là 1:", "for each cell (i, j) that is 1:"],
    ["    ở hàng 0 hoặc cột 0:     k = 1", "    in row 0 or column 0:     k = 1"],
    ["    còn lại:     k = 1 + nhỏ nhất(ô trên, ô trái, ô chéo)", "    otherwise:     k = 1 + min(above, left, diagonal)"],
    ["    cộng k vào kết quả          (k hình vuông có góc dưới phải ở đây)", "    add k to the answer          (k squares have their bottom-right corner here)"],
    ["ô là 0:     k = 0", "a cell that is 0:     k = 0"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, D = A.map((x) => x.map(() => 0)), T = []; let tot = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const e = !i || !j; let a = null; if (A[i][j]) { a = e ? null : [D[i - 1][j], D[i][j - 1], D[i - 1][j - 1]]; D[i][j] = e ? 1 : 1 + Math.min(...a); } tot += D[i][j]; T.push({ i, j, a, k: D[i][j], tot }); } const answer = tot, sm = m <= 6 && n <= 8, by = {}; D.flat().forEach((k) => { for (let s = 1; s <= k; s++) by[s] = (by[s] || 0) + 1; }); const inn = T.filter((t) => t.a || (!t.k && t.i && t.j)), show = m * n <= 12 ? T.filter((t) => t.i && t.j) : inn.slice(0, 11);
    push(0, ["Đếm mọi hình vuông toàn số 1", "Count all squares made of 1s"], ["<b>Mọi kích thước</b> đều tính, và các hình được chồng lên nhau.", "<b>Every size</b> counts, and squares may overlap."], { u: 0 });
    push(0, [`${num(answer)} hình vuông`, `${numE(answer)} square${es(answer)}`], [Object.keys(by).length ? Object.keys(by).slice(0, 6).map((s) => `cạnh ${s}: ${num(by[s])}`).join(", ") + "." : "Không có ô 1 nào.", Object.keys(by).length ? Object.keys(by).slice(0, 6).map((s) => `side ${s}: ${numE(by[s])}`).join(", ") + "." : "There is no 1 at all."], { u: 0 });
    push(1, ["Thử mọi hình vuông, soi từng ô?", "Try every square and check each cell?"], ["Bảng 300 × 300 có <b>9 triệu</b> hình vuông, mỗi hình tới 90.000 ô. Quá chậm.", "A 300 × 300 grid holds <b>9 million</b> squares with up to 90,000 cells each. Too slow."], { u: 0 });
    push(2, ["Mỗi hình vuông giao cho góc dưới phải", "Give each square to its bottom-right corner"], ["Hình lớn nhất kết thúc ở một ô có cạnh k thì ô đó có <b>đúng k hình</b>: cạnh 1, 2, …, k. Chỉ cần tính k rồi cộng.", "If the largest square ending at a cell has side k, <b>exactly k</b> end there: sides 1, 2, …, k. Find each k and add."], { u: 0, lines: [0, 3] });
    if (sm) { const e0 = T.filter((t) => !t.i || !t.j).reduce((x, t) => x + t.k, 0); push(2, ["Hàng đầu và cột đầu", "First row and first column"], ["Ở đây hình vuông chỉ có thể có cạnh 1. Ô 1 ghi 1, ô 0 ghi 0.", "Only side 1 fits here. A 1 gets 1, a 0 gets 0."], { u: 1, tot: e0, lines: [1, 4] }); let run = e0; show.forEach((t) => { run += t.k; push(2, t.k ? [`1 + nhỏ nhất(${t.a.join(", ")}) = ${t.k}`, `1 + min(${t.a.join(", ")}) = ${t.k}`] : ["Ô này là 0", "This cell is 0"], t.k ? [`Thêm <b>${t.k}</b> hình vuông có góc ở đây${t.k > 1 ? `, cạnh 1 tới ${t.k}` : ""}. Tổng ${run}.`, `Adds <b>${t.k}</b> square${es(t.k)} ending here${t.k > 1 ? `, sides 1 to ${t.k}` : ""}. Total ${run}.`] : [`Không hình nào kết thúc ở đây. Tổng ${run}.`, `No square ends here. Total ${run}.`], { u: 2, i: t.i, j: t.j, k: t.k, tot: run, lines: t.k ? [0, 2, 3] : [4] }); }); }
    push(2, ["Cộng mọi ô", "Add up all the cells"], [`Tổng là <b>${num(answer)}</b>.`, `The sum is <b>${numE(answer)}</b>.`], { u: 3, tot: answer, lines: [3] });
    end([`<b>${num(answer)}</b> hình vuông.`, `<b>${numE(answer)}</b> square${es(answer)}.`], ["Mỗi ô xem 3 ô bên cạnh: <b>O(m · n)</b>.", "Three neighbours per cell: <b>O(m · n)</b>."], ["Khi đếm, hãy giao mỗi thứ cho <b>một chỗ duy nhất</b> (ở đây là góc dưới phải), rồi đếm theo chỗ.", "When counting, give each thing to <b>one single place</b> (here the bottom-right corner), then count by place."], { u: 3, tot: answer });
    return { answer, steps, A: sm ? A : [[0]], D: sm ? D : [[0]], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, D, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(the grid is too large to draw)"]); else { const m = A.length, n = A[0].length, c = Math.min(46, (W - 12) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 6, X = (j) => x0 + (j + 0.5) * c, Y = (i) => y0 + (i + 0.5) * c, hv = (i, j) => st.u === 3 || (st.u && (!i || !j)) || (st.u === 2 && (i < st.i || (i === st.i && j <= st.j))); A.forEach((row, i) => row.forEach((v, j) => { const cur = st.u === 2 && i === st.i && j === st.j, nb = st.u === 2 && st.k && !cur && i >= st.i - 1 && i <= st.i && j >= st.j - 1 && j <= st.j, h = hv(i, j); g.box("c" + i + "_" + j, X(j), Y(i), c - 4, c - 4, { t: String(h ? D[i][j] : v), size: 17, bold: h, r: 6, c: cur ? (st.k ? "g2" : "red") : nb ? "g1" : h && D[i][j] ? "g2" : v ? "g0" : "line", fill: v ? "tint" : "pane", on: cur || nb }); })); if (st.u === 2 && st.k > 0) g.box("sq", X(st.j) - ((st.k - 1) * c) / 2, Y(st.i) - ((st.k - 1) * c) / 2, st.k * c + 1, st.k * c + 1, { t: "", r: 8, c: "g3", fill: "none", on: true, layer: 2 }); y = y0 + m * c + 10; const lg = st.u ? [g.t(["cạnh lớn nhất kết thúc ở ô", "largest side ending here"])] : [g.t(["bảng đầu vào", "the input grid"])]; if (st.tot != null && !st.done) lg.push(g.t(["tổng ", "total "]) + st.tot); chips("lg", lg, (v, i) => (i ? "g3" : st.u ? "g2" : "g0"), { size: 13.5, h: 26 }); }
    if (st.done) ans([`${out} hình vuông`, `${outE} square${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
