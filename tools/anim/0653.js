const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 653, Two Sum IV, Input is a BST. Each node asks whether its partner was already seen. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a hash set and tree traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 6, 2, 4, null, 7], 9] },
    no: { name: ["Không có cặp nào", "No such pair"], input: [[5, 3, 6, 2, 4, null, 7], 28] },
    self: { name: ["Không dùng một nút hai lần", "One node, not twice"], input: [[2, 1, 3], 6] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), vals = [...new Set(Array.from({ length: 4 + f(5) }, () => 1 + f(20)))];
    let root = null;
    const add = (t, v, d) => !t ? [v, null, null] : (d < 3 && (v < t[0] ? t[1] = add(t[1], v, d + 1) : t[2] = add(t[2], v, d + 1)), t);
    vals.forEach((v) => { root = add(root, v, 0); });
    const out = [], q = [root];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out, 6 + f(28)];
  },
  code: [
    "seen, stack = set(), [root]",
    "while stack:",
    "    node = stack.pop()",
    "    if k - node.val in seen: return True",
    "    seen.add(node.val)",
    "    if node.left: stack.append(node.left)",
    "    if node.right: stack.append(node.right)",
    "return False",
  ],

  record([list, k]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v);
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    let col = 0;
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); };
    walk(0);
    // Reference answer: every pair of different nodes.
    let pair;
    T.forEach((a, i) => T.forEach((b, j) => { if (i < j && a.v + b.v === k) pair ??= [i, j]; }));
    const plain = !!pair, seen = [], n = T.length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra });

    push(0, [`Có hai nút cộng lại bằng ${show(k)}?`, `Do two nodes add up to ${show(k)}?`], ["Phải là <b>hai nút khác nhau</b> trong cây tìm kiếm.", "They must be <b>two different nodes</b> of the search tree."]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? [`${show(T[pair[0]].v)} + ${par(T[pair[1]].v)} = <b>${show(k)}</b>.`, `${show(T[pair[0]].v)} + ${par(T[pair[1]].v)} = <b>${show(k)}</b>.`] : ["Không cặp nào có tổng đó.", "No pair has that sum."], { found: pair });
    push(1, ["Thử mọi cặp nút?", "Try every pair of nodes?"], [`${n} nút có ${n * (n - 1) / 2} cặp: <b>O(n²)</b>.`, `${n} node${n === 1 ? " has" : "s have"} ${n * (n - 1) / 2} pair${n === 2 ? "" : "s"}: <b>O(n²)</b>.`]);
    push(1, ["Mỗi nút chỉ có một bạn hợp lệ", "Each node has just one fitting partner"], [`Nút x cần đúng số <b>${show(k)} − x</b>. Đi qua cây một lần, nhớ các giá trị đã gặp rồi <b>hỏi xem bạn của nó có trong đó chưa</b>.`, `Node x needs exactly <b>${show(k)} − x</b>. Walk the tree once, remember the values met, and <b>ask whether the partner is among them</b>.`]);

    push(2, ["Chưa gặp giá trị nào", "No values met yet"], ["Bắt đầu từ gốc.", "Start at the root."], { row: true, lines: [0] });
    const stack = [0];
    let answer = false, found;
    while (stack.length) {
      const i = stack.pop(), { v, l, r } = T[i], need = k - v, j = seen.find((q) => T[q].v === need), own = need === v;
      if (j !== undefined) { answer = true; found = [j, i]; push(2, [`Nút ${show(v)} cần ${show(need)}`, `Node ${show(v)} needs ${show(need)}`], ["<b>Đã gặp rồi!</b> Dừng ngay.", "<b>Already met!</b> Stop here."], { row: true, now: i, found, lines: [1, 2, 3] }); break; }
      seen.push(i);
      push(2, [`Nút ${show(v)} cần ${show(need)}`, `Node ${show(v)} needs ${show(need)}`], own ? ["Chính là nó, nhưng không được dùng một nút hai lần. Hỏi <b>trước khi</b> cho vào nên không nhầm.", "That is itself, but one node may not count twice. Asking <b>before</b> adding avoids the mistake."] : [`Chưa gặp. Ghi nhớ ${show(v)}.`, `Not met. Remember ${show(v)}.`], { row: true, now: i, lines: [1, 2, 3, 4, 5, 6] });
      if (l !== undefined) stack.push(l);
      if (r !== undefined) stack.push(r);
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every pair");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { row: true, found, lines: [answer ? 3 : 7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Tập đã gặp: bộ nhớ <b>O(n)</b>.", "Each node once: <b>O(n)</b> time. The set of met values: <b>O(n)</b> memory."], { row: true, found });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây là <b>bài 1 (Two Sum)</b> trên cây. Muốn tận dụng thứ tự tìm kiếm, có thể duyệt giữa rồi dùng <b>hai con trỏ</b>.", "This is <b>problem 1 (Two Sum)</b> on a tree. To use the search order, go in-order and then use <b>two pointers</b>."], { row: true, found });
    return { T, answer, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(80, (W - 12) / Math.max(4, n)), d = Math.min(44, pitch * 1.25), lh = 66, top = 32, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−"), fit = (t, w) => Math.min(19, w * .48, (w - 6) / t.length * 1.7), hit = (k) => st.found?.includes(k), y = top + deep * lh + d / 2 + 62, p = Math.min(54, (W - 10) / Math.max(n, 4));
    T.forEach((t, k) => {
      const now = st.now === k, s = show(t.v);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: 2 });
      g.box("n" + k, X(k), Y(k), d, d, { t: s, size: fit(s, d), r: d / 2, layer: 2, c: hit(k) ? "g2" : now ? "g0" : st.seen.includes(k) ? "g3" : "soft", fill: hit(k) || now || st.seen.includes(k) ? "tint" : "pane", on: now || hit(k) });
    });
    if (st.row) { g.text("ls", W / 2, y - p / 2 - 12, ["đã gặp", "met so far"], { size: 15, c: "g3" }); st.seen.forEach((k, q) => { const s = show(T[k].v); g.box("s" + k, W / 2 + (q - (st.seen.length - 1) / 2) * p, y, p - 6, p - 6, { t: s, size: fit(s, p - 6), c: hit(k) ? "g2" : "g3", fill: "tint", on: hit(k), layer: 2, from: [X(k), Y(k)] }); }); }
    g.text("floor", 0, y + 38, "");
  },
};
