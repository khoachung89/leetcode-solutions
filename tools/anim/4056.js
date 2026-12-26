const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4056, Number of Intersecting Interval Pairs I. Two closed intervals share a point exactly when the later start is not after the earlier end, so test max of starts ≤ min of ends for every pair. Viewers play, pause, step or scrub, switch language, change speed and try random sets of 3 to 5 intervals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 5], [1, 4], [5, 8], [7, 9]]] },
    ex1: { name: ["Rời nhau", "All apart"], input: [[[1, 2], [3, 4], [5, 6]]] },
    ex2: { name: ["Lồng trong nhau", "One inside another"], input: [[[5, 5], [0, 10], [6, 8]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => { const a = r(0, 10); return [a, a + r(0, 5)]; })];
  },
  code: [
    "n, count = len(intervals), 0",
    "for i in range(n):",
    "    a, b = intervals[i]",
    "    for j in range(i + 1, n):",
    "        c, d = intervals[j]",
    "        if max(a, c) <= min(b, d):",
    "            count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let answer = 0, naive = 0, miss = null;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const lo = Math.max(A[i][0], A[j][0]), hi = Math.min(A[i][1], A[j][1]), yes = lo <= hi; if (yes) answer++; const nv = A[j][0] >= A[i][0] && A[j][0] <= A[i][1]; if (nv) naive++; if (yes && !nv && !miss) miss = [i, j]; S.push({ i, j, lo, hi, yes, n: answer }); }
    let apart = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i][1] < A[j][0]) apart++; if (n * (n - 1) / 2 - apart !== answer) throw new Error("recorded run differs from counting separate pairs");
    const N = (k) => String.fromCharCode(65 + k), sm = n <= 6 && A.every((v) => v[1] <= 20), iv = (k) => `${N(k)}\u00a0=\u00a0[${A[k].join(",\u00a0")}]`, tot = n * (n - 1) / 2;
    push(0, ["Bao nhiêu cặp đoạn có điểm chung?", "How many pairs share a point?"], [`Có ${n} đoạn <b>đóng</b>. Chạm nhau ở đúng một đầu mút cũng tính là giao.`, `There are ${n} <b>closed</b> intervals. Touching at just one end point also counts.`], {});
    push(0, [`Đáp án: ${answer} trên ${tot} cặp`, `Answer: ${answer} of ${tot} pair${es(tot)}`], answer && n <= 6 ? [`Các cặp giao nhau: <b>${S.filter((q) => q.yes).map((q) => N(q.i) + N(q.j)).join(", ")}</b>.`, `The pairs that meet: <b>${S.filter((q) => q.yes).map((q) => N(q.i) + N(q.j)).join(", ")}</b>.`] : [`${answer} cặp có điểm chung.`, `${answer} pair${es(answer)} share${answer === 1 ? "s" : ""} a point.`], { n: answer });
    push(1, ["Cái bẫy: chỉ xem đoạn sau bắt đầu ở đâu", "The trap: only look at where the second starts"], miss && n <= 26 ? [`"Đoạn sau có bắt đầu bên trong đoạn trước không?" ${iv(miss[1])} bắt đầu trước ${iv(miss[0])}, nên bị <b>bỏ sót</b> dù hai đoạn giao nhau. Đếm vậy được ${naive}, không phải ${answer}.`, `"Does the second start inside the first?" ${iv(miss[1])} starts before ${iv(miss[0])}, so it is <b>missed</b> though they do meet. That counts ${naive}, not ${answer}.`] : ["Đoạn sau có thể bắt đầu <b>trước</b> mà vẫn giao, hoặc bao trùm cả đoạn kia. Viết từng trường hợp rất dễ sót.", "The second may start <b>earlier</b> and still meet the first, or cover it whole. Listing cases easily misses one."], miss ? { i: miss[0], j: miss[1], bad: true } : {});
    push(1, ["Phần chung có rỗng không?", "Is the shared part empty?"], ["Phần chung bắt đầu ở <b>đầu trái lớn hơn</b> và kết thúc ở <b>đầu phải nhỏ hơn</b>. Có điểm chung khi đầu trái ≤ đầu phải. Một phép so sánh cho mọi trường hợp.", "The shared part starts at the <b>larger start</b> and ends at the <b>smaller end</b>. They meet when start ≤ end. One test covers every case."], miss ? { i: miss[0], j: miss[1], lo: Math.max(A[miss[0]][0], A[miss[1]][0]), hi: Math.min(A[miss[0]][1], A[miss[1]][1]), yes: true } : {});
    push(2, ["Xét từng cặp một lần", "Take each pair once"], [`Ghép mỗi đoạn với các đoạn đứng sau nó: ${tot} cặp.`, `Match each interval with those after it: ${tot} pair${es(tot)}.`], { n: 0, lines: [0, 1, 2] });
    if (S.length <= 15) S.forEach((q) => { const eq = q.lo === q.hi; push(2, q.yes ? [`${N(q.i)} và ${N(q.j)}: ${q.lo} ≤ ${q.hi}, giao`, `${N(q.i)} and ${N(q.j)}: ${q.lo} ≤ ${q.hi}, they meet`] : [`${N(q.i)} và ${N(q.j)}: ${q.lo} > ${q.hi}, rời nhau`, `${N(q.i)} and ${N(q.j)}: ${q.lo} > ${q.hi}, apart`], q.yes ? [eq ? `Chung đúng một điểm: <b>${q.lo}</b>. Đoạn đóng nên vẫn tính.` : `Phần chung là <b>[${q.lo}, ${q.hi}]</b>.`, eq ? `They share just the point <b>${q.lo}</b>. The ends are closed, so it counts.` : `The shared part is <b>[${q.lo}, ${q.hi}]</b>.`] : [`Đoạn sau mới bắt đầu ở ${q.lo} thì đoạn kia đã hết ở ${q.hi}.`, `One starts at ${q.lo}, after the other has ended at ${q.hi}.`], { ...q, lines: q.yes ? [3, 4, 5, 6] : [3, 4, 5] }); }); else push(2, ["Xét hết các cặp", "Test every pair"], [`${num(tot)} cặp, ${num(answer)} cặp giao nhau.`, `${numE(tot)} pairs, ${numE(answer)} of them meet.`], { n: answer, lines: [3, 4, 5, 6] });
    end([`<b>${answer}</b> cặp giao nhau.`, `<b>${answer}</b> pair${es(answer)} meet${answer === 1 ? "s" : ""}.`], ["Thử mọi cặp: thời gian <b>O(n²)</b>, bộ nhớ <b>O(1)</b>. Với n ≤ 100 chỉ có tối đa 4.950 cặp.", "Every pair: time <b>O(n²)</b>, memory <b>O(1)</b>. With n ≤ 100 there are at most 4,950 pairs."], ["Hai đoạn đóng giao nhau khi <b>max(đầu trái) ≤ min(đầu phải)</b>. Đoạn mở thì đổi ≤ thành <.", "Closed intervals meet when <b>max(starts) ≤ min(ends)</b>. For open ones, change ≤ to <."], { n: answer, lines: [7] });
    return { answer, steps, A, sm };
  },

  draw(st, g, { A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đoạn để vẽ)", "(too many intervals to draw)"]); else {
    y += 4; const hi = Math.max(...A.map((v) => v[1])), lo = Math.min(...A.map((v) => v[0])), y0 = y, act = st.i !== undefined;
    const R = spans("s", A.map(([a, b], i) => [a, b, ""]), (i) => (act ? (i === st.i || i === st.j ? (st.bad ? "red" : "g1") : "line-") : "g0"), { h: 36, lo, hi, pad: 34 });
    A.forEach((v, i) => g.text("n" + i, 14, R.Y(i), String.fromCharCode(65 + i), { size: 15, bold: true, c: act && (i === st.i || i === st.j) ? (st.bad ? "red" : "g1") : "ink", dim: act && i !== st.i && i !== st.j }));
    if (st.lo !== undefined) { const c = st.yes ? "g2" : "red", x1 = R.X(Math.min(st.lo, st.hi)), x2 = R.X(Math.max(st.lo, st.hi)); g.box("ov", (x1 + x2) / 2, (y0 + R.Y(A.length - 1) + 18) / 2, Math.max(8, x2 - x1), R.Y(A.length - 1) + 18 - y0, { t: "", c, fill: st.yes ? "tint" : "none", dash: !st.yes, r: 3, layer: 0 }); }
    y += 6; note("q", st.lo !== undefined ? `max(${A[st.i][0]}, ${A[st.j][0]}) = ${st.lo} ${st.yes ? "≤" : ">"} ${st.hi} = min(${A[st.i][1]}, ${A[st.j][1]})` : " ", { size: 14.5, bold: true, c: st.yes ? "g2" : "red" });
    note("n", st.n !== undefined ? [`số cặp giao nhau: ${st.n}`, `pairs that meet: ${st.n}`] : " ", { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
