const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 297, Serialize and Deserialize Binary Tree. A queue walks the tree level by level and writes a string with # for every missing child, then the same string grows the tree back two tokens at a time. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a level order traversal visualizer.",
  limit: 400,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 3, 8, null, 4, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 2, 3, null, null, 4, 5] },
    skew: { name: ["Cây lệch", "Lopsided tree"], input: [1, null, 2, 6, null, null, -4] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 4), root = { v: 1, d: 1 }, open = [[root, "l"], [root, "r"]], value = () => Math.floor(Math.random() * 40) - 9;
    root.v = value();
    for (let i = 1; i < n; i++) {
      const [p, side] = open.splice(Math.floor(Math.random() * open.length), 1)[0], x = p[side] = { v: value(), d: p.d + 1 };
      if (x.d < 4) open.push([x, "l"], [x, "r"]);
    }
    const out = [], queue = [root];
    while (queue.length) { const x = queue.shift(); out.push(x ? x.v : null); if (x) queue.push(x.l, x.r); }
    while (out[out.length - 1] === null) out.pop();
    return out;
  },
  // The scene's input is the tree in LeetCode's level-order form.
  input: ([, args]) => args[1][0],
  expected: (c) => c.output[3],
  code: [
    ['def serialize(root):    # cây rỗng thì trả về ""', 'def serialize(root):    # an empty tree gives ""'],
    "    out, queue = [], deque([root])",
    "    while queue:",
    "        node = queue.popleft()",
    '        if node is None: out.append("#"); continue',
    "        out.append(str(node.val)); queue += [node.left, node.right]",
    '    return ",".join(out)',
    ['def deserialize(data):    # make("#") trả về None', 'def deserialize(data):    # make("#") returns None'],
    '    tokens = data.split(","); root = make(tokens[0])',
    "    queue = deque([root]); i = 1",
    "    while queue:",
    "        node = queue.popleft()",
    "        node.left, node.right = make(tokens[i]), make(tokens[i + 1])",
    "        queue += [x for x in (node.left, node.right) if x]; i += 2",
  ],

  record(list) {
    // Slot k is the k-th token of the string: a node, or a missing child (v = null). up is the parent's slot.
    const build = (values) => {
      const slots = [{ v: values.length ? values[0] : null, up: null }];
      let at = 1;
      for (let k = 0; k < slots.length; k++) if (slots[k].v !== null) for (const side of ["l", "r"]) { slots[k][side] = slots.length; slots.push({ v: values[at++] ?? null, up: k }); }
      return slots;
    };
    const slots = build(list), n = slots.filter((s) => s.v !== null).length, steps = [], show = (k) => slots[k].v === null ? "#" : String(slots[k].v);
    const nodes = [...slots.keys()].filter((k) => slots[k].v !== null), names = (ks) => ks.map(show).join(", ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, tree: nodes, tokens: 0, queue: [], ...extra });

    // Another tree with the same values in level order: a full one, or the full one with its last node moved.
    const values = nodes.map((k) => slots[k].v), plain = (tree) => tree.filter((s) => s.v !== null).map((s) => s.v);
    let other = build(values);
    const key = (tree) => tree.map((s) => s.v === null ? "#" : s.v).join();
    if (n > 1 && key(other) === key(slots)) other = n === 2 ? build([values[0], null, values[1]]) : build([...values.slice(0, -1), ...Array(2 * (n - 2) + 1 - (n - 1)).fill(null), values[n - 1]]);
    if (n > 1 && (key(other) === key(slots) || plain(other).join() !== values.join())) throw new Error("the counterexample is wrong");

    push(0, ["Gửi một cái cây qua một chuỗi", "Send a tree as a string"], [`<b>serialize</b> biến cây thành chuỗi. <b>deserialize</b> chỉ nhìn chuỗi đó mà dựng lại đúng cây cũ. Cây này có ${n} nút.`, `<b>serialize</b> turns the tree into a string. <b>deserialize</b> sees only that string and must rebuild the same tree. This tree has ${n} node${n === 1 ? "" : "s"}.`]);
    push(0, ["Tự chọn cách viết", "The format is up to us"], ["Viết chuỗi kiểu nào cũng được, miễn là đọc lại ra <b>đúng giá trị và đúng hình dạng</b>: ai là con trái, ai là con phải.", "Any format is fine, as long as reading it back gives <b>the same values and the same shape</b>: who is a left child, who is a right child."]);

    push(1, ["Chỉ ghi các giá trị?", "Write only the values?"], n ? [`Đọc từng tầng, trái sang phải, ta được <b>${values.join(", ")}</b>. Trông có vẻ đủ.`, `Read level by level, left to right: <b>${values.join(", ")}</b>. That looks like enough.`] : ["Cây rỗng thì không có giá trị nào để ghi. Với cây có nút, cách này có vẻ đủ.", "An empty tree has no values to write. For a tree with nodes, this looks like enough."], { list: true });
    if (n > 1) push(1, ["Hai cây khác nhau, cùng một dãy", "Two trees, one list"], [`Cả hai cây đều cho dãy <b>${values.join(", ")}</b>. Người nhận <b>không thể biết</b> phải dựng cây nào.`, `Both trees give the list <b>${values.join(", ")}</b>. The receiver <b>cannot tell</b> which one to build.`], { list: true, twin: true });
    else push(1, ["Từ hai nút trở lên là mơ hồ", "Two nodes already confuse it"], ["Dãy <b>1, 2</b> có thể là 2 nằm bên trái của 1, cũng có thể nằm bên phải. Người nhận không thể biết.", "The list <b>1, 2</b> may mean 2 on the left of 1, or on the right. The receiver cannot tell."], { list: true });

    // serialize
    push(2, ["Ghi cả những chỗ trống", "Write the empty places too"], ["Chỗ nào thiếu con thì ghi dấu <b>#</b>. Khi đó mỗi nút luôn có <b>đúng hai</b> mục con trong chuỗi, nên hình dạng không còn mơ hồ.", "Write <b>#</b> wherever a child is missing. Then every node has <b>exactly two</b> child entries in the string, and the shape is no longer in doubt."], { holes: true });
    let head = 0, tokens = 0;
    const now = (extra) => ({ holes: true, side: 1, tokens, ...extra }), range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
    if (n) {
      let tail = 1;
      push(2, ["serialize: gốc vào hàng đợi", "serialize: the root joins the queue"], ["Hàng đợi giúp ta đi <b>từng tầng một</b>: lấy ở đầu hàng, thêm con vào cuối hàng.", "A queue walks the tree <b>one level at a time</b>: take from its front, add children at its back."], now({ queue: [0], lines: [0, 1] }));
      while (head < tail) {
        const k = head;
        if (slots[k].v !== null) {
          head++; tokens++; tail += 2;
          push(2, [`Ghi ${show(k)}`, `Write ${show(k)}`], [`Lấy ${show(k)} ra khỏi hàng, ghi vào chuỗi. Hai con <b>${show(slots[k].l)}</b> và <b>${show(slots[k].r)}</b> vào cuối hàng${slots[slots[k].l].v === null || slots[slots[k].r].v === null ? ", kể cả chỗ trống" : ""}.`, `Take ${show(k)} from the queue and write it. Its children <b>${show(slots[k].l)}</b> and <b>${show(slots[k].r)}</b> join the back${slots[slots[k].l].v === null || slots[slots[k].r].v === null ? ", empty places included" : ""}.`], now({ now: [k], fresh: [k], queue: range(head, tail), lines: [2, 3, 5] }));
        } else {
          while (head < tail && slots[head].v === null) head++;
          tokens = head;
          const c = head - k;
          push(2, c > 1 ? [`Ghi ${c} dấu # liền nhau`, `Write ${c} # in a row`] : ["Ghi một dấu #", "Write one #"], [`${c > 1 ? `${c} mục đầu hàng đều là chỗ trống` : "Đầu hàng là một chỗ trống"}. Ghi # và <b>không thêm gì</b> vào hàng, vì chỗ trống không có con.`, `${c > 1 ? `The next ${c} entries are empty places` : "The next entry is an empty place"}. Write # and <b>add nothing</b> to the queue, since an empty place has no children.`], now({ now: range(k, head), fresh: range(k, head), queue: range(head, tail), lines: [2, 3, 4] }));
        }
      }
    }
    const data = n ? slots.map((_, k) => show(k)).join(",") : "";
    push(2, ["Chuỗi đã xong", "The string is ready"], n ? [`<b>${data}</b>. ${n} nút và ${n + 1} chỗ trống. Từ đây hãy <b>quên cây gốc đi</b>, chỉ còn chuỗi này.`, `<b>${data}</b>. That is ${n} node${n === 1 ? "" : "s"} and ${n + 1} empty places. From here on, <b>forget the tree</b>: only the string is left.`] : ["Cây rỗng cho chuỗi rỗng.", "An empty tree gives an empty string."], now({ lines: [6] }));

    // deserialize, from the string alone
    const parts = data ? data.split(",") : [], made = [];
    const back = (extra) => ({ holes: true, side: 2, tokens, tree: [...made], ...extra });
    let answer = [];
    if (n) {
      const root = { v: Number(parts[0]), k: 0 }, queue = [root];
      let i = 1;
      made.push(0);
      push(2, [`deserialize: dựng gốc ${root.v}`, `deserialize: build the root ${root.v}`], ["Mục đầu tiên của chuỗi là gốc. Hàng đợi giữ những nút <b>chưa biết hai con</b> của mình.", "The first token is the root. The queue keeps the nodes that <b>do not know their children</b> yet."], back({ fresh: [0], queue: [0], ptr: 1, lines: [7, 8, 9] }));
      while (queue.length) {
        const x = queue.shift(), pair = [i, i + 1], kids = pair.map((p) => parts[p] === "#" ? null : { v: Number(parts[p]), k: p });
        [x.l, x.r] = kids;
        queue.push(...kids.filter(Boolean)); made.push(...pair); i += 2;
        const [a, b] = pair.map((p) => parts[p]), none = !kids[0] && !kids[1];
        push(2, [`Hai mục kế là con của ${x.v}`, `The next two are ${x.v}'s children`], none
          ? [`Đọc <b>#</b> và <b>#</b>: ${x.v} là nút lá, không có con. Không nút nào vào hàng.`, `Read <b>#</b> and <b>#</b>: ${x.v} is a leaf with no children. Nothing joins the queue.`]
          : [`Đọc <b>${a}</b> cho bên trái và <b>${b}</b> cho bên phải. ${kids[0] && kids[1] ? "Hai nút mới" : "Nút mới"} vào cuối hàng để chờ con của mình.`, `Read <b>${a}</b> for the left and <b>${b}</b> for the right. The new node${kids[0] && kids[1] ? "s join" : " joins"} the back of the queue to wait for children.`],
          back({ now: [x.k], fresh: pair, queue: queue.map((q) => q.k), ptr: i, lines: [10, 11, 12, 13] }));
      }
      if (i !== parts.length) throw new Error("tokens left over");
      const line = [root];
      for (let j = 0; j < line.length; j++) if (line[j]) line.push(line[j].l, line[j].r);
      answer = line.map((x) => x ? x.v : null);
      while (answer[answer.length - 1] === null) answer.pop();
    } else push(2, ["Đọc lại chuỗi rỗng", "Read the empty string back"], ["Chuỗi rỗng thì trả về cây rỗng ngay, không cần hàng đợi.", "An empty string returns an empty tree at once, with no queue."], back({ lines: [7] }));
    if (key(build(answer)) !== key(slots)) throw new Error("the rebuilt tree differs");

    const look = back({});
    push(3, ["Y hệt cây ban đầu", "Exactly the original tree"], n ? [`Cây dựng lại có đủ ${n} nút, đúng giá trị và đúng chỗ. Chuỗi dùng hết, không thừa mục nào.`, `The rebuilt tree has ${n === 1 ? "its one node" : `all ${n} nodes`}, with the right values in the right places. The string is used up, nothing left over.`] : ["Cây rỗng đi, cây rỗng về.", "An empty tree went in, an empty tree came out."], look);
    push(3, ["Chi phí", "Cost"], [`Cây n nút cho chuỗi 2n + 1 mục (cây rỗng thì chuỗi rỗng). Mỗi mục được xử lý một lần ở mỗi chiều: <b>O(n)</b> thời gian và bộ nhớ.`, `A tree of n nodes gives 2n + 1 tokens (an empty tree gives an empty string). Each is handled once in each direction: <b>O(n)</b> time and memory.`], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn ghi lại một hình dạng, hãy <b>ghi cả những chỗ trống</b>. Lúc đọc dùng đúng thứ tự như lúc ghi, thì mỗi mục tự tìm được chỗ của mình.", "To record a shape, <b>record its empty places too</b>. Read in the same order as you wrote, and every token finds its own place."], look);
    return { n, slots, other, values, answer, steps };
  },

  draw(s, g, { n, slots, other, values }) {
    const { W } = g, phone = W < 500, two = W >= 640;
    // Column of every slot = its place in an in-order walk, so nothing ever overlaps.
    const place = (tree, holes) => {
      const col = {}, depth = {};
      let c = 0, deep = 0;
      const walk = (k, d) => { const x = tree[k]; if (x.v === null && !holes) return; if (x.v !== null) walk(x.l, d + 1); col[k] = c++; depth[k] = d; deep = Math.max(deep, d); if (x.v !== null) walk(x.r, d + 1); };
      walk(0, 0);
      return { col, depth, cols: c, deep };
    };
    const full = place(slots, true), extra = place(other, false), rows = Math.max(full.deep, extra.deep) + 1;
    const d = phone ? 34 : 40, rowH = Math.min(phone ? 45 : 56, 250 / rows + 8), top = 50, treeH = (rows - 1) * rowH;
    const paintTree = (id, tree, p, cx, w, o) => {
      const pitch = Math.min(phone ? 30 : 34, (w - d) / Math.max(1, p.cols - 1)), X = (k) => cx + (p.col[k] - (p.cols - 1) / 2) * pitch, Y = (k) => top + p.depth[k] * rowH;
      for (const k of o.show) {
        const x = tree[k], hole = x.v === null;
        if (hole && !o.holes) continue;
        const now = o.now?.includes(k), fresh = o.fresh?.includes(k), c = now ? "red" : hole ? "g1" : o.c;
        if (x.up !== null) g.line(`${id}e${k}`, X(x.up), Y(x.up), X(k), Y(k), { c: hole ? "g1" : "soft", w: 2, dash: hole });
        const size = hole ? 21 : d;
        g.box(`${id}n${k}`, X(k), Y(k), size, size, { t: hole ? "#" : x.v, size: hole ? 14 : 17, r: hole ? 4 : d / 2, c, fill: "tint", on: now || fresh, layer: 1, from: o.from?.(k) });
      }
      return [X, Y];
    };
    const all = [...slots.keys()], half = W / 2;

    // Tokens of the string, wrapped to two lines on a phone.
    const ty = top + treeH + d / 2 + (phone ? 40 : 52), per = phone && slots.length > 11 ? Math.ceil(slots.length / 2) : slots.length, tp = Math.min(44, (W - 4) / Math.max(per, 1)), tc = tp - 4, th = phone ? 28 : 34;
    const tx = (k) => W / 2 + ((k % per) - (Math.min(per, slots.length) - 1) / 2) * tp, tY = (k) => ty + Math.floor(k / per) * (th + 6), lines = Math.ceil(slots.length / per);

    if (s.twin) {
      const a = place(slots, false), w = Math.min(half, 420) - 10;
      g.text("ta", half - Math.min(half, 420) / 2, 11, ["Cây của ta", "Our tree"], { c: "g0", bold: true });
      g.text("tb", half + Math.min(half, 420) / 2, 11, ["Một cây khác", "Another tree"], { c: "g3", bold: true });
      paintTree("A", slots, a, half - Math.min(half, 420) / 2, w, { show: all, c: "g0" });
      paintTree("B", other, extra, half + Math.min(half, 420) / 2, w, { show: [...other.keys()], c: "g3" });
      g.line("split", half, 4, half, top + treeH + 20, { c: "line", w: 1 });
    } else {
      // Desktop shows the original and the rebuilt tree side by side; a phone shows the one at work.
      const pair = two && s.side, gap = Math.min(W / 2, 480), left = pair ? half - gap / 2 : half, right = pair ? half + gap / 2 : half, w = pair ? gap - 20 : W - 6;
      if (s.side !== 2 || two) {
        g.text("ta", left, 11, s.side === 2 ? ["Cây gốc (người nhận không thấy)", "Original (the receiver cannot see it)"] : ["Cây gốc", "Original tree"], { c: "g0", bold: true, size: 14 });
        if (n) paintTree("A", slots, full, left, w, { show: all, holes: s.holes, c: "g0", now: s.side === 1 ? s.now : undefined });
        else g.text("empty", left, top, ["cây rỗng", "empty tree"]);
        if (pair && s.side === 2) g.box("veil", left, top + treeH / 2 + 2, gap - 14, treeH + d + 16, { c: "line", fill: "solid", dim: .45, edge: 0, layer: 1, r: 10 });
      }
      if (s.side === 2 || pair) {
        g.text("tb", right, 11, ["Cây dựng lại", "Rebuilt tree"], { c: "g2", bold: true, size: 14 });
        if (s.side === 2 && n) paintTree("R", slots, full, right, w, { show: s.tree, holes: true, c: "g2", now: s.now, fresh: s.fresh, from: (k) => [tx(k), tY(k)] });
        else g.text("wait", right, top, s.side === 2 ? ["cây rỗng", "empty tree"] : ["chưa có gì", "nothing yet"], { size: 14 });
      }
    }

    const listed = s.list ? values.length : s.tokens;
    if (s.list || s.side) g.text("ts", W / 2, ty - th / 2 - 14, s.list ? ["Dãy giá trị theo từng tầng", "Values, level by level"] : ["Chuỗi", "String"], { size: 14, bold: true });
    if (s.list) values.forEach((v, i) => g.box("v" + i, W / 2 + (i - (n - 1) / 2) * 44, ty, 38, th, { t: v, size: 16, c: "g0" }));
    else for (let k = 0; k < listed; k++) {
      const fresh = s.fresh?.includes(k), used = s.side === 2 && s.ptr && k < s.ptr && !fresh;
      g.box("t" + k, tx(k), tY(k), tc, th, { t: slots[k].v === null ? "#" : slots[k].v, size: phone ? 14 : 16, c: fresh ? "red" : slots[k].v === null ? "g1" : "g0", fill: fresh ? "tint" : "pane", on: fresh, dim: used && .45 });
    }
    // The queue; the item just taken stands in front of it.
    const qy = ty + (lines - 1) * (th + 6) + th / 2 + (phone ? 26 : 34), qc = phone ? 28 : 34, lab = phone ? 74 : 92, qn = 1 + (n + 1), q0 = W / 2 - (lab + Math.min(qn, 8) * (qc + 4)) / 2;
    if (s.side && s.part === 2 && (s.queue.length || s.now)) {
      g.text("ql", q0, qy, ["Hàng đợi:", "Queue:"], { a: "start", size: 14, bold: true });
      if (!s.queue.length) g.text("qe", q0 + lab, qy, ["rỗng", "empty"], { a: "start", size: 14 });
      s.queue.forEach((k, i) => g.box("q" + k, q0 + lab + i * (qc + 4) + qc / 2, qy, qc, qc, { t: slots[k].v === null ? "#" : slots[k].v, size: 14, r: slots[k].v === null ? 4 : qc / 2, c: slots[k].v === null ? "g1" : "g3", fill: "tint" }));
    }
    g.text("floor", 0, qy + qc / 2 - 8, "");
  },
};
