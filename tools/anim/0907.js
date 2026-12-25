const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 907, Sum of Subarray Minimums. Do not ask each piece for its smallest number; ask each number how many pieces it rules. It reaches left and right until something smaller stops it. Viewers play, pause, step or scrub, switch language, change speed and try random short rows, repeats too.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2, 4]] },
    ex1: { name: ["Toàn số bằng nhau", "All equal"], input: [[2, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12))];
  },
  code: [
    ["trái[i] = số chỗ có thể bắt đầu:     lùi tới trước số nhỏ hơn gần nhất", "left[i] = possible starts:     back to just after the nearest smaller number"],
    ["phải[i] = số chỗ có thể kết thúc:     tiến tới trước số nhỏ hơn hoặc bằng gần nhất", "right[i] = possible ends:     on to just before the nearest smaller or equal number"],
    ["    (cả hai tính bằng ngăn xếp tăng dần)", "    (both found with an increasing stack)"],
    ["kết quả = tổng của a[i] · trái[i] · phải[i]     (lấy dư cho 10⁹ + 7)", "result = sum of a[i] · left[i] · right[i]     (mod 10⁹ + 7)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, l = [], q = Array(n), st = []; A.forEach((v, i) => { while (st.length && A[st.at(-1)] > v) st.pop(); l.push(i - (st.length ? st.at(-1) : -1)); st.push(i); }); st.length = 0; for (let i = n - 1; i >= 0; i--) { while (st.length && A[st.at(-1)] >= A[i]) st.pop(); q[i] = (st.length ? st.at(-1) : n) - i; st.push(i); } let t = 0; const S = A.map((v, i) => { t += v * l[i] * q[i]; return t; }), answer = t % 1000000007, md = t !== answer, np = n * (n + 1) / 2, sm = n <= 10;
    push(0, ["Cộng số nhỏ nhất của mọi đoạn", "Add up the smallest number of every piece"], [`Dãy ${num(n)} số có <b>${num(np)}</b> đoạn liền nhau. Mỗi đoạn góp số nhỏ nhất của nó vào tổng.`, `A row of ${numE(n)} has <b>${numE(np)}</b> piece${es(np)}. Each adds its smallest number to the total.`], { k: 0 });
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], [md ? "Số này đã lấy dư cho 10⁹ + 7." : "Xem các bước sau.", md ? "Taken mod 10⁹ + 7." : "See the next steps."], { k: 0 });
    push(1, ["Đi qua từng đoạn?", "Go through every piece?"], ["Với 30.000 số là <b>450 triệu</b> đoạn, quá chậm. Mà rất nhiều đoạn có <b>chung một số nhỏ nhất</b>.", "With 30,000 numbers there are <b>450 million</b>, too slow. And very many pieces <b>share the same smallest number</b>."], { k: 0 });
    push(2, ["Hỏi từng số, đừng hỏi từng đoạn", "Ask the numbers, not the pieces"], ["Số này là <b>nhỏ nhất của bao nhiêu đoạn</b>? Đoạn được kéo sang trái và sang phải cho tới khi <b>gặp số nhỏ hơn</b>. Bằng nhau thì chỉ chặn ở bên phải, để không đếm hai lần.", "<b>How many pieces</b> have this number as their smallest? They stretch left and right until <b>a smaller one stops them</b>. An equal one stops only the right side, so nothing is counted twice."], { k: 0, tb: 1, lines: [0, 1, 2] });
    if (sm) A.forEach((v, i) => push(2, [`Số ${v}: ${l[i]} × ${q[i]} = ${l[i] * q[i]} đoạn`, `Number ${v}: ${l[i]} × ${q[i]} = ${l[i] * q[i]} piece${es(l[i] * q[i])}`], [`${l[i]} chỗ bắt đầu, ${q[i]} chỗ kết thúc. Góp ${v} × ${l[i] * q[i]} = <b>${num(v * l[i] * q[i])}</b>, tổng ${num(S[i])}.`, `${l[i]} start${es(l[i])}, ${q[i]} end${es(q[i])}. It adds ${v} × ${l[i] * q[i]} = <b>${numE(v * l[i] * q[i])}</b>, total ${numE(S[i])}.`], { k: i + 1, u: i, tb: 1, s: num(S[i]), lines: [0, 1, 3] })); else push(2, ["Tính cho từng số", "Do it for every number"], [`${num(n)} số.`, `${numE(n)} numbers.`], { k: 0, lines: [0, 1, 2, 3] });
    end([`Tổng: <b>${num(answer)}</b>.`, `The total: <b>${numE(answer)}</b>.`], ["Ngăn xếp tăng dần tìm hai đầu: <b>O(n)</b>.", "An increasing stack finds both ends: <b>O(n)</b>."], ["\"Tổng trên mọi đoạn\"? Đảo lại: <b>mỗi phần tử góp vào bao nhiêu đoạn</b>.", "\"Sum over all pieces\"? Turn it round: <b>to how many pieces does each item contribute</b>."], { k: n, tb: 1 });
    return { answer, steps, A: sm ? A : [], l, q, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, l, q, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const sw = st.tb ? 52 : 0, u = Math.min(46, (W - sw - 12) / n), cx = W / 2 + sw / 2, X = (i) => cx + (i - (n - 1) / 2) * u, H = 92, base = y + H + 6, mx = Math.max(...A), hh = (v) => Math.max(5, (v / mx) * H), i = st.u, a = i == null ? -1 : i - l[i] + 1, b = i == null ? -2 : i + q[i] - 1; if (i != null) g.box("rg", (X(a) + X(b)) / 2, base - H / 2, (b - a + 1) * u, H + 10, { r: 6, c: "g2", fill: "pane", dash: true, layer: 0 }); A.forEach((v, j) => { g.box("b" + j, X(j), base - hh(v) / 2, u - 8, hh(v), { r: 3, c: j === i ? "g1" : j >= a && j <= b ? "g2" : "g0", fill: "tint", on: j === i }); g.text("v" + j, X(j), base + 13, String(v), { size: 15, bold: true, c: j === i ? "g1" : "ink" }); }); y = base + 28; if (st.tb) { const rows = [[["trái", "left"], (j) => l[j]], [["phải", "right"], (j) => q[j]], [["số đoạn", "pieces"], (j) => l[j] * q[j]]]; rows.forEach(([t, f], k) => { const cy = y + 12 + k * 28; g.text("t" + k, X(0) - u / 2 - 5, cy, t, { size: 12.5, c: "soft", a: "end" }); for (let j = 0; j < n; j++) g.box("c" + k + "_" + j, X(j), cy, u - 4, 24, { t: j < st.k ? String(f(j)) : "", size: 13.5, bold: true, r: 5, c: j < st.k ? (k === 2 ? "g2" : "soft") : "line", fill: j < st.k ? "tint" : "pane", on: j === i }); }); y += 12 + 3 * 28 - 8; } if (st.s != null) note("s", [`tổng: ${st.s}`, `total: ${st.s}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
