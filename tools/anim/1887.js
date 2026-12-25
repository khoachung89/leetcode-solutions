const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1887, Reduction Operations to Make the Array Elements Equal. Follow one element instead of the whole array. It comes down one step of the staircase of different values at a time, so it needs as many operations as there are smaller values. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 3, 8, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 2, 3]] },
    ex1: { name: ["Đã bằng nhau", "Already equal"], input: [[4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 7))];
  },
  code: [
    ["sắp xếp tăng dần", "sort in increasing order"],
    ["bậc = 0,     tổng = 0", "level = 0,     total = 0"],
    ["với i = 1, 2, …, n − 1:", "for i = 1, 2, …, n − 1:"],
    ["    số thứ i khác số ngay trước:     bậc + 1", "    number i differs from the one before:     level + 1"],
    ["    tổng + bậc          (số này phải hạ đúng “bậc” lần)", "    total + level          (this number comes down “level” times)"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice().sort((a, b) => a - b), L = [0]; let answer = 0; const T = []; for (let i = 1; i < n; i++) { L.push(L[i - 1] + (S[i] !== S[i - 1] ? 1 : 0)); answer += L[i]; if (n <= 9) T.push({ i, up: S[i] !== S[i - 1], l: L[i], tot: answer }); } const sm = n <= 9 && S[n - 1] <= 999, U = [...new Set(S)], df = S.reduce((a, v) => a + v - S[0], 0), mx = S[n - 1], M1 = A.map((v) => v), nx = U.length > 1 ? U[U.length - 2] : null;
    push(0, ["Hạ dần cho tới khi bằng nhau", "Step down until all are equal"], ["Mỗi thao tác lấy một số <b>lớn nhất</b> và hạ nó xuống <b>giá trị lớn thứ nhì</b>. Cần mấy thao tác để mọi số bằng nhau?", "Each operation takes a <b>largest</b> number and lowers it to <b>the next largest value</b>. How many until all are equal?"], { a: A });
    push(0, [`Cần ${num(answer)} thao tác`, `${numE(answer)} operation${es(answer)}`], nx != null ? [`Ví dụ thao tác đầu tiên: ${num(mx)} xuống ${num(nx)}.`, `The first one, for example, takes ${numE(mx)} down to ${numE(nx)}.`] : ["Mọi số đã bằng nhau.", "All numbers are equal already."], { a: A });
    push(1, ["Mô phỏng từng thao tác?", "Simulate every operation?"], ["Với 50.000 số có thể cần <b>hơn một tỉ</b> thao tác, mỗi lần lại phải tìm số lớn nhất.", "50,000 numbers may take <b>over a billion</b> operations, each searching for the largest."], { a: A });
    push(2, ["Các giá trị là một cầu thang", "The values form a staircase"], ["Mỗi thao tác hạ một số <b>đúng một bậc</b>. Vậy mỗi số cần đúng bằng <b>số giá trị khác nhau nhỏ hơn nó</b>.", "Each operation lowers one number by <b>exactly one step</b>. So a number needs as many as <b>the different values below it</b>."], { a: A, st: true });
    push(2, ["Sắp xếp để thấy các bậc", "Sort to see the steps"], ["Số nhỏ nhất ở bậc 0, không cần hạ.", "The smallest is at level 0 and never moves."], { a: S, k: 1, tot: 0, st: true, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Số ${S[t.i]}: bậc ${t.l}`, `Number ${S[t.i]}: level ${t.l}`], [`${t.up ? "Giá trị mới nên <b>lên một bậc</b>." : "Bằng số trước nên cùng bậc."} Cộng ${t.l}.`, `${t.up ? "A new value, so <b>one level up</b>." : "Same as before, same level."} Add ${t.l}.`], { a: S, k: t.i + 1, i: t.i, tot: t.tot, st: true, lines: t.up ? [2, 3, 4] : [2, 4] })); else push(2, ["Cộng bậc của từng số", "Add up the levels"], ["Một lượt là xong.", "One pass is enough."], { a: S, k: n, lines: [2, 3, 4] });
    end([`Cần <b>${num(answer)}</b> thao tác.`, `<b>${numE(answer)}</b> operation${es(answer)} needed.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Mô phỏng quá lâu? <b>Theo dõi từng phần tử</b> xem nó góp bao nhiêu.", "Simulation too long? <b>Follow a single element</b> and count its share."], { a: S, k: n, st: true, lines: [5] });
    return { answer, steps, S: sm ? S : [], L: sm ? L : [], U: sm ? U : [], n, sm, mx, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, L, U, n, sm, mx, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const H = 128, u = Math.min(44, (W - 60) / n), x0 = (W - 24 - u * n) / 2, X = (i) => x0 + (i + 0.5) * u, yb = y + 30 + H, Y = (v) => yb - (v / mx) * H; if (st.st) U.forEach((v, q) => { g.line("u" + q, x0 - 6, Y(v), x0 + n * u + 6, Y(v), { c: "g3", w: 1.4, dash: true, layer: 0 }); if (!q || Math.abs(Y(v) - Y(U[q - 1])) > 12) g.text("ul" + q, x0 + n * u + 20, Y(v), String(q), { size: 14, bold: true, c: "g3" }); }); st.a.forEach((v, i) => { const now = st.i === i, k = st.k != null && i < st.k; g.box("b" + i, X(i), (yb + Y(v)) / 2, u - 14, yb - Y(v), { t: "", r: 3, c: now ? "g1" : k ? "g2" : "g0", fill: "tint", on: now }); if (k) g.text("l" + i, X(i), Y(v) - 11, `+${L[i]}`, { size: 14, bold: true, c: now ? "g1" : "g2" }); g.text("t" + i, X(i), yb + 14, String(v), { size: 16, bold: true, c: now ? "g1" : "ink" }); }); g.line("ax", x0 - 6, yb, x0 + n * u + 6, yb, { c: "soft", w: 1.6 }); y = yb + 32; if (st.tot != null) chips("c", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
