const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 144, Binary Tree Preorder Traversal. Each node is written down as soon as it is met, and a stack keeps the right branches for later. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a tree traversal visualizer.",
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
    "result = []",
    "stack = [root] if root else []",
    "while stack:",
    "    node = stack.pop()",
    "    result.append(node.val)",
    "    if node.right: stack.append(node.right)",
    "    if node.left: stack.append(node.left)",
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
    const walk = (k) => { if (k === undefined) return; plain.push(k); walk(T[k].l); T[k].x = column++; walk(T[k].r); };
    walk(T.length ? 0 : undefined);
    const names = (ks) => ks.length ? ks.map((k) => show(T[k].v)).join(", ") : "—";
    const stack = [], out = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], out: [...out], ...extra });

    push(0, ["Duyệt cây theo thứ tự trước", "Walk the tree in preorder"], ["Với <b>mỗi nút</b>: ghi nút đó <b>trước</b>, rồi đi hết nhánh trái, rồi nhánh phải.", "At <b>every node</b>: write it down <b>first</b>, then do the left branch, then the right branch."]);
    push(0, ["Kết quả mong muốn", "What we want"], T.length ? [`<b>${names(plain)}</b>. Cha luôn đứng trước con.`, `<b>${names(plain)}</b>. A parent always comes before its children.`] : ["Cây rỗng nên kết quả là <b>danh sách rỗng</b>.", "The tree is empty, so the result is <b>an empty list</b>."]);
    const fork = T.findIndex((t) => t.l !== undefined && t.r !== undefined);
    push(1, ["Tới ngã rẽ thì sao?", "What happens at a fork?"], fork >= 0 ? [`Tại <b>${show(T[fork].v)}</b> có hai con. Ta đi trái trước, nên phải <b>nhớ con phải</b> để quay lại sau.`, `Node <b>${show(T[fork].v)}</b> has two children. We go left first, so we have to <b>remember the right one</b> for later.`] : ["Khi một nút có hai con, ta đi trái trước, nên phải <b>nhớ con phải</b> để quay lại sau.", "When a node has two children we go left first, so we have to <b>remember the right one</b> for later."], { wrong: fork >= 0 ? fork : undefined });
    push(1, ["Ngăn xếp: vào sau, ra trước", "A stack: last in, first out"], ["Muốn con trái ra trước thì phải <b>cất con phải vào trước</b>, con trái vào sau.", "For the left child to come out first, <b>put the right child in first</b> and the left child after it."]);

    if (T.length) stack.push(0);
    push(2, T.length ? ["Cất gốc vào ngăn xếp", "Put the root on the stack"] : ["Không có gì để duyệt", "Nothing to walk"], T.length ? ["Mỗi vòng lặp sẽ <b>lấy nút trên cùng</b> ra.", "Every round will <b>take the top node</b> off."] : ["Ngăn xếp rỗng, nên vòng lặp <b>không chạy</b>.", "The stack is empty, so the loop <b>never runs</b>."], { row: true, lines: [0, 1] });
    while (stack.length) {
      const k = stack.pop(), { l, r } = T[k], kids = [r, l].filter((x) => x !== undefined);
      out.push(k);
      stack.push(...kids);
      push(2, [`Lấy ${show(T[k].v)} ra và ghi lại`, `Take ${show(T[k].v)} and write it down`], kids.length === 2 ? [`Cất con phải <b>${show(T[r].v)}</b> trước, rồi con trái <b>${show(T[l].v)}</b>.`, `Put the right child <b>${show(T[r].v)}</b> on first, then the left child <b>${show(T[l].v)}</b>.`] : kids.length ? [`Chỉ có một con: cất <b>${show(T[kids[0]].v)}</b>.`, `Only one child: put <b>${show(T[kids[0]].v)}</b> on the stack.`] : stack.length ? ["Đây là lá, không có gì để cất. Nút trên cùng <b>chờ sẵn</b>.", "It is a leaf, so nothing goes on. The top node <b>is waiting</b>."] : ["Đây là lá và ngăn xếp đã rỗng: <b>đã đi hết cây</b>.", "It is a leaf and the stack is empty: <b>the whole tree is done</b>."], { row: true, now: k, lines: [2, 3, 4, ...(r !== undefined ? [5] : []), ...(l !== undefined ? [6] : [])] });
    }
    if (out.join() !== plain.join()) throw new Error("recorded run differs from the recursion");
    const answer = out.map((k) => T[k].v);

    const end = { row: true, end: true };
    push(3, ["Xong", "Done"], T.length ? [`Kết quả: <b>${names(out)}</b>.`, `The result: <b>${names(out)}</b>.`] : ["Kết quả là <b>danh sách rỗng</b>.", "The result is <b>an empty list</b>."], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút vào và ra ngăn xếp đúng một lần: thời gian <b>O(n)</b>. Mỗi tầng để lại nhiều nhất một nút chờ: bộ nhớ <b>O(h)</b>.", "Each node enters and leaves the stack once: <b>O(n)</b> time. Each level leaves at most one node waiting: <b>O(h)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thứ tự trước hợp với việc <b>sao chép</b> hay <b>ghi cây ra</b>, vì cha luôn có mặt trước con.", "Preorder suits <b>copying</b> a tree or <b>writing it out</b>, because parents always come before children."], end);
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
