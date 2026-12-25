const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1968, Array With Elements Not Equal to Average of Neighbors. An average always lies between its two numbers, so a number above both neighbours or below both can never equal it. Sort, then swap neighbours in pairs to get a zigzag. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 0, 9, 7, 4, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5]] },
    ex1: { name: ["Cách đều nhau", "Evenly spaced"], input: [[0, 2, 4, 6, 8, 10]] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 9), s = new Set(); while (s.size < n) s.add(r(0, 20)); return [[...s]];
  },
  code: [
    ["sắp xếp tăng dần", "sort in increasing order"],
    ["với i = 1, 3, 5, …          (khi còn i + 1):", "for i = 1, 3, 5, …          (while i + 1 exists):"],
    ["    đổi chỗ a[i] và a[i + 1]", "    swap a[i] and a[i + 1]"],
    ["trả về a          (thấp, cao, thấp, cao, …)", "return a          (low, high, low, high, …)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice().sort((a, b) => a - b), answer = S.slice(), T = []; for (let i = 1; i + 1 < n; i += 2) { [answer[i], answer[i + 1]] = [answer[i + 1], answer[i]]; if (T.length < 8) T.push({ i, a: answer.slice(0, 12) }); } const bads = (L) => L.map((v, i) => i > 0 && i < n - 1 && 2 * v === L[i - 1] + L[i + 1]), b0 = bads(A), bs = bads(S), sm = n <= 11 && Math.max(...A) <= 999, w0 = b0.findIndex(Boolean), w1 = bs.findIndex(Boolean), f = (v) => (v % 2 ? `${(v - 1) / 2},5` : String(v / 2));
    push(0, ["Không số nào bằng trung bình hai bên", "Nobody equals the average of its neighbours"], ["Xếp lại các số khác nhau sao cho mỗi số ở giữa <b>khác trung bình cộng</b> của hai số kề nó.", "Rearrange these different numbers so that every inner one <b>differs from the average</b> of its two neighbours."], { a: A });
    push(0, ["Một cách xếp đúng", "One correct arrangement"], ["Có thể có nhiều cách, chỉ cần một.", "There may be several; one is enough."], { a: answer });
    push(1, w1 >= 0 ? ["Cứ sắp xếp tăng dần?", "Just sort them?"] : ["Thử từng cách xếp?", "Try arrangements?"], w1 >= 0 ? [`Hỏng ở số <b>${num(S[w1])}</b>: đúng bằng trung bình của ${num(S[w1 - 1])} và ${num(S[w1 + 1])}.`, `It fails at <b>${numE(S[w1])}</b>, exactly the average of ${numE(S[w1 - 1])} and ${numE(S[w1 + 1])}.`] : ["n! cách xếp, quá nhiều. Còn sắp xếp tăng dần thì các số <b>cách đều nhau</b> sẽ hỏng.", "There are n! of them. And plain sorting fails when numbers are <b>evenly spaced</b>."], { a: S, bd: w1 >= 0 ? w1 : null });
    push(2, ["Trung bình luôn nằm ở giữa", "An average lies in between"], ["Số nào <b>cao hơn cả hai bên</b>, hoặc <b>thấp hơn cả hai bên</b>, thì chắc chắn không phải trung bình. Vậy cần một dãy răng cưa.", "A number <b>above both</b> neighbours, or <b>below both</b>, can never be the average. So we want a zigzag."], { a: S, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Đổi ${S[t.i]} và ${S[t.i + 1]}`, `Swap ${S[t.i]} and ${S[t.i + 1]}`], [`Vị trí ${t.i} thành <b>đỉnh</b>: ${S[t.i + 1]} cao hơn cả hai bên.`, `Place ${t.i} becomes a <b>peak</b>: ${S[t.i + 1]} is above both sides.`], { a: t.a, sw: t.i, k: t.i + 2, lines: [1, 2] })); else push(2, ["Đổi từng cặp kề nhau", "Swap neighbours in pairs"], ["Vị trí lẻ thành đỉnh, vị trí chẵn thành đáy.", "Odd places become peaks, even places valleys."], { a: answer, lines: [1, 2] });
    end([sm ? `Một đáp án: <b>${answer.join(", ")}</b>.` : `Đã xếp xong <b>${num(n)}</b> số.`, sm ? `One answer: <b>${answer.join(", ")}</b>.` : `<b>${numE(n)}</b> numbers arranged.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Phải tránh “ở giữa”? Làm cho mỗi số thành <b>đỉnh hoặc đáy</b>.", "Must avoid being “in between”? Make every number <b>a peak or a valley</b>."], { a: answer, k: n, lines: [3] });
    return { answer, steps, n, sm, mx: Math.max(...A), idx: A.slice(0, 12), sa: sm ? answer.join(", ") : num(n), answer };
  },

  draw(st, g, { n, sm, mx, sa }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const s = Math.min(44, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, H = 118, yb = y + 26 + H, Y = (v) => yb - 6 - (v / Math.max(1, mx)) * (H - 6), a = st.a; g.line("ax", X(0) - s / 2, yb, X(n - 1) + s / 2, yb, { c: "soft", w: 1.6 }); const pk = (i) => (i === 0 || a[i] > a[i - 1]) && (i === n - 1 || a[i] > a[i + 1]), kn = st.k != null; for (let i = 1; i < n; i++) g.line("z" + i, X(i - 1), Y(a[i - 1]), X(i), Y(a[i]), { c: kn && i < st.k ? "g2" : "soft", w: kn && i < st.k ? 2.6 : 1.6, layer: 1 }); a.forEach((v, i) => { const sw = st.sw != null && (i === st.sw || i === st.sw + 1), bd = st.bd === i, c = bd ? "red" : sw ? "g1" : kn && i < st.k ? (pk(i) ? "g2" : "g3") : "g0"; g.box("b" + v, X(i), (yb + Y(v)) / 2, s - 14, yb - Y(v), { t: "", r: 3, c, fill: "tint", on: bd || sw, layer: 0 }); g.box("d" + v, X(i), Y(v), 9, 9, { t: "", r: 4.5, c, fill: "solid", layer: 2 }); g.text("v" + v, X(i), yb + 14, String(v), { size: 15, bold: true, c: bd ? "red" : sw ? "g1" : "ink" }); }); if (st.bd != null) { const i = st.bd, m = (a[i - 1] + a[i + 1]) / 2; g.line("av", X(i - 1), Y(a[i - 1]), X(i + 1), Y(a[i + 1]), { c: "red", w: 3, layer: 1 }); } y = yb + 30; }
    if (st.done) ans([sa, sa]);
    g.text("floor", 0, y, "");
  },
};
