const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 530, Minimum Absolute Difference in BST. An in-order walk gives sorted values, so the closest pair is always two neighbours. Viewers play, pause, step or scrub, switch language, change speed and try random search trees. It reads like an in-order traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 6, 1, 3]] },
    far: { name: ["Cặp gần nhất ở xa nhau", "The pair is far apart"], input: [[10, 5, 20, 1, 9, 15, 30]] },
    line: { name: ["Cây một nhánh", "A single branch"], input: [[5, 3, null, 2, null, 1]] },
  },
  random() {
    const add = (t, v) => { if (!t) return [v, null, null]; const s = v < t[0] ? 1 : 2; t[s] = add(t[s], v); return t; }, deep = (t) => t ? 1 + Math.max(deep(t[1]), deep(t[2])) : 0, copy = (t) => t && [t[0], copy(t[1]), copy(t[2])], pool = Array.from({ length: 50 }, (_, k) => k), n = 3 + Math.floor(Math.random() * 6);
    let root = null;
    for (let k = 0; k < n; k++) { const next = add(copy(root), pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); if (deep(next) <= 4) root = next; }
    const out = [], q = [root];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "best, prev = inf, None",
    "for node in inorder(root):",
    "    if prev is not None:",
    "        best = min(best, node.val - prev)",
    "    prev = node.val",
    "return best",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], order = [], seen = [], gaps = [];
    for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); } k++; }
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = order.length; order.push(k); walk(T[k].r); };
    walk(0);
    let plain = Infinity, best = Infinity, pair, prev;
    T.forEach((x, i) => T.forEach((y, j) => { if (i < j) plain = Math.min(plain, Math.abs(x.v - y.v)); }));
    const goal = order.slice(1).map((k, i) => [order[i], k]).find(([a, b]) => T[b].v - T[a].v === plain), push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], gaps: [...gaps], pair, ...extra }), sum = () => [{ c: "g2", t: [`nhỏ nhất <strong>${best === Infinity ? "∞" : best}</strong>`, `smallest <strong>${best === Infinity ? "∞" : best}</strong>`] }], [ga, gb] = goal.map((k) => T[k].v);

    push(0, ["Hai giá trị nào gần nhau nhất?", "Which two values are closest?"], ["Tìm <b>chênh lệch nhỏ nhất</b> giữa hai nút bất kỳ, không cần là cha con.", "Find the <b>smallest difference</b> between any two nodes; they need not be parent and child."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`${gb} − ${ga} = <b>${plain}</b>.`, `${gb} − ${ga} = <b>${plain}</b>.`], { goal });
    push(1, ["So mọi cặp nút?", "Compare every pair?"], [`${T.length} nút có ${T.length * (T.length - 1) / 2} cặp: <b>O(n²)</b>. Còn nếu chỉ so cha với con thì <b>có thể sót</b>.`, `${T.length} nodes make ${T.length * (T.length - 1) / 2} pair${T.length === 2 ? "" : "s"}: <b>O(n²)</b>. Comparing only parent and child <b>can miss some</b>.`]);
    push(1, ["Xếp thành hàng thì chỉ cần nhìn hàng xóm", "In a sorted row, only neighbours matter"], ["Duyệt trái, gốc, phải cho <b>dãy tăng dần</b>. Hai số gần nhau nhất phải <b>đứng cạnh nhau</b>.", "Left, node, right gives a <b>rising row</b>. The two closest numbers must <b>stand side by side</b>."], { row: true });

    push(2, ["Bắt đầu từ nút nhỏ nhất", "Start from the smallest node"], ["Đi hết về bên trái. Chưa có số trước đó để so.", "Go all the way left. There is no previous value yet."], { calc: sum(), row: true, lines: [0] });
    order.forEach((k) => {
      const v = T[k].v, before = prev;
      seen.push(k);
      if (before === undefined) push(2, [`${v}: số đầu tiên`, `${v}: the first value`], ["Chỉ ghi nhớ nó.", "Just remember it."], { now: k, calc: sum(), row: true, lines: [1, 2, 4] });
      else {
        const d = v - T[before].v, up = d < best;
        gaps.push(d);
        if (up) { best = d; pair = [before, k]; }
        push(2, [`${v} − ${T[before].v} = ${d}`, `${v} − ${T[before].v} = ${d}`], up ? ["<b>Nhỏ nhất tới giờ</b>.", "<b>The smallest so far</b>."] : [`Không nhỏ hơn ${best}.`, `Not smaller than ${best}.`], { now: k, up, calc: sum(), row: true, lines: [1, 2, 3, 4] });
      }
      prev = k;
    });
    if (best !== plain) throw new Error("recorded run differs from comparing every pair");

    const end = { goal: pair, row: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Ngăn xếp sâu theo cây: bộ nhớ <b>O(h)</b>.", "Each node once: <b>O(n)</b> time. The stack follows the height: <b>O(h)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Duyệt giữa cây tìm kiếm và <b>nhớ một giá trị trước đó</b>: đủ cho bài này, bài 98 và bài 501.", "Walk a search tree in order and <b>remember one previous value</b>: enough for this one, 98 and 501."], end);
    return { T, order, answer: best, steps };
  },

  draw(st, g, { T, order }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(92, (W - 12) / Math.max(4, n)), d = Math.min(46, pitch + 2), lh = 62, top = 30, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, fs = (v, w) => Math.min(20, w * .46, (w - 6) / String(v).length * 1.7), yr = top + deep * lh + d / 2 + 44, c = Math.min(46, pitch - 6);
    T.forEach((t, k) => {
      const now = st.now === k, good = st.goal?.includes(k), seen = st.seen.includes(k);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: 2, c: "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: String(t.v), size: fs(t.v, d), r: d / 2, layer: 2, c: now ? "g0" : good ? "g2" : "soft", fill: now || good ? "tint" : "pane", on: now || good, dim: seen && !now && !good && .45 });
      if (st.row && (seen || st.part !== 2)) { const inPair = (st.goal || st.pair)?.includes(k); g.box("r" + k, X(k), yr, c, Math.min(38, c), { t: String(t.v), size: fs(t.v, c), c: inPair ? "g2" : now ? "g0" : "line", fill: inPair || now ? "tint" : "pane", on: now, from: now ? [X(k), Y(k)] : undefined }); }
    });
    // The gap to the left neighbour hangs under the space between two cells.
    if (st.row) st.gaps.forEach((v, i) => { const a = order[i], b = order[i + 1], best = (st.goal || st.pair)?.includes(a) && (st.goal || st.pair)?.includes(b), m = (X(a) + X(b)) / 2; g.line("g" + i, X(a) + 4, yr + 24, X(b) - 4, yr + 24, { bend: -8, c: best ? "g2" : "line", w: best ? 4 : 2 }); g.text("t" + i, m, yr + 44, String(v), { size: Math.min(17, pitch / Math.max(2, String(v).length) * 1.4), bold: best, c: best ? "g2" : "soft" }); });
    g.text("floor", 0, yr + 58, "");
  },
};
