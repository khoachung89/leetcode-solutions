const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 563, Binary Tree Tilt. Subtree sums travel up from the leaves, and each node adds the gap between its two sides. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a post-order traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 9, 3, 5, null, 7]] },
    small: { name: ["Ba nút", "Three nodes"], input: [[1, 2, 3]] },
    line: { name: ["Một nhánh", "A single branch"], input: [[1, 2, null, 3, null, 4]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .92, .65, .4][d] ? (count++, [1 + Math.floor(Math.random() * 9), grow(d + 1), grow(d + 1)]) : null, out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "total = 0",
    "def subtree_sum(node):",
    "    if node is None: return 0",
    "    left, right = subtree_sum(node.left), subtree_sum(node.right)",
    "    total += abs(left - right)",
    "    return left + right + node.val",
    "subtree_sum(root)",
    "return total",
  ],

  record([list]) {
    const T = [], steps = [], sums = {}, tilt = {}, show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v);
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); } k++; }
    }
    let col = 0, total = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = col++; walk(T[k].r); };
    if (T.length) walk(0);
    // Reference answer: add each value to every ancestor's side by climbing the parents.
    const L = T.map(() => 0), R = T.map(() => 0);
    T.forEach(({ v }, k) => { for (let c = k; T[c].p >= 0; c = T[c].p) (T[T[c].p].l === c ? L : R)[T[c].p] += v; });
    const plain = L.reduce((a, l, k) => a + Math.abs(l - R[k]), 0);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, sums: { ...sums }, tilt: { ...tilt }, ...extra }), bar = () => [{ c: "g2", t: [`tổng độ nghiêng <strong>${total}</strong>`, `total tilt <strong>${total}</strong>`] }];

    push(0, ["Cây nghiêng tổng cộng bao nhiêu?", "How much does the whole tree tilt?"], ["Độ nghiêng của một nút là <b>chênh lệch giữa tổng nhánh trái và tổng nhánh phải</b>. Cộng của mọi nút lại.", "A node's tilt is <b>the gap between its left sum and its right sum</b>. Add up the tilts of all nodes."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], T.length ? [`Riêng gốc: |${par(L[0])} − ${par(R[0])}| = <b>${Math.abs(L[0] - R[0])}</b>.`, `The root alone: |${par(L[0])} − ${par(R[0])}| = <b>${Math.abs(L[0] - R[0])}</b>.`] : ["Cây rỗng nên bằng 0.", "The tree is empty, so 0."]);
    push(1, ["Ở mỗi nút, cộng lại cả hai nhánh?", "Add up both sides again at every node?"], ["Các nút dưới sâu bị cộng lại nhiều lần: cây lệch thì tốn <b>O(n²)</b>.", "Deep nodes are added many times over: <b>O(n²)</b> on a lopsided tree."]);
    push(1, ["Để tổng đi từ lá lên", "Let the sums rise from the leaves"], ["Mỗi nút báo lên <b>tổng của cả cây con</b> của nó. Cha nhận hai con số, tính ngay được độ nghiêng.", "Each node reports <b>the sum of its whole subtree</b>. The parent gets two numbers and has its tilt at once."]);

    push(2, T.length ? ["Đi từ lá lên", "Go up from the leaves"] : ["Không có gốc", "There is no root"], T.length ? ["Con xong trước, cha làm sau. Nhánh trống có tổng 0.", "Children first, then the parent. An empty side sums to 0."] : ["Không có nút nào để nghiêng.", "There is no node to tilt."], { calc: bar(), lines: T.length ? [0, 6] : [0, 2, 6] });
    const go = (k) => {
      if (k === undefined) return 0;
      const l = go(T[k].l), r = go(T[k].r), t = Math.abs(l - r), leaf = T[k].l === undefined && T[k].r === undefined;
      total += t;
      sums[k] = l + r + T[k].v;
      tilt[k] = t;
      push(2, leaf ? [`Lá ${show(T[k].v)}: nghiêng 0`, `Leaf ${show(T[k].v)}: tilt 0`] : [`Nút ${show(T[k].v)}: |${par(l)} − ${par(r)}| = ${t}`, `Node ${show(T[k].v)}: |${par(l)} − ${par(r)}| = ${t}`], leaf ? [`Báo lên tổng <b>${show(sums[k])}</b>.`, `Report the sum <b>${show(sums[k])}</b>.`] : [`Báo lên tổng ${show(l)} + ${par(r)} + ${par(T[k].v)} = <b>${show(sums[k])}</b>.`, `Report the sum ${show(l)} + ${par(r)} + ${par(T[k].v)} = <b>${show(sums[k])}</b>.`], { now: k, calc: bar(), lines: [3, 4, 5] });
      return sums[k];
    };
    if (T.length) go(0);
    if (total !== plain) throw new Error("recorded run differs from climbing the parents");

    push(3, ["Xong", "Done"], [`Trả về <b>${total}</b>.`, `Return <b>${total}</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Bộ nhớ theo chiều cao: <b>O(h)</b>.", "Each node once: <b>O(n)</b> time. Memory follows the height: <b>O(h)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hàm <b>trả về tổng</b>, còn đáp án thì <b>cộng dồn bên ngoài</b>. Cùng mẫu với bài 543.", "The function <b>returns the sum</b> while the answer <b>is gathered outside</b>. The same pattern as 543."]);
    return { T, answer: total, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), pitch = Math.min(88, (W - 12) / Math.max(4, n)), d = Math.min(44, pitch + 2), lh = 92, top = 44, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−"), fit = (t, m, w) => Math.min(m, w / t.length * 1.7);
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18, c: "soft" });
    T.forEach((t, k) => {
      const now = st.now === k, known = st.tilt[k] !== undefined, kid = st.now !== undefined && t.p === st.now;
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: kid ? 4 : 2, c: kid ? "g3" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: fit(show(t.v), Math.min(20, d * .46), d - 6), r: d / 2, layer: 2, c: now ? "g0" : known && st.tilt[k] ? "g2" : "soft", fill: now || known ? "tint" : "pane", on: now });
      // Above: the subtree sum going up. Below: the tilt.
      if (known) { g.text("s" + k, X(k), Y(k) - d / 2 - 13, show(st.sums[k]), { size: fit(show(st.sums[k]), 16, pitch), bold: true, c: "g3", layer: 2 }); g.text("t" + k, X(k), Y(k) + d / 2 + 13, String(st.tilt[k]), { size: fit(String(st.tilt[k]), 16, pitch), bold: true, c: "g2", layer: 2 }); }
    });
    const low = top + deep * lh + d / 2 + 40;
    g.text("cap", W / 2, low, Object.keys(st.tilt).length ? ["trên: tổng cây con · dưới: độ nghiêng", "above: subtree sum · below: tilt"] : "", { size: 14, c: "soft" });
    g.text("floor", 0, low + 12, "");
  },
};
