const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 938, Range Sum of BST. The order in a search tree lets whole branches outside the range be skipped. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary search tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 5, 15, 3, 7, 13, 18, 1, null, 6], 6, 10] },
    wide: { name: ["Khoảng rộng hơn", "A wider range"], input: [[10, 5, 15, 3, 7, null, 18], 7, 15] },
    none: { name: ["Không số nào", "Nothing inside"], input: [[10, 5, 15, 3, 7, null, 18], 16, 17] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), vals = [...new Set(Array.from({ length: 6 + f(5) }, () => 1 + f(30)))];
    let root = null;
    const add = (t, v, d) => { if (!t) return [v, null, null]; if (d < 3) { if (v < t[0]) t[1] = add(t[1], v, d + 1); else t[2] = add(t[2], v, d + 1); } return t; };
    vals.forEach((v) => { root = add(root, v, 0); });
    const out = [], q = [root];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    const low = 1 + f(18);
    return [out, low, low + 4 + f(10)];
  },
  code: [
    "total, stack = 0, [root]",
    "while stack:",
    "    node = stack.pop()",
    "    if node is None: continue",
    "    if node.val < low: stack.append(node.right)",
    "    elif node.val > high: stack.append(node.left)",
    "    else:",
    "        total += node.val",
    "        stack += [node.left, node.right]",
    "return total",
  ],

  record([list, low, high]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [];
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    let col = 0;
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); }, under = (i) => i === undefined ? [] : [i, ...under(T[i].l), ...under(T[i].r)];
    walk(0);
    // Reference answer: filter the plain list of values.
    const inside = list.filter((v) => v !== null && v >= low && v <= high), plain = inside.reduce((a, b) => a + b, 0), n = T.length;
    const hits = [], cut = [], seen = [];
    let total = 0;
    const calc = () => [{ c: "g2", t: [`tổng <strong>${total}</strong>`, `total <strong>${total}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, hits: [...hits], cut: [...cut], seen: [...seen], ...extra }), R = `${low}…${high}`, good = T.map((_, i) => i).filter((i) => T[i].v >= low && T[i].v <= high);

    push(0, [`Cộng các số trong khoảng ${R}`, `Add the values within ${R}`], ["Tính tổng giá trị các nút nằm trong khoảng, <b>kể cả hai đầu</b>. Đây là cây tìm kiếm.", "Sum the nodes whose value lies in the range, <b>both ends included</b>. The tree is a search tree."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], inside.length ? [`${inside.sort((a, b) => a - b).join(" + ")}.`, `${inside.join(" + ")}.`] : ["Không nút nào nằm trong khoảng.", "No node lies in the range."], { hits: good });
    push(1, ["Thăm hết mọi nút?", "Visit every node?"], [`Đúng, nhưng phải xem cả ${n} nút, và <b>phí mất thứ tự</b> của cây tìm kiếm.`, `Right, but it reads all ${n} node${n === 1 ? "" : "s"} and <b>wastes the order</b> of the tree.`]);
    push(1, ["Bỏ được cả nhánh", "Whole branches can go"], [`Nút <b>nhỏ hơn ${low}</b> thì bên trái còn nhỏ hơn: bỏ nhánh trái. Nút <b>lớn hơn ${high}</b> thì bỏ nhánh phải.`, `If a node is <b>below ${low}</b>, its left side is smaller still: skip it. If it is <b>above ${high}</b>, skip the right side.`]);

    push(2, ["Bắt đầu ở gốc", "Start at the root"], ["Tổng đang là 0.", "The total is 0."], { calc: calc(), lines: [0] });
    const stack = [0];
    while (stack.length) {
      const i = stack.pop();
      if (i === undefined) continue;
      const { v, l, r } = T[i], small = v < low, big = v > high, lost = small ? under(l) : big ? under(r) : [];
      seen.push(i); cut.push(...lost);
      if (small) stack.push(r); else if (big) stack.push(l); else { total += v; hits.push(i); stack.push(l, r); }
      const vi = lost.length ? `Bỏ ${lost.length} nút bên ${small ? "trái" : "phải"}.` : `Bên ${small ? "trái" : "phải"} không có gì để bỏ.`, en = lost.length ? `Skip ${lost.length} node${lost.length === 1 ? "" : "s"} on the ${small ? "left" : "right"}.` : `Nothing to skip on the ${small ? "left" : "right"}.`;
      push(2, small ? [`${v} nhỏ hơn ${low}`, `${v} is below ${low}`] : big ? [`${v} lớn hơn ${high}`, `${v} is above ${high}`] : [`${v} nằm trong khoảng`, `${v} is in the range`], small || big ? [`<b>${vi}</b>`, `<b>${en}</b>`] : ["Cộng vào, rồi xem cả hai bên.", "Add it, then look on both sides."], { now: i, calc: calc(), lines: small ? [2, 4] : big ? [2, 5] : [2, 6, 7, 8] });
    }
    if (total !== plain) throw new Error("recorded run differs from filtering");

    push(3, ["Xong", "Done"], [`Trả về <b>${total}</b>. Đã xem ${seen.length} trên ${n} nút.`, `Return <b>${total}</b>. We looked at ${seen.length} of ${n} nodes.`], { lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Xấu nhất vẫn <b>O(n)</b>, nhưng thường ít hơn nhiều khi khoảng hẹp. Bộ nhớ <b>O(chiều cao)</b>.", "The worst case is still <b>O(n)</b>, but a narrow range costs far less. Memory <b>O(height)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp cây tìm kiếm, luôn hỏi: <b>nhánh nào chắc chắn không cần xem?</b> Bài 669 cắt cây bằng đúng ba trường hợp này.", "With a search tree, always ask <b>which branch cannot matter</b>. 669 trims a tree with these same three cases."]);
    return { T, low, high, answer: total, steps };
  },

  draw(st, g, { T, low, high }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(64, (W - 12) / Math.max(n, 4)), d = Math.min(46, pitch * 1.3), lh = 66, top = 30, X = (i) => W / 2 + (T[i].x - (n - 1) / 2) * pitch, Y = (i) => top + T[i].d * lh, low2 = top + deep * lh + d / 2 + 34, L = Math.min(46, pitch * .9), ord = T.map((_, i) => i).sort((a, b) => T[a].x - T[b].x);
    T.forEach((t, i) => { const now = st.now === i, hit = st.hits.includes(i), gone = st.cut.includes(i), s = String(t.v); if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { layer: 0, w: 2, c: gone ? "red" : "line", dash: gone, dim: gone && .5 }); g.box("n" + i, X(i), Y(i), d, d, { t: s, size: Math.min(19, (d - 6) / s.length * 1.7), r: d / 2, c: hit ? "g2" : now ? "red" : "g0", fill: hit ? "tint" : "pane", on: now, dim: (gone || st.seen.includes(i) && !hit && !now) && .35 }); });
    const inR = ord.filter((i) => T[i].v >= low && T[i].v <= high);
    ord.forEach((i) => { const s = String(T[i].v), ok = inR.includes(i); g.text("o" + i, X(i), low2, s, { size: Math.min(17, L * .5, L / s.length * 1.5), bold: ok, c: ok ? "g2" : "soft" }); });
    if (inR.length) { const a = X(inR[0]) - pitch / 2 + 2, b = X(inR[inR.length - 1]) + pitch / 2 - 2; g.line("rg", a, low2 + 18, b, low2 + 18, { c: "g2", w: 4 }); }
    g.text("rt", W / 2, low2 + 38, [`khoảng ${low}…${high}`, `range ${low}…${high}`], { size: 16, bold: true, c: "g2" });
    g.text("floor", 0, low2 + 54, "");
  },
};
