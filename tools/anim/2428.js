const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2428, Maximum Sum of an Hourglass. The shape is fixed by its top left corner, and it always has seven cells. Slide it over every corner, add the seven numbers, and keep the best total. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1, 4, 2, 5], [2, 8, 0, 7, 1], [6, 2, 5, 3, 4], [1, 9, 2, 6, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[6, 2, 1, 3], [4, 2, 1, 5], [9, 2, 8, 7], [4, 1, 2, 9]]] },
    ex1: { name: ["Chỉ có một chỗ đặt", "Only one position"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 5), n = r(3, 5); return [arr(m, () => arr(n, () => r(0, 9)))];
  },
  code: [
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi góc trên trái (i, j),   i ≤ m − 3,   j ≤ n − 3:", "for each top left corner (i, j),   i ≤ m − 3,   j ≤ n − 3:"],
    ["    s = ba ô hàng i,   cộng ô giữa hàng i + 1,   cộng ba ô hàng i + 2", "    s = three cells of row i,   plus the middle of row i + 1,   plus three of row i + 2"],
    ["    tốt nhất = max(tốt nhất,   s)", "    best = max(best,   s)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 6 && n <= 7 && G.every((q) => q.every((v) => v < 1000)), T = []; let answer = 0, bi = 0, bj = 0, ci = 0, cj = 0; const sum = (i, j) => G[i][j] + G[i][j + 1] + G[i][j + 2] + G[i + 1][j + 1] + G[i + 2][j] + G[i + 2][j + 1] + G[i + 2][j + 2]; for (let i = 0; i < m - 2; i++) for (let j = 0; j < n - 2; j++) { const s = sum(i, j), up = s > answer; if (up) { answer = s; bi = i; bj = j; } if (G[i + 1][j + 1] > G[ci + 1][cj + 1]) { ci = i; cj = j; } T.push({ i, j, s, up, a: answer }); } const cnt = (m - 2) * (n - 2), cs = sum(ci, cj);
    push(0, ["Đồng hồ cát có 7 ô", "An hourglass has 7 cells"], ["Ba ô trên, một ô giữa, ba ô dưới. Tìm đồng hồ cát có <b>tổng lớn nhất</b>.", "Three on top, one in the middle, three below. Find the hourglass with the <b>largest sum</b>."], { at: [0, 0] });
    push(0, [`Lớn nhất là ${num(answer)}`, `The best is ${numE(answer)}`], [`Góc trên trái ở hàng ${bi}, cột ${bj}.`, `Its top left corner is at row ${bi}, column ${bj}.`], { at: [bi, bj], win: true });
    push(1, ["Tìm ô giữa lớn nhất?", "Look for the largest middle?"], cs < answer ? [`Ô giữa ${num(G[ci + 1][cj + 1])} lớn nhất nhưng tổng chỉ được <b>${num(cs)}</b>.`, `The middle ${numE(G[ci + 1][cj + 1])} is the largest, yet the sum is just <b>${numE(cs)}</b>.`] : ["Ô giữa chỉ là <b>một trong bảy ô</b>, không quyết định được tổng.", "The middle is only <b>one of seven</b> cells; it does not decide the sum."], { at: [ci, cj], bad: cs < answer });
    push(2, ["Chỉ có bấy nhiêu chỗ đặt", "Only so many positions"], [`Mỗi đồng hồ cát ứng với một góc trên trái: <b>${num(m - 2)} × ${num(n - 2)} = ${num(cnt)}</b> chỗ. Thử hết là xong.`, `Each hourglass has one top left corner: <b>${numE(m - 2)} × ${numE(n - 2)} = ${numE(cnt)}</b> position${es(cnt)}. Just try them all.`], { cor: true, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Góc (${t.i}, ${t.j}): tổng ${num(t.s)}`, `Corner (${t.i}, ${t.j}): sum ${numE(t.s)}`], t.up ? [`Lớn nhất mới: <b>${num(t.a)}</b>.`, `New best: <b>${numE(t.a)}</b>.`] : [`Không hơn <b>${num(t.a)}</b>.`, `No better than <b>${numE(t.a)}</b>.`], { at: [t.i, t.j], s: t.s, a: t.a, up: t.up, lines: [1, 2, 3] })); else push(2, ["Trượt qua mọi góc", "Slide over every corner"], ["Mỗi chỗ 7 phép cộng.", "Seven additions each."], { lines: [1, 2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `Largest sum: <b>${numE(answer)}</b>.`], ["Mỗi góc 7 phép cộng: <b>O(m × n)</b>.", "Seven additions per corner: <b>O(m × n)</b>."], ["Khung nhỏ cố định thì <b>cộng thẳng</b>, không cần tổng dồn.", "For a small fixed shape, <b>add directly</b>; no prefix sums needed."], { at: [bi, bj], win: true, lines: [4] });
    return { answer, steps, G: sm ? G : [], m, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { G, m, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const a = st.at, inn = (i, j) => a && j >= a[1] && j <= a[1] + 2 && (i === a[0] || i === a[0] + 2 || (i === a[0] + 1 && j === a[1] + 1)); table("t", G.map((q) => q.map(String)), (_, i, j) => { if (st.cor) return i <= m - 3 && j <= n - 3 ? "g3!" : ""; if (!inn(i, j)) return "-"; return st.bad ? (i === a[0] + 1 ? "red!" : "red") : st.win ? "g2!" : st.up ? "g2" : "g0"; }, { top: G[0].map((_, j) => String(j)), side: G.map((_, i) => String(i)), sw: 22, max: 44, h: 36, size: 16 }); if (st.cor) note("c", ["tím: các góc trên trái có thể đặt", "purple: possible top left corners"], { size: 12.5 }); if (st.s != null) chips("z", [[`tổng: ${st.s}`, `sum: ${st.s}`], [`tốt nhất: ${st.a}`, `best: ${st.a}`]], (_, i) => (i ? "g2" + (st.up ? "!" : "") : "g0"), { size: 13 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
