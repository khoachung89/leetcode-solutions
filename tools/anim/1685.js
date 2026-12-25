const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1685, Sum of Absolute Differences in a Sorted Array. In a sorted array everything on the left is no larger and everything on the right no smaller. So the absolute values open up, and running sums give each answer at once. Viewers play, pause, step or scrub, switch language, change speed and try random sorted arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 4, 7, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5]] },
    ex1: { name: ["Toàn số bằng nhau", "All equal"], input: [[3, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(1, 12)).sort((x, y) => x - y)];
  },
  code: [
    ["tất cả = tổng mảng,     trái = 0", "all = sum of the array,     left = 0"],
    ["với i = 0, 1, …     (x = số[i]):", "for i = 0, 1, …     (x = nums[i]):"],
    ["    phải = tất cả − trái − x", "    right = all − left − x"],
    ["    kết quả[i] = (x × i − trái)     + (phải − x × (n − 1 − i))", "    answer[i] = (x × i − left)     + (right − x × (n − 1 − i))"],
    ["    trái + x", "    left + x"],
    ["trả về kết quả", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, al = A.reduce((a, b) => a + b, 0), answer = [], T = []; let lf = 0; A.forEach((x, i) => { const rt = al - lf - x, p = x * i - lf, q = rt - x * (n - 1 - i); answer.push(p + q); if (n <= 10) T.push({ i, x, lf, rt, p, q }); lf += x; }); const sm = n <= 10 && A[n - 1] <= 99, sh = n <= 10 ? answer.join(", ") : "…";
    push(0, ["Tổng khoảng cách tới mọi số khác", "Sum of distances to all others"], ["Mảng đã sắp xếp tăng dần. Với <b>mỗi số</b>, cộng khoảng cách từ nó tới tất cả các số còn lại.", "The array is sorted. For <b>each number</b>, add its distances to all the others."], { g0: 0 });
    push(0, ["Kết quả cho từng số", "The result for each number"], n <= 10 ? [`Lần lượt: ${sh}.`, `In order: ${sh}.`] : [`Có ${num(n)} số.`, `There are ${numE(n)} numbers.`], { g0: n });
    push(1, ["Cộng từng khoảng cách?", "Add distances one by one?"], [`Mỗi số phải xem ${num(n - 1)} số khác: ${num(n * (n - 1))} phép tính. Với 100.000 số là <b>10 tỉ</b>.`, `Each number looks at ${numE(n - 1)} other${es(n - 1)}: ${numE(n * (n - 1))} steps. For 100,000 numbers, <b>10 billion</b>.`], { g0: 0 });
    push(2, ["Đã sắp xếp nên biết dấu", "Sorted, so the sign is known"], ["Bên trái đều thấp hơn hoặc bằng: phần hụt là <b>x × số cột − tổng bên trái</b>. Bên phải đều cao hơn hoặc bằng: phần dư là <b>tổng bên phải − x × số cột</b>.", "On the left all are lower or equal: the shortfall is <b>x × count − left sum</b>. On the right all are higher or equal: the excess is <b>right sum − x × count</b>."], { g0: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Số ${t.x}: ${t.p} + ${t.q} = ${t.p + t.q}`, `Number ${t.x}: ${t.p} + ${t.q} = ${t.p + t.q}`], [`Trái: ${t.x} × ${t.i} − ${t.lf} = <b>${t.p}</b>. Phải: ${t.rt} − ${t.x} × ${n - 1 - t.i} = <b>${t.q}</b>.`, `Left: ${t.x} × ${t.i} − ${t.lf} = <b>${t.p}</b>. Right: ${t.rt} − ${t.x} × ${n - 1 - t.i} = <b>${t.q}</b>.`], { g0: t.i + 1, i: t.i, lines: [1, 2, 3, 4] })); else push(2, ["Một lượt, chỉ mang theo tổng bên trái", "One pass, carrying the left sum"], ["Tổng bên phải suy ra được từ tổng cả mảng.", "The right sum follows from the total."], { g0: n, lines: [1, 2, 3, 4] });
    end([n <= 10 ? `Kết quả: <b>${sh}</b>.` : `Đã tính xong ${num(n)} số.`, n <= 10 ? `The result: <b>${sh}</b>.` : `All ${numE(n)} numbers done.`], ["Mỗi số vài phép tính: <b>O(n)</b>.", "A few operations per number: <b>O(n)</b>."], ["Gặp giá trị tuyệt đối? <b>Sắp xếp để biết dấu</b>, rồi thay bằng tổng cộng dồn.", "Absolute values? <b>Sort to learn the signs</b>, then replace them with running sums."], { g0: n, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, sh, answer };
  },

  draw(st, g, { A, n, sm, sh, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(54, (W - 14) / n), H = 130, mx = A[n - 1], X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 10 + H, hh = (v) => (v / mx) * (H - 6), x = st.i != null ? A[st.i] : null; A.forEach((v, i) => { const me = st.i === i, lo = x != null && i < st.i, hi = x != null && i > st.i, base = hi ? x : v; g.box("b" + i, X(i), yb - hh(base) / 2, u - 8, hh(base), { t: "", r: 3, c: me ? "g1" : "g0", fill: "tint", on: me }); if ((lo || hi) && v !== x) { const a = Math.max(v, x), d = Math.min(v, x), h = hh(a) - hh(d); g.box("d" + i, X(i), yb - hh(d) - h / 2, u - 8, h, { t: h > 15 ? String(a - d) : "", size: 14, bold: true, r: 2, c: lo ? "g3" : "g2", fill: "tint", dash: lo }); } g.text("t" + i, X(i), yb + 14, String(v), { size: 16, bold: true, c: me ? "g1" : lo ? "g3" : hi ? "g2" : "ink" }); }); if (x != null) g.line("lv", X(0) - u / 2, yb - hh(x), X(n - 1) + u / 2, yb - hh(x), { c: "g1", w: 2.4, dash: true, layer: 2 }); g.line("ax", X(0) - u / 2, yb, X(n - 1) + u / 2, yb, { c: "soft", w: 1.6 }); y = yb + 30; answer.forEach((v, i) => { const sn = i < st.g0; g.box("r" + i, X(i), y + 16, u - 6, 30, { t: sn ? String(v) : "", size: v > 999 ? 12 : 16, bold: true, r: 6, c: sn ? "g2" : "line", fill: sn ? "tint" : "pane", dash: !sn, on: st.i === i }); }); y += 38; }
    if (st.done) ans(sh === "…" ? "✓" : sh);
    g.text("floor", 0, y, "");
  },
};
