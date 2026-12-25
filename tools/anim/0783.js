const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 783, Minimum Distance Between BST Nodes. In-order traversal lays the values out in rising order, so only neighbours need comparing. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary search tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 4, 14, 1, 6, 11, 20]] },
    far: { name: ["Cặp gần nhất ở xa nhau", "The closest pair is far apart"], input: [[90, 69, null, 49, 89, null, 52]] },
    two: { name: ["Hai nút", "Two nodes"], input: [[1, null, 3]] },
  },
  random() {
    const f = (n) => Math.floor(Math.random() * n), vals = [...new Set(Array.from({ length: 5 + f(4) }, () => 1 + f(50)))];
    let root = null;
    const add = (t, v, d) => { if (!t) return [v, null, null]; if (d < 3) { if (v < t[0]) t[1] = add(t[1], v, d + 1); else t[2] = add(t[2], v, d + 1); } return t; };
    vals.forEach((v) => { root = add(root, v, 0); });
    const out = [], q = [root];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out.length > 1 ? out : [5, 2]];
  },
  code: [
    "best, prev = inf, None",
    "def walk(node):",
    "    if not node: return",
    "    walk(node.left)",
    "    if prev is not None: best = min(best, node.val - prev)",
    "    prev = node.val",
    "    walk(node.right)",
    "return best",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], order = [], big = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), en = (v) => v.toLocaleString("en-US");
    for (let q = 0, i = 1; i < list.length; q++) for (const side of ["l", "r"]) { if (i < list.length && list[i] !== null) { T[q][side] = T.length; T.push({ v: list[i], p: q, d: T[q].d + 1 }); } i++; }
    const walk = (i) => { if (i === undefined) return; walk(T[i].l); T[i].x = order.length; order.push(i); walk(T[i].r); };
    walk(0);
    // Reference answer: every pair of nodes.
    const n = T.length;
    let plain = Infinity, best = Infinity, pair = [], seen = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) plain = Math.min(plain, Math.abs(T[i].v - T[j].v));
    const where = order.findIndex((k, i) => i && T[k].v - T[order[i - 1]].v === plain), goal = [order[where - 1], order[where]];
    const calc = () => [{ c: "g2", t: [`nhỏ nhất <strong>${best === Infinity ? "∞" : big(best)}</strong>`, `smallest <strong>${best === Infinity ? "∞" : en(best)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen, pair: [...pair], ...extra });

    push(0, ["Hai nút nào gần nhau nhất?", "Which two nodes are closest?"], ["Tìm <b>hiệu nhỏ nhất</b> giữa giá trị của hai nút bất kỳ trong cây tìm kiếm.", "Find the <b>smallest difference</b> between the values of any two nodes of the search tree."]);
    push(0, [`Ở đây là ${big(plain)}`, `Here it is ${en(plain)}`], [`${big(T[goal[1]].v)} − ${big(T[goal[0]].v)} = <b>${big(plain)}</b>.`, `${en(T[goal[1]].v)} − ${en(T[goal[0]].v)} = <b>${en(plain)}</b>.`], { pair: goal });
    push(1, ["Chỉ so cha với con?", "Only compare parent and child?"], T[goal[1]].p === goal[0] || T[goal[0]].p === goal[1] ? ["Ở đây tình cờ đúng, nhưng cặp gần nhất <b>có thể không nối trực tiếp</b> với nhau.", "It happens to work here, but the closest pair <b>may not be joined</b> directly."] : ["Sai: ở đây cặp gần nhất <b>không nối trực tiếp</b> với nhau.", "Wrong: here the closest pair is <b>not joined</b> directly."], { pair: goal });
    push(1, ["Đi trái, nút, phải: ra dãy tăng", "Left, node, right: a rising list"], ["Trong dãy đã tăng, hai số gần nhau nhất phải <b>đứng cạnh nhau</b>. Chỉ cần nhớ số vừa đi qua.", "In a rising list the closest two must <b>stand side by side</b>. Just remember the last value visited."]);

    push(2, ["Đi về tận cùng bên trái", "Go all the way left"], ["Đó là số nhỏ nhất.", "That is the smallest value."], { calc: calc(), lines: [0, 1, 2, 3] });
    order.forEach((k, i) => {
      seen = i + 1;
      const v = T[k].v;
      if (!i) { push(2, [`Thăm nút ${big(v)}`, `Visit node ${en(v)}`], ["Chưa có số nào trước nó.", "Nothing came before it."], { now: k, calc: calc(), lines: [4, 5, 6] }); return; }
      const u = T[order[i - 1]].v, d = v - u, better = d < best;
      if (better) { best = d; pair = [order[i - 1], k]; }
      push(2, [`Thăm nút ${big(v)}`, `Visit node ${en(v)}`], [`${big(v)} − ${big(u)} = ${big(d)}. ${better ? "<b>Nhỏ nhất tới giờ.</b>" : `Không nhỏ hơn ${big(best)}.`}`, `${en(v)} − ${en(u)} = ${en(d)}. ${better ? "<b>The smallest so far.</b>" : `Not below ${en(best)}.`}`], { now: k, gap: i, d, calc: calc(), lines: [4, 5, 6] });
    });
    if (best !== plain) throw new Error("recorded run differs from trying every pair");

    push(3, ["Xong", "Done"], [`Trả về <b>${big(best)}</b>.`, `Return <b>${en(best)}</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Bộ nhớ <b>O(chiều cao cây)</b>.", "Each node once: <b>O(n)</b> time. Memory is <b>O(height)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cây tìm kiếm là <b>một dãy đã sắp xếp</b> được gấp lại. Bài này giống hệt bài 530.", "A search tree is <b>a sorted list</b> folded up. This is the very same task as 530."]);
    return { T, order, answer: best, steps };
  },

  draw(st, g, { T, order }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(76, (W - 12) / Math.max(4, n)), d = Math.min(46, pitch * 1.2), lh = 66, top = 32, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, low = top + deep * lh + d / 2 + 52, c = pitch - 6, fit = (t, w, m) => Math.min(m, (w - 5) / t.length * 1.7);
    T.forEach((t, k) => { const won = st.pair.includes(k), now = st.now === k, seen = T[k].x < st.seen, s = String(t.v); if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: 2, c: "line" }); g.box("n" + k, X(k), Y(k), d, d, { t: s, size: fit(s, d, 19), r: d / 2, layer: 2, c: won ? "g2" : now ? "g1" : seen ? "g0" : "soft", fill: won || now || seen ? "tint" : "pane", on: now || won && st.part !== 2 }); });
    // The same nodes laid out in the order visited.
    order.slice(0, st.seen).forEach((k, i) => { const s = String(T[k].v), won = st.pair.includes(k); g.box("o" + k, X(k), low, c, 36, { t: s, size: fit(s, c, 18), c: won ? "g2" : st.now === k ? "g1" : "g0", fill: "tint", on: st.now === k, from: [X(k), Y(k)] }); });
    if (st.gap) { const a = X(order[st.gap - 1]), b = X(order[st.gap]), t = String(st.d); g.line("gap", a, low + 24, b, low + 24, { bend: -16, c: st.pair.includes(st.now) ? "g2" : "g1", w: 3 }); g.text("gt", (a + b) / 2, low + 50, t, { size: Math.min(17, 60 / t.length * 1.7), bold: true, c: st.pair.includes(st.now) ? "g2" : "g1" }); }
    g.text("floor", 0, low + 64, "");
  },
};
