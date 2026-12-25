const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1696, Jump Game VI. The best score at a cell needs only the best of the k cells before it. A queue kept in decreasing order holds just the useful ones, so that best is always at its front. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and jump lengths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -3, 1, 4, -6, -1, -2, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -1, -2, 4, -7, 3], 2] },
    ex1: { name: ["Chỉ có một ô", "A single cell"], input: [[5], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(-7, 6)), r(1, 4)];
  },
  code: [
    ["tốt[0] = số[0],     hàng = [0]          (hàng đợi hai đầu, tốt giảm dần)", "best[0] = nums[0],     queue = [0]          (double-ended, best decreasing)"],
    ["với i = 1, 2, …:", "for i = 1, 2, …:"],
    ["    đầu hàng xa quá k ô:     bỏ ra", "    front is more than k away:     remove it"],
    ["    tốt[i] = số[i] + tốt[đầu hàng]", "    best[i] = nums[i] + best[front]"],
    ["    cuối hàng có tốt ≤ tốt[i]:     bỏ ra          (vừa cũ vừa kém)", "    back has best ≤ best[i]:     remove it          (older and no better)"],
    ["    cho i vào cuối hàng", "    put i at the back"],
    ["trả về tốt[ô cuối]", "return best[last]"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = [A[0]], F = [-1], Q = [0], T = []; for (let i = 1; i < n; i++) { let out = -1; if (Q[0] < i - k) out = Q.shift(); const f = Q[0]; D.push(A[i] + D[f]); F.push(f); const pop = []; while (Q.length && D[Q[Q.length - 1]] <= D[i]) pop.push(Q.pop()); Q.push(i); if (n <= 11) T.push({ i, f, out, pop, q: Q.slice() }); } const answer = D[n - 1], sm = n <= 11 && Math.max(...A.map(Math.abs), ...D.map(Math.abs)) <= 99, P = []; for (let i = n - 1; i >= 0; i = F[i]) P.unshift(i); let g0 = A[0]; for (let i = 0; i < n - 1; ) { let b = i + 1; for (let j = i + 1; j <= Math.min(n - 1, i + k); j++) if (A[j] > A[b]) b = j; g0 += A[b]; i = b; }
    push(0, ["Nhảy tới ô cuối, tổng lớn nhất", "Jump to the last cell, largest sum"], [`Mỗi bước tiến từ 1 tới <b>${num(k)}</b> ô. Điểm là tổng các ô đã đặt chân, kể cả ô đầu và ô cuối.`, `Each jump goes 1 to <b>${numE(k)}</b> cell${es(k)} ahead. The score is the sum of the cells touched, first and last included.`], {});
    push(0, [`Điểm lớn nhất: ${num(answer)}`, `The best score: ${numE(answer)}`], P.length <= 9 ? [`Đặt chân ở các ô ${P.join(", ")}.`, `Landing on cells ${P.join(", ")}.`] : [`Đi qua ${num(P.length)} ô.`, `${numE(P.length)} cells are touched.`], { path: P });
    push(1, ["Luôn nhảy tới ô lớn nhất trong tầm?", "Always jump to the largest in reach?"], g0 < answer ? [`Vậy chỉ được <b>${num(g0)}</b>, vì nhảy vội đã <b>bỏ qua ô có ích</b> ở giữa.`, `That scores only <b>${numE(g0)}</b>: a hasty jump <b>skips useful cells</b> in between.`] : ["Ở đây không thua, nhưng nhảy vội có thể <b>bỏ qua ô có ích</b> ở giữa.", "No loss here, but a hasty jump may <b>skip useful cells</b> in between."], {});
    push(2, ["Điểm tốt nhất khi dừng ở i", "The best score ending at i"], ["tốt[i] = số[i] + <b>tốt lớn nhất trong k ô trước</b>. Ô cũ hơn mà không hơn điểm thì vô dụng mãi mãi, bỏ khỏi hàng.", "best[i] = nums[i] + <b>the largest best among the k cells before</b>. An older cell that is no better is useless for good, so drop it."], { d: 1, q: [0], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Ô ${t.i}: ${num(A[t.i])} + ${D[t.f] < 0 ? `(${num(D[t.f])})` : num(D[t.f])} = ${num(D[t.i])}`, `Cell ${t.i}: ${numE(A[t.i])} + ${D[t.f] < 0 ? `(${numE(D[t.f])})` : numE(D[t.f])} = ${numE(D[t.i])}`], [`Nhảy từ ô <b>${t.f}</b>, đứng đầu hàng.${t.out >= 0 ? ` Ô ${t.out} đã quá xa.` : ""}${t.pop.length ? ` Bỏ ô ${t.pop.join(", ")} vì kém hơn.` : ""}`, `Jump from cell <b>${t.f}</b>, the front.${t.out >= 0 ? ` Cell ${t.out} is too far.` : ""}${t.pop.length ? ` Drop cell ${t.pop.join(", ")}, no better.` : ""}`], { d: t.i + 1, i: t.i, f: t.f, q: t.q, lines: [1, ...(t.out >= 0 ? [2] : []), 3, ...(t.pop.length ? [4] : []), 5] })); else push(2, ["Mỗi ô vào và ra hàng một lần", "Each cell enters and leaves once"], ["Đầu hàng luôn là ô tốt nhất trong tầm.", "The front is always the best in reach."], { lines: [1, 2, 3, 4, 5] });
    end([`Điểm lớn nhất là <b>${num(answer)}</b>.`, `The best score is <b>${numE(answer)}</b>.`], ["Mỗi ô vào ra hàng một lần: <b>O(n)</b>.", "Each cell enters and leaves once: <b>O(n)</b>."], ["Lớn nhất trong <b>cửa sổ trượt</b>? Hàng đợi giảm dần, bỏ những thứ vừa cũ vừa kém.", "Largest in a <b>sliding window</b>? A decreasing queue that drops whatever is older and no better."], { d: n, path: P, lines: [6] });
    return { answer, steps, A: sm ? A : [], D: sm ? D : [], n, k, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, D, n, k, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const neg = (v) => String(v).replace("-", "−"), sw = 40, u = Math.min(48, (W - sw - 10) / n), x0 = (W - sw - u * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, ya = y + 62, yd = ya + 60; g.text("la", 20, ya, ["số", "nums"], { size: 13, c: "soft" }); if (st.i != null) { const a = Math.max(0, st.i - k); g.box("win", (X(a) + X(st.i - 1)) / 2, yd, X(st.i - 1) - X(a) + u - 1, 38, { t: "", r: 8, c: "g3", fill: "none", dash: true, layer: 0 }); g.line("jf", X(st.f), ya - 20, X(st.i), ya - 20, { c: "g1", w: 3, bend: 14 + 26 * ((st.i - st.f) / Math.max(1, k)) }); } if (st.path) for (let j = 1; j < st.path.length; j++) g.line("p" + j, X(st.path[j - 1]), ya - 20, X(st.path[j]), ya - 20, { c: "g2", w: 3, bend: 14 + 26 * Math.min(1, (st.path[j] - st.path[j - 1]) / Math.max(1, k)) }); A.forEach((v, i) => { const on = st.path && st.path.includes(i), now = st.i === i; g.box("a" + i, X(i), ya, u - 4, 34, { t: neg(v), size: 16, bold: true, r: 6, c: on ? "g2" : now ? "g1" : v < 0 ? "g3" : "g0", fill: "tint", on: on || now }); g.text("i" + i, X(i), ya + 26, String(i), { size: 12, c: "soft" }); }); y = ya + 36; if (st.d) { g.text("ld", 20, yd, ["tốt", "best"], { size: 13, c: "soft" }); A.forEach((_, i) => { const sh = i < st.d; g.box("d" + i, X(i), yd, u - 4, 30, { t: sh ? neg(D[i]) : "", size: 15, bold: true, r: 6, c: !sh ? "line" : st.i === i ? "g1" : st.f === i ? "g2" : "line", fill: sh ? (st.i === i || st.f === i ? "tint" : "pane") : "pane", dash: !sh, on: st.i === i || st.f === i }); }); y = yd + 26; } if (st.q) chips("q", [["hàng:", "queue:"], ...st.q.map((i) => [`ô ${i}: ${neg(D[i])}`, `${i}: ${neg(D[i])}`])], (v, i) => (i ? (i === 1 ? "g2!" : "g2") : "line-"), { size: 13.5, h: 26 }); }
    if (st.done) ans([out.replace("-", "−"), outE.replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
