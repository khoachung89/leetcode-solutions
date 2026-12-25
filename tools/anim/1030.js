const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1030, Matrix Cells in Distance Order. Distances are small whole numbers, so drop the cells into buckets and read them in order. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a bucket sort visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 4, 1, 1] },
    corner: { name: ["Tâm ở góc", "Centre in a corner"], input: [2, 3, 1, 2] },
    row: { name: ["Một hàng", "A single row"], input: [1, 5, 0, 4] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), r = 2 + f(4), c = 2 + f(4); return [r, c, f(r), f(c)]; },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  code: [
    "buckets = [[] for _ in range(rows + cols - 1)]",
    "for r in range(rows):",
    "    for c in range(cols):",
    "        d = abs(r - rCenter) + abs(c - cCenter)",
    "        buckets[d].append([r, c])",
    "return all cells, bucket by bucket",
  ],

  record([rows, cols, rc, cc]) {
    const steps = [], B = Array.from({ length: rows + cols - 1 }, () => []), far = Math.max(rc, rows - 1 - rc) + Math.max(cc, cols - 1 - cc);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, upto: -1, num: false, ...extra });
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) B[Math.abs(r - rc) + Math.abs(c - cc)].push([r, c]);
    const answer = B.flat();
    // Reference check: every cell once, and distances never go down.
    const dist = answer.map(([r, c]) => Math.abs(r - rc) + Math.abs(c - cc));
    if (new Set(answer.map(String)).size !== rows * cols || dist.some((d, i) => i && d < dist[i - 1])) throw new Error("the cells are not in distance order");

    push(0, ["Liệt kê ô từ gần tới xa", "List the cells from near to far"], [`Khoảng cách tới ô tâm (${rc}, ${cc}) là <b>số bước đi ngang cộng số bước đi dọc</b>. Cùng khoảng cách thì thứ tự nào cũng được.`, `The distance to the centre (${rc}, ${cc}) is <b>steps across plus steps up or down</b>. Ties may come in any order.`]);
    push(0, ["Một thứ tự đúng", "One right order"], ["Số trong ô là thứ tự liệt kê.", "The number shows when each cell is listed."], { upto: far, num: true });
    push(1, ["Sắp xếp theo khoảng cách?", "Sort by distance?"], [`Đúng: <b>O(m log m)</b> với m = ${rows * cols} ô. Làm được nhanh hơn.`, `Right: <b>O(m log m)</b> for m = ${rows * cols} cells. We can do better.`]);
    push(1, ["Khoảng cách chỉ là số nguyên nhỏ", "Distances are small whole numbers"], [`Xa nhất cũng chỉ ${rows} + ${cols} − 2 = <b>${rows + cols - 2}</b>. Cho mỗi khoảng cách <b>một cái xô</b>, bỏ từng ô vào đúng xô.`, `At most ${rows} + ${cols} − 2 = <b>${rows + cols - 2}</b>. Give each distance <b>a bucket</b> and drop every cell into its own.`]);

    push(2, ["Tính khoảng cách của mọi ô", "Work out every distance"], ["Mỗi màu là một xô.", "Each colour is a bucket."], { all: true, lines: [0, 1, 2, 3, 4] });
    for (let d = 0; d <= far; d++) if (rows * cols < 200 || d === far) push(2, [`Đổ xô ${d}: ${B[d].length} ô`, `Empty bucket ${d}: ${B[d].length} cell${B[d].length === 1 ? "" : "s"}`], d ? [`Các ô cách tâm đúng ${d} bước.`, `The cells exactly ${d} step${d === 1 ? "" : "s"} away.`] : ["Chính là ô tâm.", "The centre itself."], { upto: d, now: d, lines: [5] });

    push(3, ["Xong", "Done"], [`Trả về cả ${rows * cols} ô theo thứ tự này.`, `Return all ${rows * cols} cells in this order.`], { upto: far, num: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô bỏ vào và lấy ra một lần: thời gian và bộ nhớ đều <b>O(m · n)</b>.", "Each cell goes in and out once: time and memory are both <b>O(m · n)</b>."], { upto: far, num: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khóa sắp xếp là <b>số nguyên nhỏ</b> thì dùng xô (bucket sort). Cách khác: BFS lan ra từ tâm cũng cho đúng thứ tự.", "When the sort key is a <b>small whole number</b>, use buckets. Alternatively, BFS from the centre gives this order too."], { upto: far, num: true });
    return { rows, cols, rc, cc, order: new Map(answer.map((x, i) => [String(x), i + 1])), answer, steps };
  },

  draw(st, g, { rows, cols, rc, cc, order }) {
    const { W } = g, p = Math.min(66, (W - 14) / Math.max(cols, 3), 330 / rows), s = p - Math.min(8, p * .16), X = (c) => W / 2 + (c - (cols - 1) / 2) * p, Y = (r) => 10 + s / 2 + r * p, C = ["g1", "g2", "g0", "g3", "g4"];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const d = Math.abs(r - rc) + Math.abs(c - cc), known = st.all || d <= st.upto, now = st.now === d, mid = !d, t = st.num ? String(order.get(`${r},${c}`)) : known ? String(d) : mid ? "★" : ""; g.box(`c${r}_${c}`, X(c), Y(r), s, s, { t, size: s * .44, c: known || mid ? C[d % 5] : "line", fill: known && !st.all || mid ? "tint" : "pane", on: now, dim: st.now !== undefined && d > st.upto && .5 }); }
    g.text("cap", W / 2, Y(rows - 1) + s / 2 + 18, st.num ? ["thứ tự liệt kê", "order in the list"] : ["khoảng cách tới tâm", "distance to the centre"], { size: 15, c: "soft" });
    g.text("floor", 0, Y(rows - 1) + s / 2 + 34, "");
  },
};
