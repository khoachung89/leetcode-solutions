const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 145, Binary Tree Postorder Traversal. A node waits on the stack until both of its branches are finished, and only then is it written down. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a tree traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, null, 8]] },
    deep: { name: ["Cây sâu hơn", "A deeper tree"], input: [[1, 2, 3, 4, 5, null, 8, null, null, 6, 7]] },
    right: { name: ["Chỉ có nhánh phải", "Right branches only"], input: [[1, null, 2, null, 3]] },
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
    "result, stack = [], []",
    "node, last = root, None",
    "while node or stack:",
    "    while node:",
    "        stack.append(node)",
    "        node = node.left",
    "    top = stack[-1]",
    "    if top.right and top.right is not last:",
    "        node = top.right",
    "    else:",
    "        result.append(top.val)",
    "        last = stack.pop()",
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
    const plain = [];
    let column = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = column++; walk(T[k].r); plain.push(k); };
    walk(T.length ? 0 : undefined);
    const names = (ks) => ks.length ? ks.map((k) => show(T[k].v)).join(", ") : "—";
    const stack = [], out = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], out: [...out], ...extra });

    push(0, ["Duyệt cây theo thứ tự sau", "Walk the tree in postorder"], ["Với <b>mỗi nút</b>: đi hết nhánh trái, hết nhánh phải, rồi <b>cuối cùng</b> mới ghi nút đó.", "At <b>every node</b>: finish the left branch, finish the right branch, and write the node down <b>last</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], T.length ? [`<b>${names(plain)}</b>. Con luôn đứng trước cha, nên gốc nằm cuối.`, `<b>${names(plain)}</b>. Children always come before their parent, so the root is last.`] : ["Cây rỗng nên kết quả là <b>danh sách rỗng</b>.", "The tree is empty, so the result is <b>an empty list</b>."]);
    push(1, ["Mỗi nút được ghé hai lần", "Each node is passed twice"], ["Quay lại một nút từ <b>bên trái</b> thì chưa được ghi, còn phải đi phải. Quay lại từ <b>bên phải</b> mới được ghi.", "Coming back from the <b>left</b>, a node is not ready: the right side is still to do. Coming back from the <b>right</b>, it is."], { wrong: T.length ? 0 : undefined });
    push(1, ["Nhớ nút vừa ghi xong", "Remember the last node written"], ["Nếu nút vừa ghi chính là <b>con phải</b> của nút trên cùng, thì bên phải đã xong. Chỉ cần một biến <b>last</b>.", "If the last node written is the <b>right child</b> of the top one, its right side is done. One variable, <b>last</b>, is enough."]);

    let node = T.length ? 0 : undefined, last;
    if (node === undefined) push(2, ["Không có gì để duyệt", "Nothing to walk"], ["Không có nút, ngăn xếp cũng rỗng, nên vòng lặp <b>không chạy</b>.", "There is no node and the stack is empty, so the loop <b>never runs</b>."], { row: true, lines: [0, 1, 2] });
    while (node !== undefined || stack.length) {
      if (node !== undefined) {
        const seen = [];
        while (node !== undefined) { stack.push(node); seen.push(node); node = T[node].l; }
        push(2, seen.length > 1 ? [`Đi trái: gác ${names(seen)}`, `Go left: set aside ${names(seen)}`] : [`Gác ${names(seen)} lại`, `Set aside ${names(seen)}`], [`<b>${show(T[seen[seen.length - 1]].v)}</b> không có con trái, nên dừng ở đây.`, `<b>${show(T[seen[seen.length - 1]].v)}</b> has no left child, so we stop there.`], { row: true, seen, lines: [2, 3, 4, 5] });
      }
      const k = stack[stack.length - 1], r = T[k].r;
      if (r !== undefined && r !== last) {
        node = r;
        push(2, [`${show(T[k].v)} còn nhánh phải`, `${show(T[k].v)} still has a right branch`], [`Chưa được ghi. <b>Để nó lại</b> trong ngăn xếp và rẽ sang <b>${show(T[r].v)}</b>.`, `Not ready yet. <b>Leave it</b> on the stack and turn to <b>${show(T[r].v)}</b>.`], { row: true, turn: r, seen: [k], lines: [6, 7, 8] });
        continue;
      }
      stack.pop();
      out.push(k);
      push(2, [`Ghi ${show(T[k].v)}`, `Write down ${show(T[k].v)}`], r === undefined ? ["Không có nhánh phải, nên hai bên <b>đều đã xong</b>.", "There is no right branch, so both sides <b>are done</b>."] : [`Vừa ghi xong con phải <b>${show(T[r].v)}</b>, nên hai bên <b>đều đã xong</b>.`, `Its right child <b>${show(T[r].v)}</b> was just written, so both sides <b>are done</b>.`], { row: true, now: k, lines: [6, 7, 9, 10, 11] });
      last = k;
    }
    if (out.join() !== plain.join()) throw new Error("recorded run differs from the recursion");
    const answer = out.map((k) => T[k].v);

    const end = { row: true, end: true };
    push(3, ["Xong", "Done"], T.length ? [`Kết quả: <b>${names(out)}</b>.`, `The result: <b>${names(out)}</b>.`] : ["Kết quả là <b>danh sách rỗng</b>.", "The result is <b>an empty list</b>."], { ...end, lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút vào và ra ngăn xếp đúng một lần: thời gian <b>O(n)</b>. Ngăn xếp sâu bằng cây: bộ nhớ <b>O(h)</b>.", "Each node enters and leaves the stack once: <b>O(n)</b> time. The stack is as deep as the tree: <b>O(h)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dùng thứ tự sau khi cha <b>cần kết quả của các con</b>: chiều cao, tổng nhánh, xóa cây.", "Use postorder when a parent <b>needs its children's results</b>: heights, branch sums, deleting a tree."], end);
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
