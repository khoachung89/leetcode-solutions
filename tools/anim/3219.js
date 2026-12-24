const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3219, Minimum Cost for Cutting Cake II. A line is paid once for every piece it crosses, and that number only grows, so the most expensive lines go first. Swapping two neighbouring cuts proves it. Viewers play, pause, step or scrub, switch language, change speed and try random cakes. It reads like a cake cutting and greedy sorting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 4, [3, 8, 2], [6, 1, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2, [1, 3], [5]] },
    row: { name: ["Bánh một hàng", "A single row"], input: [1, 5, [], [4, 2, 7, 3]] },
  },
  random() { const m = 2 + Math.floor(Math.random() * 4), n = 2 + Math.floor(Math.random() * 4), r = (k) => Array.from({ length: k - 1 }, () => 1 + Math.floor(Math.random() * 9)); return [m, n, r(m), r(n)]; },
  code: [
    ["sắp xếp mọi đường cắt theo giá giảm dần", "sort all lines by price, descending"],
    "rows = cols = 1;  cost = 0",
    ["for từng đường cắt:", "for each line:"],
    ["    đường ngang: cost += giá * cols;  rows += 1", "    horizontal: cost += price * cols;  rows += 1"],
    ["    đường dọc:   cost += giá * rows;  cols += 1", "    vertical:   cost += price * rows;  cols += 1"],
    "return cost",
  ],

  record([m, n, H, V]) {
    const steps = [], num = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (z) => String(z).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (z) => (z === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); };
    const L = [...H.map((p, i) => ({ d: 0, p, i })), ...V.map((p, i) => ({ d: 1, p, i }))].sort((a, b) => b.p - a.p || a.d - b.d || a.i - b.i), pic = m <= 5 && n <= 6; let rows = 1, cols = 1, answer = 0; const log = L.map((c) => { const k = c.d ? rows : cols; answer += c.p * k; if (c.d) cols++; else rows++; return { ...c, k, t: answer }; });
    if (m <= 5 && n <= 5) { const M = new Map(), f = (a, b, c, d) => { if (b - a === 1 && d - c === 1) return 0; const key = a * 1000 + b * 100 + c * 10 + d; if (M.has(key)) return M.get(key); let z = Infinity; for (let i = a + 1; i < b; i++) z = Math.min(z, H[i - 1] + f(a, i, c, d) + f(i, b, c, d)); for (let j = c + 1; j < d; j++) z = Math.min(z, V[j - 1] + f(a, b, c, j) + f(a, b, j, d)); M.set(key, z); return z; }; if (f(0, m, 0, n) !== answer) throw new Error("the greedy differs from trying all cuts"); }
    const sh = H.reduce((a, b) => a + b, 0), sv = V.reduce((a, b) => a + b, 0), lazy = sh + m * sv, bad = lazy !== answer, wd = (c) => (c.d ? ["đường dọc", "vertical line"] : ["đường ngang", "horizontal line"]);

    push(0, ["Cắt bánh thành ô nhỏ", "Cut the cake into squares"], [`Bánh ${num(m)} × ${num(n)} cần cắt thành từng ô. Mỗi đường cắt có giá, và phải <b>trả giá đó cho mỗi miếng mà nó đi qua</b>.`, `A ${numE(m)} × ${numE(n)} cake must be cut into single squares. Each line has a price, <b>paid once for every piece it crosses</b>.`], {});
    push(0, ["Tốn ít nhất bao nhiêu?", "What is the least cost?"], [`Ở đây là <b>${num(answer)}</b>.`, `Here it is <b>${numE(answer)}</b>.`], {});
    push(1, ["Cắt ngang hết rồi cắt dọc?", "All horizontal, then vertical?"], bad ? [`Làm vậy mỗi đường dọc phải đi qua ${num(m)} miếng: tổng <b>${num(lazy)}</b>, đắt hơn <b>${num(answer)}</b>.`, `Then each vertical line crosses ${numE(m)} pieces: <b>${numE(lazy)}</b> in total, more than <b>${numE(answer)}</b>.`] : ["Ở đây tình cờ rẻ nhất. Nói chung, cắt sau thì <b>phải đi qua nhiều miếng hơn</b>.", "It happens to be the cheapest here. In general, later lines <b>cross more pieces</b>."], {});
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["Chỉ 20 đường cắt đã có <b>2,4 tỉ tỉ</b> thứ tự, mà đề cho tới 200.000 đường.", "Just 20 lines have <b>2.4 billion billion</b> orders, and there can be 200,000 lines."], {});
    push(2, ["Cắt càng sau càng đắt", "Later cuts cost more"], ["Đường ngang phải trả theo <b>số cột miếng đang có</b>, đường dọc theo <b>số hàng miếng đang có</b>. Hai số này chỉ tăng, nên cắt sớm thì rẻ.", "A horizontal line pays for <b>the current number of columns of pieces</b>, a vertical one for <b>the rows</b>. Both only grow, so cutting early is cheap."], { lines: [1, 3, 4] });
    push(2, ["Đường đắt đi trước", "Expensive lines first"], ["Nếu đường rẻ giá a đứng ngay trước đường đắt giá b khác hướng, <b>đổi chỗ</b> thì b bớt được một lần, a thêm một lần: lợi b − a. Vậy cứ <b>từ đắt tới rẻ</b>.", "If a cheap line of price a comes right before a dearer crossing line b, <b>swap them</b>: b is paid once less, a once more, saving b − a. So go <b>from dear to cheap</b>."], { ls: 1, lines: [0] });
    if (pic) log.forEach((c, q) => push(2, [`${c.d ? "Dọc" : "Ngang"}, giá ${c.p}`, `${c.d ? "Vertical" : "Horizontal"}, price ${c.p}`], [`Đi qua <b>${c.k} miếng</b>: ${c.p} × ${c.k} = ${c.p * c.k}. Tổng <b>${c.t}</b>.`, `It crosses <b>${c.k} piece${es(c.k)}</b>: ${c.p} × ${c.k} = ${c.p * c.k}. Total <b>${c.t}</b>.`], { ls: 1, q: q + 1, now: q, tot: c.t, lines: [2, c.d ? 4 : 3] })); else push(2, ["Cắt lần lượt", "Cut in that order"], [`<b>${num(L.length)}</b> đường cắt, tổng <b>${num(answer)}</b>.`, `<b>${numE(L.length)}</b> lines, <b>${numE(answer)}</b> in total.`], { lines: [2, 3, 4] });
    if (!L.length) push(2, ["Không cần cắt", "Nothing to cut"], ["Bánh chỉ có một ô.", "The cake is a single square."], { lines: [5] });
    const end = { ls: 1, q: L.length, tot: answer, final: true }; push(3, ["Đáp án", "Answer"], [`Tổng cộng <b>${num(answer)}</b>.`, `<b>${numE(answer)}</b> in total.`], end);
    push(3, ["Chi phí", "Cost"], ["Sắp xếp 200.000 đường cắt: khoảng <b>3,5 triệu</b> lần so sánh, rồi cộng một lượt.", "Sorting 200,000 lines takes about <b>3.5 million</b> comparisons, then one pass to add up."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>hệ số nhân chỉ tăng dần</b>, làm việc đắt trước. Muốn chắc thì thử <b>đổi chỗ hai việc liền nhau</b> xem lợi hay thiệt.", "When <b>the multiplier only grows</b>, do the expensive things first. To be sure, <b>swap two neighbouring steps</b> and see who gains."], end);
    return { m, n, H, V, log, pic, answer, steps };
  },

  draw(st, g, { m, n, H, V, log, pic }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`Bánh ${m} × ${n}`, `A ${m} × ${n} cake`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const small = { size: side ? 14 : 12.5, c: "soft" }, c = 36, gp = 11, done = log.slice(0, st.q || 0), cr = H.map((_, i) => done.some((d) => !d.d && d.i === i)), cc = V.map((_, i) => done.some((d) => d.d && d.i === i)), off = (A, i) => A.slice(0, i).filter(Boolean).length, tw = n * c + (n - 1) * gp, th = m * c + (m - 1) * gp, x0 = W / 2 - tw / 2 + 14, y0 = 40, sx = (tw - n * c - off(cc, n) * gp) / 2, sy = (th - m * c - off(cr, m) * gp) / 2, X = (j) => x0 + sx + (j + .5) * c + off(cc, j) * gp, Y = (i) => y0 + sy + (i + .5) * c + off(cr, i) * gp, now = st.now !== undefined ? log[st.now] : null;
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) g.box(`c${i}_${j}`, X(j), Y(i), c - 1, c - 1, { t: "", r: 3, c: "g4", fill: "tint", layer: 0 });
    const xl = X(0) - c / 2 - 4, xr = X(n - 1) + c / 2 + 4, yt = Y(0) - c / 2 - 4, yb = Y(m - 1) + c / 2 + 4; H.forEach((p, i) => { const y = (Y(i) + Y(i + 1)) / 2, on = now && !now.d && now.i === i; g.line("h" + i, xl, y, xr, y, { c: cr[i] || !st.ls ? "g0" : "line", w: on ? 4 : cr[i] ? 2 : 1.5, dash: !cr[i], layer: 1 }); g.box("hp" + i, xl - 17, y, 25, 21, { t: p, size: 14.5, bold: true, r: 6, c: "g0", fill: on ? "solid" : cr[i] ? "tint" : "pane" }); }); V.forEach((p, j) => { const x = (X(j) + X(j + 1)) / 2, on = now && now.d && now.i === j; g.line("v" + j, x, yt, x, yb, { c: cc[j] || !st.ls ? "g1" : "line", w: on ? 4 : cc[j] ? 2 : 1.5, dash: !cc[j], layer: 1 }); g.box("vp" + j, x, yt - 14, 25, 21, { t: p, size: 14.5, bold: true, r: 6, c: "g1", fill: on ? "solid" : cc[j] ? "tint" : "pane" }); });
    const N = log.length, yl = y0 + th + 40, F = yl + 104, w = Math.min(54, (W - 8) / Math.max(1, N)); if (st.ls && N) { g.text("lt", W / 2, yl - 18, ["các đường cắt, từ đắt tới rẻ", "the lines, from dear to cheap"], small); log.forEach((d, q) => { const x = W / 2 + (q - (N - 1) / 2) * w, ok = q < (st.q || 0); g.box("l" + q, x, yl + 6, w - 5, 26, { t: d.p, size: 15.5, bold: true, r: 7, c: d.d ? "g1" : "g0", fill: st.now === q ? "solid" : "tint", dim: false }); g.text("lk" + q, x, yl + 32, ok ? `×${d.k}` : "", { size: 14, bold: true, c: d.d ? "g1" : "g0" }); }); }
    if (st.tot !== undefined) g.box("tot", W / 2, yl + 66, 140, 30, { t: [`tổng ${st.tot}`, `total ${st.tot}`], size: 16, bold: true, r: 8, c: "g2", fill: st.final ? "solid" : "tint" });
    g.text("lg1", W / 2 - 10, yl + 95, ["ngang", "horizontal"], { size: 13, bold: true, a: "end", c: "g0" }); g.text("lg2", W / 2 + 10, yl + 95, ["dọc", "vertical"], { size: 13, bold: true, a: "start", c: "g1" });
    g.text("floor", 0, F, "");
  },
};
