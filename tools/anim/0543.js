const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 543, Diameter of Binary Tree. Each node adds the depths of its two sides, and the largest sum is the longest path. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a post-order traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5]] },
    aside: { name: ["Không qua gốc", "Not through the root"], input: [[1, 2, null, 3, 4, 5, null, null, 6]] },
    line: { name: ["Một nhánh", "A single branch"], input: [[1, 2, null, 3, null, 4]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 5 && count < 9 && Math.random() < [1, .9, .7, .55, .3][d] ? (count++, [count, grow(d + 1), grow(d + 1)]) : null, out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "best = 0",
    "def depth(node):",
    "    if node is None: return 0",
    "    left, right = depth(node.left), depth(node.right)",
    "    best = max(best, left + right)",
    "    return 1 + max(left, right)",
    "depth(root)",
    "return best",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], depth = {}, show = (v) => String(v).replace("-", "−");
    for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); } k++; }
    let col = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = col++; walk(T[k].r); };
    walk(0);
    // Reference answer: walk from every node to every other through the parents.
    const up = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.push(k); return out; }, path = (a, b) => { const A = up(a), B = up(b), top = A.find((x) => B.includes(x)); return [...A.slice(0, A.indexOf(top) + 1), ...B.slice(0, B.indexOf(top)).reverse()]; };
    let far = [0];
    T.forEach((_, a) => T.forEach((__, b) => { const p = path(a, b); if (p.length > far.length) far = p; }));
    const plain = far.length - 1, deepest = (k) => { const out = [k]; for (;;) { const { l, r } = T[k], n = l === undefined ? r : r === undefined ? l : depth[l] >= depth[r] ? l : r; if (n === undefined) return out; out.push(k = n); } };
    let best = 0, bestPath = [0];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, depth: { ...depth }, ...extra }), sum = () => [{ c: "g2", t: [`dài nhất <strong>${best}</strong>`, `longest <strong>${best}</strong>`] }];

    push(0, ["Đường đi dài nhất trong cây?", "The longest path in the tree?"], ["Đếm <b>số cạnh</b> giữa hai nút xa nhau nhất. Đường đi có thể <b>không qua gốc</b>.", "Count the <b>edges</b> between the two nodes farthest apart. The path <b>may miss the root</b>."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], plain ? [`Từ ${show(T[far[0]].v)} tới ${show(T[far[far.length - 1]].v)}.`, `From ${show(T[far[0]].v)} to ${show(T[far[far.length - 1]].v)}.`] : ["Chỉ có một nút, không có cạnh nào.", "There is one node and no edge."], { path: far });
    push(1, ["Từ mỗi nút, đo độ sâu lại từ đầu?", "Measure depths afresh at every node?"], ["Các nhánh bị đo đi đo lại: cây lệch thì tốn <b>O(n²)</b>.", "The branches are measured over and over: <b>O(n²)</b> on a lopsided tree."]);
    push(1, ["Mọi đường đi đều có một đỉnh cao nhất", "Every path has one highest node"], ["Tại đỉnh đó, đường đi là <b>nhánh trái sâu nhất + nhánh phải sâu nhất</b>. Tính độ sâu <b>từ dưới lên</b> thì có luôn cả hai.", "There, the path is <b>the deepest left + the deepest right</b>. Computing depths <b>from the bottom up</b> gives both for free."]);

    push(2, ["Đi từ lá lên", "Go up from the leaves"], ["Con xong trước, cha làm sau. Nhánh trống có độ sâu 0.", "Children first, then the parent. An empty side has depth 0."], { calc: sum(), lines: [0, 1, 6] });
    const go = (k) => {
      if (k === undefined) return 0;
      const l = go(T[k].l), r = go(T[k].r), here = l + r, better = here > best;
      const p = [...(T[k].l === undefined ? [] : deepest(T[k].l)).reverse(), k, ...(T[k].r === undefined ? [] : deepest(T[k].r))];
      if (better) { best = here; bestPath = p; }
      depth[k] = 1 + Math.max(l, r);
      push(2, [`Nút ${show(T[k].v)}: ${l} + ${r} = ${here}`, `Node ${show(T[k].v)}: ${l} + ${r} = ${here}`], better ? [`<b>Dài nhất tới giờ</b>. Báo lên trên độ sâu ${depth[k]}.`, `<b>The longest so far</b>. Report depth ${depth[k]} upwards.`] : [`${here ? `Không dài hơn ${best}. ` : "Đây là lá. "}Báo lên trên độ sâu ${depth[k]}.`, `${here ? `Not longer than ${best}. ` : "This is a leaf. "}Report depth ${depth[k]} upwards.`], { now: k, path: here ? p : undefined, better, calc: sum(), lines: [3, 4, 5] });
      return depth[k];
    };
    go(0);
    if (best !== plain) throw new Error("recorded run differs from measuring every pair");

    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { path: bestPath, better: true, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Bộ nhớ theo chiều cao: <b>O(h)</b>.", "Each node once: <b>O(n)</b> time. Memory follows the height: <b>O(h)</b>."], { path: bestPath, better: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hàm <b>trả về một thứ</b> (độ sâu) nhưng <b>ghi nhận thứ khác</b> (đường dài nhất). Bài 110, 124 và 563 cùng mẫu này.", "The function <b>returns one thing</b> (depth) but <b>records another</b> (longest path). 110, 124 and 563 follow the pattern."], { path: bestPath, better: true });
    return { T, answer: best, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(84, (W - 12) / Math.max(4, n)), d = Math.min(44, pitch + 2), lh = 70, top = 50, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−"), P = st.path || [], tone = st.now === undefined || st.better ? "g2" : "g1";
    T.forEach((t, k) => {
      const now = st.now === k, on = P.includes(k), edge = on && P.includes(t.p);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: edge ? 5 : 2, c: edge ? tone : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: Math.min(20, d * .46, (d - 6) / show(t.v).length * 1.7), r: d / 2, layer: 2, c: now ? "g0" : on ? tone : "soft", fill: now || on ? "tint" : "pane", on: now });
      // The depth reported upwards sits above the node.
      if (st.part === 2 && st.depth[k]) g.text("d" + k, X(k), Y(k) - d / 2 - 12, String(st.depth[k]), { size: 16, bold: true, c: now ? "g3" : "soft", layer: 2 });
    });
    const low = top + deep * lh + d / 2 + 22;
    g.text("cap", W / 2, low, st.part === 2 ? ["số ở trên nút: độ sâu", "number above a node: its depth"] : "", { size: 14, c: "soft" });
    g.text("floor", 0, low + 12, "");
  },
};
