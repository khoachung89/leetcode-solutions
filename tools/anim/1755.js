const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1755, Closest Subsequence Sum. The numbers are split in two halves, all sums of each half are listed, and every left sum looks for its best partner on the right. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a meet in the middle visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, -9, 15, -2], -5] },
    six: { name: ["Sáu số", "Six numbers"], input: [[5, -7, 3, 8, -4, 6], 14] },
    none: { name: ["Không lấy gì", "Take nothing"], input: [[1, 2, 3], -7] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 4 + R(3) }, () => (R(3) ? 1 : -1) * (1 + R(15))), R(50) - 15]; },
  code: [
    ["trái, phải = hai nửa của nums", "left, right = the two halves of nums"],
    ["A = mọi tổng con của trái", "A = every subset sum of left"],
    ["B = mọi tổng con của phải, đã xếp", "B = every subset sum of right, sorted"],
    ["for s in A:", "for s in A:"],
    ["    tìm chỗ của goal − s trong B", "    find where goal − s falls in B"],
    ["    so với hai số đứng sát chỗ đó", "    compare with its two neighbours"],
    ["return khoảng cách nhỏ nhất", "return the smallest distance"],
  ],

  record([A, goal]) {
    const n = A.length, h = n >> 1, small = n <= 6 && A.every((v) => Math.abs(v) <= 99) && Math.abs(goal) <= 999, f = (v) => (v < 0 ? "−" + -v : String(v)), par = (v) => (v < 0 ? `(${f(v)})` : String(v)), sums = (l) => l.reduce((a, v) => a.concat(a.map((x) => x + v)), [0]), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const L = sums(A.slice(0, h)), Rr = sums(A.slice(h)).map((v, m) => [v, m]).sort((a, b) => a[0] - b[0]), B = Rr.map((x) => x[0]); let best = Infinity, at = null; const log = []; L.forEach((s, a) => { const t = goal - s; let lo = 0, hi = B.length; while (lo < hi) { const m = (lo + hi) >> 1; if (B[m] < t) lo = m + 1; else hi = m; } let d = Infinity, w = -1; for (const j of [lo - 1, lo]) if (j >= 0 && j < B.length && Math.abs(B[j] - t) < d) { d = Math.abs(B[j] - t); w = j; } const up = d < best; if (up) { best = d; at = [a, w]; } if (small) log.push({ a, s, t, lo, w, d, up, best }); });
    if (n <= 16) { let z = Infinity; for (const v of sums(A)) z = Math.min(z, Math.abs(v - goal)); if (z !== best) throw new Error(`trying every choice gives ${z}, not ${best}`); }
    const S = small ? { on: true } : {}, keep = []; for (let i = 0; i < h; i++) if ((at[0] >> i) & 1) keep.push(i); for (let i = h; i < n; i++) if ((Rr[at[1]][1] >> (i - h)) & 1) keep.push(i);
    push(0, ["Tổng gần đích nhất", "The sum nearest the goal"], [`Chọn vài số trong dãy, hoặc không chọn gì, sao cho tổng <b>gần ${f(goal)} nhất</b>. Còn cách bao nhiêu?`, `Choose some of the numbers, or none, so that their sum is <b>as near ${f(goal)} as possible</b>. How far off is it?`], S);
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], ["40 số có 2⁴⁰ cách chọn, hơn <b>một nghìn tỉ</b>. Giá trị lại lớn và có số âm nên không lập bảng theo tổng được.", "40 numbers have 2⁴⁰ choices, over <b>a trillion</b>. The values are large and may be negative, so a table by sum will not do either."], S);
    push(2, ["Cắt đôi dãy số", "Cut the list in half"], [`Mỗi nửa 20 số chỉ có <b>một triệu</b> tổng. Liệt kê tổng của <b>từng nửa</b>, rồi xếp thứ tự bên phải.`, `Half of it, 20 numbers, has only <b>a million</b> sums. List the sums of <b>each half</b> and sort the right side.`], { ...S, ...(small ? { L: true } : {}), lines: [0, 1, 2] });
    if (small) log.forEach((e) => { const nb = [e.lo - 1, e.lo].filter((j) => j >= 0 && j < B.length); push(2, [`Bên trái: ${f(e.s)}`, `Left sum: ${f(e.s)}`], [`Cần bên phải gần <b>${f(e.t)}</b> nhất. ${nb.length > 1 ? `Chỉ phải xem hai số kẹp nó: ${f(B[nb[0]])} và ${f(B[nb[1]])}` : `Nó nằm ngoài hàng, chỉ phải xem ${f(B[nb[0]])}`}. Cách đích <b>${e.d}</b>${e.up ? ", gần nhất tới giờ" : ""}.`, `The right should be as near <b>${f(e.t)}</b> as possible. ${nb.length > 1 ? `Only its two neighbours matter: ${f(B[nb[0]])} and ${f(B[nb[1]])}` : `It falls off the row, so only ${f(B[nb[0]])} matters`}. Off by <b>${e.d}</b>${e.up ? ", the nearest so far" : ""}.`], { on: true, L: true, a: e.a, nb, w: e.w, t: e.t, lo: e.lo, calc: [{ t: `${f(e.s)} + ${par(B[e.w])} = ${f(e.s + B[e.w])}`, c: e.up ? "g2" : "soft" }], lines: [3, 4, 5] }); });
    else push(2, ["Tìm bạn ghép", "Find the partner"], ["Mỗi tổng bên trái tìm <b>goal − s</b> trong bên phải bằng nhị phân, rồi xem hai số đứng sát.", "Every left sum looks for <b>goal − s</b> on the right by binary search and checks the two neighbours."], { lines: [3, 4, 5] });
    const E = small ? { on: true, L: true, a: at[0], w: at[1], nb: [], keep, end: true } : {}, sp = String(best).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), cm = String(best).replace(/\B(?=(\d{3})+$)/g, ","); push(3, [`Kết quả: ${sp}`, `Result: ${cm}`], small ? (keep.length ? [`Chọn <b>${keep.map((i) => f(A[i])).join(", ")}</b>: tổng ${f(L[at[0]] + B[at[1]])}, ${best ? `cách đích <b>${best}</b>` : "<b>trúng đích</b>"}.`, `Choose <b>${keep.map((i) => f(A[i])).join(", ")}</b>: the sum is ${f(L[at[0]] + B[at[1]])}, ${best ? `off by <b>${best}</b>` : "<b>right on the goal</b>"}.`] : [`<b>Không chọn số nào</b> là tốt nhất: tổng 0, cách đích ${best}.`, `<b>Choosing nothing</b> is best: the sum is 0, off by ${best}.`]) : [`Gần nhất vẫn cách đích <b>${sp}</b>.`, `The nearest sum is off by <b>${cm}</b>.`], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["2²⁰ tổng mỗi bên, mỗi tổng bên trái tìm nhị phân 20 bước: khoảng <b>20 triệu bước</b> thay vì một nghìn tỉ.", "2²⁰ sums per side and a 20-step search for each left one: about <b>20 million steps</b> instead of a trillion."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["n khoảng 40, quá lớn cho 2ⁿ? <b>Cắt đôi</b>, liệt kê hai nửa, rồi <b>ghép lại bằng tìm nhị phân</b>.", "Is n around 40, too big for 2ⁿ? <b>Cut in half</b>, list both halves, then <b>match them by binary search</b>."], E);
    return { answer: best, steps, A, L, B, h, n, goal, small };
  },

  draw(st, g, { A, L, B, h, n, goal, small }) {
    const { W } = g, side = W > 640, f = (v) => (v < 0 ? "−" + -v : String(v)); if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(50, (W - 24) / n), gp = st.L && h ? 20 : 0, X = (i) => W / 2 + (i - (n - 1) / 2) * u + (i < h ? -gp / 2 : gp / 2); A.forEach((v, i) => { const kp = st.keep?.includes(i), c = kp ? "g2" : !st.L ? "ink" : i < h ? "g0" : "g3"; g.box("a" + i, X(i), 20, u - 6, 34, { t: f(v), size: 17, bold: true, c, fill: kp || (st.L && !st.end) ? "tint" : "pane", on: kp, dim: st.end && !kp, r: 5 }); });
    if (st.L) { const row = (id, S, y, c, t) => { const v = Math.min(52, (W - 4) / S.length); g.text(id + "l", W / 2, y - 32, t, { size: 14, c }); S.forEach((s, i) => { const sel = id === "L" ? st.a === i : st.w === i, near = id === "R" && st.nb?.includes(i), x = W / 2 + (i - (S.length - 1) / 2) * v, t2 = f(s); g.box(id + i, x, y, v - 6, 34, { t: t2, size: t2.length > 2 && v < 46 ? 14 : 16, bold: true, c: sel ? (st.end ? "g2" : "g1") : c, fill: sel || near ? "tint" : "pane", on: sel, dim: st.a !== undefined && !sel && !near, r: 5 }); }); return v; }; row("L", L, 92, "g0", ["mọi tổng bên trái", "all left sums"]); const v = row("R", B, 194, "g3", ["mọi tổng bên phải, đã xếp", "all right sums, sorted"]); if (st.t !== undefined) { const x = Math.max(34, Math.min(W - 34, W / 2 + (st.lo - B.length / 2) * v)); g.box("t", x, 244, 64, 30, { t: f(st.t), size: 16, bold: true, c: "g1", fill: "pane", r: 15 }); g.line("tl", x, 228, x, 212, { c: "g1", w: 3, arrow: true }); g.text("tt", x < W / 2 ? x + 40 : x - 40, 244, ["cần tìm", "wanted"], { size: 14, a: x < W / 2 ? "start" : "end" }); } }
    g.text("floor", 0, 266, "");
  },
};
