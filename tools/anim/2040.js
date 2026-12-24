const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2040, Kth Smallest Product of Two Sorted Arrays. Instead of sorting all products, guess a value and count how many products do not exceed it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a binary search on the answer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-2, -1, 0, 1, 2], [-3, -1, 2, 4], 13] },
    lc: { name: ["Bốn tích", "Four products"], input: [[2, 5], [3, 4], 2] },
    neg: { name: ["Có số 0", "With a zero"], input: [[-4, -2, 0, 3], [2, 4], 6] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), A = (n) => Array.from({ length: n }, () => R(-4, 6)).sort((a, b) => a - b), a = A(R(2, 4)), b = A(R(2, 5)); return [a, b, R(1, a.length * b.length)]; },
  code: [
    ["thấp, cao = tích nhỏ nhất và lớn nhất có thể", "low, high = smallest and largest possible product"],
    ["khi thấp < cao:", "while low < high:"],
    ["    x = giữa thấp và cao", "    x = middle of low and high"],
    ["    đếm số tích ≤ x: mỗi hàng một lần tìm nhị phân", "    count products ≤ x: one binary search per row"],
    ["    đếm ≥ k:  cao = x", "    count ≥ k:  high = x"],
    ["    không:  thấp = x + 1", "    else:  low = x + 1"],
    ["return thấp", "return low"],
  ],

  record([A, B, k]) {
    const m = B.length, cntRow = (a, x) => { let lo = 0, hi = m; if (a >= 0) { while (lo < hi) { const c = (lo + hi) >> 1; if (a * B[c] <= x) lo = c + 1; else hi = c; } return lo; } while (lo < hi) { const c = (lo + hi) >> 1; if (a * B[c] <= x) hi = c; else lo = c + 1; } return m - lo; }, cnt = (x) => A.reduce((s, a) => s + cntRow(a, x), 0), e = [A[0] * B[0], A[0] * B[m - 1], A.at(-1) * B[0], A.at(-1) * B[m - 1]], small = A.length <= 5 && m <= 5 && Math.max(...e.map(Math.abs)) <= 99, log = []; let lo = Math.min(...e), hi = Math.max(...e); const lo0 = lo, hi0 = hi; while (lo < hi) { const x = Math.floor((lo + hi) / 2), c = cnt(x), o = [lo, hi]; if (c >= k) hi = x; else lo = x + 1; if (small) log.push({ x, c, o, lo, hi }); } const ans = lo + 0 || 0;
    if (A.length * m <= 2000) { const z = A.flatMap((a) => B.map((b) => a * b)).sort((a, b) => a - b)[k - 1]; if (z + 0 !== ans + 0) throw new Error("sorting every product disagrees"); }
    const f = (x) => String(x).replace("-", "−"), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { x: null, lo: lo0, hi: hi0 } : {}, G = (x, s) => f(x).replace(/\B(?=(\d{3})+$)/g, s);
    push(0, [`Tích nhỏ thứ ${G(k, "\u00a0")}`, `Product number ${G(k, ",")}, from the smallest`], [`Lấy một số ở mảng này nhân một số ở mảng kia, xếp mọi tích từ nhỏ tới lớn. <b>Tích thứ ${G(k, "\u00a0")}</b> là bao nhiêu?`, `Multiply each number of one array by each of the other and sort all products. What is <b>product number ${G(k, ",")}</b>?`], S);
    push(1, ["Tính hết mọi tích?", "Compute every product?"], ["Hai mảng 50\u00a0000 số có <b>2,5 tỉ tích</b>. Tính ra đã không kịp, nói gì xếp thứ tự.", "Two arrays of 50,000 make <b>2.5 billion products</b>. Listing them is too slow, let alone sorting."], S);
    push(2, ["Đoán đáp án rồi đếm", "Guess the answer, then count"], ["Đoán một số x, đếm xem có <b>bao nhiêu tích không quá x</b>. Đủ k tích thì đáp án <b>không lớn hơn x</b>, chưa đủ thì lớn hơn.", "Guess a value x and count <b>how many products are at most x</b>. With k or more, the answer is <b>no larger than x</b>; otherwise it is larger."], { ...S, lines: [0, 1, 2] });
    push(2, ["Đếm nhanh từng hàng", "Count each row quickly"], ["Nhân với số dương thì hàng <b>tăng dần</b>, với số âm thì <b>giảm dần</b>. Cách nào cũng tìm nhị phân được chỗ dừng.", "A row times a positive number <b>rises</b>, times a negative one it <b>falls</b>. Either way a binary search finds where to stop."], { ...S, lines: [3] });
    if (small) log.forEach((l) => push(2, [`Đoán x = ${f(l.x)}`, `Guess x = ${f(l.x)}`], l.c >= k ? [`Có <b>${l.c} tích</b> không quá ${f(l.x)}, đủ ${k}. Đáp án <b>từ ${f(l.x)} trở xuống</b>.`, `<b>${l.c} ${l.c === 1 ? "product is" : "products are"}</b> at most ${f(l.x)}, enough for ${k}. The answer is <b>${f(l.x)} or less</b>.`] : [`Chỉ có <b>${l.c} tích</b> không quá ${f(l.x)}, chưa đủ ${k}. Đáp án <b>lớn hơn ${f(l.x)}</b>.`, `Only <b>${l.c} ${l.c === 1 ? "product is" : "products are"}</b> at most ${f(l.x)}, short of ${k}. The answer is <b>more than ${f(l.x)}</b>.`], { x: l.x, c: l.c, lo: l.lo, hi: l.hi, calc: [{ t: [`từ ${f(l.lo)} tới ${f(l.hi)}`, `from ${f(l.lo)} to ${f(l.hi)}`], c: "g1" }], lines: [2, 3, l.c >= k ? 4 : 5] }));
    else push(2, ["Thu hẹp dần", "Narrow it down"], ["Mỗi lần đoán bỏ được <b>một nửa khoảng</b>. Khoảng ban đầu 20 tỉ số cũng chỉ cần <b>khoảng 34 lần</b>.", "Each guess drops <b>half the range</b>. Even a range of 20 billion takes <b>about 34 guesses</b>."], { lines: [1, 2, 3, 4, 5] });
    const F = small ? { x: ans, c: cnt(ans), lo: ans, hi: ans, end: true } : {}; push(3, [`Kết quả: ${G(ans, "\u00a0")}`, `Result: ${G(ans, ",")}`], [`Khoảng chỉ còn một số. Đó <b>chắc chắn là một tích có thật</b>, vì số nhỏ hơn một đơn vị đã không đủ ${G(k, "\u00a0")} tích.`, `One value is left. It <b>must be a real product</b>, since one less already had fewer than ${G(k, ",")}.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần đoán là <b>một lần tìm nhị phân cho mỗi hàng</b>, nhân với khoảng 34 lần đoán.", "Each guess costs <b>one binary search per row</b>, times about 34 guesses."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi <b>phần tử thứ k</b> trong một đống quá lớn: đoán giá trị, rồi <b>đếm thay vì liệt kê</b>.", "For the <b>k-th item</b> of a pile too large to list, guess a value and <b>count instead of listing</b>."], F);
    return { answer: ans, steps, A, B, k, small };
  },

  draw(st, g, { A, B, k, small }) {
    const { W } = g, f = (x) => String(x + 0 || 0).replace("-", "−"); if (!small) { g.text("big", W / 2, 60, [`${A.length} × ${B.length} tích`, `${A.length} × ${B.length} products`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const n = A.length, m = B.length, u = Math.min(64, (W - 8) / (m + 1)), h = 38, x0 = W / 2 - ((m + 1) * u) / 2, X = (j) => x0 + (j + 1.5) * u, y0 = 24, Y = (i) => y0 + (i + 1) * h; g.text("t", x0 + u / 2, y0, "×", { size: 18, bold: true, c: "soft" }); B.forEach((b, j) => g.text("b" + j, X(j), y0, f(b), { size: 18, bold: true, c: "g3" })); A.forEach((a, i) => { g.text("a" + i, x0 + u / 2, Y(i), f(a), { size: 18, bold: true, c: "g0" }); B.forEach((b, j) => { const p = a * b, on = st.x !== null && p <= st.x, eq = st.end && p === st.x; g.box(`c${i}-${j}`, X(j), Y(i), u - 6, h - 6, { t: f(p), size: 17, bold: on, c: eq ? "g2" : on ? "g1" : "line", fill: on ? "tint" : "pane", on: eq, r: 5 }); }); });
    const y = Y(n - 1) + 40; g.text("k1", W / 2, y, st.x === null ? [`cần tích nhỏ thứ ${k}`, `looking for product number ${k}`] : [`${st.c} tích không quá ${f(st.x)}, cần ${k}`, `${st.c} at most ${f(st.x)}, need ${k}`], { size: 16, bold: true, c: st.x === null ? "ink" : st.c >= k ? "g2" : "red" }); g.text("k2", W / 2, y + 26, st.lo === st.hi ? [`đáp án: ${f(st.lo)}`, `answer: ${f(st.lo)}`] : [`đáp án trong khoảng ${f(st.lo)} tới ${f(st.hi)}`, `the answer lies in ${f(st.lo)} to ${f(st.hi)}`], { size: 14 }); g.text("floor", 0, y + 40, "");
  },
};
