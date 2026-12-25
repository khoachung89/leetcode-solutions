const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2875, Minimum Size Subarray in Infinite Array. Take out whole copies first: the division says how many. The remainder is less than one copy, so its shortest window lies inside two copies side by side, and a sliding window finds it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and small targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 4], 27] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 2, 3], 4] },
    ex1: { name: ["Không tạo được tổng", "The sum cannot be made"], input: [[2, 4, 6, 8], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(1, 6)), r(3, 40)];
  },
  code: [
    ["tổng = tổng một bản sao,     q = đích / tổng (phần nguyên),     dư = đích mod tổng", "total = sum of one copy,     q = target / total (whole part),     rem = target mod total"],
    ["dư = 0:   trả về q × n", "rem = 0:   return q × n"],
    ["trượt cửa sổ trên hai bản sao nối nhau:", "slide a window over two copies side by side:"],
    ["    thêm số bên phải;   chừng nào tổng cửa sổ > dư:   bỏ số bên trái", "    add the right number;   while the window sum > rem:   drop the left number"],
    ["    bằng dư:   tốt = min(tốt, độ dài)", "    equal to rem:   best = min(best, length)"],
    ["trả về q × n + tốt,     hoặc −1", "return q × n + best,     or −1"],
  ],

  record([A, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 6 && A.every((v) => v < 1000), tot = A.reduce((a, b) => a + b, 0), q = Math.floor(t / tot), rem = t % tot, T = []; let best = Infinity, W1 = null; if (rem) { let l = 0, s = 0; for (let k = 0; k < 2 * n; k++) { s += A[k % n]; while (s > rem) { s -= A[l % n]; l++; } const hit = s === rem, up = hit && k - l + 1 < best; if (up) { best = k - l + 1; W1 = [l, k]; } if (sm) T.push({ l, r: k, s, hit, up, b: best === Infinity ? null : best }); } } const answer = rem === 0 ? q * n : best === Infinity ? -1 : q * n + best;
    push(0, [`Đoạn ngắn nhất có tổng ${num(t)}`, `Shortest stretch with sum ${numE(t)}`], ["Mảng được nối với chính nó <b>vô hạn lần</b>.", "The array is joined to itself <b>forever</b>."], {});
    push(0, answer < 0 ? ["Không có đoạn nào", "There is none"] : [`Dài ${num(answer)} phần tử`, `It takes ${numE(answer)} element${es(answer)}`], answer < 0 ? ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."] : [`${num(q)} bản sao trọn vẹn${rem ? ` và ${best} số nữa` : ""}.`, `${numE(q)} whole cop${q === 1 ? "y" : "ies"}${rem ? ` and ${best} more number${es(best)}` : ""}.`], {});
    push(1, ["Trượt cửa sổ trên mảng thật dài?", "Slide over a very long array?"], ["Đích tới 1.000.000.000: phải nối <b>quá nhiều</b> bản sao.", "The target goes up to 1,000,000,000: <b>far too many</b> copies."], {});
    push(2, [`${num(t)} = ${num(q)} × ${num(tot)} + ${num(rem)}`, `${numE(t)} = ${numE(q)} × ${numE(tot)} + ${numE(rem)}`], rem ? [`Bản sao trọn vẹn có tổng ${num(tot)}. Phần lẻ ngắn hơn một bản sao nên phải có tổng <b>${num(rem)}</b>.`, `A whole copy sums to ${numE(tot)}. The rest is shorter than a copy, so it must sum to <b>${numE(rem)}</b>.`] : ["Chia hết: chỉ cần các bản sao trọn vẹn.", "It divides evenly: whole copies are enough."], { cut: true, lines: rem ? [0] : [0, 1] });
    T.forEach((w) => push(2, w.hit ? [`Tổng ${w.s}: vừa đúng, dài ${w.r - w.l + 1}`, `Sum ${w.s}: a match, length ${w.r - w.l + 1}`] : [`Tổng ${w.s}: ${w.s === 0 ? "cửa sổ rỗng" : "chưa đủ"}`, `Sum ${w.s}: ${w.s === 0 ? "empty window" : "not enough"}`], w.hit ? (w.up ? ["<b>Ngắn nhất</b> đến giờ.", "<b>The shortest</b> so far."] : ["Không ngắn hơn.", "Not shorter."]) : w.s === 0 ? [`Số ${A[w.r % n]} một mình đã <b>quá ${rem}</b>.`, `The number ${A[w.r % n]} alone is <b>over ${rem}</b>.`] : [`Thêm ${A[w.r % n]}, giữ tổng <b>không quá ${rem}</b>.`, `Add ${A[w.r % n]}, keep the sum <b>at most ${rem}</b>.`], { ...w, cut: true, w: true, lines: w.hit ? [2, 3, 4] : [2, 3] })); if (rem && !sm) push(2, ["Trượt trên hai bản sao", "Slide over two copies"], ["Phần lẻ luôn nằm gọn trong đó.", "The remainder always fits in there."], { lines: [2, 3, 4] });
    end(answer < 0 ? ["Không có đoạn nào: <b>−1</b>.", "There is none: <b>−1</b>."] : [`${num(q)} × ${n}${rem ? ` + ${best}` : ""} = <b>${num(answer)}</b>.`, `${numE(q)} × ${n}${rem ? ` + ${best}` : ""} = <b>${numE(answer)}</b>.`], ["Cửa sổ đi qua hai bản sao: <b>O(n)</b>.", "The window crosses two copies: <b>O(n)</b>."], ["Vòng lặp vô hạn? Tách <b>số vòng trọn</b> ra, phần lẻ chỉ cần nhìn hai vòng.", "Endless repetition? Take out the <b>whole rounds</b>; the rest needs only two."], { cut: true, W1, lines: [rem ? 5 : 1] });
    return { answer, steps, A, n, sm, q, tot, rem, qv: num(q), qe: numE(q), out: num(answer), outE: numE(answer), bad: answer < 0 };
  },

  draw(st, g, { A, n, sm, q, tot, rem, qv, qe, out, outE, bad }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const B = [...A, ...A], X = st.w ? [st.l, st.r] : st.W1; y += 6; const C = cells("a", B, (_, i) => (X && i >= X[0] && i <= X[1] ? (st.w ? (st.hit ? "g2!" : "g1!") : "g2!") : X && st.w && i < X[0] ? "-" : i < n ? "g0" : "g3"), { max: 42, idx: false }); if (X && X[1] >= X[0]) g.line("w", C.X(X[0]) - C.c / 2 + 3, y + 2, C.X(X[1]) + C.c / 2 - 3, y + 2, { c: st.w && !st.hit ? "g1" : "g2", w: 3.2 }); y += 10; note("nn", ["xanh: một bản sao; tím: bản sao kế tiếp", "blue: one copy; purple: the next copy"], { size: 12.5 }); if (st.cut) chips("z", [[`trọn vẹn: ${qv} × ${n} số`, `whole: ${qe} × ${n} numbers`], [`phần lẻ: tổng ${rem}`, `rest: sum ${rem}`]], (_, i) => (i ? "g1" : "soft"), { size: 13 }); if (st.w) chips("zz", [[`cửa sổ: ${st.s}`, `window: ${st.s}`], [`ngắn nhất: ${st.b == null ? "chưa có" : st.b}`, `shortest: ${st.b == null ? "none" : st.b}`]], (_, i) => (i ? "g2" : ""), { size: 13 }); }
    if (st.done) ans(bad ? "−1" : [`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
