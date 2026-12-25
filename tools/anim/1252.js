const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1252, Cells with Odd Values in a Matrix. Only the parity of each row and column matters, and a cell is odd when exactly one of them is. Viewers play, pause, step or scrub, switch language, change speed and try random cases. It reads like a parity grid visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 4, [[0, 1], [1, 1], [2, 3]]] },
    two: { name: ["Triệt tiêu hết", "All cancel out"], input: [2, 2, [[1, 1], [0, 0]]] },
    small: { name: ["2 × 3", "2 × 3"], input: [2, 3, [[0, 1], [1, 1]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 2 + f(3), n = 2 + f(4); return [m, n, Array.from({ length: 2 + f(3) }, () => [f(m), f(n)])]; },
  code: [
    "row_odd, col_odd = [False] * m, [False] * n",
    "for r, c in indices:",
    "    row_odd[r] = not row_odd[r]",
    "    col_odd[c] = not col_odd[c]",
    "R, C = sum(row_odd), sum(col_odd)",
    "return R * (n - C) + C * (m - R)",
  ],

  record([m, n, idx]) {
    const steps = [], V = Array.from({ length: m }, () => Array(n).fill(0)), row = Array(m).fill(false), col = Array(n).fill(false);
    // Reference answer: really add on a full grid.
    const full = V.map((r) => [...r]);
    idx.forEach(([r, c]) => { for (let j = 0; j < n; j++) full[r][j]++; for (let i = 0; i < m; i++) full[i][c]++; });
    const plain = full.flat().filter((v) => v % 2).length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, V: V.map((r) => [...r]), row: [...row], col: [...col], flags: true, ...extra });

    push(0, ["Cộng 1 cho cả hàng và cả cột", "Add 1 to a whole row and column"], [`Lưới <b>${m} × ${n}</b> toàn số 0. Mỗi cặp (r, c) cộng 1 cho <b>hàng r</b>, rồi cho <b>cột c</b>. Cuối cùng có mấy ô lẻ?`, `A <b>${m} × ${n}</b> grid of zeros. Each pair (r, c) adds 1 to <b>row r</b>, then to <b>column c</b>. How many cells end up odd?`], { flags: false });
    push(0, [`Ở đây là ${plain} ô`, `Here the answer is ${plain}`], ["Các ô cam là số lẻ.", "The orange cells are odd."], { V: full, flags: false, odd: true });
    push(1, ["Cộng thật trên lưới?", "Do the adding on the grid?"], ["Mỗi cặp sửa <b>m + n ô</b>, và phải giữ cả lưới trong bộ nhớ.", "Each pair touches <b>m + n cells</b> and the whole grid must be stored."], { flags: false });
    push(1, ["Ô lẻ khi đúng một phía lẻ", "Odd when exactly one side is odd"], ["Giá trị ô = <b>số lần hàng + số lần cột</b>. Chỉ cần nhớ mỗi hàng, mỗi cột bị chọn số lần <b>chẵn hay lẻ</b>.", "A cell = <b>row hits + column hits</b>. Just remember whether each row and column was hit an <b>even or odd</b> number of times."]);

    push(2, ["Mọi hàng, mọi cột đều chẵn", "Every row and column is even"], ["Lưới vẽ ra chỉ để đối chiếu, thuật toán không cần nó.", "The grid is drawn for comparison only; the algorithm does not need it."], { lines: [0] });
    idx.forEach(([r, c]) => { row[r] = !row[r]; col[c] = !col[c]; for (let j = 0; j < n; j++) V[r][j]++; for (let i = 0; i < m; i++) V[i][c]++; push(2, [`Cặp (${r}, ${c})`, `Pair (${r}, ${c})`], [`Hàng ${r} thành <b>${row[r] ? "lẻ" : "chẵn"}</b>, cột ${c} thành <b>${col[c] ? "lẻ" : "chẵn"}</b>.`, `Row ${r} becomes <b>${row[r] ? "odd" : "even"}</b>, column ${c} becomes <b>${col[c] ? "odd" : "even"}</b>.`], { r, cc: c, lines: [1, 2, 3] }); });
    const R = row.filter(Boolean).length, C = col.filter(Boolean).length, answer = R * (n - C) + C * (m - R);
    push(2, [`${R} hàng lẻ, ${C} cột lẻ`, `${R} odd row${R === 1 ? "" : "s"}, ${C} odd column${C === 1 ? "" : "s"}`], ["Ô nằm ở chỗ hàng lẻ gặp cột lẻ thì <b>lẻ + lẻ = chẵn</b>.", "Where an odd row meets an odd column, <b>odd + odd = even</b>."], { lines: [4] });
    push(2, [`${R} × ${n - C} + ${C} × ${m - R} = ${answer}`, `${R} × ${n - C} + ${C} × ${m - R} = ${answer}`], ["Hàng lẻ gặp cột chẵn, cộng cột lẻ gặp hàng chẵn.", "Odd rows with even columns, plus odd columns with even rows."], { odd: true, lines: [5] });
    if (answer !== plain) throw new Error("recorded run differs from the full grid");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { odd: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["k cặp: thời gian <b>O(k + m + n)</b>, bộ nhớ <b>O(m + n)</b>, không cần lưới.", "For k pairs: <b>O(k + m + n)</b> time, <b>O(m + n)</b> memory, and no grid."], { odd: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Chỉ hỏi chẵn lẻ thì <b>chỉ giữ chẵn lẻ</b>. Thay đổi cả hàng, cả cột thì ghi vào hàng và cột, đừng sửa từng ô.", "If only parity is asked, <b>keep only parity</b>. When whole rows and columns change, note it per row and column, not per cell."], { odd: true });
    return { m, n, answer, steps };
  },

  draw(st, g, { m, n }) {
    const { W } = g, p = Math.min(56, (W - 70) / (n + 1)), s = p - 6, x0 = W / 2 - (n - 1) / 2 * p + 22, y0 = 40 + s / 2 + 18, C = (o) => o ? "g1" : "soft", t = (o) => o ? ["lẻ", "odd"] : ["chẵn", "even"];
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const v = st.V[i][j], hit = st.r === i || st.cc === j, odd = v % 2 === 1; g.box(`c${i}_${j}`, x0 + j * p, y0 + i * p, s, s, { t: String(v), size: Math.min(23, s * .5), c: st.odd ? odd ? "g1" : "g0" : hit ? "g2" : "g0", fill: st.odd ? odd ? "tint" : "pane" : hit ? "tint" : "pane", on: st.odd && odd, dim: st.odd && !odd && .5 }); }
    if (st.flags) { for (let i = 0; i < m; i++) g.box("r" + i, x0 - s / 2 - 34, y0 + i * p, 50, 26, { t: t(st.row[i]), size: 15, r: 13, c: C(st.row[i]), fill: st.row[i] ? "tint" : "pane", on: st.r === i }); for (let j = 0; j < n; j++) g.box("k" + j, x0 + j * p, 24, Math.min(50, p - 4), 26, { t: t(st.col[j]), size: Math.min(15, p * .32), r: 13, c: C(st.col[j]), fill: st.col[j] ? "tint" : "pane", on: st.cc === j }); }
    g.text("floor", 0, y0 + (m - 1) * p + s / 2 + 12, "");
  },
};
