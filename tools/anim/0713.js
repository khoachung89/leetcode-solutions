const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 713, Subarray Product Less Than K. All numbers are at least 1, so a longer stretch never has a smaller product. For each right end shrink the window from the left until the product fits; every start inside the window then counts at once. Viewers play, pause, step or scrub, switch language, change speed and try random up to nine numbers from 1 to 8 and different limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 2, 4, 6, 1], 40] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 5, 2, 6], 100] },
    ex1: { name: ["Giới hạn quá nhỏ", "The limit is too small"], input: [[1, 2, 3], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 8)), [0, 1, r(2, 10), r(5, 60), r(20, 200)][r(0, 4)]];
  },
  code: [
    ["k ≤ 1:     trả về 0", "k ≤ 1:     return 0"],
    ["tích = 1,     trái = 0,     đếm = 0", "product = 1,     left = 0,     count = 0"],
    ["với mỗi vị trí phải:", "for each right end:"],
    ["    tích × a[phải]", "    product × a[right]"],
    ["    khi tích ≥ k:     chia cho a[trái],     trái tăng 1", "    while product ≥ k:     divide by a[left],     left grows by 1"],
    ["    đếm += phải − trái + 1", "    count += right − left + 1"],
    ["trả về đếm", "return count"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], sm = n <= 11 && Math.max(...A) < 10000; let p = 1, l = 0, answer = 0; if (k > 1) A.forEach((v, i) => { const l0 = l, b = p * v; p = b; while (p >= k) { p /= A[l]; l++; } const c = i - l + 1; answer += c; if (sm) S.push({ i, l0, l, b, p, c, tot: answer }); }); const all = (n * (n + 1)) / 2;
    push(0, ["Đếm đoạn có tích nhỏ", "Count stretches with a small product"], [`Đếm các đoạn liền có <b>tích nhỏ hơn hẳn ${num(k)}</b>.`, `Count the stretches whose <b>product is strictly below ${numE(k)}</b>.`], { i: -1 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Trong ${num(all)} đoạn tất cả.`, `Out of ${numE(all)} stretch${all === 1 ? "" : "es"} in all.`], { i: -1 });
    push(1, ["Nhân thử từng đoạn?", "Multiply out every stretch?"], [`Có ${num(all)} đoạn ở đây, còn với 30.000 số là <b>450 triệu</b>. Mà đã thấy một đoạn quá lớn thì mọi đoạn <b>dài hơn</b> cũng quá lớn.`, `Here ${numE(all)}, but <b>450 million</b> for 30,000 numbers. And once a stretch is too big, every <b>longer</b> one is too.`], { i: -1 });
    if (k <= 1) push(2, ["k quá nhỏ", "k is too small"], [`Tích nào cũng ít nhất là 1, nên không có gì nhỏ hơn ${num(k)}. Trả về 0 ngay.`, `Every product is at least 1, so nothing is below ${numE(k)}. Return 0 at once.`], { i: -1, lines: [0] }); else push(2, ["Cửa sổ chỉ đi về một phía", "A window that only moves one way"], ["Cố định đầu phải, rồi bỏ bớt bên trái cho tới khi tích đủ nhỏ. Khi đó <b>mọi điểm bắt đầu trong cửa sổ</b> đều được, vì đoạn ngắn hơn có tích không lớn hơn. Đếm một lần là xong.", "Fix the right end and drop numbers on the left until the product fits. Then <b>every start inside the window</b> works, as shorter stretches have no larger product. Count them at once."], { i: -1, lines: [1] });
    if (sm) S.forEach((t) => push(2, t.l > t.l0 ? [`Thêm ${A[t.i]}: tích ${num(t.b)}, quá lớn`, `Add ${A[t.i]}: product ${numE(t.b)}, too big`] : [`Thêm ${A[t.i]}: tích ${num(t.b)}`, `Add ${A[t.i]}: product ${numE(t.b)}`], [`${t.l > t.l0 ? `Bỏ ${A.slice(t.l0, t.l).join(", ")} ở bên trái, còn ${t.c ? num(t.p) : "rỗng"}. ` : ""}Thêm <b>${t.c}</b> đoạn kết thúc ở đây, tổng ${num(t.tot)}.`, `${t.l > t.l0 ? `Drop ${A.slice(t.l0, t.l).join(", ")} on the left, ${t.c ? numE(t.p) : "nothing"} left. ` : ""}<b>${t.c}</b> more stretch${t.c === 1 ? "" : "es"} end here, ${numE(t.tot)} in all.`], { i: t.i, l: t.l, l0: t.l0, tot: t.tot, lines: t.l > t.l0 ? [2, 3, 4, 5] : [2, 3, 5] })); else if (k > 1) push(2, ["Đi một lượt", "One pass"], [`${num(n)} số.`, `${numE(n)} numbers.`], { i: -1, lines: [2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> stretch${answer === 1 ? "" : "es"}.`], ["Mỗi số vào cửa sổ một lần, ra một lần: <b>O(n)</b>.", "Every number enters and leaves the window once: <b>O(n)</b>."], ["Thêm vào chỉ <b>làm tăng</b>, bỏ ra chỉ <b>làm giảm</b>: đó là lúc dùng cửa sổ trượt.", "When adding only <b>raises</b> and removing only <b>lowers</b>, use a sliding window."], { i: -1, tot: answer });
    return { answer, steps, A: sm ? A : [], n, k, sm, as: num(answer), answer };
  },

  draw(st, g, { A, n, k, sm, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const u = Math.min(46, (W - 14) / n), x0 = (W - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, cy = y + 32, H = st.i >= 0, w = H ? st.i - st.l + 1 : 0; if (H && w > 0) g.box("wn", (X(st.l) + X(st.i)) / 2, cy, w * u + 3, 45, { r: 10, c: "g1", fill: "tint", layer: 0 }); A.forEach((v, i) => { const inn = H && i >= st.l && i <= st.i, out = H && i >= st.l0 && i < st.l; g.box("n" + i, X(i), cy, u - 6, 34, { t: String(v), size: Math.min(17, u * 0.4), bold: true, r: 7, c: out ? "red" : inn ? "g1" : "line", fill: out ? "tint" : "pane", on: st.i === i || out, dim: H && i < st.l0, layer: 1 }); g.text("i" + i, X(i), cy + 33, String(i), { size: 12, c: "soft" }); }); const t0 = cy + 56, rh = Math.min(17, 120 / n); for (let q = 0; q < w; q++) { const a = st.l + q; g.line("s" + q, X(a) - u / 2 + 6, t0 + q * rh, X(st.i) + u / 2 - 6, t0 + q * rh, { c: "g2", w: 5 }); } y = t0 + Math.min(n, 7) * rh + 6; note("lg", H ? ["vạch xanh: các đoạn mới kết thúc ở đây", "green bars: new stretches ending here"] : [`tích phải nhỏ hơn ${k}`, `the product must be below ${k}`], { size: 12.5, c: "soft" }); note("tt", st.tot != null ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : [" ", " "], { size: 14.5, bold: true }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
