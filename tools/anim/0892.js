const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 892, Surface Area of 3D Shapes. Add each tower on its own, then take away the faces glued between neighbours. Viewers play, pause, step or scrub, switch language, change speed and try random towers. It reads like a grid neighbour visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [3, 4]]] },
    three: { name: ["Bảng 3 × 3", "A 3 × 3 table"], input: [[[2, 1, 3], [0, 2, 1], [1, 1, 2]]] },
    apart: { name: ["Không chạm nhau", "Not touching"], input: [[[1, 0], [0, 1]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 2 + f(2); return [Array.from({ length: n }, () => Array.from({ length: n }, () => f(5) ? f(6) : 0))]; },
  code: [
    "area = 0",
    "for i in range(n):",
    "    for j in range(n):",
    "        v = grid[i][j]",
    "        if v: area += 4 * v + 2",
    "        if i + 1 < n: area -= 2 * min(v, grid[i + 1][j])",
    "        if j + 1 < n: area -= 2 * min(v, grid[i][j + 1])",
    "return area",
  ],

  record([a]) {
    const n = a.length, steps = [], glue = [], done = [];
    // Reference answer: look at each tower from its four sides.
    let plain = 0;
    a.forEach((r, i) => r.forEach((v, j) => { if (v) plain += 2; for (const [x, y] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) plain += Math.max(0, v - (a[x]?.[y] ?? 0)); }));
    let area = 0;
    const calc = () => [{ c: "g2", t: [`diện tích <strong>${area}</strong>`, `area <strong>${area}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, glue: glue.map((x) => [...x]), done: [...done], ...extra }), wide = n > 4;

    push(0, ["Sơn hết mặt ngoài cần bao nhiêu?", "How much surface is there to paint?"], ["Số trong ô là <b>số khối lập phương xếp chồng</b>. Các chồng cạnh nhau được dán lại. Tính tổng diện tích bề mặt, <b>kể cả mặt đáy</b>.", "Each number is <b>a stack of cubes</b>. Neighbouring stacks are glued. Find the total surface, <b>the bottom included</b>."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Mỗi mặt của một khối nhỏ có diện tích 1.", "Each face of a small cube counts as 1."]);
    push(1, ["Xét từng mặt của từng khối?", "Check every face of every cube?"], ["Phải hỏi 6 mặt của mỗi khối nhỏ xem có bị che không: <b>rất nhiều</b> khi các chồng cao.", "Six questions for every small cube: <b>a lot</b> when the towers are high."]);
    push(1, ["Tính riêng rồi trừ chỗ dán", "Count alone, then take away the glue"], ["Một chồng cao v đứng một mình có <b>4v + 2</b> mặt. Hai chồng cạnh nhau che của nhau <b>min</b> mặt mỗi bên, nên trừ <b>2 × min</b>.", "A tower of height v alone has <b>4v + 2</b> faces. Two neighbours hide <b>min</b> faces on each side, so subtract <b>2 × min</b>."]);

    push(2, ["Bắt đầu từ 0", "Start from 0"], ["Mỗi ô chỉ nhìn sang <b>bên dưới và bên phải</b>, để mỗi chỗ dán chỉ trừ một lần.", "Each cell looks only <b>down and right</b>, so each joint is taken once."], { calc: calc(), lines: [0] });
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = a[i][j], own = v ? 4 * v + 2 : 0, cut = [];
      if (i + 1 < n) cut.push([i, j, i + 1, j, Math.min(v, a[i + 1][j])]);
      if (j + 1 < n) cut.push([i, j, i, j + 1, Math.min(v, a[i][j + 1])]);
      area += own - 2 * cut.reduce((t, c) => t + c[4], 0);
      const real = cut.filter((c) => c[4]);
      glue.push(...real); done.push(i * n + j);
      if (wide && !(i === n - 1 && j === n - 1)) continue;
      const w = real.map((c) => `2 × ${c[4]}`).join(" − ");
      push(2, v ? [`Ô (${i}, ${j}): cao ${v}`, `Cell (${i}, ${j}): height ${v}`] : [`Ô (${i}, ${j}): trống`, `Cell (${i}, ${j}): empty`], v ? [`Riêng nó: 4 × ${v} + 2 = <b>${own}</b>. ${w ? `Chỗ dán: − ${w}.` : "Không dán với ô nào phía dưới hay bên phải."}`, `Alone: 4 × ${v} + 2 = <b>${own}</b>. ${w ? `Glued: − ${w}.` : "No joint below or to the right."}`] : ["Không có gì để cộng.", "Nothing to add."], { now: [i, j], calc: calc(), lines: [1, 2, 3, ...(v ? [4] : []), ...(i + 1 < n ? [5] : []), ...(j + 1 < n ? [6] : [])] });
    }
    if (area !== plain) throw new Error("recorded run differs from looking from four sides");

    push(3, ["Xong", "Done"], [`Trả về <b>${area}</b>.`, `Return <b>${area}</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô vài phép tính: thời gian <b>O(n²)</b>, bộ nhớ <b>O(1)</b>, dù các chồng cao bao nhiêu.", "A few operations per cell: <b>O(n²)</b> time, <b>O(1)</b> memory, however high the towers."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Cộng hết rồi trừ phần bị che</b>. Mỗi cặp hàng xóm chỉ xét một lần. Bài 463 (chu vi đảo) dùng cùng ý này.", "<b>Add everything, then subtract what is hidden</b>. Look at each pair once. 463 (Island Perimeter) uses the same idea."]);
    return { a, answer: area, steps };
  },

  draw(st, g, { a }) {
    const { W } = g, n = a.length, p = Math.min(104, (W - 12) / Math.max(n, 2), 360 / n), s = p * .62, X = (j) => W / 2 + (j - (n - 1) / 2) * p, Y = (i) => 10 + s / 2 + i * p, tone = (v) => v ? "g0" : "line";
    a.forEach((r, i) => r.forEach((v, j) => { const now = st.now && st.now[0] === i && st.now[1] === j; g.box(`c${i}_${j}`, X(j), Y(i), s, s, { t: String(v), size: s * .46, c: now ? "g1" : tone(v), fill: v ? "tint" : "pane", on: now, layer: 1, dim: st.now && !now && !st.done.includes(i * n + j) && .55 }); }));
    st.glue.forEach(([i, j, x, y, m]) => { const fresh = st.now && st.now[0] === i && st.now[1] === j, down = x > i, cx = (X(j) + X(y)) / 2, cy = (Y(i) + Y(x)) / 2, c = fresh ? "red" : "g3"; g.line(`g${i}_${j}_${x}`, down ? cx : X(j) + s / 2 + 2, down ? Y(i) + s / 2 + 2 : cy, down ? cx : X(y) - s / 2 - 2, down ? Y(x) - s / 2 - 2 : cy, { c, w: fresh ? 5 : 3, layer: 0 }); g.text(`m${i}_${j}_${x}`, down ? cx + 13 : cx, down ? cy : cy - 13, String(m), { size: Math.min(16, p * .2), bold: true, c, layer: 2 }); });
    g.text("floor", 0, Y(n - 1) + s / 2 + 12, "");
  },
};
