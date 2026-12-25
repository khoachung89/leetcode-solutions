const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2100, Find Good Days to Rob the Bank. For every day keep how long the guard count has not risen before it, and how long it does not fall after it. A day is good when both runs reach the required time. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of guards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 4, 2, 3, 3, 6, 1, 2], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 3, 3, 5, 6, 2], 2] },
    ex1: { name: ["Lúc nào cũng tăng", "Always rising"], input: [[1, 2, 3, 4, 5, 6], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => r(1, 6)), r(0, 3)];
  },
  code: [
    ["trái[0] = 0;     với i = 1 … n − 1:   nếu s[i] ≤ s[i−1]   thì trái[i] = trái[i−1] + 1,   không thì 0", "left[0] = 0;     for i = 1 … n − 1:   if s[i] ≤ s[i−1]   left[i] = left[i−1] + 1,   else 0"],
    ["phải[n−1] = 0;     với i = n − 2 … 0:   nếu s[i] ≤ s[i+1]   thì phải[i] = phải[i+1] + 1,   không thì 0", "right[n−1] = 0;     for i = n − 2 … 0:   if s[i] ≤ s[i+1]   right[i] = right[i+1] + 1,   else 0"],
    ["trả về mọi ngày i có   trái[i] ≥ time   và   phải[i] ≥ time", "return every day i with   left[i] ≥ time   and   right[i] ≥ time"],
  ],

  record([A, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && Math.max(...A) <= 99, L = Array(n).fill(0), R = Array(n).fill(0); for (let i = 1; i < n; i++) if (A[i] <= A[i - 1]) L[i] = L[i - 1] + 1; for (let i = n - 2; i >= 0; i--) if (A[i] <= A[i + 1]) R[i] = R[i + 1] + 1; const answer = A.map((_, i) => i).filter((i) => L[i] >= t && R[i] >= t), m = answer.length, li = (sm && m ? answer.join(", ") : String(m)), one = m ? answer[0] : -1;
    push(0, ["Ngày nào tốt để ra tay?", "Which days are good?"], [`Ngày i tốt nếu <b>${num(t)} ngày trước</b> số bảo vệ không tăng và <b>${num(t)} ngày sau</b> không giảm.`, `Day i is good if guards never rise over the <b>${numE(t)} day${es(t)} before</b> it and never fall over the <b>${numE(t)} after</b>.`], {});
    push(0, m ? [`Có ${num(m)} ngày tốt`, `${numE(m)} good day${es(m)}`] : ["Không có ngày nào", "There is none"], ["Cột là số bảo vệ, ngày đếm từ 0.", "A bar is the number of guards; days count from 0."], { good: true });
    push(1, ["Với mỗi ngày, nhìn sang hai bên?", "Look both ways for every day?"], ["Mỗi ngày kiểm tra lại time bước mỗi phía: <b>O(n × time)</b>, tới 10¹⁰. Các ngày cạnh nhau xem lại gần như cùng một đoạn.", "Checking time steps each way per day: <b>O(n × time)</b>, up to 10¹⁰. Neighbouring days recheck almost the same stretch."], {});
    push(2, ["Nhớ chuỗi dài bao nhiêu", "Remember the length of the run"], ["<b>trái[i]</b>: số ngày liền trước không tăng. <b>phải[i]</b>: số ngày liền sau không giảm.", "<b>left[i]</b>: days in a row without a rise before i. <b>right[i]</b>: days in a row without a fall after i."], { kl: 0, kr: 0 });
    if (sm) { for (let i = 0; i < n; i++) push(2, [`trái[${i}] = ${L[i]}`, `left[${i}] = ${L[i]}`], i ? (A[i] <= A[i - 1] ? [`${A[i]} ≤ ${A[i - 1]}: nối dài thêm một.`, `${A[i]} ≤ ${A[i - 1]}: one longer.`] : [`${A[i]} > ${A[i - 1]}: vừa tăng, đếm lại từ 0.`, `${A[i]} > ${A[i - 1]}: it rose, back to 0.`]) : ["Chưa có ngày nào phía trước.", "There is no day before."], { kl: i + 1, kr: 0, i, sd: 0, lines: [0] }); for (let i = n - 1; i >= 0; i--) push(2, [`phải[${i}] = ${R[i]}`, `right[${i}] = ${R[i]}`], i < n - 1 ? (A[i] <= A[i + 1] ? [`${A[i]} ≤ ${A[i + 1]}: nối dài thêm một.`, `${A[i]} ≤ ${A[i + 1]}: one longer.`] : [`${A[i]} > ${A[i + 1]}: sắp giảm, đếm lại từ 0.`, `${A[i]} > ${A[i + 1]}: it is about to fall, back to 0.`]) : ["Không còn ngày nào phía sau.", "There is no day after."], { kl: n, kr: n - i, i, sd: 1, lines: [1] }); } else push(2, ["Một lượt mỗi chiều", "One pass each way"], ["Mỗi ngày chỉ so với ngày cạnh nó.", "Each day only looks at its neighbour."], { lines: [0, 1] });
    push(2, [`Chọn ngày có cả hai ≥ ${num(t)}`, `Take days with both ≥ ${numE(t)}`], m ? [sm ? `Ngày ${li}.` : `Có ${num(m)} ngày.`, sm ? `Day${es(m)} ${li}.` : `There ${m === 1 ? "is" : "are"} ${numE(m)}.`] : ["Không ngày nào đủ cả hai phía.", "No day has both."], { kl: n, kr: n, good: true, lines: [2] });
    end(m ? [sm ? `Ngày tốt: <b>${li}</b>.` : `Có <b>${num(m)}</b> ngày tốt.`, sm ? `Good: <b>${li}</b>.` : `<b>${numE(m)}</b> good day${es(m)}.`] : ["Không có ngày nào tốt.", "No day is good."], ["Ba lượt đi qua mảng: <b>O(n)</b>.", "Three passes over the list: <b>O(n)</b>."], ["Mỗi vị trí cần biết hai bên? <b>Tính trước một mảng cho mỗi phía</b>.", "Each position needs both sides? <b>Precompute one array per side</b>."], { kl: n, kr: n, good: true, lines: [2] });
    return { answer, steps, A: sm ? A : [], L, R, t, n, sm, m, li, out: num(m), outE: numE(m), answer };
  },

  draw(st, g, { A, L, R, t, n, sm, m, li, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const ok = (i) => st.good && L[i] >= t && R[i] >= t; if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const sw = 44, cw = Math.min(42, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, mx = Math.max(1, ...A), u = 104 / mx, yb = y + 128; if (st.i != null) { const len = st.sd ? R[st.i] : L[st.i], a = st.sd ? st.i : st.i - len, b = st.sd ? st.i + len : st.i; g.box("wn", (X(a) + X(b)) / 2, yb - 60, (b - a) * cw + cw - 4, 124, { t: "", r: 6, c: st.sd ? "g3" : "g1", fill: "tint", layer: 0 }); } g.line("ax", x0 - 2, yb, x0 + cw * n + 2, yb, { c: "soft", w: 1.6 }); A.forEach((v, i) => { const h = Math.max(2, v * u), c = ok(i) ? "g2" : st.i === i ? (st.sd ? "g3" : "g1") : "g0"; g.box("a" + i, X(i), yb - h / 2, cw - 12, h, { t: "", r: 3, c, fill: st.good && !ok(i) ? "pane" : "solid" }); g.text("v" + i, X(i), yb - h - 9, String(v), { size: 13, bold: true, c: ok(i) ? "g2" : "ink" }); g.text("n" + i, X(i), yb + 12, String(i), { size: 11.5, c: ok(i) ? "g2" : "soft", bold: ok(i) }); }); y = yb + 26; if (st.kl != null) { [["trái", "left", L, (i) => i < st.kl, "g1", 0], ["phải", "right", R, (i) => i >= n - st.kr, "g3", 1]].forEach(([a, b, K, vis, c, sd]) => { const Yr = y + 15 + sd * 34; g.text("l" + sd, x0 - sw / 2 - 2, Yr, [a, b], { size: 13, bold: true, c }); K.forEach((v, i) => { const on = vis(i), gd = st.good && v >= t; g.box(`k${sd}_${i}`, X(i), Yr, cw - 6, 28, { t: on ? String(v) : "", size: 15, bold: true, r: 5, c: gd ? "g2" : on ? c : "line", fill: on ? (st.good && !gd ? "pane" : "tint") : "none", dash: !on, on: st.i === i && st.sd === sd }); }); }); y += 72; } }
    if (st.done) ans(m ? (sm ? [`ngày ${li}`, `day${m === 1 ? "" : "s"} ${li}`] : [`${out} ngày`, `${outE} day${m === 1 ? "" : "s"}`]) : ["không có", "none"]);
    g.text("floor", 0, y, "");
  },
};
