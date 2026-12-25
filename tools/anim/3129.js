const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3129, Find All Possible Stable Binary Arrays I. Build the array from the left and remember the number of zeros, the number of ones and the last value. Append a zero everywhere, then take away the arrays whose last block just became too long. Viewers play, pause, step or scrub, switch language, change speed and try random small counts of zeros and ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 3, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 2, 1] },
    ex1: { name: ["Quá nhiều số 0", "Far too many zeros"], input: [4, 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 4), r(1, 4), r(1, 3)];
  },
  code: [
    ["cuối0[i][j], cuối1[i][j]:   số mảng có i số 0, j số 1, kết thúc bằng 0 hoặc 1", "end0[i][j], end1[i][j]:   arrays with i zeros and j ones, ending in 0 or 1"],
    ["chỉ toàn một loại số:   1 cách nếu dài không quá giới hạn", "only one kind of value:   1 way if not longer than the limit"],
    ["với mỗi i ≥ 1,   mỗi j ≥ 1:", "for each i ≥ 1,   each j ≥ 1:"],
    ["    cuối0[i][j] = cuối0[i−1][j] + cuối1[i−1][j] − cuối1[i−giới hạn−1][j]", "    end0[i][j] = end0[i−1][j] + end1[i−1][j] − end1[i−limit−1][j]"],
    ["    cuối1[i][j] = cuối0[i][j−1] + cuối1[i][j−1] − cuối0[i][j−giới hạn−1]", "    end1[i][j] = end0[i][j−1] + end1[i][j−1] − end0[i][j−limit−1]"],
    ["trả về cuối0[zero][one] + cuối1[zero][one]          (lấy dư cho 10⁹ + 7)", "return end0[zero][one] + end1[zero][one]          (modulo 10⁹ + 7)"],
  ],

  record([Z, O, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007, mk = () => Array.from({ length: Z + 1 }, () => Array(O + 1).fill(0)), P = mk(), Q = mk(), sm = Z <= 5 && O <= 5, T = [], S0 = []; for (let i = 1; i <= Math.min(Z, L); i++) P[i][0] = 1; for (let j = 1; j <= Math.min(O, L); j++) Q[0][j] = 1; for (let i = 1; i <= Z; i++) for (let j = 1; j <= O; j++) { const bad = i - L - 1 >= 0 ? Q[i - L - 1][j] : null, bad1 = j - L - 1 >= 0 ? P[i][j - L - 1] : null; P[i][j] = (P[i - 1][j] + Q[i - 1][j] - (bad || 0) + M) % M; Q[i][j] = (P[i][j - 1] + Q[i][j - 1] - (bad1 || 0) + M) % M; if (sm) T.push({ i, j, bad, bad1, a: P[i - 1][j], b: Q[i - 1][j], v: P[i][j], w: Q[i][j], a1: P[i][j - 1], b1: Q[i][j - 1] }); } const answer = (P[Z][O] + Q[Z][O]) % M;
    push(0, [`${num(Z)} số 0, ${num(O)} số 1, đoạn tối đa ${num(L)}`, `${numE(Z)} zero${es(Z)}, ${numE(O)} one${es(O)}, runs up to ${numE(L)}`], [`Đếm các cách xếp mà không có <b>quá ${num(L)}</b> số giống nhau đứng liền nhau.`, `Count the orders with no <b>more than ${numE(L)}</b> equal values in a row.`], { it: true });
    push(0, [answer === 0 ? "Không có cách nào" : `Có ${num(answer)} cách xếp`, answer === 0 ? "There is no way" : `There ${answer === 1 ? "is" : "are"} ${numE(answer)} way${es(answer)}`], ["Kết quả lấy dư cho 10⁹ + 7.", "The result is taken modulo 10⁹ + 7."], { it: true });
    push(1, ["Sinh mọi cách xếp?", "Generate every order?"], ["Với 200 số 0 và 200 số 1, số cách <b>vượt mọi máy tính</b>.", "With 200 zeros and 200 ones that is <b>beyond any computer</b>."], { it: true });
    push(2, ["Nhớ số lượng và giá trị cuối", "Keep the counts and the last value"], ["Bảng trái: các mảng kết thúc bằng 0. Bảng phải: kết thúc bằng 1. <b>Toàn một loại số</b> thì điền được ngay.", "Left table: arrays ending in 0. Right: ending in 1. With <b>only one kind</b> we can fill in at once."], { k: -1, lines: [0, 1] });
    T.forEach((t, z) => push(2, [`${t.i} số 0, ${t.j} số 1: ${num(t.v)} và ${num(t.w)}`, `${t.i} zero${es(t.i)}, ${t.j} one${es(t.j)}: ${numE(t.v)} and ${numE(t.w)}`], t.bad ? [`Cuối 0: thêm số 0 vào ${t.a} + ${t.b} mảng, <b>trừ ${t.bad}</b> mảng có đoạn 0 quá dài. Cuối 1 tương tự.`, `Ending in 0: append 0 to ${t.a} + ${t.b} arrays, <b>minus ${t.bad}</b> whose run got too long. Ending in 1 alike.`] : t.bad1 ? [`Cuối 0: ${t.a} + ${t.b}. Cuối 1: ${t.a1} + ${t.b1}, <b>trừ ${t.bad1}</b> mảng có đoạn 1 quá dài.`, `Ending in 0: ${t.a} + ${t.b}. Ending in 1: ${t.a1} + ${t.b1}, <b>minus ${t.bad1}</b> whose run got too long.`] : [`Cuối 0: ${t.a} + ${t.b}. Cuối 1: ${t.a1} + ${t.b1}. <b>Không phải trừ gì</b>.`, `Ending in 0: ${t.a} + ${t.b}. Ending in 1: ${t.a1} + ${t.b1}. <b>Nothing to take away</b>.`], { ...t, k: z, src: t.bad || !t.bad1 ? 0 : 1, lines: [2, 3, 4] })); if (!sm) push(2, ["Điền hai bảng, mỗi ô vài phép tính", "Fill both tables, a few steps per cell"], ["Không cần cộng qua mọi độ dài đoạn.", "No need to add over all run lengths."], { lines: [2, 3, 4] });
    end([`${num(P[Z][O])} + ${num(Q[Z][O])} = <b>${num(answer)}</b> cách.`.replace(/^(\S+) \+ (\S+) =/, (P[Z][O] + Q[Z][O]) >= M ? "$1 + $2, lấy dư được" : "$1 + $2 ="), `${numE(P[Z][O])} + ${numE(Q[Z][O])} = <b>${numE(answer)}</b> way${es(answer)}.`.replace(/^(\S+) \+ (\S+) =/, (P[Z][O] + Q[Z][O]) >= M ? "$1 + $2 leaves" : "$1 + $2 =")], ["Mỗi ô vài phép tính: <b>O(zero × one)</b>.", "A few steps per cell: <b>O(zero × one)</b>."], ["Đếm thừa rồi <b>trừ phần vừa hỏng</b>, rẻ hơn cộng qua mọi độ dài.", "Count too many, then <b>take away what just broke</b>; it beats adding over all lengths."], { k: T.length, fin: true, lines: [5] });
    return { answer, steps, Z, O, L, sm, P: sm ? P : [], Q: sm ? Q : [], out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { Z, O, L, sm, P, Q, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.it) { if (Z + O <= 10) chips("i", [...Array(Z).fill("0"), ...Array(O).fill("1")], (v) => (v === "0" ? "g0" : "g1"), { size: 16, min: 26 }); else note("b", ["(quá nhiều số để vẽ)", "(too many values to draw)"]); chips("l", [[`giới hạn: ${L}`, `limit: ${L}`]], () => "red", { size: 13 }); } else if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(tables too large to draw)"]); else { const c = Math.min(34, (W - 44) / (2 * O + 2)), h = 28, y0 = y + 40, pd = Math.max(0, 54 - ((O + 1) * c) / 2), xs = [W / 2 - c * (O + 1) - 2 - pd, W / 2 + 18 + pd], X = (t, j) => xs[t] + (j + 0.5) * c, Y = (i) => y0 + (i + 0.5) * h, idx = (i, j) => (i === 0 || j === 0 ? -1 : (i - 1) * O + j - 1), hot = {}; if (st.i) { const { i, j } = st; hot[`0_${i}_${j}`] = "g1!"; hot[`1_${i}_${j}`] = "g1!"; if (!st.src) { hot[`0_${i - 1}_${j}`] = "g2!"; hot[`1_${i - 1}_${j}`] = "g2!"; if (st.bad) hot[`1_${i - L - 1}_${j}`] = "red!"; } else { hot[`0_${i}_${j - 1}`] = "g2!"; hot[`1_${i}_${j - 1}`] = "g2!"; hot[`0_${i}_${j - L - 1}`] = "red!"; } } [["kết thúc bằng 0", "ending in 0"], ["kết thúc bằng 1", "ending in 1"]].forEach((w, t) => { g.text("h" + t, xs[t] + ((O + 1) * c) / 2, y + 8, w, { size: 13, c: "ink", bold: true }); for (let j = 0; j <= O; j++) g.text(`c${t}_${j}`, X(t, j), y + 29, j, { size: 11.5, c: "soft" }); for (let i = 0; i <= Z; i++) for (let j = 0; j <= O; j++) { const on = idx(i, j) <= st.k; g.box(`t${t}_${i}_${j}`, X(t, j), Y(i), c - 3, h - 4, { t: on ? (t ? Q : P)[i][j] : "", size: c < 28 ? 12.5 : 14, bold: true, r: 4, ...look(st.fin && i === Z && j === O ? "g2#" : hot[`${t}_${i}_${j}`] || (on ? "" : "-")) }); } }); for (let i = 0; i <= Z; i++) g.text("r" + i, xs[0] - 9, Y(i), i, { size: 11.5, c: "soft" }); y = y0 + (Z + 1) * h + 4; note("ax", ["hàng: số số 0, cột: số số 1", "rows: zeros, columns: ones"], { size: 12.5 }); }
    if (st.done) ans([`${out} cách`, `${outE} way${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
