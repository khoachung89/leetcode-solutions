const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4010, Maximize Pair Strength Using GCD. Dividing by the square of the gcd takes the shared part out of both numbers, so the strength is the product of the two parts that are left. Trying every pair is fast enough. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 or 4 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 8, 12, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 6, 8]] },
    ex1: { name: ["Hai số giống nhau", "Two equal numbers"], input: [[3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 4), () => r(2, 30))];
  },
  code: [
    "best = 0",
    "for i in range(n):",
    "    for j in range(i + 1, n):",
    "        g = gcd(nums[i], nums[j])",
    "        s = (nums[i] // g) * (nums[j] // g)",
    "        best = max(best, s)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, gcd = (a, b) => (b ? gcd(b, a % b) : a), P = []; let best = 0, bw = null;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = gcd(A[i], A[j]), s = (A[i] / d) * (A[j] / d), up = s > best; if (up) { best = s; bw = P.length; } P.push({ i, j, d, s, up, best }); }
    const answer = best; let plain = 0;
    if (n <= 60) { for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) { let d = Math.min(A[i], A[j]); while (A[i] % d || A[j] % d) d--; plain = Math.max(plain, A[i] * A[j] / d / d); } if (plain !== answer) throw new Error("recorded run differs from the plain formula"); }
    const o = A.map((_, i) => i).sort((a, b) => A[b] - A[a]).slice(0, 2).sort((a, b) => a - b), tp = P.findIndex((p) => p.i === o[0] && p.j === o[1]), T = P[tp], B = P[bw], full = P.length;
    push(0, ["Tìm cặp mạnh nhất", "Find the strongest pair"], ["Độ mạnh của cặp a, b là <b>a · b / gcd(a, b)²</b>. gcd là ước chung lớn nhất.", "The strength of a pair a, b is <b>a · b / gcd(a, b)²</b>. gcd is the greatest common divisor."], { k: 0, p: -1 });
    push(0, [`Mạnh nhất: ${num(answer)}`, `The strongest: ${numE(answer)}`], [`Cặp ${num(A[B.i])} và ${num(A[B.j])}, gcd = ${num(B.d)}: ${num(A[B.i])} · ${num(A[B.j])} / ${num(B.d)}² = <b>${num(answer)}</b>.`, `The pair ${numE(A[B.i])} and ${numE(A[B.j])}, gcd = ${numE(B.d)}: ${numE(A[B.i])} · ${numE(A[B.j])} / ${numE(B.d)}² = <b>${numE(answer)}</b>.`], { k: 0, p: bw, res: 1 });
    push(1, ["Lấy hai số lớn nhất?", "Take the two largest?"], T.s < answer ? [`${num(A[T.i])} và ${num(A[T.j])} có phần chung <b>${num(T.d)}</b>, bị chia cho ${num(T.d)}² nên chỉ còn <b>${num(T.s)}</b>. Thua ${num(answer)}.`, `${numE(A[T.i])} and ${numE(A[T.j])} share <b>${numE(T.d)}</b>, so dividing by ${numE(T.d)}² leaves only <b>${numE(T.s)}</b>. Less than ${numE(answer)}.`] : [`Lần này đúng: ${num(T.s)}. Nhưng hai số lớn có <b>phần chung</b> lớn thì độ mạnh tụt hẳn, nên không thể tin.`, `Right this time: ${numE(T.s)}. But two large numbers with a large <b>shared part</b> are weak, so this cannot be trusted.`], { k: 0, p: tp, bad: T.s < answer });
    push(1, ["Bỏ phần chung rồi nhân", "Drop the shared part, then multiply"], ["Viết a = g × x, b = g × y. Khi chia cho g², cả hai chữ g biến mất: độ mạnh là <b>x × y</b>. Nhiều nhất khoảng 2 triệu cặp, thử hết được.", "Write a = g × x and b = g × y. Dividing by g² removes both g: the strength is <b>x × y</b>. With about 2 million pairs at most, try them all."], { k: 0, p: tp, split: 1 });
    P.forEach((p, t) => push(2, [`${num(A[p.i])} và ${num(A[p.j])}: ${num(A[p.i] / p.d)} × ${num(A[p.j] / p.d)} = ${num(p.s)}`, `${numE(A[p.i])} and ${numE(A[p.j])}: ${numE(A[p.i] / p.d)} × ${numE(A[p.j] / p.d)} = ${numE(p.s)}`], [(p.d > 1 ? `Phần chung là ${num(p.d)}, bỏ đi ở cả hai. ` : "Không có phần chung, giữ nguyên cả hai. ") + (p.up ? `Lớn nhất tới giờ: <b>${num(p.s)}</b>.` : `Không hơn ${num(p.best)}.`), (p.d > 1 ? `They share ${numE(p.d)}; drop it from both. ` : "Nothing is shared; keep both as they are. ") + (p.up ? `The best so far: <b>${numE(p.s)}</b>.` : `Not better than ${numE(p.best)}.`)], { k: t + 1, p: t, split: 1, b: p.best, lines: [2, 3, 4, 5] }));
    end([`Độ mạnh lớn nhất: <b>${num(answer)}</b>.`, `The greatest strength: <b>${numE(answer)}</b>.`], ["n số có n(n − 1) / 2 cặp, mỗi cặp tính gcd mất O(log V): <b>O(n² log V)</b>.", "n numbers make n(n − 1) / 2 pairs, each with one gcd in O(log V): <b>O(n² log V)</b>."], ["Thấy gcd trong công thức thì viết <b>a = g × x, b = g × y</b> và rút gọn trước khi viết code. Chia trước, nhân sau còn tránh tràn số.", "When a formula has a gcd, write <b>a = g × x, b = g × y</b> and simplify before coding. Dividing before multiplying also avoids overflow."], { k: full, p: bw, split: 1, res: 1, lines: [6] });
    return { answer, steps, A, n, P, bw, as: num(answer) };
  },

  draw(st, g, { A, n, P, bw, as, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = P[st.p], tone = st.res ? "g2" : st.bad ? "red" : "g1";
    cells("a", A, (v, i) => (p && (i === p.i || i === p.j) ? tone + "#" : "g0"), { idx: false, h: 40 });
    y += 6;
    if (p && st.split) {
      const cw = Math.min(56, W / 6.4), xs = [-2, -.95, 0, .95, 2].map((v) => W / 2 + v * cw * 1.02);
      [p.i, p.j].forEach((q, t) => { const yy = y + 18 + t * 40, bx = (k, x, v, c, f) => g.box(k + t, x, yy, cw - 6, 32, { t: v, size: Math.min(17, (cw - 10) / String(v).length * 1.7), bold: true, r: 6, c, fill: f, ink: f === "tint" ? "ink" : undefined });
        bx("n", xs[0], A[q], tone, "tint"); g.text("eq" + t, xs[1], yy, "=", { size: 18, bold: true }); bx("d", xs[2] - cw * .1, p.d, "soft", "pane"); g.text("x" + t, xs[3] - cw * .05, yy, "×", { size: 18, bold: true }); bx("q", xs[4] - cw * .1, A[q] / p.d, tone, "solid"); });
      g.text("lg", xs[2] - cw * .1, y + 90, ["phần chung", "shared"], { size: 13 }); g.text("lx", xs[4] - cw * .1, y + 90, ["phần còn lại", "left over"], { size: 13, c: tone, bold: true });
      y += 106;
    } else if (p) { note("f", `${A[p.i]} · ${A[p.j]} / ${p.d}² = ${p.s}`, { size: 18, bold: true, c: tone }); y += 4; }
    if (st.k) {
      note("cap", ["độ mạnh của từng cặp", "strength of each pair"], { size: 13.5 });
      const rows = A.slice(0, -1).map((_, i) => A.slice(1).map((_, j) => { if (j + 1 <= i) return null; const t = P.findIndex((q) => q.i === i && q.j === j + 1); return t < st.k ? String(P[t].s) : ""; }));
      table("m", rows, (v, i, j) => { const t = P.findIndex((q) => q.i === i && q.j === j + 1); return t >= st.k ? "line~" : st.res ? (t === bw ? "g2#" : "g0") : t === st.p ? "g1#" : P[t].s === st.b ? "g2" : "g0"; }, { top: A.slice(1), side: A.slice(0, -1), max: 60 });
    }
    if (st.b) note("b", [`lớn nhất tới giờ: ${st.b}`, `best so far: ${st.b}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
