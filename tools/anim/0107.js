const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 107, Binary Tree Level Order Traversal II. Levels are collected from the root down, each as one row, and the whole stack of rows is flipped once at the end. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 20, null, null, 15, 7]] },
    deep: { name: ["Bốn tầng", "Four levels"], input: [[8, 5, 2, 6, null, 3, 4, null, 1]] },
    full: { name: ["Cây đầy", "Full tree"], input: [[1, 2, 3, 4, 5, 6, 7]] },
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
    "    level = nxt",
    ["result.reverse()   # lật một lần duy nhất", "result.reverse()   # flip just once"],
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
    const show = (v) => String(v).replace("-", "−"), names = (ks) => ks.map((k) => show(T[k].v)).join(", "), n = T.length, lists = (rows) => `[${rows.map((r) => `[${names(r)}]`).join(", ")}]`;
    // The answer found another way: depth first, then the deepest list first.
    const byDepth = [], drop = (k, d) => { if (k === undefined) return; (byDepth[d] ||= []).push(k); drop(T[k].l, d + 1); drop(T[k].r, d + 1); };
    drop(n ? 0 : undefined, 0);
    const deep = byDepth.length, plain = byDepth.map((_, d) => byDepth[deep - 1 - d]), steps = [], res = [], moves = deep * (deep - 1) / 2;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: res.map((r) => [...r]), ...extra });
    const leaves = T.map((_, k) => k).filter((k) => T[k].l === undefined && T[k].r === undefined), high = leaves.filter((k) => T[k].d < deep - 1);

    push(0, ["Đọc từng tầng, từ dưới lên", "Read the levels from the bottom up"], ["Mỗi tầng một danh sách, vẫn đọc từ trái sang phải. Nhưng <b>tầng sâu nhất đứng đầu</b>, gốc đứng cuối.", "One list per level, still read left to right. But the <b>deepest level comes first</b> and the root last."]);
    push(0, n ? [`Ở đây có ${deep} tầng`, `Here there ${deep === 1 ? "is 1 level" : `are ${deep} levels`}`] : ["Cây rỗng", "An empty tree"], n ? [`Đáp án: <b>${lists(plain)}</b>.`, `The answer: <b>${lists(plain)}</b>.`] : ["Không có tầng nào, đáp án là <b>[]</b>.", "There are no levels, the answer is <b>[]</b>."], { all: true, res: plain });
    push(1, ["Bắt đầu từ các lá rồi đi lên?", "Start at the leaves and climb?"], high.length ? [`Nút không có đường lên cha. Và lá không nằm cùng một tầng: <b>${show(T[high[0]].v)}</b> là lá ở tầng ${T[high[0]].d}, tầng cuối là ${deep - 1}. Phải <b>đi từ gốc</b> mới biết.`, `Nodes have no link up to their parent. And leaves are not all on one level: <b>${show(T[high[0]].v)}</b> is a leaf on level ${T[high[0]].d}, the last is level ${deep - 1}. Only a walk <b>from the root</b> tells.`] : ["Nút không có đường lên cha, và ta chưa biết tầng cuối ở đâu. Phải <b>đi từ gốc</b> xuống mới biết.", "Nodes have no link up to their parent, and we do not know where the last level is. Only a walk <b>from the root</b> tells."], { leaves });
    push(1, ["Chèn mỗi tầng vào đầu kết quả?", "Insert each level at the front?"], [`Đúng, nhưng mỗi lần chèn phải <b>dời mọi hàng đã có</b>. ${n ? `Ở đây ${moves} lần dời, ` : ""}cây 2000 tầng thì gần <b>2 triệu</b> lần.`, `Correct, but each insertion <b>shifts every row already there</b>. ${n ? `Here that is ${moves} shift${moves === 1 ? "" : "s"}, ` : ""}${n ? "but" : "With"} 2000 levels${n ? " need" : " it takes"} almost <b>2 million</b>.`], { res: plain, shifts: true });
    push(2, ["Ý chính: gom xuôi, lật cuối cùng", "The key: collect down, flip at the end"], ["Mỗi hàng đã đúng sẵn, chỉ <b>thứ tự các hàng</b> là ngược. Vậy cứ đi từ trên xuống, xong thì <b>lật cả chồng một lần</b>.", "Every row is already right, only the <b>order of the rows</b> is reversed. So walk down from the top, then <b>flip the whole stack once</b>."], { lines: [0, 1] });

    let level = n ? [0] : [], d = 0;
    while (level.length) {
      res.push([...level]);
      push(2, [`Tầng ${d}: thêm một hàng`, `Level ${d}: add a row`], d ? [`Thêm <b>[${names(level)}]</b> xuống dưới các hàng đã có. Không hàng nào phải dời.`, `Add <b>[${names(level)}]</b> below the rows already there. No row has to move.`] : [`Gốc một mình một tầng: thêm <b>[${names(level)}]</b>.`, `The root has a level to itself: add <b>[${names(level)}]</b>.`], { band: d, wrote: d, lines: d ? [8, 2, 3] : [2, 3] });
      const nxt = level.flatMap((k) => [T[k].l, T[k].r]).filter((c) => c !== undefined);
      push(2, nxt.length ? [`Con của tầng ${d}`, `The children of level ${d}`] : [`Tầng ${d} không có con`, `Level ${d} has no children`], nxt.length ? [`Gom từ trái sang phải: <b>${names(nxt)}</b>. Đây là tầng kế tiếp.`, `Gathered left to right: <b>${names(nxt)}</b>. This is the next level.`] : [`Giờ mới biết tầng ${d} là <b>tầng sâu nhất</b>. Vòng lặp dừng.`, `Only now do we know that level ${d} is the <b>deepest</b>. The loop stops.`], { band: d, nxt, lines: nxt.length ? [4, 5, 6, 7] : [4, 5, 6, 7, 8, 2] });
      level = nxt;
      d++;
    }
    res.reverse();
    push(2, ["Lật cả chồng", "Flip the whole stack"], deep > 1 ? ["Hàng cuối lên đầu, hàng đầu xuống cuối. Bên trong mỗi hàng <b>không đổi gì</b>.", "The last row goes to the top, the first to the bottom. Inside each row <b>nothing changes</b>."] : [deep ? "Chỉ có một hàng nên lật xong vẫn y nguyên." : "Không có hàng nào để lật.", deep ? "There is only one row, so the flip changes nothing." : "There are no rows to flip."], { flip: true, lines: [9] });
    if (JSON.stringify(res) !== JSON.stringify(plain)) throw new Error("recorded run differs from the depth first answer");
    const answer = res.map((r) => r.map((k) => T[k].v)), end = { all: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${lists(res)}</b>.`, `Return <b>${lists(res)}</b>.`], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút thăm một lần, cộng một lần lật: thời gian <b>O(n)</b>. Bộ nhớ theo tầng rộng nhất: <b>O(w)</b>, chưa kể kết quả.", "Each node is visited once, plus one flip: <b>O(n)</b> time. Memory follows the widest level: <b>O(w)</b>, not counting the output."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần thứ tự ngược? Thường <b>làm xuôi rồi lật một lần</b> vừa dễ vừa nhanh hơn là chèn vào đầu.", "Need the reverse order? <b>Go forward and flip once</b> is often easier and faster than inserting at the front."], end);
    return { T, deep, answer, steps };
  },

  draw(st, g, { T, deep }) {
    const { W } = g, n = T.length, side = W > 900, big = W > 600, lab = 58, TW = side ? 610 : W, lh = side ? 84 : big ? 66 : 52, pitch = Math.min(76, (TW - lab - 8) / Math.max(4, n)), d = Math.min(side ? 50 : 38, pitch + 6), top = d / 2 + 8;
    const mid = lab + (TW - lab) / 2, X = (k) => mid + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (k) => String(T[k].v).replace("-", "−"), size = (k, w) => Math.min(20, w * .46, (w - 6) / show(k).length * 1.7), base = top + Math.max(0, deep - 1) * lh + d / 2;
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    for (let r = 0; r < deep; r++) {
      const y = top + r * lh, on = st.band === r;
      g.text("lab" + r, 2, y, [`tầng ${r}`, `level ${r}`], { a: "start", size: 14, c: on ? "g0" : "soft", bold: on });
      if (st.all) g.box("row" + r, mid, y, TW - lab - 2, d + 8, { c: "g2", fill: "none", dash: true, layer: 0 });
    }
    if (st.band !== undefined) g.box("band", mid, top + st.band * lh, TW - lab - 2, d + 8, { c: "g0", fill: "tint", edge: 0, layer: 0 });
    const done = new Set(st.shifts ? [] : st.res.flat());
    T.forEach((node, k) => {
      const next = st.nxt?.includes(k), here = st.band === node.d, leaf = st.leaves?.includes(k), col = leaf ? "red" : next ? "g1" : here ? "g0" : done.has(k) ? "g2" : "soft";
      if (node.p >= 0) g.line("e" + k, X(node.p), Y(node.p), X(k), Y(k), { layer: 1, w: next ? 4 : 2, c: next ? "g1" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(k), size: size(k, d), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: next || here || leaf });
    });
    // The result: one row per level, stacked, so that the flip can be seen
    const left = side ? 690 : lab, y0 = side ? 14 : base + 22, cell = side ? 44 : big ? 38 : 30, step = cell + (side ? 14 : 8), first = y0 + 18 + cell / 2;
    if (st.leaves) g.text("leaf", left, y0, ["đỏ: các lá", "red: the leaves"], { a: "start", size: 14, c: "red", bold: true });
    else if (st.part !== 0 || st.all) {
      const tone = st.shifts ? "red" : "g2";
      g.text("result", left, y0, st.shifts ? ["số lần mỗi hàng bị dời", "how often each row is shifted"] : st.flip ? ["result: đã lật", "result: flipped"] : "result", { a: "start", size: 14, c: tone, bold: true });
      st.res.forEach((ks, i) => {
        const w = ks.length * cell, y = first + i * step, r = T[ks[0]].d;
        g.box("grp" + r, left + 3 + w / 2, y, w + 4, cell + 4, { c: tone, fill: "none", on: true, layer: 2, r: 8 });
        ks.forEach((k, j) => g.box("r" + k, left + 3 + cell / 2 + j * cell, y, cell, cell, { t: show(k), size: size(k, cell), c: tone, fill: "tint", from: st.wrote === r ? [X(k), Y(k)] : undefined }));
        g.text("of" + r, left + 3 + w + 14, y, st.shifts ? `×${i}` : [`tầng ${r}`, `level ${r}`], { a: "start", size: 14, c: st.shifts ? "red" : "soft", bold: !!st.shifts });
      });
      if (!st.res.length) g.box("result0", left + 3 + cell / 2, first, cell, cell, { c: "line", dash: true, fill: "none" });
    }
    g.text("floor", 0, first + Math.max(0, deep - 1) * step + cell / 2 - 6, "");
  },
};
