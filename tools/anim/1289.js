const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1289, Minimum Falling Path Sum II. Going down the grid, each cell adds the smallest total of the row above, or the second smallest when the smallest sits in the same column. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a dynamic programming grid visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[8, 3, 5, 4], [3, 5, 8, 7], [6, 3, 8, 2], [8, 6, 5, 1]]] },
    neg: { name: ["Có số âm", "Negative numbers"], input: [[[-9, 9, 0], [-9, 5, -1], [1, -9, 7]]] },
    small: { name: ["Bảng 3×3", "3×3 grid"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 3 + R(2); return [Array.from({ length: n }, () => Array.from({ length: n }, () => 1 + R(9)))]; },
  code: [
    ["best1, col1, best2 = 0, -1, 0      # nhỏ nhất, cột của nó, nhỏ nhì", "best1, col1, best2 = 0, -1, 0      # smallest, its column, second"],
    "for row in grid:",
    "    for c in range(n):",
    "        cur = row[c] + (best2 if c == col1 else best1)",
    ["        cập nhật nhỏ nhất, nhỏ nhì của hàng này", "        update this row's smallest and second"],
    "return best1",
  ],

  record([grid]) {
    const n = grid.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace("-", "−"), plus = (a, b) => `${f(a)} ${b < 0 ? "−" : "+"} ${Math.abs(b)}`;
    // tot[r][c]: smallest path ending there; m1, m2: columns of the smallest and second smallest total in row r
    const tot = [], m1 = [], m2 = [], from = []; grid.forEach((row, r) => { tot.push(row.map((v, c) => (r ? v + tot[r - 1][c === m1[r - 1] ? m2[r - 1] : m1[r - 1]] : v))); from.push(row.map((_, c) => (r ? (c === m1[r - 1] ? m2[r - 1] : m1[r - 1]) : -1))); let a = -1, b = -1; tot[r].forEach((v, c) => { if (a < 0 || v < tot[r][a]) { b = a; a = c; } else if (b < 0 || v < tot[r][b]) b = c; }); m1.push(a); m2.push(b); });
    const answer = tot[n - 1][m1[n - 1]], path = [m1[n - 1]]; for (let r = n - 1; r > 0; r--) path.unshift(from[r][path[0]]);
    if (n <= 6) { let b = Infinity; const go = (r, l, t) => { if (r === n) { b = Math.min(b, t); return; } for (let c = 0; c < n; c++) if (c !== l) go(r + 1, c, t + grid[r][c]); }; go(0, -1, 0); if (b !== answer) throw new Error(`every path gives ${b}, not ${answer}`); }
    const gre = []; grid.forEach((row) => { let b = -1; row.forEach((v, c) => { if (c !== gre.at(-1) && (b < 0 || v < row[b])) b = c; }); gre.push(b); }); const gs = gre.reduce((t, c, r) => t + grid[r][c], 0), sum = (p) => p.map((c, r) => grid[r][c]).reduce((t, v, i) => (i ? `${t} ${v < 0 ? "−" : "+"} ${Math.abs(v)}` : f(v)), "");

    push(0, ["Mỗi hàng chọn một ô", "Pick one cell in every row"], ["Hai hàng liền nhau <b>không được chọn cùng cột</b>. Tổng các ô chọn phải <b>nhỏ nhất</b>.", "Two rows in a row <b>may not use the same column</b>. The total of the picked cells must be the <b>smallest</b>."], {});
    push(1, ["Mỗi hàng lấy số nhỏ nhất?", "Take the smallest each time?"], n === 1 ? ["Bảng chỉ có một ô nên không có gì để chọn.", "The grid has one cell, so there is nothing to choose."] : gs > answer ? [`Từng hàng chọn số nhỏ nhất được phép thì tổng là <b>${f(gs)}</b>, nhưng có đường chỉ <b>${f(answer)}</b>. Chọn ở hàng này <b>khóa một cột</b> ở hàng sau.`, `Taking the smallest allowed number each time gives <b>${f(gs)}</b>, but <b>${f(answer)}</b> is possible. A choice here <b>blocks a column</b> below.`] : [`Ở đây cũng ra ${f(gs)}, nhưng <b>chỉ là may</b>. Chọn ở hàng này sẽ khóa một cột ở hàng sau.`, `Here it also gives ${f(gs)}, but only <b>by luck</b>. A choice in one row blocks a column in the next.`], { path: gre, bad: gs > answer });
    push(2, ["Tổng nhỏ nhất tới từng ô", "The smallest total at each cell"], [`Hàng đầu: tổng là chính số đó.${n > 1 ? " Chỉ cần nhớ <b>nhỏ nhất</b> (xanh lục) và <b>nhỏ nhì</b> (tím)." : ""}`, `In the first row the total is the number itself.${n > 1 ? " Only remember the <b>smallest</b> (green) and the <b>second</b> (purple)." : ""}`], { r: 0, full: true, lines: [0, 1] });
    for (let r = 1; r < Math.min(n, 5); r++) { const a = m1[r - 1], b = m2[r - 1], A = tot[r - 1][a], B = tot[r - 1][b], end = r === n - 1;
      push(2, [`Hàng ${r + 1}: cộng số nhỏ nhất`, `Row ${r + 1}: add the smallest`], [`Mọi cột khác cột ${a + 1} đều nên đi xuống từ <b>${f(A)}</b>, số nhỏ nhất của hàng trên.`, `Every column except ${a + 1} should come from <b>${f(A)}</b>, the smallest of the row above.`], { r, skip: a, src: a, dst: grid.map((_, c) => c).filter((c) => c !== a), lines: [2, 3] });
      push(2, [`Hàng ${r + 1}, cột ${a + 1}: dùng số nhì`, `Row ${r + 1}, column ${a + 1}: use the second`], [`Ngay dưới ${f(A)} nên <b>không được dùng nó</b>. Lấy số nhỏ nhì <b>${f(B)}</b>.${end ? "" : " Rồi tìm hai số nhỏ của hàng này."}`, `It is right below ${f(A)}, so <b>that one is not allowed</b>. Take the second, <b>${f(B)}</b>.${end ? "" : " Then find this row's two smallest."}`], { r, full: true, src: b, dst: [a], no: a, calc: [{ t: `${plus(B, grid[r][a])} = ${f(tot[r][a])}`, c: "g3" }], lines: [3, 4] }); }
    if (n > 5) push(2, ["Cứ thế tới hàng cuối", "Continue to the last row"], ["Mỗi hàng lặp lại đúng hai việc đó.", "Each row repeats those two steps."], { r: n - 1, full: true, lines: [1, 3] });
    const E = { r: n - 1, full: true, path, end: true };
    push(3, [`Kết quả: ${f(answer)}`, `Result: ${f(answer)}`], n > 6 ? ["Số nhỏ nhất ở hàng cuối là đáp án.", "The smallest total in the last row is the answer."] : [`Số nhỏ nhất ở hàng cuối. Đường đi: ${sum(path)} = <b>${f(answer)}</b>.`, `It is the smallest total in the last row. The path is ${sum(path)} = <b>${f(answer)}</b>.`], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], [`Nhờ hai số nhỏ, mỗi ô chỉ cần <b>một phép cộng</b>: n² bước. Nếu mỗi ô dò lại cả hàng trên thì mất n³.`, "With the two smallest totals, each cell needs <b>one addition</b>: n² steps. Scanning the row above for every cell would take n³."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Nhỏ nhất <b>trừ một chỗ</b>” chỉ có hai đáp án: số nhỏ nhất, hoặc <b>số nhỏ nhì</b> khi chỗ bị trừ chính là nó.", "“The smallest <b>except one spot</b>” has just two answers: the smallest, or the <b>second</b> when that spot is the one excluded."], E);
    return { answer, steps, grid, n, tot, m1, m2 };
  },

  draw(st, g, { grid, n, tot, m1, m2 }) {
    const { W } = g, side = W > 640, N = Math.min(n, 5), cw = Math.min(side ? 120 : 84, (W - 6) / N), ph = Math.min(76, 312 / N), h = 48, X = (c) => W / 2 + (c - (N - 1) / 2) * cw, Y = (r) => 30 + r * ph, f = (x) => String(x).replace("-", "−"), bw = cw - (side ? 34 : 18);
    g.text("floor", 0, Y(N - 1) + h / 2 + 4, "");
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const v = grid[r][c], done = st.r !== undefined && (r < st.r || (r === st.r && (st.full || c !== st.skip))), rank = done && (r < st.r || st.full) && n > 1 ? (m1[r] === c ? "g2" : m2[r] === c ? "g3" : "") : "", onp = st.path?.[r] === c, now = r === st.r && st.dst?.includes(c), col = onp ? (st.bad ? "red" : "g1") : now ? "g1" : rank || (done ? "g0" : "soft"), x = X(c);
      g.box(`c${r}_${c}`, x, Y(r), bw, h, { t: done ? "" : f(v), size: 19, bold: onp, c: col, fill: onp || now || rank || !st.r && done ? "tint" : "pane", on: onp || now || (!!rank && r >= st.r - 1), dim: st.r !== undefined && !done && r > st.r, r: 5, layer: 1 });
      if (done) { const add = r ? tot[r][c] - v : null; g.text(`t${r}_${c}`, x, Y(r) + (r ? 9 : 0), f(tot[r][c]), { size: 19, bold: true, c: "ink", layer: 2 }); if (r) g.text(`u${r}_${c}`, x, Y(r) - 12, `${f(add)}${v < 0 ? "−" : "+"}${Math.abs(v)}`, { size: 14, layer: 2 }); } }
    if (st.src !== undefined && !st.path) { const y1 = Y(st.r - 1) + h / 2, y2 = Y(st.r) - h / 2; st.dst.forEach((c) => g.line("d" + c, X(st.src), y1, X(c), y2, { c: st.no !== undefined ? "g3" : "g2", w: 3, arrow: true, layer: 0 })); if (st.no !== undefined) g.line("no", X(st.no), y1, X(st.no), y2, { c: "red", w: 2, dash: true, layer: 0 }); }
    if (st.path) st.path.slice(0, N).forEach((c, r) => { if (r) g.line("p" + r, X(st.path[r - 1]), Y(r - 1) + h / 2, X(c), Y(r) - h / 2, { c: st.bad ? "red" : "g1", w: 4, layer: 0 }); });
  },
};
