const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 559, Maximum Depth of N-ary Tree. The tree is peeled level by level, and the number of levels is the depth. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, null, 3, 2, 4, null, 5, 6]] },
    deep: { name: ["Cây sâu hơn", "A deeper tree"], input: [[1, null, 2, 3, null, null, 4, null, 5, null, 6]] },
    empty: { name: ["Cây rỗng", "An empty tree"], input: [[]] },
  },
  random() {
    // Level order; null closes each group of children.
    const total = 2 + Math.floor(Math.random() * 8), out = [1], q = [1];
    let next = 2;
    while (q.length && next <= total) { q.shift(); out.push(null); const m = q.length ? Math.floor(Math.random() * 4) : 1 + Math.floor(Math.random() * 3); for (let k = 0; k < m && next <= total; k++) { out.push(next); q.push(next++); } }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "if root is None: return 0",
    "depth, level = 0, [root]",
    "while level:",
    "    depth += 1",
    "    level = [child for node in level for child in node.children]",
    "return depth",
  ],

  record([list]) {
    const T = [], steps = [], done = [];
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0, kids: [] });
      for (let k = 2, q = 0; k < list.length; k++) { if (list[k] === null) { q++; continue; } T[q].kids.push(T.length); T.push({ v: list[k], p: q, d: T[q].d + 1, kids: [] }); }
    }
    // Leaves take one column each; a parent stands over the middle of its children.
    let col = 0;
    const place = (k) => { T[k].kids.forEach(place); const K = T[k].kids; T[k].x = K.length ? (T[K[0]].x + T[K[K.length - 1]].x) / 2 : col++; };
    if (T.length) place(0);
    const tall = (k) => 1 + Math.max(0, ...T[k].kids.map(tall)), plain = T.length ? tall(0) : 0, push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: [...done], ...extra }), sum = (d) => [{ c: "g2", t: [`số tầng <strong>${d}</strong>`, `levels <strong>${d}</strong>`] }];

    push(0, ["Cây này cao mấy tầng?", "How many levels has this tree?"], ["Mỗi nút có thể có <b>bao nhiêu con cũng được</b>. Đếm số nút trên đường từ gốc tới lá <b>xa nhất</b>.", "A node may have <b>any number of children</b>. Count the nodes from the root to the <b>farthest</b> leaf."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], T.length ? ["Bằng đúng số tầng của cây.", "That is exactly the number of levels."] : ["Không có nút nào.", "There are no nodes."], { bands: true });
    push(1, ["Đệ quy: 1 + con sâu nhất?", "Recursion: 1 + the deepest child?"], ["Đúng và ngắn. Nhưng cây <b>rất sâu</b> có thể làm tràn ngăn xếp gọi hàm.", "Right and short. But a <b>very deep</b> tree may overflow the call stack."]);
    push(1, ["Bóc cây theo từng tầng", "Peel the tree level by level"], ["Từ một tầng, <b>gom tất cả các con</b> là ra tầng dưới. Bóc được bao nhiêu lần thì cây sâu bấy nhiêu.", "From one level, <b>gathering all the children</b> gives the next. The number of peels is the depth."], { bands: true });

    let level = T.length ? [0] : [], depth = 0;
    if (!T.length) push(2, ["Không có gốc", "There is no root"], ["Trả về <b>0</b> ngay.", "Return <b>0</b> at once."], { lines: [0] });
    else push(2, ["Tầng đầu chỉ có gốc", "The first level is the root"], ["Chưa đếm tầng nào.", "No level counted yet."], { level, calc: sum(0), lines: [0, 1] });
    while (level.length) {
      depth++;
      const next = level.flatMap((k) => T[k].kids), names = next.map((k) => T[k].v).join(", "), m = level.length;
      done.push(...level);
      push(2, [`Tầng ${depth}: ${m} nút`, `Level ${depth}: ${m} node${m === 1 ? "" : "s"}`], next.length ? [`Các con của chúng: <b>${names}</b>. Đó là tầng kế tiếp.`, `Their children: <b>${names}</b>. That is the next level.`] : ["Không nút nào có con. Hết tầng, <b>dừng</b>.", "None of them has children. No more levels, <b>stop</b>."], { level, next, calc: sum(depth), bands: true, upto: depth, lines: [2, 3, 4] });
      level = next;
    }
    if (depth !== plain) throw new Error("recorded run differs from recursion");

    push(3, ["Xong", "Done"], [`Trả về <b>${depth}</b>.`, `Return <b>${depth}</b>.`], { bands: true, lines: [T.length ? 5 : 0] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút vào một tầng đúng một lần: thời gian <b>O(n)</b>. Bộ nhớ bằng <b>tầng rộng nhất</b>.", "Each node joins one level once: <b>O(n)</b> time. Memory is <b>the widest level</b>."], { bands: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Giống hệt cây nhị phân (bài 104), chỉ thay “trái, phải” bằng <b>vòng lặp qua các con</b>.", "Just like the binary tree (104), with “left, right” replaced by <b>a loop over the children</b>."], { bands: true });
    return { T, plain, cols: col, answer: depth, steps };
  },

  draw(st, g, { T, plain, cols }) {
    const { W } = g, lab = 34, pitch = Math.min(96, (W - lab - 14) / Math.max(3, cols)), d = Math.min(46, pitch + 1), lh = 70, top = 34, X = (k) => W / 2 + lab / 2 + (T[k].x - (cols - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, wide = Math.min(W - 8, Math.max(3, cols) * pitch + lab + 30);
    if (!T.length) g.text("none", W / 2, top + 20, ["cây rỗng", "empty tree"], { size: 18, c: "soft" });
    for (let q = 0; q < plain; q++) if (st.bands && q < (st.upto ?? plain)) { const now = st.upto === q + 1; g.box("b" + q, W / 2, top + q * lh, wide, lh - 12, { t: "", layer: 0, fill: "none", c: now ? "g2" : "line", r: 10 }); g.text("l" + q, W / 2 - wide / 2 + 18, top + q * lh, String(q + 1), { size: 18, bold: true, c: now ? "g2" : "soft" }); }
    T.forEach((t, k) => {
      const now = st.level?.includes(k), next = st.next?.includes(k), t1 = String(t.v);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: next ? 3 : 2, c: next ? "g1" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: t1, size: Math.min(20, d * .46, (d - 6) / t1.length * 1.7), r: d / 2, layer: 2, c: now ? "g2" : next ? "g1" : "soft", fill: now || next ? "tint" : "pane", on: now, dim: st.part === 2 && st.done.includes(k) && !now && .45 });
    });
    g.text("floor", 0, top + Math.max(0, plain - 1) * lh + 40, "");
  },
};
