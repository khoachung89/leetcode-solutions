const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 671, Second Minimum Node in a Binary Tree. The root is the smallest value, and any branch that starts larger needs only its top looked at. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a pruned tree search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 5, null, null, 5, 7]] },
    deep: { name: ["Nằm sâu bên dưới", "Hidden deeper"], input: [[1, 1, 3, 1, 1, 3, 4, 3, 1, 1, 2]] },
    none: { name: ["Không có", "There is none"], input: [[2, 2, 2]] },
  },
  random() {
    // Every inner node has two children and equals the smaller one.
    const f = (n) => Math.floor(Math.random() * n), grow = (v, d) => { if (d > 2 || Math.random() < [0, .3, .55][d]) return [v, null, null]; const kids = [grow(v, d + 1), grow(v + f(4), d + 1)]; return Math.random() < .5 ? [v, ...kids] : [v, kids[1], kids[0]]; }, out = [], q = [grow(1 + f(4), 0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "smallest, best = root.val, -1",
    "stack = [root]",
    "while stack:",
    "    node = stack.pop()",
    "    if node is None: continue",
    "    if node.val > smallest:",
    "        if best == -1 or node.val < best: best = node.val",
    "        continue",
    "    stack += [node.left, node.right]",
    "return best",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], show = (v) => String(v).replace("-", "−");
    for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); } k++; }
    let col = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = col++; walk(T[k].r); };
    walk(0);
    // Reference answer: sort the different values.
    const plain = [...new Set(T.map((t) => t.v))].sort((a, b) => a - b)[1] ?? -1, low = T[0].v, seen = [], cut = [], under = (k) => k === undefined ? [] : [k, ...under(T[k].l), ...under(T[k].r)];
    let best = -1, spot;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], cut: [...cut], spot, ...extra }), bar = () => [{ c: "g0", t: [`nhỏ nhất <strong>${low}</strong>`, `smallest <strong>${low}</strong>`] }, { c: "g2", t: [`nhỏ nhì <strong>${best === -1 ? "?" : best}</strong>`, `second <strong>${best === -1 ? "?" : best}</strong>`] }];

    push(0, ["Giá trị nhỏ thứ nhì trong cây", "The second smallest value"], ["Mỗi nút có 0 hoặc 2 con, và <b>nút cha bằng con nhỏ hơn</b>. Tìm giá trị nhỏ thứ nhì, không có thì trả về −1.", "Each node has 0 or 2 children, and <b>a parent equals its smaller child</b>. Find the second smallest value, or −1 if there is none."]);
    push(0, plain < 0 ? ["Ở đây không có", "Here there is none"] : [`Ở đây là ${plain}`, `Here it is ${plain}`], plain < 0 ? [`Mọi nút đều bằng ${low}. Trả về <b>−1</b>.`, `Every node is ${low}. Return <b>−1</b>.`] : [`Nhỏ nhất là ${low}, kế đó là <b>${plain}</b>.`, `The smallest is ${low}, and next comes <b>${plain}</b>.`], { spot: plain < 0 ? undefined : T.findIndex((t) => t.v === plain) });
    push(1, ["Gom hết giá trị rồi sắp xếp?", "Collect all values and sort?"], ["Đúng, nhưng <b>bỏ phí quy luật đặc biệt</b> của cây này.", "Right, but it <b>wastes the special rule</b> of this tree."]);
    push(1, ["Cha không bao giờ lớn hơn con", "A parent is never larger than a child"], [`Vậy <b>gốc là nhỏ nhất</b>. Gặp nút lớn hơn ${low} thì bên dưới nó <b>không thể có số nhỏ hơn nó</b>: khỏi đi tiếp.`, `So <b>the root is the smallest</b>. Under a node larger than ${low} there is <b>nothing smaller than it</b>: go no deeper.`]);

    push(2, [`Gốc: nhỏ nhất là ${low}`, `The root: smallest is ${low}`], ["Đi tìm các nút lớn hơn nó.", "Look for nodes larger than it."], { calc: bar(), lines: [0, 1] });
    const stack = [0];
    while (stack.length) {
      const k = stack.pop();
      if (k === undefined) continue;
      const { v, l, r } = T[k], leaf = l === undefined;
      seen.push(k);
      if (v > low) {
        const better = best === -1 || v < best, was = best, skip = under(k).slice(1);
        if (better) { best = v; spot = k; }
        cut.push(...skip);
        push(2, [`Nút ${v}: lớn hơn ${low}`, `Node ${v}: larger than ${low}`], [`${better ? "<b>Nhỏ nhì tới giờ</b>." : `Không nhỏ hơn ${was}.`}${skip.length ? ` Bỏ qua ${skip.length} nút bên dưới.` : ""}`, `${better ? "<b>The second smallest so far</b>." : `Not smaller than ${was}.`}${skip.length ? ` Skip the ${skip.length} nodes below.` : ""}`], { now: k, calc: bar(), lines: better ? [2, 3, 5, 6, 7] : [2, 3, 5, 7] });
        continue;
      }
      push(2, [`Nút ${v}: bằng nhỏ nhất`, `Node ${v}: equal to the smallest`], leaf ? ["Là lá, không còn gì bên dưới.", "A leaf, with nothing below."] : ["Bên dưới vẫn có thể có số lớn hơn. Đi tiếp.", "Something larger may hide below. Go on."], { now: k, calc: bar(), lines: [2, 3, 5, 8] });
      stack.push(l, r);
    }
    if (best !== plain) throw new Error("recorded run differs from sorting");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(best)}</b>.`, `Return <b>${show(best)}</b>.`], { lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Tệ nhất đi qua mọi nút: thời gian <b>O(n)</b>. Ngăn xếp theo chiều cao: <b>O(h)</b>.", "At worst every node is visited: <b>O(n)</b> time. The stack follows the height: <b>O(h)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quy luật của cây cho phép <b>cắt bỏ cả nhánh</b>. Dùng −1 làm “chưa có” được vì giá trị luôn dương.", "The tree's rule lets us <b>cut whole branches</b>. −1 can mean “none yet” because values are always positive."]);
    return { T, answer: best, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(74, (W - 10) / Math.max(4, n)), d = Math.min(44, Math.max(22, pitch * 1.25)), lh = 68, top = 32, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch * (n > 1 ? (W - d - 8 < (n - 1) * pitch ? (W - d - 8) / ((n - 1) * pitch) : 1) : 1), Y = (k) => top + T[k].d * lh;
    T.forEach((t, k) => {
      const now = st.now === k, gone = st.cut.includes(k), hit = st.spot === k, s = String(t.v), low = t.v === T[0].v, known = st.seen.includes(k);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: 2, dim: gone, dash: gone });
      g.box("n" + k, X(k), Y(k), d, d, { t: s, size: Math.min(19, d * .5, (d - 5) / s.length * 1.7), r: d / 2, layer: 2, c: hit ? "g2" : known ? low ? "g0" : "g1" : "soft", fill: hit || known ? "tint" : "pane", on: now || hit && st.now === undefined, dim: gone && .35 });
    });
    g.text("floor", 0, top + deep * lh + d / 2 + 14, "");
  },
};
