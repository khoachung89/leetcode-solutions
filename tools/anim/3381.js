const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3381, Maximum Subarray Sum With Length Divisible by K. A stretch has a good length exactly when its two borders have the same position modulo k. Color the borders by that remainder and, in each color, buy low and sell high on the running total. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, -5, 1, 3, -2, 6, -4], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-5, 1, 2, -3, 4], 2] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-1, -2, -3, -4, -5], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(-5, 6)), r(2, 3)];
  },
  code: [
    ["tổng = 0,   nhỏ nhất[0] = 0,   các nhóm khác = ∞,   tốt nhất = −∞", "total = 0,   lowest[0] = 0,   other groups = ∞,   best = −∞"],
    ["với i = 1, 2, …, n:", "for i = 1, 2, …, n:"],
    ["    tổng += số thứ i,     nhóm = i mod k", "    total += the i-th number,     group = i mod k"],
    ["    tốt nhất = max(tốt nhất,   tổng − nhỏ nhất[nhóm])", "    best = max(best,   total − lowest[group])"],
    ["    nhỏ nhất[nhóm] = min(nhỏ nhất[nhóm],   tổng)", "    lowest[group] = min(lowest[group],   total)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0], sm = n <= 8 && k <= 4 && A.every((v) => Math.abs(v) < 100), mn = Array(k).fill(null), T = []; mn[0] = 0; let answer = -Infinity, seg = null; for (let i = 1; i <= n; i++) { P.push(P[i - 1] + A[i - 1]); const q = i % k, m = mn[q], b = m == null ? null : P[i] - P[m], w = b != null && b > answer; if (w) { answer = b; seg = [m, i]; } if (m == null || P[i] < P[m]) mn[q] = i; if (sm) T.push({ i, q, m, b, w, mn: [...mn], bs: answer === -Infinity ? null : answer, nw: mn[q] === i }); }
    push(0, [`Đoạn dài chia hết cho ${num(k)}, tổng lớn nhất`, `Largest sum, length divisible by ${numE(k)}`], ["Chọn một đoạn <b>liên tiếp</b> có độ dài là bội của k.", "Pick a <b>contiguous</b> stretch whose length is a multiple of k."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Đoạn từ vị trí ${num(seg[0])} tới ${num(seg[1] - 1)}, dài ${num(seg[1] - seg[0])}.`, `Positions ${numE(seg[0])} to ${numE(seg[1] - 1)}, length ${numE(seg[1] - seg[0])}.`], { seg });
    push(1, ["Thử mọi đoạn có độ dài hợp lệ?", "Try every stretch of a valid length?"], ["Khoảng <b>n² ÷ k</b> đoạn, quá nhiều khi k nhỏ.", "About <b>n² ÷ k</b> stretches; too many when k is small."], {});
    push(2, ["Ghi tổng cộng dồn ở mỗi mép", "Write the running total at each border"], ["Tổng một đoạn = tổng ở <b>mép phải</b> − tổng ở <b>mép trái</b>.", "A stretch's sum = total at its <b>right border</b> − total at its <b>left</b>."], { up: n });
    push(2, ["Tô màu các mép theo vị trí mod k", "Color the borders by position mod k"], [`Độ dài chia hết cho ${num(k)} khi hai mép <b>cùng màu</b>.`, `The length is divisible by ${numE(k)} when both borders have <b>the same color</b>.`], { up: n, col: true });
    if (sm) push(2, ["Bắt đầu ở mép 0", "Start at border 0"], ["Tổng 0, thuộc nhóm 0. Các nhóm khác chưa có mép nào.", "Total 0, in group 0. The other groups have no border yet."], { i: 0, up: 0, col: true, mn: Array.from({ length: k }, (_, i) => (i ? null : 0)), bs: null, lines: [0] });
    T.forEach((t) => push(2, t.b == null ? [`Mép ${t.i}: tổng ${num(P[t.i])}`, `Border ${t.i}: total ${numE(P[t.i])}`] : [`Mép ${t.i}: ${num(P[t.i])} − ${P[t.m] < 0 ? `(${num(P[t.m])})` : num(P[t.m])} = ${num(t.b)}`, `Border ${t.i}: ${numE(P[t.i])} − ${P[t.m] < 0 ? `(${numE(P[t.m])})` : numE(P[t.m])} = ${numE(t.b)}`], t.b == null ? [`Mép đầu tiên của nhóm ${t.q}, chưa ghép được với ai.`, `The first border of group ${t.q}; nothing to pair with yet.`] : [`Ghép với mép <b>thấp nhất cùng màu</b>. ${t.w ? "<b>Tốt nhất</b> tới giờ." : "Không hơn."}${t.nw ? " Mép này thấp hơn, ghi lại." : ""}`, `Pair with <b>the lowest of the same color</b>. ${t.w ? "<b>Best</b> so far." : "No better."}${t.nw ? " This one is lower, so note it." : ""}`], { ...t, up: t.i, col: true, seg: t.b == null ? null : [t.m, t.i], lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Đi qua từng mép", "Visit each border"], ["So với mép thấp nhất cùng nhóm.", "Compare with the lowest border of its group."], { lines: [1, 2, 3, 4] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["Mỗi mép một lần tra: <b>O(n)</b>.", "One lookup per border: <b>O(n)</b>."], ["Độ dài phải chia hết cho k? <b>Chia các mép thành k nhóm</b> theo số dư.", "Length must divide by k? <b>Split the borders into k groups</b> by remainder."], { seg, up: n, col: true, lines: [5] });
    return { answer, steps, A, P, n, k, sm };
  },

  draw(st, g, { A, P, n, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const M = (v) => String(v).replace("-", "−"), co = ["g0", "g1", "g3", "g4"], s = st.seg, X = cells("a", A.map(M), (_, i) => (s && i >= s[0] && i < s[1] ? (st.b == null || st.w ? "g2!" : "ink!") : ""), { idx: false, max: Math.min(44, (W - 14) / (n + 1) - 4), h: 34 }), d = n > 1 ? X.X(1) - X.X(0) : X.c + 4, B = (i) => X.X(0) + (i - 0.5) * d;
    if (st.up != null) { note("n", ["tổng cộng dồn ở mỗi mép:", "running total at each border:"], { size: 13 }); y += 4; const y1 = y + 14; for (let i = 0; i <= n; i++) { const on = i <= st.up, sg = s && (i === s[0] || i === s[1]); g.line("m" + i, B(i), X.y + 19, B(i), X.y + 26, { c: "soft", w: 1.5 }); g.box("p" + i, B(i), y1, d - 4, 28, { t: on ? M(P[i]) : "", size: 14, bold: true, r: 5, ...look(!on ? "-" : (st.col ? co[i % k] : "") + (sg ? "!" : "")) }); g.text("q" + i, B(i), y1 + 23, i, { size: 12 }); } y = y1 + 36; }
    if (st.mn) { note("mn", ["thấp nhất của mỗi màu:", "lowest of each color:"], { size: 13 }); chips("z", st.mn.map((m, q) => (m == null ? "∞" : M(P[m]))), (_, q) => co[q] + (st.mn[q] === st.i ? "!" : ""), { size: 15, min: 44 }); if (st.bs != null) note("bs", [`tốt nhất tới giờ: ${M(st.bs)}`, `best so far: ${M(st.bs)}`], { bold: true }); } }
    if (st.done) ans([String(answer).replace("-", "−"), String(answer).replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
