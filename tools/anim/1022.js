const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1022, Sum of Root To Leaf Binary Numbers. Going down adds one bit: double the number and add the node. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a depth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 0, 1, 0, 1]] },
    line: { name: ["Một đường thẳng", "A single line"], input: [[1, 1, null, 1, null, 1]] },
    uneven: { name: ["Lá không cùng tầng", "Leaves at two depths"], input: [[1, null, 0, 1, 1]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), out = [1];
    let row = 1;
    for (let d = 1; d < 4 && row; d++) { let next = 0; for (let i = 0; i < row * 2 && next < 4; i++) { const on = f(10) < 7; out.push(on ? f(2) : null); next += on; } row = next; }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "total, stack = 0, [(root, 0)]",
    "while stack:",
    "    node, above = stack.pop()",
    "    cur = above * 2 + node.val",
    "    if node is a leaf:",
    "        total += cur",
    "    else:",
    "        push each child with cur",
    "return total",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [];
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    let col = 0, total = 0;
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); }, path = (i) => i < 0 ? [] : [...path(T[i].p), i];
    walk(0);
    // Reference answer: spell out each path and read it in base two.
    const leaves = T.map((_, i) => i).filter((i) => T[i].l === undefined && T[i].r === undefined), word = (i) => path(i).map((k) => T[k].v).join(""), plain = leaves.reduce((a, i) => a + parseInt(word(i), 2), 0), done = [];
    const calc = () => [{ c: "g2", t: [`tổng <strong>${total}</strong>`, `total <strong>${total}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: [...done], ...extra }), sum = [...leaves].sort((a, b) => T[a].x - T[b].x).map((i) => parseInt(word(i), 2)).join(" + ");

    push(0, ["Mỗi đường xuống lá là một số nhị phân", "Each path to a leaf is a binary number"], ["Đọc các bit từ gốc xuống lá. Cộng tất cả các số đọc được.", "Read the bits from the root to a leaf. Add up all the numbers."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`${leaves.length} chiếc lá: ${sum}.`, `${leaves.length} lea${leaves.length === 1 ? "f" : "ves"}: ${sum}.`], { done: leaves });
    push(1, ["Ghi cả đường đi thành chuỗi?", "Write each path as a string?"], ["Đúng, nhưng phải <b>chép lại đường đi</b> ở mỗi nút rồi đổi sang số.", "Right, but it <b>copies the path</b> at every node and converts it later."]);
    push(1, ["Xuống một nút là thêm một bit", "One node down adds one bit"], ["Thêm một bit vào cuối số nhị phân: <b>nhân đôi rồi cộng bit</b>. Chỉ cần mang theo <b>một con số</b>.", "Appending a bit means <b>double, then add it</b>. So we carry <b>a single number</b>."]);

    push(2, ["Bắt đầu ở gốc", "Start at the root"], ["Phía trên gốc chưa có gì: 0.", "Nothing is above the root: 0."], { calc: calc(), lines: [0] });
    const stack = [[0, 0]];
    while (stack.length) {
      const [i, above] = stack.pop(), { v, l, r } = T[i], cur = above * 2 + v, leaf = l === undefined && r === undefined;
      if (leaf) { total += cur; done.push(i); }
      if (l !== undefined) stack.push([l, cur]);
      if (r !== undefined) stack.push([r, cur]);
      push(2, [`2 × ${above} + ${v} = ${cur}`, `2 × ${above} + ${v} = ${cur}`], leaf ? [`Tới lá: đường <b>${word(i)}</b>. Cộng <b>${cur}</b>.`, `A leaf: the path is <b>${word(i)}</b>. Add <b>${cur}</b>.`] : [`Đọc được <b>${word(i)}</b>. Mang ${cur} xuống các con.`, `So far <b>${word(i)}</b>. Carry ${cur} down.`], { now: i, cur, path: path(i), calc: calc(), lines: leaf ? [1, 2, 3, 4, 5] : [1, 2, 3, 6, 7] });
    }
    if (total !== plain) throw new Error("recorded run differs from reading the paths");

    push(3, ["Xong", "Done"], [`Trả về <b>${total}</b>.`, `Return <b>${total}</b>.`], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(chiều cao)</b>.", "Each node once: <b>O(n)</b> time, <b>O(height)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đi xuống, <b>mang kết quả dở dang theo</b> thay vì ghi lại cả đường. Bài 129 làm y vậy với hệ mười.", "On the way down, <b>carry the partial result</b> instead of the whole path. 129 does the same in base ten."]);
    const values = T.map((_, i) => parseInt(word(i), 2));
    return { T, values, answer: total, steps };
  },

  draw(st, g, { T, values }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(66, (W - 12) / Math.max(n, 4)), d = Math.min(46, pitch * 1.3), lh = 72, top = 30, X = (i) => W / 2 + (T[i].x - (n - 1) / 2) * pitch, Y = (i) => top + T[i].d * lh;
    T.forEach((t, i) => { const on = st.path?.includes(i), now = st.now === i, done = st.done.includes(i); if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { layer: 0, w: on ? 5 : 2, c: on ? "g1" : "line" }); g.box("n" + i, X(i), Y(i), d, d, { t: String(t.v), size: d * .46, r: d / 2, c: done ? "g2" : on ? "g1" : "g0", fill: on || done ? "tint" : "pane", on: now }); if (done || now) g.text("v" + i, X(i), Y(i) + d / 2 + 15, `= ${values[i]}`, { size: 16, bold: true, c: done ? "g2" : "g1" }); });
    g.text("floor", 0, top + deep * lh + d / 2 + 30, "");
  },
};
