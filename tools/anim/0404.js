const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 404, Sum of Left Leaves. Every node on the stack remembers whether it is a left child, so a leaf knows at once if it counts. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a depth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 20, null, null, 15, 7]] },
    trap: { name: ["Con trái nhưng không phải lá", "A left child that is no leaf"], input: [[1, 2, 3, 4, 5]] },
    none: { name: ["Không có lá trái", "No left leaf"], input: [[1, null, 2, null, 3]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .92, .65, .4][d] ? (count++, [1 + Math.floor(Math.random() * 9), grow(d + 1), grow(d + 1)]) : null, out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "total = 0",
    "stack = [(root, False)] if root else []",
    "while stack:",
    "    node, is_left = stack.pop()",
    "    if node is a leaf:",
    "        if is_left: total += node.val",
    "        continue",
    "    if node.left: stack.append((node.left, True))",
    "    if node.right: stack.append((node.right, False))",
    "return total",
  ],

  record([list]) {
    const T = [], steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v);
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1, left: side === "l" }); }
        k++;
      }
    }
    let column = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = column++; walk(T[k].r); };
    walk(T.length ? 0 : undefined);
    const leaf = (k) => T[k].l === undefined && T[k].r === undefined, goals = T.map((_, k) => k).filter((k) => leaf(k) && T[k].left), plain = goals.reduce((a, k) => a + T[k].v, 0), seen = [], got = [];
    let total = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], got: [...got], ...extra }), sum = () => [{ c: "g2", t: [`tổng <strong>${show(total)}</strong>`, `total <strong>${show(total)}</strong>`] }];

    push(0, ["Cộng các lá nằm bên trái", "Add up the left leaves"], ["Phải thỏa <b>cả hai</b>: là <b>lá</b> (không có con) và là <b>con trái</b> của cha nó.", "A node must be <b>both</b>: a <b>leaf</b> (no children) and the <b>left child</b> of its parent."]);
    push(0, [`Ở đây tổng là ${show(plain)}`, `Here the total is ${show(plain)}`], goals.length ? [`${goals.map((k) => par(T[k].v)).join(" + ")} = <b>${show(plain)}</b>.`, `${goals.map((k) => par(T[k].v)).join(" + ")} = <b>${show(plain)}</b>.`] : ["Không có lá trái nào.", "There is no left leaf."], { goal: goals });
    push(1, ["Đứng ở lá, nhìn không ra", "A leaf cannot tell"], ["Một nút không biết mình là con trái hay con phải. <b>Chỉ cha nó mới biết</b>.", "A node does not know whether it is a left or a right child. <b>Only its parent does</b>."]);
    push(1, ["Để cha nói trước cho con", "Let the parent pass it on"], ["Khi đưa con vào ngăn xếp, <b>ghi kèm</b> một dấu: trái hay phải. Gốc không là con của ai, nên tính là “không trái”.", "When a child goes on the stack, <b>attach a mark</b>: left or right. The root is nobody's child, so it counts as “not left”."]);

    const stack = T.length ? [0] : [];
    push(2, T.length ? ["Bắt đầu ở gốc", "Start at the root"] : ["Cây rỗng", "An empty tree"], T.length ? ["Tổng là 0. Trong ngăn xếp chỉ có gốc.", "The total is 0. Only the root is on the stack."] : ["Ngăn xếp rỗng, vòng lặp <b>không chạy</b>.", "The stack is empty, the loop <b>never runs</b>."], { wait: [...stack], calc: sum(), lines: [0, 1] });
    while (stack.length) {
      const k = stack.pop(), isLeaf = leaf(k), hit = isLeaf && Boolean(T[k].left), v = show(T[k].v), was = total;
      seen.push(k);
      if (hit) { total += T[k].v; got.push(k); }
      if (!isLeaf) { if (T[k].l !== undefined) stack.push(T[k].l); if (T[k].r !== undefined) stack.push(T[k].r); }
      const kids = [["l", "trái", "left"], ["r", "phải", "right"]].filter(([s]) => T[k][s] !== undefined);
      push(2, hit ? [`${v}: lá trái, cộng vào`, `${v}: a left leaf, add it`] : isLeaf ? [`${v}: lá, nhưng không phải bên trái`, `${v}: a leaf, but not a left one`] : [`${v}: còn con, đi tiếp`, `${v}: has children, go on`], hit ? [`${show(was)} + ${par(T[k].v)} = <b>${show(total)}</b>.`, `${show(was)} + ${par(T[k].v)} = <b>${show(total)}</b>.`] : isLeaf ? ["Không cộng.", "It is not added."] : [`Đưa vào ngăn xếp: ${kids.map(([s, vi]) => `<b>${show(T[T[k][s]].v)}</b> (${vi})`).join(", ")}.`, `Put on the stack: ${kids.map(([s, , en]) => `<b>${show(T[T[k][s]].v)}</b> (${en})`).join(", ")}.`], { now: k, hit, miss: isLeaf && !hit, wait: [...stack], calc: sum(), lines: hit ? [2, 3, 4, 5, 6] : isLeaf ? [2, 3, 4, 5, 6] : [2, 3, 4, 7, 8] });
    }
    if (total !== plain) throw new Error("recorded run differs from filtering the nodes");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(total)}</b>.`, `Return <b>${show(total)}</b>.`], { goal: goals, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút xét một lần: thời gian <b>O(n)</b>. Ngăn xếp sâu theo cây: bộ nhớ <b>O(h)</b>.", "Each node is seen once: <b>O(n)</b> time. The stack follows the height: <b>O(h)</b> memory."], { goal: goals });
    push(3, ["Điều nên nhớ", "What to remember"], ["Nút cần biết điều gì về <b>phía trên nó</b>? Hãy <b>gửi kèm thông tin</b> khi đi xuống.", "Does a node need to know something about <b>what is above</b>? <b>Send it along</b> on the way down."], { goal: goals });
    return { T, answer: total, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), pitch = Math.min(80, (W - 12) / Math.max(4, n)), d = Math.min(46, pitch + 2), lh = 72, top = 38, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−");
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    T.forEach((t, k) => {
      const now = st.now === k, wait = st.wait?.includes(k), good = st.goal?.includes(k) || st.got.includes(k), col = now ? st.hit ? "g2" : st.miss ? "red" : "g0" : good ? "g2" : wait ? "g1" : "soft";
      // Left edges are drawn thicker once the marks have been introduced.
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: t.left && st.part ? 4 : 2, c: t.left && st.part ? "g3" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: Math.min(20, d * .46, (d - 6) / show(t.v).length * 1.7), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: now || good, pop: now, dim: st.seen.includes(k) && !now && !good && st.part === 2 ? .4 : undefined });
    });
    const low = top + deep * lh + d / 2 + 24;
    if (st.part) g.text("cap", W / 2, low, st.wait?.length ? W < 500 ? ["tím: nhánh trái · cam: đang chờ", "purple: left · orange: waiting"] : ["tím: nhánh trái · cam: đang chờ trong ngăn xếp", "purple: left branch · orange: waiting on the stack"] : ["tím: nhánh trái", "purple: left branch"], { size: 14, c: "soft" });
    g.text("floor", 0, low + 12, "");
  },
};
