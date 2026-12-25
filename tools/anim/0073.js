const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 73, Set Matrix Zeroes. Every zero sends two arrows to the first row and first column, which serve as a notebook, and then each inner cell reads its two notes to decide whether it turns into 0. Viewers play, pause, step or scrub, switch language, change speed and try random matrices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3, 4], [5, 0, 7, 8], [9, 8, 7, 6], [3, 4, 5, 0]]] },
    first: { name: ["Số 0 ở hàng đầu", "Zeros in the first row"], input: [[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]] },
    col: { name: ["Số 0 ở cột đầu", "A zero in the first column"], input: [[[1, 2, 3], [0, 5, 6], [7, 8, 0]]] },
  },
  random() {
    const m = 3 + Math.floor(Math.random() * 2), n = 3 + Math.floor(Math.random() * 3);
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => Math.random() < .15 ? 0 : 1 + Math.floor(Math.random() * 9)))];
  },
  code: [
    "row0 = any(matrix[0][j] == 0 for j in range(n))",
    "col0 = any(matrix[i][0] == 0 for i in range(m))",
    ["for i in range(1, m):  # ghi chú", "for i in range(1, m):  # take notes"],
    "    for j in range(1, n):",
    "        if matrix[i][j] == 0:",
    "            matrix[i][0] = matrix[0][j] = 0",
    ["for i in range(1, m):  # đọc ghi chú", "for i in range(1, m):  # read the notes"],
    "    for j in range(1, n):",
    "        if matrix[i][0] == 0 or matrix[0][j] == 0:",
    "            matrix[i][j] = 0",
    "if row0: matrix[0] = [0] * n",
    "if col0:",
    "    for i in range(m): matrix[i][0] = 0",
  ],

  record([matrix]) {
    const src = matrix.map((r) => [...r]), m = src.length, n = src[0].length, a = src.map((r) => [...r]), steps = [], s = (x) => x === 1 ? "" : "s";
    const zeros = [];
    src.forEach((r, i) => r.forEach((v, j) => { if (v === 0) zeros.push([i, j]); }));
    const right = src.map((r, i) => r.map((v, j) => r.includes(0) || src.some((q) => q[j] === 0) ? 0 : v));
    let row0 = null, col0 = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, grid: a.map((r) => [...r]), src, row0, col0, ...extra });

    push(0, ["Số 0 xóa cả hàng lẫn cột", "A zero wipes its row and column"], [`Ô nào bằng 0 thì <b>cả hàng và cả cột</b> của nó phải thành 0. Ở đây có <b>${zeros.length}</b> số 0 lúc đầu.`, `Wherever a cell is 0, its <b>whole row and whole column</b> must become 0. Here we start with <b>${zeros.length}</b> zero${s(zeros.length)}.`], { hot: zeros });
    const cleared = right.flat().filter((v) => v === 0).length;
    push(0, ["Kết quả cần có", "What we want"], [`Sau cùng có <b>${cleared}</b> ô bằng 0. Phải sửa <b>ngay trong ma trận</b>, và đề đố ta chỉ dùng thêm O(1) bộ nhớ.`, `In the end <b>${cleared}</b> cell${s(cleared)} ${cleared === 1 ? "is" : "are"} 0. We must work <b>in place</b>, and the challenge is to use only O(1) extra memory.`], { grid: right, wiped: right.map((r) => r.map((v) => v === 0)), hot: zeros });

    // Clearing while scanning: use this matrix when it goes wrong here, else a small one.
    const naive = (g) => {
      const b = g.map((r) => [...r]);
      let one = null;
      for (let i = 0; i < b.length; i++) for (let j = 0; j < b[0].length; j++) if (b[i][j] === 0) {
        for (let k = 0; k < b[0].length; k++) b[i][k] = 0;
        for (let k = 0; k < b.length; k++) b[k][j] = 0;
        one = one || { at: [i, j], grid: b.map((r) => [...r]) };
      }
      return { b, one };
    };
    let toy = src, good = right, own = true, run = naive(src);
    if (run.b.every((r, i) => r.every((v, j) => v === right[i][j]))) { toy = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]; good = [[1, 0, 1], [0, 0, 0], [1, 0, 1]]; own = false; run = naive(toy); }
    const wrong = [];
    run.b.forEach((r, i) => r.forEach((v, j) => { if (v !== good[i][j]) wrong.push([i, j]); }));
    push(1, ["Gặp 0 là xóa ngay?", "Clear as soon as we see a 0?"], [`${own ? "" : "Thử với một ma trận nhỏ. "}Gặp số 0 ở hàng ${run.one.at[0]}, cột ${run.one.at[1]}, xóa luôn hàng và cột đó. Nhưng giờ các số 0 <b>mới</b> trông y hệt số 0 <b>gốc</b>.`, `${own ? "" : "Try a small matrix. "}At the 0 in row ${run.one.at[0]}, column ${run.one.at[1]}, clear that row and column. But now the <b>new</b> zeros look just like the <b>original</b> ones.`], { grid: run.one.grid, src: toy, plain: true, wiped: run.one.grid.map((r, i) => r.map((v, j) => i === run.one.at[0] || j === run.one.at[1])), hot: [run.one.at] });
    push(1, ["Số 0 mới lan tiếp", "New zeros keep spreading"], [`Quét tiếp, ta gặp số 0 mới và lại xóa. Kết thúc có <b>${wrong.length}</b> ô bị xóa oan.`, `As the scan goes on, it meets new zeros and clears again. In the end <b>${wrong.length}</b> cell${s(wrong.length)} ${wrong.length === 1 ? "was" : "were"} wiped by mistake.`], { grid: run.b, src: toy, plain: true, wiped: run.b.map((r) => r.map((v) => v === 0)), wrong });
    push(1, ["Ghi ra ngoài thì tốn chỗ", "Notes on the side cost memory"], [`Phải <b>ghi lại trước, xóa sau</b>. Dùng hai danh sách riêng cho hàng và cột thì đúng, nhưng tốn thêm ${m} + ${n} = <b>${m + n}</b> ô nhớ, tức O(m + n).`, `So <b>note first, clear later</b>. Two separate lists for rows and columns work, but take ${m} + ${n} = <b>${m + n}</b> extra cells, that is O(m + n).`], { lists: true, hot: zeros });

    push(2, ["Dùng hàng 0 và cột 0 làm sổ", "Row 0 and column 0 as the notebook"], ["Ô đầu mỗi hàng ghi: “hàng này phải xóa”. Ô đầu mỗi cột ghi: “cột này phải xóa”. Sổ nằm ngay trong ma trận, <b>không tốn thêm chỗ</b>.", "The first cell of a row notes “clear this row”. The first cell of a column notes “clear this column”. The notebook is inside the matrix, so it <b>costs nothing</b>."], { book: true });
    row0 = src[0].includes(0); col0 = src.some((r) => r[0] === 0);
    push(2, ["Nhớ số phận của chính cuốn sổ", "First save the notebook's own fate"], [`Sắp ghi đè lên hàng 0 và cột 0, nên trước hết nhớ xem chúng <b>vốn có số 0 không</b>: hàng 0 ${row0 ? "có" : "không"}, cột 0 ${col0 ? "có" : "không"}.`, `We are about to write over row 0 and column 0, so first remember whether they <b>had a 0 of their own</b>: row 0 ${row0 ? "yes" : "no"}, column 0 ${col0 ? "yes" : "no"}.`], { book: true, flags: true, hot: zeros.filter(([i, j]) => !i || !j), lines: [0, 1] });
    const inner = zeros.filter(([i, j]) => i && j);
    let left = [...inner], first = true;
    if (!inner.length) push(2, m > 1 && n > 1 ? ["Bên trong không có số 0", "No zeros inside"] : ["Không có ô bên trong", "There is no inside"], ["Quét hết phần bên trong mà không gặp số 0 nào, nên không phải ghi thêm gì.", "The scan of the inner part finds no zero, so there is nothing to note."], { book: true, lines: [2, 3, 4] });
    while (left.length) {
      const now = first || left.length <= 2 || inner.length <= 5 ? left.splice(0, 1) : left.splice(0);
      for (const [i, j] of now) a[i][0] = a[0][j] = 0;
      const [i, j] = now[0];
      push(2, now.length > 1 ? [`Ghi nốt ${now.length} số 0 còn lại`, `Note the other ${now.length} zeros`] : [`Số 0 ở hàng ${i}, cột ${j}`, `Zero in row ${i}, column ${j}`], first ? ["Ghi 0 vào đầu hàng và đầu cột của nó. Có mất số cũ cũng không sao: hai ô đó <b>đằng nào cũng sẽ thành 0</b>.", "Write 0 at the head of its row and of its column. Losing the old numbers is fine: those two cells <b>will become 0 anyway</b>."] : now.length > 1 ? ["Mỗi số 0 ghi hai ghi chú, y như lần đầu.", "Each zero leaves two notes, just like the first one."] : [`Lại ghi hai ghi chú: ô đầu hàng ${i} và ô đầu cột ${j}.`, `Two more notes: the head of row ${i} and the head of column ${j}.`], { book: true, hot: now, notes: now.flatMap(([i, j]) => [[i, 0], [0, j]]), arrows: now.flatMap(([i, j]) => [[i, j, i, 0], [i, j, 0, j]]), lines: [2, 3, 4, 5] });
      first = false;
    }
    const wiped = a.map((r) => r.map(() => false)), copy = () => wiped.map((r) => [...r]);
    for (let i = 1; i < m && n > 1; i++) {
      const cut = [];
      for (let j = 1; j < n; j++) if (a[i][0] === 0 || a[0][j] === 0) { a[i][j] = 0; wiped[i][j] = true; cut.push(j); }
      const whole = a[i][0] === 0, cols = [...Array(n).keys()].filter((j) => j && a[0][j] === 0);
      push(2, [`Hàng ${i}: đọc ghi chú`, `Row ${i}: read the notes`], whole ? [`Đầu hàng ${i} ghi 0, nên <b>mọi ô</b> bên trong hàng này thành 0.`, `The head of row ${i} says 0, so <b>every</b> inner cell of this row becomes 0.`]
        : cut.length ? [`Đầu hàng không phải 0. Chỉ xóa ô có <b>đầu cột</b> bằng 0: cột ${cut.join(", ")}.`, `The row head is not 0. Clear only where the <b>column head</b> is 0: column${s(cut.length)} ${cut.join(", ")}.`]
        : ["Đầu hàng và mọi đầu cột đều khác 0, nên hàng này giữ nguyên.", "Neither the row head nor any column head is 0, so this row stays as it is."], { book: true, wiped: copy(), row: i, notes: whole ? [[i, 0]] : cols.map((j) => [0, j]), arrows: whole ? [[i, 0, i, n - 1]] : cols.map((j) => [0, j, i, j]), lines: [6, 7, 8, 9] });
    }
    if (row0) { a[0].fill(0); wiped[0].fill(true); }
    push(2, row0 ? ["Hàng 0: giờ mới xóa", "Row 0: clear it now"] : ["Hàng 0: giữ nguyên", "Row 0: leave it"], row0 ? ["Ta đã nhớ hàng 0 vốn có số 0. Phải đợi tới lúc này, vì xóa sớm thì các đầu cột đều thành 0 và <b>xóa oan mọi cột</b>.", "We remembered that row 0 had a 0. It had to wait: cleared earlier, every column head would be 0 and <b>every column would be wiped</b>."] : ["Hàng 0 vốn không có số 0, nên chỉ những ô đã bị ghi chú mới bằng 0. Đúng như cần.", "Row 0 had no 0 of its own, so only its noted cells are 0. Just as needed."], { wiped: copy(), row: 0, flags: "row", lines: [10] });
    if (col0) for (let i = 0; i < m; i++) { a[i][0] = 0; wiped[i][0] = true; }
    push(2, col0 ? ["Cột 0: xóa nốt", "Column 0: clear it too"] : ["Cột 0: giữ nguyên", "Column 0: leave it"], col0 ? ["Cột 0 cũng vốn có số 0, nên cả cột thành 0. Xong.", "Column 0 had a 0 of its own, so the whole column becomes 0. Done."] : ["Cột 0 vốn không có số 0. Không phải làm gì thêm.", "Column 0 had no 0 of its own. Nothing more to do."], { wiped: copy(), col: 0, flags: "col", lines: [11, 12] });
    if (JSON.stringify(a) !== JSON.stringify(right)) throw new Error("recorded run differs from the direct answer");
    const end = { wiped: a.map((r) => r.map((v) => v === 0)), hot: zeros };
    push(3, ["Xong: đúng những ô cần xóa", "Done: exactly the right cells"], [`<b>${cleared}</b> ô bằng 0, không ô nào bị xóa oan, vì ta chỉ xóa sau khi <b>đã ghi xong</b>.`, `<b>${cleared}</b> cell${s(cleared)} ${cleared === 1 ? "is" : "are"} 0 and nothing was wiped by mistake, because we cleared only after <b>all the notes were taken</b>.`], end);
    push(3, ["Chi phí", "Cost"], ["Quét ma trận hai lượt: thời gian <b>O(m·n)</b>. Chỉ thêm hai biến đúng/sai: bộ nhớ <b>O(1)</b>.", "Two passes over the matrix: <b>O(m·n)</b> time. Only two extra true/false variables: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi sửa tại chỗ, hãy <b>ghi trước, xóa sau</b>. Và tìm chỗ sẵn có để ghi: những ô mà giá trị cũ không còn cần nữa.", "When editing in place, <b>note first, clear later</b>. And look for free space to write in: cells whose old value is no longer needed."], end);
    return { m, n, src, answer: a, steps };
  },

  draw(st, g, { m: M, n: N }) {
    const { W } = g, phone = W < 500, show = (v) => String(v).replace("-", "−"), m = st.grid.length, n = st.grid[0].length;
    const side = W > 640, lab = 26, c = Math.min(side ? 66 : 48, (W - lab - 50) / Math.max(N, 3), (side ? 300 : 210) / Math.max(M, 3)), pw = side ? 230 : 0, all = lab + c * n + (side ? 80 + pw : 0);
    const x0 = (W - all) / 2 + lab, y0 = 34, X = (j) => x0 + (j + .5) * c, Y = (i) => y0 + (i + .5) * c;
    const has = (l, i, j) => l?.some(([p, q]) => p === i && q === j);
    if (st.book) {
      g.box("bookr", X((n - 1) / 2), Y(0), c * n + 4, c + 4, { c: "g0", fill: "tint", layer: 0, r: 10, on: true });
      g.box("bookc", X(0), Y((m - 1) / 2), c + 4, c * m + 4, { c: "g0", fill: "tint", layer: 0, r: 10, on: true });
    }
    for (let j = 0; j < n; j++) g.text("cx" + j, X(j), 16, String(j), { size: 14, c: st.col === j ? "red" : "soft", bold: st.col === j });
    for (let i = 0; i < m; i++) g.text("rx" + i, x0 - 15, Y(i), String(i), { size: 14, c: st.row === i ? "red" : "soft", bold: st.row === i });
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
      const hot = has(st.hot, i, j), note = has(st.notes, i, j), bad = has(st.wrong, i, j), w = st.wiped?.[i][j];
      g.box(`c${i},${j}`, X(j), Y(i), c - 7, c - 7, { t: show(st.grid[i][j]), size: c * .42, c: hot || bad ? "red" : note ? "g0" : w ? "g1" : "line", fill: hot || w || note || bad ? "tint" : "pane", on: hot || note || bad, bold: hot || note || w, dash: bad });
    }
    (st.arrows || []).forEach(([p, q, r, s], k) => {
      const dx = X(s) - X(q), dy = Y(r) - Y(p), len = Math.hypot(dx, dy) || 1, cut = c * .36 / len;
      if (len > 1) g.line("a" + k, X(q) + dx * cut, Y(p) + dy * cut, X(s) - dx * cut, Y(r) - dy * cut, { arrow: true, c: st.row !== undefined ? "g1" : "g0", w: 3, layer: 2, dim: len > c * 1.5 });
    });
    if (st.lists) {
      for (let j = 0; j < n; j++) g.box("lc" + j, X(j), y0 + m * c + 16, c - 7, 26, { t: st.src.some((r) => r[j] === 0) ? "✓" : "", size: 16, c: "g3", fill: "tint", r: 4 });
      for (let i = 0; i < m; i++) g.box("lr" + i, x0 + n * c + 16, Y(i), 26, c - 7, { t: st.src[i].includes(0) ? "✓" : "", size: 16, c: "g3", fill: "tint", r: 4 });
    }
    // Beside the matrix, or under it on a phone: how it looked at first, and the two saved answers.
    const mc = side ? 30 : Math.min(24, 88 / M, (W * .44) / N), px = side ? x0 + c * n + 80 : 6, py = side ? 30 : y0 + M * c + 56;
    const ow = mc * st.src[0].length, ox = side ? px : px + Math.max(8, (W * .42 - ow) / 2);
    g.text("ot", ox, py - 12, ["lúc đầu", "at first"], { a: "start", size: 14, bold: true, c: "ink" });
    st.src.forEach((r, i) => r.forEach((v, j) => g.box(`m${i},${j}`, ox + (j + .5) * mc, py + 4 + (i + .5) * mc, mc - 2, mc - 2, { t: show(v), size: Math.max(13, mc * .5), c: v === 0 ? "red" : "line", fill: v === 0 ? "tint" : "none", bold: v === 0, r: 3 })));
    const fx = side ? px : W * .5, fy = side ? py + Math.max(3, M) * mc + 40 : py + 12, fw = side ? pw : W * .5 - 6;
    if (st.part > 1) [["row0", ["hàng 0 vốn có 0?", "row 0 had a 0?"]], ["col0", ["cột 0 vốn có 0?", "column 0 had a 0?"]]].forEach(([k, words], r) => {
      const v = st[k], on = st.flags === true || st.flags === k.slice(0, 3);
      g.box("f" + k, fx + fw / 2, fy + r * 42, fw, 34, { c: on ? "red" : v === null ? "line" : "g2", fill: v === null ? "pane" : "tint", on });
      g.text("ft" + k, fx + 9, fy + r * 42, words, { a: "start", size: phone ? 13.5 : 16, c: "ink" });
      g.text("fv" + k, fx + fw - 9, fy + r * 42, v === null ? "?" : v ? ["có", "yes"] : ["không", "no"], { a: "end", size: phone ? 13.5 : 16, bold: true, c: v === null ? "soft" : "ink" });
    });
    g.text("floor", 0, y0 + M * c + (side ? 20 : 60 + M * mc - 6), "");
  },
};
