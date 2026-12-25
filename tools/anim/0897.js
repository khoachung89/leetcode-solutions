const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 897, Increasing Order Search Tree. In-order traversal unhooks each node and hangs it on the right end of a growing chain. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary search tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 6, 2, 4, null, 8, 1]] },
    small: { name: ["Ba nút", "Three nodes"], input: [[5, 1, 7]] },
    chain: { name: ["Đã thành chuỗi", "Already a chain"], input: [[1, null, 2, null, 3]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), vals = [...new Set(Array.from({ length: 4 + f(5) }, () => 1 + f(40)))];
    let root = null;
    const add = (t, v, d) => { if (!t) return [v, null, null]; if (d < 3) { if (v < t[0]) t[1] = add(t[1], v, d + 1); else t[2] = add(t[2], v, d + 1); } return t; };
    vals.forEach((v) => { root = add(root, v, 0); });
    const out = [], q = [root];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "dummy = tail = TreeNode(0)",
    "def walk(node):",
    "    if not node: return",
    "    walk(node.left)",
    "    node.left = None",
    "    tail.right = node",
    "    tail = node",
    "    walk(node.right)",
    "return dummy.right",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], order = [];
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = order.length; order.push(i); walk(T[i].r); };
    walk(0);
    // Reference answer: simply sort the values.
    const n = T.length, plain = list.filter((v) => v !== null).sort((a, b) => a - b), got = order.map((i) => T[i].v), answer = got.flatMap((v, i) => i ? [null, v] : [v]);
    if (got.join() !== plain.join()) throw new Error("recorded run differs from sorting");
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, ...extra });

    push(0, ["Kéo cây thành một chuỗi tăng dần", "Pull the tree into a rising chain"], ["Sắp lại các nút sao cho mỗi nút <b>không có con trái</b>, chỉ có con phải, và giá trị <b>tăng dần</b>.", "Rearrange the nodes so that none has <b>a left child</b>, only a right one, with <b>rising values</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${plain.join(" → ")}</b>`, `<b>${plain.join(" → ")}</b>`], { done: n });
    push(1, ["Chép ra mảng rồi dựng cây mới?", "Copy to an array, build a new tree?"], [`Được, nhưng tạo thêm <b>${n} nút mới</b>. Các nút cũ dùng lại được mà.`, `It works, but creates <b>${n} new node${n === 1 ? "" : "s"}</b>. The old ones can be reused.`]);
    push(1, ["Đi trái, nút, phải và móc dần vào đuôi", "Left, node, right, hooking onto the tail"], ["Trong cây tìm kiếm, đi như vậy gặp các số <b>tăng dần</b>. Chỉ cần nhớ <b>nút cuối chuỗi</b> để móc nút tiếp theo.", "In a search tree this meets the values <b>in rising order</b>. Just remember <b>the end of the chain</b> to hook the next node."]);

    push(2, ["Chuỗi bắt đầu bằng nút giả", "The chain starts with a dummy"], ["Nhờ nút giả, nút đầu tiên <b>không cần xử lý riêng</b>.", "Thanks to the dummy, the first node <b>needs no special case</b>."], { dummy: true, lines: [0] });
    order.forEach((i, k) => {
      const { v, l } = T[i];
      done = k + 1;
      push(2, [`Móc nút ${v} vào đuôi`, `Hook node ${v} onto the tail`], [`${l !== undefined ? "Cắt con trái, vì bên trái đã nằm trong chuỗi. " : ""}Đuôi bây giờ là <b>${v}</b>.`, `${l !== undefined ? "Cut its left child, which is on the chain already. " : ""}The tail is now <b>${v}</b>.`], { now: i, cut: l !== undefined, dummy: true, lines: [3, 4, 5, 6] });
    });

    push(3, ["Xong", "Done"], ["Trả về <b>dummy.right</b>, nút đầu của chuỗi.", "Return <b>dummy.right</b>, the first node of the chain."], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Bộ nhớ <b>O(chiều cao cây)</b> cho ngăn xếp.", "Each node once: <b>O(n)</b> time. <b>O(height)</b> memory for the stack."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quên <b>cắt con trái</b> là tạo thành vòng lặp. <b>Nút giả</b> giúp mã gọn khi xây danh sách.", "Forgetting to <b>cut the left child</b> makes a cycle. A <b>dummy node</b> keeps list building simple."]);
    return { T, order, answer, steps };
  },

  draw(st, g, { T, order }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(70, (W - 12) / Math.max(4, n + 1)), d = Math.min(44, pitch * 1.15), lh = 62, top = 30, X = (k) => W / 2 + (T[k].x + 1 - n / 2) * pitch, Y = (k) => top + T[k].d * lh, low = top + deep * lh + d / 2 + 56, e = Math.min(40, pitch * .74), size = (t, w, m) => Math.min(m, (w - 5) / t.length * 1.7), inn = (k) => T[k].x < st.done;
    T.forEach((t, k) => { const now = st.now === k, s = String(t.v), gone = inn(k) && !now, cut = now && st.cut; if (t.p >= 0) { const broke = inn(t.p) && t.p >= 0 && T[t.p].l === k; g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: 2, c: broke ? "red" : "line", dash: broke, dim: (broke || gone && inn(t.p)) && .5 }); } g.box("n" + k, X(k), Y(k), d, d, { t: s, size: size(s, d, 19), r: d / 2, layer: 2, c: now ? "g1" : gone ? "g2" : "g0", fill: now ? "tint" : "pane", on: now, dim: gone && .4 }); });
    const CX = (i) => W / 2 + (i + 1 - n / 2) * pitch;
    if (st.dummy) g.box("dum", CX(-1), low, e, e, { t: "0", size: 15, r: e / 2, c: "soft", dash: true, fill: "pane" });
    order.slice(0, st.done).forEach((k, i) => { const s = String(T[k].v), now = st.now === k; if (i || st.dummy) g.line("c" + i, CX(i - 1) + e / 2, low, CX(i) - e / 2 - 1, low, { arrow: true, c: "g2", w: 3 }); g.box("o" + k, CX(i), low, e, e, { t: s, size: size(s, e, 18), r: e / 2, c: now ? "g1" : "g2", fill: "tint", on: now, from: [X(k), Y(k)], layer: 2 }); });
    if (st.now !== undefined) g.tag("tail", CX(st.done - 1), low + e / 2 + 5, low + e / 2 + 26, ["đuôi", "tail"], "g1");
    g.text("floor", 0, low + e / 2 + 40, "");
  },
};
