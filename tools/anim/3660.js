const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3660, Jump Game IX. Look at each gap instead of each jump. The two sides connect exactly when the largest value on the left beats the smallest on the right, so the gaps that fail cut the array into blocks. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 1, 3, 5, 9, 7, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3]] },
    ex1: { name: ["Giảm dần", "Decreasing"], input: [[4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 12))];
  },
  code: [
    ["trước[i] = số lớn nhất trong nums[0 … i]", "pre[i] = largest of nums[0 … i]"],
    ["ans[n − 1] = trước[n − 1],   sau = nums[n − 1]", "ans[n − 1] = pre[n − 1],   suf = nums[n − 1]"],
    ["với i = n − 2 … 0:", "for i = n − 2 … 0:"],
    ["    nếu trước[i] > sau:   ans[i] = ans[i + 1]      (hai bên thông nhau)", "    if pre[i] > suf:   ans[i] = ans[i + 1]      (the sides connect)"],
    ["    ngược lại:   ans[i] = trước[i]      (khối mới)", "    else:   ans[i] = pre[i]      (new block)"],
    ["    sau = min(sau, nums[i])", "    suf = min(suf, nums[i])"],
    "return ans",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = []; A.forEach((v, i) => P.push(i ? Math.max(P[i - 1], v) : v)); const S = Array(n); S[n - 1] = A[n - 1]; for (let i = n - 2; i >= 0; i--) S[i] = Math.min(S[i + 1], A[i]); const answer = Array(n); answer[n - 1] = P[n - 1]; const B = Array(n).fill(0); for (let i = n - 2; i >= 0; i--) { const ok = P[i] > S[i + 1]; answer[i] = ok ? answer[i + 1] : P[i]; B[i] = ok ? B[i + 1] : B[i + 1] + 1; } const nb = B[0] + 1; let jr = null; for (let i = 0; i < n && !jr; i++) for (let j = i + 1; j < n && !jr; j++) if (A[i] > A[j]) jr = [i, j];
    push(0, ["Nhảy sang đâu được?", "Which jumps are allowed?"], ["Sang <b>phải</b> tới số <b>nhỏ hơn</b>, hoặc sang <b>trái</b> tới số <b>lớn hơn</b>.", "<b>Right</b> to a <b>smaller</b> value, or <b>left</b> to a <b>larger</b> one."], { jr });
    push(0, ["Từ mỗi chỗ, chạm được số lớn nhất nào?", "The largest value reachable from each place?"], [`Nhảy bao nhiêu lần cũng được. Đáp án: <b>[${answer.join(", ")}]</b>.`, `Any number of jumps. The answer: <b>[${answer.join(", ")}]</b>.`], { ans: 0 });
    push(1, ["Thử nhảy từ từng chỗ?", "Explore from every place?"], ["Mỗi chỗ có thể nối tới <b>mọi chỗ khác</b>. Với 100.000 số thì không chạy nổi.", "Each place may link to <b>every other</b>. Far too slow for 100,000 values."], { jr });
    push(1, ["Mỗi bước nhảy đi được hai chiều", "Every jump works both ways"], [`Hai số đứng <b>ngược thứ tự</b> (lớn trước, nhỏ sau) thì nhảy qua lại được.${jr ? "" : " Ở đây không có cặp nào."}`, `Two values <b>out of order</b> (larger first) allow jumps in both directions.${jr ? "" : " There is no such pair here."}`], { jr, both: true });
    push(2, ["Nhìn vào khe giữa hai số", "Look at a gap instead"], ["Qua được khe khi có số bên trái <b>lớn hơn</b> một số bên phải: lớn nhất bên trái > nhỏ nhất bên phải.", "A gap can be crossed when some left value <b>beats</b> a right one: left maximum > right minimum."], { pre: true, lines: [0] });
    push(2, ["Bắt đầu từ cuối mảng", "Start from the end"], [`Khối cuối chứa số lớn nhất cả mảng: <b>${P[n - 1]}</b>.`, `The last block holds the overall maximum: <b>${P[n - 1]}</b>.`], { pre: true, ans: n - 1, lines: [1] });
    for (let i = n - 2, q = 0; i >= 0 && q < 14; i--, q++) { const ok = P[i] > S[i + 1]; push(2, [`Khe sau vị trí ${i}: ${ok ? "thông" : "bị cắt"}`, `The gap after ${i}: ${ok ? "open" : "cut"}`], ok ? [`${P[i]} > ${S[i + 1]}: hai bên thông nhau, cùng đáp án <b>${answer[i]}</b>.`, `${P[i]} > ${S[i + 1]}: the sides connect and share <b>${answer[i]}</b>.`] : [`${P[i]} ≤ ${S[i + 1]}: không bước nào qua được. Khối mới có đáp án <b>${P[i]}</b>.`, `${P[i]} ≤ ${S[i + 1]}: no jump crosses. The new block gets <b>${P[i]}</b>.`], { pre: true, gap: i, ok, L: A.slice(0, i + 1).lastIndexOf(P[i]), R: A.indexOf(S[i + 1], i + 1), ans: i, lines: ok ? [2, 3, 5] : [2, 4, 5] }); }
    end([`<b>[${answer.join(", ")}]</b>.`, `<b>[${answer.join(", ")}]</b>.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], [`Hỏi ai nối được với ai? Tìm <b>khe không ai qua được</b>. Ở đây có ${nb} khối.`, `Who connects with whom? Find the <b>gaps nobody crosses</b>. Here: ${nb} block${es(nb)}.`], { ans: 0, lines: [6] });
    return { answer, steps, A, n, P, B };
  },

  draw(st, g, { A, n, P, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const co = ["g0", "g1", "g2", "g3", "g4"], big = Math.max(...A), sh = st.ans != null, bl = (i) => (sh && i >= st.ans ? co[B[i] % 5] : ""), y0 = y; y += 26;
    const b = bars("b", A, 120, (v, i) => (i === st.L || i === st.R ? (bl(i) || "g4") + "!" : st.jr && st.jr.includes(i) ? (i === st.jr[0] ? "g1!" : "g0!") : bl(i)), { top: true, max: Math.min(52, (W - 10) / n) });
    if (st.jr) { const [i, j] = st.jr, yy = b.Y(A[i]) - 18, x1 = b.X(i), x2 = b.X(j); g.line("j1", x1 + 9, b.Y(A[i]) - 12 + 4, x2, b.Y(A[j]) - 20, { c: "g1", w: 3, arrow: true, bend: 18, layer: 2 }); if (st.both) g.line("j2", x2 - 4, b.base + 22, x1 + 4, b.base + 22, { c: "g0", w: 3, arrow: true, bend: 18, layer: 2 }); }
    if (st.gap != null) { const x = (b.X(st.gap) + b.X(st.gap + 1)) / 2; g.line("gp", x, y0 + 19, x, b.base + 4, { c: st.ok ? "g2" : "red", w: 3, dash: st.ok, layer: 2 }); g.text("gm", x, y0 + 9, st.ok ? "✓" : "✗", { size: 16, bold: true, c: st.ok ? "g2" : "red" }); }
    y += st.both ? 30 : 6;
    const mc = Math.min(52, (W - 10) / n); if (st.pre) { note("n1", ["lớn nhất từ đầu tới đây", "largest so far from the left"], { size: 13 }); cells("p", P, (v, i) => (i === st.gap ? "g4!" : ""), { idx: false, max: mc, h: 28, size: 15 }); }
    if (sh) { note("n2", ["đáp án", "answer"], { size: 13 }); cells("r", answer.map((v, i) => (i >= st.ans ? v : "")), (v, i) => bl(i), { idx: false, max: mc, h: 28, size: 15 }); }
    if (st.done) ans(answer.length > 12 ? "✓" : `[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
