const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3356, Zero Array Transformation II. The queries come in a fixed order, so take the next one only when you are forced to. Standing at a position that is still short is exactly such a moment, and everything to the left is already settled. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 3], [[0, 1, 1], [2, 3, 2], [0, 2, 1], [0, 0, 5], [1, 3, 1], [0, 3, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 0, 2], [[0, 2, 1], [0, 2, 1], [1, 1, 3]]] },
    ex1: { name: ["Dùng hết vẫn thiếu", "Never enough"], input: [[4, 3, 2, 1], [[1, 3, 2], [0, 2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5), Q = arr(r(3, 7), () => { const a = r(0, n - 1); return [a, r(a, n - 1), r(1, 4)]; }), c = Array(n).fill(0); Q.slice(0, r(1, Q.length)).forEach(([a, b, v]) => { for (let i = a; i <= b; i++) c[i] += v; }); return [c.map((v) => Math.max(0, v - r(0, 2))), Q];
  },
  code: [
    ["k = 0          (số truy vấn đã lấy)", "k = 0          (queries taken)"],
    ["với i đi từ trái sang phải:", "for i from left to right:"],
    ["    khi sức giảm tại i vẫn ít hơn A[i]:", "    while the power at i is below A[i]:"],
    ["        hết truy vấn:   trả về −1", "        no queries left:   return −1"],
    ["        lấy truy vấn kế tiếp,   k += 1", "        take the next query,   k += 1"],
    ["        cộng sức giảm của nó cho các vị trí nó phủ, từ i trở đi", "        add its power to the positions it covers, from i on"],
    ["trả về k", "return k"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = Q.length, sm = n <= 7 && m <= 8, df = new Float64Array(n + 2), T = []; let pw = 0, k = 0, answer = null, fail = -1; for (let i = 0; i < n && fail < 0; i++) { pw += df[i]; if (sm) T.push({ i, pw, k, need: A[i] }); while (pw < A[i]) { if (k === m) { fail = i; if (sm) T.push({ i, pw, k, bad: true, need: A[i] }); break; } const [l, r, v] = Q[k++]; if (r >= i) { if (l <= i) pw += v; else df[l] += v; df[r + 1] -= v; } if (sm) T.push({ i, pw, k, e: k - 1, how: r < i ? 0 : l <= i ? 1 : 2, need: A[i] }); } } answer = fail >= 0 ? -1 : k;
    push(0, ["Lấy truy vấn theo thứ tự, càng ít càng tốt", "Take queries in order, as few as possible"], ["Mỗi truy vấn cho giảm các vị trí nó phủ <b>tối đa v</b>. Cần đưa cả mảng về 0.", "Each query lets every position it covers drop by <b>up to v</b>. The array must reach all 0."], {});
    push(0, answer < 0 ? ["Dùng hết vẫn không đủ", "Even all of them fall short"] : [`Cần ${num(answer)} truy vấn đầu`, answer === 1 ? "The first query is enough" : `The first ${numE(answer)} queries are needed`], answer < 0 ? [`Vị trí ${num(fail)} vẫn thiếu, trả về −1.`, `Position ${numE(fail)} stays short, so return −1.`] : ["Bớt đi một cái là có vị trí bị thiếu.", answer ? "With one fewer, some position falls short." : "Nothing needs to drop at all."], { k, fin: true }); if (answer === 0) steps.at(-1).text[0] = "Mảng đã toàn 0 sẵn rồi.";
    push(1, ["Thử lần lượt k = 0, 1, 2, …?", "Try k = 0, 1, 2, … in turn?"], ["Mỗi lần tính lại cả mảng: <b>O(n × q)</b>.", "Recomputing the array each time: <b>O(n × q)</b>."], {});
    push(1, ["Tìm nhị phân theo k?", "Binary search on k?"], ["Được, nhưng còn cách <b>chỉ quét một lần</b>.", "It works, but there is a way with <b>just one sweep</b>."], {});
    push(2, ["Chỉ lấy thêm khi bị buộc", "Take another only when forced"], ["Đi từ trái sang phải. Vị trí nào còn thiếu thì <b>bắt buộc</b> phải lấy truy vấn kế tiếp.", "Go left to right. A position that is short <b>forces</b> us to take the next query."], { k: 0, lines: [0] });
    T.forEach((t) => push(2, t.bad ? ["Hết truy vấn mà vẫn thiếu", "No queries left, still short"] : t.e != null ? [`Lấy truy vấn ${num(t.e + 1)}: đoạn ${Q[t.e][0]}–${Q[t.e][1]}, giảm ${num(Q[t.e][2])}`, `Take query ${numE(t.e + 1)}: ${Q[t.e][0]}–${Q[t.e][1]}, drop ${numE(Q[t.e][2])}`] : [`Vị trí ${t.i}: cần ${num(t.need)}, có ${num(t.pw)}`, `Position ${t.i}: needs ${numE(t.need)}, has ${numE(t.pw)}`], t.bad ? ["Không thể đưa về 0. <b>Trả về −1</b>.", "It cannot reach 0. <b>Return −1</b>."] : t.e != null ? [["Nó nằm hẳn <b>bên trái</b>, không giúp gì, nhưng vẫn tính vào k.", `Nó phủ vị trí ${t.i}: giờ có <b>${num(t.pw)}</b> trên ${num(t.need)}.`, `Nó nằm <b>bên phải</b>, để dành cho sau. Vị trí ${t.i} vẫn có ${num(t.pw)}.`][t.how], ["It lies wholly <b>to the left</b> and helps nobody, yet it counts in k.", `It covers position ${t.i}: now <b>${numE(t.pw)}</b> of ${numE(t.need)}.`, `It lies <b>to the right</b>, so it is saved for later. Position ${t.i} still has ${numE(t.pw)}.`][t.how]] : t.pw >= t.need ? ["Đã <b>đủ</b>, đi tiếp.", "<b>Enough</b>, so move on."] : [`Còn <b>thiếu ${num(t.need - t.pw)}</b>, phải lấy thêm.`, `<b>Short by ${numE(t.need - t.pw)}</b>, so take more.`], { ...t, lines: t.bad ? [2, 3] : t.e != null ? [4, 5] : [1, 2] })); if (!sm) push(2, ["Quét từ trái sang phải", "Sweep from left to right"], ["Mỗi truy vấn được lấy nhiều nhất một lần.", "Each query is taken at most once."], { lines: [1, 2, 3, 4, 5] });
    end(answer < 0 ? ["Không đủ: <b>−1</b>.", "Not enough: <b>−1</b>."] : [`Cần <b>${num(answer)}</b> truy vấn.`, `<b>${numE(answer)}</b> quer${answer === 1 ? "y is" : "ies are"} needed.`], ["Hai con trỏ chỉ tiến: <b>O(n + q)</b>.", "Both pointers only move forward: <b>O(n + q)</b>."], ["Tìm số bước ít nhất theo thứ tự cố định? <b>Chỉ tiến khi bị buộc</b>.", "Fewest steps in a fixed order? <b>Advance only when forced</b>."], { k, fin: true, lines: [answer < 0 ? 3 : 6] });
    return { answer, steps, A, Q, sm };
  },

  draw(st, g, { A, Q, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều truy vấn để vẽ)", "(too many queries to draw)"]); else { const k = st.k, X = cells("a", A, (_, i) => (i === st.i ? (st.bad ? "red!" : st.pw >= st.need ? "g2!" : "g1!") : ""), { max: 52, h: 36 }); if (k != null) { const cv = A.map((_, i) => Q.slice(0, k).reduce((s, [a, b, v]) => s + (a <= i && i <= b ? v : 0), 0)); A.forEach((v, i) => g.text("c" + i, X.X(i), y + 6, `${cv[i]}/${v}`, { size: 14, bold: true, c: cv[i] >= v ? "g2" : "soft" })); y += 16; note("cn", ["sức giảm đang có / cần", "power available / needed"], { size: 12.5 }); }
    Q.forEach(([a, b, v], e) => { const x1 = X.X(a) - X.c / 2, x2 = X.X(b) + X.c / 2, tk = k != null && e < k; g.text("t" + e, X.X(0) - X.c / 2 - 16, y + 12, e + 1, { size: 13 }); g.box("q" + e, (x1 + x2) / 2, y + 12, x2 - x1, 20, { t: "−" + v, size: 13, bold: true, r: 5, ...look(k == null ? "g0" : e === st.e ? "g1#" : tk ? "g2" : "-") }); y += 25; }); y += 6;
    if (k != null) note("n", [`đã lấy k = ${k}`, `taken: k = ${k}`], { bold: true }); }
    if (st.done) ans(answer < 0 ? "−1" : [`k = ${answer}`, `k = ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
