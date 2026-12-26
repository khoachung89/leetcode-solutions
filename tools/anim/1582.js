const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1582, Special Positions in a Binary Matrix. A 1 is special when its row total and its column total are both 1. Count those totals once, then every cell is answered at once. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 2 to 4 rows and 3 to 5 columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0], [0, 0, 1], [1, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]] },
    ex1: { name: ["Toàn số 1", "All ones"], input: [[[1, 1], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(3, 5); return [arr(m, () => arr(n, () => (r(0, 3) ? 0 : 1)))];
  },
  code: [
    "row = [sum(r) for r in mat]",
    "col = [sum(c) for c in zip(*mat)]",
    "for i in range(m):",
    "    for j in range(n):",
    "        if mat[i][j] == 1 and row[i] == 1 and col[j] == 1:",
    "            count += 1",
    "return count",
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, R = M.map((r0) => r0.reduce((a, b) => a + b, 0)), C = M[0].map((_, j) => M.reduce((a, r0) => a + r0[j], 0)), ones = [], good = []; M.forEach((q, i) => q.forEach((x, j) => { if (x) { ones.push([i, j]); if (R[i] === 1 && C[j] === 1) good.push(i + "-" + j); } }));
    const answer = good.length, toy = m <= 5 && n <= 6; if (m * n < 900 && ones.filter(([i, j]) => !M[i].some((x, q) => x && q !== j) && !M.some((q, p) => q[j] && p !== i)).length !== answer) throw new Error("differs from scanning row and column");
    const rowOnly = ones.filter(([i]) => R[i] === 1), bad = rowOnly.length !== answer;
    push(0, ["Số 1 nào đứng một mình?", "Which ones stand alone?"], ["Đếm các số 1 là số 1 <b>duy nhất trên hàng</b> và cũng <b>duy nhất trên cột</b> của nó.", "Count each 1 that is the <b>only 1 in its row</b> and also the <b>only 1 in its column</b>."]);
    push(0, [`Có ${num(answer)} ô`, `${numE(answer)} cell${es(answer)}`], answer ? ["Các ô xanh ngọc thỏa cả hai điều kiện.", "The teal cells meet both conditions."] : ["Không ô nào thỏa.", "No cell qualifies."], { good, all: true });
    push(1, ["Chỉ xét theo hàng?", "Check only the rows?"], bad ? [`Đếm ra <b>${num(rowOnly.length)}</b>, thừa ${num(rowOnly.length - answer)}: có số 1 một mình trên hàng nhưng <b>trùng cột</b> với số khác.`, `That counts <b>${numE(rowOnly.length)}</b>, which is ${numE(rowOnly.length - answer)} too many: a 1 can be alone in its row yet <b>share its column</b>.`] : ["Ở đây không sao, nhưng số 1 một mình trên hàng vẫn có thể <b>trùng cột</b> với số khác.", "It does no harm here, but a 1 alone in its row may still <b>share its column</b>."], bad ? { red: rowOnly.map((p) => p.join("-")) } : {});
    push(1, ["Đếm sẵn cho từng hàng, từng cột", "Count each row and column first"], ["Quét lại hàng và cột ở mỗi ô là làm <b>lại cùng một việc</b>. Đếm một lần rồi tra.", "Rescanning a row and column for each cell <b>repeats the same work</b>. Count once, then look up."]);
    if (toy) { push(2, ["Đếm số 1 trên mỗi hàng", "Count the ones in each row"], ["Ghi ở bên phải.", "Written on the right."], { R, lines: [0] }); push(2, ["Đếm số 1 trên mỗi cột", "Count the ones in each column"], ["Ghi ở bên dưới.", "Written below."], { R, C, lines: [1] });
      let k = 0; ones.slice(0, 12).forEach(([i, j]) => { const ok = R[i] === 1 && C[j] === 1; if (ok) k++; push(2, [`Ô (${i}, ${j}): hàng ${R[i]}, cột ${C[j]}`, `Cell (${i}, ${j}): row ${R[i]}, column ${C[j]}`], ok ? [`Cả hai đều là 1: tính. Tổng <b>${num(k)}</b>.`, `Both are 1: it counts. Total <b>${numE(k)}</b>.`] : [`${R[i] > 1 ? "Hàng" : "Cột"} này còn số 1 khác: bỏ.`, `Another 1 shares its ${R[i] > 1 ? "row" : "column"}: skip.`], { R, C, at: [i, j], ok, good: good.filter((g0) => ones.findIndex((p) => p.join("-") === g0) <= ones.findIndex((p) => p[0] === i && p[1] === j)), lines: ok ? [2, 3, 4, 5] : [2, 3, 4] }); });
      if (!ones.length) push(2, ["Không có số 1 nào", "There are no ones"], ["Không có gì để đếm.", "Nothing to count."], { R, C, lines: [2, 3, 4] }); }
    else push(2, ["Đếm hàng, đếm cột, rồi tra", "Count rows and columns, then look up"], [`Bảng ${num(m)} × ${num(n)}.`, `A ${numE(m)} × ${numE(n)} grid.`], { lines: [0, 1, 2, 3, 4, 5] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Đọc bảng hai lượt: <b>O(m × n)</b>, thêm O(m + n) bộ nhớ.", "Two passes over the grid: <b>O(m × n)</b>, with O(m + n) extra memory."], ["Câu hỏi về cả hàng, cả cột? <b>Tính sẵn</b> số liệu cho từng hàng và cột. Bài 1267 cũng vậy.", "Questions about whole rows and columns? <b>Precompute</b> one figure for each. Problem 1267 does the same."], { R, C, good, all: true });
    return { answer, steps, M, m, n, toy };
  },

  draw(st, g, { M, m, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(bảng lớn, không vẽ)", "(grid too large to draw)"]); else {
      const c = Math.min(44, 190 / m, (W - 60) / n), x0 = W / 2 - (n * c) / 2 - 14, X = (j) => x0 + (j + .5) * c, Y = (i) => y + (i + .5) * c, sz = Math.min(18, c * .45);
      M.forEach((q, i) => q.forEach((v, j) => { const k = i + "-" + j, at = st.at && st.at[0] === i && st.at[1] === j, line = st.at && (st.at[0] === i || st.at[1] === j); g.box("c" + k, X(j), Y(i), c - 5, c - 5, { t: v, size: sz, bold: true, r: 6, ...look(at ? (st.ok ? "g2#" : "red#") : st.red && st.red.includes(k) ? "red#" : v && st.good && st.good.includes(k) ? "g2" : line ? (v ? "red" : "g1") : v ? "g0" : "line") }); }));
      const f = (v) => (v === 1 ? "g2" : "soft");
      if (st.R) st.R.forEach((v, i) => g.text("r" + i, x0 + n * c + 16, Y(i), v, { size: 16, bold: true, c: f(v) })); if (st.C) st.C.forEach((v, j) => g.text("k" + j, X(j), y + m * c + 13, v, { size: 16, bold: true, c: f(v) }));
      y += m * c + 28;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
