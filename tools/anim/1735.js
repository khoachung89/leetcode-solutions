const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1735, Count Ways to Make Array With Product. The product is broken into primes, and every prime's copies are dealt out to the places like balls between bars. Viewers play, pause, step or scrub, switch language, change speed and try random questions. It reads like a stars and bars visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 6], [3, 12], [5, 1]]] },
    lc: { name: ["Có số lớn", "With a big one"], input: [[[2, 6], [5, 1], [73, 660]]] },
    eight: { name: ["Toàn số 2", "All twos"], input: [[[4, 32]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 2 }, () => [2 + R(4), 2 + R(59)])]; },
  code: [
    ["for n, k in câu hỏi:", "for n, k in questions:"],
    ["    ways = 1", "    ways = 1"],
    ["    for p^e trong phân tích của k:", "    for p^e in the factors of k:"],
    ["        # chia e bản sao của p cho n chỗ", "        # deal e copies of p to n places"],
    ["        ways *= C(e + n − 1, e)", "        ways *= C(e + n − 1, e)"],
    ["    ghi ways % (10⁹ + 7)", "    record ways % (10⁹ + 7)"],
  ],

  record([Q]) {
    const M = 1000000007n, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), C = (a, b) => { let r = 1n; for (let i = 1; i <= b; i++) r = (r * BigInt(a - b + i)) / BigInt(i); return r; }, fac = (k) => { const f = []; for (let p = 2; p * p <= k; p++) if (k % p === 0) { let e = 0; while (k % p === 0) { k /= p; e++; } f.push([p, e]); } if (k > 1) f.push([k, 1]); return f; };
    const brute = (n, k) => { const go = (i, r) => { if (i === 1) return 1; let c = 0; for (let d = 1; d <= r; d++) if (r % d === 0) c += go(i - 1, r / d); return c; }; return go(n, k); }, small = Q.length <= 5, ans = [], sp = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), cm = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), S = small ? { on: true, done: [] } : {};
    push(0, ["Đếm số mảng có tích cho sẵn", "Count arrays with a given product"], ["Mỗi câu hỏi (n, k): có bao nhiêu mảng <b>n số nguyên dương</b> có <b>tích bằng k</b>? Lấy phần dư khi chia cho 10⁹ + 7.", "Each question (n, k): how many arrays of <b>n positive integers</b> have <b>product k</b>? Take it modulo 10⁹ + 7."], S);
    push(1, ["Liệt kê mọi mảng?", "List every array?"], ["n và k tới 10\u00a0000 thì số mảng là <b>con số khổng lồ</b>, liệt kê không nổi.", "With n and k up to 10,000 the number of arrays is <b>gigantic</b>. Listing is hopeless."], S);
    push(2, ["Mỗi số nguyên tố chia riêng", "Deal each prime on its own"], ["Tách k thành các <b>số nguyên tố</b>. Mảng nào cũng chỉ là cách <b>chia từng bản sao</b> cho n chỗ. Số nguyên tố này không ảnh hưởng số kia, nên <b>nhân các số cách</b>.", "Break k into <b>primes</b>. Any array is just a way to <b>deal the copies</b> to n places. Different primes do not interfere, so <b>multiply the counts</b>."], { ...S, lines: [0, 1, 2] });
    Q.forEach(([n, k], qi) => { const F = fac(k); let w = 1n; const show = small && n + F.reduce((a, f) => Math.max(a, f[1]), 0) - 1 <= 10 && n <= 6 && k <= 999, cell = Array(n).fill(1), fx = F.length ? F.map(([p, e]) => (e > 1 ? `${p}${[...String(e)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("")}` : `${p}`)).join(" × ") : "1", done = ans.slice(); if (small && !F.length) push(2, [`Câu (${n}, ${k})`, `Question (${n}, ${k})`], ["k = 1 không có số nguyên tố nào để chia: chỉ có <b>mảng toàn số 1</b>.", "k = 1 has no primes to deal: only the <b>array of ones</b>."], { on: true, done, q: qi, cell: show ? [...cell] : undefined, w: "1", lines: [1, 5] });
      F.forEach(([p, e], fi) => { const c = C(e + n - 1, e), old = w; w *= c; if (!small) return; if (show) { const a = Array(n).fill(0); for (let t = 0; t < e; t++) a[(t * 2 + fi) % n]++; const row = a.flatMap((x, i) => [...Array(x).fill(1), ...(i < n - 1 ? [0] : [])]); a.forEach((x, i) => (cell[i] *= p ** x)); push(2, [`(${n}, ${k}): số nguyên tố ${p}`, `(${n}, ${k}): the prime ${p}`], [`k = ${fx}. Xếp <b>${e} bản sao</b> của ${p} và <b>${n - 1} vạch ngăn</b> thành một hàng, đây là một cách. Chọn chỗ cho các bản sao: <b>${sp(c)} cách</b>.`, `k = ${fx}. Line up <b>${e} ${e === 1 ? "copy" : "copies"}</b> of ${p} and <b>${n - 1} ${n === 2 ? "bar" : "bars"}</b>; this is one way. Choosing the spots of the copies: <b>${cm(c)} ${c === 1n ? "way" : "ways"}</b>.`], { on: true, done, q: qi, row, p, cell: [...cell], calc: [{ t: `C(${e + n - 1}, ${e}) = ${c}`, c: "g1" }, ...(fi ? [{ t: `${old} × ${c} = ${w}`, c: "g2" }] : [])], w: String(w), lines: [2, 3, 4] }); } });
      if (small && F.length && !show) push(2, [`Câu (${n}, ${k})`, `Question (${n}, ${k})`], [`k = ${fx}. Nhân các số cách chia: ${F.map(([, e]) => `<b>C(${e + n - 1}, ${e})</b>`).join(" × ")}, rồi lấy phần dư.`, `k = ${fx}. Multiply the ways to deal: ${F.map(([, e]) => `<b>C(${e + n - 1}, ${e})</b>`).join(" × ")}, then take the remainder.`], { on: true, done, q: qi, w: String(w % M), lines: [2, 3, 4, 5] });
      const r = Number(w % M); if (n <= 5 && k <= 300 && brute(n, k) !== Number(w)) throw new Error("listing the arrays gives another count"); ans.push(r); });
    if (!small) push(2, ["Mỗi câu một tích", "One product per question"], ["Với mỗi p^e trong k, nhân thêm <b>C(e + n − 1, e)</b>. Số mũ nhiều nhất là 13.", "For every p^e in k, multiply by <b>C(e + n − 1, e)</b>. No exponent is above 13."], { lines: [2, 3, 4] });
    const E = small ? { on: true, done: ans, end: true } : {}, sh = Q.length <= 3 ? ans.join(", ") : null; push(3, sh ? [`Kết quả: ${sh}`, `Result: ${sh}`] : ["Kết quả", "Result"], ["Mỗi câu hỏi là <b>tích các số cách</b> của từng số nguyên tố.", "Each question's answer is the <b>product of the counts</b> of its primes."], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Tính sẵn giai thừa một lần. Mỗi câu chỉ còn phân tích k: <b>tối đa √k phép chia</b>.", "Factorials are prepared once. Each question then only factors k: <b>at most √k divisions</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tích cố định? Tách thành số nguyên tố rồi <b>chia bi cho hộp</b>: e viên vào n hộp có C(e + n − 1, e) cách.", "A fixed product? Split into primes, then <b>deal balls into boxes</b>: e balls into n boxes go C(e + n − 1, e) ways."], E);
    return { answer: ans, steps, Q, small };
  },

  draw(st, g, { Q, small }) {
    const { W } = g, side = W > 640, m = Q.length; if (!small) { g.text("big", W / 2, 60, [`${m} câu hỏi`, `${m} questions`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const w = Math.min(130, (W - 4) / m); Q.forEach(([n, k], i) => { const now = st.q === i, a = i < st.done.length ? st.done[i] : now ? st.w : null, dn = i < st.done.length, cx = W / 2 + (i - (m - 1) / 2) * w, s = String(a ?? "?"); g.box("q" + i, cx, 34, w - 8, 60, { c: dn ? "g2" : now ? "g1" : "soft", fill: dn || now ? "tint" : "pane", on: now, r: 6, layer: 0 }); g.text("qa" + i, cx, 20, w > 90 ? `n = ${n}, k = ${k}` : `${n}, ${k}`, { size: w > 90 ? 14 : 15, c: "ink", layer: 1 }); g.text("qb" + i, cx, 46, s, { size: s.length * 9 > w - 14 ? 14 : 18, bold: true, c: dn ? "g2" : now ? "g1" : "soft", layer: 1 }); });
    if (st.row) { const u = Math.min(44, (W - 4) / st.row.length), X = (i) => W / 2 + (i - (st.row.length - 1) / 2) * u; g.text("l1", W / 2, 92, [`các bản sao của ${st.p} và vạch ngăn`, `copies of ${st.p} and bars`], { size: 14 }); st.row.forEach((x, i) => (x ? g.box("b" + i, X(i), 126, 32, 32, { t: String(st.p), size: 16, bold: true, c: "g1", fill: "tint", r: 16 }) : g.line("v" + i, X(i), 108, X(i), 144, { c: "ink", w: 4 }))); }
    if (st.cell) { const n = st.cell.length, u = Math.min(56, (W - 4) / n); g.text("l2", W / 2, 170, ["mảng đang có", "the array so far"], { size: 14 }); st.cell.forEach((v, i) => g.box("c" + i, W / 2 + (i - (n - 1) / 2) * u, 202, u - 8, 36, { t: String(v), size: 18, bold: true, c: v > 1 ? "g0" : "soft", fill: v > 1 ? "tint" : "pane", r: 5 })); }
    g.text("floor", 0, 226, "");
  },
};
