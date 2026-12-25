const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 872, Leaf-Similar Trees. Collect the leaves of each tree from left to right, then compare the two lists. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary tree leaf visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 1, 6, 2, 9, 8], [7, 6, 4, null, null, 5, 8, 2, 9]] },
    no: { name: ["Khác thứ tự", "Another order"], input: [[1, 2, 3], [1, 3, 2]] },
    chain: { name: ["Khác số nút", "Different sizes"], input: [[1, 2, null, 3], [3]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), leaves = Array.from({ length: 2 + f(3) }, () => 1 + f(9)), other = [...leaves];
    if (f(2)) other[f(other.length)] = 1 + f(9);
    const grow = (a) => { if (a.length === 1) return [a[0], null, null]; const k = 1 + f(a.length - 1); return [1 + f(9), grow(a.slice(0, k)), grow(a.slice(k))]; };
    const list = (root) => { const out = [], q = [root]; while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); } while (out[out.length - 1] === null) out.pop(); return out; };
    return [list(grow(leaves)), list(grow(other))];
  },
  code: [
    "def leaves(root):",
    "    found, stack = [], [root]",
    "    while stack:",
    "        node = stack.pop()",
    "        if not node.left and not node.right:",
    "            found.append(node.val)",
    "        if node.right: stack.append(node.right)",
    "        if node.left: stack.append(node.left)",
    "    return found",
    "return leaves(root1) == leaves(root2)",
  ],

  record(lists) {
    const trees = lists.map((list) => {
      const T = [{ v: list[0], p: -1, d: 0 }];
      for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
      let col = 0;
      const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); };
      walk(0);
      return T;
    }), steps = [], found = [[], []];
    // Reference answer: plain recursion on both trees.
    const deep = (T, i) => i === undefined ? [] : T[i].l === undefined && T[i].r === undefined ? [T[i].v] : [...deep(T, T[i].l), ...deep(T, T[i].r)], A = deep(trees[0], 0), B = deep(trees[1], 0), plain = A.join() === B.join();
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, found: found.map((f) => [...f]), ...extra }), name = [["cây 1", "tree 1"], ["cây 2", "tree 2"]];

    push(0, ["Hai cây có cùng dãy lá?", "Do both trees have the same leaves?"], ["Lá là nút <b>không có con</b>. Đọc các lá từ trái sang phải ở mỗi cây, hai dãy có <b>giống hệt nhau</b> không?", "A leaf is a node with <b>no children</b>. Read each tree's leaves from left to right: are the two lists <b>identical</b>?"]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], [`Cây 1: <b>${A.join(", ")}</b>. Cây 2: <b>${B.join(", ")}</b>.`, `Tree 1: <b>${A.join(", ")}</b>. Tree 2: <b>${B.join(", ")}</b>.`], { glow: true });
    push(1, ["Lấy lá theo từng tầng?", "Collect the leaves level by level?"], ["Không đúng: lá ở tầng trên có thể nằm <b>bên phải</b> lá ở tầng dưới. Thứ tự sẽ bị đảo.", "Wrong: a leaf on an upper level may lie <b>to the right of</b> a deeper one. The order would be mixed up."], { glow: true });
    push(1, ["Đi sâu, bên trái trước", "Go deep, left side first"], ["Đi như vậy thì gặp lá <b>đúng thứ tự trái sang phải</b>, bất kể lá nằm sâu bao nhiêu.", "Walking this way meets the leaves <b>from left to right</b>, however deep they lie."]);

    trees.forEach((T, k) => {
      let stack = [0], path = [];
      const total = k ? B.length : A.length;
      push(2, [`Bắt đầu ${name[k][0]}`, `Start with ${name[k][1]}`], ["Danh sách lá còn trống.", "The list of leaves is empty."], { k, lines: [9, 0, 1] });
      while (stack.length) {
        const i = stack.pop(), { v, l, r } = T[i];
        path.push(i);
        if (r !== undefined) stack.push(r);
        if (l !== undefined) stack.push(l);
        if (l !== undefined || r !== undefined) continue;
        found[k].push(i);
        push(2, [`Lá ${v}`, `Leaf ${v}`], [`Lá thứ ${found[k].length} của ${name[k][0]}.${found[k].length === total ? " <b>Hết cây.</b>" : ""}`, `Leaf number ${found[k].length} of ${name[k][1]}.${found[k].length === total ? " <b>The tree is done.</b>" : ""}`], { k, now: i, path, lines: path.length > 1 ? [2, 3, 6, 7, 4, 5] : [2, 3, 4, 5] });
        path = [];
      }
    });
    const vals = found.map((f, k) => f.map((i) => trees[k][i].v)), answer = vals[0].length === vals[1].length && vals[0].every((v, i) => v === vals[1][i]);
    if (answer !== plain) throw new Error("recorded run differs from recursion");
    let bad = -1;
    if (!answer) { bad = 0; while (vals[0][bad] === vals[1][bad]) bad++; }
    push(2, ["So hai dãy", "Compare the lists"], answer ? ["Từng cặp đều <b>bằng nhau</b>.", "Every pair is <b>equal</b>."] : vals[0].length !== vals[1].length && (vals[0][bad] === undefined || vals[1][bad] === undefined) ? ["Một dãy <b>dài hơn</b> dãy kia.", "One list is <b>longer</b>."] : [`Lá thứ ${bad + 1}: <b>${vals[0][bad]} ≠ ${vals[1][bad]}</b>.`, `Leaf ${bad + 1}: <b>${vals[0][bad]} ≠ ${vals[1][bad]}</b>.`], { cmp: true, bad, lines: [9] });

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { cmp: true, bad, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n + m)</b>. Bộ nhớ cho ngăn xếp và danh sách lá.", "Each node once: <b>O(n + m)</b> time. Memory for the stack and the lists of leaves."], { cmp: true, bad });
    push(3, ["Điều nên nhớ", "What to remember"], ["Với ngăn xếp, muốn thăm trái trước thì phải <b>cho phải vào trước</b>. Trước, giữa hay sau thì thứ tự các lá <b>vẫn như nhau</b>.", "With a stack, to visit left first <b>push right first</b>. Pre-, in- or post-order, the leaves come in <b>the same order</b>."], { cmp: true, bad });
    return { trees, answer, steps };
  },

  draw(st, g, { trees }) {
    const { W } = g, side = W >= 700, n = trees.map((T) => T.length), room = side ? W / 2 - 16 : W - 14, pitch = Math.min(58, room / Math.max(...n, 4)), d = Math.min(38, pitch * 1.25), lh = 52, deep = trees.map((T) => Math.max(...T.map((t) => t.d))), most = Math.max(...deep), H = side ? [0, 0].map(() => 52 + most * lh) : deep.map((v) => 52 + v * lh), q = Math.min(46, (W - 70) / Math.max(...trees.map((T) => T.filter((t) => t.l === undefined && t.r === undefined).length), 4));
    const cx = side ? [W / 4, W * 3 / 4] : [W / 2, W / 2], top = side ? [44, 44] : [44, 44 + H[0] + 20], low = side ? 44 + H[0] + 12 : top[1] + H[1] + 8;
    trees.forEach((T, k) => {
      const X = (i) => cx[k] + (T[i].x - (n[k] - 1) / 2) * pitch, Y = (i) => top[k] + T[i].d * lh, col = k ? "g1" : "g0";
      g.text("t" + k, cx[k], top[k] - 32, k ? ["cây 2", "tree 2"] : ["cây 1", "tree 1"], { size: 15, c: col });
      T.forEach((t, i) => { const leaf = t.l === undefined && t.r === undefined, got = st.found[k].includes(i), now = st.k === k && st.now === i, walk = st.k === k && st.path?.includes(i); if (t.p >= 0) g.line(`e${k}_${i}`, X(t.p), Y(t.p), X(i), Y(i), { layer: 1, w: walk ? 4 : 2, c: walk ? col : "line" }); g.box(`n${k}_${i}`, X(i), Y(i), d, d, { t: String(t.v), size: Math.min(18, d * .48, (d - 4) / String(t.v).length * 1.7), r: d / 2, layer: 2, c: got || leaf && st.glow ? "g2" : walk ? col : "soft", fill: got || walk || leaf && st.glow ? "tint" : "pane", on: now, dim: st.k !== undefined && st.k !== k && .5 }); });
      if (st.part < 2) return;
      const y = low + k * 46, x0 = W / 2 - (st.cmp ? Math.max(st.found[0].length, st.found[1].length) : Math.max(...trees.map((T) => T.filter((t) => t.l === undefined && t.r === undefined).length))) * q / 2 + 20;
      g.text("r" + k, x0 - 30, y, k ? ["lá 2", "leaves 2"] : ["lá 1", "leaves 1"], { size: 14, c: col });
      st.found[k].forEach((i, j) => { const bad = st.cmp && st.bad === j, ok = st.cmp && (st.bad < 0 || j < st.bad); g.box(`f${k}_${i}`, x0 + (j + .5) * q + 6, y, q - 7, 36, { t: String(T[i].v), size: Math.min(18, (q - 11) / String(T[i].v).length * 1.7), c: bad ? "red" : ok ? "g2" : col, fill: "tint", on: bad || st.k === k && st.now === i, from: [X(i), Y(i)] }); });
    });
    g.text("floor", 0, low + 74, "");
  },
};
