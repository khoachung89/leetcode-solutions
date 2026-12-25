const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2602, Minimum Operations to Make All Array Elements Equal. Sort once. A question q is a level line: bars under it are raised, bars above it are lowered. Both amounts come from running sums, so only the cut position has to be found. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a few questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 9, 1, 5, 8], [6, 2, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 6, 8], [1, 5]] },
    ex1: { name: ["Hỏi cao hơn mọi số", "A question above them all"], input: [[2, 9, 6, 3], [10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(1, 12)), arr(r(1, 4), () => r(1, 13))];
  },
  code: [
    ["sắp A,     dồn[i] = tổng i số đầu", "sort A,     run[i] = sum of the first i numbers"],
    ["với mỗi câu hỏi q:", "for each question q:"],
    ["    i = số phần tử nhỏ hơn q          (tìm nhị phân)", "    i = how many numbers are below q          (binary search)"],
    ["    trái = q × i − dồn[i]          (phải nâng lên)", "    left = q × i − run[i]          (to raise)"],
    ["    phải = (dồn[n] − dồn[i]) − q × (n − i)          (phải hạ xuống)", "    right = (run[n] − run[i]) − q × (n − i)          (to lower)"],
    ["    đáp án = trái + phải", "    answer = left + right"],
  ],

  record([A, Q]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, P = [0]; S.forEach((v, i) => P.push(P[i] + v)); const sm = n <= 10 && Q.length <= 6 && S[n - 1] <= 60 && Q.every((q) => q <= 60), answer = [], T = []; for (const q of Q) { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (S[m] < q) lo = m + 1; else hi = m; } const a = q * lo - P[lo], b = P[n] - P[lo] - q * (n - lo); answer.push(a + b); if (sm) T.push({ q, i: lo, a, b }); }
    push(0, ["Biến mọi số thành q", "Turn every number into q"], ["Mỗi bước tăng hoặc giảm một số đi 1. Với <b>từng câu hỏi q</b>, cần bao nhiêu bước?", "Each step changes one number by 1. For <b>each question q</b>, how many steps?"], { raw: true });
    push(0, ["Mỗi câu hỏi một đáp án", "One answer per question"], sm ? [`Hỏi ${Q.join(", ")}: đáp án <b>${answer.join(", ")}</b>.`, `Asking ${Q.join(", ")}: <b>${answer.join(", ")}</b>.`] : ["Các câu hỏi không ảnh hưởng nhau.", "Questions do not affect each other."], { raw: true, k: Q.length });
    push(1, ["Mỗi câu duyệt cả mảng?", "Scan the array each time?"], ["Tốn <b>O(n · m)</b>, tới 10¹⁰ phép tính.", "That is <b>O(n · m)</b>, up to 10¹⁰ operations."], { raw: true });
    push(2, ["Sắp xếp và cộng dồn trước", "Sort and add up first"], ["Đã sắp thì các số nhỏ hơn q nằm <b>hết bên trái</b>, còn lại nằm bên phải.", "Once sorted, the numbers below q are <b>all on the left</b>, the rest on the right."], { P: true, k: 0, lines: [0] });
    T.forEach((t, z) => push(2, [`q = ${t.q}: ${t.a} + ${t.b} = ${t.a + t.b}`, `q = ${t.q}: ${t.a} + ${t.b} = ${t.a + t.b}`], [`Nâng: ${t.q} × ${t.i} − ${P[t.i]} = <b>${t.a}</b>. Hạ: ${P[n] - P[t.i]} − ${t.q} × ${n - t.i} = <b>${t.b}</b>.`, `Raise: ${t.q} × ${t.i} − ${P[t.i]} = <b>${t.a}</b>. Lower: ${P[n] - P[t.i]} − ${t.q} × ${n - t.i} = <b>${t.b}</b>.`], { P: true, ...t, cur: z, k: z + 1, lines: [1, 2, 3, 4, 5] })); if (!T.length) push(2, ["Tìm chỗ cắt cho mỗi q", "Find the cut for each q"], ["Rồi tính hai phần bằng tổng dồn.", "Then both parts come from running sums."], { lines: [1, 2, 3, 4, 5] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : ["Mọi câu hỏi đã có đáp án.", "Every question is answered."], ["Sắp một lần, mỗi câu tìm nhị phân: <b>O((n + m) log n)</b>.", "Sort once, binary search per question: <b>O((n + m) log n)</b>."], ["Tổng của |x − q|? <b>Sắp xếp</b>, cắt tại q, dùng <b>tổng dồn</b> cho hai bên.", "A sum of |x − q|? <b>Sort</b>, cut at q, use <b>running sums</b> on both sides."], { P: true, k: Q.length });
    return { answer, steps, A, S, Q, P, n, sm, answer };
  },

  draw(st, g, { A, S, Q, P, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const V = st.raw ? A : S, H = 96, mx = Math.max(...A, ...Q), cw = Math.min(40, (W - 80) / n), x0 = W / 2 - cw * n / 2 + 14, X = (i) => x0 + cw * (i + 0.5), top = y + 8, base = top + H, h = (v) => v / mx * H; V.forEach((v, i) => { const lowr = st.q != null && i >= st.i, up = st.q != null && i < st.i, keep = st.q != null ? Math.min(v, st.q) : v; g.box("b" + i, X(i), base - h(keep) / 2, cw - 7, Math.max(3, h(keep)), { r: 3, c: "g0", fill: "tint" }); if (st.q != null && v !== st.q) { const a = Math.min(v, st.q), d = Math.abs(v - st.q); g.box("d" + i, X(i), base - h(a) - h(d) / 2, cw - 7, Math.max(3, h(d)), { r: 3, c: up ? "g1" : "red", fill: "tint", dash: up }); } g.text("v" + i, X(i), base + 12, String(v), { size: 14, bold: true }); }); if (st.q != null) { const yy = base - h(st.q); g.line("q", x0 - 6, yy, x0 + cw * n + 6, yy, { c: "ink", w: 2, layer: 2 }); g.text("ql", x0 - 12, yy, `q = ${st.q}`, { size: 12.5, c: "ink", a: "end", bold: true }); } y = base + 28; if (st.P) table("p", [P], (v, _, j) => (st.q != null && j === st.i ? "g3!" : j === n && st.q != null ? "g3" : ""), { side: [g.t(["dồn", "run"])], sw: 38, max: 40, h: 26, size: 13 }); table("r", [Q, answer.map((v, i) => (i < (st.k || 0) ? v : ""))], (v, i, j) => (v === "" ? "~" : i ? (j === st.cur ? "g2!" : "g2") : j === st.cur ? "g1!" : ""), { side: [["hỏi q", "ask q"], ["số bước", "steps"]].map((q) => g.t(q)), sw: 54, max: 46, h: 27, size: 14 }); }
    if (st.done) ans(sm ? answer.join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
