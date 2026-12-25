const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2233, Maximum Product After K Increments. Adding 1 helps the smallest number most, so pour the additions like water over the sorted numbers. The lowest ones rise together, and what is left is spread evenly. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 4, 1, 6], 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 3, 3, 2], 2] },
    ex1: { name: ["Có số 0", "With a zero"], input: [[0, 4], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(0, 8)), r(1, 10)];
  },
  code: [
    ["sắp xếp tăng dần", "sort ascending"],
    ["m = 1;     nâng cả m số đầu lên bằng số kế tiếp còn đủ k:     m += 1", "m = 1;     while k can lift the first m numbers up to the next one:     m += 1"],
    ["chia đều (tổng m số đầu + k) cho m số,     phần dư mỗi số thêm 1", "share (sum of the first m + k) evenly among m,     the remainder gives +1 each"],
    ["trả về tích của mọi số, modulo 10⁹ + 7", "return the product of all numbers, modulo 10⁹ + 7"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, MD = 1000000007n, ord = A.map((_, i) => i).sort((x, y) => A[x] - A[y] || x - y), a = ord.map((i) => A[i]), L = []; let m = 1, pf = a[0]; while (m < n && a[m] * (m + 1) - (pf + a[m]) <= k) { pf += a[m]; m++; L.push([m, a[m - 1], a[m - 1] * m - pf]); } const tot = pf + k, bs = Math.floor(tot / m), ex = tot % m, F = a.map((v, i) => (i < m ? bs + (i >= m - ex ? 1 : 0) : v)), mul = (q) => q.reduce((s, v) => (s * BigInt(v)) % MD, 1n), ex0 = (q) => q.reduce((s, v) => s * BigInt(v), 1n), answer = Number(mul(F)), big = ex0(F) >= MD, sm = n <= 8 && Math.max(...F, a[n - 1] + k) <= 40 && !big, W0 = a.map((v, i) => (i === n - 1 ? v + k : v)), wv = Number(mul(W0)), un = [...F.slice(0, m)];
    push(0, [`Có ${num(k)} lần cộng 1`, `${numE(k)} additions of 1`], ["Mỗi lần cộng 1 vào một số tuỳ chọn. Làm <b>tích</b> cả mảng lớn nhất.", "Each time add 1 to any number. Make the <b>product</b> of all numbers as large as possible."], { h: a, s0: true });
    push(0, [`Tích lớn nhất: ${num(answer)}`, `Largest product: ${numE(answer)}`], big ? ["Đã lấy modulo 10⁹ + 7.", "Taken modulo 10⁹ + 7."] : ["Phần cam là số được cộng thêm.", "The orange part is what was added."], { h: F, s0: true });
    push(1, ["Dồn hết vào số lớn nhất?", "Give everything to the largest?"], !big && wv < answer ? [`Tích chỉ được <b>${num(wv)}</b>, kém ${num(answer)}.`, `The product is only <b>${numE(wv)}</b>, below ${numE(answer)}.`] : ["Số đã lớn thì cộng 1 gần như <b>không đổi gì</b>.", "Adding 1 to a large number <b>barely matters</b>."], { h: W0, bad: true, lines: [] });
    push(2, ["Cộng vào số nhỏ nhất lợi nhất", "Adding to the smallest pays most"], ["Cộng 1 vào x làm tích nhân (x + 1) / x: x càng <b>nhỏ</b> càng lợi. Vậy hãy <b>sắp xếp</b> rồi đổ như nước.", "Adding 1 to x multiplies the product by (x + 1) / x: best for a <b>small</b> x. So <b>sort</b>, then pour like water."], { h: a, kk: k, lines: [0] });
    if (sm) L.forEach(([q, lv, c]) => push(2, [`${q} số đầu cùng lên ${lv}`, `The first ${q} rise to ${lv}`], [`Tốn ${c} trong ${k} lần cộng, còn <b>${k - c}</b>.`, `It takes ${c} of ${k} additions, <b>${k - c}</b> left.`], { h: a.map((v, i) => (i < q ? lv : v)), m: q, lv, kk: k - c, lines: [1] })); else if (L.length) push(2, [`${num(m)} số đầu cùng dâng lên`, `The first ${numE(m)} rise together`], ["Chừng nào còn đủ lần cộng để chạm số kế tiếp.", "As long as the additions reach the next number."], { h: a, m, lines: [1] });
    if (sm && m < n) push(2, ["Không đủ để chạm số kế tiếp", "Not enough to reach the next one"], [`Lên tới ${a[m]} cần <b>${a[m] * m - pf}</b> lần cộng, chỉ có ${k}. Dừng ở ${m} số.`, `Reaching ${a[m]} needs <b>${a[m] * m - pf}</b> additions, we have ${k}. Stop at ${m} number${es(m)}.`], { h: a.map((v, i) => (i < m ? a[m - 1] : v)), m, lv: a[m], far: true, kk: k - (a[m - 1] * m - pf), lines: [1] });
    push(2, ["Chia đều phần còn lại", "Spread the rest evenly"], [`(${num(pf)} + ${num(k)}) / ${num(m)} = <b>${num(bs)}</b>${ex ? `, dư ${num(ex)}: ${num(ex)} số được thêm 1` : ""}.`, `(${numE(pf)} + ${numE(k)}) / ${numE(m)} = <b>${numE(bs)}</b>${ex ? `, remainder ${numE(ex)}: ${numE(ex)} number${es(ex)} get +1` : ""}.`], { h: F, m, kk: 0, lines: [2] });
    end([`Tích lớn nhất: <b>${num(answer)}</b>.`, `The largest product: <b>${numE(answer)}</b>.`], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Muốn tích lớn với tổng cố định? Làm các số <b>đều nhau</b>.", "A large product for a fixed sum? Make the numbers <b>equal</b>."], { h: F, lines: [3] });
    return { answer, steps, a, ord, sm, k0: k, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { a, ord, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const n = a.length, mx = Math.max(12, a[n - 1] + 2, ...st.h), bw = Math.min(50, (W - 50) / n), H = 168, u = H / mx, yb = y + 18 + H, X = (i) => W / 2 + (i - (n - 1) / 2) * bw; g.line("ax", X(0) - bw / 2 - 4, yb, X(n - 1) + bw / 2 + 4, yb, { c: "soft", w: 1.6 }); a.forEach((v, i) => { const z = st.s0 ? ord[i] : i, h = st.h[i], c = i < (st.m || 0) ? "g0" : "g0"; if (v) g.box("a" + ord[i], X(z), yb - (v * u) / 2, bw - 8, v * u, { t: "", r: 3, c, fill: st.m && i >= st.m ? "tint" : "solid" }); if (h > v) g.box("d" + ord[i], X(z), yb - ((v + h) / 2) * u, bw - 8, (h - v) * u, { t: h - v >= 1 && u * (h - v) > 15 ? "+" + (h - v) : "", size: 13, bold: true, r: 3, c: st.bad ? "red" : "g1", fill: "tint" }); g.text("t" + ord[i], X(z), yb - h * u - 9, String(h), { size: 14, bold: true, c: st.done ? "g2" : "ink" }); }); if (st.lv != null) g.line("lv", X(0) - bw / 2 - 4, yb - st.lv * u, X(st.far ? st.m : st.m - 1) + bw / 2 + 4, yb - st.lv * u, { c: st.far ? "red" : "g1", w: 2.2, dash: true, layer: 2 }); y = yb + 14; if (st.kk != null) chips("k", [[`còn ${st.kk} lần cộng`, `${st.kk} addition${st.kk === 1 ? "" : "s"} left`]], () => "g1", { size: 14, h: 27 }); }
    if (st.done) ans([`tích: ${out}`, `product: ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
