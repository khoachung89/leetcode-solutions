const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 95, Unique Binary Search Trees II. Every value takes its turn as the root, which splits the rest into a left range and a right range; each left subtree is then paired with each right subtree, and every finished tree is drawn. Viewers play, pause, step or scrub, switch language, change speed and try other sizes.",
  samples: {
    main: { name: ["Ví dụ chính, n = 3", "Main example, n = 3"], input: [3] },
    four: { name: ["n = 4", "n = 4"], input: [4] },
    two: { name: ["n = 2", "n = 2"], input: [2] },
  },
  random() { return [2 + Math.floor(Math.random() * 3)]; },
  code: [
    ["@lru_cache(None)  # nhớ kết quả từng đoạn", "@lru_cache(None)  # remember each range"],
    "def build(lo, hi):",
    ["    if lo > hi: return [None]  # một cây rỗng", "    if lo > hi: return [None]  # one empty tree"],
    "    trees = []",
    "    for root in range(lo, hi + 1):",
    "        for left in build(lo, root - 1):",
    "            for right in build(root + 1, hi):",
    "                trees.append(TreeNode(root, left, right))",
    "    return trees",
    "return build(1, n)",
  ],

  record([n]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const memo = {}, build = (lo, hi) => {
      if (lo > hi) return [null];
      if (memo[[lo, hi]]) return memo[[lo, hi]];
      const out = [];
      for (let v = lo; v <= hi; v++) for (const l of build(lo, v - 1)) for (const r of build(v + 1, hi)) out.push({ v, l, r });
      return memo[[lo, hi]] = out;
    };
    const all = build(1, n), total = all.length, text = (t) => t ? `${t.v}(${text(t.l)},${text(t.r)})` : "";
    // Independent check: insert the values in every order and keep the different trees.
    const insert = (t, v) => !t ? { v, l: null, r: null } : v < t.v ? { ...t, l: insert(t.l, v) } : { ...t, r: insert(t.r, v) };
    const seen = new Set();
    let orders = 0;
    const perm = (left, t) => { if (!left.length) { orders++; seen.add(text(t)); } left.forEach((v) => perm(left.filter((x) => x !== v), insert(t, v))); };
    perm(Array.from({ length: n }, (_, i) => i + 1), null);
    if (seen.size !== total || !all.every((t) => seen.has(text(t)))) throw new Error("recorded run differs from inserting in every order");
    const trees = (k) => `${k} tree${k === 1 ? "" : "s"}`, span = (lo, hi) => lo > hi ? "∅" : lo === hi ? `${lo}` : `${lo}..${hi}`;

    push(0, ["Cây tìm kiếm nhị phân", "Binary search trees"], ["Ở mọi nút, bên trái chỉ có số <b>nhỏ hơn</b>, bên phải chỉ có số <b>lớn hơn</b>. Hình là một cây như thế.", "At every node, the left side holds only <b>smaller</b> numbers and the right side only <b>larger</b> ones. One such tree is shown."], { view: "gallery", have: 1 });
    push(0, [`Vẽ mọi cây chứa 1 đến ${n}`, `Draw every tree holding 1 to ${n}`], [`Với n = ${n} có <b>${total}</b> hình dạng khác nhau, và phải trả về <b>tất cả</b>. Số nhỏ luôn nằm bên trái số lớn.`, `For n = ${n} there are <b>${total}</b> different shapes, and <b>all</b> must be returned. A smaller number is always left of a larger one.`], { view: "gallery", have: total });

    const rest = Array.from({ length: n }, (_, i) => i + 1).filter((x) => x > 3), pair = n > 2 ? [[2, 1, 3, ...rest], [2, 3, 1, ...rest]] : n === 2 ? [[1, 2], [2, 1]] : [[1]], grown = pair.map((o) => ({ order: o, tree: o.reduce(insert, null) }));
    push(1, ["Thêm số theo mọi thứ tự?", "Insert in every order?"], n > 2 ? ["Thêm lần lượt từng số vào cây rỗng. Hai thứ tự khác nhau này lại ra <b>cùng một cây</b>.", "Insert the numbers one by one into an empty tree. These two different orders give <b>the same tree</b>."] : [`Với n = ${n}, mỗi thứ tự ra một cây riêng. Nhưng từ n = 3 thì nhiều thứ tự ra <b>cùng một cây</b>.`, `For n = ${n} each order gives its own tree. But from n = 3 on, several orders give <b>the same tree</b>.`], { view: "orders", grown });
    push(1, ["Làm thừa rất nhiều", "A lot of wasted work"], [`Với n = ${n}: <b>${orders}</b> thứ tự cho ${total} cây. Với n = 8 là <b>40.320</b> thứ tự cho chỉ 1.430 cây, lại còn phải lọc trùng.`, `For n = ${n}: <b>${orders}</b> order${orders > 1 ? "s" : ""} for ${trees(total)}. For n = 8 it is <b>40,320</b> orders for just 1,430 trees, and repeats must be filtered out.`], { view: "orders", grown });

    const mid = Math.ceil((n + 1) / 2);
    push(2, ["Ý tưởng: chọn gốc trước", "Idea: choose the root first"], [`Chọn gốc là <b>${mid}</b> thì phần còn lại đã định: số nhỏ hơn sang trái, số lớn hơn sang phải. Mỗi bên là <b>cùng bài toán, nhỏ hơn</b>.`, `Once the root is <b>${mid}</b>, the rest is settled: smaller ones go left, larger ones go right. Each side is <b>the same problem, only smaller</b>.`], { view: "split", root: mid, lists: null, lines: [1, 4, 5, 6] });
    for (let len = 1; len < n; len++) {
      const ranges = [];
      for (let lo = 1; lo + len - 1 <= n; lo++) ranges.push({ lo, hi: lo + len - 1, list: build(lo, lo + len - 1) });
      const each = ranges[0].list.length;
      push(2, len === 1 ? ["Đoạn 1 số: chỉ một cây", "Ranges of 1 number: one tree"] : [`Đoạn ${len} số: mỗi đoạn ${each} cây`, `Ranges of ${len} numbers: ${trees(each)} each`], len === 1
        ? ["Đệ quy đi xuống tới đoạn ngắn nhất. Đoạn rỗng cũng tính là <b>một cách</b>: cây rỗng.", "The recursion goes down to the shortest ranges. An empty range also counts as <b>one way</b>: the empty tree."]
        : ["Cũng làm y như vậy: từng số lên làm gốc. Kết quả được <b>nhớ lại</b>, để lần sau cần đoạn này thì lấy ra dùng.", "Done in the same way: each number becomes the root. The result is <b>remembered</b>, ready for the next time this range is needed."], { view: "shelf", ranges, lines: len === 1 ? [0, 1, 2] : [0, 4, 5, 6, 7, 8] });
    }
    let have = 0;
    for (let v = 1; v <= n; v++) {
      const L = build(1, v - 1), R = build(v + 1, n), more = L.length * R.length, side = (lo, hi, list, a, b) => lo > hi ? [`${a} rỗng (1 cách)`, `${b} is empty (1 way)`] : [`${a} ${span(lo, hi)} có ${list.length} cây`, `${b} ${span(lo, hi)} has ${trees(list.length)}`], a = side(1, v - 1, L, "trái", "left"), b = side(v + 1, n, R, "phải", "right");
      push(2, [`Gốc ${v}: ${L.length} × ${R.length} = ${more} cây`, `Root ${v}: ${L.length} × ${R.length} = ${trees(more)}`], [`Bên ${a[0]}, bên ${b[0]}. Mỗi cây trái ghép được với <b>mỗi</b> cây phải.`, `The ${a[1]}, the ${b[1]}. Each left tree goes with <b>each</b> right tree.`], { view: "split", root: v, lists: [L, R], lines: [4, 5, 6] });
      have += more;
      push(2, [`Ghép xong gốc ${v}`, `Root ${v} is done`], [`Thêm ${more} cây có gốc ${v}. Đã có <b>${have}</b> cây, không cây nào trùng vì gốc hoặc nhánh luôn khác nhau.`, `${more} more tree${more > 1 ? "s" : ""} with root ${v}. We have <b>${have}</b> so far, with no repeats, as the root or a branch always differs.`], { view: "gallery", have, fresh: have - more, lines: [7] });
    }
    const answer = all.map((t) => { const out = [], q = [t]; while (q.length) { const x = q.shift(); out.push(x ? x.v : null); if (x) q.push(x.l, x.r); } while (out.at(-1) === null) out.pop(); return out; });
    push(3, [`Tất cả ${total} cây`, `All ${trees(total)}`], ["Trả về danh sách các gốc. Thứ tự trong danh sách thế nào cũng được.", "Return the list of roots. Any order in the list is fine."], { view: "gallery", have: total, lines: [8, 9] });
    push(3, ["Chi phí", "Cost"], ["Số cây là số Catalan, cỡ <b>4ⁿ / n^1,5</b>. Mỗi cây chỉ tạo <b>một nút gốc mới</b>, hai nhánh dùng chung từ kết quả đã nhớ.", "The number of trees is a Catalan number, about <b>4ⁿ / n^1.5</b>. Each tree makes just <b>one new root node</b> and shares its branches with the remembered results."], { view: "gallery", have: total });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn liệt kê mọi cây: <b>chọn gốc</b>, giải hai bên riêng, rồi <b>ghép từng cặp</b>. Bên rỗng là một cách, không phải không cách.", "To list every tree: <b>choose the root</b>, solve both sides on their own, then <b>pair them up</b>. An empty side is one way, not zero ways."], { view: "gallery", have: total });
    return { n, all, answer, steps };
  },

  draw(st, g, { n, all }) {
    const { W } = g, phone = W < 500, cols = Math.min(all.length, phone ? n > 3 ? 4 : 5 : n > 3 ? 7 : 5), cell = Math.min(W / cols, 190), p = Math.min(phone ? 23 : 38, (cell - 10) / n), d = Math.min(phone ? 24 : 32, p - 1), lh = d + (phone ? 4 : 10), size = Math.max(13, d * .55);
    // A small tree: value v always sits in column v, so smaller values are left of larger ones.
    const mini = (key, t, lo, x, y, o = {}) => {
      const go = (t, depth, up, side) => {
        if (!t) return;
        const X = x + (t.v - lo) * p, Y = y + depth * lh, col = o.c || (depth ? side : "g2");
        if (up) g.line(`${key}e${t.v}`, up[0], up[1], X, Y, { c: "soft", w: 1.8, layer: 1 });
        go(t.l, depth + 1, [X, Y], side || "g0");
        go(t.r, depth + 1, [X, Y], side || "g1");
        g.box(`${key}n${t.v}`, X, Y, d, d, { t: String(t.v), size, r: d / 2, c: col, fill: "tint", on: o.on || !depth && !o.c, layer: 2 });
      };
      go(t, 0, null, null);
    };
    const span = (lo, hi) => lo === hi ? String(lo) : `${lo}..${hi}`, full = Math.ceil(all.length / cols) * (n * lh + 20) + 20;
    g.text("floor", 0, Math.max(full, 230), "");
    if (st.view === "gallery") {
      const only = st.have === 1 && st.part === 0;
      if (!only) g.text("gh", W / 2, 14, [`${st.have} cây`, `${st.have} tree${st.have > 1 ? "s" : ""}`], { size: 16, bold: true, c: "ink" });
      (only ? [all.find((t) => t.v === Math.ceil((n + 1) / 2))] : all.slice(0, st.have)).forEach((t, k) => {
        const row = Math.floor(k / cols), inRow = Math.min(cols, all.length - row * cols), x = only ? W / 2 - (n - 1) / 2 * p : W / 2 + (k % cols - (inRow - 1) / 2) * cell - (n - 1) / 2 * p, y = 40 + d / 2 + row * (n * lh + 20);
        if (st.fresh !== undefined && k >= st.fresh) g.box("fr" + k, x + (n - 1) / 2 * p, y - d / 2 + n * lh / 2 - 2, Math.min(cell - 3, n * p + 10), n * lh + 8, { layer: 0, c: "red", fill: "none", edge: 1.5, r: 8, dash: true });
        mini("t" + (only ? all.indexOf(t) : k), t, 1, x, y);
      });
      return;
    }
    if (st.view === "orders") {
      const w = Math.min(W / 2, 260), c = Math.min(30, (w - 20) / n), m = st.grown.length;
      st.grown.forEach(({ order, tree }, k) => {
        const x = W / 2 + (k - (m - 1) / 2) * w;
        g.text("oh" + k, x, 12, ["thứ tự thêm", "insert order"], { size: 14 });
        order.forEach((v, i) => g.box(`o${k},${i}`, x + (i - (n - 1) / 2) * c, 44, c - 4, c - 4, { t: String(v), size: 16 }));
        g.line("oa" + k, x, 66, x, 88, { arrow: true });
        mini("w" + k, tree, 1, x - (n - 1) / 2 * p, 108 + d / 2, { c: "g3" });
      });
      if (n > 2) { g.text("eq", W / 2, 108 + d / 2 + lh / 2, "=", { size: 30, bold: true, c: "red" }); g.text("eqt", W / 2, 108 + (n - 1) * lh + 20, ["cùng một cây", "the same tree"], { size: 15, bold: true, c: "red" }); }
      return;
    }
    if (st.view === "shelf") {
      const len = st.ranges[0].hi - st.ranges[0].lo + 1, mw = len * p + (phone ? 9 : 22), many = st.ranges[0].list.length, bw = Math.max(mw * many, 50), gap = phone ? 14 : 40, per = Math.max(1, Math.floor((W + gap) / (bw + gap)));
      st.ranges.forEach((r, k) => {
        const row = Math.floor(k / per), inRow = Math.min(per, st.ranges.length - row * per), x = W / 2 + (k % per - (inRow - 1) / 2) * (bw + gap), y = 34 + row * (len * lh + 52);
        g.box("sb" + k, x, y + 12 + len * lh / 2, bw + 4, len * lh + 12, { layer: 0, r: 8, c: "g3", fill: "none", edge: 1.5 });
        g.text("sh" + k, x, y - 8, [`đoạn ${span(r.lo, r.hi)}`, `range ${span(r.lo, r.hi)}`], { size: 15, bold: true, c: "g3" });
        r.list.forEach((t, i) => mini(`s${k},${i}`, t, r.lo, x + (i - (many - 1) / 2) * mw - (len - 1) / 2 * p, y + 12 + d / 2, { c: "g3" }));
      });
      return;
    }
    // Choosing a root: it rises out of the row 1..n, the rest falls into a left and a right range.
    const v = st.root, c = phone ? 40 : 48, X = (i) => W / 2 + (i - (n + 1) / 2) * (c + 8), y = 92;
    const zones = [[1, v - 1, "g0", ["nhánh trái", "left branch"]], [v + 1, n, "g1", ["nhánh phải", "right branch"]]];
    zones.forEach(([lo, hi, col], k) => {
      if (lo > hi) return;
      g.line("zl" + k, X(v) + (k ? c / 3 : -c / 3), 26 + c / 3, (X(lo) + X(hi)) / 2, y - c / 2 - 7, { c: col, w: 2.5, arrow: true });
      g.box("zb" + k, (X(lo) + X(hi)) / 2, y, X(hi) - X(lo) + c + 6, c + 10, { layer: 0, r: 10, c: col, fill: "none", dash: true, edge: 2 });
    });
    for (let i = 1; i <= n; i++) g.box("v" + i, X(i), i === v ? 26 : y, c - 4, c - 4, { t: String(i), size: 20, r: (c - 4) / 2, c: i === v ? "g2" : i < v ? "g0" : "g1", fill: "tint", on: i === v });
    g.text("rt", X(v) + c / 2 + 8, 14, ["gốc", "root"], { a: "start", size: 15, bold: true, c: "g2" });
    let top = y + c / 2 + 26;
    const wide = zones.map(([lo, hi], k) => Math.max(phone ? 0 : 200, st.lists && hi >= lo ? st.lists[k].length * ((hi - lo + 1) * p + 24) : 0)), sum = wide[0] + wide[1] + 60;
    zones.forEach(([lo, hi, col, name], k) => {
      const len = hi - lo + 1, list = st.lists?.[k], mw = Math.max(1, len) * p + (phone ? 9 : 24), side = !phone, x0 = side ? k ? W / 2 + sum / 2 - wide[1] / 2 : W / 2 - sum / 2 + wide[0] / 2 : W / 2;
      const words = len ? [`${name[0]}: ${span(lo, hi)}`, `${name[1]}: ${span(lo, hi)}`] : [`${name[0]}: rỗng`, `${name[1]}: empty`];
      g.text("zt" + k, x0, top, words, { size: 15, bold: true, c: col });
      if (!list) { if (len) g.text("zq" + k, x0, top + 26, [`mọi cây chứa ${span(lo, hi)}?`, `all trees holding ${span(lo, hi)}?`], { size: 15 }); if (!side) top += 60; return; }
      if (!len) g.box("ze" + k, x0, top + 34, 90, 30, { t: ["cây rỗng", "empty tree"], size: 14, dash: true, c: col });
      else list.forEach((t, i) => mini(`${k ? "R" : "L"}${i}`, t, lo, x0 + (i - (list.length - 1) / 2) * mw - (len - 1) / 2 * p, top + 18 + d / 2, { c: col }));
      if (side) { if (!k) g.text("mul", W / 2 - sum / 2 + wide[0] + 30, top + 34, "×", { size: 30, bold: true, c: "ink" }); } else top += 24 + Math.max(1, len) * lh + 26;
    });
  },
};
