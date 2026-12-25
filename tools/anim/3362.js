const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3362, Zero Array Transformation III. Removing the most means keeping the fewest. Walk from left to right and, when a position is still short, keep the range that has started and reaches farthest to the right, since it can only help more later. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 0, 3, 1], [[0, 1], [0, 3], [1, 2], [1, 4], [2, 4], [3, 3], [3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 0, 2], [[0, 2], [0, 2], [1, 1]]] },
    ex1: { name: ["Không đủ đoạn", "Not enough ranges"], input: [[1, 2, 3, 4], [[0, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6), Q = arr(r(4, 7), () => { const a = r(0, n - 1); return [a, r(a, n - 1)]; }), c = Array(n).fill(0); Q.forEach(([a, b]) => { for (let i = a; i <= b; i++) c[i]++; }); return [c.map((v) => Math.max(0, v - r(0, 2))), Q];
  },
  code: [
    ["sắp xếp các đoạn theo đầu trái,   giữ = 0", "sort the ranges by left end,   kept = 0"],
    ["với i đi từ trái sang phải:", "for i from left to right:"],
    ["    cho các đoạn bắt đầu tại i vào hàng chờ", "    put the ranges starting at i into the waiting pool"],
    ["    khi số đoạn đã giữ phủ i vẫn ít hơn A[i]:", "    while fewer than A[i] kept ranges cover i:"],
    ["        lấy đoạn vươn xa nhất trong hàng chờ", "        take the waiting range that reaches farthest"],
    ["        không đoạn nào phủ i:   trả về −1", "        none covers i:   return −1"],
    ["        giữ đoạn đó,   giữ += 1", "        keep it,   kept += 1"],
    ["trả về số đoạn − giữ", "return number of ranges − kept"],
  ],

  record([A, Q0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, Q = Q0.map((q) => [...q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), m = Q.length, sm = n <= 7 && m <= 8, W0 = [], df = new Int32Array(n + 2), K = [], T = []; let pw = 0, q = 0, answer = null, fail = -1; const H = [], ha = (e) => { H.push(e); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (Q[H[p]][1] >= Q[H[i]][1]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, hp = () => { const t = H[0], e = H.pop(); if (H.length) { H[0] = e; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && Q[H[c + 1]][1] > Q[H[c]][1]) c++; if (Q[H[c]][1] <= Q[H[i]][1]) break; [H[c], H[i]] = [H[i], H[c]]; i = c; } } return t; };
    for (let i = 0; i < n && fail < 0; i++) { pw += df[i]; const b = q; while (q < m && Q[q][0] <= i) ha(q++); if (sm) T.push({ i, pw, nw: q - b, st: q, K: [...K], need: A[i] }); while (pw < A[i]) { if (!H.length || Q[H[0]][1] < i) { fail = i; if (sm) T.push({ i, pw, st: q, K: [...K], bad: true, need: A[i] }); break; } const e = hp(); pw++; df[Q[e][1] + 1]--; K.push(e); if (sm) T.push({ i, pw, st: q, K: [...K], e, need: A[i] }); } } answer = fail >= 0 ? -1 : m - K.length;
    push(0, ["Bỏ được nhiều đoạn nhất", "Remove as many ranges as possible"], ["Vị trí i phải còn được <b>ít nhất A[i] đoạn</b> phủ lên, để giảm được về 0.", "Position i must still be covered by <b>at least A[i] ranges</b> so it can drop to 0."], {});
    push(0, answer < 0 ? ["Giữ hết vẫn không đủ", "Even all of them fall short"] : [`Bỏ được ${num(answer)}, giữ lại ${num(m - answer)}`, `Remove ${numE(answer)}, keep ${numE(m - answer)}`], answer < 0 ? [`Vị trí ${num(fail)} thiếu đoạn phủ, trả về −1.`, `Position ${numE(fail)} lacks cover, so return −1.`] : ["Các đoạn đậm là những đoạn phải giữ.", "The solid ranges are the ones kept."], { K: [...K], fin: true });
    push(1, ["Thử mọi cách bỏ?", "Try every way to remove?"], ["Có <b>2^m</b> cách chọn.", "There are <b>2^m</b> choices."], {});
    push(1, ["Giữ đoạn dài nhất trước?", "Keep the longest first?"], ["Dài mà nằm ở phần <b>đã đủ</b> thì vô ích.", "Length is wasted where the need is <b>already met</b>."], {});
    push(2, ["Bỏ nhiều nhất = giữ ít nhất", "Most removed = fewest kept"], ["Đi từ trái sang. Khi thiếu, trong các đoạn đã bắt đầu, <b>đoạn vươn xa nhất</b> luôn có ích nhất về sau.", "Go left to right. When short, among started ranges <b>the one reaching farthest</b> helps the most later."], { K: [], st: 0, lines: [0] });
    T.forEach((t) => push(2, t.bad ? [`Vị trí ${t.i}: không còn đoạn nào`, `Position ${t.i}: nothing left`] : t.e != null ? [`Giữ đoạn ${Q[t.e][0]}–${Q[t.e][1]}`, `Keep the range ${Q[t.e][0]}–${Q[t.e][1]}`] : [`Vị trí ${t.i}: cần ${num(t.need)}, có ${num(t.pw)}`, `Position ${t.i}: needs ${numE(t.need)}, has ${numE(t.pw)}`], t.bad ? ["Hàng chờ không còn đoạn nào phủ chỗ này. <b>Trả về −1</b>.", "No waiting range covers this spot. <b>Return −1</b>."] : t.e != null ? [`Nó vươn xa nhất trong hàng chờ. Vị trí ${t.i} giờ có <b>${num(t.pw)}</b> trên ${num(t.need)}.`, `It reaches farthest of those waiting. Position ${t.i} now has <b>${numE(t.pw)}</b> of ${numE(t.need)}.`] : [`${t.nw ? `${num(t.nw)} đoạn bắt đầu ở đây, vào hàng chờ. ` : ""}${t.pw >= t.need ? "Đã <b>đủ</b>." : `Còn <b>thiếu ${num(t.need - t.pw)}</b>.`}`, `${t.nw ? `${numE(t.nw)} range${es(t.nw)} start${t.nw === 1 ? "s" : ""} here and wait${t.nw === 1 ? "s" : ""}. ` : ""}${t.pw >= t.need ? "It has <b>enough</b>." : `It is <b>short by ${numE(t.need - t.pw)}</b>.`}`], { ...t, lines: t.bad ? [3, 5] : t.e != null ? [3, 4, 6] : [1, 2, 3] })); if (!sm) push(2, ["Quét từ trái sang phải", "Sweep from left to right"], ["Thiếu bao nhiêu thì giữ thêm bấy nhiêu đoạn vươn xa nhất.", "Whatever is short is filled by the farthest-reaching ranges."], { lines: [1, 2, 3, 4, 5, 6] });
    end(answer < 0 ? ["Không đủ: <b>−1</b>.", "Not enough: <b>−1</b>."] : [`Bỏ được <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> range${es(answer)} can go.`], ["Sắp xếp và đống: <b>O(n + m log m)</b>.", "Sorting and a heap: <b>O(n + m log m)</b>."], ["Quét từ trái và phải chọn một đoạn? Lấy <b>đoạn vươn xa nhất</b>.", "Sweeping and forced to pick a range? Take <b>the one reaching farthest</b>."], { K: [...K], fin: true, lines: [answer < 0 ? 5 : 7] });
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
    if (!sm) note("b", ["(quá nhiều đoạn để vẽ)", "(too many ranges to draw)"]); else { const K = st.K, X = cells("a", A, (_, i) => (i === st.i ? (st.bad ? "red!" : st.pw >= st.need ? "g2!" : "g1!") : ""), { max: 48, h: 36 }); if (K) { const cv = A.map((_, i) => K.filter((e) => Q[e][0] <= i && i <= Q[e][1]).length); A.forEach((v, i) => g.text("c" + i, X.X(i), y + 6, `${cv[i]}/${v}`, { size: 13.5, bold: true, c: cv[i] >= v ? "g2" : "soft" })); y += 16; note("cn", ["số đoạn đã giữ phủ lên / số cần", "kept ranges covering it / needed"], { size: 12.5 }); }
    Q.forEach(([a, b], e) => { const kp = K && K.includes(e), x1 = X.X(a) - X.c / 2, x2 = X.X(b) + X.c / 2, dead = st.i != null && b < st.i, wt = K && !st.fin && e < st.st; g.box("q" + e, (x1 + x2) / 2, y + 12, x2 - x1, 20, { t: `${a}–${b}`, size: 12.5, bold: true, r: 5, ...look(kp ? "g2" + (e === st.e ? "#!" : "#") : st.fin ? "-~" : !K ? "g0" : wt ? (dead ? "-" : "g1") : "-") }); y += 25; }); y += 6;
    if (K && !st.fin) note("n", ["cam: đang chờ; xanh lá: đã giữ", "orange: waiting; green: kept"], { size: 13 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`bỏ ${answer}`, `remove ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
