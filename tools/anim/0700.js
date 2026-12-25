const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 700, Search in a Binary Search Tree. Each comparison sends the search down one side and throws the other away. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary search tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 4, 12, 2, 6, 10, 14, 1, 3], 2] },
    no: { name: ["Không có", "Not there"], input: [[8, 4, 12, 2, 6, 10, 14, 1, 3], 11] },
    root: { name: ["Ngay tại gốc", "Right at the root"], input: [[4, 2, 7, 1, 3], 4] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), vals = [...new Set(Array.from({ length: 5 + f(5) }, () => 1 + f(30)))], kept = [];
    let root = null;
    const add = (t, v, d) => { if (!t) { kept.push(v); return [v, null, null]; } if (d < 3) { if (v < t[0]) t[1] = add(t[1], v, d + 1); else t[2] = add(t[2], v, d + 1); } return t; };
    vals.forEach((v) => { root = add(root, v, 0); });
    const out = [], q = [root];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out, Math.random() < .65 ? kept[f(kept.length)] : 1 + f(30)];
  },
  code: [
    "node = root",
    "while node is not None and node.val != val:",
    "    if val < node.val: node = node.left",
    "    else: node = node.right",
    "return node",
  ],

  record([list, val]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [];
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    let col = 0;
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = col++; walk(T[i].r); }, under = (i) => i === undefined ? [] : [i, ...under(T[i].l), ...under(T[i].r)];
    walk(0);
    const write = (i) => { if (i === undefined) return []; const out = [], q = [i]; while (q.length) { const k = q.shift(); out.push(k === undefined ? null : T[k].v); if (k !== undefined) q.push(T[k].l, T[k].r); } while (out[out.length - 1] === null) out.pop(); return out; };
    // Reference answer: look at every node.
    const all = T.findIndex((t) => t.v === val), plain = all < 0 ? undefined : all, gone = [], n = T.length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, gone: [...gone], ...extra });

    push(0, [`Tìm số ${val} trong cây tìm kiếm`, `Find ${val} in a search tree`], ["Bên trái mỗi nút toàn số <b>nhỏ hơn</b>, bên phải toàn số <b>lớn hơn</b>. Trả về <b>cả cây con</b> bắt đầu từ nút tìm được.", "Left of each node everything is <b>smaller</b>, right of it everything is <b>larger</b>. Return <b>the whole subtree</b> under the node found."]);
    push(0, plain === undefined ? ["Ở đây không có", "Here it is missing"] : ["Ở đây tìm thấy", "Here it is found"], plain === undefined ? ["Trả về cây rỗng.", "Return an empty tree."] : [`Cây con có ${under(plain).length} nút.`, `The subtree has ${under(plain).length} node${under(plain).length === 1 ? "" : "s"}.`], { hit: plain });
    push(1, ["Xem từng nút một?", "Look at every node?"], [`Có thể phải xem cả ${n} nút: <b>O(n)</b>. Như vậy là <b>bỏ phí thứ tự</b> của cây.`, `That may take all ${n} node${n === 1 ? "" : "s"}: <b>O(n)</b>. It <b>wastes the order</b> of the tree.`]);
    push(1, ["Mỗi lần so, bỏ được một bên", "Each comparison drops one side"], [`Nút lớn hơn ${val} thì ${val} <b>chỉ có thể ở bên trái</b>. Nhỏ hơn thì chỉ có thể ở bên phải.`, `If a node is above ${val}, then ${val} <b>can only be on its left</b>. If below, only on its right.`]);

    push(2, ["Bắt đầu từ gốc", "Start at the root"], [`Nút ${T[0].v}.`, `Node ${T[0].v}.`], { now: 0, lines: [0] });
    let k = 0, looks = 0;
    while (k !== undefined && T[k].v !== val) {
      const { v, l, r } = T[k], left = val < v, next = left ? l : r;
      looks++;
      gone.push(k, ...under(left ? r : l));
      push(2, [`${val} ${left ? "&lt;" : "&gt;"} ${v}: sang ${left ? "trái" : "phải"}`, `${val} ${left ? "&lt;" : "&gt;"} ${v}: go ${left ? "left" : "right"}`], next === undefined ? ["Bên đó trống. <b>Không có số này.</b>", "That side is empty. <b>The value is not here.</b>"] : [`Bỏ cả bên ${left ? "phải" : "trái"}. Tới nút ${T[next].v}.`, `Drop the whole ${left ? "right" : "left"} side. Move to node ${T[next].v}.`], { from: k, now: next, lines: [1, left ? 2 : 3] });
      k = next;
    }
    if (k !== undefined) { looks++; push(2, [`${T[k].v} = ${val}: tìm thấy!`, `${T[k].v} = ${val}: found!`], ["Vòng lặp dừng.", "The loop stops."], { hit: k, lines: [1] }); }
    if (k !== plain) throw new Error("recorded run differs from looking everywhere");

    push(3, ["Xong", "Done"], k === undefined ? ["Trả về <b>None</b>.", "Return <b>None</b>."] : [`Trả về <b>nút ${val}</b> cùng mọi thứ bên dưới nó.`, `Return <b>node ${val}</b> with everything below it.`], { hit: k, lines: [4] });
    push(3, ["Chi phí", "Cost"], [`Chỉ xem ${looks} trên ${n} nút. Thời gian theo <b>chiều cao cây: O(h)</b>. Bộ nhớ <b>O(1)</b>.`, `Only ${looks} of ${n} node${n === 1 ? "" : "s"} looked at. Time follows <b>the height: O(h)</b>. Memory <b>O(1)</b>.`], { hit: k });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cây cân bằng thì O(log n), nhưng cây <b>lệch hẳn một bên</b> thì vẫn là O(n). Tìm kiếm này không cần đệ quy.", "A balanced tree gives O(log n), but a <b>fully lopsided</b> one is still O(n). No recursion is needed here."], { hit: k });
    return { T, answer: write(k), under: k === undefined ? [] : under(k), steps };
  },

  draw(st, g, { T, under }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(76, (W - 16) / Math.max(4, n)), d = Math.min(44, pitch * 1.25), lh = 68, top = 32, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, ok = (k) => st.hit !== undefined && under.includes(k);
    T.forEach((t, k) => {
      const now = st.now === k || st.hit === k, gone = st.gone.includes(k), s = String(t.v), step = st.from !== undefined && t.p === st.from && st.now === k;
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: step ? 5 : ok(k) && ok(t.p) ? 4 : 2, c: step ? "g0" : ok(k) && ok(t.p) ? "g2" : "line", dim: gone && !step });
      g.box("n" + k, X(k), Y(k), d, d, { t: s, size: Math.min(19, d * .48, (d - 5) / s.length * 1.7), r: d / 2, layer: 2, c: ok(k) ? "g2" : st.now === k ? "g0" : st.from === k ? "g1" : "soft", fill: ok(k) || now || st.from === k ? "tint" : "pane", on: now, dim: gone && st.from !== k && .3 });
    });
    g.text("floor", 0, top + deep * lh + d / 2 + 14, "");
  },
};
