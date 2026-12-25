const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 733, Flood Fill. Paint spreads from one cell to neighbours of the same old colour, using a stack. Viewers play, pause, step or scrub, switch language, change speed and try random images. It reads like a flood fill visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2] },
    alone: { name: ["Một ô đơn độc", "A lone cell"], input: [[[1, 0, 1], [0, 1, 0], [1, 0, 1]], 1, 1, 3] },
    same: { name: ["Trùng màu cũ", "The same colour"], input: [[[0, 0, 0], [0, 1, 1]], 1, 1, 1] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 2 + f(3), n = 3 + f(2), a = Array.from({ length: m }, () => Array.from({ length: n }, () => Math.random() < .62 ? 1 : 0)); return [a, f(m), f(n), f(6) ? 2 : 1]; },
  code: [
    "start = image[sr][sc]",
    "if start == color: return image",
    "image[sr][sc], stack = color, [(sr, sc)]",
    "while stack:",
    "    r, c = stack.pop()",
    "    for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):",
    "        if inside(nr, nc) and image[nr][nc] == start:",
    "            image[nr][nc] = color",
    "            stack.append((nr, nc))",
    "return image",
  ],

  record([image, sr, sc, color]) {
    const m = image.length, n = image[0].length, img = image.map((r) => [...r]), start = img[sr][sc], steps = [], painted = [];
    // Reference answer: keep sweeping the whole table until nothing changes.
    const mark = image.map((r) => r.map(() => false));
    mark[sr][sc] = true;
    for (let again = true; again;) { again = false; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (!mark[r][c] && image[r][c] === start && (mark[r - 1]?.[c] || mark[r + 1]?.[c] || mark[r][c - 1] || mark[r][c + 1])) { mark[r][c] = true; again = true; } }
    const plain = image.map((row, r) => row.map((v, c) => mark[r][c] ? color : v)), size = mark.flat().filter(Boolean).length;
    let stack = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, img: img.map((r) => [...r]), painted: [...painted], stack: [...stack], ...extra }), at = (k) => `(${Math.floor(k / n)}, ${k % n})`;

    push(0, ["Đổ màu như trong phần mềm vẽ", "The paint bucket"], [`Đổ màu <b>${color}</b> vào ô ${at(sr * n + sc)}. Màu loang sang các ô <b>cùng màu cũ</b> ở trên, dưới, trái, phải.`, `Pour colour <b>${color}</b> on cell ${at(sr * n + sc)}. It spreads up, down, left and right to cells of <b>the same old colour</b>.`], { from: true });
    push(0, ["Kết quả mong muốn", "What we want"], start === color ? ["Màu mới trùng màu cũ: <b>không có gì thay đổi</b>.", "The new colour equals the old: <b>nothing changes</b>."] : [`${size} ô đổi màu.`, `${size} cell${size === 1 ? " changes" : "s change"} colour.`], { img: plain, painted: mark.flat().map((v, k) => v ? k : -1).filter((k) => k >= 0) });
    push(1, [`Đổi mọi ô màu ${start}?`, `Repaint every cell of colour ${start}?`], ["Sai: có ô cùng màu nhưng <b>không nối liền</b> với ô bắt đầu. Đi chéo cũng không tính là nối.", "Wrong: some cells share the colour but are <b>not connected</b>. Touching at a corner does not count."], { from: true });
    push(1, ["Tô xong mới bỏ vào ngăn xếp", "Paint first, then stack it"], ["Ô vừa tô <b>không còn màu cũ</b> nên không bao giờ bị thăm lại. Khỏi cần bảng đánh dấu riêng.", "A painted cell <b>no longer has the old colour</b>, so it is never visited again. No separate marks are needed."], { from: true });

    if (start === color) push(2, ["Màu mới trùng màu cũ", "The colours are equal"], ["Trả về ngay. Nếu cứ tô thì ô tô rồi <b>vẫn giống màu cũ</b>, lặp mãi không dừng.", "Return at once. Painting on would <b>never remove the old colour</b>, and the loop would not end."], { from: true, lines: [0, 1] });
    else {
      img[sr][sc] = color; painted.push(sr * n + sc); stack = [sr * n + sc];
      push(2, [`Tô ô bắt đầu ${at(stack[0])}`, `Paint the starting cell ${at(stack[0])}`], [`Màu cũ là ${start}.`, `The old colour is ${start}.`], { lines: [0, 1, 2] });
      while (stack.length) {
        const k = stack.pop(), r = Math.floor(k / n), c = k % n, fresh = [];
        for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (a >= 0 && a < m && b >= 0 && b < n && img[a][b] === start) { img[a][b] = color; fresh.push(a * n + b); painted.push(a * n + b); stack.push(a * n + b); }
        push(2, [`Lấy ô ${at(k)}`, `Take cell ${at(k)}`], fresh.length ? [`Loang sang <b>${fresh.map(at).join(", ")}</b>.`, `Spread to <b>${fresh.map(at).join(", ")}</b>.`] : ["Không còn hàng xóm nào màu cũ.", "No neighbour has the old colour."], { now: k, fresh, lines: fresh.length ? [3, 4, 5, 6, 7, 8] : [3, 4, 5, 6] });
      }
    }
    if (JSON.stringify(img) !== JSON.stringify(plain)) throw new Error("recorded run differs from sweeping");

    push(3, ["Xong", "Done"], ["Trả về <b>bức ảnh</b>.", "Return <b>the image</b>."], { lines: [start === color ? 1 : 9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô vào ngăn xếp nhiều nhất một lần: thời gian <b>O(m · n)</b>, bộ nhớ <b>O(m · n)</b>.", "Each cell enters the stack at most once: <b>O(m · n)</b> time, <b>O(m · n)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài loang trên lưới: <b>đánh dấu lúc cho vào</b>, không phải lúc lấy ra. Bài 200 và 695 cũng vậy.", "Spreading on a grid: <b>mark when adding</b>, not when taking out. 200 and 695 work the same way."]);
    return { m, n, home: sr * n + sc, color, answer: img, steps };
  },

  draw(st, g, { m, n, home, color }) {
    const { W } = g, side = 92, p = Math.min(70, (W - side - 24) / Math.max(n, 3), 340 / Math.max(m, 3)), s = p - 6, full = n * p + side, x0 = W / 2 - full / 2, X = (k) => x0 + (k % n + .5) * p, Y = (k) => 12 + (Math.floor(k / n) + .5) * p, sx = x0 + n * p + side / 2 + 8, tones = ["soft", "g0", "g1", "g3", "g4"], low = 12 + Math.max(m, 3) * p;
    st.img.flat().forEach((v, k) => { const wet = st.painted.includes(k), now = st.now === k, fresh = st.fresh?.includes(k); g.box("c" + k, X(k), Y(k), s, s, { t: String(v), size: Math.min(24, s * .44, (s - 6) / String(v).length * 1.7), c: wet ? "g2" : tones[v % 5], fill: wet || v ? "tint" : "pane", on: now || fresh || st.from && k === home }); });
    if (st.now !== undefined) (st.fresh ?? []).forEach((k) => g.line("a" + k, X(st.now), Y(st.now), X(k), Y(k), { c: "g2", w: 4, layer: 0 }));
    // The waiting cells, by row and column.
    if (st.part === 2) {
      const h = Math.min(30, (low - 40) / Math.max(st.stack.length, 4));
      g.text("sl", sx, low + 14, ["ngăn xếp", "stack"], { size: 14, c: "g3" });
      g.line("sb", sx - 34, low - 2, sx + 34, low - 2, { c: "g3", w: 3 });
      st.stack.forEach((k, q) => g.box("s" + k, sx, low - 6 - h / 2 - q * h, 62, h - 3, { t: `${Math.floor(k / n)}, ${k % n}`, size: Math.min(16, h * .6), c: "g3", fill: "tint", on: q === st.stack.length - 1 }));
    }
    g.text("floor", 0, low + 28, "");
  },
};
