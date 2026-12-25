const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 867, Transpose Matrix. Each column of the table becomes a row of the result. Viewers play, pause, step or scrub, switch language, change speed and try random tables. It reads like a matrix transpose visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3], [4, 5, 6]]] },
    square: { name: ["Bảng vuông", "A square table"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
    row: { name: ["Một hàng", "A single row"], input: [[[1, 2, 3, 4]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 2 + f(3), n = 2 + f(3); return [Array.from({ length: m }, () => Array.from({ length: n }, () => f(50)))]; },
  code: [
    "m, n = len(matrix), len(matrix[0])",
    "result = []",
    "for j in range(n):",
    "    result.append([matrix[i][j] for i in range(m)])",
    "return result",
  ],

  record([a]) {
    const m = a.length, n = a[0].length, show = (v) => String(v).replace("-", "−"), steps = [], result = [];
    // Reference answer: place every cell on its own.
    const plain = Array.from({ length: n }, () => []);
    a.forEach((row, i) => row.forEach((v, j) => { plain[j][i] = v; }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: result.length, ...extra });

    push(0, ["Lật bảng qua đường chéo", "Flip the table over its diagonal"], ["Hàng trở thành cột, cột trở thành hàng. Ô <b>(i, j)</b> chuyển sang ô <b>(j, i)</b>.", "Rows become columns and columns become rows. Cell <b>(i, j)</b> goes to <b>(j, i)</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`Bảng ${m} × ${n} trở thành bảng <b>${n} × ${m}</b>.`, `A ${m} × ${n} table becomes <b>${n} × ${m}</b>.`], { done: n });
    push(1, ["Đổi chỗ ngay trong bảng?", "Swap inside the same table?"], m === n ? ["Bảng này vuông nên được. Nhưng đề cho cả bảng <b>không vuông</b>: khi đó hình dạng thay đổi, không đổi chỗ được.", "This table is square, so it would work. But the task allows <b>other shapes</b>: then the shape changes and swapping fails."] : [`Không được: ${m} hàng ${n} cột phải thành ${n} hàng ${m} cột. <b>Hình dạng thay đổi</b>, cần bảng mới.`, `Impossible: ${m} by ${n} must become ${n} by ${m}. <b>The shape changes</b>, so we need a new table.`]);
    push(1, ["Đọc từng cột, viết thành hàng", "Read a column, write a row"], ["Hàng thứ j của kết quả chính là <b>cột thứ j</b> của bảng cũ, đọc từ trên xuống.", "Row j of the result is <b>column j</b> of the old table, read from top to bottom."]);

    push(2, ["Bảng kết quả còn trống", "The result is empty"], [`Sẽ có ${n} hàng, mỗi hàng ${m} số.`, `It will have ${n} row${n === 1 ? "" : "s"} of ${m}.`], { frame: true, lines: [0, 1] });
    for (let j = 0; j < n; j++) { const row = a.map((r) => r[j]); result.push(row); push(2, [`Cột ${j} thành hàng ${j}`, `Column ${j} becomes row ${j}`], [`<b>[${row.map(show).join(", ")}]</b>`, `<b>[${row.map(show).join(", ")}]</b>`], { j, frame: true, lines: [2, 3] }); }
    if (JSON.stringify(result) !== JSON.stringify(plain)) throw new Error("recorded run differs from placing cells");

    push(3, ["Xong", "Done"], ["Trả về <b>bảng mới</b>.", "Return <b>the new table</b>."], { lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chép một lần: thời gian <b>O(m · n)</b>, bộ nhớ <b>O(m · n)</b> cho kết quả.", "Each cell is copied once: <b>O(m · n)</b> time, <b>O(m · n)</b> memory for the result."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Kích thước kết quả là <b>n × m</b>, không phải m × n. Python viết gọn: <b>zip(*matrix)</b>. Bài 48 xoay ảnh cũng bắt đầu bằng bước này.", "The result is <b>n × m</b>, not m × n. In Python: <b>zip(*matrix)</b>. Rotating an image, 48, starts with this step."]);
    return { a, answer: result, steps };
  },

  draw(st, g, { a }) {
    const { W } = g, m = a.length, n = a[0].length, side = W >= 560, gap = side ? 90 : 62, big = Math.max(m, n), p = Math.min(64, side ? (W - gap - 20) / (m + n) : (W - 16) / Math.max(big, 3)), s = p - Math.min(7, p * .12), full = (n + m) * p + gap, ax = side ? W / 2 - full / 2 : W / 2 - n * p / 2, ay = side ? 10 + (big - m) * p / 2 : 10, bx = side ? ax + n * p + gap : W / 2 - m * p / 2, by = side ? 10 + (big - n) * p / 2 : ay + m * p + gap, tones = ["g0", "g1", "g2", "g3", "g4"], show = (v) => String(v).replace("-", "−"), AX = (j) => ax + (j + .5) * p, AY = (i) => ay + (i + .5) * p, fit = (t) => Math.min(23, s * .46, (s - 4) / t.length * 1.7);
    a.forEach((row, i) => row.forEach((v, j) => {
      const t = show(v), now = st.j === j, x = bx + (i + .5) * p, y = by + (j + .5) * p;
      g.box(`a${i}_${j}`, AX(j), AY(i), s, s, { t, size: fit(t), c: tones[j % 5], fill: now ? "tint" : "pane", on: now, dim: st.j !== undefined && !now && .45 });
      if (st.frame) g.box(`f${j}_${i}`, x, y, s, s, { t: "", c: "line", fill: "none", dash: true, layer: 0 });
      if (j < st.done) g.box(`b${j}_${i}`, x, y, s, s, { t, size: fit(t), c: tones[j % 5], fill: "tint", on: now, from: [AX(j), AY(i)], layer: 2 });
    }));
    if (st.done || st.frame) side ? g.line("go", bx - gap + 18, 10 + big * p / 2, bx - 18, 10 + big * p / 2, { arrow: true, c: "soft", w: 3 }) : g.line("go", W / 2, by - gap + 14, W / 2, by - 14, { arrow: true, c: "soft", w: 3 });
    g.text("floor", 0, side ? 18 + big * p : by + n * p + 8, "");
  },
};
