const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 104, Maximum Depth of Binary Tree. The tree is read one floor at a time, and the number of floors is the depth. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 20, null, null, 15, 7]] },
    lean: { name: ["Cây lệch", "A lopsided tree"], input: [[1, 2, 3, null, 4, null, null, 5, null, 6]] },
    one: { name: ["Một nút", "One node"], input: [[8]] },
  },
  random() {
    const out = [1 + Math.floor(Math.random() * 20)], size = 4 + Math.floor(Math.random() * 6);
    let made = 1, open = 1;
    while (made < size) {
      for (let side = 0; side < 2; side++) {
        const must = side && open === 1 && out[out.length - 1] === null;
        if (made < size && (must || Math.random() < .6)) { out.push(1 + Math.floor(Math.random() * 20)); made++; open++; } else out.push(null);
      }
      open--;
    }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "depth = 0",
    "level = [root] if root else []",
    "while level:",
    "    depth += 1",
    "    nxt = []",
    "    for node in level:",
    "        if node.left: nxt.append(node.left)",
    "        if node.right: nxt.append(node.right)",
    "    level = nxt",
    "return depth",
  ],

  record([list]) {
    // T lists the nodes in LeetCode's level order: value v, parent p, children l and r, floor d, column x.
    const T = [], steps = [], show = (v) => String(v).replace("-", "−");
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 1 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
    }
    let column = 0;
    const walk = (k) => {
      if (k === undefined) return 0;
      const a = walk(T[k].l);
      T[k].x = column++;
      return 1 + Math.max(a, walk(T[k].r));
    };
    const deep = walk(T.length ? 0 : undefined), n = T.length, names = (ks) => ks.map((k) => show(T[k].v)).join(", ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const path = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.unshift(k); return out; };
    const far = path(T.findIndex((t) => t.d === deep));

    push(0, ["Cây này sâu bao nhiêu?", "How deep is this tree?"], ["Độ sâu là số nút trên đường <b>dài nhất</b> đi từ gốc xuống một lá.", "The depth is the number of nodes on the <b>longest</b> path from the root down to a leaf."]);
    push(0, [`Ở đây độ sâu là ${deep}`, `Here the depth is ${deep}`], n ? [`Đường dài nhất: ${names(far).replace(/, /g, " → ")}, gồm <b>${deep}</b> nút.`, `The longest path: ${names(far).replace(/, /g, " → ")}, which has <b>${deep}</b> node${deep === 1 ? "" : "s"}.`] : ["Cây rỗng không có nút nào, nên độ sâu là <b>0</b>.", "An empty tree has no nodes, so its depth is <b>0</b>."], { path: far });

    const greedy = [];
    for (let k = n ? 0 : undefined; k !== undefined; k = T[k].l ?? T[k].r) greedy.push(k);
    push(1, ["Cứ đi xuống bên trái?", "Just keep going left?"], greedy.length < deep ? [`Đường này chỉ có ${greedy.length} nút rồi hết. Nhánh sâu nhất có thể <b>nằm ở bất kỳ đâu</b>.`, `This path ends after ${greedy.length} node${greedy.length === 1 ? "" : "s"}. The deepest branch may be <b>anywhere</b>.`] : ["Ở đây tình cờ đúng, nhưng nhánh sâu nhất có thể <b>nằm ở bất kỳ đâu</b>. Không thể chỉ đi một đường.", "Here it happens to work, but the deepest branch may be <b>anywhere</b>. One path is not enough."], { path: greedy, wrong: greedy.length < deep });
    push(1, ["Hãy đếm số tầng", "Count the floors"], ["Nút ở tầng 3 là nút thứ ba trên đường đi từ gốc xuống. Vậy độ sâu của cây chính là <b>số tầng có nút</b>.", "A node on floor 3 is the third node on its path from the root. So the depth of the tree is <b>the number of floors that hold a node</b>."], { floors: deep });

    let depth = 0, level = n ? [0] : [];
    const calc = () => [{ c: "g2", t: `depth <strong>${depth}</strong>` }];
    push(2, ["Bắt đầu từ gốc", "Start at the root"], n ? [`Tầng đầu tiên chỉ có gốc <b>${show(T[0].v)}</b>. Chưa đếm tầng nào nên depth = 0.`, `The first floor holds only the root <b>${show(T[0].v)}</b>. No floor is counted yet, so depth = 0.`] : ["Không có gốc, nên <b>không có tầng nào</b> để đếm.", "There is no root, so there is <b>no floor</b> to count."], { floors: 0, next: [...level], calc: calc(), lines: [0, 1] });
    while (level.length) {
      depth++;
      push(2, [`Tầng ${depth}: ${level.length} nút`, `Floor ${depth}: ${level.length} node${level.length === 1 ? "" : "s"}`], [`Tầng này có <b>${names(level)}</b>, nên depth tăng lên <b>${depth}</b>.`, `This floor holds <b>${names(level)}</b>, so depth goes up to <b>${depth}</b>.`], { floors: depth, level: [...level], calc: calc(), lines: [2, 3] });
      const nxt = level.flatMap((k) => [T[k].l, T[k].r]).filter((k) => k !== undefined);
      push(2, nxt.length ? ["Gom các con lại", "Gather the children"] : ["Không còn con nào", "No children left"], nxt.length ? [`Tầng tiếp theo sẽ là <b>${names(nxt)}</b>.`, `The next floor will be <b>${names(nxt)}</b>.`] : ["Tầng tiếp theo rỗng, nên vòng lặp <b>dừng lại</b>.", "The next floor is empty, so the loop <b>stops</b>."], { floors: depth, level: [...level], next: nxt, calc: calc(), lines: nxt.length ? [4, 5, 6, 7, 8] : [4, 5, 6, 7, 8, 2] });
      level = nxt;
    }
    if (depth !== deep) throw new Error("recorded run differs from the recursive depth");

    const end = { floors: depth, path: far };
    push(3, ["Xong", "Done"], [`Đếm được ${depth} tầng, nên đáp án là <b>${depth}</b>.`, `We counted ${depth} floor${depth === 1 ? "" : "s"}, so the answer is <b>${depth}</b>.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút được ghé đúng một lần: thời gian <b>O(n)</b>. Bộ nhớ bằng tầng đông nhất, nhiều nhất <b>O(n)</b>.", "Each node is visited once: <b>O(n)</b> time. Memory is the widest floor, at most <b>O(n)</b>."], end);
    push(3, ["Có cách viết ngắn hơn", "There is a shorter way"], ["Độ sâu của một nút = 1 + bên <b>sâu hơn</b> trong hai con. Đệ quy như vậy cũng O(n), nhưng cây quá lệch có thể làm tràn ngăn xếp.", "The depth of a node is 1 + the <b>deeper</b> of its two children. That recursion is O(n) too, but a very lopsided tree can overflow the call stack."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi về <b>tầng</b> hay <b>khoảng cách từ gốc</b>? Hãy duyệt theo chiều rộng (BFS), xử lý trọn từng tầng một.", "A question about <b>floors</b> or <b>distance from the root</b>? Use breadth-first search (BFS), one whole floor at a time."], end);
    return { T, deep, answer: depth, steps };
  },

  draw(st, g, { T, deep }) {
    const { W } = g, n = T.length, side = W < 500 ? 34 : 76, pitch = Math.min(82, (W - side - 8) / Math.max(1, n)), d = Math.min(46, pitch + 4), lh = 72, top = 34;
    const wide = Math.max(n * pitch, 120), left = (W - wide - side) / 2 + side, X = (k) => left + (T[k].x - (n - 1) / 2) * pitch + wide / 2, Y = (k) => top + (T[k].d - 1) * lh;
    if (!n) { g.text("none", W / 2, top + 10, ["cây rỗng", "empty tree"], { size: 18 }); return; }
    for (let f = 1; f <= Math.min(deep, st.floors || 0); f++) {
      const now = st.level && f === st.floors;
      g.box("f" + f, (left - side + left + wide) / 2, top + (f - 1) * lh, wide + side, lh - 10, { layer: 0, c: now ? "red" : "g2", fill: now ? "tint" : "none", r: 10, dash: !now, dim: now ? .75 : .8 });
      g.text("ft" + f, left - side + (W < 500 ? 14 : 36), top + (f - 1) * lh, W < 500 ? `${f}` : [`tầng ${f}`, `floor ${f}`], { size: 16, c: now ? "red" : "g2", bold: true });
    }
    T.forEach((t, k) => {
      const i = st.path?.indexOf(k) ?? -1, on = i >= 0, now = st.level?.includes(k), next = st.next?.includes(k), done = st.floors && t.d <= st.floors;
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { c: on ? st.wrong ? "red" : "g0" : next ? "g1" : "line", w: on || next ? 4 : 2, layer: 1 });
      g.box("n" + k, X(k), Y(k), d, d, { t: String(t.v).replace("-", "−"), size: Math.min(20, d * .44), r: d / 2, layer: 2, c: on ? st.wrong ? "red" : "g0" : now ? "red" : next ? "g1" : done ? "g2" : "soft", on: on || now || next, fill: on || now || next || done ? "tint" : "pane" });
    });
    g.text("floor", 0, top + (deep - 1) * lh + lh / 2 - 8, "");
  },
};
