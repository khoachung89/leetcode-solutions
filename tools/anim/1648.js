const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1648, Sell Diminishing-Valued Colored Balls. Always selling the priciest ball shaves the tall columns down to one common level. Find that level by binary search, then add the prices with a formula instead of ball by ball. Viewers play, pause, step or scrub, switch language, change speed and try random stocks and orders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 5], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5], 4] },
    ex1: { name: ["Bán sạch kho", "Sell everything"], input: [[2, 4, 3], 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(1, 6), () => r(1, 7)); return [A, r(1, A.reduce((x, z) => x + z, 0))];
  },
  code: [
    ["bán(t) = tổng (x − t) của các cột cao hơn t", "sold(t) = sum of (x − t) over columns taller than t"],
    ["thấp = 0,     cao = cột cao nhất", "low = 0,     high = tallest column"],
    ["trong khi thấp &lt; cao:     giữa = (thấp + cao) / 2", "while low &lt; high:     mid = (low + high) / 2"],
    ["    bán(giữa) ≤ số đơn:     cao = giữa", "    sold(mid) ≤ orders:     high = mid"],
    ["    ngược lại:     thấp = giữa + 1", "    else:     low = mid + 1"],
    ["tiền = tổng (t + 1 + … + x)     của mỗi cột x > t", "money = sum of (t + 1 + … + x)     for each column x > t"],
    ["cộng thêm (số đơn − bán(t)) × t", "add (orders − sold(t)) × t"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sold = (t) => A.reduce((a, x) => a + Math.max(0, x - t), 0), mx = Math.max(...A), S = []; let lo = 0, hi = mx; while (lo < hi) { const m = Math.floor((lo + hi) / 2), c = sold(m), ok = c <= k; S.push({ m, c, ok, lo, hi }); if (ok) hi = m; else lo = m + 1; } const t = lo, c = sold(t), rs = k - c, big = A.reduce((a, x) => (x > t ? a + (BigInt(x + t + 1) * BigInt(x - t)) / 2n : a), 0n), tot = big + BigInt(rs) * BigInt(t), answer = Number(tot % 1000000007n), sm = n <= 8 && mx <= 10, cap = sm ? A.map((x) => x) : [], fin = sm ? A.map((x) => Math.min(x, t)) : []; if (sm) { let q = rs; for (let i = 0; i < n && q > 0; i++) if (fin[i] === t) { fin[i]--; q--; } } const od = A.map((x, i) => i).sort((p, q) => A[q] - A[p]), bad = sm ? A.slice() : []; let bm = 0; if (sm) { let q = k; for (const i of od) while (q > 0 && bad[i] > 0) { bm += bad[i]--; q--; } } const mod = tot >= 1000000007n, lv = sm ? fin.map((f, i) => { const p = []; for (let v = A[i]; v > f; v--) p.push(v); return p; }).flat().sort((p, q) => q - p) : [];
    push(0, [`Bán ${num(k)} quả bóng được giá nhất`, `Sell ${numE(k)} ball${es(k)} for the most`], ["Mỗi cột là một màu. Giá một quả <b>bằng số quả cùng màu đang còn</b> lúc bán, nên càng bán càng rẻ.", "Each column is a color. A ball's price is <b>how many of its color remain</b> at that moment, so prices keep falling."], { K: cap });
    push(0, [`Được nhiều nhất ${num(answer)}`, `The most is ${numE(answer)}`], lv.length && lv.length <= 12 ? [`${lv.join(" + ")} = ${num(Number(tot))}.`, `${lv.join(" + ")} = ${numE(Number(tot))}.`] : mod ? ["Đã lấy dư cho 1.000.000.007.", "Taken modulo 1,000,000,007."] : [`Bán ${num(k)} quả.`, `${numE(k)} balls sold.`], { K: fin });
    push(1, ["Bán sạch màu nhiều nhất trước?", "Sell out the biggest color first?"], sm && bm < Number(tot) ? [`Chỉ được <b>${bm}</b>: những quả cuối của một màu <b>rất rẻ</b>. Còn chọn quả đắt nhất từng lần thì đúng, nhưng có thể tới 1 tỉ lần bán.`, `Only <b>${bm}</b>: the last balls of a color are <b>very cheap</b>. Picking the priciest each time is right, but there may be a billion sales.`] : ["Nói chung là lỗ, vì quả cuối của một màu rất rẻ. Chọn quả đắt nhất từng lần thì đúng, nhưng có thể tới <b>1 tỉ</b> lần bán.", "It loses in general, since the last balls are cheap. Picking the priciest each time is right, but there may be <b>a billion</b> sales."], { K: bad, bad: true });
    push(2, ["Như gọt các cột xuống một mức", "Like shaving down to one level"], ["Luôn bán quả đắt nhất thì mọi cột cao bị gọt về cùng một <b>mức t</b>. Tìm t thấp nhất mà số quả phía trên chưa vượt số đơn.", "Always selling the priciest shaves all tall columns to one <b>level t</b>. Find the lowest t with no more balls above it than orders."], { K: cap, lines: [0, 1] });
    if (sm) S.forEach((s) => push(2, s.ok ? [`Mức ${s.m}: bán ${s.c} ≤ ${k}, hạ được nữa`, `Level ${s.m}: ${s.c} ≤ ${k}, can go lower`] : [`Mức ${s.m}: bán ${s.c} > ${k}, quá sâu`, `Level ${s.m}: ${s.c} > ${k}, too deep`], s.ok ? [`t nằm trong ${s.lo} … ${s.m}.`, `t is in ${s.lo} … ${s.m}.`] : [`t nằm trong ${s.m + 1} … ${s.hi}.`, `t is in ${s.m + 1} … ${s.hi}.`], { K: cap, t: s.m, ok: s.ok, lines: s.ok ? [2, 3] : [2, 4] })); else push(2, ["Tìm mức bằng chia đôi", "Find the level by halving"], [`Sau ${num(S.length)} lần thử: t = ${num(t)}.`, `After ${numE(S.length)} tries: t = ${numE(t)}.`], { K: [], lines: [2, 3, 4] });
    push(2, [`Mức ${num(t)}: gọt được ${num(c)} quả`, `Level ${numE(t)}: ${numE(c)} ball${es(c)} shaved`], sm && c > 0 && A.filter((x) => x > t).length <= 4 ? [`Mỗi cột là một tổng số liên tiếp: ${A.filter((x) => x > t).map((x) => `(${x} + ${t + 1}) × ${x - t} / 2`).join(" + ")} = <b>${big}</b>.`, `Each column is a run of numbers: ${A.filter((x) => x > t).map((x) => `(${x} + ${t + 1}) × ${x - t} / 2`).join(" + ")} = <b>${big}</b>.`] : ["Mỗi cột là một tổng số liên tiếp, tính bằng <b>công thức</b>.", "Each column is a run of numbers, added with a <b>formula</b>."], { K: sm ? A.map((x) => Math.min(x, t)) : [], t, ok: true, lines: [5] });
    if (rs > 0) push(2, [`Còn ${num(rs)} đơn, mỗi quả giá ${num(t)}`, `${numE(rs)} order${es(rs)} left at ${numE(t)} each`], [`Thêm ${num(rs)} × ${num(t)} = <b>${num(rs * t)}</b>.`, `Add ${numE(rs)} × ${numE(t)} = <b>${numE(rs * t)}</b>.`], { K: fin, t, ok: true, lines: [6] });
    end([`Được nhiều nhất <b>${num(answer)}</b>.`, `The most is <b>${numE(answer)}</b>.`], ["Chia đôi mức giá, mỗi lần duyệt n màu: <b>O(n log M)</b>.", "Halve the level, scanning n colors each time: <b>O(n log M)</b>."], ["Tham lam lặp quá nhiều bước giống nhau? Tìm <b>mức cuối cùng</b> bằng chia đôi rồi tính gộp.", "Greedy repeats too many similar steps? Find the <b>final level</b> by halving and add in bulk."], { K: fin, lines: [] });
    return { answer, steps, A: sm ? A : [], n, mx: sm ? mx : 0, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, mx, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(kho quá lớn để vẽ)", "(stock too large to draw)"]); else { const h = Math.min(28, 160 / mx), u = Math.min(56, (W - 60) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 14 + mx * h; A.forEach((x, i) => { for (let v = 1; v <= x; v++) { const gone = v > st.K[i], up = st.t != null && v > st.t; g.box(`b${i}_${v}`, X(i), yb - (v - 0.5) * h, u - 8, h - 3, { t: String(v), size: Math.min(15, h * 0.62), bold: !gone, r: 5, c: gone ? (st.bad ? "red" : "g2") : up ? "g1" : "g0", fill: "tint", dash: gone, on: false }); } }); if (st.t != null) { const yl = yb - st.t * h + 0.5; g.line("lv", X(0) - u / 2 - 4, yl, X(n - 1) + u / 2 + 4, yl, { c: st.ok ? "g2" : "red", w: 2.6, dash: true, layer: 2 }); g.text("lt", Math.min(W - 16, X(n - 1) + u / 2 + 18), yl, `t = ${st.t}`, { size: 13, bold: true, c: st.ok ? "g2" : "red" }); } y = yb + 10; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
