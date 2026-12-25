const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 572, Subtree of Another Tree. Every node with the right value is tried as the top of a copy, and the two trees are compared pair by pair. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a tree matching visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 5, 1, 2], [4, 1, 2]] },
    extra: { name: ["Thừa một nút", "One node too many"], input: [[3, 4, 5, 1, 2, null, null, null, null, 0], [4, 1, 2]] },
    again: { name: ["Thử nhiều lần", "Several tries"], input: [[4, 4, null, 4, null, 4, 5], [4, 4, 5]] },
  },
  random() {
    let count = 0;
    const f = (n) => 1 + Math.floor(Math.random() * n), grow = (d, cap, odds) => d < 4 && count < cap && Math.random() < odds[d] ? (count++, [f(3), grow(d + 1, cap, odds), grow(d + 1, cap, odds)]) : null;
    const flat = (root) => { const out = [], q = [root]; while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); } while (out[out.length - 1] === null) out.pop(); return out; };
    const big = grow(0, 8, [1, .95, .7, .4]), all = [], walk = (x) => { if (x) { all.push(x); walk(x[1]); walk(x[2]); } };
    walk(big);
    count = 0;
    return [flat(big), flat(Math.random() < .6 ? all[f(all.length) - 1] : grow(0, 3, [1, .7, .3, 0]))];
  },
  code: [
    "def same(a, b):",
    "    stack = [(a, b)]",
    "    while stack:",
    "        x, y = stack.pop()",
    "        if x is None and y is None: continue",
    "        if x is None or y is None or x.val != y.val: return False",
    "        stack += [(x.left, y.left), (x.right, y.right)]",
    "    return True",
    "stack = [root]",
    "while stack:",
    "    node = stack.pop()",
    "    if node is None: continue",
    "    if node.val == subRoot.val and same(node, subRoot): return True",
    "    stack += [node.left, node.right]",
    "return False",
  ],

  record([one, two]) {
    const build = (list) => {
      const T = [{ v: list[0], p: -1, d: 0 }];
      for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); } k++; }
      let col = 0;
      const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = col++; walk(T[k].r); };
      walk(0);
      return T;
    };
    const A = build(one), B = build(two), steps = [], show = (v) => String(v).replace("-", "−"), text = (T, k) => k === undefined ? "#" : `(${T[k].v} ${text(T, T[k].l)} ${text(T, T[k].r)})`;
    // Reference answer: write every subtree out as text and compare the texts.
    const spot = A.findIndex((_, k) => text(A, k) === text(B, 0)), plain = spot >= 0, tried = [], under = (T, k) => k === undefined ? [] : [k, ...under(T, T[k].l), ...under(T, T[k].r)];
    const push = (part, title, words, extra = {}) => steps.push({ part, title, text: words, tried: [...tried], ...extra }), rv = B[0].v, cands = A.filter((t) => t.v === rv).length;

    push(0, ["Cây nhỏ có nằm trong cây lớn không?", "Is the small tree inside the big one?"], ["Phải có một nút của cây lớn mà <b>toàn bộ phần bên dưới</b> giống hệt cây nhỏ, không thừa, không thiếu.", "Some node of the big tree must have <b>everything below it</b> identical to the small tree, nothing more, nothing less."]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? [`Phần bên dưới một nút ${show(rv)} khớp hoàn toàn.`, `Everything under one node ${show(rv)} matches exactly.`] : ["Không nút nào có phần bên dưới khớp hoàn toàn.", "No node has a perfect match below it."], { okA: plain ? under(A, spot) : [], okB: plain ? under(B, 0) : [] });
    push(1, ["Chỉ cần thấy cây nhỏ ở đâu đó bên trong?", "Just spot the small shape somewhere inside?"], ["Chưa đủ. Nếu bên dưới còn <b>thừa một nút</b>, đó không phải cây con.", "Not enough. If <b>one extra node</b> hangs below, it is not a subtree."]);
    push(1, ["Chỉ thử những nút cùng giá trị", "Only try nodes with the same value"], [`Gốc cây nhỏ là <b>${show(rv)}</b>. Trong cây lớn có ${cands} nút như vậy. Ở mỗi nút, so <b>từng cặp nút</b>.`, `The small root is <b>${show(rv)}</b>. The big tree has ${cands} such node${cands === 1 ? "" : "s"}. At each one, compare <b>pair by pair</b>.`], { marks: true });

    push(2, ["Bắt đầu từ gốc cây lớn", "Start at the big tree's root"], ["Đi qua lần lượt từng nút.", "Visit the nodes one after another."], { lines: [8] });
    const stack = [0];
    let answer = false, okA = [], okB = [];
    while (stack.length && !answer) {
      const k = stack.pop();
      if (k === undefined) continue;
      if (A[k].v !== rv) push(2, [`Nút ${show(A[k].v)}: khác ${show(rv)}`, `Node ${show(A[k].v)}: not ${show(rv)}`], ["Không thể là gốc của bản sao. Bỏ qua.", "It cannot be the top of a copy. Skip it."], { now: k, lines: [9, 10, 12, 13] });
      else {
        okA = []; okB = [];
        push(2, [`Nút ${show(A[k].v)}: cùng giá trị, thử so`, `Node ${show(A[k].v)}: same value, compare`], ["Đặt cây nhỏ lên đây và so từng cặp.", "Lay the small tree here and compare pair by pair."], { now: k, start: k, lines: [9, 10, 12, 0, 1] });
        const pairs = [[k, 0, null]];
        let ok = true;
        while (pairs.length) {
          const [x, y, side] = pairs.pop();
          if (x === undefined && y === undefined) continue;
          if (x === undefined || y === undefined || A[x].v !== B[y].v) {
            ok = false;
            const why = x === undefined ? [`Cây lớn <b>thiếu</b> nút ${show(B[y].v)}. Không khớp.`, `The big tree <b>lacks</b> node ${show(B[y].v)}. No match.`] : y === undefined ? [`Cây lớn <b>thừa</b> nút ${show(A[x].v)}. Không khớp.`, `The big tree has <b>an extra</b> node ${show(A[x].v)}. No match.`] : [`${show(A[x].v)} ≠ ${show(B[y].v)}. Không khớp.`, `${show(A[x].v)} ≠ ${show(B[y].v)}. No match.`];
            push(2, ["Lệch nhau", "They differ"], why, { start: k, badA: x, badB: y, okA: [...okA], okB: [...okB], lines: [3, 5] });
            break;
          }
          okA.push(x); okB.push(y);
          push(2, side === null ? [`Hai gốc: ${show(A[x].v)} = ${show(B[y].v)}`, `Both tops: ${show(A[x].v)} = ${show(B[y].v)}`] : [`Con ${side ? "phải" : "trái"}: ${show(A[x].v)} = ${show(B[y].v)}`, `${side ? "Right" : "Left"} child: ${show(A[x].v)} = ${show(B[y].v)}`], ["Khớp. Xét tiếp các con của cặp này.", "They match. Go on to this pair's children."], { start: k, atA: x, atB: y, okA: [...okA], okB: [...okB], lines: [3, 4, 6] });
          pairs.push([A[x].l, B[y].l, 0], [A[x].r, B[y].r, 1]);
        }
        if (ok) { answer = true; push(2, ["Không còn cặp nào: khớp hết", "No pairs left: all match"], ["Tìm thấy cây con.", "The subtree is found."], { start: k, okA: [...okA], okB: [...okB], lines: [7, 12] }); break; }
      }
      tried.push(k);
      stack.push(A[k].l, A[k].r);
    }
    if (answer !== plain) throw new Error("recorded run differs from comparing texts");

    const end = answer ? { okA, okB } : { okA: [], okB: [] };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [answer ? 12 : 14] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút có thể phải so cả cây nhỏ: thời gian <b>O(m · n)</b> khi tệ nhất. Bộ nhớ theo ngăn xếp: <b>O(m + n)</b> là đủ.", "Each node may compare the whole small tree: <b>O(m · n)</b> time at worst. The stacks need at most <b>O(m + n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tách làm hai việc: <b>đi tìm chỗ bắt đầu</b>, và <b>so hai cây giống nhau</b> (chính là bài 100).", "Split it in two: <b>find a starting place</b>, and <b>check two trees are the same</b> (exactly problem 100)."], end);
    return { A, B, answer, steps };
  },

  draw(st, g, { A, B }) {
    const { W } = g, gap = W < 500 ? 26 : 80, cols = A.length + B.length, pitch = Math.min(66, (W - 12 - gap) / Math.max(cols, 5)), d = Math.min(42, pitch * 1.25), lh = 66, top = 58, wide = cols * pitch + gap, left = W / 2 - wide / 2 + pitch / 2, show = (v) => String(v).replace("-", "−"), deep = Math.max(...A.map((t) => t.d), ...B.map((t) => t.d));
    const okA = st.okA ?? [], okB = st.okB ?? [];
    [["a", A, left, okA, st.atA, st.badA, "g0"], ["b", B, left + A.length * pitch + gap, okB, st.atB, st.badB, "g1"]].forEach(([name, T, x0, ok, at, bad, col]) => {
      const X = (k) => x0 + T[k].x * pitch, Y = (k) => top + T[k].d * lh, big = name === "a";
      g.text("l" + name, Math.max(34, Math.min(W - 38, x0 + (T.length - 1) * pitch / 2)), 12, big ? ["cây lớn", "big tree"] : ["cây nhỏ", "small tree"], { size: 15, c: col });
      T.forEach((t, k) => {
        const good = ok.includes(k), wrong = bad === k, now = at === k || wrong || big && st.now === k, mark = st.marks && (big ? t.v === B[0].v : k === 0), s = show(t.v);
        if (t.p >= 0) g.line(name + "e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: good && ok.includes(t.p) ? 4 : 2, c: good && ok.includes(t.p) ? "g2" : "line" });
        g.box(name + k, X(k), Y(k), d, d, { t: s, size: Math.min(19, d * .46, (d - 6) / s.length * 1.7), r: d / 2, layer: 2, c: wrong ? "red" : good ? "g2" : mark ? "g3" : now || st.start === k && big ? col : "soft", fill: wrong || good || mark || now ? "tint" : "pane", on: now, dim: big && st.part === 2 && st.tried.includes(k) && !good && !wrong && !now && .4 });
      });
    });
    g.text("floor", 0, top + deep * lh + d / 2 + 12, "");
  },
};
