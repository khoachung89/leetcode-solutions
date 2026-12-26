const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3033, Modify the Matrix. The number that replaces a -1 depends only on its column. Find each column's largest value once, then fill in every -1 of that column. Viewers play, pause, step or scrub, switch language, change speed and try random matrices with 3 or 4 rows and columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, -1, 5], [4, -1, 6, -1], [7, 8, 9, -1], [3, -1, 2, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, -1], [5, 2]]] },
    ex1: { name: ["Không có ô −1", "No −1 at all"], input: [[[0, 1], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 4), n = r(3, 4), M = arr(m, () => arr(n, () => (r(0, 9) < 3 ? -1 : r(0, 20)))); for (let j = 0; j < n; j++) if (M.every((w) => w[j] < 0)) M[r(0, m - 1)][j] = r(0, 20); return [M];
  },
  code: [
    "for j in range(n):",
    "    col_max = max(matrix[i][j] for i in range(m))",
    "    for i in range(m):",
    "        if matrix[i][j] == -1:",
    "            matrix[i][j] = col_max",
    "return matrix",
  ],

  record([M]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, top = M[0].map((_, j) => Math.max(...M.map((w) => w[j]))), answer = M.map((w) => w.map((v, j) => (v === -1 ? top[j] : v)));
    const plain = M.map((w) => [...w]); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (M[i][j] === -1) { let b = -1; for (let q = 0; q < m; q++) if (M[q][j] > b) b = M[q][j]; plain[i][j] = b; }
    if (JSON.stringify(plain) !== JSON.stringify(answer)) throw new Error("recorded run differs from scanning the column for every -1");
    const holes = M.flat().filter((v) => v === -1).length, col = (j) => M.filter((w) => w[j] === -1).length, worst = M[0].map((_, j) => col(j)), wj = worst.indexOf(Math.max(...worst)), rowMax = M.map((w) => Math.max(...w)), byRow = M.map((w, i) => w.map((v) => (v === -1 ? rowMax[i] : v))), hi = M.findIndex((w) => w.includes(-1)), hj = hi < 0 ? -1 : M[hi].indexOf(-1);
    push(0, ["Ô −1 được thay bằng số lớn nhất của cột", "Each −1 becomes the largest of its column"], ["<b>Cột</b> là hàng dọc chứa ô đó. Các ô khác giữ nguyên.", "The <b>column</b> is the vertical line the cell is in. All other cells stay."], { k: 0 });
    push(0, holes ? [`Đáp án: ${holes} ô được điền lại`, `The answer: ${holes} cell${es(holes)} filled in`] : ["Đáp án: không có gì phải thay", "The answer: nothing to change"], holes ? [`Ví dụ ô −1 ở cột ${hj + 1} thành <b>${top[hj]}</b>, số lớn nhất cột đó.`, `For example, the −1 in column ${hj + 1} becomes <b>${top[hj]}</b>, the largest there.`] : ["Ma trận này không có ô −1 nào.", "This matrix has no −1."], { k: n, all: 1 });
    push(1, ["Gặp −1 thì quét lại cả cột?", "Scan the whole column at each −1?"], worst[wj] > 1 ? [`Cột ${wj + 1} có <b>${worst[wj]}</b> ô −1, vậy là quét cột đó <b>${worst[wj]}</b> lần mà lần nào cũng ra <b>${top[wj]}</b>.`, `Column ${wj + 1} has <b>${worst[wj]}</b> cells with −1, so it is scanned <b>${worst[wj]}</b> times, and each time the result is <b>${top[wj]}</b>.`] : ["Đúng, nhưng cột có nhiều ô −1 thì bị quét nhiều lần, lần nào cũng ra cùng một số.", "Correct, but a column with many −1 cells is scanned many times, always with the same result."], worst[wj] > 1 ? { k: 0, trap: wj } : { k: 0 });
    push(1, ["Số cần điền chỉ phụ thuộc vào cột", "The number to fill in depends only on the column"], ["Vậy tìm số lớn nhất <b>một lần cho mỗi cột</b>, rồi dùng cho mọi ô −1 trong cột. Các ô −1 không làm sai kết quả vì cột nào cũng có số từ 0 trở lên.", "So find the largest <b>once per column</b> and use it for every −1 there. The −1 cells cannot spoil it, since every column has a number of 0 or more."], { k: 0 });
    push(2, ["Đi từng cột, từ trái sang phải", "Go column by column, left to right"], ["Hàng dưới cùng sẽ ghi số lớn nhất của mỗi cột.", "The bottom row will hold the largest of each column."], { k: 0, run: 1, lines: [0] });
    top.forEach((t, j) => { const c = col(j); push(2, [`Cột ${j + 1}: lớn nhất là ${t}`, `Column ${j + 1}: the largest is ${t}`], c ? [`Có <b>${c}</b> ô −1 đang chờ số này.`, `<b>${c}</b> cell${es(c)} with −1 ${c === 1 ? "is" : "are"} waiting for it.`] : ["Cột này không có ô −1, không phải điền gì.", "This column has no −1, so there is nothing to fill in."], { k: j, run: 1, look: j, lines: [0, 1] }); if (c) push(2, [`Điền ${t} vào ${c} ô của cột ${j + 1}`, `Put ${t} in ${c} cell${es(c)} of column ${j + 1}`], ["Dùng lại số vừa tìm, không quét thêm lần nào.", "Reuse the number just found, with no extra scan."], { k: j + 1, run: 1, fill: j, lines: [2, 3, 4] }); });
    end(holes ? [`Đã điền <b>${holes}</b> ô, các ô khác giữ nguyên.`, `<b>${holes}</b> cell${es(holes)} filled in, the others unchanged.`] : ["Ma trận giữ nguyên.", "The matrix stays as it was."], ["Mỗi ô được xem hai lần: <b>O(m · n)</b>, sửa ngay trong ma trận.", "Each cell is looked at twice: <b>O(m · n)</b>, changing the matrix in place."], ["Cùng một phép tính lặp lại nhiều lần? Xem nó <b>phụ thuộc vào cái gì</b>, rồi tính một lần cho mỗi giá trị đó.", "Is the same calculation repeated? See <b>what it depends on</b>, and do it once for each such thing."], { k: n, all: 1, run: 1, lines: [5] });
    return { answer, steps, M, m, n, top };
  },

  draw(st, g, { M, m, n, top, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const c = Math.min(58, (W - 14) / n), h = Math.min(44, c), x = (j) => W / 2 + (j - (n - 1) / 2) * c, y0 = y + 26, Y = (i) => y0 + (i + .5) * h, f = (v) => (v < 0 ? "−" + -v : String(v));
    for (let j = 0; j < n; j++) g.text("h" + j, x(j), y + 12, [`cột ${j + 1}`, `col ${j + 1}`], { size: 13, c: j === st.look || j === st.fill ? "g1" : "soft", bold: j === st.look || j === st.fill });
    M.forEach((w, i) => w.forEach((v, j) => {
      const hole = v === -1, full = hole && j < st.k, now = j === st.fill && hole, best = j === st.look && v === top[j], t = full ? top[j] : v;
      const col = full ? (now ? "g1" : "g2") : hole ? "red" : best ? "g1" : "g0", solid = best || full;
      g.box(`c${i}_${j}`, x(j), Y(i), c - 5, h - 5, { t: f(t), size: Math.min(19, c * .4), bold: true, r: 7, c: col, fill: solid ? "solid" : "tint", ink: solid ? undefined : "ink" });
    }));
    const fr = st.look ?? st.trap; if (fr !== undefined) g.box("fr", x(fr), y0 + m * h / 2, c, m * h + 4, { t: "", r: 9, c: st.trap !== undefined ? "red" : "g1", fill: "none", on: true, layer: 0 });
    y = y0 + m * h + 8;
    if (st.run) { note("ml", ["số lớn nhất của cột", "largest of the column"], { size: 13.5 }); const k = st.look !== undefined ? st.look + 1 : st.k; top.forEach((t, j) => g.box("m" + j, x(j), y + 18, c - 5, 32, { t: j < k ? t : "", size: Math.min(18, c * .4), bold: true, r: 7, c: j < k ? "g3" : "line", fill: j < k ? "tint" : "pane", ink: "ink" })); y += 42; }
    if (st.done) note("ok", ["ô xanh ngọc: đã được điền", "green cells: filled in"], { size: 14.5, bold: true, c: "g2" });
    g.text("floor", 0, y, "");
  },
};
