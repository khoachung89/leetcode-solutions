const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 117, Populating Next Right Pointers in Each Node II. The tree may have holes, so each level is walked through its next pointers while every child met is appended to the tail of a list that hangs from a dummy node. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, null, 6, 7, null, null, null, null, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, null, 7]] },
    chain: { name: ["Mỗi tầng một nút", "One node per level"], input: [[1, 2, null, null, 3]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .95, .68, .5][d] ? (count++, [Math.floor(Math.random() * 40) - 4, grow(d + 1), grow(d + 1)]) : null;
    const out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  input: ([list]) => [list],
  code: [
    "level = root",
    "while level:",
    ["    # danh sách tầng dưới, treo sau dummy", "    # list of the level below, after dummy"],
    "    dummy = tail = TreeLinkNode(0)",
    "    node = level",
    "    while node:",
    "        if node.left:",
    "            tail.next = node.left; tail = tail.next",
    "        if node.right:",
    "            tail.next = node.right; tail = tail.next",
    "        node = node.next",
    "    level = dummy.next",
    "return root",
  ],

  record([list]) {
    const T = [], steps = [];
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
    const n = T.length, name = (k) => String(T[k].v).replace("-", "−"), links = {}, want = {};
    // T is in level order, so the wanted links join neighbours of equal depth.
    for (let k = 0; k + 1 < n; k++) if (T[k].d === T[k + 1].d) want[k] = k + 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, links: { ...links }, ...extra });
    // The rule of 116 joins p.right to next(p).left; a pair of cousins that sits otherwise breaks it.
    const cousins = Object.keys(want).map(Number).filter((k) => T[k].p !== T[k + 1].p), breaks = (k) => T[T[k].p].r !== k || T[k + 1].p !== T[k].p + 1 || T[T[k + 1].p].l !== k + 1;
    const gapAt = cousins.find(breaks) ?? cousins[0];

    push(0, ["Nối sang phải, cây bất kỳ", "Link to the right, any tree"], n ? ["Cho <b>next</b> của mỗi nút chỉ vào nút gần nhất bên phải cùng tầng. Khác bài 116: cây có thể <b>thiếu con</b> ở bất cứ đâu.", "Point each node's <b>next</b> at the nearest node to its right on the same level. Unlike problem 116, <b>children may be missing</b> anywhere."] : ["Cây rỗng: không có nút nào để nối.", "The tree is empty: there is no node to link."]);
    push(0, ["Kết quả cần có", "What we want"], Object.keys(want).length ? ["Mỗi tầng thành một <b>danh sách liên kết</b>, bắc qua mọi chỗ trống. Nút cuối tầng có next = <b>null</b>.", "Each level becomes a <b>linked list</b> that bridges every hole. The last node of a level has next = <b>null</b>."] : ["Không tầng nào có hai nút, nên mọi next đều là <b>null</b>.", "No level has two nodes, so every next is <b>null</b>."], { links: want });
    if (gapAt !== undefined) {
      const wrong = breaks(gapAt);
      push(1, wrong ? ["Công thức bài 116 gãy", "The rule of 116 breaks"] : ["Công thức bài 116 dễ gãy", "The rule of 116 is fragile"], [`Bài 116 nối con phải của cha với <b>con trái của cha kế bên</b>. ${wrong ? `Ở đây ${name(gapAt)} và ${name(gapAt + 1)} <b>không đứng như vậy</b>, vì có con bị thiếu.` : `Chỉ cần thiếu một trong hai con đó là hỏng.`}`, `Problem 116 joins a parent's right child to the <b>next parent's left child</b>. ${wrong ? `Here ${name(gapAt)} and ${name(gapAt + 1)} <b>do not sit like that</b>, because a child is missing.` : `If either of those children is missing, it fails.`}`], { gap: [gapAt, gapAt + 1] });
    } else push(1, ["Công thức bài 116 dễ gãy", "The rule of 116 is fragile"], ["Bài 116 giả sử nút nào cũng đủ <b>hai con</b>. Ở đây không có gì bảo đảm điều đó.", "Problem 116 assumes every parent has <b>two children</b>. Nothing promises that here."]);
    push(1, ["Dò từng trường hợp thì rối", "Case by case gets messy"], ["Hàng xóm có thể nằm dưới một cha <b>cách vài bước</b>. Viết if cho từng kiểu thiếu con rất dễ sót. Còn BFS dùng hàng đợi thì tốn <b>O(n)</b> bộ nhớ.", "The neighbour may hang under a parent <b>several steps away</b>. An if for every kind of hole is easy to get wrong. BFS with a queue costs <b>O(n)</b> memory."], gapAt === undefined ? {} : { gap: [gapAt, gapAt + 1] });

    push(2, ["Đừng hỏi hàng xóm là ai", "Stop asking who the neighbour is"], n ? ["Đi dọc tầng trên bằng next, gặp con nào thì <b>gắn vào đuôi</b> danh sách tầng dưới. Chỗ trống tự được bỏ qua.", "Walk the upper level through next and <b>append each child you meet</b> to the list of the level below. Holes are skipped by themselves."] : ["Không có gốc nên vòng lặp <b>không chạy</b>.", "There is no root, so the loop <b>never runs</b>."], { walk: n ? 0 : undefined, lines: n ? [0] : [0, 1] });
    let level = n ? 0 : undefined, once = true;
    while (level !== undefined) {
      const d = T[level].d;
      let first, tail = "D", node = level;
      push(2, [`Đặt nút giả cho tầng ${d + 2}`, `A dummy for level ${d + 2}`], once ? ["<b>dummy</b> đứng đầu danh sách mới, <b>tail</b> trỏ vào nó. Nhờ vậy lần gắn đầu tiên cũng giống mọi lần sau.", "<b>dummy</b> starts the new list and <b>tail</b> points at it. So the first append works exactly like all the others."] : [`Tầng ${d + 1} đã nối xong, giờ nó là đường đi. Danh sách mới lại bắt đầu từ <b>dummy</b>.`, `Level ${d + 1} is linked, so now it is the road. A new list starts at <b>dummy</b> again.`], { walk: d, dummy: d + 1, tail, node, lines: [1, 3, 4] });
      once = false;
      while (node !== undefined) {
        const kids = [T[node].l, T[node].r].filter((k) => k !== undefined), before = tail, added = [];
        for (const k of kids) { if (tail === "D") first = k; else links[tail] = k; tail = k; added.push(k); }
        const nx = links[node], go = nx === undefined ? ["Hết tầng.", "End of the level."] : [`Sang ${name(nx)}.`, `On to ${name(nx)}.`];
        const chain = [before === "D" ? "dummy" : name(before), ...added.map(name)].join(" → ");
        push(2, kids.length ? [`node = ${name(node)}: gắn ${kids.map(name).join(", ")}`, `node = ${name(node)}: append ${kids.map(name).join(", ")}`] : [`node = ${name(node)}: không có con`, `node = ${name(node)}: no children`], kids.length ? [`<b>${chain}</b>. tail dừng ở ${name(tail)}. ${go[0]}`, `<b>${chain}</b>. tail stops at ${name(tail)}. ${go[1]}`] : [`Không gắn gì, <b>tail đứng yên</b>. ${go[0]}`, `Nothing to append, <b>tail stays put</b>. ${go[1]}`], { walk: d, dummy: d + 1, first, tail, node, fresh: [before, ...added], lines: [5, 6, ...(T[node].l !== undefined ? [7] : []), 8, ...(T[node].r !== undefined ? [9] : []), 10] });
        node = nx;
      }
      push(2, first === undefined ? ["Danh sách rỗng: dừng", "The list is empty: stop"] : ["Xuống một tầng", "Down one level"], first === undefined ? ["Không nút nào có con, <b>dummy.next = null</b>. Vậy là hết cây.", "No node had a child, so <b>dummy.next = null</b>. The tree ends here."] : [`<b>dummy.next = ${name(first)}</b> là đầu tầng dưới. Đi tiếp từ đó.`, `<b>dummy.next = ${name(first)}</b> is where the level below starts. Go on from there.`], { walk: first === undefined ? d : d + 1, dummy: d + 1, first, tail, lines: first === undefined ? [11, 1] : [11] });
      level = first;
    }
    if (JSON.stringify(links) !== JSON.stringify(want)) throw new Error("links differ from the neighbours in each level");

    const answer = [];
    for (let k = 0; k < n; k++) if (!k || T[k].d !== T[k - 1].d) { for (let j = k; j !== undefined; j = links[j]) answer.push(T[j].v); answer.push("#"); }
    const count = Object.keys(links).length;
    push(3, ["Xong", "Done"], n ? [count ? `Đã nối <b>${count}</b> cặp hàng xóm. Trả về gốc.` : "Không có cặp hàng xóm nào. Trả về gốc.", count ? `<b>${count}</b> pair${count === 1 ? "" : "s"} of neighbours linked. Return the root.` : "There were no neighbours to link. Return the root."] : ["Trả về null.", "Return null."], { lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút được đi qua một lần và gắn nhiều nhất một lần: thời gian <b>O(n)</b>. Mỗi tầng chỉ thêm một nút giả: bộ nhớ thêm <b>O(1)</b>.", "Each node is walked once and appended at most once: <b>O(n)</b> time. One dummy node at a time: <b>O(1)</b> extra memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi hình dạng lộn xộn, đừng liệt kê trường hợp: hãy <b>gắn dần vào đuôi</b> một danh sách. Nút giả xoá luôn trường hợp danh sách còn rỗng.", "When the shape is irregular, do not list cases: <b>append to a tail</b>. The dummy node removes the special case of an empty list."]);
    return { T, answer, steps };
  },

  draw(st, g, { T }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), top = 48, name = (k) => String(T[k].v).replace("-", "−");
    if (!n) return g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    const dw = 58, gap = 12, pitch = Math.min(92, (W - dw - gap - 8) / Math.max(3, n)), d = Math.min(46, pitch * .86), lh = 78;
    const all = dw + gap + Math.max(3, n) * pitch, x0 = (W - all) / 2, DX = x0 + dw / 2, X = (k) => x0 + dw + gap + (T[k].x + .5 + (Math.max(3, n) - n) / 2) * pitch, Y = (k) => top + T[k].d * lh, YD = top + st.dummy * lh;
    if (st.walk !== undefined) g.box("band", W / 2, top + st.walk * lh, all + 6, d + 12, { layer: 0, c: "g0", fill: "tint", dash: true, r: 12 });
    T.forEach((t, k) => { if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), st.node === t.p ? { c: "red", w: 3.5 } : { c: "soft", w: 1.3 }); });
    const fresh = (a, b) => st.fresh?.some((k, i) => k === a && st.fresh[i + 1] === b);
    for (const [a, b] of Object.entries(st.links)) g.line("x" + a, X(a) + d / 2 + 1, Y(a), X(b) - d / 2 - 2, Y(b), { layer: 1, arrow: true, c: "g1", w: fresh(+a, b) ? 4 : 2.5 });
    if (st.dummy !== undefined) {
      if (st.first !== undefined) g.line("xD", DX + dw / 2 + 1, YD, X(st.first) - d / 2 - 2, YD, { layer: 1, arrow: true, c: "g1", w: fresh("D", st.first) ? 4 : 2.5 });
      g.box("dummy", DX, YD, dw, 28, { layer: 2, t: "dummy", size: 14, c: "g3", dash: true });
    }
    T.forEach((t, k) => {
      const on = st.node === k, gap = st.gap?.includes(k);
      g.box("n" + k, X(k), Y(k), d, d, { layer: 2, r: d / 2, t: name(k), size: Math.min(20, Math.max(13, d * .46)), c: on ? "g0" : gap ? "red" : "soft", fill: on ? "solid" : gap ? "tint" : "pane", on: gap, pop: on });
    });
    if (st.gap) g.line("gap", X(st.gap[0]) + d / 2 + 3, Y(st.gap[0]), X(st.gap[1]) - d / 2 - 3, Y(st.gap[1]), { layer: 1, c: "red", dash: true, w: 2.5 });
    if (st.node !== undefined) g.box("node", X(st.node), Y(st.node) - d / 2 - 15, 44, 19, { t: "node", size: 14, c: "g0", ink: "g0", layer: 2, r: 9 });
    if (st.tail !== undefined) { const D = st.tail === "D"; g.box("tail", D ? DX : X(st.tail), D ? YD + 25 : Y(st.tail) + d / 2 + 13, 34, 19, { t: "tail", size: 14, c: "g3", ink: "g3", layer: 2, r: 9 }); }
    g.text("cap", W / 2, top + (deep + 1) * lh + 48, st.walk !== undefined ? ["dải xanh: tầng đang đi qua bằng next", "blue band: the level walked through next"] : "", { size: 14, c: "g0" });
  },
};
