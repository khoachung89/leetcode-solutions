const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 103, Binary Tree Zigzag Level Order Traversal. A line snakes down the tree while every second level's values are flipped after they are collected from left to right. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a breadth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    small: { name: ["Năm nút", "Five nodes"], input: [[3, 9, 20, null, null, 15, 7]] },
    uneven: { name: ["Cây lệch", "Uneven tree"], input: [[8, 5, 2, 6, null, 3, 4, null, 1]] },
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
    "result, left_to_right = [], True",
    "level = [root] if root else []",
    "while level:",
    ["    values = [node.val for node in level]   # luôn trái sang phải", "    values = [node.val for node in level]   # always left to right"],
    "    if not left_to_right:",
    "        values.reverse()",
    "    result.append(values)",
    "    left_to_right = not left_to_right",
    "    level = [child for node in level",
    "             for child in (node.left, node.right) if child]",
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
    // The answer found another way: depth first, adding at the end on even levels and at the front on odd ones.
    const plain = [], drop = (k, d) => { if (k === undefined) return; plain[d] ||= []; if (d % 2) plain[d].unshift(k); else plain[d].push(k); drop(T[k].l, d + 1); drop(T[k].r, d + 1); };
    drop(n ? 0 : undefined, 0);
    const deep = plain.length, steps = [], res = [];
    // The tempting way: push the children right to left when the next level is read right to left.
    const naive = [];
    for (let lv = n ? [0] : [], d = 0; lv.length; d++) { naive.push(lv); lv = lv.flatMap((k) => d % 2 ? [T[k].l, T[k].r] : [T[k].r, T[k].l]).filter((c) => c !== undefined); }
    const wrong = naive.findIndex((r, d) => r.join() !== plain[d].join());
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: res.map((r) => [...r]), ...extra });
    const flag = (ok) => [{ c: "g3", t: `left_to_right = <strong>${ok ? "True" : "False"}</strong>` }];

    push(0, ["Đọc cây theo đường ziczac", "Read the tree in a zigzag"], ["Tầng đầu đọc từ <b>trái sang phải</b>, tầng sau từ <b>phải sang trái</b>, rồi cứ đổi chiều như thế.", "The first level is read <b>left to right</b>, the next <b>right to left</b>, and so on, changing direction each time."], { snake: deep });
    push(0, n ? [`Ở đây có ${deep} tầng`, `Here there ${deep === 1 ? "is 1 level" : `are ${deep} levels`}`] : ["Cây rỗng", "An empty tree"], n ? [`Đáp án: <b>${lists(plain)}</b>.`, `The answer: <b>${lists(plain)}</b>.`] : ["Không có tầng nào, đáp án là <b>[]</b>.", "There are no levels, the answer is <b>[]</b>."], { snake: deep, all: true, res: plain });
    push(1, ["Đổi thứ tự thêm con?", "Change the order of adding children?"], ["Nghe hợp lý: trước tầng đọc ngược thì thêm <b>con phải trước</b>, trước tầng đọc xuôi thì thêm <b>con trái trước</b>.", "It sounds right: before a backward level add the <b>right child first</b>, before a forward level the <b>left child first</b>."], { try: naive.slice(0, 2), bad: -1 });
    push(1, wrong < 0 ? ["Cây này thì may mắn", "This tree gets lucky"] : [`Tầng ${wrong} bị xáo trộn`, `Level ${wrong} comes out scrambled`],
      wrong < 0 ? ["Ở đây kết quả vẫn đúng. Nhưng chỉ cần một tầng có <b>hai nút cùng có con</b> là tầng sau bị xáo trộn.", "Here the result is still right. But as soon as <b>two nodes of one level have children</b>, the next level gets scrambled."] : [`Ra <b>${names(naive[wrong])}</b> thay vì ${names(plain[wrong])}. ${wrong % 2 ? "Danh sách ở trên đọc xuôi, nên con của nút bên trái" : "Danh sách ở trên đã bị đảo, nên con của nút bên phải"} <b>chen lên trước</b>.`, `It gives <b>${names(naive[wrong])}</b>, not ${names(plain[wrong])}. ${wrong % 2 ? "The list above runs forward, so the children of the left node" : "The list above was already turned around, so the children of the right node"} <b>jump the queue</b>.`],
      { try: wrong < 0 ? naive : naive.slice(0, wrong + 1), bad: wrong });
    push(2, ["Ý chính: chỉ đảo bản chép ra", "The key: flip only the copy"], ["Đi cây <b>luôn từ trái sang phải</b>. Mỗi tầng chép giá trị ra riêng, tới tầng ngược thì <b>đảo bản chép đó</b>.", "Walk the tree <b>always left to right</b>. Copy each level's values out, and on a backward level <b>flip that copy</b>."], { values: [], nxt: n ? [0] : [], snake: 0, calc: flag(true), lines: [0, 1] });

    let level = n ? [0] : [], d = 0, ltr = true;
    while (level.length) {
      const values = [...level];
      if (ltr) {
        res.push(values);
        push(2, [`Tầng ${d}: đọc xuôi`, `Level ${d}: forward`], [`Gom từ trái sang phải được <b>[${names(level)}]</b>. Cờ là True nên <b>giữ nguyên</b>, chép vào kết quả.`, `Collected left to right: <b>[${names(level)}]</b>. The flag is True, so <b>keep it</b> and add it to the result.`], { values: [...values], nxt: [], band: d, snake: d + 1, wrote: d, calc: flag(ltr), lines: [2, 3, 4, 6] });
      } else {
        push(2, [`Tầng ${d}: vẫn gom xuôi`, `Level ${d}: still collected forward`], [`Gom từ trái sang phải được <b>[${names(level)}]</b>, y như mọi tầng khác.`, `Collected left to right: <b>[${names(level)}]</b>, just like any other level.`], { values: [...values], nxt: [], band: d, snake: d, calc: flag(ltr), lines: [2, 3] });
        values.reverse();
        res.push(values);
        push(2, [`Tầng ${d}: đảo rồi mới chép`, `Level ${d}: flip, then add`], values.length > 1 ? [`Cờ là False nên đảo thành <b>[${names(values)}]</b>, rồi chép vào kết quả.`, `The flag is False, so flip it to <b>[${names(values)}]</b>, then add it to the result.`] : [`Cờ là False, nhưng chỉ có một giá trị nên đảo cũng vẫn là <b>[${names(values)}]</b>.`, `The flag is False, but with one value the flip changes nothing: <b>[${names(values)}]</b>.`], { values: [...values], nxt: [], band: d, snake: d + 1, wrote: d, flip: values.length > 1, calc: flag(ltr), lines: [4, 5, 6] });
      }
      ltr = !ltr;
      const next = level.flatMap((k) => [T[k].l, T[k].r]).filter((c) => c !== undefined);
      push(2, next.length ? [`Lấy các con của tầng ${d}`, `Take the children of level ${d}`] : [`Tầng ${d} không có con`, `Level ${d} has no children`],
        next.length ? [`Đi theo <b>cây</b>, không theo bản chép${d % 2 && values.length > 1 ? " đã đảo" : ""}: <b>${names(next)}</b>. Rồi đổi cờ.`, `Follow the <b>tree</b>, not the ${d % 2 && values.length > 1 ? "flipped " : ""}copy: <b>${names(next)}</b>. Then change the flag.`] : ["level thành rỗng, <b>vòng lặp dừng</b>.", "level becomes empty, so <b>the loop stops</b>."],
        { values: [], nxt: next, from: d, snake: d + 1, calc: flag(ltr), lines: next.length ? [7, 8, 9] : [7, 8, 9, 2] });
      level = next;
      d++;
    }
    if (JSON.stringify(res) !== JSON.stringify(plain)) throw new Error("recorded run differs from the depth first answer");
    const answer = res.map((r) => r.map((k) => T[k].v)), end = { all: true, snake: deep };
    push(3, ["Xong", "Done"], [`Trả về <b>${lists(res)}</b>.`, `Return <b>${lists(res)}</b>.`], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút đi qua một lần, mỗi giá trị bị đảo nhiều nhất một lần: thời gian <b>O(n)</b>. Bộ nhớ theo tầng rộng nhất: <b>O(w)</b>, chưa kể kết quả.", "Each node is visited once and each value flipped at most once: <b>O(n)</b> time. Memory follows the widest level: <b>O(w)</b>, not counting the output."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đề chỉ đổi <b>cách trình bày</b> thì đổi ở lúc ghi kết quả. Để nguyên cách đi cây, vì nó đang đúng.", "If a problem only changes <b>how things are listed</b>, change the writing down. Leave the walk alone, it already works."], end);
    return { T, deep, answer, steps, plain };
  },

  draw(st, g, { T, deep, plain }) {
    const { W } = g, n = T.length, side = W > 900, big = W > 600, lab = 64, TW = side ? 610 : W, lh = side ? 84 : big ? 70 : 54, pitch = Math.min(76, (TW - lab - 64) / Math.max(4, n)), d = Math.min(side ? 50 : 40, pitch + 6), top = d / 2 + 8;
    const x0 = lab + 6, x1 = TW - 14, X = (k) => (x0 + x1) / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (k) => String(T[k].v).replace("-", "−"), size = (k, w) => Math.min(20, w * .46, (w - 6) / show(k).length * 1.7), base = top + Math.max(0, deep - 1) * lh + d / 2;
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    if (st.band !== undefined) g.box("band", (x0 + x1) / 2, top + st.band * lh, x1 - x0 + 8, d + 8, { c: "g0", fill: "tint", edge: 0, layer: 0 });
    // The tree, with a line that snakes through the levels already written down
    for (let r = 0; r < deep; r++) {
      const y = top + r * lh, back = r % 2, a = back ? x1 : x0, b = back ? x0 : x1;
      g.text("lab" + r, 2, y, [`tầng ${r}`, `level ${r}`], { a: "start", size: 14, c: st.band === r ? "g0" : "soft", bold: st.band === r });
      if (r < (st.snake || 0)) {
        g.line("s" + r, a, y, b, y, { c: "g3", w: 3, arrow: true });
        if (r) g.line("c" + r, a, y - lh, a, y, { c: "g3", w: 3, bend: back ? 10 : -10 });
      }
    }
    const done = new Set(st.res.flat()), tried = new Map((st.try || []).flatMap((r, i) => r.map((k) => [k, i])));
    T.forEach((node, k) => {
      const inNext = st.nxt?.includes(k), here = st.band === node.d, bad = tried.get(k) === st.bad, col = tried.has(k) && bad ? "red" : inNext ? "g1" : here ? "g0" : done.has(k) ? "g2" : "soft", grown = inNext && st.from !== undefined;
      if (node.p >= 0) g.line("e" + k, X(node.p), Y(node.p), X(k), Y(k), { layer: 1, w: grown ? 4 : 2, c: grown ? "g1" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(k), size: size(k, d), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: inNext || here });
    });
    const left = side ? 670 : 0, room = W - left, y0 = side ? 14 : base + 24, gap = side ? 96 : big ? 86 : 68, down = side ? 40 : big ? 36 : 30, half = room / 2, small = Math.min(big ? 42 : 34, (half - 12) / 4);
    const row = (name, x, y, ks, col, note) => {
      g.text(name, x, y, note, { a: "start", size: 14, c: col, bold: true });
      ks.forEach((k, i) => g.box("v" + k, x + small / 2 + 1 + i * (small + 2), y + down, small, small, { t: show(k), size: size(k, small), c: col, fill: "tint", on: name === "values" && st.flip, from: [X(k), Y(k)] }));
      if (!ks.length) g.box(name + "0", x + small / 2 + 1, y + down, small, small, { c: "line", dash: true, fill: "none" });
    };
    if (st.values) {
      row("values", left, y0, st.values, st.flip ? "g3" : "g0", st.flip ? ["values: đã đảo", "values: flipped"] : ["values: gom xuôi", "values: forward"]);
      row("nxt", side ? left : half + 4, side ? y0 + gap : y0, st.nxt, "g1", ["level tiếp theo", "next level"]);
    }
    const space = 14, groups = Math.max(1, deep), cell = Math.min(big ? 42 : 34, (room - 6 - (groups - 1) * space) / Math.max(1, n));
    const strip = (id, rows, y, col, name, bad) => {
      g.text(id, left, y, name, { a: "start", size: 14, c: col, bold: true });
      let x = left + 3;
      rows.forEach((ks, r) => {
        const w = ks.length * cell, c = r === bad ? "red" : col;
        g.box(id + "g" + r, x + w / 2, y + down, w + 4, cell + 4, { c, fill: "none", on: true, layer: 2, r: 8 });
        ks.forEach((k, i) => g.box(id + "_" + k, x + cell / 2 + i * cell, y + down, cell, cell, { t: show(k), size: size(k, cell), c, fill: "tint", from: id === "result" && st.wrote === r ? [left + small / 2 + i * (small + 2), y0 + down] : undefined }));
        x += w + space;
      });
      if (!rows.length) g.box(id + "0", left + small / 2 + 1, y + down, small, small, { c: "line", dash: true, fill: "none" });
    };
    const y2 = side ? y0 + 2 * gap : y0 + gap;
    if (st.try) {
      strip("got", st.try, y0, "g1", ["cách này cho ra", "this way gives"], st.bad);
      strip("want", plain.slice(0, st.try.length), side ? y0 + gap : y2, "g2", ["đề muốn", "what is wanted"], -1);
    } else if (st.part !== 0 || st.all) strip("result", st.res, y2, "g2", "result", -1);
    g.text("floor", 0, y2 + down + small / 2, "");
  },
};
