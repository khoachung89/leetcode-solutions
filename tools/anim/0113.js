const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 113, Path Sum II. One shared list grows and shrinks while depth first search walks the tree, and a copy of it is saved at every leaf that brings the missing sum to zero. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a backtracking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1], 22] },
    minus: { name: ["Có số âm", "Negative values"], input: [[3, 4, -1, -5, 2, 0], 2] },
    none: { name: ["Không có đường nào", "No such path"], input: [[1, 2, 3], 5] },
  },
  random() {
    const value = () => 1 + Math.floor(Math.random() * 6) - (Math.random() < .2 ? 7 : 0);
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
    // Aim at the sum of some leaf most of the time.
    const kids = {}, sums = [];
    for (let q = 0, k = 1; q < list.length; q++) if (list[q] !== null) { kids[q] = [k, k + 1]; k += 2; }
    const has = (q) => q < list.length && list[q] !== null, down = (q, s) => { const [l, r] = kids[q].filter(has).length ? kids[q] : []; if (l === undefined) sums.push(s + list[q]); else for (const c of [l, r]) if (has(c)) down(c, s + list[q]); };
    down(0, 0);
    return [list, sums[Math.floor(Math.random() * sums.length)] + (Math.random() < .15 ? 1 : 0)];
  },
  code: [
    "result, path = [], []",
    "def dfs(node, need):",
    "    if node is None: return",
    ["    path.append(node.val)   # chọn", "    path.append(node.val)   # choose"],
    "    need -= node.val",
    "    if not node.left and not node.right:",
    ["        if need == 0: result.append(path.copy())   # chép ra", "        if need == 0: result.append(path.copy())   # a copy"],
    "    else:",
    "        dfs(node.left, need)",
    "        dfs(node.right, need)",
    ["    path.pop()   # trả lại như cũ", "    path.pop()   # undo"],
    "dfs(root, target)",
  ],

  record([list, target]) {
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
    const show = (v) => String(v).replace("-", "−"), minus = (v) => v < 0 ? `(${show(v)})` : show(v), names = (ks) => ks.map((k) => show(T[k].v)).join(", "), n = T.length, leaf = (k) => T[k].l === undefined && T[k].r === undefined;
    // The answer found another way: climb from every leaf to the root and add up.
    const climb = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.unshift(k); return out; };
    const plain = T.map((_, k) => k).filter(leaf).map(climb).filter((ks) => ks.reduce((a, k) => a + T[k].v, 0) === target);
    const steps = [], res = [], path = [], seen = new Set(), most = plain.length, all = T.reduce((a, t) => a + t.d + 1, 0), few = plain.reduce((a, p) => a + p.length, 0);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: [...path], res: res.map((r) => [...r]), seen: [...seen], ...extra });
    const lists = `[${plain.map((p) => `[${names(p)}]`).join(", ")}]`;

    push(0, [`Tìm mọi đường có tổng ${show(target)}`, `Find every path that adds up to ${show(target)}`], ["Đường đi phải bắt đầu ở <b>gốc</b> và kết thúc ở một <b>lá</b>. Phải trả về <b>cả đường</b>, không chỉ có hay không.", "A path starts at the <b>root</b> and ends at a <b>leaf</b>. Return <b>the paths themselves</b>, not just yes or no."]);
    push(0, most ? [`Ở đây có ${most} đường`, `Here there ${most === 1 ? "is 1 path" : `are ${most} paths`}`] : ["Ở đây không có đường nào", "Here there is none"], most ? [`${plain.map((p) => `<b>${p.map((k) => minus(T[k].v)).join(" + ")}</b>`).join(", ")}. Tổng đều bằng ${show(target)}.`, `${plain.map((p) => `<b>${p.map((k) => minus(T[k].v)).join(" + ")}</b>`).join(", ")}. ${most === 1 ? "It adds" : "Each adds"} up to ${show(target)}.`] : ["Không đường nào từ gốc tới lá có tổng đó, đáp án là <b>[]</b>.", "No path from the root to a leaf has that sum, the answer is <b>[]</b>."], { goal: plain.flat(), res: plain });
    push(1, ["Mỗi nút giữ một bản chép riêng?", "Give every node its own copy?"], [`Nút nào cũng chép cả đường từ gốc: tổng cộng <b>${all} giá trị</b> bị chép, trong khi các đáp án chỉ cần ${few}. Quá phí.`, `Every node would copy its whole path from the root: <b>${all} value${all === 1 ? "" : "s"}</b> copied in all, while the answers need only ${few}. Wasteful.`], { bars: true });
    push(1, ["Lưu thẳng path vào kết quả?", "Save path itself in the result?"], [`path dùng chung và <b>vẫn thay đổi tiếp</b>. Đi hết cây thì nó rỗng, nên ${most ? `kết quả thành <b>[${plain.map(() => "[]").join(", ")}]</b>` : "mọi đường đã lưu cũng <b>thành rỗng</b>"}.`, `path is shared and <b>keeps changing</b>. After the walk it is empty, so ${most ? `the result turns into <b>[${plain.map(() => "[]").join(", ")}]</b>` : "every saved path would <b>be empty too</b>"}.`], { alias: Math.max(1, most) });
    push(2, ["Ý chính: một path dùng chung", "The key: one shared path"], ["Vào nút thì <b>thêm</b>, rời nút thì <b>bỏ ra</b>. path luôn là đường từ gốc tới chỗ đang đứng. Trúng thì mới <b>chép</b> ra một bản.", "<b>Add</b> on entering a node, <b>remove</b> on leaving. path is always the way from the root to here. Only a hit gets <b>copied</b>."], { calc: [{ c: "g0", t: `need = <strong>${show(target)}</strong>` }], lines: [0, 11] });

    const needs = {};
    const dfs = (k, need) => {
      if (k === undefined) return;
      path.push(k);
      seen.add(k);
      const before = need, v = show(T[k].v);
      need -= T[k].v;
      needs[k] = need;
      const math = `${show(before)} − ${minus(T[k].v)} = <strong>${show(need)}</strong>`, calc = [{ c: "g0", t: `need = ${math}` }], end = leaf(k), hit = end && need === 0;
      push(2, end ? hit ? [`Lá ${v}: vừa hết`, `Leaf ${v}: exactly used up`] : [`Lá ${v}: còn ${show(need)}`, `Leaf ${v}: ${show(need)} left`] : [`Vào ${v}`, `Enter ${v}`],
        end ? hit ? [`Thêm ${v} vào path. Đây là lá và need = <b>0</b>: path là một đáp án.`, `Add ${v} to path. This is a leaf and need is <b>0</b>: path is an answer.`] : [`Thêm ${v} vào path. Đã tới lá mà need khác 0, nên đường này <b>không tính</b>.`, `Add ${v} to path. This is a leaf but need is not 0, so this path <b>does not count</b>.`]
          : need === 0 ? [`Thêm ${v} vào path. need = 0 nhưng <b>chưa phải lá</b>, đi tiếp xuống con.`, `Add ${v} to path. need is 0 but this is <b>no leaf</b>, so go on down.`] : need < 0 && T.some((t) => t.v < 0) ? [`Thêm ${v} vào path. need đã âm, nhưng bên dưới có thể có <b>số âm</b> bù lại, nên vẫn đi tiếp.`, `Add ${v} to path. need is below 0, but a <b>negative value</b> further down may make up for it, so go on.`] : [`Thêm ${v} vào path, trừ ${v} khỏi need, rồi đi xuống con.`, `Add ${v} to path, take ${v} off need, then go down to the children.`],
        { now: k, hit, miss: end && !hit, calc, lines: end ? [1, 3, 4, 5, 6] : T[k].l !== undefined ? [1, 3, 4, 7, 8] : [1, 3, 4, 7, 8, 9] });
      if (end) {
        if (hit) {
          res.push([...path]);
          push(2, ["Chép path vào kết quả", "Copy path into the result"], [`Lưu <b>bản chép</b> [${names(path)}]. Từ giờ path có đổi thì bản này vẫn nguyên.`, `Save <b>a copy</b>, [${names(path)}]. path may change from now on, the copy will not.`], { now: k, hit, wrote: res.length - 1, calc, lines: [6] });
        }
        // Undo up to the first ancestor whose right child is still to come; its own pop happens in the calls below.
        let c = k, gone = [k];
        while (T[c].p >= 0 && !(T[T[c].p].l === c && T[T[c].p].r !== undefined)) { c = T[c].p; gone.push(c); }
        const back = T[c].p, keep = path.slice(0, path.length - gone.length);
        steps.push({ part: 2, title: back < 0 ? ["Đi hết cây", "The whole tree is done"] : [`Quay lại ${show(T[back].v)}`, `Back to ${show(T[back].v)}`], text: back < 0 ? [`Bỏ ${names(gone)} ra, path lại <b>rỗng</b> như lúc đầu.`, `Remove ${names(gone)}, and path is <b>empty</b> again, as at the start.`] : [`Bỏ ${names(gone)} ra khỏi path. need trở lại <b>${show(needs[back])}</b>, giờ đi sang con phải <b>${show(T[T[back].r].v)}</b>.`, `Remove ${names(gone)} from path. need is <b>${show(needs[back])}</b> again, now try the right child <b>${show(T[T[back].r].v)}</b>.`], path: keep, res: res.map((r) => [...r]), seen: [...seen], now: back < 0 ? undefined : back, back: true, calc: [{ c: "g0", t: `need = <strong>${show(back < 0 ? target : needs[back])}</strong>` }], lines: back < 0 ? [10] : [10, 9] });
      } else { dfs(T[k].l, need); dfs(T[k].r, need); }
      path.pop();
    };
    dfs(n ? 0 : undefined, target);
    const sorted = (x) => JSON.stringify([...x].map((p) => p.join()).sort());
    if (sorted(res) !== sorted(plain) || path.length) throw new Error("recorded run differs from climbing up from every leaf");
    const answer = res.map((r) => r.map((k) => T[k].v)), end = { goal: plain.flat() };
    push(3, ["Xong", "Done"], most ? [`Trả về <b>${lists}</b>.`, `Return <b>${lists}</b>.`] : ["Không lá nào trúng. Trả về <b>[]</b>.", "No leaf was a hit. Return <b>[]</b>."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi nút thăm một lần, mỗi đáp án tốn O(h) để chép: xấu nhất <b>O(n · h)</b>. path và đệ quy chỉ dùng <b>O(h)</b>, chưa kể kết quả.", "Each node is visited once and each answer costs O(h) to copy: <b>O(n · h)</b> at worst. path and the recursion use <b>O(h)</b>, not counting the output."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Quay lui: <b>chọn, đi tiếp, bỏ chọn</b>. Khi lưu đáp án thì lưu <b>bản chép</b>, đừng lưu chính danh sách đang dùng.", "Backtracking: <b>choose, go on, undo</b>. When saving an answer, save <b>a copy</b>, never the list still in use."], end);
    return { T, most, all, few, answer, steps };
  },

  draw(st, g, { T, most, all, few }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d + 1)), side = W > 900, big = W > 600, TW = side ? 600 : W, lh = side ? 80 : big ? 68 : 54, pitch = Math.min(78, (TW - 8) / Math.max(4, n)), d = Math.min(big ? 48 : 38, pitch + 4), top = d / 2 + 6;
    const X = (k) => TW / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (k) => String(T[k].v).replace("-", "−"), size = (k, w) => Math.min(20, w * .46, (w - 6) / show(k).length * 1.7), base = top + Math.max(0, deep - 1) * lh + d / 2;
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    const tone = st.hit ? "g2" : st.miss ? "red" : "g0";
    T.forEach((t, k) => {
      const on = st.path.includes(k), goal = st.goal?.includes(k), col = on ? tone : goal ? "g2" : st.part === 2 && st.seen.includes(k) ? "line" : "soft";
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: on || goal ? 4 : 2, c: on ? tone : goal ? "g2" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(k), size: size(k, d), r: d / 2, layer: 2, c: col, fill: col === "soft" || col === "line" ? "pane" : "tint", on: on || goal, pop: st.now === k, ink: col === "line" ? "soft" : undefined });
    });
    const left = side ? 660 : 0, room = W - left, y0 = side ? 14 : base + 22, cell = big ? 40 : 30, down = cell / 2 + 14, y2 = y0 + down + cell / 2 + 26, wide = deep * cell + 16, per = Math.max(1, Math.floor((room + 10) / wide)), slot = (i) => [left + 3 + (i % per) * wide, y2 + down + Math.floor(i / per) * (cell + 12)];
    if (st.bars) {
      const most2 = room - 60, bar = (key, y, m, c, words) => { g.text(key + "t", left, y, words, { a: "start", size: 14, c, bold: true }); const w = Math.max(4, m / all * most2); g.box(key, left + 2 + w / 2, y + 26, w, 24, { c, fill: "tint", on: true }); g.text(key + "n", left + w + 12, y + 26, String(m), { a: "start", size: 16, c, bold: true }); };
      if (n) { bar("allbar", y0, all, "red", ["số giá trị chép nếu nút nào cũng chép", "values copied if every node copies"]); bar("fewbar", y0 + 62, few, "g2", ["số giá trị trong các đáp án", "values in the answers"]); }
    } else if (st.alias) {
      g.text("path", left, y0, ["path (sau khi đi hết cây)", "path (after the walk)"], { a: "start", size: 14, c: "g0", bold: true });
      g.box("path0", left + 3 + cell, y0 + down, cell * 2, cell, { t: "[ ]", size: 16, c: "g0", dash: true, fill: "none", edge: 2 });
      const far = left + room / 2 + 10;
      g.text("result", far, y0, ["result: lối dẫn tới path", "result: links to path"], { a: "start", size: 14, c: "red", bold: true });
      for (let i = 0; i < st.alias; i++) {
        const y = y0 + down + i * (cell + 6);
        g.box("link" + i, far + 24 + cell / 2, y, cell, cell, { t: "[ ]", size: 15, c: "red", fill: "tint" });
        g.line("to" + i, far + 22, y, left + 6 + cell * 2, y0 + down, { c: "red", arrow: true, layer: 1 });
      }
    } else if (st.part !== 0 || st.goal) {
      if (st.part === 2) {
        g.text("path", left, y0, ["path (dùng chung)", "path (shared)"], { a: "start", size: 14, c: "g0", bold: true });
        st.path.forEach((k, i) => g.box("p" + k, left + 3 + cell / 2 + i * cell, y0 + down, cell, cell, { t: show(k), size: size(k, cell), c: tone, fill: "tint", on: st.now === k, from: [X(k), Y(k)] }));
        if (!st.path.length) g.box("path0", left + 3 + cell / 2, y0 + down, cell, cell, { c: "line", dash: true, fill: "none" });
      }
      g.text("result", left, y2, "result", { a: "start", size: 14, c: "g2", bold: true });
      st.res.forEach((ks, i) => {
        const [x, y] = slot(i), w = ks.length * cell;
        g.box("grp" + i, x + w / 2, y, w + 4, cell + 4, { c: "g2", fill: "none", on: true, layer: 2, r: 8 });
        ks.forEach((k, j) => g.box("r" + i + "_" + j, x + cell / 2 + j * cell, y, cell, cell, { t: show(k), size: size(k, cell), c: "g2", fill: "tint", from: st.wrote === i ? [left + 3 + cell / 2 + j * cell, y0 + down] : undefined }));
      });
      if (!st.res.length) g.box("result0", left + 3 + cell / 2, y2 + down, cell, cell, { c: "line", dash: true, fill: "none" });
    }
    g.text("room", 0, base, "");
    g.text("floor", 0, slot(Math.max(0, most - 1))[1] + cell / 2 - 6, "");
  },
};
