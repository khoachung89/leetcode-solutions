const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1534, Count Good Triplets. With at most 100 numbers, trying every triplet is fine. If the first pair already fails, no third number can save it, so skip early. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 1, 1, 9, 7], 7, 2, 3] },
    ex1: { name: ["Mọi ngưỡng bằng 0", "All limits are 0"], input: [[0, 0, 0, 0], 0, 0, 0] },
    ex2: { name: ["Không bộ nào", "No triplet"], input: [[5, 10, 15, 20], 4, 4, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 6), () => r(0, 9)), r(2, 7), r(2, 7), r(2, 7)];
  },
  code: [
    "for i in range(n):",
    "    for j in range(i + 1, n):",
    "        if abs(arr[i] - arr[j]) > a: continue",
    "        for k in range(j + 1, n):",
    "            if abs(arr[j] - arr[k]) <= b and abs(arr[i] - arr[k]) <= c:",
    "                count += 1",
    "return count",
  ],

  record([A, a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], D = (i, j) => Math.abs(A[i] - A[j]), toy = n <= 7 && Math.max(...A) < 100; let cnt = 0, two = 0, first = null, trick = null;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n - 1; j++) { const ok = D(i, j) <= a, K = []; if (ok) for (let k = j + 1; k < n; k++) { const p = D(j, k) <= b, q = D(i, k) <= c; if (p) two++; if (p && q) { cnt++; K.push(k); first = first || [i, j, k]; } else if (p && !trick) trick = [i, j, k]; } S.push({ i, j, ok, K, cnt }); }
    const answer = cnt; { let v = 0; for (let k = 2; k < n; k++) for (let j = 1; j < k; j++) for (let i = 0; i < j; i++) if (D(i, j) <= a && D(j, k) <= b && D(i, k) <= c) v++; if (v !== answer) throw new Error("differs from the plain triple loop"); }
    push(0, ["Đếm bộ ba thỏa ba điều kiện", "Count triplets that meet three limits"], [`Chọn i &lt; j &lt; k. Lệch giữa i và j ≤ <b>${num(a)}</b>, giữa j và k ≤ <b>${num(b)}</b>, giữa i và k ≤ <b>${num(c)}</b>.`, `Pick i &lt; j &lt; k. The gap i to j must be ≤ <b>${numE(a)}</b>, j to k ≤ <b>${numE(b)}</b>, i to k ≤ <b>${numE(c)}</b>.`]);
    push(0, [`Có ${num(answer)} bộ`, `${numE(answer)} triplet${es(answer)}`], first ? [`Ví dụ: ${first.map((i) => num(A[i])).join(", ")}.`, `For example: ${first.map((i) => numE(A[i])).join(", ")}.`] : ["Không bộ nào thỏa.", "None of them qualifies."], first ? { i: first[0], j: first[1], K: [first[2]], one: true } : {});
    push(1, ["Kề nhau gần là đủ?", "Are close neighbours enough?"], trick ? [`${trick.map((i) => num(A[i])).join(", ")}: hai cặp kề nhau đều ổn, nhưng đầu và cuối lệch <b>${num(D(trick[0], trick[2]))}</b>, quá ${num(c)}. Quên điều kiện này thì đếm ra ${num(two)}.`, `${trick.map((i) => numE(A[i])).join(", ")}: both neighbouring gaps are fine, but the ends differ by <b>${numE(D(trick[0], trick[2]))}</b>, over ${numE(c)}. Forget that and the count is ${numE(two)}.`] : ["Ở đây không sao, nhưng đầu và cuối vẫn có thể lệch nhau quá mức. Phải kiểm tra <b>cả ba cặp</b>.", "It does no harm here, but the two ends may still be too far apart. Check <b>all three pairs</b>."], trick ? { i: trick[0], j: trick[1], K: [trick[2]], one: true, bad: true } : {});
    push(1, ["Cặp đầu đã hỏng thì bỏ luôn", "If the first pair fails, skip it"], ["Nhiều nhất 100 số, tức khoảng 160.000 bộ: thử hết vẫn nhanh. Cặp i, j quá lệch thì <b>không k nào cứu được</b>.", "At most 100 numbers means about 160,000 triplets, so trying all is fast. If i and j are too far apart, <b>no k can help</b>."]);
    if (toy) S.forEach((e) => { const t = `|${num(A[e.i])} − ${num(A[e.j])}| = ${num(D(e.i, e.j))}`, g = e.K.length; push(2, e.ok ? [`${t} ≤ ${num(a)}: xét k`, `${t} ≤ ${numE(a)}: try each k`] : [`${t} > ${num(a)}: bỏ qua`, `${t} > ${numE(a)}: skip`], e.ok ? [g ? `Có <b>${num(g)}</b> số k hợp lệ. Tổng: ${num(e.cnt)}.` : `Không k nào hợp lệ. Tổng vẫn là ${num(e.cnt)}.`, g ? `<b>${numE(g)}</b> k value${es(g)} fit${g === 1 ? "s" : ""}. Total: ${numE(e.cnt)}.` : `No k fits. The total stays ${numE(e.cnt)}.`] : ["Khỏi cần nhìn các số phía sau.", "No need to look at the rest."], { ...e, lines: e.ok ? [1, 2, 3, 4, 5] : [1, 2] }); });
    else push(2, ["Thử mọi bộ ba", "Try every triplet"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [0, 1, 2, 3, 4, 5] });
    end([`<b>${num(answer)}</b> bộ.`, `<b>${numE(answer)}</b> triplet${es(answer)}.`], ["Ba vòng lặp: <b>O(n³)</b>, chấp nhận được vì n ≤ 100.", "Three loops: <b>O(n³)</b>, fine because n ≤ 100."], ["Đọc <b>giới hạn</b> trước khi tìm cách nhanh hơn. Vét cạn mà <b>kiểm tra sớm</b> thường là đủ.", "Read the <b>limits</b> before hunting for something faster. Brute force that <b>checks early</b> is often enough."], {});
    return { answer, steps, A, a, b, c, n, toy };
  },

  draw(st, g, { A, a, b, c, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(không tiện vẽ)", "(not practical to draw)"]); else {
      y += 46; const on = st.i !== undefined, R = cells("a", A, (v, i) => (i === st.i || i === st.j ? (st.ok === false ? "red" : "g1#") : on && st.K.includes(i) ? (st.bad ? "red#" : "g2#") : on && st.ok && i > st.j ? "red" : on ? "line" : "g0"), { h: 38, max: 50 }), Y = R.y - 24, arc = (k, i, j, ok, bend) => { g.line("l" + k, R.X(i) + 2, Y, R.X(j) - 2, Y, { c: ok ? "g2" : "red", w: 2.4, bend }); };
      if (on) { const d = (i, j) => Math.abs(A[i] - A[j]); arc("ij", st.i, st.j, d(st.i, st.j) <= a, 14); if (st.one) { const k = st.K[0]; arc("jk", st.j, k, d(st.j, k) <= b, 14); arc("ik", st.i, k, d(st.i, k) <= c, 38); } }
      if (on) { g.text("ti", R.X(st.i), R.y + 45, "i", { size: 14, bold: true, c: "g1" }); g.text("tj", R.X(st.j), R.y + 45, "j", { size: 14, bold: true, c: "g1" }); } y += 24;
      const w = Math.min(112, (W - 16) / 3); [["i, j", a], ["j, k", b], ["i, k", c]].forEach(([t, v], i) => g.box("q" + i, W / 2 + (i - 1) * w, y + 16, w - 8, 28, { t: t + " ≤ " + v, size: 14, bold: true, r: 6, ...look("ink") })); y += 40;
      if (st.cnt !== undefined) note("c", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 15, bold: true, c: "g2" }); else if (!st.done) y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
