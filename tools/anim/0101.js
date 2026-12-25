const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 101, Symmetric Tree. Pairs of nodes that face each other across the mirror line are compared, outer with outer and inner with inner. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary tree mirror visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 3, 4, 4, 3]] },
    shape: { name: ["Lệch hình dạng", "Lopsided shape"], input: [[1, 2, 2, null, 3, null, 3]] },
    value: { name: ["Lệch giá trị", "A different value"], input: [[5, 4, 4, 1, 7, 6, 1]] },
  },
  random() {
    const val = () => 1 + Math.floor(Math.random() * 9), grow = (d) => d < 3 && Math.random() < [1, .95, .7][d] ? [val(), grow(d + 1), grow(d + 1)] : null;
    const flip = (t) => t && Math.random() > .05 ? [Math.random() < .08 ? val() : t[0], flip(t[2]), flip(t[1])] : null, half = grow(1), out = [], q = [[val(), half, flip(half)]];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "if root is None: return True",
    "stack = [(root.left, root.right)]",
    "while stack:",
    "    a, b = stack.pop()",
    "    if a is None and b is None: continue",
    "    if a is None or b is None or a.val != b.val:",
    "        return False",
    "    stack.append((a.left, b.right))",
    "    stack.append((a.right, b.left))",
    "return True",
  ],

  record([list]) {
    // The tree is a map from path ("" is the root, "LR" is left then right) to value; flip gives the facing path.
    const T = {}, order = [];
    if (list.length) { T[""] = list[0]; order.push(""); }
    for (let i = 0, k = 1; k < list.length; i++) for (const s of ["L", "R"]) { if (k < list.length && list[k] !== null) { T[order[i] + s] = list[k]; order.push(order[i] + s); } k++; }
    const flip = (p) => [...p].map((c) => c === "L" ? "R" : "L").join(""), at = (p) => [...p].reduce(([x, s], c) => [x + (c === "L" ? -s : s), s / 2], [.5, .25])[0];
    const all = [...new Set(order.flatMap((p) => [p, flip(p)]))].sort((a, b) => at(a) - at(b)), off = all.filter((p) => T[p] !== T[flip(p)]), plain = !off.length;
    const steps = [], good = [], show = (v) => String(v).replace("-", "−"), push = (part, title, text, extra = {}) => steps.push({ part, title, text, good: [...good], ...extra });

    push(0, ["Cây có đối xứng qua trục giữa?", "Is the tree its own mirror image?"], ["Gấp hình theo <b>đường đứt ở giữa</b>: hai nửa phải trùng khít, cả hình dạng lẫn giá trị.", "Fold the picture along <b>the dashed line</b>: both halves must coincide, in shape and in value."]);
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [order.length ? "Mỗi nút bên trái đều có một nút giống nó ở phía đối diện." : "Cây rỗng được coi là <b>đối xứng</b>.", order.length ? "Every node on the left faces an equal node on the right." : "An empty tree counts as <b>symmetric</b>."] : [`Có <b>${off.length / 2}</b> cặp đối diện không khớp, được tô đỏ.`, `<b>${off.length / 2}</b> facing pair${off.length === 2 ? " does" : "s do"} not agree, shown in red.`], { off });
    push(1, ["Con trái bằng con phải là đủ?", "Is left child = right child enough?"], ["Không. Tại một nút, hai con không cần bằng nhau. Nút phải khớp với nút <b>đối diện nó qua trục giữa</b>, có thể ở rất xa.", "No. The two children of a node need not be equal. A node must match the one <b>facing it across the middle</b>, which may be far away."]);
    push(1, ["Xét từng cặp đối diện", "Look at facing pairs"], ["Cặp (a, b) khớp thì xét tiếp: <b>con ngoài</b> với con ngoài, <b>con trong</b> với con trong.", "If the pair (a, b) agrees, go on with <b>outer child</b> against outer child and <b>inner child</b> against inner child."], { pair: T.L !== undefined && T.R !== undefined ? "L" : undefined, cross: true });

    let answer = true;
    if (!order.length) push(2, ["Không có gốc", "No root"], ["Trả về <b>true</b> ngay.", "Return <b>true</b> right away."], { lines: [0] });
    else {
      good.push("");
      push(2, ["Gốc nằm trên trục giữa", "The root sits on the mirror line"], ["Nó đối diện chính nó, nên luôn khớp. Cặp đầu tiên cần xét là <b>hai con của gốc</b>.", "It faces itself, so it always agrees. The first pair to check is <b>the root's two children</b>."], { lines: [0, 1] });
      const stack = ["L"];
      while (stack.length) {
        const p = stack.pop(), q = flip(p), a = T[p], b = T[q];
        if (a === undefined && b === undefined) continue;
        if (a !== b) {
          answer = false;
          push(2, a === undefined || b === undefined ? ["Một bên trống", "One side is empty"] : [`${show(a)} khác ${show(b)}`, `${show(a)} is not ${show(b)}`], a === undefined || b === undefined ? [`<b>${show(a ?? b)}</b> không có nút nào đối diện. <b>Dừng ngay.</b>`, `Nothing faces <b>${show(a ?? b)}</b>. <b>Stop at once.</b>`] : ["Hai nút đối diện khác giá trị. <b>Dừng ngay.</b>", "The facing nodes hold different values. <b>Stop at once.</b>"], { pair: p, bad: true, lines: [3, 5, 6] });
          break;
        }
        good.push(p, q);
        stack.push(p + "L", p + "R");
        const kids = [p + "L", p + "R", q + "L", q + "R"].some((k) => T[k] !== undefined);
        push(2, [`Cặp ${show(a)} và ${show(b)}: khớp`, `Pair ${show(a)} and ${show(b)}: match`], kids ? ["Cất hai cặp con vào ngăn xếp: <b>ngoài với ngoài</b>, <b>trong với trong</b>.", "Put two child pairs on the stack: <b>outer with outer</b>, <b>inner with inner</b>."] : ["Cả hai đều là lá, không còn cặp con nào.", "Both are leaves, so there are no child pairs."], { pair: p, lines: [2, 3, 7, 8] });
      }
      if (answer) push(2, ["Ngăn xếp đã rỗng", "The stack is empty"], ["Mọi cặp đối diện đều khớp.", "Every facing pair agreed."], { lines: [2, 4] });
    }
    if (answer !== plain) throw new Error("recorded run differs from comparing with the flipped tree");

    const last = steps.find((s) => s.bad), end = last ? { off: [last.pair, flip(last.pair)] } : {};
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [answer ? order.length ? 9 : 0 : 6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút nằm trong đúng một cặp: thời gian <b>O(n)</b>. Ngăn xếp sâu theo cây: bộ nhớ <b>O(h)</b>.", "Every node belongs to one pair: <b>O(n)</b> time. The stack follows the height: <b>O(h)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Giống bài so hai cây, chỉ khác một chỗ: bên này đi <b>trái</b> thì bên kia đi <b>phải</b>.", "It is the same-tree check with one twist: when one side goes <b>left</b>, the other goes <b>right</b>."], end);
    return { T, all, answer, steps };
  },

  draw(st, g, { T, all }) {
    const { W } = g, n = Math.max(1, all.length), pitch = Math.min(82, (W - 6) / Math.max(3, n)), d = Math.min(46, pitch + 2), lh = 74, top = 40, deep = Math.max(0, ...all.map((k) => k.length)), X = (k) => W / 2 + (all.indexOf(k) - (n - 1) / 2) * pitch, Y = (k) => top + k.length * lh, show = (v) => String(v).replace("-", "−");
    const flip = (p) => [...p].map((c) => c === "L" ? "R" : "L").join(""), low = top + deep * lh + d / 2 + 10;
    if (!all.length) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    else g.line("axis", W / 2, top + d / 2 + 4, W / 2, Math.max(low, top + d / 2 + 24), { layer: 0, dash: true, c: "g3", w: 2 });
    const mates = st.pair === undefined ? [] : [st.pair, flip(st.pair)];
    all.forEach((k) => {
      const has = T[k] !== undefined, now = mates.includes(k), bad = st.off?.includes(k) || st.bad && now, ok = st.good.includes(k), col = bad ? "red" : ok ? "g2" : now ? "g0" : "soft";
      if (!has && !bad) return;
      const up = k.slice(0, -1);
      if (k && T[up] !== undefined) g.line("l" + k, X(up), Y(up), X(k), Y(k), { layer: 1, w: 2, c: ok ? "g2" : "line", dash: !has });
      g.box("n" + k, X(k), Y(k), d, d, { t: has ? show(T[k]) : "", size: Math.min(20, d * .46, has ? (d - 5) / show(T[k]).length * 1.7 : 20), r: d / 2, layer: 2, c: col, fill: has && col !== "soft" ? "tint" : "pane", dash: !has, on: now || bad, pop: now });
    });
    if (mates.length && !st.cross) g.line("face", X(mates[0]) + d / 2 + 3, Y(mates[0]), X(mates[1]) - d / 2 - 3, Y(mates[1]), { layer: 0, bend: X(mates[1]) - X(mates[0]) > pitch * 2.5 ? -22 : 0, c: st.bad ? "red" : "g2", w: 3 });
    if (st.cross && mates.length) {
      const L = Y("LL");
      if (T.LL !== undefined || T.RR !== undefined) g.line("outer", X("LL"), L + d / 2 + 4, X("RR"), L + d / 2 + 4, { bend: -26, c: "g0", w: 3 });
      if (T.LR !== undefined || T.RL !== undefined) g.line("inner", X("LR"), L + d / 2 + 4, X("RL"), L + d / 2 + 4, { bend: -10, c: "g1", w: 3 });
    }
    g.text("floor", 0, low + 22, "");
  },
};
