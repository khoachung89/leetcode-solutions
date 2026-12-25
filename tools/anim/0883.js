const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 883, Projection Area of 3D Shapes. Three shadows: count the filled cells, add the tallest of each row, and the tallest of each column. Viewers play, pause, step or scrub, switch language, change speed and try random towers. It reads like a matrix projection visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 0], [3, 4, 1], [2, 0, 5]]] },
    two: { name: ["Bảng 2 × 2", "A 2 × 2 table"], input: [[[1, 2], [3, 4]]] },
    zero: { name: ["Có ô trống", "With empty cells"], input: [[[1, 0], [0, 2]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 2 + f(3); return [Array.from({ length: n }, () => Array.from({ length: n }, () => f(5) ? f(7) : 0))]; },
  code: [
    "n = len(grid)",
    "top = sum(1 for row in grid for v in row if v > 0)",
    "front = sum(max(row) for row in grid)",
    "side = sum(max(grid[i][j] for i in range(n)) for j in range(n))",
    "return top + front + side",
  ],

  record([a]) {
    const n = a.length, steps = [], R = a.map((r) => Math.max(...r)), C = a[0].map((_, j) => Math.max(...a.map((r) => r[j]))), sum = (l) => l.reduce((x, y) => x + y, 0), top = a.flat().filter((v) => v > 0).length;
    // Reference answer: look at one layer of cubes at a time.
    let plain = top;
    for (let h = 1; h <= Math.max(...a.flat()); h++) for (let k = 0; k < n; k++) { if (a[k].some((v) => v >= h)) plain++; if (a.some((r) => r[k] >= h)) plain++; }
    let dt, dr = 0, dc = 0;
    const calc = () => [{ c: "g2", t: [`từ trên <strong>${dt ?? "–"}</strong>`, `from above <strong>${dt ?? "–"}</strong>`] }, { c: "g0", t: [`theo hàng <strong>${dr ? sum(R.slice(0, dr)) : "–"}</strong>`, `by row <strong>${dr ? sum(R.slice(0, dr)) : "–"}</strong>`] }, { c: "g1", t: [`theo cột <strong>${dc ? sum(C.slice(0, dc)) : "–"}</strong>`, `by column <strong>${dc ? sum(C.slice(0, dc)) : "–"}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, dr, dc, ...extra });

    push(0, ["Tổng diện tích ba cái bóng", "The total area of three shadows"], ["Mỗi ô là một <b>chồng khối lập phương</b>, số ghi trong ô là chiều cao. Chiếu đèn từ <b>trên</b>, từ <b>trước</b> và từ <b>bên cạnh</b>. Ba cái bóng rộng tổng cộng bao nhiêu?", "Each cell is a <b>tower of cubes</b>, and its number is the height. Shine a light from <b>above</b>, from <b>the front</b> and from <b>the side</b>. How large are the three shadows together?"]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`${top} + ${sum(R)} + ${sum(C)}.`, `${top} + ${sum(R)} + ${sum(C)}.`], { dr: n, dc: n, above: true });
    push(1, ["Dựng cả khối trong không gian?", "Build the whole solid?"], ["Với chiều cao tới 50, phải xét <b>rất nhiều khối nhỏ</b>. Không cần thiết.", "With heights up to 50 that is <b>a lot of cubes</b>. There is no need."]);
    push(1, ["Cột cao nhất che hết cột thấp", "The tallest hides the others"], ["Nhìn dọc một hàng, bóng chỉ cao bằng <b>chồng cao nhất hàng đó</b>. Nhìn từ trên thì ô nào <b>khác 0</b> cũng cho bóng bằng 1.", "Looking along a row, the shadow is as high as <b>its tallest tower</b>. From above, every <b>non-zero</b> cell gives 1."]);

    dt = top;
    push(2, [`Từ trên: ${top}`, `From above: ${top}`], [`Có ${top} ô khác 0.`, `${top} cell${top === 1 ? " is" : "s are"} not 0.`], { above: true, calc: calc(), lines: [0, 1] });
    if (n > 6) { dr = n; push(2, [`Theo hàng: ${sum(R)}`, `By row: ${sum(R)}`], ["Cộng số lớn nhất của mỗi hàng.", "Add the largest of each row."], { calc: calc(), lines: [2] }); dc = n; push(2, [`Theo cột: ${sum(C)}`, `By column: ${sum(C)}`], ["Cộng số lớn nhất của mỗi cột.", "Add the largest of each column."], { calc: calc(), lines: [3] }); }
    else {
      for (let i = 0; i < n; i++) { dr = i + 1; push(2, [`Hàng ${i}: cao nhất ${R[i]}`, `Row ${i}: tallest ${R[i]}`], [`max(${a[i].join(", ")}) = <b>${R[i]}</b>.`, `max(${a[i].join(", ")}) = <b>${R[i]}</b>.`], { row: i, calc: calc(), lines: [2] }); }
      for (let j = 0; j < n; j++) { dc = j + 1; push(2, [`Cột ${j}: cao nhất ${C[j]}`, `Column ${j}: tallest ${C[j]}`], [`max(${a.map((r) => r[j]).join(", ")}) = <b>${C[j]}</b>.`, `max(${a.map((r) => r[j]).join(", ")}) = <b>${C[j]}</b>.`], { col: j, calc: calc(), lines: [3] }); }
    }
    const answer = top + sum(R) + sum(C);
    if (answer !== plain) throw new Error("recorded run differs from layers");

    push(3, ["Xong", "Done"], [`${top} + ${sum(R)} + ${sum(C)}. Trả về <b>${answer}</b>.`, `${top} + ${sum(R)} + ${sum(C)}. Return <b>${answer}</b>.`], { above: true, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Đọc bảng vài lượt: thời gian <b>O(n²)</b>, bộ nhớ <b>O(1)</b>.", "A few passes over the table: <b>O(n²)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bóng của một nhóm = <b>số lớn nhất của nhóm</b>, không phải tổng. Bài 892 tính diện tích bề mặt thì khác: phải xét <b>từng cặp cạnh nhau</b>.", "A group's shadow is <b>its maximum</b>, not its sum. 892, the surface area, differs: it needs <b>every pair of neighbours</b>."]);
    return { a, R, C, answer, steps };
  },

  draw(st, g, { a, R, C }) {
    const { W } = g, n = a.length, bar = Math.min(120, W * .3), p = Math.min(64, (W - bar - 40) / Math.max(n, 2), 260 / n), s = p - Math.min(7, p * .14), full = n * p + 14 + bar + 26, x0 = W / 2 - full / 2, X = (j) => x0 + (j + .5) * p, Y = (i) => 8 + (i + .5) * p, max = Math.max(...R, 1), u = bar / max, right = x0 + n * p + 14, low = 8 + n * p + 14, ub = Math.min(u, 100 / max);
    a.forEach((row, i) => row.forEach((v, j) => { const r = st.row === i, c = st.col === j, best = r && v === R[i] || c && v === C[j], lit = st.above && v > 0; g.box(`c${i}_${j}`, X(j), Y(i), s, s, { t: String(v), size: s * .46, c: lit ? "g2" : r ? "g0" : c ? "g1" : v ? "ink" : "soft", fill: lit || r || c ? "tint" : "pane", on: best, dim: (st.row !== undefined && !r || st.col !== undefined && !c) && .4 }); }));
    for (let i = 0; i < st.dr; i++) { const len = Math.max(3, R[i] * u); g.box("r" + i, right + len / 2, Y(i), len, s * .6, { t: "", c: "g0", fill: "tint", on: st.row === i, r: 5, from: [right, Y(i)] }); g.text("rt" + i, right + len + 14, Y(i), String(R[i]), { size: 17, bold: true, c: "g0" }); }
    for (let j = 0; j < st.dc; j++) { const len = Math.max(3, C[j] * ub); g.box("d" + j, X(j), low + len / 2, s * .6, len, { t: "", c: "g1", fill: "tint", on: st.col === j, r: 5, from: [X(j), low] }); g.text("dt" + j, X(j), low + len + 14, String(C[j]), { size: 17, bold: true, c: "g1" }); }
    g.text("floor", 0, low + max * ub + 28, "");
  },
};
