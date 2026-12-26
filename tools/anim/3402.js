const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3402, Minimum Operations to Make Columns Strictly Increasing. Each column stands alone. Going down it, raise a cell to the smallest legal value, one more than the final value above it. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 3 to 4 rows and 2 to 3 columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 2], [1, 5], [3, 4], [0, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 2, 1], [2, 1, 0], [1, 2, 3]]] },
    ex1: { name: ["Đã tăng sẵn", "Already increasing"], input: [[[1, 4], [2, 7], [3, 9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 3); return [arr(r(3, n > 2 ? 3 : 4), () => arr(n, () => r(0, 9)))];
  },
  code: [
    "ops = 0",
    "for c in range(len(grid[0])):",
    "    prev = grid[0][c]",
    "    for r in range(1, len(grid)):",
    "        need = max(grid[r][c], prev + 1)",
    "        ops += need - grid[r][c]",
    "        prev = need",
    "return ops",
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, cur = G.map((r) => [...r]), copy = () => cur.map((r) => [...r]), S = []; let ops = 0;
    for (let c = 0; c < n; c++) { let prev = G[0][c]; if (m > 1) S.push({ c, r: 0, v: prev, M: copy(), ops, k: S.length }); for (let r = 1; r < m; r++) { const need = Math.max(G[r][c], prev + 1), add = need - G[r][c], up = prev; ops += add; cur[r][c] = need; prev = need; S.push({ c, r, v: G[r][c], need, add, up, M: copy(), ops }); } }
    const answer = ops, F = copy(); let plain = 0, wrong = 0; for (let c = 0; c < n; c++) for (let r = 1; r < m; r++) { let top = 0; for (let q = 0; q <= r; q++) top = Math.max(top, G[q][c] + r - q); plain += top - G[r][c]; wrong += Math.max(0, G[r - 1][c] + 1 - G[r][c]); }
    if (plain !== answer) throw new Error("greedy differs from the closed form");
    const bad = G.map((row, r) => row.map((v, c) => (r ? Math.max(v, G[r - 1][c] + 1) : v))), T = (x) => (x === 1 ? "" : "s");
    push(0, ["Mọi cột phải tăng dần từ trên xuống", "Every column must increase downwards"], ["Mỗi lần được <b>tăng một ô lên 1</b>. Cần ít nhất bao nhiêu lần để mỗi ô <b>lớn hơn hẳn</b> ô ngay trên nó?", "One move <b>raises one cell by 1</b>. What is the least number of moves that makes each cell <b>strictly larger</b> than the one above?"], { M: G });
    push(0, [`Ít nhất ${num(answer)} lần`, `At least ${numE(answer)} move${T(answer)}`], [answer ? "Lưới sau khi tăng. Số nhỏ có dấu + là phần đã thêm vào ô." : "Mọi cột đã tăng dần sẵn, không phải làm gì.", answer ? "The grid after raising. The small numbers with + are what was added." : "Every column already increases, nothing to do."], { M: F });
    push(1, wrong === answer ? ["So với số ban đầu ở trên?", "Compare with the original above?"] : [`So với số ban đầu ở trên: ra ${num(wrong)}, sai`, `Comparing with the original above gives ${numE(wrong)}, wrong`], wrong === answer ? ["Dễ sai: ô trên có thể <b>đã được tăng</b>. Phải so với giá trị <b>mới</b> của nó.", "Risky: the cell above may <b>have been raised</b>. Compare with its <b>new</b> value."] : ["Ô trên <b>cũng vừa được tăng</b>, nên sửa kiểu này xong cột vẫn hỏng ở các ô đỏ.", "The cell above <b>has just been raised too</b>, so the columns are still broken at the red cells."], wrong === answer ? { M: G } : { M: bad, bad: 1 });
    push(1, ["Từng cột riêng, đi từ trên xuống", "One column at a time, top to bottom"], ["Ô đầu cột giữ nguyên. Mỗi ô sau lấy giá trị <b>nhỏ nhất hợp lệ</b>: max(chính nó, ô trên + 1). Vừa rẻ nhất, vừa dễ nhất cho ô dưới.", "The top cell stays. Each later cell takes the <b>smallest legal value</b>: max(itself, above + 1). It is the cheapest, and the easiest on the cell below."], { M: G });
    if (!S.length) push(2, ["Chỉ có một hàng", "There is only one row"], ["Không có ô nào nằm dưới ô khác.", "No cell lies below another."], { M: G, ops: 0, lines: [0, 1, 2] });
    S.forEach((q, k) => push(2, q.r === 0 ? [`Cột ${q.c}: giữ nguyên ${num(q.v)} ở đầu`, `Column ${q.c}: keep ${numE(q.v)} on top`] : q.add ? [`${num(q.v)} → ${num(q.need)}: thêm ${num(q.add)}`, `${numE(q.v)} → ${numE(q.need)}: add ${numE(q.add)}`] : [`${num(q.v)} > ${num(q.up)}: giữ nguyên`, `${numE(q.v)} > ${numE(q.up)}: keep it`], q.r === 0 ? ["Phía trên không có gì ràng buộc, tăng nó chỉ thêm tốn.", "Nothing above constrains it, and raising it would only cost more."] : q.add ? [`Ô trên đang là ${num(q.up)}, nên cần ít nhất ${num(q.up + 1)}. Tổng: <b>${num(q.ops)}</b>.`, `The cell above is now ${numE(q.up)}, so at least ${numE(q.up + 1)} is needed. Total: <b>${numE(q.ops)}</b>.`] : [`Đã lớn hơn ô trên, không tốn lần nào. Tổng vẫn là ${num(q.ops)}.`, `Already larger than the cell above, no cost. The total stays ${numE(q.ops)}.`], { M: q.M, now: [q.r, q.c], ops: q.ops, lines: q.r ? [3, 4, 5, 6] : k ? [1, 2] : [0, 1, 2] }));
    end([`Cần ít nhất <b>${num(answer)}</b> lần tăng.`, `At least <b>${numE(answer)}</b> move${T(answer)} needed.`], ["Mỗi ô xem đúng một lần: <b>O(m × n)</b> thời gian, O(1) bộ nhớ.", "Each cell is looked at once: <b>O(m × n)</b> time, O(1) memory."], ["Chỉ được tăng và mỗi ô chỉ phụ thuộc ô trước? Tham lam: luôn lấy giá trị <b>nhỏ nhất hợp lệ</b>. Giống bài 1827.", "Only raising allowed, and each cell depends on the one before? Be greedy: always take the <b>smallest legal value</b>. Like problem 1827."], { M: F, lines: [7] });
    return { answer, steps, G };
  },

  draw(st, g, { G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const now = st.now, broken = (i, j) => st.bad && i > 0 && st.M[i][j] <= st.M[i - 1][j];
    const T = table("g", st.M, (v, i, j) => (broken(i, j) ? "red!" : now && now[0] === i && now[1] === j ? (v > G[i][j] ? "g1!" : "g2#") : now && now[1] === j && now[0] === i + 1 ? "g3!" : v > G[i][j] ? "g1" : "g0"), { max: 84, h: 46, size: 19, top: G[0].map((_, j) => [`cột ${j}`, `col ${j}`]) });
    st.M.forEach((r, i) => r.forEach((v, j) => { if (v > G[i][j]) g.text("u" + i + "_" + j, T.X(j) + T.c / 2 - 18, T.Y(i) - 9, "+" + (v - G[i][j]), { size: 12.5, bold: true, c: broken(i, j) ? "red" : "g1" }); }));
    if (st.ops !== undefined && !st.done) note("o", [`số lần tăng: ${st.ops}`, `moves so far: ${st.ops}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
