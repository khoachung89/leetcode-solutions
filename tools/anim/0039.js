const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 39, Combination Sum. Numbers are blocks that must fill a bar exactly as long as the target, while a decision tree grows, hits dead ends and steps back. Viewers play, pause, step or scrub, switch language, change speed and try random inputs. It reads like a backtracking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 6, 7], 7] },
    more: { name: ["Ba đáp án", "Three answers"], input: [[5, 2, 3], 8] },
    none: { name: ["Không có đáp án", "No answer"], input: [[4, 6], 9] },
  },
  random() {
    for (;;) {
      const pool = [2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - .5).slice(0, 3 + Math.floor(Math.random() * 2)), target = 6 + Math.floor(Math.random() * 9), T = this.grow([...pool].sort((a, b) => a - b), target);
      if (T.leaves >= 3 && T.leaves <= 7 && T.depth <= 4) return [pool, target];
    }
  },
  code: [
    "candidates.sort()",
    "def backtrack(start, remaining):",
    "    if remaining == 0:",
    "        result.append(path[:])",
    "        return",
    "    for i in range(start, len(candidates)):",
    "        c = candidates[i]",
    "        if c > remaining: break",
    "        path.append(c)",
    ["        backtrack(i, remaining - c)  # i: được dùng lại", "        backtrack(i, remaining - c)  # i: may be reused"],
    "        path.pop()",
    "backtrack(0, target)",
  ],

  /* The whole search tree, in visiting order. A node: the index it picked, what is left, its parent; x is its place in leaf units. */
  grow(c, target) {
    const nodes = [];
    let leaves = 0, depth = 0;
    const visit = (i, left, up, d) => {
      const node = { id: nodes.length, i, left, up, d, kids: [] };
      nodes.push(node); depth = Math.max(depth, d);
      if (left > 0) for (let k = Math.max(i, 0); k < c.length && c[k] <= left; k++) node.kids.push(visit(k, left - c[k], node.id, d + 1));
      node.x = node.kids.length ? (nodes[node.kids[0]].x + nodes[node.kids.at(-1)].x) / 2 : leaves++;
      return node.id;
    };
    visit(-1, target, -1, 0);
    return { nodes, leaves, depth };
  },

  record([given, target]) {
    const c = [...given].sort((a, b) => a - b), T = this.grow(c, target), steps = [], found = [], n = c.length;
    const pathOf = (id) => { const p = []; for (; id > 0; id = T.nodes[id].up) p.unshift(c[T.nodes[id].i]); return p; };
    const all = T.nodes.filter((x) => x.id && !x.left).map((x) => pathOf(x.id)), plus = (p) => p.join(" + ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, row: part < 2 ? given : c, found: found.map((x) => [...x]), ...extra });
    // Picking in any order: how many ordered answers, and how many partial sums are tried.
    const ways = Array(target + 1).fill(0);
    ways[0] = 1;
    for (let s = 1; s <= target; s++) for (const v of c) if (v <= s) ways[s] += ways[s - v];
    const tried = ways.reduce((a, b) => a + b, 0) - 1, ours = T.nodes.length - 1, big = (x, k) => x.toLocaleString(k ? "en" : "vi");

    push(0, [`Ghép các số cho đủ ${target}`, `Add numbers up to ${target}`], [`Chọn các số trong danh sách sao cho tổng <b>đúng bằng ${target}</b>. Mỗi số được dùng <b>bao nhiêu lần cũng được</b>.`, `Pick numbers from the list so that they add up to <b>exactly ${target}</b>. Each number may be used <b>any number of times</b>.`], { bars: [[]] });
    push(0, all.length ? [`Ở đây có ${all.length} cách`, `Here there ${all.length === 1 ? "is 1 way" : `are ${all.length} ways`}`] : ["Ở đây không có cách nào", "Here there is no way"], all.length ? ["Mỗi số là một khối dài bằng giá trị của nó. Một cách ghép là một hàng khối <b>lấp đầy thanh</b>, không thừa không thiếu.", "Each number is a block as long as its value. A combination is a row of blocks that <b>fills the bar</b>, no more and no less."] : [`Không hàng khối nào lấp đầy được ${target}, nên phải trả về <b>danh sách rỗng</b>.`, `No row of blocks fills ${target}, so the answer must be an <b>empty list</b>.`], { bars: all.length ? all.slice(0, 4) : [[c[0] <= target ? c[0] : 0].filter(Boolean)] });
    const mixed = all.find((p) => new Set(p).size > 1);
    const orders = mixed ? [mixed, [...mixed].reverse(), ...(mixed.length > 2 ? [[...mixed.slice(1), mixed[0]]] : [])].filter((p, k, a) => a.findIndex((q) => String(q) === String(p)) === k) : null;
    push(1, ["Bẫy 1: một cách ghép, nhiều thứ tự", "Trap 1: one combination, many orders"], mixed ? [`Nếu mỗi lượt chọn số nào cũng được, ta gặp ${orders.map(plus).join(", ")}. Đó chỉ là <b>một cách ghép</b>, không được trả về nhiều lần.`, `If any number may come next, we meet ${orders.map(plus).join(", ")}. That is <b>one combination</b> and must not be returned more than once.`] : ["Nếu mỗi lượt chọn số nào cũng được, 2 + 3 và 3 + 2 sẽ thành hai đáp án. Đó chỉ là <b>một cách ghép</b>.", "If any number may come next, 2 + 3 and 3 + 2 become two answers. They are <b>one combination</b>."], { bars: orders || [[]], same: !!mixed });
    push(1, ["Bẫy 2: làm rất nhiều việc thừa", "Trap 2: a lot of wasted work"], [`Chọn tự do thì phải thử <b>${big(tried, 0)}</b> dãy số có tổng không quá ${target}. Tránh lặp thứ tự thì chỉ còn <b>${big(ours, 0)}</b>.`, `Free choice tries <b>${big(tried, 1)}</b> sequence${tried === 1 ? "" : "s"} with a sum of at most ${target}. Without repeated orders only <b>${big(ours, 1)}</b> remain${ours === 1 ? "s" : ""}.`], { bars: orders || [[]], same: !!mixed });

    push(2, ["Chỉ đi tới, không quay về số trước", "Move forward, never back"], [`Sau khi chọn một số, chỉ được chọn <b>chính nó hoặc số đứng sau</b>. Mỗi cách ghép chỉ còn một thứ tự: từ nhỏ tới lớn.`, `After picking a number, pick only <b>itself or a later one</b>. Each combination then has a single order: small to large.`], { path: [], start: 0, at: 0, lines: [0, 1, 5] });
    push(2, ["Sắp xếp trước để biết khi nào dừng", "Sort first to know when to stop"], ["Danh sách đã tăng dần. Khi một số lớn hơn phần còn thiếu thì mọi số sau nó <b>cũng quá lớn</b>, khỏi thử.", "The list is now ascending. When a number is larger than what is missing, all later ones are <b>too large as well</b>, so skip them."], { path: [], start: 0, at: 0, lines: [0, 7, 11] });
    let last = 0, told = false;
    for (const node of T.nodes) if (node.id) {
      const v = c[node.i], path = pathOf(node.id), parent = T.nodes[node.up], back = parent.id !== last, wasBack = back ? [`Lùi lại rồi thử <b>${v}</b>: `, `Step back and try <b>${v}</b>: `] : [`Thêm <b>${v}</b>: `, `Add <b>${v}</b>: `], view = { path, start: node.i, at: node.id };
      const again = !back && node.i === parent.i ? [" (được dùng lại)", " (it may be reused)"] : ["", ""];
      if (!node.left) {
        found.push(path);
        push(2, path.length > 1 ? [`${plus(path)} = ${target}`, `${plus(path)} = ${target}`] : [`Một mình ${v} là đủ`, `${v} alone is enough`], [`${wasBack[0]}thanh <b>vừa đầy</b>. Chép lại cách ghép này.`, `${wasBack[1]}the bar is <b>exactly full</b>. Save a copy of this combination.`], { ...view, lines: back ? [10, 5, 8, 9, 2, 3, 4] : [8, 9, 2, 3, 4] });
      } else if (!node.kids.length) push(2, [`Còn thiếu ${node.left}: ngõ cụt`, `${node.left} missing: dead end`], [`${wasBack[0]}còn thiếu ${node.left}, mà số nhỏ nhất được phép là <b>${v}</b>. Không lấp được, phải lùi lại.`, `${wasBack[1]}${node.left} still missing, but the smallest allowed number is <b>${v}</b>. It cannot be filled, so step back.`], { ...view, lines: back ? [10, 5, 8, 9, 7] : [8, 9, 5, 6, 7] });
      else push(2, [`Còn thiếu ${node.left}`, `${node.left} missing`], [`${wasBack[0]}tổng là ${target - node.left}. Từ đây được chọn ${c[node.i]}${again[0]}${node.i < n - 1 ? " hoặc các số sau nó" : ""}.`, `${wasBack[1]}the sum is ${target - node.left}. From here we may pick ${c[node.i]}${again[1]}${node.i < n - 1 ? " or a later number" : ""}.`], { ...view, lines: back ? [10, 5, 8, 9] : [5, 6, 8, 9] });
      last = node.id;
      // Once, show the early stop in a loop that has already tried something.
      const isLast = !node.kids.length && node.id === parent.kids.at(-1), stop = parent.i < 0 ? parent.kids.length : T.nodes[parent.kids.at(-1)].i + 1;
      if (!told && isLast && parent.id && stop < n) {
        told = true;
        push(2, [`${c[stop]} > ${parent.left}: dừng ở đây`, `${c[stop]} > ${parent.left}: stop here`], [`Lùi về chỗ còn thiếu ${parent.left}. Số tiếp theo là <b>${c[stop]}</b>, quá lớn${stop < n - 1 ? ", nên các số sau nó cũng vậy" : ""}. Hết lựa chọn, lùi thêm.`, `Back where ${parent.left} is missing. The next number is <b>${c[stop]}</b>, too large${stop < n - 1 ? ", and so are all after it" : ""}. No options left, so step back again.`], { path: pathOf(parent.id), start: parent.i, at: parent.id, over: stop, lines: [5, 6, 7, 10] });
        last = parent.id;
      }
    }
    const brute = [];
    (function fill(k, left, p) { if (k === n) { if (!left) brute.push(p); return; } for (let q = 0; q * c[k] <= left; q++) fill(k + 1, left - q * c[k], [...p, ...Array(q).fill(c[k])]); })(0, target, []);
    if (String(brute.map(String).sort()) !== String(found.map(String).sort())) throw new Error("differs from trying all counts");
    const end = { path: found[0] || [], start: 0, at: 0, end: true };
    push(3, found.length ? [`Có ${found.length} cách ghép`, `${found.length} combination${found.length === 1 ? "" : "s"}`] : ["Không có cách nào", "No combination"], [`Đã thử ${ours} nhánh. ${found.length ? "Mỗi cách ghép chỉ xuất hiện <b>đúng một lần</b>." : "Nhánh nào cũng là ngõ cụt, trả về <b>danh sách rỗng</b>."}`, `We tried ${ours} branch${ours === 1 ? "" : "es"}. ${found.length ? "Each combination shows up <b>exactly once</b>." : "Every one was a dead end, so return an <b>empty list</b>."}`], { ...end, lines: [11] });
    push(3, ["Chi phí", "Cost"], [`Xấu nhất vẫn là <b>hàm mũ</b>. Cây sâu nhiều nhất target / số nhỏ nhất: ở đây ${target} / ${c[0]}, tức ${Math.floor(target / c[0])} tầng, cũng là bộ nhớ cần thêm.`, `The worst case is <b>exponential</b>. The tree is at most target / smallest number deep: here ${target} / ${c[0]}, so ${Math.floor(target / c[0])} level${Math.floor(target / c[0]) === 1 ? "" : "s"}, which is also the extra memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quay lui: <b>thêm, đi sâu, rồi bỏ ra</b>. Truyền vị trí bắt đầu cho lượt sau để không gặp lại cùng một nhóm số theo thứ tự khác.", "Backtracking: <b>add, go deeper, take it out</b>. Pass on the start position so the same group never comes back in another order."], end);
    return { given, c, target, answer: found, steps, tree: T };
  },

  draw(st, g, { c, target, tree }) {
    const { W } = g, side = W >= 640, lw = side ? Math.min(430, W * .42) : W, n = c.length, COL = ["g0", "g1", "g3", "g4"], hue = (v) => COL[c.indexOf(v) % 4], unit = (lw - 6) / target;
    const running = st.path !== undefined, x0 = side && !running ? (W - lw) / 2 : 0, p = Math.min(56, (lw - 84) / n), cx = (k) => x0 + 80 + (k + .5) * p;
    // The numbers to choose from. Those before `start` are closed.
    g.text("cl", x0 + 2, 24, ["Chọn từ", "Pick from"], { a: "start", size: 14, c: "ink", bold: true });
    st.row.forEach((v, k) => {
      const shut = running && !st.end && k < st.start, over = st.over !== undefined && k >= st.over;
      g.box("c" + v, cx(k), 24, p - 8, 36, { t: v, size: 19, bold: true, c: over ? "red" : hue(v), fill: "tint", edge: 2, dim: shut && .28 });
      if (over) g.line("x" + v, cx(k) - p / 2 + 8, 38, cx(k) + p / 2 - 8, 10, { c: "red", w: 3, layer: 2 });
    });
    const bar = (key, y, path, h) => {
      let s = 0;
      g.box(key + "o", x0 + lw / 2, y, target * unit, h, { c: "ink", fill: "none", dash: true, r: 5, layer: 0, edge: 2 });
      path.forEach((v, k) => { g.box(`${key}b${k}`, x0 + 3 + (s + v / 2) * unit, y, v * unit - 3, h - 6, { t: v, size: 18, bold: true, c: hue(v), fill: "tint", r: 4, edge: 2 }); s += v; });
      if (s < target) g.text(key + "m", x0 + 3 + (s + (target - s) / 2) * unit, y, !s && !running ? [`cần đúng ${target}`, `exactly ${target}`] : (target - s) * unit > 78 ? [`thiếu ${target - s}`, `${target - s} missing`] : target - s, { c: "red", bold: true, size: 15 });
    };
    if (!running) {
      st.bars.forEach((b, q) => bar("r" + q, 84 + q * 52, b, 42));
      if (st.same) g.text("sm", x0 + lw / 2, 84 + st.bars.length * 52 - 4, ["cùng những khối đó, chỉ khác thứ tự", "the same blocks in another order"], { c: "red", bold: true, size: 15 });
    } else bar("r0", 78, st.path, 42);
    // The tree, as far as it has been explored.
    const tx = side ? lw + 36 : 0, tw = W - tx, ty = side ? 24 : 134, gap = Math.min(56, (side ? 290 : 226) / Math.max(1, tree.depth)), lp = Math.min(82, tw / tree.leaves), nx = (q) => tx + (tw - lp * tree.leaves) / 2 + (q.x + .5) * lp, ny = (q) => ty + q.d * gap, nw = Math.min(40, lp - 8), low = Math.max(ty + tree.depth * gap + 30, side ? 0 : ty + 4 * 56 - 20);
    if (running) {
      const line = new Set();
      for (let k = st.at; k >= 0; k = tree.nodes[k].up) line.add(k);
      const until = st.end ? tree.nodes.length - 1 : Math.max(st.at, ...(st.over !== undefined ? tree.nodes[st.at].kids : [0]));
      for (const q of tree.nodes) if (q.id <= until) {
        const here = q.id === st.at && !st.end, on = line.has(q.id) && !st.end, full = q.id && !q.left, dead = q.id && q.left && !q.kids.length, dim = !on && !full && !st.end && .5;
        if (q.id) g.line("e" + q.id, nx(tree.nodes[q.up]), ny(tree.nodes[q.up]) + 13, nx(q), ny(q) - 14, { c: on ? "red" : "line", w: on ? 3 : 2 });
        g.box("q" + q.id, nx(q), ny(q), q.id ? nw : 74, 27, { t: q.id ? c[q.i] : [`cần ${target}`, `need ${target}`], size: q.id ? 16 : 14, bold: true, c: full ? "g2" : here ? "red" : q.id ? hue(c[q.i]) : "ink", fill: full ? "solid" : q.id ? "tint" : "pane", on: here || full, dim, r: 6 });
        if (q.id && (dead || full)) g.text("z" + q.id, nx(q), ny(q) + 23, full ? "✓" : lp > 50 ? [`thiếu ${q.left}`, `${q.left} left`] : "✗", { size: full || lp <= 50 ? 16 : 13, c: full ? "g2" : "soft", bold: !!full });
      }
    }
    // Finished combinations.
    const fy = side ? 146 : low + 18;
    if (running) {
      g.text("fl", side ? 2 : 2, side ? fy - 6 : fy, ["Đã tìm được", "Found so far"], { a: "start", c: "ink", bold: true, size: 14 });
      let fx = side ? 4 : 98, y = side ? fy + 24 : fy;
      st.found.forEach((f, k) => {
        const words = f.join(" + "), w = words.length * 8.2 + 18;
        if (fx + w > (side ? lw : W)) { fx = side ? 4 : 98; y += 38; }
        g.box("f" + k, fx + w / 2, y, w, 30, { t: words, size: 16, bold: true, c: "g2", fill: "tint", r: 15, from: [fx + w / 2, 78] });
        fx += w + 8;
      });
      if (!st.found.length) g.text("fnone", side ? 4 : 98, y, st.end ? ["không có", "none"] : ["chưa có", "nothing yet"], { a: "start", size: 15 });
    }
    g.text("end", 0, side ? Math.max(low, fy + 100) - 6 : fy + 50, "");
  },
};
