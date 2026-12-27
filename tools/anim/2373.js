const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2373, Largest Local Values in a Matrix. Each output cell looks at one 3 × 3 block of the grid and keeps its largest value. The blocks overlap, and there are (n − 2) × (n − 2) of them. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 3 to 5 rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[9, 9, 8, 1], [5, 6, 2, 6], [8, 2, 6, 4], [6, 2, 2, 2]]] },
    ex1: { name: ["Một khối duy nhất", "A single block"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
    ex2: { name: ["Số lớn ở giữa", "The large one in the middle"], input: [[[1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 2, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5); return [arr(n, () => arr(n, () => r(1, 30)))];
  },
  code: [
    "n = len(grid)",
    "res = [[0] * (n - 2) for _ in range(n - 2)]",
    "for i in range(n - 2):",
    "    for j in range(n - 2):",
    "        res[i][j] = max(grid[r][c]",
    "            for r in range(i, i + 3)",
    "            for c in range(j, j + 3))",
    "return res",
  ],

  record([G]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, m = n - 2, big = n > 7, answer = Array.from({ length: m }, () => Array(m).fill(0)), blank = () => Array.from({ length: m }, () => Array(m).fill(""));
    const rowMax = G.map((row) => row.slice(2).map((v, j) => Math.max(v, row[j], row[j + 1]))), plain = rowMax.slice(2).map((row, i) => row.map((v, j) => Math.max(v, rowMax[i][j], rowMax[i + 1][j]))), solo = Math.floor(n / 3);
    push(0, ["Số lớn nhất trong mỗi khối 3 × 3", "The largest value in every 3 × 3 block"], [`Lưới ${n} × ${n} cho ra lưới ${m} × ${m}. Ô (i, j) của kết quả là <b>số lớn nhất</b> của khối có góc trên trái ở (i, j).`, `A ${n} × ${n} grid gives a ${m} × ${m} result. Cell (i, j) holds the <b>largest value</b> of the block whose top left corner is (i, j).`], { R: blank() });
    push(0, ["Đáp án của ví dụ", "The answer for this example"], [m === 1 ? `Chỉ có một khối, số lớn nhất là <b>${plain[0][0]}</b>.` : `Khối ở góc trên trái có số lớn nhất là <b>${plain[0][0]}</b>.`, m === 1 ? `There is only one block, and its largest value is <b>${plain[0][0]}</b>.` : `The block in the top left corner has <b>${plain[0][0]}</b> as its largest value.`], { R: plain, i: 0, j: 0, hit: true });
    push(1, ["Cắt lưới thành các khối rời nhau?", "Cut the grid into separate blocks?"], m === 1 ? ["Lưới 3 × 3 thì vừa đúng một khối. Lưới lớn hơn mà cắt rời thì <b>thiếu</b>: lưới 4 × 4 phải có 4 khối chứ không phải 1.", "A 3 × 3 grid holds just one block. On a larger grid, cutting <b>misses blocks</b>: a 4 × 4 grid has 4 of them, not 1."] : [`Cắt rời thì chỉ được ${solo * solo} khối, mà kết quả cần <b>${m * m}</b> số. Các khối được phép <b>chồng lên nhau</b>, mỗi lần chỉ dịch một ô.`, `That gives only ${solo * solo} block${es(solo * solo)}, but the result needs <b>${m * m}</b> values. Blocks may <b>overlap</b>: they move by one cell at a time.`], { R: blank(), i: 0, j: 0, cut: true });
    push(1, ["Cứ xem thẳng 9 ô, có chậm không?", "Just look at all 9 cells. Too slow?"], ["Lưới lớn nhất là 100 × 100: 9 × 98 × 98 = <b>86.436</b> lần xem. Quá ít để phải lo, nên <b>cách đơn giản là đủ</b>.", "The largest grid is 100 × 100: 9 × 98 × 98 = <b>86,436</b> looks. That is tiny, so <b>the simple way is enough</b>."], { R: blank() });
    const R = blank(); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { let b = 0; for (let r = i; r < i + 3; r++) for (let c = j; c < j + 3; c++) b = Math.max(b, G[r][c]); answer[i][j] = b; R[i][j] = b; if (!big) push(2, [`Khối (${i}, ${j}): lớn nhất là ${b}`, `Block (${i}, ${j}): the largest is ${b}`], i + j === 0 ? [`Xem đủ 9 ô ở hàng 0 đến 2, cột 0 đến 2.`, `Look at all 9 cells in rows 0 to 2, columns 0 to 2.`] : j ? ["Dịch khối sang phải một ô.", "Move the block one cell to the right."] : ["Xuống một hàng, quay về cột đầu.", "Go down one row, back to the first column."], { R: R.map((q) => [...q]), i, j, lines: [2, 3, 4, 5, 6] }); }
    if (big) push(2, ["Đưa khối 3 × 3 đi khắp lưới", "Move the block over the whole grid"], ["Mỗi vị trí xem 9 ô.", "Each position looks at 9 cells."], { R: answer, lines: [2, 3, 4, 5, 6] });
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from maxima by rows, then by columns");
    end([`Lưới kết quả có <b>${m * m}</b> ô.`, `The result grid has <b>${m * m}</b> cell${es(m * m)}.`], ["Mỗi ô kết quả xem đúng 9 ô: <b>O(n²)</b>. Ngoài kết quả ra không cần thêm bộ nhớ.", "Each result cell looks at exactly 9 cells: <b>O(n²)</b>. No extra memory besides the result."], ["<b>Ước lượng số phép tính trước</b> khi nghĩ cách tối ưu. Nếu khối rất lớn thì mới cần lấy max theo hàng rồi theo cột, như bài 239.", "<b>Estimate the work first</b>, before optimising. Only for very large blocks take the maximum by rows and then by columns, as in problem 239."], { R: answer });
    return { answer, steps, G, n, m };
  },

  draw(st, g, { G, n, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const on = st.i !== undefined, inn = (r, c) => on && r >= st.i && r < st.i + 3 && c >= st.j && c < st.j + 3, top = on ? Math.max(...G.slice(st.i, st.i + 3).flatMap((q) => q.slice(st.j, st.j + 3))) : -1;
    note("gl", ["lưới ban đầu", "the grid"], { size: 13.5 });
    const T = table("g", G.map((q) => q.map(String)), (v, r, c) => (!inn(r, c) ? "g0" : st.cut ? "g3" : +v === top ? "g2#" : "g1"), { max: 44, h: 36, top: G.map((_, j) => String(j)), side: G.map((_, i) => String(i)), sw: 20 });
    if (on) g.box("win", T.X(st.j + 1), T.Y(st.i + 1), 3 * T.c, 3 * T.h, { t: "", r: 8, c: st.cut ? "g3" : "g1", fill: "none", on: true, layer: 2 });
    y += 8; note("rl", ["kết quả", "the result"], { size: 13.5 });
    table("r", st.R.map((q) => q.map(String)), (v, r, c) => (v === "" ? "line" : on && !st.cut && r === st.i && c === st.j ? "g2#" : st.done ? "g2#" : "g2"), { max: 44, h: 36, top: st.R.map((_, j) => String(j)), side: st.R.map((_, i) => String(i)), sw: 20 });
    g.text("floor", 0, y, "");
  },
};
