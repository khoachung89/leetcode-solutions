const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 54, Spiral Matrix. A frame of four boundaries closes in on the matrix while each lap reads the top row, right column, bottom row and left column in its own colour. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a spiral traversal visualizer.",
  samples: {
    main: { name: ["Ma trận 3×4", "3×4 matrix"], input: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]] },
    square: { name: ["Ma trận 4×4", "4×4 matrix"], input: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]] },
    tall: { name: ["Lõi là một cột", "A column in the middle"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]]] },
  },
  random() {
    const m = 1 + Math.floor(Math.random() * 4), n = 1 + Math.floor(Math.random() * 4);
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(Math.random() * 30) + 1))];
  },
  code: [
    "while top <= bottom and left <= right:",
    ["    # hàng trên: trái sang phải", "    # top row: left to right"],
    "    for c in range(left, right + 1): add(top, c)",
    ["    # cột phải: từ trên xuống", "    # right column: downwards"],
    "    for r in range(top + 1, bottom + 1): add(r, right)",
    "    if top < bottom and left < right:",
    ["        # hàng dưới, rồi cột trái", "        # bottom row, then left column"],
    "        for c in range(right - 1, left - 1, -1): add(bottom, c)",
    "        for r in range(bottom - 1, top, -1): add(r, left)",
    "    top += 1; bottom -= 1; left += 1; right -= 1",
    "return result",
  ],

  record([matrix]) {
    const m = matrix.length, n = matrix[0].length, steps = [], show = (v) => String(v).replace("-", "−"), s = (x) => x === 1 ? "" : "s";
    const four = (t, b, l, r) => {
      const run = (from, to, d, f) => { const out = []; for (let k = from; d > 0 ? k <= to : k >= to; k += d) out.push(f(k)); return out; };
      return [run(l, r, 1, (c) => [t, c]), run(t + 1, b, 1, (q) => [q, r]), run(r - 1, l, -1, (c) => [b, c]), run(b - 1, t + 1, -1, (q) => [q, l])];
    };
    // The whole route, with and without the check that guards the last ring.
    const walk = (guard) => { const out = []; for (let t = 0, b = m - 1, l = 0, r = n - 1; t <= b && l <= r; t++, b--, l++, r--) four(t, b, l, r).forEach((cells, side) => { if (cells.length && (side < 2 || !guard || t < b && l < r)) out.push({ side, cells }); }); return out; };
    const whole = walk(true), naive = walk(false), flat = (p) => p.flatMap((x) => x.cells.map(([r, c]) => ({ v: matrix[r][c], side: x.side, id: r * n + c })));
    const seen = new Set(), repeated = flat(naive).map((x) => { const twice = seen.has(x.id); seen.add(x.id); return { ...x, twice }; }), extra = repeated.length - m * n;

    let passes = [], frame = [0, m - 1, 0, n - 1];
    const push = (part, title, text, more = {}) => steps.push({ part, title, text, passes: [...passes], out: flat(passes), frame: part === 2 ? [...frame] : undefined, ...more });
    const vals = (cells) => cells.map(([r, c]) => show(matrix[r][c])).join(", ");
    push(0, ["Đọc ma trận theo hình xoắn ốc", "Read the matrix in a spiral"], [`Ma trận ${m} hàng, ${n} cột. Bắt đầu ở góc trên trái, đi <b>theo chiều kim đồng hồ</b>, vào dần bên trong.`, `The matrix has ${m} row${s(m)} and ${n} column${s(n)}. Start at the top left corner and go <b>clockwise</b>, closing in on the middle.`]);
    push(0, ["Đường đi cần có", "The route we want"], [`Đọc đủ <b>${m * n}</b> số, mỗi số đúng một lần. Mỗi màu là một hướng đi.`, `Read ${m * n === 1 ? "the only number" : `all <b>${m * n}</b> numbers, each exactly once`}. Each colour is one direction.`], { passes: whole, out: flat(whole) });
    push(1, ["Đi tới đâu đánh dấu tới đó?", "Mark every cell on the way?"], [`Đi thẳng, gặp ô đã đánh dấu thì rẽ phải. Đúng, nhưng cần thêm <b>${m * n}</b> ô đánh dấu, tức là O(m·n) bộ nhớ, và phải kiểm tra <b>từng bước</b>.`, `Go straight and turn right at a marked cell. Correct, but it needs <b>${m * n}</b> extra mark${s(m * n)}, O(m·n) memory, and a check at <b>every step</b>.`], { marks: true, passes: whole.slice(0, 2), out: flat(whole.slice(0, 2)) });
    push(1, ["Bẫy: vòng cuối chỉ có một hàng", "Trap: a last ring that is one line"], extra ? [`Nếu vòng nào cũng đọc đủ bốn cạnh, vòng mỏng cuối cùng có ô bị <b>đọc ngược lại lần nữa</b>: ra ${repeated.length} số thay vì ${m * n}.`, `If every ring reads all four sides, part of the thin last ring is <b>read again backwards</b>: ${repeated.length} numbers come out instead of ${m * n}.`]
      : ["Ở ma trận này không sao. Nhưng nếu vòng cuối là một hàng hay một cột từ hai ô trở lên, hai cạnh sau sẽ <b>đọc lại</b> các ô vừa đọc.", "This matrix is safe. But if the last ring is a single row or column of two or more cells, the last two sides <b>read it again</b>."], { passes: naive, out: repeated, bad: extra > 0 });

    push(2, ["Bốn ranh giới làm khung", "Four boundaries make a frame"], ["<b>top, bottom, left, right</b> bao quanh phần chưa đọc. Mỗi vòng đọc sát khung, rồi cả bốn cùng lùi vào trong. Chỉ cần nhớ 4 con số.", "<b>top, bottom, left, right</b> surround the part not read yet. Each lap reads along the frame, then all four move inward. Just 4 numbers to remember."], { lines: [0] });
    const names = [["Hàng trên", "Top row"], ["Cột phải", "Right column"], ["Hàng dưới", "Bottom row"], ["Cột trái", "Left column"]], way = [["đi sang phải", "to the right"], ["đi xuống", "downwards"], ["đi sang trái", "to the left"], ["đi lên", "upwards"]], code = [[1, 2], [3, 4], [5, 6, 7], [5, 6, 8]];
    const why = [["Đọc cả hàng, từ left tới right.", "Read the whole row, from left to right."], ["Góc trên đã đọc rồi nên bắt đầu từ top + 1.", "The top corner is already read, so start at top + 1."], ["Góc phải đã đọc rồi nên bắt đầu từ right − 1.", "The right corner is already read, so start at right − 1."], ["Hai góc đã đọc rồi nên chỉ lấy các ô ở giữa.", "Both corners are already read, so take only the cells between."]];
    let ring = 0;
    for (; frame[0] <= frame[1] && frame[2] <= frame[3];) {
      const [t, b, l, r] = frame, sides = four(t, b, l, r), thick = t < b && l < r;
      ring++;
      sides.forEach((cells, side) => {
        if (side > 1 && !thick || !cells.length) return;
        passes = [...passes, { side, cells }];
        push(2, [`${names[side][0]}: ${way[side][0]}`, `${names[side][1]}: ${way[side][1]}`], [`${why[side][0]} Thêm <b>${vals(cells)}</b>.`, `${why[side][1]} Add <b>${vals(cells)}</b>.`], { now: passes.length - 1, lines: [0, ...code[side]] });
      });
      if (!thick) push(2, t === b ? l === r ? ["Chỉ có một ô: dừng ở đây", "A single cell: stop here"] : ["Chỉ có một hàng: bỏ hai cạnh sau", "A single row: skip the last two sides"] : ["Chỉ có một cột: bỏ hai cạnh sau", "A single column: skip the last two sides"], [`${t === b ? "top = bottom" : "left = right"}, nên hàng dưới và cột trái chính là những ô <b>vừa đọc xong</b>. Bỏ qua để không đọc trùng.`, `${t === b ? "top = bottom" : "left = right"}, so the bottom row and left column are the cells <b>just read</b>. Skip them to avoid repeats.`], { lines: [5] });
      frame = [t + 1, b - 1, l + 1, r - 1];
      const over = frame[0] > frame[1] || frame[2] > frame[3];
      push(2, over ? ["Khung đã rỗng", "The frame is empty"] : ["Thu khung vào một ô", "Close the frame by one cell"], over ? [`Sau khi thu khung, ${frame[0] > frame[1] ? "top đã vượt qua bottom" : "left đã vượt qua right"}. Không còn ô nào, vòng lặp dừng.`, `After closing in, ${frame[0] > frame[1] ? "top has passed bottom" : "left has passed right"}. No cell remains and the loop stops.`]
        : [`Vòng ngoài đã đọc hết. Bên trong còn lại một ma trận nhỏ hơn, <b>${frame[1] - frame[0] + 1}×${frame[3] - frame[2] + 1}</b>: làm y như cũ.`, `The outer ring is done. What remains is a smaller matrix, <b>${frame[1] - frame[0] + 1}×${frame[3] - frame[2] + 1}</b>: do the same again.`], { shrink: true, lines: over ? [9, 0] : [9] });
    }
    const answer = flat(passes).map((x) => x.v);
    if (answer.length !== m * n || new Set(flat(passes).map((x) => x.id)).size !== m * n) throw new Error("a cell is missing or repeated");
    push(3, ["Xong", "Done"], [`Đã đọc ${m * n} số sau <b>${ring}</b> vòng, không số nào bị trùng.`, `${m * n} number${s(m * n)} read in <b>${ring}</b> lap${s(ring)}, none of them twice.`], { lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô đọc đúng một lần: thời gian <b>O(m·n)</b>. Ngoài kết quả, chỉ cần bốn ranh giới: bộ nhớ thêm <b>O(1)</b>.", "Each cell is read once: <b>O(m·n)</b> time. Besides the output we keep only four boundaries: <b>O(1)</b> extra memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dùng <b>khung thu nhỏ dần</b> thay vì đánh dấu từng ô. Và luôn thử trường hợp vòng cuối chỉ có <b>một hàng hoặc một cột</b>.", "Use a <b>shrinking frame</b> instead of marking cells. And always test the case where the last ring is <b>one row or one column</b>."]);
    return { matrix, m, n, answer, steps, longest: repeated.length };
  },

  draw(st, g, { matrix, m, n, longest }) {
    const { W } = g, phone = W < 500, show = (v) => String(v).replace("-", "−"), edge = phone ? 80 : 110, c = Math.min(phone ? 52 : 62, (W - 2 * edge) / n, (phone ? 196 : 236) / m), x0 = W / 2 - n * c / 2, y0 = 34, X = (k) => x0 + (k + .5) * c, Y = (k) => y0 + (k + .5) * c, end = y0 + 4 * (phone ? 49 : 59);
    const hue = ["g0", "g1", "g2", "g3"], side = new Map(), marked = new Set(), size = c * .35, low = y0 + m * c;
    st.passes.forEach((p, k) => p.cells.forEach(([r, q]) => { if (side.has(r * n + q)) marked.add(r * n + q); else side.set(r * n + q, [p.side, k]); }));
    matrix.forEach((line, r) => line.forEach((v, q) => {
      const id = r * n + q, [d, k] = side.get(id) || [], hot = k !== undefined && k === st.now, twice = st.bad && marked.has(id);
      g.box("c" + id, X(q), Y(r), c - 5, c - 5, { t: show(v), size, bold: hot, c: twice ? "red" : d === undefined ? "line" : hue[d], fill: d === undefined ? "pane" : "tint", on: hot || twice, r: 4 });
      if (st.marks && d !== undefined) g.text("mk" + id, X(q) + c * .28, Y(r) - c * .29, "✓", { size: 14, c: "red", bold: true });
    }));
    // Each pass runs along the outer edge of its cells, so the numbers stay readable.
    if (!st.marks) st.passes.forEach(({ side: d, cells }, k) => {
      const [a, b] = [cells[0], cells.at(-1)], o = c * .39, e = c * .26, dx = [1, 0, -1, 0][d], dy = [0, 1, 0, -1][d], ox = [0, o, 0, -o][d], oy = [-o, 0, o, 0][d];
      g.line("p" + k, X(a[1]) + ox - dx * e, Y(a[0]) + oy - dy * e, X(b[1]) + ox + dx * e, Y(b[0]) + oy + dy * e, { arrow: true, c: st.bad && k === st.passes.length - 1 ? "red" : hue[d], w: k === st.now ? 4 : 2.5, layer: 2 });
    });
    if (st.frame && st.frame[0] <= st.frame[1] && st.frame[2] <= st.frame[3]) {
      const [t, b, l, r] = st.frame, big = phone ? 14 : 16;
      g.box("frame", (X(l) + X(r)) / 2, (Y(t) + Y(b)) / 2, (r - l + 1) * c + 1, (b - t + 1) * c + 1, { c: "ink", on: true, fill: "none", r: 5, layer: 2 });
      g.text("ft", x0 - 8, Y(t), `top = ${t}`, { a: "end", size: big, c: "ink", bold: true });
      g.text("fb", x0 + n * c + 8, Y(b), `bottom = ${b}`, { a: "start", size: big, c: "ink", bold: true });
      g.text("fl", X(l), y0 - 14, `left = ${l}`, { size: big, c: "ink", bold: true });
      g.text("fr", X(r), low + 15, `right = ${r}`, { size: big, c: "ink", bold: true });
    }
    // The numbers read so far, in the colour of the pass that read them.
    const pitch = phone ? 34 : 46, per = Math.min(Math.floor((W - 4) / pitch), Math.max(1, longest)), oy = low + (phone ? 70 : 76), rows = Math.ceil(longest / per);
    g.text("ot", W / 2, oy - 24, "result", { size: 16, bold: true, c: "ink" });
    st.out.forEach((x, k) => {
      const r = Math.floor(k / per), wide = Math.min(per, longest - r * per);
      g.box((x.twice ? "again" : "o") + x.id, W / 2 + (k % per - (wide - 1) / 2) * pitch, oy + 8 + r * pitch, pitch - 4, pitch - 6, { t: show(x.v), size: phone ? 15 : 19, c: x.twice ? "red" : hue[x.side], fill: x.twice ? "solid" : "tint", bold: x.twice, r: 4, from: [X(x.id % n), Y(Math.floor(x.id / n))] });
    });
    if (st.bad) g.text("bt", W / 2, oy + 8 + rows * pitch, ["ô đỏ đặc: số bị đọc lần hai", "solid red: read a second time"], { size: phone ? 14 : 16, c: "red", bold: true });
    g.text("floor", 0, oy + 8 + rows * pitch, "");
  },
};
