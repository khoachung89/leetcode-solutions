const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1380, Lucky Numbers in a Matrix. Collect row minimums and column maximums, then intersect the two sets. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a matrix row and column scan visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 10, 4, 2], [9, 3, 8, 7], [15, 16, 17, 12]]] },
    corner: { name: ["Ở góc", "In a corner"], input: [[[3, 7, 8], [9, 11, 13], [15, 16, 17]]] },
    none: { name: ["Không có", "None"], input: [[[3, 1], [2, 4]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 2 + f(3), n = 2 + f(3), pool = Array.from({ length: m * n + 5 }, (_, i) => i + 1).sort(() => Math.random() - .5); return [Array.from({ length: m }, (_, i) => pool.slice(i * n, i * n + n))]; },
  code: [
    "row_mins = {min(row) for row in matrix}",
    "col_maxes = {max(col) for col in zip(*matrix)}",
    "return [v for v in row_mins if v in col_maxes]",
  ],

  record([M]) {
    const m = M.length, n = M[0].length, steps = [], rm = [], cm = [];
    // Reference answer: test every cell against its whole row and column.
    const plain = M.flatMap((r, i) => r.filter((v, j) => r.every((x) => x >= v) && M.every((q) => q[j] <= v)));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rm: [...rm], cm: [...cm], ...extra }), list = plain.length ? plain.join(", ") : "";

    push(0, ["Số may mắn trong ma trận", "Lucky numbers in a matrix"], ["Số vừa <b>nhỏ nhất hàng</b> của nó, vừa <b>lớn nhất cột</b> của nó. Các số đều khác nhau.", "A number that is both <b>the smallest in its row</b> and <b>the largest in its column</b>. All numbers differ."]);
    push(0, plain.length ? [`Ở đây là ${list}`, `Here it is ${list}`] : ["Ở đây không có số nào", "Here there is none"], plain.length ? ["Kiểm tra hàng và cột của nó xem.", "Check its row and its column."] : ["Trả về danh sách rỗng.", "Return an empty list."], { lucky: plain });
    push(1, ["Thử từng ô?", "Test every cell?"], [`Mỗi ô phải xem lại cả hàng lẫn cột: ${m * n} ô × ${m + n} số.`, `Each cell rereads its row and column: ${m * n} cells × ${m + n} numbers.`]);
    push(1, ["Gom hai tập hợp", "Gather two sets"], ["Tập các <b>số nhỏ nhất hàng</b> và tập các <b>số lớn nhất cột</b>. Số may mắn nằm trong <b>cả hai</b>.", "The set of <b>row minimums</b> and the set of <b>column maximums</b>. Lucky numbers lie in <b>both</b>."]);

    M.forEach((r, i) => { rm.push(Math.min(...r)); push(2, [`Hàng ${i}: nhỏ nhất ${rm[i]}`, `Row ${i}: smallest ${rm[i]}`], [r.join(", ") + ".", r.join(", ") + "."], { row: i, lines: [0] }); });
    for (let j = 0; j < n; j++) { const c = M.map((r) => r[j]); cm.push(Math.max(...c)); push(2, [`Cột ${j}: lớn nhất ${cm[j]}`, `Column ${j}: largest ${cm[j]}`], [c.join(", ") + ".", c.join(", ") + "."], { col: j, lines: [1] }); }
    const answer = rm.filter((v) => cm.includes(v));
    push(2, answer.length ? [`${answer.join(", ")} nằm trong cả hai`, `${answer.join(", ")} is in both`] : ["Không số nào nằm trong cả hai", "No number is in both"], [`{${rm.join(", ")}} và {${cm.join(", ")}}.`, `{${rm.join(", ")}} and {${cm.join(", ")}}.`], { lucky: answer, lines: [2] });
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from testing every cell");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { lucky: answer, lines: [2] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô đọc hai lần: thời gian <b>O(m · n)</b>, bộ nhớ <b>O(m + n)</b>.", "Each cell is read twice: <b>O(m · n)</b> time, <b>O(m + n)</b> memory."], { lucky: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Các số khác nhau nên <b>nhiều nhất một số</b> may mắn. Hai điều kiện độc lập thì tính riêng rồi <b>lấy giao</b>.", "With distinct numbers there is <b>at most one</b> lucky number. Compute independent conditions apart, then <b>intersect</b>."], { lucky: answer });
    return { M, m, n, answer, steps };
  },

  draw(st, g, { M, m, n }) {
    const { W } = g, p = Math.min(58, (W - 80) / n), s = p - 7, x0 = W / 2 - n / 2 * p, y0 = 12 + s / 2, X = (j) => x0 + j * p, Y = (i) => y0 + i * p;
    M.forEach((r, i) => r.forEach((v, j) => { const lit = st.row === i || st.col === j, a = st.rm[i] === v, b = st.cm[j] === v, ok = st.lucky?.includes(v), t = String(v); g.box(`c${i}_${j}`, X(j), Y(i), s, s, { t, size: Math.min(23, s * .46, (s - 4) / t.length * 1.7), c: ok ? "g2" : lit && st.row === i && a ? "g1" : lit && b && st.col === j ? "g3" : "g0", fill: ok || lit ? "tint" : "pane", on: ok || (st.row === i && a) || (st.col === j && b) }); }));
    const side = (key, x, y, v, c, now) => { const t = String(v), ok = st.lucky?.includes(v); g.box(key, x, y, s, s, { t, size: Math.min(20, s * .42, (s - 6) / t.length * 1.7), r: s / 2, c: ok ? "g2" : c, fill: "tint", on: now || ok }); };
    st.rm.forEach((v, i) => side("r" + i, X(n) + 14, Y(i), v, "g1", st.row === i)); st.cm.forEach((v, j) => side("m" + j, X(j), Y(m) + 14, v, "g3", st.col === j));
    if (st.rm.length) g.text("rl", X(n) + 14, Y(m) + 6, ["nhỏ nhất", "min"], { size: 13, c: "g1" });
    if (st.cm.length) g.text("cl", X(n) + 14, Y(m) + 24, ["lớn nhất", "max"], { size: 13, c: "g3" });
    g.text("floor", 0, Y(m) + s / 2 + 28, "");
  },
};
