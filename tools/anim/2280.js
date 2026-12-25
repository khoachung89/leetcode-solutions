const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2280, Minimum Lines to Represent a Line Chart. Sort the points by day. A new line starts exactly where the slope changes, and slopes are compared by multiplying across, never by dividing. Viewers play, pause, step or scrub, switch language, change speed and try random a few points, some on one line.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 7], [1, 1], [9, 1], [2, 3], [7, 5], [6, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 7], [2, 6], [3, 5], [4, 4], [5, 4], [6, 3], [7, 2], [8, 1]]] },
    ex1: { name: ["Tất cả trên một đường", "All on one line"], input: [[[3, 4], [1, 2], [7, 8], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 8), s = new Set(); while (s.size < n) s.add(r(1, 11)); const d = [...s].sort((a, b) => a - b), k = [r(-1, 1), r(-1, 1), 0]; let p = r(4, 8), pv = d[0]; const q = d.map((x) => { p += (x - pv) * k[r(0, 2)]; pv = x; p = Math.max(1, Math.min(12, p)); return [x, p]; }); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [q[i], q[j]] = [q[j], q[i]]; } return [q];
  },
  code: [
    ["sắp xếp các điểm theo ngày;     chỉ một điểm thì trả về 0", "sort the points by day;     a single point gives 0"],
    ["đoạn = 1", "lines = 1"],
    ["với mỗi ba điểm liên tiếp A, B, C:", "for each three points in a row A, B, C:"],
    ["    (yB − yA) × (xC − xB) khác (yC − yB) × (xB − xA):   đoạn += 1", "    (yB − yA) × (xC − xB) differs from (yC − yB) × (xB − xA):   lines += 1"],
    ["trả về đoạn", "return lines"],
  ],

  record([P0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [...P0].sort((a, b) => a[0] - b[0]), n = P.length, T = [], cl = [0]; let L = n < 2 ? 0 : 1, nd = n < 2 ? 0 : 1; for (let i = 2; i < n; i++) { const [a, b, c] = [P[i - 2], P[i - 1], P[i]], u = BigInt(b[1] - a[1]) * BigInt(c[0] - b[0]), v = BigInt(c[1] - b[1]) * BigInt(b[0] - a[0]), ch = u !== v; if (ch) L++; if (b[1] - a[1] !== c[1] - b[1]) nd++; cl.push(L - 1); if (n <= 10) T.push({ i, u: Number(u), v: Number(v), ch, L, d: [b[1] - a[1], c[0] - b[0], c[1] - b[1], b[0] - a[0]] }); } const answer = L, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), sm = n <= 10 && xs[n - 1] - xs[0] <= 12 && Math.max(...ys) - Math.min(...ys) <= 14, f = (v) => (v < 0 ? `(−${-v})` : String(v)), f2 = (v) => String(v).replace("-", "−");
    push(0, ["Biểu đồ giá gồm mấy đoạn thẳng?", "How many straight lines in the chart?"], ["Nối các điểm theo thứ tự ngày. Các khúc liền nhau <b>cùng nằm trên một đường thẳng</b> chỉ tính là một.", "Connect the points by day. Neighbouring pieces <b>on one straight line</b> count as one."], { k: 0 });
    push(0, [`Cần ${num(answer)} đoạn`, `${numE(answer)} line${es(answer)}`], n < 2 ? ["Một điểm thì không cần vẽ đoạn nào.", "A single point needs no line."] : ["Mỗi màu là một đoạn.", "Each colour is one line."], { k: n - 1 });
    push(1, ["Chỉ so mức tăng giá mỗi khúc?", "Just compare how much the price rises?"], nd !== answer ? [`Ra ${num(nd)}, sai: các khúc <b>dài ngắn khác nhau</b>. Phải so <b>độ dốc</b>, tức giá chia cho số ngày.`, `That gives ${numE(nd)}, wrong: the pieces have <b>different lengths</b>. Compare the <b>slope</b>, price over days.`] : ["Chưa đủ: các khúc có thể <b>dài ngắn khác nhau</b>. Phải so <b>độ dốc</b>.", "Not enough: pieces may have <b>different lengths</b>. Compare the <b>slope</b>."], { k: 0 });
    push(2, ["Sắp theo ngày, so độ dốc", "Sort by day, compare slopes"], ["Phép chia làm tròn có thể sai. <b>Nhân chéo</b> thì chỉ dùng số nguyên, luôn chính xác.", "Division may round. <b>Multiplying across</b> uses whole numbers only and is always exact."], { k: n > 1 ? 1 : 0, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.ch ? [`Đổi dốc: đoạn thứ ${t.L}`, `The slope changes: line ${t.L}`] : ["Cùng độ dốc: vẫn một đoạn", "Same slope: still one line"], [`${f2(t.d[0])} × ${t.d[1]} = <b>${f2(t.u)}</b> và ${f2(t.d[2])} × ${t.d[3]} = <b>${f2(t.v)}</b>: ${t.ch ? "khác nhau" : "bằng nhau"}.`, `${f2(t.d[0])} × ${t.d[1]} = <b>${f2(t.u)}</b> and ${f2(t.d[2])} × ${t.d[3]} = <b>${f2(t.v)}</b>: ${t.ch ? "different" : "equal"}.`], { k: t.i, cur: t.i, lines: t.ch ? [2, 3] : [2] })); else push(2, ["Xét từng ba điểm liên tiếp", "Look at three points at a time"], ["Độ dốc đổi thì thêm một đoạn.", "A change of slope adds a line."], { lines: [2, 3] });
    end([`Cần <b>${num(answer)}</b> đoạn thẳng.`, `<b>${numE(answer)}</b> line${es(answer)} ${answer === 1 ? "is" : "are"} needed.`], ["Sắp xếp rồi quét một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["So hai phân số? <b>Nhân chéo</b>, đừng chia.", "Comparing two fractions? <b>Multiply across</b>, do not divide."], { k: n - 1, lines: [n < 2 ? 0 : 4] });
    return { answer, steps, P: sm ? P : [], cl, n, sm, lx: xs[0], hx: xs[n - 1], ly: Math.min(...ys), hy: Math.max(...ys), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, cl, n, sm, lx, hx, ly, hy, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các điểm quá xa nhau để vẽ)", "(points too far apart to draw)"]); else { const u = Math.min(40, (W - 70) / Math.max(1, hx - lx)), X = (v) => W / 2 + (v - (lx + hx) / 2) * u, H = Math.min(150, (hy - ly) * 26), top = y + 16, Y = (v) => (hy === ly ? top : top + ((hy - v) / (hy - ly)) * H), base = top + H + 26, r = Math.min(11.5, Math.max(9.5, u / 2 - 1)), kd = ["g0", "g1", "g2", "g3", "g4"]; g.line("ax", X(lx) - 16, base, X(hx) + 16, base, { c: "soft", w: 1.5 }); P.forEach(([a, b], i) => { g.text("x" + i, X(a), base + 13, String(a), { size: 13, c: "soft" }); g.line("dn" + i, X(a), Y(b) + r, X(a), base, { c: "line", w: 1, dash: true }); if (i) { const on = i <= st.k, cu = st.cur && (i === st.cur || i === st.cur - 1); g.line("s" + i, X(P[i - 1][0]), Y(P[i - 1][1]), X(a), Y(b), { c: on ? kd[cl[i - 1] % 5] : "soft", w: cu ? 5 : on ? 3 : 1.6, dash: !on }); } }); P.forEach(([a, b], i) => { const on = st.k > 0 && i <= st.k, c = on ? kd[cl[Math.max(0, i - 1)] % 5] : "soft"; g.box("p" + i, X(a), Y(b), 2 * r, 2 * r, { t: String(b), size: r < 11 ? 11 : 13, bold: true, r, c, fill: "solid", on: !!st.cur && i >= st.cur - 2 && i <= st.cur }); }); y = base + 26; note("lg", ["trong điểm: giá, dưới trục: ngày", "in the point: price, below: day"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} đoạn`, `${outE} line${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
