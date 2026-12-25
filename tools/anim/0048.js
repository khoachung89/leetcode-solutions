const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 48, Rotate Image. The cells of a square matrix swap across the main diagonal, then each row is mirrored, and the two flips add up to a quarter turn clockwise without a second matrix. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a matrix transpose and mirror visualizer.",
  samples: {
    main: { name: ["Ma trận 3×3", "3×3 matrix"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
    four: { name: ["Ma trận 4×4", "4×4 matrix"], input: [[[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]] },
    two: { name: ["Ma trận 2×2", "2×2 matrix"], input: [[[1, 2], [3, 4]]] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => Array.from({ length: n }, () => Math.floor(Math.random() * 30) + 1))];
  },
  code: [
    "n = len(matrix)",
    ["# 1. Lật qua đường chéo chính", "# 1. Flip across the main diagonal"],
    "for i in range(n):",
    "    for j in range(i + 1, n):",
    "        matrix[i][j], matrix[j][i] = \\",
    "            matrix[j][i], matrix[i][j]",
    ["# 2. Lật từng hàng, trái sang phải", "# 2. Mirror each row, left to right"],
    "for row in matrix:",
    "    row.reverse()",
  ],

  record([matrix]) {
    const n = matrix.length, steps = [], show = (v) => String(v).replace("-", "−"), s = (x) => x === 1 ? "" : "s", last = n - 1;
    const val = matrix.flat(), goal = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => (last - c) * n + r));
    // m[r][c] is the id of the card there; its value is val[id], its first place is (id / n, id % n).
    const m = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => r * n + c));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, m: m.map((r) => [...r]), goal: true, ...extra });
    const row = (ids) => ids.map((x) => show(val[x])).join(", ");

    push(0, ["Xoay ma trận một góc 90 độ", "Turn the matrix by 90 degrees"], [`Cho ma trận vuông ${n}×${n}. Xoay nó <b>90 độ theo chiều kim đồng hồ</b>, ngay trong chính ma trận đó.`, `Given a square ${n}×${n} matrix, turn it <b>90 degrees clockwise</b>, inside the matrix itself.`], { goal: false });
    push(0, ["Hàng trên thành cột phải", "The top row becomes the right column"], n > 1 ? [`Bên phải là kết quả cần có. Hàng trên cùng <b>${row(m[0])}</b> đứng dọc xuống ở cột phải. Mỗi màu là một hàng ban đầu.`, `On the right is the goal. The top row <b>${row(m[0])}</b> now runs down the right column. Each colour is one original row.`] : ["Chỉ có một ô, nên xoay xong vẫn như cũ.", "There is only one cell, so turning it changes nothing."]);

    push(1, ["Chép sang ma trận thứ hai?", "Copy into a second matrix?"], [`Dễ nhất, nhưng tốn thêm <b>${n * n}</b> ô nhớ, tức là O(n²). Đề bài <b>cấm</b> tạo ma trận khác.`, `The easiest way, but it takes <b>${n * n}</b> more cell${s(n * n)}, O(n²) memory. The problem <b>forbids</b> a second matrix.`]);
    if (n > 1) {
      const w = matrix.map((r) => [...r]), lost = [], hit = [];
      const write = (j) => { lost.push(w[j][last]); w[j][last] = w[0][j]; hit.push([j, last]); };
      write(0);
      push(1, ["Ghi thẳng vào chỗ mới?", "Write straight to the new place?"], [`Đưa ${show(val[0])} tới góc trên bên phải: nó <b>đè lên ${show(lost[0])}</b>, và ${show(lost[0])} mất luôn.`, `Move ${show(val[0])} to the top right corner: it <b>overwrites ${show(lost[0])}</b>, and ${show(lost[0])} is gone.`], { w: w.map((r) => [...r]), hit: [...hit], lost: [...lost], go: [0, last] });
      for (let j = 1; j < n; j++) write(j);
      push(1, ["Mất dữ liệu", "Data is lost"], [`Đưa hết hàng trên sang cột phải thì ${lost.map(show).join(", ")} đã mất. Góc dưới phải cần ${show(matrix[0][last])}, nhưng lúc đó chỗ lấy đã bị ghi đè nên nhận <b>${show(w[last][last])}</b>.`, `After moving the whole top row, ${lost.map(show).join(", ")} are gone. The bottom right corner needs ${show(matrix[0][last])}, but its source was overwritten, so it gets <b>${show(w[last][last])}</b>.`], { w, hit, lost });
    } else push(1, ["Ghi thẳng vào chỗ mới?", "Write straight to the new place?"], ["Một ô thì không sao. Với ma trận lớn hơn, số được ghi sẽ <b>đè mất</b> số đang ở đó.", "Fine for one cell. In a larger matrix the number written <b>overwrites</b> the one already there."]);

    push(2, ["Xoay = hai lần lật", "One turn = two flips"], ["Lật qua <b>đường chéo</b>, rồi lật <b>trái sang phải</b>. Mỗi lần lật chỉ là đổi chỗ từng cặp, nên không số nào bị mất.", "Flip across the <b>diagonal</b>, then flip <b>left to right</b>. Each flip only swaps pairs, so no number is lost."], { diag: true, axis: true, lines: [1, 6] });
    const swap = (r, c, q, d) => { [m[r][c], m[q][d]] = [m[q][d], m[r][c]]; };
    push(2, ["Lật 1: qua đường chéo", "Flip 1: across the diagonal"], n > 1 ? ["Ô (hàng i, cột j) đổi chỗ với ô (hàng j, cột i). Các ô <b>trên đường chéo đứng yên</b>.", "Cell (row i, column j) swaps with cell (row j, column i). Cells <b>on the diagonal stay</b>."] : ["Ô duy nhất nằm trên đường chéo nên đứng yên. Vòng lặp trong không chạy.", "The only cell is on the diagonal and stays. The inner loop never runs."], { diag: true, still: m.map((_, k) => [k, k]), lines: [0, 1, 2, 3] });
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = val[m[i][j]], b = val[m[j][i]];
      swap(i, j, j, i);
      push(2, [`Đổi ${show(a)} và ${show(b)}`, `Swap ${show(a)} and ${show(b)}`], i === 0 && j === 1 ? [`Ô (${i}, ${j}) và ô (${j}, ${i}) đối xứng qua đường chéo. Chỉ xét <b>j &gt; i</b>, vì đổi hai lần thì lại về như cũ.`, `Cells (${i}, ${j}) and (${j}, ${i}) mirror each other. Only <b>j &gt; i</b> is visited, since swapping twice would undo it.`] : [`Ô (${i}, ${j}) đổi với ô (${j}, ${i}).`, `Cell (${i}, ${j}) swaps with cell (${j}, ${i}).`], { diag: true, hot: [[i, j], [j, i]], lines: [2, 3, 4, 5] });
    }
    push(2, ["Hàng đã thành cột", "Rows are now columns"], n > 1 ? [`Hàng đầu cũ <b>${row(m.map((r) => r[0]))}</b> giờ là cột trái. Đích cần nó ở cột <b>phải</b>, nên còn một lần lật nữa.`, `The old top row <b>${row(m.map((r) => r[0]))}</b> is now the left column. The goal needs it on the <b>right</b>, so one more flip.`] : ["Một ô thì hàng cũng là cột.", "With one cell, the row is the column."], { diag: true, col: 0 });
    for (let i = 0; i < n; i++) {
      const before = row(m[i]);
      m[i].reverse();
      push(2, [`Lật 2: đảo hàng ${i}`, `Flip 2: reverse row ${i}`], n > 1 ? [`${before} thành <b>${row(m[i])}</b>. ${i === last ? "Hàng cuối cùng cũng khớp với đích." : "Hàng này đã khớp với đích."}`, `${before} becomes <b>${row(m[i])}</b>. ${i === last ? "The last row matches the goal too." : "This row now matches the goal."}`] : ["Hàng chỉ có một số, đảo lại vẫn thế.", "The row holds one number, so nothing changes."], { axis: true, hot: m[i].map((_, c) => [i, c]), ok: i, lines: [6, 7, 8] });
    }
    if (String(m) !== String(goal)) throw new Error("two flips differ from the turn");
    push(3, ["Xong", "Done"], n > 1 ? [`Hàng đầu cũ <b>${row(m.map((r) => r[last]))}</b> đã nằm ở cột phải, đọc từ trên xuống. Giống hệt đích.`, `The old top row <b>${row(m.map((r) => r[last]))}</b> is the right column, read downwards. It matches the goal exactly.`] : ["Ma trận một ô, xoay xong vẫn vậy.", "A one-cell matrix stays the same."], { ok: last, col: last });
    push(3, ["Vì sao đúng?", "Why it works"], ["Lật 1: (i, j) tới <b>(j, i)</b>. Lật 2: cột i thành cột n − 1 − i, tức là <b>(j, n − 1 − i)</b>. Đó chính là chỗ mới khi xoay 90 độ.", "Flip 1: (i, j) goes to <b>(j, i)</b>. Flip 2: column i becomes n − 1 − i, giving <b>(j, n − 1 − i)</b>. That is exactly where a 90 degree turn sends it."], { ok: last });
    push(3, ["Chi phí và điều nên nhớ", "Cost and what to remember"], ["Mỗi ô chỉ đổi chỗ vài lần: thời gian O(n²), bộ nhớ thêm <b>O(1)</b>. Muốn xoay ngược chiều kim đồng hồ: đảo các hàng trước, rồi lật qua đường chéo.", "Each cell moves only a few times: O(n²) time, <b>O(1)</b> extra memory. To turn counter-clockwise: reverse the rows first, then flip across the diagonal."], { ok: last });
    return { n, val, target: goal, answer: m.map((r) => r.map((x) => val[x])), steps };
  },

  draw(st, g, { n, val, target }) {
    const { W } = g, phone = W < 500, show = (v) => String(v).replace("-", "−"), hue = (id) => "g" + Math.floor(id / n) % 5;
    const c = phone ? Math.min(66, 192 / n) : Math.min(84, 270 / n), d = phone ? Math.min(38, 112 / n) : Math.min(60, 190 / n), space = phone ? 16 : 110, lab = 20;
    const total = lab + c * n + space + d * n, x0 = (W - total) / 2 + lab, y0 = 62, X = (k) => x0 + (k + .5) * c, Y = (k) => y0 + (k + .5) * c, gx = x0 + c * n + space, gy = y0 + (c - d) * n / 2;
    g.text("mt", x0 + c * n / 2, 14, "matrix", { size: 16, bold: true, c: "ink" });
    for (let k = 0; k < n; k++) {
      g.text("cl" + k, X(k), y0 - 14, `${k}`, { size: 14 });
      g.text("rl" + k, x0 - 13, Y(k), `${k}`, { size: 14 });
    }
    const has = (list, r, q) => list?.some(([a, b]) => a === r && b === q);
    if (st.w) st.w.forEach((line, r) => line.forEach((v, q) => { const bad = has(st.hit, r, q); g.box(`w${r}-${q}`, X(q), Y(r), c - 8, c - 8, { t: show(v), size: c * .42, c: bad ? "red" : hue(r * n + q), fill: "tint", on: bad }); }));
    else st.m.forEach((line, r) => line.forEach((id, q) => {
      const hot = has(st.hot, r, q), still = has(st.still, r, q), ok = st.ok >= r;
      g.box("v" + id, X(q), Y(r), c - 8, c - 8, { t: show(val[id]), size: c * .42, bold: hot || still, c: hot && !ok ? "red" : hue(id), fill: "tint", on: hot || still || q === st.col || st.diag && r === q && st.col === undefined });
      if (ok && q === n - 1) g.text("ok" + r, x0 + c * n + (phone ? 7 : 14), Y(r), "✓", { size: phone ? 15 : 20, bold: true, c: "g2" });
    }));
    const low = y0 + c * n;
    if (st.diag) g.line("diag", x0 - 4, y0 - 4, low - y0 + x0 + 12, low + 12, { c: "ink", w: 3 });
    if (st.axis) g.line("axis", x0 + c * n / 2, y0 - 2, x0 + c * n / 2, low + 14, { c: "ink", w: 3 });
    if (st.go) g.line("go", X(0) + 4, y0 - 29, X(st.go[1]) - 4, y0 - 29, { arrow: true, c: "red", w: 3 });
    if (st.goal) {
      g.text("gt", gx + d * n / 2, gy - 14, ["đích", "goal"], { size: 16, bold: true, c: "ink" });
      target.forEach((line, r) => line.forEach((id, q) => g.box(`t${r}-${q}`, gx + (q + .5) * d, gy + (r + .5) * d, d - 3, d - 3, { t: show(val[id]), size: Math.max(13, d * .4), c: hue(id), fill: "tint", r: 4 })));
    }
    if (st.lost) {
      g.text("lt", x0 - 14, low + 30, ["đã mất:", "lost:"], { a: "start", size: 16, c: "red", bold: true });
      st.lost.forEach((v, k) => g.box("l" + k, x0 + 72 + k * 46, low + 30, 38, 34, { t: show(v), size: 16, c: "red", dash: true, fill: "none", ink: "red" }));
    } else {
      const words = st.diag && st.axis ? ["hai vạch đậm: đường chéo và trục giữa", "bold lines: the diagonal and the middle axis"] : st.diag ? ["vạch đậm: đường chéo chính", "bold line: the main diagonal"] : st.axis ? ["vạch đậm: trục giữa để lật", "bold line: the middle axis of the flip"] : ["mỗi màu là một hàng ban đầu", "each colour is one original row"];
      g.text("nt", W / 2, low + 30, words, { size: phone ? 15 : 16 });
    }
    g.text("floor", 0, low + 38, "");
  },
};
