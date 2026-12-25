const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 111, Minimum Depth of Binary Tree. The tree is read floor by floor, and the first leaf that turns up ends the search. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 20, null, null, 15, 7]] },
    trap: { name: ["Gốc chỉ có một con", "A root with one child"], input: [[2, null, 3, null, 4, 5, 6]] },
    early: { name: ["Lá nằm giữa chừng", "A leaf half way"], input: [[1, 2, 3, 4, 5, null, null, 6, 7, null, 8]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 9 && Math.random() < [1, .92, .7, .5][d] ? (count++, [1 + Math.floor(Math.random() * 20), grow(d + 1), grow(d + 1)]) : null;
    const out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "if root is None: return 0",
    "queue, depth = deque([root]), 1",
    "while queue:",
    "    for _ in range(len(queue)):",
    "        node = queue.popleft()",
    "        if node.left is None and node.right is None:",
    "            return depth",
    "        if node.left: queue.append(node.left)",
    "        if node.right: queue.append(node.right)",
    "    depth += 1",
  ],

  record([list]) {
    const T = [], steps = [], show = (v) => String(v).replace("-", "−");
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 1 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
    }
    let column = 0;
    const walk = (k) => { if (k === undefined) return Infinity; const a = walk(T[k].l); T[k].x = column++; const b = walk(T[k].r); return 1 + (a === Infinity && b === Infinity ? 0 : Math.min(a, b)); };
    const plain = T.length ? walk(0) : 0, leaf = (k) => T[k].l === undefined && T[k].r === undefined, path = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.unshift(k); return out; };
    const near = T.findIndex((t, k) => leaf(k) && t.d === plain), one = T.findIndex((t) => (t.l === undefined) !== (t.r === undefined)), seen = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra });

    push(0, ["Lá gần gốc nhất", "The leaf closest to the root"], ["Đếm số nút trên đường <b>ngắn nhất</b> từ gốc tới một <b>lá</b>. Lá là nút không có con nào.", "Count the nodes on the <b>shortest</b> path from the root to a <b>leaf</b>. A leaf has no children at all."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], T.length ? [`Đường ngắn nhất: <b>${path(near).map((k) => show(T[k].v)).join(" → ")}</b>.`, `The shortest path: <b>${path(near).map((k) => show(T[k].v)).join(" → ")}</b>.`] : ["Cây rỗng nên đáp án là <b>0</b>.", "The tree is empty, so the answer is <b>0</b>."], { path: T.length ? path(near) : [] });
    push(1, ["Lấy 1 + nhỏ hơn trong hai bên?", "Take 1 + the smaller side?"], one >= 0 ? [`Coi chừng nút <b>${show(T[one].v)}</b>: một bên trống cao 0, nhưng <b>chỗ trống không phải là lá</b>. Tính như vậy sẽ quá nhỏ.`, `Watch node <b>${show(T[one].v)}</b>: its empty side has height 0, but <b>an empty spot is not a leaf</b>. That would come out too small.`] : ["Coi chừng nút chỉ có một con: bên trống cao 0, nhưng <b>chỗ trống không phải là lá</b>.", "Watch out for nodes with one child: the empty side has height 0, but <b>an empty spot is not a leaf</b>."], { one: one >= 0 ? one : undefined });
    push(1, ["Đi từng tầng, gặp lá là dừng", "Go floor by floor, stop at a leaf"], ["Tầng trên luôn xét trước tầng dưới. Nên <b>chiếc lá đầu tiên</b> gặp được chắc chắn là gần nhất.", "Upper floors come before lower ones. So <b>the first leaf</b> we meet is surely the closest."]);

    let answer = 0;
    if (!T.length) push(2, ["Không có gốc", "No root"], ["Trả về <b>0</b> ngay.", "Return <b>0</b> right away."], { lines: [0] });
    else {
      let queue = [0], depth = 1;
      const calc = () => [{ c: "g2", t: `depth <strong>${depth}</strong>` }];
      push(2, ["Hàng đợi bắt đầu với gốc", "The queue starts with the root"], ["Gốc ở tầng 1, nên <b>depth = 1</b>.", "The root is on floor 1, so <b>depth = 1</b>."], { queue: [...queue], calc: calc(), floor: 1, lines: [0, 1] });
      search: while (queue.length) {
        for (let left = queue.length; left > 0; left--) {
          const k = queue.shift();
          seen.push(k);
          if (leaf(k)) {
            answer = depth;
            push(2, [`${show(T[k].v)} là lá!`, `${show(T[k].v)} is a leaf!`], [`Không có con nào. Đây là lá đầu tiên, ở tầng <b>${depth}</b>. <b>Dừng ngay.</b>`, `It has no children. This is the first leaf, on floor <b>${depth}</b>. <b>Stop at once.</b>`], { now: k, hit: true, queue: [...queue], calc: calc(), floor: depth, lines: [3, 4, 5, 6] });
            break search;
          }
          const kids = [T[k].l, T[k].r].filter((x) => x !== undefined);
          queue.push(...kids);
          push(2, [`${show(T[k].v)} chưa phải lá`, `${show(T[k].v)} is not a leaf`], [`Cho <b>${kids.map((x) => show(T[x].v)).join(", ")}</b> vào cuối hàng đợi.${left === 1 ? " Hết tầng này." : ""}`, `Put <b>${kids.map((x) => show(T[x].v)).join(", ")}</b> at the end of the queue.${left === 1 ? " This floor is done." : ""}`], { now: k, kids, queue: [...queue], calc: calc(), floor: depth, lines: left === 1 ? [3, 4, 7, 8, 9] : [3, 4, 7, 8] });
        }
        depth++;
      }
    }
    if (answer !== plain) throw new Error("recorded run differs from the recursion");

    const end = { path: T.length ? path(seen[seen.length - 1]) : [] }, unseen = T.length - seen.length;
    push(3, ["Xong", "Done"], unseen ? [`Đáp án là <b>${answer}</b>. Còn ${unseen} nút không cần xem tới.`, `The answer is <b>${answer}</b>. ${unseen} node${unseen === 1 ? " was" : "s were"} never looked at.`] : [`Đáp án là <b>${answer}</b>.`, `The answer is <b>${answer}</b>.`], { ...end, lines: [T.length ? 6 : 0] });
    push(3, ["Chi phí", "Cost"], ["Xấu nhất xem mọi nút: thời gian <b>O(n)</b>, thường dừng sớm hơn. Hàng đợi chứa nhiều nhất <b>O(n)</b> nút.", "At worst every node is seen: <b>O(n)</b> time, often stopping earlier. The queue holds at most <b>O(n)</b> nodes."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về cái <b>gần nhất</b>? Duyệt theo chiều rộng (BFS) thì lần gặp <b>đầu tiên</b> là đáp án.", "Asked for the <b>nearest</b> something? With breadth-first search (BFS), the <b>first</b> hit is the answer."], end);
    return { T, answer, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(1, ...T.map((t) => t.d)), pitch = Math.min(76, (W - 12) / Math.max(4, n)), d = Math.min(44, pitch + 2), lh = 68, top = 34, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + (T[k].d - 1) * lh, show = (v) => String(v).replace("-", "−");
    const c = 38, step = Math.min(46, (W - 4) / 8), base = top + (deep - 1) * lh + d / 2, qy = base + 62, left = Math.max(2, W / 2 - 170), size = (v, w) => Math.min(20, w * .46, (w - 6) / show(v).length * 1.7);
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    if (st.floor) g.box("floorband", W / 2, top + (st.floor - 1) * lh, Math.min(W - 2, Math.max(n * pitch + 30, 160)), d + 14, { layer: 0, c: "g2", fill: "none", dash: true, r: 10 });
    T.forEach((t, k) => {
      const on = st.path?.includes(k), now = st.now === k, kid = st.kids?.includes(k), wait = st.queue?.includes(k), trap = st.one === k, col = trap ? "red" : on || now && st.hit ? "g2" : now ? "g0" : wait ? "g1" : "soft";
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: on || kid ? 4 : 2, c: on ? "g2" : kid ? "g1" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: size(t.v, d), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: on || now || trap, pop: now, dim: st.seen.includes(k) && !on && !now ? .5 : undefined });
    });
    if (st.queue) {
      g.text("lq", left, qy - c / 2 - 14, ["hàng đợi", "queue"], { a: "start", size: 15, c: "g1", bold: true });
      st.queue.forEach((k, i) => g.box("q" + k, left + c / 2 + i * step, qy, c, c, { t: show(T[k].v), size: size(T[k].v, c), c: "g1", fill: "tint", from: [X(k), Y(k)] }));
      if (!st.queue.length) g.text("qe", left, qy, ["rỗng", "empty"], { a: "start", size: 15 });
    }
    g.text("floor", 0, qy + c / 2 + 8, "");
  },
};
