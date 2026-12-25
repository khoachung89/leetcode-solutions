const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1792, Maximum Average Pass Ratio. What matters is how much one more passing student lifts a class, not how low the class stands. Give each student to the class with the largest gain, kept in a heap. Viewers play, pause, step or scrub, switch language, change speed and try random classes and extra students.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 6], [1, 2], [3, 4]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 5], [2, 2]], 2] },
    ex1: { name: ["Lớp đã đỗ hết", "A class where all pass"], input: [[[1, 1]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => { const t = r(1, 7); return [r(1, t), t]; }), r(1, 5)];
  },
  code: [
    ["lợi(p, t) = (t − p) / (t × (t + 1))          (phần tỉ lệ tăng thêm)", "gain(p, t) = (t − p) / (t × (t + 1))          (how much the ratio rises)"],
    ["cho mọi lớp vào hàng đợi ưu tiên theo lợi lớn nhất", "put all classes in a heap by largest gain"],
    ["lặp số học sinh thêm lần:", "once per extra student:"],
    ["    lấy lớp lợi nhất,     p + 1,     t + 1,     cho lại vào hàng đợi", "    take the best class,     p + 1,     t + 1,     put it back"],
    ["trả về trung bình của p / t", "return the average of p / t"],
  ],

  record([K, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = K.length, gn = (p, t) => (t - p) / (t * (t + 1)), C = K.map((c) => c.slice()), H = K.map((_, i) => i), lt = (a, b) => gn(...C[a]) > gn(...C[b]), dn = (i) => { for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < n && lt(H[c], H[m])) m = c; if (m === i) return; [H[i], H[m]] = [H[m], H[i]]; i = m; } }; for (let i = n >> 1; i >= 0; i--) dn(i); const T = [], en = (v) => v.toFixed(3), vi = (v) => en(v).replace(".", ","); for (let s = 0; s < x; s++) { const i = H[0], G = n <= 6 && s < 12 ? C.map((c) => gn(...c)) : []; C[i][0]++; C[i][1]++; dn(0); if (n <= 6 && s < 12) T.push({ i, G, C: C.map((c) => c.slice()) }); } const answer = C.reduce((a, [p, t]) => a + p / t, 0) / n; const Z = K.map((c) => c.slice()); let bad = null; if (n <= 6 && x <= 12) { for (let s = 0; s < x; s++) { let m = 0; Z.forEach((c, i) => { if (c[0] / c[1] < Z[m][0] / Z[m][1]) m = i; }); Z[m][0]++; Z[m][1]++; } bad = Z.reduce((a, [p, t]) => a + p / t, 0) / n; } const sm = n <= 6 && x <= 8 && Math.max(...C.map((c) => c[1])) <= 14, avg = (L) => L.reduce((a, [p, t]) => a + p / t, 0) / n;
    push(0, ["Xếp học sinh giỏi vào lớp nào?", "Which class gets the extra students?"], [`Mỗi lớp: số đỗ trên tổng số. Có thêm <b>${num(x)}</b> em chắc chắn đỗ. Xếp sao cho <b>trung bình tỉ lệ đỗ</b> của các lớp lớn nhất?`, `Each class: passing out of total. <b>${numE(x)}</b> more student${es(x)} will surely pass. Place them to maximise the <b>average pass ratio</b>.`], { C: K });
    push(0, [`Lớn nhất: ${vi(answer)}`, `The best: ${en(answer)}`], ["Các ô cam là những em được xếp thêm.", "The orange squares are the added students."], { C });
    push(1, ["Giúp lớp có tỉ lệ thấp nhất?", "Help the lowest ratio?"], bad != null && answer - bad > 5e-4 ? [`Làm vậy chỉ được <b>${vi(bad)}</b>, kém ${vi(answer)}. Lớp đông thì thêm một em <b>hầu như không nhích</b>.`, `That gives only <b>${en(bad)}</b>, below ${en(answer)}. In a big class one more student <b>barely moves the ratio</b>.`] : ["Ở đây thì không kém, nhưng lớp 1/100.000 dù thấp nhất, thêm một em <b>hầu như không nhích</b>.", "No loss here, but in a class of 1/100,000, though lowest, one more student <b>barely moves the ratio</b>."], { C: sm && bad != null ? Z : K, bad: bad != null && answer - bad > 5e-4 });
    push(2, ["So phần tăng thêm", "Compare the gains"], ["Thêm một em vào lớp p/t, tỉ lệ tăng <b>(t − p) / (t(t + 1))</b>. Phần này <b>giảm dần</b> mỗi lần thêm, nên cứ chọn lớp lợi nhất.", "One more student raises p/t by <b>(t − p) / (t(t + 1))</b>. This <b>shrinks</b> with each addition, so always take the largest."], { C: K, G: sm ? K.map((c) => gn(...c)).map((v) => [vi(v), en(v)]) : [], lines: [0, 1] });
    if (sm) T.forEach((t, s) => push(2, [`Em thứ ${s + 1}: vào lớp ${t.i + 1}`, `Student ${s + 1}: joins class ${t.i + 1}`], [`Lợi lớn nhất là <b>${vi(t.G[t.i])}</b>. Lớp ${t.i + 1} thành ${t.C[t.i].join("/")}, trung bình ${vi(avg(t.C))}.`, `The largest gain is <b>${en(t.G[t.i])}</b>. Class ${t.i + 1} becomes ${t.C[t.i].join("/")}, average ${en(avg(t.C))}.`], { C: t.C, G: t.G.map((v) => [vi(v), en(v)]), i: t.i, lines: [2, 3] })); else push(2, ["Từng em một", "One student at a time"], ["Mỗi em lấy ra và cho lại một lớp trong hàng đợi.", "Each student takes one class out and puts it back."], { C, lines: [2, 3] });
    end([`Trung bình lớn nhất: <b>${vi(answer)}</b> (làm tròn).`, `The best average: <b>${en(answer)}</b> (rounded).`], ["Với x em: <b>O((n + x) log n)</b>.", "With x students: <b>O((n + x) log n)</b>."], ["Lợi ích <b>giảm dần</b> và các phần độc lập? Tham lam theo <b>phần tăng thêm</b>, đừng theo giá trị hiện tại.", "<b>Shrinking gains</b> on independent parts? Be greedy on <b>the gain</b>, not on the current value."], { C, lines: [4] });
    return { answer, steps, K: sm ? K : [], n, sm, mt: sm ? Math.max(...C.map((c) => c[1]), ...Z.map((c) => c[1])) : 1, av: [vi(answer), en(answer)], answer };
  },

  draw(st, g, { K, n, sm, mt, av }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều học sinh để vẽ)", "(too many students to draw)"]); else { const x0 = 58, rw = 62, u = Math.min(24, (W - x0 - rw - 48) / mt), h = 40, y0 = y + 22; g.text("hg", W - 34, y0 - 12, ["lợi", "gain"], { size: 13, c: "soft" }); K.forEach((k, i) => { const [p, t] = st.C[i], Yi = y0 + (i + 0.5) * h, on = st.i === i, add = t - k[1]; g.text("n" + i, 28, Yi, [`lớp ${i + 1}`, `class ${i + 1}`], { size: 13, bold: on, c: on ? "g1" : "ink" }); for (let j = 0; j < t; j++) { const isNew = j >= k[0] && j < p, fail = j >= p; g.box(`s${i}_${j}`, x0 + (j + 0.5) * u, Yi, u - 3, Math.min(24, u + 2), { t: "", r: 4, c: fail ? "line" : isNew ? (st.bad ? "red" : "g1") : "g2", fill: fail ? "pane" : isNew ? "solid" : "tint", on: on && j === p - 1 }); } g.text("r" + i, x0 + mt * u + 22, Yi, `${p}/${t}`, { size: 14, bold: true, c: on ? "g1" : "ink" }); g.text("g" + i, W - 34, Yi, st.G && st.G[i] ? st.G[i] : "–", { size: 14, bold: on, c: on ? "g1" : "soft" }); }); y = y0 + n * h + 8; }
    if (st.done) ans(av);
    g.text("floor", 0, y, "");
  },
};
