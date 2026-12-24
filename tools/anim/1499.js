const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1499, Max Value of Equation. The value of a pair splits into a part for the left point and a part for the right point, and a queue keeps the useful left points. Viewers play, pause, step or scrub, switch language, change speed and try random points. It reads like a monotonic queue visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, -2], [3, 3], [6, -3], [7, 5], [9, 6], [10, 1]], 3] },
    lc: { name: ["Bốn điểm", "Four points"], input: [[[1, 3], [2, 0], [5, 10], [6, -10]], 1] },
    neg: { name: ["Toàn số âm", "All below zero"], input: [[[0, -5], [1, -5], [2, -5]], 1] },
  },
  random() { const p = []; let x = Math.floor(Math.random() * 3), gap = 9; for (let i = 0; i < 6; i++) { p.push([x, Math.floor(Math.random() * 14) - 4]); const d = 1 + Math.floor(Math.random() * 3); if (i < 5) gap = Math.min(gap, d); x += d; } return [p, Math.max(gap, 2 + Math.floor(Math.random() * 4))]; },
  code: [
    ["queue = []        # điểm trái còn dùng được", "queue = []        # left points still useful"],
    ["for (x, y) in points:   # làm điểm phải", "for (x, y) in points:   # as the right point"],
    ["    bỏ đầu hàng khi x - x_đầu > k", "    drop the front while x - front.x > k"],
    ["    if queue: best = max(best, đầu.(y-x) + (x+y))", "    if queue: best = max(best, front.(y-x) + (x+y))"],
    ["    bỏ cuối hàng khi cuối.(y-x) <= y - x", "    drop the back while back.(y-x) <= y - x"],
    ["    thêm (x, y) vào cuối", "    append (x, y)"],
    "return best",
  ],

  record([P, k]) {
    const n = P.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), small = n <= 7 && P.every((p) => p.every((v) => Math.abs(v) < 1000)), s = (v) => String(v).replace("-", "−"), pa = (v) => (v < 0 ? `(${s(v)})` : s(v)), A = P.map(([x, y]) => y - x), B = P.map(([x, y]) => x + y);
    let q = [], best = -Infinity, pair = null; const rows = []; P.forEach(([x], j) => { const exp = [], pop = []; while (q.length && x - P[q[0]][0] > k) exp.push(q.shift()); const f = q.length ? q[0] : -1, v = f < 0 ? null : A[f] + B[j], up = v !== null && v > best; if (up) { best = v; pair = [f, j]; } const old = q.slice(); while (q.length && A[q.at(-1)] <= A[j]) pop.push(q.pop()); q.push(j); rows.push({ j, exp, f, v, up, pop, old, q: q.slice(), best, pair }); });
    if (n <= 300) { let z = -Infinity; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (P[j][0] - P[i][0] <= k) z = Math.max(z, P[i][1] + P[j][1] + P[j][0] - P[i][0]); if (z !== best) throw new Error(`checking every pair gives ${z}, not ${best}`); }
    const nm = (i) => `x = ${s(P[i][0])}`, ls = (l) => l.map((i) => s(P[i][0])).join(", ");

    push(0, ["Hai điểm cho giá trị lớn nhất", "The pair with the largest value"], [`Các điểm xếp theo x tăng dần. Chọn hai điểm có x cách nhau <b>không quá ${k}</b>, sao cho <b>y₁ + y₂ + khoảng cách x</b> lớn nhất.`, `Points come sorted by x. Choose two whose x values are <b>at most ${k} apart</b>, making <b>y₁ + y₂ + their x gap</b> as large as possible.`], { base: true });
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["100 000 điểm là gần <b>năm tỉ cặp</b>. Lấy hai y lớn nhất cũng sai, vì có thể <b>cách nhau quá xa</b>.", "With 100,000 points there are almost <b>five billion pairs</b>. Taking the two largest y fails too: they may be <b>too far apart</b>."], { base: true });
    push(2, ["Tách phần trái và phần phải", "Split left from right"], ["Giá trị bằng <b>(y − x) của điểm trái</b> cộng <b>(x + y) của điểm phải</b>. Vậy với mỗi điểm phải, chỉ cần điểm trái có y − x lớn nhất.", "The value is <b>(y − x) of the left point</b> plus <b>(x + y) of the right one</b>. So each right point only needs the left point with the largest y − x."], { lines: [0, 1] });
    if (small) rows.forEach((r) => { const { j, exp, f, v, up, pop } = r, a = exp.length ? [`Bỏ x = ${ls(exp)} vì <b>quá xa</b>. `, `Drop x = ${ls(exp)}: <b>too far</b>. `] : ["", ""], b = f < 0 ? (j ? ["Không còn điểm trái nào. ", "No left point remains. "] : ["Chưa có điểm trái. ", "No left point yet. "]) : up ? [`Đầu hàng cho ${s(v)}, <b>tốt nhất tới giờ</b>. `, `The front gives ${s(v)}, <b>the best so far</b>. `] : [`Đầu hàng cho ${s(v)}, không hơn ${s(r.best)}. `, `The front gives ${s(v)}, no better than ${s(r.best)}. `], c = pop.length ? [`Điểm này <b>đẩy x = ${ls(pop)} ra</b>: vừa gần hơn vừa không kém.`, `This point <b>pushes out x = ${ls(pop)}</b>: it is nearer and no worse.`] : ["Điểm này vào cuối hàng.", "This point joins the back."]; push(2, [`Điểm phải ${nm(j)}`, `Right point ${nm(j)}`], [a[0] + b[0] + c[0], a[1] + b[1] + c[1]], { r, calc: f < 0 ? [] : [{ t: `${s(A[f])} + ${pa(B[j])} = ${s(v)}`, c: up ? "g2" : "g1" }], lines: [1, ...(exp.length ? [2] : []), ...(f >= 0 ? [3] : []), ...(pop.length ? [4] : []), 5] }); });
    else push(2, ["Đi từ trái sang phải", "Sweep left to right"], ["Giữ hàng chờ có y − x giảm dần: đầu hàng luôn là điểm trái tốt nhất còn đủ gần.", "Keep a queue with falling y − x: its front is always the best left point still near enough."], { lines: [1, 2, 3, 4, 5] });
    push(3, [`Kết quả: ${s(best)}`, `Result: ${s(best)}`], [`Hai điểm x = ${s(P[pair[0]][0])} và x = ${s(P[pair[1]][0])} cho giá trị lớn nhất: <b>${s(best)}</b>.`, `The points x = ${s(P[pair[0]][0])} and x = ${s(P[pair[1]][0])} give the largest value: <b>${s(best)}</b>.`], { fin: pair, calc: [{ t: `${s(A[pair[0]])} + ${pa(B[pair[1]])} = ${s(best)}`, c: "g2" }], lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi điểm vào và ra hàng chờ nhiều nhất một lần: chỉ <b>O(n)</b> bước.", "Each point enters and leaves the queue at most once: just <b>O(n)</b> steps."], { fin: pair });
    push(3, ["Điều nên nhớ", "What to remember"], ["Công thức có hai chỉ số? <b>Gom mỗi chỉ số về một bên</b>. Rồi giữ số lớn nhất trong khung trượt bằng <b>hàng chờ giảm dần</b>.", "A formula with two indices? <b>Gather each on its own side</b>, then keep the window's maximum in <b>a falling queue</b>."], { fin: pair });
    return { answer: best, steps, P, A, B, n, small, s };
  },

  draw(st, g, { P, A, B, n, small, s }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} điểm`, `${n} points`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 90 : 52, u = Math.min(side ? 74 : 50, (W - lab - 6) / n), L = (W - lab - u * n) / 2 + lab, X = (i) => L + (i + 0.5) * u, r = st.r, f = st.fin, rowY = [18, 54, 100, 136], names = ["x", "y", "y − x", "x + y"], show = st.base ? 2 : 4;
    [P.map((p) => p[0]), P.map((p) => p[1]), A, B].slice(0, show).forEach((v, q) => { g.text("l" + q, L - 10, rowY[q], names[q], { size: 15, a: "end", bold: true }); v.forEach((z, i) => { const cur = r && r.j === i, left = q === 2 && ((r && r.f === i) || (f && f[0] === i)), right = q === 3 && ((cur && r.f >= 0) || (f && f[1] === i)), inq = q === 2 && r && r.old.includes(i), gone = r && i < r.j && !r.old.includes(i); const c = left ? "g1" : right ? "g2" : inq ? "g0" : cur && q < 2 ? "g2" : f && f.includes(i) && q < 2 ? (f[0] === i ? "g1" : "g2") : "soft"; g.box(`c${q}-${i}`, X(i), rowY[q], u - 5, 30, { t: s(z), size: 16, bold: left || right || cur, c, fill: c === "soft" ? "pane" : "tint", on: left || right, dim: !!gone, r: 5 }); }); });
    if (r) { g.text("ql", W / 2, 176, ["hàng chờ sau bước này", "queue after this step"], { size: 14 }); const w = side ? 92 : 78, m = r.q.length; r.q.forEach((i, z) => { g.box("q" + i, W / 2 + (z - (m - 1) / 2) * w, 210, w - 8, 34, { t: s(A[i]), size: 17, bold: true, c: z ? "g0" : "g1", fill: "tint", on: i === r.j, r: 6, from: [X(i), rowY[2]] }); g.text("qx" + i, W / 2 + (z - (m - 1) / 2) * w, 238, `x = ${s(P[i][0])}`, { size: 14 }); }); }
    g.text("floor", 0, 254, "");
  },
};
