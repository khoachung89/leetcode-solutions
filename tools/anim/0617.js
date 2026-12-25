const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 617, Merge Two Binary Trees. Both trees are walked together, values in the same place are added, and a branch only one tree has is taken whole. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a tree merging visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 5], [2, 1, 3, null, 4, null, 7]] },
    apart: { name: ["Mỗi cây một phía", "One side each"], input: [[1, 2, null, 3], [1, null, 2, null, 3]] },
    one: { name: ["Một cây rỗng", "One empty tree"], input: [[], [1, 2, 3]] },
  },
  random() {
    const make = () => {
      let count = 0;
      const grow = (d) => d < 3 && count < 5 && Math.random() < [.97, .75, .5][d] ? (count++, [1 + Math.floor(Math.random() * 9), grow(d + 1), grow(d + 1)]) : null, out = [], q = [grow(0)];
      while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
      while (out.length && out[out.length - 1] === null) out.pop();
      return out;
    };
    return [make(), make()];
  },
  code: [
    "def merge(a, b):",
    "    if a is None: return b",
    "    if b is None: return a",
    "    node = TreeNode(a.val + b.val)",
    "    node.left = merge(a.left, b.left)",
    "    node.right = merge(a.right, b.right)",
    "    return node",
  ],

  record([one, two]) {
    // Each tree is a map from path ("" root, then 0 left, 1 right) to value.
    const read = (list) => { const M = {}, q = []; if (list.length) { M[""] = list[0]; q.push(""); } for (let k = 1; k < list.length; ) { const at = q.shift(); for (const s of "01") { if (k < list.length && list[k] !== null) { M[at + s] = list[k]; q.push(at + s); } k++; } } return M; };
    const write = (M) => { const out = [], q = [""]; while (q.length) { const at = q.shift(); if (at in M) { out.push(M[at]); q.push(at + "0", at + "1"); } else out.push(null); } while (out.length && out[out.length - 1] === null) out.pop(); return out; };
    const A = read(one), B = read(two), C = {}, steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v);
    // Reference answer: add place by place.
    const D = {};
    for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) D[k] = (A[k] ?? 0) + (B[k] ?? 0);
    const plain = write(D), cols = {};
    let n = 0;
    const walk = (at) => { if (!(at in D)) return; walk(at + "0"); cols[at] = n++; walk(at + "1"); };
    walk("");
    const whole = Object.keys(D), push = (part, title, text, extra = {}) => steps.push({ part, title, text, C: { ...C }, ...extra }), under = (M, at) => Object.keys(M).filter((k) => k.startsWith(at));

    push(0, ["Chồng hai cây lên nhau", "Lay one tree over the other"], ["Chỗ nào <b>cả hai cây đều có nút</b> thì cộng giá trị. Chỗ nào chỉ một cây có thì <b>giữ nguyên nút đó</b>.", "Where <b>both trees have a node</b>, add the values. Where only one does, <b>keep that node</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], whole.length ? [`Cây chung có ${whole.length} nút.`, `The merged tree has ${whole.length} node${whole.length === 1 ? "" : "s"}.`] : ["Hai cây rỗng cho cây rỗng.", "Two empty trees give an empty tree."], { C: { ...D } });
    push(1, ["Viết hai cây thành mảng rồi cộng?", "Turn both into arrays and add?"], ["Hai cây <b>khác hình dạng</b>, nên vị trí trong mảng không khớp nhau.", "The trees have <b>different shapes</b>, so positions in the arrays do not match."]);
    push(1, ["Đi cả hai cây cùng lúc", "Walk both trees at once"], ["Luôn đứng ở <b>cùng một chỗ</b> trên hai cây. Khi một bên trống, <b>lấy luôn cả nhánh</b> bên kia, không cần đi tiếp.", "Always stand at <b>the same place</b> in both. When one side is empty, <b>take the other's whole branch</b> and go no further."]);

    const side = (at) => at === "" ? ["Gốc", "Root"] : at.endsWith("0") ? ["Con trái", "Left child"] : ["Con phải", "Right child"];
    const go = (at) => {
      const a = at in A, b = at in B, [vi, en] = side(at);
      if (!a && !b) { if (at === "") push(2, ["Cả hai cây đều rỗng", "Both trees are empty"], ["Trả về cây rỗng.", "Return the empty tree."], { lines: [0, 1] }); return; }
      if (a && b) {
        C[at] = A[at] + B[at];
        push(2, [`${vi}: ${show(A[at])} + ${par(B[at])} = ${show(C[at])}`, `${en}: ${show(A[at])} + ${par(B[at])} = ${show(C[at])}`], ["Hai cây cùng có nút. Tạo nút mới.", "Both trees have a node. Make a new one."], { at, lines: [0, 3] });
        go(at + "0"); go(at + "1");
        return;
      }
      const M = a ? A : B, take = under(M, at);
      take.forEach((k) => { C[k] = M[k]; });
      push(2, [`${vi}: chỉ cây ${a ? 1 : 2} có`, `${en}: only tree ${a ? 1 : 2} has it`], take.length > 1 ? [`Lấy <b>cả nhánh ${take.length} nút</b>.`, `Take <b>the whole branch of ${take.length} nodes</b>.`] : [`Lấy luôn nút <b>${show(M[at])}</b>.`, `Take node <b>${show(M[at])}</b> as it is.`], { at, take, from: a ? 1 : 2, lines: a ? [0, 1, 2] : [0, 1] });
    };
    go("");
    const answer = write(C);
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from adding place by place");

    push(3, ["Xong", "Done"], ["Trả về <b>gốc của cây mới</b>.", "Return <b>the root of the new tree</b>."], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Chỉ đi qua phần <b>hai cây cùng có</b>: thời gian <b>O(min(m, n))</b>. Bộ nhớ theo chiều cao.", "Only <b>the part both trees share</b> is walked: <b>O(min(m, n))</b> time. Memory follows the height."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đệ quy trên hai cây: xét trước <b>bên này trống, bên kia trống</b>, rồi mới tới phần chung. Bài 100 và 101 cũng vậy.", "Recursion on two trees: handle <b>this side empty, that side empty</b> first, then the shared part. 100 and 101 do the same."]);
    return { A, B, D, cols, n, answer, steps };
  },

  draw(st, g, { A, B, D, cols, n }) {
    const { W } = g, half = Math.min(W / 2, 330), deep = Math.max(0, ...Object.keys(D).map((k) => k.length)), show = (v) => String(v).replace("-", "−"), lh = 54, block = deep * lh + 88;
    const tree = (name, M, cx, y0, room, label, col) => {
      const pitch = Math.min(56, (room - 14) / Math.max(n, 3)), d = Math.min(38, pitch * 1.3), X = (k) => cx + (cols[k] - (n - 1) / 2) * pitch, Y = (k) => y0 + 46 + k.length * lh;
      g.text("l" + name, cx, y0 + 12, label, { size: 15, c: col });
      if (name !== "c" && !Object.keys(M).length) g.text("e" + name, cx, y0 + 46, ["rỗng", "empty"], { size: 15, c: "soft" });
      Object.keys(M).forEach((k) => {
        const now = st.at === k, taken = st.take?.includes(k), mine = name === "c" || name === (st.from === 2 ? "b" : "a"), hot = now && (name === "c" || k in M) || taken && mine, tone = name !== "c" ? col : k in A && k in B ? "g2" : k in A ? "g0" : "g1", t = show(M[k]);
        if (k) g.line(name + "e" + k, X(k.slice(0, -1)), Y(k.slice(0, -1)), X(k), Y(k), { layer: 1, w: taken && mine ? 4 : 2, c: taken && mine ? tone : "line" });
        g.box(name + "n" + k, X(k), Y(k), d, d, { t, size: Math.min(18, d * .48, (d - 5) / t.length * 1.7), r: d / 2, layer: 2, c: tone, fill: name === "c" || hot ? "tint" : "pane", on: hot, dim: name !== "c" && st.at !== undefined && !hot && .5 });
      });
    };
    tree("a", A, W / 2 - half / 2, 0, half, ["cây 1", "tree 1"], "g0");
    tree("b", B, W / 2 + half / 2, 0, half, ["cây 2", "tree 2"], "g1");
    if (Object.keys(st.C).length) tree("c", st.C, W / 2, block, Math.min(W, 420), ["cây chung", "merged tree"], "g2");
    g.text("floor", 0, block * 2 - 6, "");
  },
};
