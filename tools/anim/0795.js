const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 795, Number of Subarrays with Bounded Maximum. Fix the right end. The start must come after the last number that is too big and not after the last number that is big enough, so two remembered positions give the count at once. Viewers play, pause, step or scrub, switch language, change speed and try random up to ten numbers and two limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 2, 6, 3, 1, 5], 3, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 4, 3], 2, 3] },
    ex1: { name: ["Số nào cũng quá lớn", "Everything is too big"], input: [[5, 5, 5], 1, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 7); return [arr(r(1, 10), () => r(0, 9)), a, a + r(0, 3)];
  },
  code: [
    ["quá lớn = −1,     đủ lớn = −1,     tổng = 0", "tooBig = −1,     enough = −1,     total = 0"],
    ["với j từ đầu tới cuối:", "for j from first to last:"],
    ["    a[j] > right: quá lớn = j", "    a[j] > right: tooBig = j"],
    ["    a[j] ≥ left: đủ lớn = j", "    a[j] ≥ left: enough = j"],
    ["    tổng += đủ lớn − quá lớn", "    total += enough − tooBig"],
    ["trả về tổng", "return total"],
  ],

  record([A, lo, hi]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], sm = n <= 12 && Math.max(...A) < 1000; let b = -1, e = -1, answer = 0, le = 0; A.forEach((v, j) => { if (v > hi) b = j; if (v >= lo) e = j; const c = e - b; answer += c; le += j - b; if (sm) S.push({ j, b, e, c, v, tot: answer }); }); const pr = (n * (n + 1)) / 2;
    push(0, ["Đếm đoạn có số lớn nhất vừa phải", "Count stretches whose maximum is in range"], [`Đếm các đoạn liền có <b>số lớn nhất</b> nằm từ <b>${num(lo)}</b> tới <b>${num(hi)}</b>.`, `Count the stretches whose <b>largest number</b> lies between <b>${numE(lo)}</b> and <b>${numE(hi)}</b>.`], { j: -1 });
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Trong tất cả ${num(pr)} đoạn.`, `Out of ${numE(pr)} stretch${pr === 1 ? "" : "es"} in all.`], { j: -1 });
    push(1, ["Chỉ cần tránh các số quá lớn?", "Just avoid the numbers that are too big?"], le !== answer ? [`Đếm vậy ra <b>${num(le)}</b>, dư ${num(le - answer)}: có đoạn <b>toàn số nhỏ hơn ${num(lo)}</b>. Còn xét từng đoạn một thì có tới n²/2 đoạn.`, `That counts <b>${numE(le)}</b>, ${numE(le - answer)} too many: some stretches hold <b>only numbers below ${numE(lo)}</b>. And there are n²/2 stretches to check one by one.`] : [`Ở đây trùng nhau, nhưng thường sẽ dư những đoạn <b>toàn số nhỏ hơn ${num(lo)}</b>. Còn xét từng đoạn một thì có tới n²/2 đoạn.`, `It agrees here, but usually it also counts stretches with <b>only numbers below ${numE(lo)}</b>. And there are n²/2 stretches to check one by one.`], { j: -1 });
    push(2, ["Cố định đầu phải, hỏi về đầu trái", "Fix the right end, ask about the left"], [`Đầu trái phải <b>sau số quá lớn gần nhất</b> (hơn ${num(hi)}), và <b>không sau số đủ lớn gần nhất</b> (từ ${num(lo)} trở lên). Vậy số cách là <b>hiệu của hai vị trí</b> đó.`, `The left end must be <b>after the last number that is too big</b> (over ${numE(hi)}) and <b>not after the last one big enough</b> (${numE(lo)} or more). So the count is <b>the difference of the two positions</b>.`], { j: -1, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Kết thúc ở ${t.v} (vị trí ${t.j}): ${t.c} đoạn`, `Ending at ${t.v} (index ${t.j}): ${t.c}`], t.v > hi ? [`${t.v} quá lớn: không đoạn nào kết thúc ở đây dùng được. Tổng ${t.tot}.`, `${t.v} is too big: nothing ending here counts. Total ${t.tot}.`] : t.c ? [`Bắt đầu từ vị trí ${t.b + 1}${t.c > 1 ? ` tới ${t.e}` : ""}: ${t.e} − ${String(t.b).replace("-", "−")} = <b>${t.c}</b>. Tổng ${t.tot}.`, `Start at index ${t.b + 1}${t.c > 1 ? ` to ${t.e}` : ""}: ${t.e} − ${String(t.b).replace("-", "−")} = <b>${t.c}</b>. Total ${t.tot}.`] : [`Từ số quá lớn gần nhất tới đây chưa có số nào đủ lớn. Tổng ${t.tot}.`, `No number since the last too big one is big enough. Total ${t.tot}.`], { j: t.j, b: t.b, e: t.e, tot: t.tot, lines: [1, ...(t.v > hi ? [2] : []), ...(t.v >= lo ? [3] : []), 4] })); else push(2, ["Đi một lượt", "One pass"], [`${num(n)} số.`, `${numE(n)} numbers.`], { j: -1, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> stretch${answer === 1 ? "" : "es"}.`], ["Một lượt, hai vị trí cần nhớ: <b>O(n)</b>.", "One pass, two positions to remember: <b>O(n)</b>."], ["Đếm đoạn con: <b>cố định một đầu</b> rồi hỏi đầu kia được ở những chỗ nào.", "Counting stretches: <b>fix one end</b> and ask where the other may be."], { j: -1, tot: answer });
    return { answer, steps, A: sm ? A : [], lo, hi, n, sm, answer };
  },

  draw(st, g, { A, lo, hi, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const sr = 30, u = Math.min(42, (W - sr - 12) / n), x0 = (W - sr - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, H = 120, mx = Math.max(...A, Math.min(hi, 999)) + 0.6, yb = y + H + 8, h = (v) => (v / mx) * H, xe = x0 + n * u + 4; const L = lo - 0.5, Rr = hi + 0.5; g.box("bd", (x0 + xe) / 2, yb - (h(Math.min(mx, Rr)) + h(Math.max(0, L))) / 2, xe - x0 + 4, h(Math.min(mx, Rr)) - h(Math.max(0, L)), { r: 4, c: "g2", fill: "tint", edge: false, layer: 0 }); g.text("hi", xe + 8, yb - h(hi) + (hi === lo ? 0 : 0), String(hi), { size: 12.5, a: "start", c: "g2", bold: true }); if (h(hi) - h(lo) > 14) g.text("lo", xe + 8, yb - h(lo), String(lo), { size: 12.5, a: "start", c: "g2", bold: true }); A.forEach((v, i) => { const z = st.j >= 0 && i > st.b && i <= st.e, cur = st.j === i, big = v > hi, bh = Math.max(3, h(v)); g.box("b" + i, X(i), yb - bh / 2, u * 0.55, bh, { r: 3, c: big ? "red" : v >= lo ? "g2" : "soft", fill: v >= lo ? "solid" : "tint", on: cur, dim: st.j >= 0 && i > st.j }); g.text("v" + i, X(i), yb + 13, String(v), { size: 15, bold: true, c: cur ? "g1" : "ink" }); g.text("n" + i, X(i), yb + 29, String(i), { size: 11.5, c: "soft" }); if (z) g.line("s" + i, X(i) - u / 2 + 4, yb + 42, X(i) + u / 2 - 4, yb + 42, { c: "g1", w: 5 }); }); y = yb + 50; if (st.j >= 0) note("sl", ["vạch cam: chỗ bắt đầu được", "orange marks: possible starts"], { size: 12.5, c: "g1" }); else note("sl", ["dải xanh: khoảng cho phép", "green band: the allowed range"], { size: 12.5, c: "soft" }); note("tt", st.tot != null ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
