const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 221, Maximal Square. Ask for the largest square that ends in this cell. It can only be one longer than the weakest of the three squares ending above, to the left and diagonally, because it is made of exactly those three. Viewers play, pause, step or scrub, switch language, change speed and try random grids up to 4 by 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["0", "1", "1", "1", "0"], ["1", "1", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "1", "0", "1", "1"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]] },
    ex1: { name: ["Một hàng duy nhất", "A single row"], input: [[["1", "1", "1", "1"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 5); return [arr(m, () => arr(n, () => (r(0, 9) < 7 ? "1" : "0")))];
  },
  code: [
    ["cạnh[i][j] = cạnh hình vuông lớn nhất có góc dưới PHẢI ở (i, j)", "side[i][j] = side of the largest square whose lower RIGHT corner is (i, j)"],
    ["với mỗi ô (i, j):", "for each cell (i, j):"],
    ["    ô là 0:     cạnh = 0", "    the cell is 0:     side = 0"],
    ["    ô là 1:     cạnh = nhỏ nhất(trên,     trái,     chéo) + 1", "    the cell is 1:     side = min(above,     left,     diagonal) + 1"],
    ["trả về (cạnh lớn nhất)²", "return (largest side)²"],
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, d = M.map((R) => R.map(() => 0)), S = [], at = (i, j) => (i < 0 || j < 0 ? 0 : d[i][j]); let b = 0, bp = null; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { if (M[i][j] === "1") d[i][j] = Math.min(at(i - 1, j), at(i, j - 1), at(i - 1, j - 1)) + 1; if (d[i][j] > b) { b = d[i][j]; bp = [i, j]; } if (i && j && M[i][j] === "1") S.push({ i, j, u: d[i - 1][j], l: d[i][j - 1], x: d[i - 1][j - 1], v: d[i][j], b }); } const answer = b * b, sm = m <= 4 && n <= 6, on = M.flat().filter((v) => v === "1").length, sq = bp ? [bp[0], bp[1], b] : null;
    push(0, ["Hình vuông toàn số 1 lớn nhất", "The largest square of ones"], ["Tìm <b>diện tích</b> của hình vuông lớn nhất mà mọi ô bên trong đều là 1.", "Find the <b>area</b> of the largest square in which every cell is 1."], { k: -1 });
    push(0, b ? [`Cạnh ${num(b)}, diện tích ${num(answer)}`, `Side ${numE(b)}, area ${numE(answer)}`] : ["Không có số 1 nào: 0", "There are no ones: 0"], [b ? `Không có hình vuông cạnh ${num(b + 1)} nào toàn số 1.` : "Diện tích là 0.", b ? `No square of side ${numE(b + 1)} is all ones.` : "The area is 0."], { k: -1, sq });
    push(1, ["Từ mỗi ô, thử mở rộng dần?", "From each cell, keep growing a square?"], ["Mỗi lần thử một cạnh lại phải xem <b>cả hình vuông</b>. Các ô giống nhau bị xem đi xem lại, lưới lớn thì quá chậm.", "Every side tried means looking at <b>the whole square</b> again. The same cells are read over and over; far too slow on a large grid."], { k: -1 });
    push(2, ["Hỏi hình vuông KẾT THÚC ở mỗi ô", "Ask for the square ENDING at each cell"], ["Hình vuông cạnh k có góc dưới phải ở đây chứa <b>ba hình vuông cạnh k − 1</b>, kết thúc ở ô <b>trên</b>, ô <b>trái</b> và ô <b>chéo</b>. Bên yếu nhất quyết định.", "A square of side k with its lower right corner here holds <b>three squares of side k − 1</b>, ending <b>above</b>, <b>left</b> and on the <b>diagonal</b>. The weakest one decides."], { k: 0, lines: [0] });
    if (sm) { push(2, ["Hàng đầu và cột đầu", "The first row and first column"], ["Không có ô phía trên hoặc bên trái, nên số 1 cho cạnh <b>1</b>, số 0 cho cạnh <b>0</b>.", "Nothing above or to the left, so a 1 gives side <b>1</b> and a 0 gives side <b>0</b>."], { k: 0, ed: 1, lines: [1, 2, 3] }); S.forEach((s) => push(2, [`Ô (${s.i}, ${s.j}): cạnh ${s.v}`, `Cell (${s.i}, ${s.j}): side ${s.v}`], [`Trên ${s.u}, trái ${s.l}, chéo ${s.x}. Nhỏ nhất là ${s.v - 1}, cộng 1 được <b>${s.v}</b>.`, `Above ${s.u}, left ${s.l}, diagonal ${s.x}. The smallest is ${s.v - 1}, plus 1 makes <b>${s.v}</b>.`], { k: s.i * n + s.j + 1, ed: 1, at: [s.i, s.j], sq: [s.i, s.j, s.v], lines: [1, 3] })); } else push(2, ["Điền từng ô", "Fill in every cell"], [`${num(m)} × ${num(n)} ô, mỗi ô ba lần so sánh.`, `${numE(m)} × ${numE(n)} cells, three comparisons each.`], { k: 0, lines: [1, 2, 3] });
    end([b ? `Diện tích <b>${num(b)} × ${num(b)} = ${num(answer)}</b>.` : "<b>0</b>.", b ? `Area <b>${numE(b)} × ${numE(b)} = ${numE(answer)}</b>.` : "<b>0</b>."], ["Mỗi ô tính một lần: <b>O(m · n)</b>, chỉ cần nhớ một hàng.", "Each cell once: <b>O(m · n)</b>, remembering just one row."], ["Trên lưới, hỏi <b>“kết thúc tại ô này”</b> thay vì “bắt đầu từ ô này” để dùng lại kết quả cũ.", "On a grid, ask what <b>“ends in this cell”</b> rather than “starts here”, so earlier results can be reused."], { k: m * n, ed: 1, sq, lines: [4] });
    return { answer, steps, M: sm ? M : [], d: sm ? d : [], m, n, sm, as: num(answer), answer };
  },

  draw(st, g, { M, d, m, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(54, (W - 10) / n), x0 = (W - n * u) / 2, X = (j) => x0 + (j + 0.5) * u, y1 = y + 4, Y = (i) => y1 + (i + 0.5) * u, A = st.at, dp = st.k >= 0; if (st.sq) { const [i, j, s] = st.sq; g.box("sq", (X(j - s + 1) + X(j)) / 2, (Y(i - s + 1) + Y(i)) / 2, s * u, s * u, { t: "", r: 8, c: A ? "g1" : "g2", fill: "none", on: true, layer: 2 }); } M.forEach((R, i) => R.forEach((v, j) => { const one = v === "1", kn = dp && (i * n + j < st.k || (st.ed && (!i || !j))), me = A && A[0] === i && A[1] === j, nb = A && !me && A[0] - i <= 1 && A[0] - i >= 0 && A[1] - j <= 1 && A[1] - j >= 0, ins = !A && st.sq && i <= st.sq[0] && i > st.sq[0] - st.sq[2] && j <= st.sq[1] && j > st.sq[1] - st.sq[2]; g.box("c" + i + "_" + j, X(j), Y(i), u - 5, u - 5, { t: dp ? (kn ? String(d[i][j]) : "") : v, size: 18, bold: one, r: 6, c: me ? "g1" : nb ? "g3" : ins ? "g2" : one ? "g0" : "line", fill: me || nb ? "solid" : one ? "tint" : "pane" }); })); y = Y(m - 1) + u / 2 + 4; note("lg", dp ? ["số trong ô: cạnh hình vuông kết thúc ở đó", "number in a cell: side of the square ending there"] : [" ", " "], { size: 12.5 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
