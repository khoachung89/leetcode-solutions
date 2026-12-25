const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2333, Minimum Sum of Squared Difference. Every step shrinks one gap by 1, and shrinking the tallest gap saves the most. In the end all tall gaps are cut to one common level, so search for the lowest level the budget can pay for. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and small budgets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 4, 1, 6, 3], [1, 7, 10, 1, 5], 5, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 10, 12], [5, 8, 6, 9], 1, 1] },
    ex1: { name: ["Đủ để san bằng hết", "Enough to remove every gap"], input: [[1, 1], [10, 1], 100, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(0, 10)), arr(n, () => r(0, 10)), r(0, 8), r(0, 8)];
  },
  code: [
    ["d[i] = |nums1[i] − nums2[i]|,     k = k1 + k2          (hai ngân sách nhập một)", "d[i] = |nums1[i] − nums2[i]|,     k = k1 + k2          (the two budgets merge)"],
    ["tổng d ≤ k:   trả về 0", "sum of d ≤ k:   return 0"],
    ["tìm nhị phân mức x thấp nhất mà   tổng max(0, d[i] − x) ≤ k", "binary search the lowest level x with   sum of max(0, d[i] − x) ≤ k"],
    ["cắt mọi d[i] xuống x;   còn dư thì hạ vài cột x xuống x − 1", "cut every d[i] to x;   with what is left lower a few x to x − 1"],
    ["trả về tổng bình phương", "return the sum of squares"],
  ],

  record([A, B, k1, k2]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = A.map((a, i) => Math.abs(a - B[i])), k = k1 + k2, sum = D.reduce((a, b) => a + b, 0), cost = (x) => D.reduce((a, d) => a + Math.max(0, d - x), 0), T = [], mx = Math.max(...D), sq0 = D.reduce((a, d) => a + d * d, 0); let x = 0, F = D.map(() => 0), rem = 0, answer = 0; if (sum > k) { let lo = 0, hi = mx; while (lo < hi) { const m = (lo + hi) >> 1, c = cost(m), ok = c <= k; T.push({ m, c, ok }); if (ok) hi = m; else lo = m + 1; } x = lo; rem = k - cost(x); let z = rem; F = D.map((d) => Math.min(d, x)); for (let i = 0; i < n && z > 0; i++) if (F[i] === x) { F[i]--; z--; } answer = F.reduce((a, d) => a + d * d, 0); } const sm = n <= 9, C = D.map((d) => Math.min(d, x)); const nv = [...D]; { let z = k; for (let i = 0; i < n && z > 0; i++) { const q = Math.min(z, nv[i]); nv[i] -= q; z -= q; } } const nsq = nv.reduce((a, d) => a + d * d, 0);
    push(0, ["Làm hai mảng gần nhau nhất", "Bring two arrays close together"], [`Được cộng hoặc trừ 1 tối đa <b>${num(k1)} + ${num(k2)} = ${num(k)}</b> lần. Tổng bình phương các khoảng cách nhỏ nhất là bao nhiêu?`, `We may add or subtract 1 up to <b>${numE(k1)} + ${numE(k2)} = ${numE(k)}</b> times. What is the smallest sum of squared gaps?`], { v: D });
    push(0, [`Từ ${num(sq0)} xuống ${num(answer)}`, `From ${numE(sq0)} down to ${numE(answer)}`], ["Mỗi cột là một khoảng cách. Mỗi lần chỉnh, dù ở mảng nào, hạ một cột đi 1.", "Each bar is a gap. Every step, on either array, lowers one bar by 1."], { v: F, cut: true });
    push(1, ["Hạ cột nào cũng như nhau?", "Does it matter which bar?"], nsq > answer ? [`Hạ lần lượt từ trái sang thì còn <b>${num(nsq)}</b>. Hạ cột cao d tiết kiệm 2d − 1, nên phải <b>hạ cột cao nhất</b>.`, `Lowering from the left leaves <b>${numE(nsq)}</b>. Lowering a bar of height d saves 2d − 1, so <b>lower the tallest</b>.`] : ["Có. Hạ cột cao d tiết kiệm 2d − 1, nên luôn <b>hạ cột cao nhất</b>.", "Yes. Lowering a bar of height d saves 2d − 1, so always <b>lower the tallest</b>."], { v: nsq > answer ? nv : D, cut: nsq > answer, bad: nsq > answer });
    if (sum <= k) push(2, ["Ngân sách đủ xoá hết", "The budget covers everything"], [`Tổng các cột là ${num(sum)}, không quá ${num(k)}. Hạ hết về <b>0</b>.`, `The bars add up to ${numE(sum)}, within ${numE(k)}. Lower all to <b>0</b>.`], { v: F, cut: true, lines: [0, 1] });
    else { push(2, ["Cắt ngang ở một mức chung", "Cut everything at one level"], ["Cứ hạ cột cao nhất thì các cột cao dần <b>bằng nhau</b>, như san phẳng ngọn núi. Tìm mức thấp nhất đủ tiền.", "Lowering the tallest over and over <b>levels</b> the tall ones, like flattening a mountain. Find the lowest level we can pay for."], { v: D, lines: [0] });
    T.slice(0, 8).forEach((t, z) => push(2, [`Thử mức ${num(t.m)}: tốn ${num(t.c)}`, `Try level ${numE(t.m)}: costs ${numE(t.c)}`], t.ok ? [`Không quá ${num(k)}: được. Thử <b>thấp hơn</b>.`, `Within ${numE(k)}: fine. Try <b>lower</b>.`] : [`Quá ${num(k)}: phải <b>cao hơn</b>.`, `More than ${numE(k)}: must be <b>higher</b>.`], { v: D.map((d) => Math.min(d, t.m)), cut: true, x: t.m, bad: !t.ok, z: z + 1, lines: [2] }));
    push(2, [`Mức ${num(x)}, còn dư ${num(rem)}`, `Level ${numE(x)}, ${numE(rem)} left`], rem ? [`Dùng ${num(rem)} lần còn lại để hạ thêm ${num(rem)} cột xuống <b>${num(x - 1)}</b>.`, `Use the remaining ${numE(rem)} to lower ${numE(rem)} bar${es(rem)} to <b>${numE(x - 1)}</b>.`] : ["Vừa hết ngân sách.", "The budget is used up exactly."], { v: F, cut: true, x, z: T.length, lines: [3] }); }
    end([`Tổng bình phương nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest sum of squares: <b>${numE(answer)}</b>.`], ["Mỗi mức thử tốn O(n): <b>O(n log D)</b>.", "Each level costs O(n): <b>O(n log D)</b>."], ["Ham lấy cái lớn nhất nhiều lần? <b>Tìm mức cuối cùng</b> bằng nhị phân.", "Taking the largest over and over? <b>Search for the final level</b>."], { v: F, cut: true, z: T.length, lines: [4] });
    return { answer, steps, D: sm ? D : [], sm, mx, CH: T.slice(0, 8).map((t) => [`mức ${num(t.m)}: ${num(t.c)}`, `level ${numE(t.m)}: ${numE(t.c)}`, t.ok]), k0: num(k), k0E: numE(k), out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { D, sm, mx, CH, k0, k0E, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(arrays too long to draw)"]); else { const n = D.length, H = 130, u = H / Math.max(1, mx), cw = Math.min(50, (W - 60) / n), x0 = W / 2 - (cw * n) / 2, X = (i) => x0 + (i + 0.5) * cw, top = y + 18, base = top + H, big = mx > 9999; D.forEach((d, i) => { const v = st.v[i], h = v * u, c = (d - v) * u; if (c > 0 && st.cut) { g.box("c" + i, X(i), base - h - c / 2, cw - 10, c, { c: "red", fill: "none", dash: true, r: 3 }); } g.box("b" + i, X(i), base - Math.max(2, h) / 2, cw - 10, Math.max(2, h), { c: st.done ? "g2" : st.x != null && v === st.x ? (st.bad ? "red" : "g1") : "g0", fill: "tint", r: 3 }); if (!big) { if (st.cut && d > v) g.text("o" + i, X(i), base - d * u - 9, String(d), { size: 12, c: "red" }); g.text("n" + i, X(i), base + 13, String(v), { size: 15, bold: true }); } }); g.line("bs", x0 - 6, base + 1, x0 + cw * n + 6, base + 1, { c: "soft", w: 1.6 }); if (st.x != null) { const ly = base - st.x * u; g.line("lv", x0 - 14, ly, x0 + cw * n + 8, ly, { c: st.bad ? "red" : "g1", w: 2.4, layer: 2 }); if (!big) g.text("lt", x0 - 23, ly, String(st.x), { size: 14, bold: true, c: st.bad ? "red" : "g1" }); } y = base + 28; note("k", [`ngân sách: ${k0}`, `budget: ${k0E}`], { size: 13, c: "soft" }); if (st.z) chips("z", CH.slice(0, st.z).map((c) => [c[0], c[1]]), (_, i) => (CH[i][2] ? "g2" : "red") + (i === st.z - 1 && !st.done && st.bad !== undefined ? "!" : ""), { size: 12.5, h: 24 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
