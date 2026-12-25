const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2304, Minimum Path Cost in a Grid. Work row by row. The cheapest way to a cell is the best of all cells above it, each with its own total plus the cost of that move, and then the value of the cell itself. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with random move costs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 7, 2], [0, 5, 3], [6, 1, 8]], [[3, 8, 2], [1, 4, 6], [9, 6, 8], [2, 9, 4], [5, 1, 7], [6, 2, 3], [4, 7, 2], [1, 3, 1], [8, 5, 9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[5, 3], [4, 0], [2, 1]], [[9, 8], [1, 5], [10, 12], [18, 6], [2, 4], [14, 3]]] },
    ex1: { name: ["Giá đi rất đắt", "A very costly move"], input: [[[0, 1], [2, 3]], [[50, 50], [2, 1], [3, 3], [3, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 4), v = Array.from({ length: m * n }, (_, i) => i); for (let i = v.length - 1; i > 0; i--) { const j = r(0, i); [v[i], v[j]] = [v[j], v[i]]; } return [Array.from({ length: m }, (_, i) => v.slice(i * n, i * n + n)), arr(m * n, () => arr(n, () => r(1, 20)))];
  },
  code: [
    ["rẻ[j] = grid[0][j]          (hàng đầu: bắt đầu ở đâu cũng được)", "cheap[j] = grid[0][j]          (first row: start anywhere)"],
    ["với mỗi hàng tiếp theo,   mỗi cột j:", "for each next row,   each column j:"],
    ["    m = nhỏ nhất trong   rẻ[p] + moveCost[giá trị ô trên ở cột p][j]          (mọi p)", "    m = smallest of   cheap[p] + moveCost[value above in column p][j]          (all p)"],
    ["    rẻ mới[j] = m + grid[hàng][j]", "    new cheap[j] = m + grid[row][j]"],
    ["trả về nhỏ nhất của hàng cuối", "return the smallest in the last row"],
  ],

  record([G, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, D = [[...G[0]]], F = [Array(n).fill(-1)], T = []; for (let i = 1; i < m; i++) { D.push([]); F.push([]); for (let j = 0; j < n; j++) { const c = G[i - 1].map((v, p) => D[i - 1][p] + C[v][j]), b = Math.min(...c), p = c.indexOf(b); D[i].push(b + G[i][j]); F[i].push(p); T.push({ i, j, c, b, p, d: b + G[i][j] }); } } const answer = Math.min(...D[m - 1]), P = Array(m); P[m - 1] = D[m - 1].indexOf(answer); for (let i = m - 1; i > 0; i--) P[i - 1] = F[i][P[i]]; const sm = n <= 4 && m <= 5; let q = G[0].indexOf(Math.min(...G[0])), gc = G[0][q]; const gp = [q]; for (let i = 1; i < m; i++) { const c = G[i].map((v, j) => v + C[G[i - 1][q]][j]), b = Math.min(...c); q = c.indexOf(b); gc += b; gp.push(q); }
    push(0, ["Đi từ hàng đầu xuống hàng cuối", "Walk from the top row to the bottom"], ["Trả <b>giá trị các ô</b> đi qua, cộng <b>phí di chuyển</b>. Phí tuỳ vào ô xuất phát và cột tới.", "Pay the <b>value of each cell</b> plus a <b>moving fee</b>. The fee depends on the cell we leave and the column we enter."], { k: 0 });
    push(0, [`Rẻ nhất: ${num(answer)}`, `The cheapest: ${numE(answer)}`], sm ? [`Đi qua các ô <b>${P.map((j, i) => G[i][j]).join(" → ")}</b>.`, `Through cells <b>${P.map((j, i) => G[i][j]).join(" → ")}</b>.`] : ["Mỗi bước được sang cột bất kỳ.", "Each step may enter any column."], { k: 0, P });
    push(1, ["Bước nào rẻ nhất thì đi?", "Take the cheapest step each time?"], gc > answer ? [`Ra <b>${num(gc)}</b>, đắt hơn ${num(answer)}. Rẻ lúc này có thể đắt về sau.`, `That costs <b>${numE(gc)}</b>, more than ${numE(answer)}. Cheap now may be costly later.`] : ["Lần này may mắn. Rẻ lúc này <b>có thể đắt về sau</b>.", "Lucky this time. Cheap now <b>may be costly later</b>."], { k: 0, P: gp, bad: gc > answer });
    push(2, ["Hàng đầu: giá bằng chính ô đó", "First row: the cell's own value"], ["Với mỗi ô, tính <b>tổng rẻ nhất để tới đó</b>. Hàng dưới chỉ cần nhìn hàng ngay trên.", "For every cell find the <b>cheapest total to reach it</b>. A row only needs the row above."], { k: n, lines: [0] });
    if (sm) T.forEach((t, z) => push(2, [`Ô ${G[t.i][t.j]}: ${t.b} + ${G[t.i][t.j]} = ${t.d}`, `Cell ${G[t.i][t.j]}: ${t.b} + ${G[t.i][t.j]} = ${t.d}`], [`Từ trên xuống: ${t.c.map((v, p) => (p === t.p ? `<b>${D[t.i - 1][p]} + ${v - D[t.i - 1][p]}</b>` : `${D[t.i - 1][p]} + ${v - D[t.i - 1][p]}`)).join(", ")}. Rẻ nhất: ${t.b}.`, `From above: ${t.c.map((v, p) => (p === t.p ? `<b>${D[t.i - 1][p]} + ${v - D[t.i - 1][p]}</b>` : `${D[t.i - 1][p]} + ${v - D[t.i - 1][p]}`)).join(", ")}. Cheapest: ${t.b}.`], { k: n + z + 1, cur: [t.i, t.j, t.p], lines: [1, 2, 3] })); else push(2, ["Từng hàng một", "Row by row"], ["Mỗi ô xét mọi ô ở hàng trên.", "Each cell looks at every cell above."], { lines: [1, 2, 3] });
    end([`Đường rẻ nhất tốn <b>${num(answer)}</b>.`, `The cheapest path costs <b>${numE(answer)}</b>.`], ["Mỗi ô xét n ô phía trên: <b>O(m·n²)</b>.", "Each cell checks n above: <b>O(m·n²)</b>."], ["Đi theo từng tầng? Mỗi tầng <b>chỉ cần tầng ngay trước</b>.", "Moving layer by layer? Each needs <b>only the one before</b>."], { k: m * n, P, lines: [4] });
    return { answer, steps, G: sm ? G : [], CT: sm ? G.map((q) => q.map((v) => C[v])) : [], D: sm ? D : [], m, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { G, CT, D, m, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const cw = Math.min(112, (W - 6) / n), h = 74, X = (j) => W / 2 + (j - (n - 1) / 2) * cw, y0 = y + 18, Y = (i) => y0 + i * h, vw = 28, dw = 34, P = st.P; const arrow = (key, i, p, j, c, w, lab) => { const x1 = X(p), y1 = Y(i - 1) + 16, x2 = X(j), y2 = Y(i) - 17; g.line(key, x1, y1, x2, y2, { c, w, arrow: true }); if (lab) { const t = 0.5, xm = x1 + (x2 - x1) * t, ym = y1 + (y2 - y1) * t; g.box(key + "l", xm, ym, 24, 18, { t: String(CT[i - 1][p][j]), size: 12, bold: true, r: 5, c, fill: "solid", layer: 2 }); } }; if (st.cur) { const [i, j, p] = st.cur; for (let q = 0; q < n; q++) arrow("m" + q, i, q, j, q === p ? "g2" : "soft", q === p ? 3.4 : 1.8, true); } if (P) for (let i = 1; i < m; i++) arrow("p" + i, i, P[i - 1], P[i], st.bad ? "red" : "g2", 3.2, true); G.forEach((q, i) => q.forEach((v, j) => { const kn = i * n + j < st.k, cur = st.cur && st.cur[0] === i && st.cur[1] === j, onp = P && P[i] === j, src = st.cur && i === st.cur[0] - 1 && j === st.cur[2]; const c = onp ? (st.bad ? "red" : "g2") : cur ? "g1" : src ? "g2" : "g0"; g.box(`v${i}_${j}`, X(j) - dw / 2, Y(i), vw, 30, { t: String(v), size: 14.5, bold: true, r: 5, c, fill: "tint", on: !!(cur || onp || src) }); g.box(`d${i}_${j}`, X(j) + vw / 2, Y(i), dw, 30, { t: kn ? String(D[i][j]) : "", size: 14.5, bold: true, r: 5, c: kn ? (cur ? "g1" : src || (onp && st.done) ? "g2" : "g3") : "line", fill: kn ? "tint" : "none", dash: !kn, on: !!cur }); })); y = Y(m - 1) + 26; note("lg", ["trái: giá trị ô, phải: tổng rẻ nhất tới đó", "left: cell value, right: cheapest total"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
