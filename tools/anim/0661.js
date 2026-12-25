const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 661, Image Smoother. Each cell becomes the average of the block around it, and the edges simply have fewer cells. Viewers play, pause, step or scrub, switch language, change speed and try random images. It reads like an image filter visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[100, 200, 100], [200, 50, 200], [100, 200, 100]]] },
    dot: { name: ["Một điểm sáng", "One bright dot"], input: [[[0, 0, 0], [0, 255, 0]]] },
    line: { name: ["Chỉ một hàng", "A single row"], input: [[[1, 2, 3, 4]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 1 + f(4), n = 2 + f(3); return [Array.from({ length: m }, () => Array.from({ length: n }, () => f(26) * 10))]; },
  code: [
    "result = [[0] * n for _ in range(m)]",
    "for i in range(m):",
    "    for j in range(n):",
    "        total = count = 0",
    "        for r in range(max(0, i - 1), min(m, i + 2)):",
    "            for c in range(max(0, j - 1), min(n, j + 2)):",
    "                total += img[r][c]; count += 1",
    "        result[i][j] = total // count",
    "return result",
  ],

  record([img]) {
    const m = img.length, n = img[0].length, steps = [];
    // Reference answer: try all nine offsets and skip those outside.
    const plain = img.map((row, i) => row.map((_, j) => { const near = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => img[i + a]?.[j + b])).filter((v) => v !== undefined); return Math.floor(near.reduce((a, b) => a + b, 0) / near.length); }));
    const out = img.map((row) => row.map(() => 0)), push = (part, title, text, extra = {}) => steps.push({ part, title, text, upto: 0, ...extra });

    push(0, ["Làm mờ một bức ảnh", "Smooth an image"], ["Mỗi ô mới là <b>trung bình của chính nó và các ô xung quanh</b> (kể cả chéo), <b>làm tròn xuống</b>.", "Each new cell is <b>the average of itself and the cells around it</b> (diagonals too), <b>rounded down</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], ["Các ô chênh lệch nhiều được kéo lại gần nhau.", "Cells that differ a lot are drawn closer together."], { upto: m * n });
    push(1, ["Ghi thẳng vào ảnh cũ?", "Write straight into the old image?"], ["Không được: ô sau vẫn cần <b>giá trị gốc</b> của ô trước. Phải viết ra <b>một bảng mới</b>.", "No: later cells still need the <b>original values</b> of earlier ones. Write to <b>a new table</b>."]);
    push(1, ["Ở rìa thì có ít ô hơn", "The edges have fewer cells"], ["Khung 3 × 3 có thể <b>thò ra ngoài</b>. Cắt bớt khung cho vừa ảnh rồi chia cho <b>số ô thật sự có</b>, không phải luôn chia 9.", "The 3 × 3 frame may <b>stick out</b>. Trim it to the image and divide by <b>the cells really there</b>, not always 9."], { i: 0, j: 0 });

    push(2, ["Tạo bảng mới còn trống", "Make an empty new table"], ["Cùng kích thước với ảnh.", "The same size as the image."], { lines: [0] });
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
      const near = [];
      for (let r = Math.max(0, i - 1); r < Math.min(m, i + 2); r++) for (let c = Math.max(0, j - 1); c < Math.min(n, j + 2); c++) near.push(img[r][c]);
      const total = near.reduce((a, b) => a + b, 0), k = near.length;
      out[i][j] = Math.floor(total / k);
      push(2, [`Hàng ${i}, cột ${j}: ${out[i][j]}`, `Row ${i}, column ${j}: ${out[i][j]}`], [`${k} ô, tổng ${total}. ${total} ÷ ${k} ${total % k ? "làm tròn xuống còn" : "="} <b>${out[i][j]}</b>.`, `${k} cell${k === 1 ? "" : "s"}, sum ${total}. ${total} ÷ ${k} ${total % k ? "rounds down to" : "="} <b>${out[i][j]}</b>.`], { i, j, upto: i * n + j + 1, lines: [1, 2, 3, 4, 5, 6, 7] });
    }
    if (JSON.stringify(out) !== JSON.stringify(plain)) throw new Error("recorded run differs from trying nine offsets");

    const end = { upto: m * n };
    push(3, ["Xong", "Done"], ["Trả về <b>bảng mới</b>.", "Return <b>the new table</b>."], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô nhìn nhiều nhất 9 ô: thời gian <b>O(m · n)</b>. Ngoài kết quả ra, bộ nhớ <b>O(1)</b>.", "Each cell looks at 9 at most: <b>O(m · n)</b> time. Beyond the result, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dùng <b>max(0, …)</b> và <b>min(m, …)</b> để cắt khung ở rìa, khỏi viết riêng từng góc.", "Use <b>max(0, …)</b> and <b>min(m, …)</b> to trim the frame at the edges, with no special case per corner."], end);
    return { img, plain, answer: out, steps };
  },

  draw(st, g, { img, plain }) {
    const { W } = g, m = img.length, n = img[0].length, side = W >= 620, gap = 70, p = side ? Math.min(62, (W - gap - 40) / (2 * n), 300 / m) : Math.min(56, (W - 30) / Math.max(n, 4)), s = p - 6, top = 32 + p / 2, ax = side ? W / 2 - gap / 2 - (n - .5) * p : W / 2 - (n - 1) / 2 * p, bx = side ? W / 2 + gap / 2 + p / 2 : ax, by = side ? top : top + m * p + 40, fit = (v) => Math.min(20, s * .44, (s - 6) / String(v).length * 1.7), here = st.i !== undefined;
    g.text("la", ax + (n - 1) * p / 2, 12, ["ảnh gốc", "original"], { size: 15, c: "g0" });
    g.text("lb", bx + (n - 1) * p / 2, by - p / 2 - 18, ["ảnh mới", "smoothed"], { size: 15, c: "g2" });
    img.forEach((row, i) => row.forEach((v, j) => {
      const near = here && Math.abs(i - st.i) < 2 && Math.abs(j - st.j) < 2, now = here && i === st.i && j === st.j, k = i * n + j, x2 = bx + j * p, y2 = by + i * p;
      g.box(`a${k}`, ax + j * p, top + i * p, s, s, { t: String(v), size: fit(v), c: near ? "g1" : "g0", fill: near ? "tint" : "pane", on: now, dim: here && !near && .45 });
      g.box(`e${k}`, x2, y2, s, s, { t: "", c: "line", fill: "none", dash: true, layer: 0 });
      if (k < st.upto) g.box(`b${k}`, x2, y2, s, s, { t: String(plain[i][j]), size: fit(plain[i][j]), c: "g2", fill: "tint", on: now, layer: 2, from: [ax + j * p, top + i * p] });
    }));
    // The trimmed frame.
    if (here) { const r0 = Math.max(0, st.i - 1), r1 = Math.min(m - 1, st.i + 1), c0 = Math.max(0, st.j - 1), c1 = Math.min(n - 1, st.j + 1); g.box("frame", ax + (c0 + c1) / 2 * p, top + (r0 + r1) / 2 * p, (c1 - c0 + 1) * p + 2, (r1 - r0 + 1) * p + 2, { t: "", c: "g1", fill: "none", layer: 2, r: 10 }); }
    g.text("floor", 0, by + (m - .5) * p + 14, "");
  },
};
