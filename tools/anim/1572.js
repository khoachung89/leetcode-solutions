const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1572, Matrix Diagonal Sum. Row i meets the two diagonals at columns i and n − 1 − i, so two reads per row are enough. An odd size shares its centre. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 2 to 5 rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
    ex1: { name: ["Cạnh chẵn, không trùng ô", "Even side, no shared cell"], input: [[[1, 2, 5, 1], [3, 4, 1, 2], [6, 1, 7, 3], [2, 1, 1, 8]]] },
    ex2: { name: ["Một ô", "One cell"], input: [[[5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [arr(n, () => arr(n, () => r(1, 9)))];
  },
  code: [
    "total = 0",
    "for i in range(n):",
    "    total += mat[i][i] + mat[i][n - 1 - i]",
    "if n % 2 == 1:",
    "    total -= mat[n // 2][n // 2]    # counted twice",
    "return total",
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, c = n >> 1, odd = n % 2 === 1, toy = n <= 6, S = []; let t = 0; for (let i = 0; i < n; i++) { t += M[i][i] + M[i][n - 1 - i]; S.push(t); } const answer = odd ? t - M[c][c] : t;
    { let v = 0; M.forEach((R, i) => R.forEach((x, j) => (v += i === j || i + j === n - 1 ? x : 0))); if (v !== answer) throw new Error("differs from testing every cell"); }
    push(0, ["Cộng hai đường chéo", "Add up both diagonals"], ["Ô nằm trên <b>cả hai</b> đường chéo chỉ được tính <b>một lần</b>.", "A cell on <b>both</b> diagonals counts only <b>once</b>."]);
    push(0, [`Tổng: ${num(answer)}`, `The sum: ${numE(answer)}`], ["Xanh ngọc là các ô được cộng.", "The teal cells are the ones added."], { all: true });
    push(1, ["Cộng từng đường chéo rồi gộp lại?", "Add each diagonal, then combine?"], odd ? [`Ra <b>${num(t)}</b>: ô chính giữa (${num(M[c][c])}) bị cộng <b>hai lần</b>. Còn dò cả bảng thì đọc ${num(n * n)} ô.`, `That gives <b>${numE(t)}</b>: the centre (${numE(M[c][c])}) is counted <b>twice</b>. Scanning the whole grid reads ${numE(n * n)} cell${es(n * n)}.`] : ["Cạnh chẵn thì không sao. Cạnh <b>lẻ</b> thì ô chính giữa bị cộng <b>hai lần</b>.", "An even side is fine. With an <b>odd</b> side the centre is counted <b>twice</b>."], odd ? { all: true, dbl: true } : {});
    push(1, ["Mỗi hàng chỉ có hai ô cần đọc", "Each row has just two cells to read"], [`Hàng i: cột <b>i</b> và cột <b>${num(n)} − 1 − i</b>. Cạnh lẻ thì trừ lại ô giữa một lần.`, `Row i: columns <b>i</b> and <b>${numE(n)} − 1 − i</b>. If the side is odd, take the centre off once.`]);
    if (toy) { S.forEach((v, i) => { const j = n - 1 - i, same = i === j; push(2, [`Hàng ${num(i)}: thêm ${num(M[i][i])} và ${num(M[i][j])}`, `Row ${numE(i)}: add ${numE(M[i][i])} and ${numE(M[i][j])}`], same ? [`Cùng một ô, tạm cộng hai lần. Tổng: <b>${num(v)}</b>.`, `It is one cell, added twice for now. Total: <b>${numE(v)}</b>.`] : [`Cột ${num(i)} và cột ${num(j)}. Tổng: <b>${num(v)}</b>.`, `Columns ${numE(i)} and ${numE(j)}. Total: <b>${numE(v)}</b>.`], { row: i, t: v, lines: i ? [1, 2] : [0, 1, 2] }); });
      push(2, odd ? [`Trừ ô giữa: ${num(t)} − ${num(M[c][c])} = ${num(answer)}`, `Remove the centre once: ${numE(t)} − ${numE(M[c][c])} = ${numE(answer)}`] : ["Cạnh chẵn: không có ô giữa", "Even side: no centre cell"], odd ? [`Cạnh ${num(n)} là số lẻ nên hai đường chéo gặp nhau ở một ô.`, `The side ${numE(n)} is odd, so the diagonals share one cell.`] : ["Hai đường chéo không có ô chung, không phải trừ gì.", "The diagonals share no cell, so nothing is taken off."], { all: true, mid: odd, t: answer, lines: odd ? [3, 4] : [3] }); }
    else push(2, ["Đọc hai ô mỗi hàng", "Read two cells per row"], [`${num(n)} hàng.`, `${numE(n)} rows.`], { lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Hai ô mỗi hàng: <b>O(n)</b>, không phải O(n²).", "Two cells per row: <b>O(n)</b>, not O(n²)."], ["Đường chéo: chéo chính có <b>i = j</b>, chéo phụ có <b>i + j = n − 1</b>. Luôn hỏi hai đường có <b>ô chung</b> không.", "Diagonals: the main one has <b>i = j</b>, the other <b>i + j = n − 1</b>. Always ask whether they <b>share a cell</b>."], { all: true });
    return { answer, steps, M, n, toy };
  },

  draw(st, g, { M, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(bảng lớn, không vẽ)", "(grid too large to draw)"]); else {
      const c = Math.min(46, 196 / n), X = (j) => W / 2 + (j - (n - 1) / 2) * c, Y = (i) => y + c / 2 + i * c, m = n >> 1;
      M.forEach((R, i) => R.forEach((v, j) => { const d = i === j || i + j === n - 1, mid = n % 2 && i === m && j === m; g.box("c" + i + "-" + j, X(j), Y(i), c - 5, c - 5, { t: v, size: Math.min(19, c * .45), bold: true, r: 6, ...look(st.dbl && mid ? "red#" : st.mid && mid ? "g1#" : i === st.row && d ? "g1#" : st.all && d ? "g2" : st.row !== undefined && d && i < st.row ? "g2" : st.all || st.row !== undefined ? "line" : "g0") }); }));
      y += n * c + 8;
      if (st.t !== undefined) note("t", [`tổng: ${st.t}`, `total: ${st.t}`], { size: 16, bold: true, c: "g2" }); else if (!st.done) y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
