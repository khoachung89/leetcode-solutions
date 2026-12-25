const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 94, Binary Tree Inorder Traversal. A stack remembers the way back while the walk goes left, visits the node and then turns right. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a tree traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, null, 8, null, null, 6, 7]] },
    right: { name: ["Chỉ có nhánh phải", "Right branches only"], input: [[1, null, 2, null, 3]] },
    left: { name: ["Chỉ có nhánh trái", "Left branches only"], input: [[3, 2, null, 1]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .85, .6, .4][d] ? (count++, [1 + Math.floor(Math.random() * 20), grow(d + 1), grow(d + 1)]) : null;
    const out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "result, stack, node = [], [], root",
    "while node or stack:",
    "    while node:",
    "        stack.append(node)",
    "        node = node.left",
    "    node = stack.pop()",
    "    result.append(node.val)",
    "    node = node.right",
    "return result",
  ],

  record([list]) {
    const T = [], steps = [], show = (v) => String(v).replace("-", "−");
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
    }
    const plain = [], walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = plain.length; plain.push(k); walk(T[k].r); };
    walk(T.length ? 0 : undefined);
    const names = (ks) => ks.length ? ks.map((k) => show(T[k].v)).join(", ") : "—";
    let stack = [], out = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], out: [...out], ...extra });

    push(0, ["Duyệt cây theo thứ tự giữa", "Walk the tree in order"], ["Với <b>mỗi nút</b>: đi hết nhánh trái, ghi nút đó, rồi đi nhánh phải.", "At <b>every node</b>: finish the left branch, write the node down, then do the right branch."]);
    push(0, ["Kết quả mong muốn", "What we want"], T.length ? [`<b>${names(plain)}</b>. Đúng bằng thứ tự các nút từ <b>trái sang phải</b> trong hình.`, `<b>${names(plain)}</b>. It is exactly the nodes from <b>left to right</b> in the picture.`] : ["Cây rỗng nên kết quả là <b>danh sách rỗng</b>.", "The tree is empty, so the result is <b>an empty list</b>."], { sweep: true });
    push(1, ["Gặp nút nào ghi nút đó?", "Write each node as we meet it?"], ["Gốc sẽ bị ghi <b>đầu tiên</b>, trong khi mọi nút bên trái nó phải được ghi trước.", "The root would be written <b>first</b>, although everything to its left has to come before it."], { wrong: T.length ? 0 : undefined });
    push(1, ["Cần nhớ đường quay lại", "Remember the way back"], ["Khi đi xuống trái, ta <b>gác lại</b> các nút đi qua. Nút gác sau cùng được lấy ra trước: đó là một <b>ngăn xếp</b>.", "Going down left, we <b>set aside</b> the nodes we pass. The last one set aside is taken first: that is a <b>stack</b>."]);

    let node = T.length ? 0 : undefined;
    if (node === undefined) push(2, ["Không có gì để duyệt", "Nothing to walk"], ["Không có nút, ngăn xếp cũng rỗng, nên vòng lặp <b>không chạy</b>.", "There is no node and the stack is empty, so the loop <b>never runs</b>."], { row: true, lines: [0, 1] });
    while (node !== undefined || stack.length) {
      if (node !== undefined) {
        const seen = [];
        while (node !== undefined) { stack.push(node); seen.push(node); node = T[node].l; }
        push(2, seen.length > 1 ? [`Đi trái: gác ${names(seen)}`, `Go left: set aside ${names(seen)}`] : [`Gác ${names(seen)} lại`, `Set aside ${names(seen)}`], [`<b>${show(T[seen[seen.length - 1]].v)}</b> không có con trái, nên dừng ở đây.`, `<b>${show(T[seen[seen.length - 1]].v)}</b> has no left child, so we stop there.`], { row: true, seen, lines: [1, 2, 3, 4] });
      }
      const k = stack.pop();
      out.push(k);
      node = T[k].r;
      push(2, [`Lấy ${show(T[k].v)} ra và ghi lại`, `Take ${show(T[k].v)} and write it down`], node === undefined ? stack.length ? ["Bên trái đã xong. Không có con phải, nên <b>quay lại ngăn xếp</b>.", "Its left side is done. There is no right child, so <b>go back to the stack</b>."] : ["Không có con phải và ngăn xếp cũng rỗng: <b>đã đi hết cây</b>.", "No right child, and the stack is empty: <b>the whole tree is done</b>."] : [`Bên trái đã xong. Tiếp theo rẽ sang con phải <b>${show(T[node].v)}</b>.`, `Its left side is done. Next, turn to the right child <b>${show(T[node].v)}</b>.`], { row: true, now: k, turn: node, lines: [5, 6, 7] });
    }
    if (out.join() !== plain.join()) throw new Error("recorded run differs from the recursion");
    const answer = out.map((k) => T[k].v);

    const end = { row: true, end: true };
    push(3, ["Xong", "Done"], T.length ? [`Kết quả: <b>${names(out)}</b>.`, `The result: <b>${names(out)}</b>.`] : ["Kết quả là <b>danh sách rỗng</b>.", "The result is <b>an empty list</b>."], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút vào và ra ngăn xếp đúng một lần: thời gian <b>O(n)</b>. Ngăn xếp sâu bằng cây: bộ nhớ <b>O(h)</b>.", "Each node enters and leaves the stack once: <b>O(n)</b> time. The stack is as deep as the tree: <b>O(h)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đệ quy cũng dùng ngăn xếp, chỉ là ẩn đi. Với <b>cây tìm kiếm</b>, thứ tự giữa cho ra các số <b>tăng dần</b>.", "Recursion uses a stack too, only hidden. On a <b>search tree</b>, inorder gives the values in <b>increasing order</b>."], end);
    return { T, answer, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), pitch = Math.min(76, (W - 6) / Math.max(4, n)), d = Math.min(44, pitch + 4), lh = 66, top = 28, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−");
    const base = top + deep * lh + d / 2, c = Math.min(38, pitch - 3), rs = base + 56, ro = rs + 80, C = (k) => W / 2 + (k - (Math.max(4, n) - 1) / 2) * pitch, size = (v, w) => Math.min(20, w * .46, (w - 6) / show(v).length * 1.7);
    if (!n) g.text("none", W / 2, top + 6, ["cây rỗng", "empty tree"], { size: 18 });
    T.forEach((t, k) => {
      const done = st.out.includes(k), wait = st.stack.includes(k), now = st.now === k || st.wrong === k, next = st.turn === k, fresh = st.seen?.includes(k), col = st.wrong === k ? "red" : now || done ? "g2" : wait ? "g1" : next ? "g0" : "soft";
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: next || fresh && st.seen[0] !== k ? 4 : 2, c: next ? "g0" : fresh && st.seen[0] !== k ? "g1" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: size(t.v, d), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: now || next || fresh, pop: now });
    });
    if (st.sweep && n) g.line("sweep", W / 2 - (n - 1) / 2 * pitch, base + 22, W / 2 + (n - 1) / 2 * pitch, base + 22, { arrow: true, c: "g2", w: 3 });
    if (st.row) {
      g.text("ls", C(0) - c / 2, rs - c / 2 - 13, ["ngăn xếp", "stack"], { a: "start", size: 15, c: "g1", bold: true });
      g.text("lo", C(0) - c / 2, ro - c / 2 - 13, ["kết quả", "result"], { a: "start", size: 15, c: "g2", bold: true });
      st.stack.forEach((k, i) => g.box("c" + k, C(i), rs, c, c, { t: show(T[k].v), size: size(T[k].v, c), c: "g1", fill: "tint", on: i === st.stack.length - 1, from: [X(k), Y(k)] }));
      st.out.forEach((k, i) => g.box("c" + k, C(i), ro, c, c, { t: show(T[k].v), size: size(T[k].v, c), c: "g2", fill: "tint", on: st.now === k, from: [X(k), Y(k)] }));
    }
    g.text("floor", 0, ro + c / 2 + 8, "");
  },
};
