const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 764, Largest Plus Sign. A plus is as large as its shortest arm. Four sweeps count the free cells in a row coming from the left, the right, above and below. The minimum in each cell is the plus centred there. Viewers play, pause, step or scrub, switch language, change speed and try random grids up to 8 × 8 with a few mines.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[3, 0], [1, 5], [5, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[4, 2]]] },
    ex1: { name: ["Toàn mìn", "All mines"], input: [2, [[0, 0], [0, 1], [1, 0], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 8), P = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!r(0, 5)) P.push([i, j]); return [n, P];
  },
  code: [
    ["quét 4 lượt: từ trái, từ phải, từ trên, từ dưới", "4 sweeps: from the left, the right, above, below"],
    ["    ô trống:     đếm = đếm + 1", "    a free cell:     count = count + 1"],
    ["    ô mìn:     đếm = 0", "    a mine:     count = 0"],
    ["    ghi số nhỏ nhất qua 4 lượt vào mỗi ô", "    keep in each cell the smallest of the 4 counts"],
    ["trả về số lớn nhất trong lưới", "return the largest number in the grid"],
  ],

  record([n, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 9, mk = () => Array.from({ length: n }, () => Array(n).fill(0)), F = Array.from({ length: n }, () => Array(n).fill(1)); B.forEach(([a, b]) => { F[a][b] = 0; }); const L = mk(), R = mk(), U = mk(), D = mk(), T = mk(); for (let i = 0; i < n; i++) { let a = 0, b = 0, c = 0, d = 0; for (let j = 0; j < n; j++) { const k = n - 1 - j; L[i][j] = a = F[i][j] ? a + 1 : 0; R[i][k] = b = F[i][k] ? b + 1 : 0; U[j][i] = c = F[j][i] ? c + 1 : 0; D[k][i] = d = F[k][i] ? d + 1 : 0; } } let answer = 0, at = null; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { T[i][j] = Math.min(L[i][j], R[i][j], U[i][j], D[i][j]); if (T[i][j] > answer) { answer = T[i][j]; at = [i, j]; } } const plus = at ? [at] : []; for (let q = 1; q < answer; q++) plus.push([at[0] - q, at[1]], [at[0] + q, at[1]], [at[0], at[1] - q], [at[0], at[1] + q]); const pr = [["trái sang", "the left", "trái", "left"], ["phải sang", "the right", "phải", "right"], ["trên xuống", "above", "trên", "up"], ["dưới lên", "below", "dưới", "down"]];
    push(0, ["Dấu cộng lớn nhất", "The largest plus sign"], [`Lưới ${n} × ${n}, có ${num(B.length)} ô <b>mìn</b>. Tìm dấu cộng lớn nhất không chạm mìn, bốn cánh dài bằng nhau. <b>Bậc</b> là số ô từ tâm ra đầu cánh, kể cả tâm.`, `A ${n} × ${n} grid with ${numE(B.length)} <b>mine${es(B.length)}</b>. Find the largest plus that touches no mine and has four equal arms. Its <b>order</b> counts the cells from the centre to the tip, the centre included.`], { v: -1 });
    push(0, answer ? [`Bậc lớn nhất là ${num(answer)}`, `The largest order is ${numE(answer)}`] : ["Không có dấu cộng nào", "There is no plus"], at ? [`Tâm ở hàng ${at[0]}, cột ${at[1]}.`, `Its centre is in row ${at[0]}, column ${at[1]}.`] : ["Mọi ô đều là mìn: bậc 0.", "Every cell is a mine: order 0."], { v: -1, pl: 1 });
    push(1, ["Từ mỗi ô, dò ra bốn phía?", "From every cell, feel in four directions?"], ["Mỗi ô phải đi lại những đoạn mà ô bên cạnh <b>vừa đi xong</b>. Tổng cộng cỡ <b>n³</b> bước: 125 triệu khi n = 500.", "Each cell walks again over stretches its neighbour <b>has just walked</b>. About <b>n³</b> steps: 125 million for n = 500."], { v: -1 });
    push(2, ["Dấu cộng to bằng cánh ngắn nhất", "A plus is as big as its shortest arm"], ["Cánh trái của một ô = cánh trái của <b>ô ngay bên trái</b>, cộng 1. Gặp mìn thì về 0. Vậy <b>quét một lượt</b> là biết cánh trái của mọi ô, ba hướng kia cũng thế.", "The left arm of a cell = the left arm of <b>the cell to its left</b>, plus 1. A mine resets it to 0. So <b>one sweep</b> gives the left arm of every cell, and likewise for the other three."], { v: -1, lines: [0] });
    pr.forEach((p, q) => push(2, [`Quét từ ${p[0]}`, `Sweep from ${p[1]}`], [`Mỗi ô ghi số ô trống liên tiếp về phía ${p[2]}, tính cả chính nó.`, `Each cell counts the free cells in a row going ${p[3]}, itself included.`], { v: q, lines: [0, 1, 2] }));
    push(2, ["Lấy số nhỏ nhất trong bốn số", "Take the smallest of the four"], at ? [`Mỗi ô giờ là bậc của dấu cộng có tâm tại đó. Ô (${at[0]}, ${at[1]}): nhỏ nhất của ${[L, R, U, D].map((G) => G[at[0]][at[1]]).join(", ")} là <b>${num(answer)}</b>.`, `Each cell now holds the order of the plus centred there. Cell (${at[0]}, ${at[1]}): the smallest of ${[L, R, U, D].map((G) => G[at[0]][at[1]]).join(", ")} is <b>${numE(answer)}</b>.`] : ["Mọi ô đều là 0.", "Every cell is 0."], { v: 4, hl: 1, lines: [3] });
    end([`Bậc lớn nhất: <b>${num(answer)}</b>.`, `The largest order: <b>${numE(answer)}</b>.`], ["Bốn lượt quét lưới: <b>O(n²)</b>.", "Four sweeps over the grid: <b>O(n²)</b>."], ["Đếm \"bao nhiêu ô liên tiếp tới đây\" luôn dựa được vào <b>ô ngay trước</b>.", "Counting \"how many in a row up to here\" can always build on <b>the cell just before</b>."], { v: 4, pl: 1 });
    return { answer, steps, n: sm ? n : 0, F: sm ? F : [], V: sm ? [L, R, U, D, T] : [], plus: sm ? plus : [], at, sm, answer };
  },

  draw(st, g, { n, F, V, plus, at, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const ar = [[1, 0], [-1, 0], [0, 1], [0, -1]][st.v], u = Math.min(38, (W - 50) / n), S = n * u, x0 = (W - S) / 2, t0 = y + 24, X = (j) => x0 + (j + 0.5) * u, Y = (i) => t0 + (i + 0.5) * u, on = new Set(st.pl ? plus.map((p) => p.join()) : []); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const f = F[i][j], v = st.v >= 0 ? V[st.v][i][j] : null, p = on.has(i + "," + j), c = st.hl && at && at[0] === i && at[1] === j; g.box("c" + i + "_" + j, X(j), Y(i), u - 3, u - 3, { t: f ? (v == null ? "" : String(v)) : "✗", size: Math.min(16, u * 0.45), bold: true, r: 5, c: f ? (p || c ? "g2" : v >= 3 ? "g1" : v === 2 ? "g4" : "line") : "red", fill: f ? (p ? "solid" : c || v > 1 ? "tint" : "pane") : "tint", on: c }); } if (ar) { for (let i = 0; i < n; i++) { const [dx, dy] = ar; if (dx) { const x = dx > 0 ? x0 - 20 : x0 + S + 20; g.line("w" + i, x, Y(i), x + dx * 15, Y(i), { c: "g0", w: 3, arrow: true }); } else { const q = dy > 0 ? t0 - 20 : t0 + S + 20; g.line("w" + i, X(i), q, X(i), q + dy * 15, { c: "g0", w: 3, arrow: true }); } } } y = t0 + S + 26; }
    if (st.done) ans([`bậc ${answer}`, `order ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
