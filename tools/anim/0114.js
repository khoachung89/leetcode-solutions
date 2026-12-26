const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 114, Flatten Binary Tree to Linked List. At each node with a left subtree, the right subtree is hung under the last node of the left one, then the left subtree swings over to the right. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a pointer rewiring visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 5, 3, 4, null, 6]] },
    full: { name: ["Cây đầy", "Full tree"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    chain: { name: ["Chuỗi lệch trái", "Leaning left"], input: [[1, 2, null, 3, null, 4]] },
  },
  random() {
    const value = () => Math.floor(Math.random() * 30) - 5;
    // A small tree: at most 4 levels, 4 nodes on a level and 8 nodes in all.
    const list = [value()], wide = [1];
    let level = [0], count = 1;
    for (let d = 1; d < 4 && level.length; d++) {
      const next = [];
      wide[d] = 0;
      for (const node of level) for (let side = 0; side < 2; side++) {
        const grow = node !== null && wide[d] < 4 && count < 8 && Math.random() < [0, .95, .7, .45][d];
        if (node !== null) { list.push(grow ? value() : null); if (grow) { next.push(count++); wide[d]++; } }
      }
      level = next;
    }
    while (list[list.length - 1] === null) list.pop();
    return count > 7 ? PROBLEM.random() : [list];
  },
  code: [
    "node = root",
    "while node:",
    "    if node.left:",
    "        tail = node.left",
    "        while tail.right: tail = tail.right",
    ["        tail.right = node.right   # phải treo dưới tail", "        tail.right = node.right   # right side under tail"],
    ["        node.right = node.left    # trái dời sang phải", "        node.right = node.left    # left side moves over"],
    "        node.left = None",
    "    node = node.right",
  ],

  record([list]) {
    // Pointers of node k: left[k], right[k], or -1
    const val = [], left = [], right = [], steps = [], show = (v) => String(v).replace("-", "−"), names = (ks) => ks.map((k) => show(val[k])).join(", ");
    if (list.length) {
      val.push(list[0]); left.push(-1); right.push(-1);
      for (let q = 0, k = 1; k < list.length; q++) for (const side of [left, right]) {
        if (k < list.length && list[k] !== null) { side[q] = val.length; val.push(list[k]); left.push(-1); right.push(-1); }
        k++;
      }
    }
    const n = val.length, under = (k) => k < 0 ? [] : [k, ...under(left[k]), ...under(right[k])], order = under(n ? 0 : -1), L0 = [...left], R0 = [...right];
    // Where to draw every node: column = inorder place, row = depth
    const layout = () => { const at = []; let x = 0; const go = (k, d) => { if (k < 0) return; go(left[k], d + 1); at[k] = [x++, d]; go(right[k], d + 1); }; go(n ? 0 : -1, 0); return at; };
    let at = layout(), done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at, left: [...left], right: [...right], done, ...extra });

    push(0, ["Duỗi cây thành một chuỗi", "Straighten the tree into a chain"], ["Mỗi nút chỉ còn <b>con phải</b>, theo đúng thứ tự preorder: gốc, trái, phải. Phải sửa <b>ngay trên cây</b>.", "Every node keeps only a <b>right child</b>, in preorder: root, left, right. Rewire <b>the tree itself</b>."]);
    if (n) { for (let i = 0; i < n; i++) { left[order[i]] = -1; right[order[i]] = i + 1 < n ? order[i + 1] : -1; } }
    const old = at;
    at = layout();
    push(0, n ? ["Kết quả cần có", "What it should become"] : ["Cây rỗng", "An empty tree"], n ? [`Chuỗi <b>${names(order)}</b>. Mọi con trái đều là null.`, `The chain <b>${names(order)}</b>. Every left child is null.`] : ["Không có nút nào, không phải làm gì.", "There are no nodes, so nothing to do."], { done: n });
    left.splice(0, n, ...L0); right.splice(0, n, ...R0); at = old;
    push(1, ["Ghi preorder ra danh sách rồi nối?", "List the preorder, then relink?"], [`Đúng, nhưng tốn thêm <b>${n} ô nhớ</b>, mỗi nút một ô. Đề hỏi thêm: làm được với bộ nhớ O(1) không?`, `Correct, but it takes <b>${n} extra cell${n === 1 ? "" : "s"}</b>, one per node. The problem also asks: can O(1) memory do?`], { memory: true });
    const both = order.find((k) => left[k] >= 0 && right[k] >= 0);
    if (both === undefined) push(1, ["Dời ngay con trái sang phải?", "Just move the left child over?"], ["Ở cây này thì được. Nhưng nút nào có <b>cả hai con</b> thì con phải cũ bị ghi đè và <b>mất luôn</b>.", "In this tree that works. But at a node with <b>both children</b> the old right child is overwritten and <b>lost</b>."]);
    else {
      const lost = under(right[both]), keep = right[both];
      right[both] = left[both]; left[both] = -1;
      push(1, ["Dời ngay con trái sang phải?", "Just move the left child over?"], [`Tại ${show(val[both])}, ghi đè con phải thì <b>mất ${names(lost)}</b>: không còn đường nào tới ${lost.length === 1 ? "nó" : "chúng"} nữa.`, `At ${show(val[both])}, overwriting the right child <b>loses ${names(lost)}</b>: nothing leads to ${lost.length === 1 ? "it" : "them"} any more.`], { node: both, lost });
      left[both] = right[both]; right[both] = keep;
    }
    push(2, ["Ý chính: tìm chỗ cho cây con phải", "The key: find a place for the right side"], ["Trong preorder, cây con phải đứng sau <b>cả cây con trái</b>. Nút <b>phải nhất</b> của bên trái còn trống con phải: treo vào đó là đúng thứ tự, không mất gì.", "In preorder the right subtree comes after <b>the whole left one</b>. The <b>rightmost</b> node on the left has a free right side: hang it there, in the right order and with nothing lost."], { lines: [0] });

    let node = n ? 0 : -1;
    while (node >= 0) {
      const v = show(val[node]);
      if (left[node] < 0) {
        // Nothing more to splice from here on: go to the end in one step.
        const rest = under(node), plain = rest.every((k) => left[k] < 0);
        if (plain && rest.length > 1) { push(2, ["Phần còn lại đã thẳng", "The rest is already straight"], [`${names(rest)} đều không có con trái, nên node cứ bước sang phải <b>tới hết</b>.`, `${names(rest)}: none has a left child, so node just steps right <b>to the end</b>.`], { group: rest, done: done + rest.length, lines: [1, 2, 8] }); done += rest.length; break; }
        push(2, [`${v} không có con trái`, `${v} has no left child`], right[node] < 0 ? ["Nó đã đúng chỗ, và cũng là nút cuối. Vòng lặp dừng.", "It is in place already, and it is the last node. The loop stops."] : [`Nó đã đúng chỗ. node bước sang phải, tới <b>${show(val[right[node]])}</b>.`, `It is in place already. node steps right, to <b>${show(val[right[node]])}</b>.`], { node, done: done + 1, lines: [1, 2, 8] });
        done++;
        node = right[node];
        continue;
      }
      const a = under(left[node]), b = under(right[node]), walk = [left[node]];
      while (right[walk[walk.length - 1]] >= 0) walk.push(right[walk[walk.length - 1]]);
      const tail = walk[walk.length - 1], w = show(val[tail]), calc = [{ c: "red", t: `node <strong>${v}</strong>` }, { c: "g3", t: `tail <strong>${w}</strong>` }];
      push(2, [`Tại ${v}: tìm tail`, `At ${v}: find tail`], walk.length > 1 ? [`Từ con trái ${show(val[walk[0]])}, cứ đi sang phải tới khi hết đường: <b>tail = ${w}</b>.`, `From the left child ${show(val[walk[0]])}, keep going right until there is no more: <b>tail = ${w}</b>.`] : [`Con trái ${w} không có con phải, nên nó chính là <b>tail</b>.`, `The left child ${w} has no right child, so it is <b>tail</b> itself.`], { node, tail, a, b, walk, calc, lines: [1, 2, 3, 4] });
      if (b.length) {
        const r = right[node];
        right[tail] = r;
        push(2, [`Treo cây con phải dưới ${w}`, `Hang the right subtree under ${w}`], [`tail.right = <b>${show(val[r])}</b>. Giờ ${names(b)} đã có chỗ mới, nên bỏ đường cũ từ ${v} cũng không mất gì.`, `tail.right = <b>${show(val[r])}</b>. Now ${names(b)} ${b.length === 1 ? "has" : "have"} a new place, so the old link from ${v} can go without losing anything.`], { node, tail, a, b, fresh: tail, calc, lines: [5] });
      }
      right[node] = left[node];
      left[node] = -1;
      at = layout();
      push(2, [`Dời cây con trái sang phải`, `Swing the left subtree over`], [b.length ? `node.right = <b>${show(val[right[node]])}</b>, node.left = null. ${v} đã xong, node bước sang ${show(val[right[node]])}.` : `Bên phải của ${v} vốn trống, nên không có gì để treo. node.right = <b>${show(val[right[node]])}</b>, node.left = null.`, b.length ? `node.right = <b>${show(val[right[node]])}</b>, node.left = null. ${v} is done, node steps to ${show(val[right[node]])}.` : `The right side of ${v} was empty, so there is nothing to hang. node.right = <b>${show(val[right[node]])}</b>, node.left = null.`], { node, tail, a, b, fresh: node, calc, done: done + 1, lines: b.length ? [6, 7, 8] : [5, 6, 7, 8] });
      done++;
      node = right[node];
    }
    const chain = [], answer = [];
    for (let k = n ? 0 : -1; k >= 0; k = right[k]) { chain.push(k); if (left[k] >= 0) throw new Error("a left child is left over"); }
    if (chain.join() !== order.join()) throw new Error("the chain is not the preorder");
    chain.forEach((k, i) => { if (i) answer.push(null); answer.push(val[k]); });
    done = n;
    push(3, ["Xong", "Done"], n ? [`Đi theo con phải là ra đúng preorder: <b>${names(chain)}</b>.`, `Following the right children gives exactly the preorder: <b>${names(chain)}</b>.`] : ["Cây rỗng vẫn là cây rỗng.", "The empty tree stays empty."]);
    push(3, ["Chi phí", "Cost"], ["Mỗi cạnh bị đi qua để tìm tail nhiều nhất một lần: thời gian <b>O(n)</b>. Chỉ dùng hai con trỏ: bộ nhớ thêm <b>O(1)</b>.", "Each edge is walked at most once in the search for tail: <b>O(n)</b> time. Only two pointers are used: <b>O(1)</b> extra memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi ghi đè một con trỏ, hãy <b>tìm chỗ mới</b> cho thứ nó đang giữ. Ở đây chỗ đó là nút phải nhất bên trái.", "Before overwriting a pointer, <b>find a new place</b> for what it holds. Here that place is the rightmost node on the left."]);
    return { val, order, answer, steps };
  },

  draw(st, g, { val, order }) {
    const { W } = g, n = val.length, big = W > 600, show = (k) => String(val[k]).replace("-", "−"), size = (k, w) => Math.min(20, w * .46, (w - 8) / show(k).length * 1.7);
    if (!n) { g.text("none", W / 2, 24, ["cây rỗng", "empty tree"], { size: 18 }); return; }
    // The order wanted, green as far as the chain is finished
    const cell = Math.min(big ? 42 : 34, W / n - 4), space = 14, cx = (i) => W / 2 + (i - (n - 1) / 2) * (cell + space > W / n ? W / n : cell + space), y0 = 28 + cell / 2;
    g.text("goal", W / 2, 9, st.memory ? ["danh sách phụ: mỗi nút một ô", "extra list: one cell per node"] : ["preorder: thứ tự cần có (xanh lá: đã xong)", "preorder: the order wanted (green: done)"], { size: 14, c: st.memory ? "red" : "soft", bold: true });
    order.forEach((k, i) => {
      const c = st.memory ? "red" : i < st.done ? "g2" : "line";
      g.box("o" + k, cx(i), y0, cell, cell, { t: show(k), size: size(k, cell), c, fill: c === "line" ? "pane" : "tint" });
      if (i) g.line("oo" + i, cx(i - 1) + cell / 2 + 2, y0, cx(i) - cell / 2 - 2, y0, { c: "soft", layer: 1 });
    });
    const pitch = Math.min(big ? 78 : 52, (W - 6) / Math.max(4, n)), d = Math.min(big ? 42 : 34, pitch - 6), lh = big ? 44 : 41, top = y0 + cell / 2 + 30 + d / 2, X = (k) => W / 2 + (st.at[k][0] - (n - 1) / 2) * pitch, Y = (k) => top + st.at[k][1] * lh;
    const finished = new Set(order.slice(0, st.done));
    val.forEach((_, k) => {
      for (const [name, to] of [["l", st.left[k]], ["r", st.right[k]]]) {
        if (to < 0) continue;
        const fresh = st.fresh === k && name === "r", walked = st.walk?.includes(k) && st.walk.includes(to), bad = st.lost && st.node === k, gone = st.tail !== undefined && st.fresh === st.tail && st.node === k && name === "r", c = fresh || bad ? "red" : walked ? "g3" : finished.has(k) && finished.has(to) ? "g2" : "soft";
        g.line(name + k, X(k), Y(k), X(to), Y(to), { layer: 1, c: gone ? "line" : c, w: fresh || walked || bad ? 4 : 2, dash: gone });
      }
      const now = st.node === k, tail = st.tail === k, lost = st.lost?.includes(k), c = now || lost ? "red" : tail ? "g3" : st.a?.includes(k) ? "g0" : st.b?.includes(k) ? "g1" : finished.has(k) ? "g2" : "soft";
      g.box("n" + k, X(k), Y(k), d, d, { t: show(k), size: size(k, d), r: d / 2, layer: 2, c, fill: c === "soft" || lost ? "pane" : "tint", on: now || tail, dash: lost, edge: lost ? 2 : 1 });
      if (now) g.text("node", X(k) + d / 2 + 5, Y(k) - d / 2 + 1, "node", { a: "start", size: 14, c: "red", bold: true });
      if (tail) g.text("tail", X(k), Y(k) + d / 2 + 11, "tail", { size: 14, c: "g3", bold: true });
    });
    const low = top + (n - 1) * lh + d / 2 + 14;
    g.text("floor", 0, low, "");
    if (st.a) {
      g.text("ka", W / 2 - 8, low, ["xanh dương: cây con trái", "blue: left subtree"], { a: "end", size: 13, c: "g0" });
      if (st.b.length) g.text("kb", W / 2 + 8, low, ["cam: cây con phải", "orange: right subtree"], { a: "start", size: 13, c: "g1" });
    }
  },
};
