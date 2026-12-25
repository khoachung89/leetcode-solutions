const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 98, Validate Binary Search Tree. Every node receives the interval its value must lie in, set by all the nodes above it, and a number line shows whether the value really falls inside. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 6, null, null, 3, 7]] },
    valid: { name: ["Cây đúng", "A valid tree"], input: [[8, 4, 12, 2, 6, 10, 14]] },
    equal: { name: ["Có hai số bằng nhau", "Two equal values"], input: [[5, 3, 8, null, 5]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 4), vals = [...new Set(Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 30)))].sort((a, b) => a - b);
    const grow = (lo, hi, d) => { if (lo > hi) return null; const m = d < 1 || hi - lo > 2 ? (lo + hi) >> 1 : lo + Math.floor(Math.random() * (hi - lo + 1)); return { v: vals[m], l: grow(lo, m - 1, d + 1), r: grow(m + 1, hi, d + 1) }; };
    const root = grow(0, vals.length - 1, 0), out = [], q = [root], all = [];
    const walk = (t) => { if (t) { all.push(t); walk(t.l); walk(t.r); } };
    walk(root);
    if (Math.random() < .5) all[Math.floor(Math.random() * all.length)].v = 1 + Math.floor(Math.random() * 30);
    while (q.length) { const x = q.shift(); out.push(x ? x.v : null); if (x) q.push(x.l, x.r); }
    while (out.at(-1) === null) out.pop();
    return [out];
  },
  code: [
    ["# mỗi nút đi kèm khoảng (lo, hi) của nó", "# each node comes with its interval (lo, hi)"],
    "stack = [(root, -inf, +inf)]",
    "while stack:",
    "    node, lo, hi = stack.pop()",
    "    if node is None: continue",
    "    if not lo < node.val < hi:",
    "        return False",
    ["    # trái: phải nhỏ hơn node", "    # left: must be smaller than node"],
    "    stack.append((node.left, lo, node.val))",
    ["    # phải: phải lớn hơn node", "    # right: must be larger than node"],
    "    stack.append((node.right, node.val, hi))",
    "return True",
  ],

  record([list]) {
    const show = (v) => v === -Infinity ? "−∞" : v === Infinity ? "+∞" : String(v).replace("-", "−"), steps = [];
    const plant = (list) => {
      const T = [{ v: list[0], p: -1, d: 0 }];
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1, side }); } k++; }
      let x = 0;
      const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = x++; walk(T[k].r); };
      walk(0);
      return T;
    };
    const T = plant(list), inorder = [...T].sort((a, b) => a.x - b.x).map((t) => t.v), truth = inorder.every((v, i) => !i || inorder[i - 1] < v);
    const below = (T, k) => k === undefined ? [] : [k, ...below(T, T[k].l), ...below(T, T[k].r)], v = (k) => show(T[k].v);
    let bounds = {}, good = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, bounds: { ...bounds }, good: [...good], tree: T, ...extra });

    push(0, ["Đây có phải cây tìm kiếm?", "Is this a search tree?"], ["Luật: với <b>mỗi nút</b>, mọi số bên nhánh trái phải nhỏ hơn nó, mọi số bên nhánh phải phải lớn hơn nó.", "The rule: for <b>every node</b>, all numbers in its left branch are smaller and all numbers in its right branch are larger."]);
    push(0, ["Luật tính cho cả nhánh", "The rule covers whole branches"], [`Với gốc ${v(0)}: <b>cả nhánh trái</b> phải nhỏ hơn ${v(0)}, <b>cả nhánh phải</b> phải lớn hơn ${v(0)}, không chỉ hai con. Bằng nhau cũng sai.`, `For the root ${v(0)}: <b>the whole left branch</b> must be below ${v(0)} and <b>the whole right branch</b> above ${v(0)}, not only the two children. Equal is wrong too.`], { left: below(T, T[0].l), right: below(T, T[0].r) });

    // The usual mistake: compare each node with its own children only.
    const edge = (T) => Object.fromEntries(T.map((t, k) => [k, t.p < 0 ? null : t.side === "l" ? t.v < T[t.p].v : t.v > T[t.p].v]).filter((x) => x[1] !== null));
    const clash = (T) => { for (let k = 0; k < T.length; k++) { for (const j of below(T, T[k].l)) if (T[j].v >= T[k].v) return [k, j, "l"]; for (const j of below(T, T[k].r)) if (T[j].v <= T[k].v) return [k, j, "r"]; } return null; };
    const E = edge(T), local = Object.values(E).every(Boolean), fooled = local && !truth, demo = fooled ? T : plant([5, 4, 6, null, null, 3, 7]);
    push(1, ["Chỉ so mỗi nút với con của nó?", "Compare each node with its children?"], T.length < 2 ? ["Cây chỉ có một nút, không có cặp nào để so. Nhưng cách này <b>không an toàn</b> với cây lớn hơn.", "The tree has one node, so there is nothing to compare. But this way is <b>not safe</b> for larger trees."] : local ? ["Mọi cặp cha con đều <b>đúng</b>: con trái nhỏ hơn, con phải lớn hơn. Nhìn thế thì tưởng cây hợp lệ.", "Every parent and child pair looks <b>right</b>: left child smaller, right child larger. So the tree seems valid."] : ["Có cặp cha con <b>sai</b>, nên lần này cách đó bắt được lỗi. Nhưng không phải lúc nào cũng vậy.", "One parent and child pair is <b>wrong</b>, so this time the check catches it. That is not always so."], { edges: E });
    const [top, low, dir] = clash(demo), hi = show(demo[top].v), lo = show(demo[low].v);
    push(1, fooled ? ["Nhưng cây vẫn sai", "Yet the tree is wrong"] : ["Một cây khác lừa được cách này", "Another tree fools this check"], [`Ở đây mọi cặp cha con đều đúng, nhưng <b>${lo}</b> nằm trong nhánh ${dir === "l" ? "trái" : "phải"} của <b>${hi}</b> mà lại không ${dir === "l" ? "nhỏ" : "lớn"} hơn ${hi}.`, `Every parent and child pair is fine here, but <b>${lo}</b> sits in the ${dir === "l" ? "left" : "right"} branch of <b>${hi}</b> and is not ${dir === "l" ? "smaller" : "larger"} than ${hi}.`], { tree: demo, edges: edge(demo), clash: [top, low] });

    push(2, ["Ý tưởng: mỗi nút một khoảng", "Idea: an interval for each node"], ["Mọi nút phía trên cùng đặt ra một khoảng <b>(lo, hi)</b>. Số trong nút phải nằm <b>hẳn bên trong</b>. Gốc thì được là số bất kỳ.", "All the nodes above together set an interval <b>(lo, hi)</b>. The value must lie <b>strictly inside</b>. The root may be anything."], { bounds: { 0: [-Infinity, Infinity] }, lines: [0, 1] });
    bounds[0] = [-Infinity, Infinity];
    const stack = [0];
    let bad = null;
    while (stack.length) {
      const k = stack.pop(), t = T[k], [a, b] = bounds[k];
      if (!(a < t.v && t.v < b)) {
        bad = k;
        const over = t.v >= b, wall = show(over ? b : a), same = t.v === (over ? b : a);
        push(2, [`${v(k)} nằm ngoài khoảng`, `${v(k)} is outside its interval`], [`Khoảng của nó là (${show(a)}, ${show(b)}), nhưng ${v(k)} ${same ? "<b>bằng</b>" : over ? "<b>lớn hơn</b>" : "<b>nhỏ hơn</b>"} ${wall}. Trả về false ngay.`, `Its interval is (${show(a)}, ${show(b)}), but ${v(k)} is ${same ? "<b>equal to</b>" : over ? "<b>larger than</b>" : "<b>smaller than</b>"} ${wall}. Return false at once.`], { now: k, bad: k, lines: [3, 5, 6] });
        break;
      }
      good.push(k);
      const kids = [];
      if (t.l !== undefined) { bounds[t.l] = [a, t.v]; stack.push(t.l); kids.push([`Trái (${v(t.l)}): <b>hi</b> hạ xuống ${v(k)}.`, `Left (${v(t.l)}): <b>hi</b> drops to ${v(k)}.`]); }
      if (t.r !== undefined) { bounds[t.r] = [t.v, b]; stack.push(t.r); kids.push([`Phải (${v(t.r)}): <b>lo</b> tăng lên ${v(k)}.`, `Right (${v(t.r)}): <b>lo</b> rises to ${v(k)}.`]); }
      push(2, [`${v(k)} nằm trong khoảng`, `${v(k)} is inside its interval`], [`${show(a)} &lt; ${v(k)} &lt; ${show(b)}: đúng. ${kids.length ? kids.map((x) => x[0]).join(" ") : "Không có con để xét tiếp."}`, `${show(a)} &lt; ${v(k)} &lt; ${show(b)}: fine. ${kids.length ? kids.map((x) => x[1]).join(" ") : "It has no children to pass on to."}`], { now: k, kids: [t.l, t.r], lines: [3, 5, ...(kids.length ? [8, 10] : [])] });
    }
    const answer = bad === null;
    if (answer !== truth) throw new Error("the intervals differ from the inorder check");
    const end = { end: true, bad };
    push(3, answer ? ["Đáp án: true", "Answer: true"] : ["Đáp án: false", "Answer: false"], answer ? ["Mọi nút đều nằm trong khoảng của mình, nên đây là <b>cây tìm kiếm</b>.", "Every node lies inside its interval, so this <b>is a search tree</b>."] : [`Chỉ một nút ngoài khoảng (<b>${v(bad)}</b>) là đủ để cây sai.`, `One node outside its interval (<b>${v(bad)}</b>) is enough to make the tree wrong.`], { ...end, lines: [answer ? 11 : 6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút xét nhiều nhất một lần: thời gian <b>O(n)</b>. Ngăn xếp giữ các nút đang chờ: bộ nhớ <b>O(n)</b>.", "Each node is checked at most once: <b>O(n)</b> time. The stack holds the waiting nodes: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Luật của cây thường đến từ <b>mọi nút phía trên</b>, không chỉ từ cha. Hãy truyền điều kiện xuống dưới theo từng nhánh.", "A rule on trees often comes from <b>all the nodes above</b>, not just the parent. Pass the condition down along each branch."], end);
    return { T, answer, steps };
  },

  draw(st, g, { T: own }) {
    const { W } = g, phone = W < 500, T = st.tree, n = T.length, show = (v) => v === -Infinity ? "−∞" : v === Infinity ? "+∞" : String(v).replace("-", "−"), id = T === own ? "" : "demo";
    const pitch = Math.min(phone ? 62 : 104, (W - 70) / Math.max(1, n - 1)), d = phone ? 38 : 44, lh = phone ? 74 : 78, top = 26, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh;
    const deep = Math.max(...own.map((t) => t.d)), line = top + deep * lh + d / 2 + 74;
    T.forEach((t, k) => {
      const now = st.now === k, bad = st.bad === k || st.clash?.[1] === k, col = bad ? "red" : st.clash?.[0] === k ? "g3" : now ? "g2" : st.left?.includes(k) ? "g0" : st.right?.includes(k) ? "g1" : st.good.includes(k) ? "g2" : "soft";
      if (t.p >= 0) {
        const e = st.edges?.[k], kid = st.kids?.includes(k);
        g.line(id + "e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 0, c: e === true ? "g2" : e === false ? "red" : kid ? t.side === "l" ? "g0" : "g1" : "line", w: e !== undefined || kid ? 3.5 : 2 });
        if (e !== undefined) g.box(id + "m" + k, (X(t.p) + X(k)) / 2, (Y(t.p) + Y(k)) / 2, 22, 22, { t: e ? "✓" : "✗", size: 15, r: 11, c: e ? "g2" : "red", layer: 1 });
      }
      g.box(id + "n" + k, X(k), Y(k), d, d, { t: show(t.v), size: Math.min(20, 64 / show(t.v).length), r: d / 2, c: col, fill: col === "soft" ? "pane" : "tint", on: now || bad || st.clash?.[0] === k, layer: 2 });
      const b = st.bounds[k];
      if (b && !st.edges) { const w = `(${show(b[0])}, ${show(b[1])})`; g.box(id + "b" + k, X(k), Y(k) + d / 2 + 13, w.length * 7.6 + 6, 21, { t: w, size: 14, r: 10, c: bad ? "red" : now ? "g2" : st.good.includes(k) ? "line" : t.side === "l" ? "g0" : t.side === "r" ? "g1" : "line", layer: 2, dash: !st.good.includes(k) && !bad }); }
    });
    if (st.left) { if (st.left.length) g.text("ll", Math.max(24, X(st.left[0]) - (phone ? 28 : 40)), Y(st.left[0]) - d / 2 - 12, `< ${show(T[0].v)}`, { c: "g0", bold: true, size: 17 }); if (st.right.length) g.text("lr", Math.min(W - 24, X(st.right[0]) + (phone ? 28 : 40)), Y(st.right[0]) - d / 2 - 12, `> ${show(T[0].v)}`, { c: "g1", bold: true, size: 17 }); }
    g.text("floor", 0, line + 30, "");
    if (st.now === undefined) return;
    // The number line: every value of the tree in order, evenly spaced, and the interval of this node on it.
    const vals = [...new Set(own.map((t) => t.v))].sort((a, b) => a - b), step = Math.min(phone ? 54 : 90, (W - 40) / (vals.length + 1)), P = (v) => v === -Infinity ? W / 2 - (vals.length + 1) / 2 * step : v === Infinity ? W / 2 + (vals.length + 1) / 2 * step : W / 2 + (vals.indexOf(v) - (vals.length - 1) / 2) * step;
    const [a, b] = st.bounds[st.now], val = T[st.now].v, ok = st.bad !== st.now, c = ok ? "g2" : "red";
    g.box("band", (P(a) + P(b)) / 2, line, P(b) - P(a), 20, { layer: 0, c: "g2", fill: "tint", edge: 0, r: 4 });
    g.line("axis", P(-Infinity), line, P(Infinity), line, { c: "soft", w: 2, layer: 1 });
    for (const x of [-Infinity, ...vals, Infinity]) {
      const wall = x === a || x === b;
      if (x !== val) g.box("t" + x, P(x), line, wall ? 13 : 5, wall ? 13 : 5, { r: 7, c: wall ? "g2" : "soft", edge: wall ? 2.5 : 1, fill: wall ? "pane" : "solid" });
      g.text("v" + x, P(x), line + 25, show(x), { size: Math.min(15, step / show(x).length * 1.6), c: x === val ? c : wall ? "ink" : "soft", bold: wall || x === val });
    }
    if (val === a || val === b) g.box("same", P(val), line, 22, 22, { r: 11, c: "g2", fill: "none", edge: 2.5 });
    g.box("mark", P(val), line, 14, 14, { r: 7, c, fill: "solid", layer: 2 });
    g.text("cap", W / 2, line - 26, ok ? [`${show(val)} nằm trong (${show(a)}, ${show(b)}) ✓`, `${show(val)} is inside (${show(a)}, ${show(b)}) ✓`] : [`${show(val)} không nằm trong (${show(a)}, ${show(b)}) ✗`, `${show(val)} is not inside (${show(a)}, ${show(b)}) ✗`], { size: 16, bold: true, c });
  },
};
