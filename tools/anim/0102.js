const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 102, Binary Tree Level Order Traversal. The nodes of one level are read from left to right while their children gather in a second list, which then becomes the next level. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 20, null, null, 15, 7]] },
    full: { name: ["Cây đầy", "Full tree"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    uneven: { name: ["Cây lệch", "Uneven tree"], input: [[8, 5, 2, 6, null, null, 4, null, 1]] },
  },
  random() {
    const value = () => Math.floor(Math.random() * 30) - 5;
    // A small tree: at most 4 levels, 4 nodes on a level and 8 nodes in all.
    const list = [value()], wide = [1];
    let level = [0], count = 1;
    for (let d = 1; d < 4 && level.length; d++) {
      const next = [];
      wide[d] = 0;
      for (const node of level) for (let side = 0; side < 2; side++) {
        const grow = node !== null && wide[d] < 4 && count < 8 && Math.random() < [0, .95, .7, .45][d];
        if (node !== null) { list.push(grow ? value() : null); if (grow) { next.push(count++); wide[d]++; } }
      }
      level = next;
    }
    while (list[list.length - 1] === null) list.pop();
    return [list];
  },
  code: [
    "result = []",
    "level = [root] if root else []",
    "while level:",
    "    result.append([node.val for node in level])",
    "    nxt = []",
    "    for node in level:",
    "        if node.left:  nxt.append(node.left)",
    "        if node.right: nxt.append(node.right)",
    ["    level = nxt   # các con thành tầng kế tiếp", "    level = nxt   # the children form the next level"],
    "return result",
  ],

  record([list]) {
    // T[k]: value, parent, depth, children l and r, column x (inorder)
    const T = [];
    if (list.length) {
      T.push({ v: list[0], p: -1, d: 0 });
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) {
        if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
    }
    let column = 0;
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = column++; walk(T[k].r); };
    walk(T.length ? 0 : undefined);
    const show = (v) => String(v).replace("-", "−"), names = (ks) => ks.map((k) => show(T[k].v)).join(", "), n = T.length;
    // The answer found another way: depth first, dropping each value into the list of its depth.
    const plain = [], drop = (k, d) => { if (k === undefined) return; (plain[d] ||= []).push(k); drop(T[k].l, d + 1); drop(T[k].r, d + 1); };
    drop(n ? 0 : undefined, 0);
    const deep = plain.length, visits = plain.reduce((sum, ks, d) => sum + ks.length * (deep - d), 0), steps = [], res = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: res.map((r) => [...r]), ...extra });
    const lists = (rows) => `[${rows.map((r) => `[${names(r)}]`).join(", ")}]`;

    push(0, ["Đọc cây theo từng tầng", "Read the tree level by level"], ["Từ gốc đi xuống. Mỗi tầng cho ra <b>một danh sách riêng</b>, đọc từ trái sang phải.", "From the root downwards. Each level gives <b>a list of its own</b>, read from left to right."]);
    push(0, n ? [`Ở đây có ${deep} tầng`, `Here there ${deep === 1 ? "is 1 level" : `are ${deep} levels`}`] : ["Cây rỗng", "An empty tree"], n ? [`Đáp án: <b>${lists(plain)}</b>.`, `The answer: <b>${lists(plain)}</b>.`] : ["Không có tầng nào, đáp án là <b>[]</b>.", "There are no levels, the answer is <b>[]</b>."], { all: true, res: plain });
    push(1, ["Một hàng đợi là đủ?", "Is one queue enough?"], n > 1 ? [`Hàng đợi cho đúng thứ tự: ${names(plain.flat())}. Nhưng tất cả <b>dính liền</b>: không biết tầng nào hết ở đâu.`, `A queue gives the right order: ${names(plain.flat())}. But it is all <b>one run</b>: nothing says where a level ends.`] : ["Hàng đợi cho đúng thứ tự, nhưng tất cả <b>dính liền</b>: không biết tầng nào hết ở đâu.", "A queue gives the right order, but all in <b>one run</b>: nothing says where a level ends."], { flat: plain.flat() });
    push(1, ["Mỗi tầng đi lại từ gốc?", "Start from the root for each level?"], deep > 1 ? [`Tầng 0 bị đi qua ${deep} lần, tầng 1 thì ${deep - 1} lần... Tổng <b>${visits} lượt</b> thăm cho ${n} nút. Cây càng sâu càng phí.`, `Level 0 is walked through ${deep} times, level 1 ${deep === 2 ? "once" : deep === 3 ? "twice" : `${deep - 1} times`}... In all <b>${visits} visits</b> for ${n} nodes. The deeper the tree, the bigger the waste.`] : ["Tầng trên cùng sẽ bị đi qua lại một lần cho mỗi tầng bên dưới. Cây càng sâu càng phí.", "The top levels would be walked again for every level below. The deeper the tree, the bigger the waste."], { times: true });
    push(2, ["Ý chính: hai danh sách", "The key: two lists"], ["<b>level</b> là tầng đang đọc. <b>nxt</b> gom các con của nó. Đọc hết level là <b>hết đúng một tầng</b>, và nxt đã chứa đủ tầng sau.", "<b>level</b> is the level being read. <b>nxt</b> gathers its children. When level runs out, <b>exactly one level</b> is over, and nxt holds the whole next one."], { level: n ? [0] : [], nxt: [], lines: [0, 1] });

    let level = n ? [0] : [], d = 0;
    while (level.length) {
      const nxt = [], state = () => ({ level: [...level], nxt: [...nxt], band: d });
      res.push([...level]);
      push(2, [`Tầng ${d}: ghi lại các giá trị`, `Level ${d}: write the values down`], d ? [`nxt vừa rồi trở thành level. Chép <b>[${names(level)}]</b> vào kết quả.`, `The old nxt has become level. Copy <b>[${names(level)}]</b> into the result.`] : [`level chỉ có gốc. Chép <b>[${names(level)}]</b> vào kết quả.`, `level holds only the root. Copy <b>[${names(level)}]</b> into the result.`], { ...state(), wrote: d, lines: d ? [8, 2, 3, 4] : [2, 3, 4] });
      if (level.every((k) => T[k].l === undefined && T[k].r === undefined)) {
        push(2, ["Tầng này không có con", "This level has no children"], ["nxt vẫn rỗng, nên level kế tiếp cũng rỗng: <b>vòng lặp dừng</b>.", "nxt stays empty, so the next level is empty too: <b>the loop stops</b>."], { ...state(), level: [], band: undefined, lines: [5, 6, 7, 8, 2] });
        break;
      }
      level.forEach((k, i) => {
        const kids = [T[k].l, T[k].r].filter((c) => c !== undefined), both = kids.length === 2;
        nxt.push(...kids);
        const v = show(T[k].v);
        push(2, kids.length ? [`Gom con của ${v}`, `Gather the children of ${v}`] : [`${v} không có con`, `${v} has no children`],
          kids.length ? [both ? `Trái trước, phải sau: <b>${names(kids)}</b> vào nxt. Nhờ vậy tầng sau cũng đúng thứ tự trái sang phải.` : `Chỉ có con ${T[k].l === undefined ? "phải" : "trái"}: <b>${names(kids)}</b> vào nxt.`, both ? `Left first, then right: <b>${names(kids)}</b> join nxt. That keeps the next level in left to right order too.` : `Only a ${T[k].l === undefined ? "right" : "left"} child: <b>${names(kids)}</b> joins nxt.`] : ["Không có gì để thêm vào nxt.", "Nothing to add to nxt."],
          { ...state(), now: k, kids, read: i, lines: kids.length ? [5, ...(T[k].l !== undefined ? [6] : []), ...(T[k].r !== undefined ? [7] : [])] : [5, 6, 7] });
      });
      level = nxt;
      d++;
    }
    if (JSON.stringify(res) !== JSON.stringify(plain)) throw new Error("recorded run differs from grouping by depth");
    const answer = res.map((r) => r.map((k) => T[k].v)), most = Math.max(0, ...res.map((r) => r.length)), end = { all: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${lists(res)}</b>.`, `Return <b>${lists(res)}</b>.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], [`Mỗi nút vào danh sách và được đọc đúng một lần: thời gian <b>O(n)</b>. Bộ nhớ theo tầng rộng nhất${n ? ` (ở đây ${most} nút)` : ""}: <b>O(w)</b>, chưa kể kết quả.`, `Each node enters a list and is read exactly once: <b>O(n)</b> time. Memory follows the widest level${n ? ` (here ${most} node${most === 1 ? "" : "s"})` : ""}: <b>O(w)</b>, not counting the output.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần xử lý <b>theo tầng</b>? Giữ riêng tầng này và tầng sau. Nhiều bài BFS chỉ đổi việc làm với mỗi tầng.", "Need to work <b>level by level</b>? Keep this level and the next one apart. Many BFS problems only change what is done with each level."], end);
    return { T, deep, answer, steps };
  },

  draw(st, g, { T, deep }) {
    const { W } = g, n = T.length, side = W > 900, lab = 58, TW = side ? 610 : W, lh = side ? 84 : W > 600 ? 70 : 54, pitch = Math.min(76, (TW - lab - 8) / Math.max(4, n)), d = Math.min(side ? 50 : 40, pitch + 6), top = d / 2 + 8;
    const mid = lab + (TW - lab) / 2, X = (k) => mid + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + (k < 0 ? 0 : T[k].d) * lh, show = (k) => String(T[k].v).replace("-", "−"), size = (k, w) => Math.min(20, w * .46, (w - 6) / show(k).length * 1.7), base = top + Math.max(0, deep - 1) * lh + d / 2;
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    // The tree, one band per level
    for (let r = 0; r < deep; r++) {
      const y = top + r * lh, on = st.band === r;
      g.text("lab" + r, 2, y, st.times ? [`${deep - r} lần`, `${deep - r} time${deep - r === 1 ? "" : "s"}`] : [`tầng ${r}`, `level ${r}`], { a: "start", size: 14, c: st.times ? "red" : on ? "g0" : "soft", bold: on || st.times });
      if (st.all || st.times) g.box("row" + r, lab + (TW - lab) / 2, y, TW - lab - 2, d + 8, { c: st.times ? "red" : "g2", fill: "none", dash: true, layer: 0 });
    }
    if (st.band !== undefined) g.box("band", lab + (TW - lab) / 2, top + st.band * lh, TW - lab - 2, d + 8, { c: "g0", fill: "tint", edge: 0, layer: 0 });
    const done = new Set(st.res.flat());
    T.forEach((node, k) => {
      const now = st.now === k, inNext = st.nxt?.includes(k), here = st.level?.includes(k), col = now ? "red" : inNext ? "g1" : here ? "g0" : done.has(k) ? "g2" : "soft";
      if (node.p >= 0) g.line("e" + k, X(node.p), Y(node.p), X(k), Y(k), { layer: 1, w: st.kids?.includes(k) ? 4 : 2, c: st.kids?.includes(k) ? "g1" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(k), size: size(k, d), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: now || inNext || here, pop: now });
    });
    // The lists: beside the tree when there is room, else under it
    const left = side ? 670 : 0, room = W - left, y0 = side ? 14 : base + 24, gap = side ? 96 : W > 600 ? 86 : 68, down = side ? 40 : W > 600 ? 36 : 30, half = room / 2, small = Math.min(side || W > 600 ? 42 : 34, (half - 12) / 4);
    const row = (name, x0, y, ks, col, note) => {
      g.text(name, x0, y, note, { a: "start", size: 14, c: col, bold: true });
      ks.forEach((k, i) => g.box("q" + k, x0 + small / 2 + 1 + i * (small + 2), y + down, small, small, { t: show(k), size: size(k, small), c: st.now === k ? "red" : col, fill: "tint", on: st.now === k, dim: name === "level" && st.read > i ? .4 : undefined, from: [X(k), Y(k)] }));
      if (!ks.length) g.box(name + "0", x0 + small / 2 + 1, y + down, small, small, { c: "line", dash: true, fill: "none" });
    };
    if (st.level) {
      row("level", left, y0, st.level, "g0", ["level: đang đọc", "level: being read"]);
      row("nxt", side ? left : half + 4, side ? y0 + gap : y0, st.nxt, "g1", ["nxt: tầng sau", "nxt: next level"]);
    }
    const groups = Math.max(1, deep), space = 14, cell = Math.min(side || W > 600 ? 42 : 34, (room - 6 - (groups - 1) * space) / Math.max(1, n));
    if (st.flat) {
      g.text("flat", left, y0, ["một hàng đợi: tầng nào hết ở đâu?", "one queue: where does a level end?"], { a: "start", size: 14, c: "red", bold: true });
      st.flat.forEach((k, i) => g.box("q" + k, left + 3 + cell / 2 + i * cell, y0 + down, cell, cell, { t: show(k), size: size(k, cell), c: "red", fill: "tint", from: [X(k), Y(k)] }));
    }
    if (st.times && n) g.text("times", side ? left : W / 2, y0, ["số lần đi qua mỗi tầng", "times each level is walked through"], { a: side ? "start" : "middle", size: 14, c: "red", bold: true });
    const y2 = side ? y0 + 2 * gap : y0 + gap;
    if (st.part !== 1 && (st.part !== 0 || st.all)) {
      g.text("result", left, y2, "result", { a: "start", size: 14, c: "g2", bold: true });
      let x = left + 3;
      st.res.forEach((ks, r) => {
        const w = ks.length * cell;
        g.box("grp" + r, x + w / 2, y2 + down, w + 4, cell + 4, { c: "g2", fill: "none", on: true, layer: 2, r: 8 });
        ks.forEach((k, i) => g.box("r" + k, x + cell / 2 + i * cell, y2 + down, cell, cell, { t: show(k), size: size(k, cell), c: "g2", fill: "tint", from: st.wrote === r ? [left + small / 2 + i * (small + 2), y0 + down] : undefined }));
        x += w + space;
      });
      if (!st.res.length) g.box("result0", left + small / 2 + 1, y2 + down, small, small, { c: "line", dash: true, fill: "none" });
    }
    g.text("floor", 0, y2 + down + small / 2, "");
  },
};
