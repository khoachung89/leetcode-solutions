const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 587, Erect the Fence. A rope is laid around trees from left to right and back again, and a tree is let go whenever the rope would turn inward. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a convex hull visualizer.",
  limit: 300,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 2], [1, 0], [2, 3], [3, 1], [3, 5], [4, 0], [5, 3], [6, 1], [7, 0], [7, 4]]] },
    leet: { name: ["Ví dụ của đề", "LeetCode example"], input: [[[1, 1], [2, 2], [2, 0], [2, 4], [3, 3], [4, 2]]] },
    line: { name: ["Thẳng hàng", "All in a line"], input: [[[1, 2], [2, 2], [4, 2]]] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 4), seen = new Set();
    while (seen.size < n) seen.add(Math.floor(Math.random() * 8) * 10 + Math.floor(Math.random() * 6));
    return [[...seen].map((k) => [Math.floor(k / 10), k % 10])];
  },
  code: [
    "pts = sorted(trees)",
    "def chain(order):",
    "    hull = []",
    "    for p in order:",
    ["        # rẽ phải: cây cuối nằm lọt bên trong", "        # right turn: the last tree lies inside"],
    "        while len(hull) >= 2 and cross(hull[-2], hull[-1], p) < 0:",
    "            hull.pop()",
    "        hull.append(p)",
    "    return hull",
    "lower, upper = chain(pts), chain(pts[::-1])",
    ["return union(lower, upper)  # mỗi cây một lần", "return union(lower, upper)  # each tree once"],
  ],

  record([trees]) {
    const pts = [...trees].sort((p, q) => p[0] - q[0] || p[1] - q[1]), n = pts.length, steps = [], show = n <= 14;
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), X = (i, j, k) => cross(pts[i], pts[j], pts[k]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const T = (k) => `${k} tree${k === 1 ? "" : "s"}`, name = (i) => String(i + 1);
    const chain = (order, strict) => { const h = []; for (const p of order) { while (h.length > 1 && (strict ? X(h.at(-2), h.at(-1), p) <= 0 : X(h.at(-2), h.at(-1), p) < 0)) h.pop(); h.push(p); } return h; };
    const order = pts.map((_, i) => i), back = [...order].reverse(), lower = chain(order), upper = chain(back), on = [...new Set([...lower, ...upper])];
    const corners = new Set([...chain(order, true), ...chain(back, true)]), flat = on.filter((i) => !corners.has(i)), loop = [lower, upper], straight = n > 2 && order.every((i) => X(0, n - 1, i) === 0);

    push(0, ["Rào khu vườn bằng ít dây nhất", "Fence the garden with least rope"], [`Có ${n} cây, số ghi trên cây là thứ tự từ trái sang phải. Căng dây quanh <b>tất cả</b>, dùng dây ngắn nhất. Cây nào nằm <b>trên dây</b>?`, `There ${n === 1 ? "is" : "are"} ${T(n)}, numbered from left to right. Stretch the shortest rope around <b>all</b> of them. Which trees lie <b>on the rope</b>?`]);
    push(0, [`Ở đây có ${on.length} cây trên dây`, `Here ${T(on.length)} ${on.length === 1 ? "is" : "are"} on the rope`], flat.length && !straight ? [`Lấy cả cây nằm <b>giữa một đoạn dây thẳng</b>, như cây ${flat.slice(0, 3).map(name).join(", ")}, chứ không chỉ các góc.`, `Trees in the <b>middle of a straight stretch</b> count too, such as ${flat.slice(0, 3).map(name).join(", ")}, not only the corners.`]
      : straight ? ["Mọi cây thẳng hàng nên cây nào cũng chạm dây.", "All trees are in one line, so every tree touches the rope."] : ["Đáp án là danh sách các cây được tô, thứ tự nào cũng được.", "The answer is the list of coloured trees, in any order."], { loop, on });
    const pairs = n * (n - 1) / 2;
    push(1, ["Thử từng cặp cây làm cạnh?", "Test each pair as an edge?"], [`Một cặp là cạnh rào nếu mọi cây khác nằm về một phía. Có <b>${pairs}</b> cặp, mỗi cặp phải xem mọi cây còn lại: <b>O(n³)</b>. Với 3000 cây là hơn 13 tỉ phép thử.`, `A pair is a fence edge if all other trees lie on one side. There ${pairs === 1 ? "is" : "are"} <b>${pairs}</b> pair${pairs === 1 ? "" : "s"}, each checked against every other tree: <b>O(n³)</b>. For 3,000 trees that is over 13 billion checks.`], { pairs: true });
    push(1, ["Thuật toán bao lồi thường gặp", "The usual convex hull code"], flat.length ? [`Bản quen thuộc chỉ giữ các <b>góc</b>, bỏ cây nằm giữa đoạn thẳng. Ở đây nó làm mất cây <b>${flat.slice(0, 5).map(name).join(", ")}</b>, tức là sai.`, `The familiar version keeps only <b>corners</b> and drops trees in the middle of a straight stretch. Here it would lose <b>${flat.slice(0, 5).map(name).join(", ")}</b>, which is wrong.`]
      : ["Bản quen thuộc chỉ giữ các <b>góc</b>, bỏ cây nằm giữa đoạn thẳng. Ở đây không có cây nào như vậy, nhưng bài này <b>đòi giữ chúng</b>.", "The familiar version keeps only <b>corners</b> and drops trees in the middle of a straight stretch. There is none here, but this problem <b>wants them kept</b>."], { loop, on: [...corners], lost: flat });

    push(2, ["Đi vòng quanh thì chỉ rẽ trái", "Walking around only turns left"], ["Đi ngược chiều kim đồng hồ quanh hàng rào, ta chỉ <b>đi thẳng hoặc rẽ trái</b>. Hễ phải rẽ <b>phải</b> thì cây ở chỗ rẽ nằm lọt vào trong.", "Walk anticlockwise around the fence and you only go <b>straight or turn left</b>. Whenever you would turn <b>right</b>, the tree at that turn lies inside."], { loop, on, arrows: true });
    push(2, ["Hai lượt: dưới rồi trên", "Two passes: bottom, then top"], ["Xếp cây theo x, rồi theo y. Lượt đầu đi từ trái sang phải để dựng <b>dây dưới</b>, lượt sau đi ngược lại để dựng <b>dây trên</b>.", "Sort the trees by x, then y. The first pass goes left to right and builds the <b>lower rope</b>, the second goes back and builds the <b>upper rope</b>."], { lines: [0, 9] });
    const done = [];
    [[order, "g0", ["dây dưới", "lower rope"]], [back, "g1", ["dây trên", "upper rope"]]].forEach(([seq, color, label], pass) => {
      const h = [];
      const calc = () => [{ c: color, t: [`${label[0]}: <strong>${h.map(name).join(" ")}</strong>`, `${label[1]}: <strong>${h.map(name).join(" ")}</strong>`] }];
      const view = (x) => ({ done: done.map((d) => [...d]), rope: [...h], pass, ...x });
      seq.forEach((p, q) => {
        let popped = 0;
        while (h.length > 1 && X(h.at(-2), h.at(-1), p) < 0) {
          const a = h.at(-2), b = h.at(-1);
          if (show) push(2, [`${name(a)} → ${name(b)} → ${name(p)}: rẽ phải`, `${name(a)} → ${name(b)} → ${name(p)}: right turn`], [`cross = <b>−${-X(a, b, p)}</b> &lt; 0. Cây ${name(b)} nằm phía trong đường nối cây ${name(a)} với cây ${name(p)}, nên <b>bỏ</b> nó khỏi dây.`, `cross = <b>−${-X(a, b, p)}</b> &lt; 0. Tree ${name(b)} lies inside the line from ${name(a)} to ${name(p)}, so <b>drop</b> it from the rope.`], { ...view({ next: p, turn: [a, b, p], bad: true }), calc: calc(), lines: [3, 5, 6] });
          h.pop(); popped++;
        }
        const a = h.at(-2), b = h.at(-1), len = h.length, v = len > 1 ? X(a, b, p) : 0;
        h.push(p);
        if (!show || q === 0) return;
        const again = popped ? [`Đã bỏ ${popped} cây. `, `${T(popped)} dropped. `] : ["", ""];
        push(2, len < 2 ? [`Nối cây ${name(b)} với cây ${name(p)}`, `Join tree ${name(b)} to tree ${name(p)}`] : v > 0 ? [`${name(a)} → ${name(b)} → ${name(p)}: rẽ trái`, `${name(a)} → ${name(b)} → ${name(p)}: left turn`] : [`${name(a)} → ${name(b)} → ${name(p)}: đi thẳng`, `${name(a)} → ${name(b)} → ${name(p)}: straight`], len < 2
          ? [`${again[0]}${popped ? "Dây chỉ còn một cây" : pass ? "Giờ đi ngược từ phải sang trái. Mới có một cây" : "Mới có một cây"} nên chưa có góc rẽ nào để kiểm tra. Cứ nối.`, `${again[1]}${popped ? "Only one tree is left on the rope" : pass ? "Now go back from right to left. There is only one tree so far" : "There is only one tree so far"}, so there is no turn to check. Just join them.`]
          : v > 0 ? [`${again[0]}cross = <b>${v}</b> > 0, hợp lệ. Thêm cây ${name(p)}.`, `${again[1]}cross = <b>${v}</b> > 0, which is fine. Add tree ${name(p)}.`]
            : [`${again[0]}cross = <b>0</b>: ba cây thẳng hàng. Điều kiện là &lt; 0 chứ không phải ≤ 0, nên cây ${name(b)} được <b>giữ lại</b>.`, `${again[1]}cross = <b>0</b>: three trees in a line. The test is &lt; 0, not ≤ 0, so tree ${name(b)} is <b>kept</b>.`],
          { ...view({ next: p, turn: len > 1 ? [a, b, p] : null }), calc: calc(), lines: [3, 5, 7] });
      });
      done.push(h);
    });
    push(2, ["Ghép hai nửa lại", "Put the two halves together"], n > 1 ? [`Hai dây gặp nhau ở cây 1 và cây ${name(n - 1)}. Gộp lại và <b>bỏ bớt cây trùng</b>${straight ? ". Khi mọi cây thẳng hàng, hai dây trùng nhau hoàn toàn." : "."}`, `The two ropes meet at tree 1 and tree ${name(n - 1)}. Merge them and <b>remove duplicates</b>${straight ? ". When all trees are in a line, the ropes are the same." : "."}`] : ["Chỉ có một cây nên hai dây đều chỉ gồm cây đó.", "With one tree, both ropes are just that tree."], { loop, on, lines: [9, 10] });
    // Each tree on the rope must have all others on one side of some line through it.
    if (n <= 14) for (const i of order) {
      const edge = n < 3 || order.some((j) => j !== i && (order.every((k) => X(i, j, k) >= 0) || order.every((k) => X(i, j, k) <= 0)));
      if (edge !== on.includes(i)) throw new Error("the rope differs from the pair test");
    }
    const last = { loop, on };
    push(3, ["Đáp án", "Answer"], [`Có <b>${on.length}</b> cây trên hàng rào${on.length < n ? `, ${n - on.length} cây nằm bên trong` : ""}.`, `<b>${T(on.length)}</b> on the fence${on.length < n ? `, ${n - on.length} inside` : ""}.`], { ...last, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp tốn <b>O(n log n)</b>. Trong mỗi lượt, một cây được thêm một lần và bị bỏ nhiều nhất một lần, nên chỉ O(n). Bộ nhớ O(n).", "Sorting takes <b>O(n log n)</b>. In each pass a tree is added once and dropped at most once, so that is only O(n). Memory is O(n)."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dấu của tích chéo cho biết <b>rẽ trái, rẽ phải hay đi thẳng</b>, không cần góc hay số lẻ. Giữ hay bỏ điểm thẳng hàng chỉ khác nhau ở &lt; và ≤.", "The sign of the cross product tells <b>left, right or straight</b>, with no angles or decimals. Keeping or dropping collinear points is only &lt; versus ≤."], last);
    return { answer: on.map((i) => pts[i]), steps, pts, n };
  },

  draw(st, g, { pts, n }) {
    const { W } = g, wide = W > 600, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys);
    const r = wide ? 17 : 14, unit = Math.min((W - 2 * r - 20) / Math.max(x2 - x1, 1), (wide ? 285 : 262) / Math.max(y2 - y1, 1), wide ? 92 : 62), w = (x2 - x1) * unit, h = (y2 - y1) * unit, X = (i) => (W - w) / 2 + (pts[i][0] - x1) * unit, Y = (i) => r + 12 + (y2 - pts[i][1]) * unit;
    // Faint grid, so that positions can be read.
    if (x2 - x1 <= 12 && y2 - y1 <= 12) {
      for (let x = x1; x <= x2; x++) g.line("gx" + x, (W - w) / 2 + (x - x1) * unit, r + 6, (W - w) / 2 + (x - x1) * unit, r + 18 + h, { c: "line", w: 1 });
      for (let y = y1; y <= y2; y++) g.line("gy" + y, (W - w) / 2 - 6, r + 12 + (y - y1) * unit, (W + w) / 2 + 6, r + 12 + (y - y1) * unit, { c: "line", w: 1 });
    }
    const rope = (key, list, c, o = {}) => list.slice(1).forEach((b, i) => {
      const a = list[i], len = Math.hypot(X(b) - X(a), Y(b) - Y(a)) || 1, k = o.arrow ? (r + 5) / len : 0;
      g.line(`${key}${a}-${b}`, X(a) + (X(b) - X(a)) * k, Y(a) + (Y(b) - Y(a)) * k, X(b) - (X(b) - X(a)) * k, Y(b) - (Y(b) - Y(a)) * k, { c, w: 4, layer: 1, ...o });
    });
    if (st.pairs && n < 16) for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) g.line(`p${a}-${b}`, X(a), Y(a), X(b), Y(b), { c: "soft", w: 1, dim: true });
    if (st.loop) { rope("lo", st.loop[0], "g0", { arrow: st.arrows }); rope("up", st.loop[1], "g1", { arrow: st.arrows }); }
    st.done?.forEach((d, k) => rope(k ? "up" : "lo", d, k ? "g1" : "g0", { dim: true }));
    if (st.rope) {
      const c = st.pass ? "g1" : "g0", key = st.pass ? "up" : "lo", full = st.rope;
      rope(key, full, c);
      if (st.bad) {
        const [a, b, p] = st.turn;
        g.line("try", X(b), Y(b), X(p), Y(p), { c: "red", w: 4, dash: true, layer: 1 });
        g.line("cut", X(a), Y(a), X(p), Y(p), { c, w: 2, dash: true, layer: 1 });
      }
    }
    const onRope = new Set(st.on || st.rope || []), was = new Set((st.done || []).flat());
    pts.forEach((_, i) => {
      const lost = st.lost?.includes(i) || st.bad && st.turn[1] === i, now = st.next === i, on = onRope.has(i);
      g.box("t" + i, X(i), Y(i), 2 * r, 2 * r, { t: i + 1, size: r * 1.02, r, c: lost || now ? "red" : on ? "g2" : was.has(i) ? "g2" : "soft", fill: lost ? "pane" : now || on ? "tint" : "pane", on: now || lost || on, layer: 2, dash: lost, bold: on || now });
      if (lost) g.line("lx" + i, X(i) - r * .8, Y(i) + r * .8, X(i) + r * .8, Y(i) - r * .8, { c: "red", w: 3, layer: 2 });
    });
    const ky = r * 2 + 34 + h, both = st.loop || st.rope;
    if (both) {
      const items = [["g0", ["dây dưới", "lower rope"]], ["g1", ["dây trên", "upper rope"]]].slice(0, st.rope && !st.pass ? 1 : 2);
      items.forEach(([c, words], i) => { const x = W / 2 + (i - (items.length - 1) / 2) * 130; g.line("k" + c, x - 58, ky, x - 34, ky, { c, w: 4 }); g.text("kt" + c, x - 26, ky, words, { a: "start", c, bold: true, size: 14 }); });
    }
    g.text("floor", 0, ky, "");
  },
};
