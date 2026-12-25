const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1552, Magnetic Force Between Two Balls. It is hard to find the best gap directly but easy to test one: put each ball in the first basket far enough from the last. If a gap works, every smaller one does too, so halve the range. Viewers play, pause, step or scrub, switch language, change speed and try random basket positions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 1, 16, 4, 12, 3, 9], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 7], 3] },
    ex1: { name: ["Giỏ nào cũng phải dùng", "Every basket is needed"], input: [[10, 1, 7, 4], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(); for (let q = r(2, 9); q--;) S.add(r(1, 20)); while (S.size < 2) S.add(r(1, 20)); const P = [...S]; for (let i = P.length - 1; i > 0; i--) { const j = r(0, i); [P[i], P[j]] = [P[j], P[i]]; } return [P, r(2, P.length)];
  },
  code: [
    ["xếp các giỏ,     thấp = 1,     cao = (xa nhất − gần nhất) / (m − 1)", "sort the baskets,     low = 1,     high = (last − first) / (m − 1)"],
    ["trong khi thấp &lt; cao:", "while low &lt; high:"],
    ["    d = giữa thấp và cao, làm tròn lên", "    d = middle of low and high, rounded up"],
    ["    đặt bóng: mỗi quả vào giỏ đầu tiên     cách quả trước ít nhất d", "    place balls: each in the first basket     at least d from the last ball"],
    ["    đủ m quả → thấp = d,     thiếu → cao = d − 1", "    m balls fit → low = d,     otherwise → high = d − 1"],
    ["trả về thấp", "return low"],
  ],

  record([A, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = A.slice().sort((a, b) => a - b), n = P.length, put = (d) => { const o = [0]; for (let i = 1; i < n && o.length < m; i++) if (P[i] - P[o[o.length - 1]] >= d) o.push(i); return o; }, T = []; let lo = 1, hi = Math.floor((P[n - 1] - P[0]) / (m - 1)); const h0 = hi; while (lo < hi) { const d = Math.floor((lo + hi + 1) / 2), o = put(d), ok = o.length >= m, l0 = lo, q0 = hi; if (ok) lo = d; else hi = d - 1; T.push({ d, o: n <= 12 ? o : [], c: o.length, ok, lo, hi, l0, q0 }); } const answer = lo, bo = n <= 12 ? put(answer) : [], sm = n <= 12 && P[n - 1] - P[0] <= 40 && P.every((p, i) => !i || (p - P[i - 1]) / (P[n - 1] - P[0]) >= 0.045), ds = bo.map((i) => P[i]);
    push(0, ["Đặt bóng cho xa nhau nhất", "Place the balls as far apart as you can"], [`Đặt <b>${num(m)}</b> quả bóng vào các giỏ trên một đường thẳng. Muốn <b>hai quả gần nhau nhất</b> vẫn cách nhau xa nhất có thể.`, `Put <b>${numE(m)}</b> balls into baskets on a line. The <b>two closest balls</b> should be as far apart as possible.`], { o: [] });
    push(0, [`Khoảng cách tốt nhất: ${num(answer)}`, `The best gap: ${numE(answer)}`], ds.length && ds.length <= 10 && sm ? [`Đặt ở ${ds.join(", ")}.`, `Balls at ${ds.join(", ")}.`] : ["Mọi quả cách nhau ít nhất chừng đó.", "All balls are at least that far apart."], { o: bo, d: answer });
    push(1, ["Chia đều đoạn đường?", "Space them evenly?"], [`Lý tưởng là cách nhau ${num(h0)}${h0 > answer ? `, nhưng <b>giỏ không nằm đúng chỗ</b> nên không được` : ""}. Còn thử mọi cách chọn giỏ thì quá nhiều.`, `Ideally ${numE(h0)} apart${h0 > answer ? `, but <b>the baskets are not in those places</b>` : ""}. And trying every choice of baskets is far too many.`], { o: [] });
    push(2, ["Hỏi ngược: cách nhau ít nhất d được không?", "Ask instead: can they be d apart?"], ["Đặt quả đầu ở giỏ đầu tiên, mỗi quả sau vào <b>giỏ sớm nhất đủ xa</b>. d được thì mọi số nhỏ hơn cũng được, nên <b>chia đôi</b> mà tìm.", "Put the first ball in the first basket, each next one in the <b>earliest far enough</b>. If d works, so does anything smaller, so search by <b>halving</b>."], { o: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Thử d = ${t.d}: ${t.ok ? "được" : `chỉ đặt được ${t.c}`}`, `Try d = ${t.d}: ${t.ok ? "it works" : `only ${t.c} fit`}`], [`Đặt ở ${t.o.map((i) => P[i]).join(", ")}. Đáp án nằm trong ${t.lo} … ${t.hi}.`, `Balls at ${t.o.map((i) => P[i]).join(", ")}. The answer is in ${t.lo} … ${t.hi}.`], { o: t.o, d: t.d, bad: !t.ok, lines: [1, 2, 3, 4] })); else push(2, ["Chia đôi dần khoảng tìm", "Keep halving the range"], [`Sau ${num(T.length)} lần thử.`, `After ${numE(T.length)} tr${T.length === 1 ? "y" : "ies"}.`], { o: [], lines: [1, 2, 3, 4] });
    if (!T.length) push(2, [`Chỉ còn một giá trị: ${num(answer)}`, `Only one value left: ${numE(answer)}`], ["Thấp bằng cao, xong.", "Low equals high, done."], { o: bo, d: answer, lines: [5] });
    end([`Khoảng cách tốt nhất là <b>${num(answer)}</b>.`, `The best gap is <b>${numE(answer)}</b>.`], ["Sắp xếp rồi chia đôi, mỗi lần thử một lượt: <b>O(n log n + n log R)</b>.", "Sort, then halve, with one pass per try: <b>O(n log n + n log R)</b>."], ["Muốn <b>lớn nhất của cái nhỏ nhất</b>? Chia đôi trên đáp án và viết một phép thử dễ.", "Want the <b>largest possible minimum</b>? Halve on the answer and write an easy test."], { o: bo, d: answer, lines: [5] });
    return { answer, steps, P: sm ? P : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các giỏ quá xa hoặc quá nhiều để vẽ)", "(baskets too many or too far to draw)"]); else { const a = P[0], R = P[P.length - 1] - a, pad = 22, X = (p) => pad + ((p - a) / R) * (W - 2 * pad), y0 = y + 74, c = st.bad ? "red" : "g2"; g.line("ax", pad - 8, y0 + 14, W - pad + 8, y0 + 14, { c: "soft", w: 1.8 }); P.forEach((p, i) => { const on = st.o.includes(i); g.box("k" + i, X(p), y0, 15, 15, { t: "", r: on ? 7.5 : 3, c: on ? c : "line", fill: on ? "solid" : "pane", dash: !on }); g.text("t" + i, X(p), y0 + 28, String(p), { size: 13, bold: on, c: on ? c : "soft" }); }); for (let q = 1; q < st.o.length; q++) { const s = P[st.o[q - 1]], e = P[st.o[q]], w = X(e) - X(s), bd = Math.min(34, 12 + w * 0.2); g.line("j" + q, X(s), y0 - 10, X(e), y0 - 10, { c, w: 2, bend: bd }); g.text("d" + q, (X(s) + X(e)) / 2, y0 - 10 - bd - 10, String(e - s), { size: 14, bold: true, c }); } y = y0 + 40; if (st.d != null && !st.done) note("dd", [`cách nhau ít nhất ${st.d}`, `at least ${st.d} apart`], { size: 15, bold: true, c }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
