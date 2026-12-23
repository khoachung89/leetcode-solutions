const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 124, Binary Tree Maximum Path Sum. Every node of the tree tries to be the highest point of a path, then sends its best one-sided sum up the edge to its parent, while the best path so far stays marked on the tree. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-3, 4, 5, 7, -6, 9, 2, null, null, 3]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[-10, 9, 20, null, null, 15, 7]] },
    minus: { name: ["Toàn số âm", "All negative"], input: [[-2, -1, -3]] },
  },
  random() {
    const v = () => Math.floor(Math.random() * 19) - 7, out = [v()], count = 4 + Math.floor(Math.random() * 5);
    // Level order: each open spot is a node or null; depth stays at 4 levels or fewer.
    let level = 1, made = 1;
    for (let d = 1; d < 4 && level && made < count; d++) {
      let next = 0;
      for (let k = 0; k < level * 2; k++) {
        const yes = made < count && (Math.random() < .7 || (!next && k === level * 2 - 1));
        out.push(yes ? v() : null);
        if (yes) { next++; made++; }
      }
      level = next;
    }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    ["# order: đi từ gốc, cha ghi trước con", "# order: walk from the root, parents first"],
    "gain, best = {}, root.val",
    "for node in reversed(order):",
    ["    # nhánh âm chỉ làm hại: bỏ", "    # a negative branch only hurts: drop it"],
    "    left = max(gain.get(node.left, 0), 0)",
    "    right = max(gain.get(node.right, 0), 0)",
    ["    # đường gập tại node này", "    # the path that bends at this node"],
    "    best = max(best, node.val + left + right)",
    ["    # cha chỉ nối tiếp được một bên", "    # the parent can extend only one side"],
    "    gain[node] = node.val + max(left, right)",
    "return best",
  ],

  record([list]) {
    const steps = [], M = (x) => x < 0 ? "−" + -x : String(x), P = (x) => x < 0 ? `(${M(x)})` : String(x);
    const build = (a) => {
      const T = [{ v: a[0], p: -1, d: 0 }];
      for (let q = 0, k = 1; k < a.length; q++) for (const side of ["l", "r"]) {
        if (k < a.length && a[k] !== null) { T[q][side] = T.length; T.push({ v: a[k], p: q, d: T[q].d + 1 }); }
        k++;
      }
      // In-order column of every node.
      let x = 0, now = 0;
      const stack = [];
      while (stack.length || now !== undefined) {
        while (now !== undefined) { stack.push(now); now = T[now].l; }
        now = stack.pop(); T[now].x = x++; now = T[now].r;
      }
      return T;
    };
    const T = build(list), n = T.length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, T, sent: {}, ...extra });
    const names = (path) => path.map((k) => M(T[k].v));

    // The run, with the chain of nodes behind every number.
    const order = [], stack = [0];
    while (stack.length) { const k = stack.pop(); order.push(k); if (T[k].l !== undefined) stack.push(T[k].l); if (T[k].r !== undefined) stack.push(T[k].r); }
    const gain = {}, chain = {}, log = [];
    let best = T[0].v, bestPath = [0];
    for (const k of order.reverse()) {
      const { v, l, r } = T[k], a = Math.max(gain[l] ?? 0, 0), b = Math.max(gain[r] ?? 0, 0), sum = v + a + b;
      const path = [...a > 0 ? [...chain[l]].reverse() : [], k, ...b > 0 ? chain[r] : []], up = sum > best, was = best;
      if (up || sum === best && k === 0 && n === 1) { best = sum; bestPath = path; }
      gain[k] = v + Math.max(a, b);
      chain[k] = [k, ...Math.max(a, b) > 0 ? chain[a >= b ? l : r] : []];
      if (n <= 60) log.push({ k, a, b, sum, path, up, was, best, bestPath, gain: gain[k], chain: chain[k], sent: { ...gain } });
    }
    // Independent check: walk from every node to every other one.
    if (n <= 60) {
      const near = T.map((t) => [t.p, t.l, t.r].filter((x) => x >= 0));
      let top = -Infinity;
      const walk = (k, from, sum) => { sum += T[k].v; top = Math.max(top, sum); for (const y of near[k]) if (y !== from) walk(y, k, sum); };
      T.forEach((_, k) => walk(k, -1, 0));
      if (top !== best || bestPath.reduce((s, k) => s + T[k].v, 0) !== best) throw new Error("recorded run differs from trying every path");
    }

    push(0, ["Đường nào có tổng lớn nhất?", "Which path has the largest sum?"], ["Một đường đi là chuỗi các node <b>nối liền nhau</b>, mỗi node dùng một lần. Nó bắt đầu và kết thúc ở đâu cũng được, không cần đi qua gốc.", "A path is a chain of <b>connected</b> nodes, each used once. It may start and end anywhere and does not have to pass through the root."]);
    push(0, [`Ở đây tổng lớn nhất là ${M(best)}`, `The largest sum here is ${M(best)}`], [bestPath.length > 1 ? `Đường được tô: ${bestPath.map((k, i) => i ? P(T[k].v) : M(T[k].v)).join(" + ")} = <b>${M(best)}</b>.` : `Đường tốt nhất chỉ gồm <b>một node</b>: ${M(best)}. Đường đi phải có ít nhất một node.`, bestPath.length > 1 ? `The marked path: ${bestPath.map((k, i) => i ? P(T[k].v) : M(T[k].v)).join(" + ")} = <b>${M(best)}</b>.` : `The best path is a <b>single node</b>: ${M(best)}. A path needs at least one node.`], { best: bestPath });

    push(1, ["Thử mọi cặp đầu và cuối?", "Try every pair of ends?"], [`Trong cây, hai đầu xác định đúng một đường. ${n} node cho ${n * (n + 1) / 2} đường. Với 30.000 node là khoảng <b>450 triệu</b> đường, quá nhiều.`, `In a tree, two ends fix exactly one path. ${n} node${n > 1 ? "s give" : " gives"} ${n * (n + 1) / 2} path${n > 1 ? "s" : ""}. For 30,000 nodes it is about <b>450 million</b>, far too many.`]);
    const toy = { T: build([1, 2, null, 3, 4]) };
    push(1, ["Mỗi node báo đường tốt nhất cho cha?", "Report each best path to the parent?"], ["Xét cây nhỏ này: tại node 2, đường tốt nhất là 3 + 2 + 4 = <b>9</b>. Vậy cha cứ cộng thêm 1 thành 10?", "Take this small tree: at node 2 the best path is 3 + 2 + 4 = <b>9</b>. So the parent just adds 1 to get 10?"], { ...toy, best: [2, 1, 3] });
    push(1, ["Không được: đường bị rẽ ba", "No: the path would fork"], ["Node 2 sẽ nối với <b>cả ba</b> node khác, không còn là một đường. Muốn đi tiếp lên cha thì phải bỏ bớt một bên: 1 + 2 + 4 = 7.", "Node 2 would touch <b>all three</b> other nodes, so this is no longer a path. To go on up, one side must be dropped: 1 + 2 + 4 = 7."], { ...toy, fork: [0, 1, 2, 3] });

    push(2, ["Mỗi đường có một điểm cao nhất", "Every path has one highest node"], ["Từ điểm đó, đường đi xuống trái, xuống phải, hoặc cả hai. Vậy mỗi node làm hai việc khác nhau: <b>thử làm điểm cao nhất</b>, và <b>gửi lên cha</b> tổng tốt nhất của một bên.", "From there it goes down left, down right, or both. So each node does two different jobs: <b>try to be the highest node</b>, and <b>send its parent</b> the best one-sided sum."], { top: bestPath.reduce((a, k) => T[k].d < T[a].d ? k : a), best: bestPath });
    push(2, ["Làm từ dưới lên", "Work from the bottom up"], [`Con phải xong trước cha. best bắt đầu bằng giá trị của gốc, ${M(T[0].v)}, không phải 0, để cây toàn số âm vẫn đúng.`, `Children must finish before their parent. best starts at the root's value, ${M(T[0].v)}, not 0, so an all-negative tree still works.`], { best: [0], calc: [{ c: "g0", t: `best <strong>${M(T[0].v)}</strong>` }], lines: [0, 1] });
    for (const s of log) {
      const t = T[s.k], leaf = t.l === undefined && t.r === undefined, before = { ...s.sent };
      delete before[s.k];
      const calc = [{ c: "g0", t: `best <strong>${M(s.best)}</strong>` }], news = s.up ? [`, <b>kỷ lục mới</b> (cũ: ${M(s.was)})`, `, <b>a new best</b> (was ${M(s.was)})`] : [`, không hơn best = ${M(s.was)}`, `, not above best = ${M(s.was)}`];
      const goes = s.k ? s.gain > 0 ? [`Gửi lên cha <b>${M(s.gain)}</b>.`, `Send <b>${M(s.gain)}</b> up to the parent.`] : [`Gửi lên cha <b>${M(s.gain)}</b>. Số này không dương nên cha sẽ coi như 0.`, `Send <b>${M(s.gain)}</b> up. It is not positive, so the parent will count it as 0.`] : null;
      if (leaf) push(2, [`Lá ${M(t.v)}`, `Leaf ${M(t.v)}`], [`Không có con, đường qua nó chỉ là ${M(s.sum)}${news[0]}. ${goes ? goes[0] : "Nó cũng là gốc, nên xong."}`, `No children, so its path is just ${M(s.sum)}${news[1]}. ${goes ? goes[1] : "It is also the root, so we are done."}`], { at: s.k, path: s.path, best: s.bestPath, sent: s.sent, calc, lines: [2, 4, 5, 7, 9] });
      else {
        const part = (c, g, L) => c === undefined ? null : gain[c] < 0 ? L ? `the branch with ${M(gain[c])} is dropped` : `nhánh ${M(gain[c])} bị bỏ` : null, drops = [0, 1].map((L) => [part(t.l, s.a, L), part(t.r, s.b, L)].filter(Boolean).join(L ? " and " : ", "));
        push(2, [`Node ${M(t.v)}: làm điểm cao nhất`, `Node ${M(t.v)} as the highest node`], [`${M(t.v)} + trái ${s.a} + phải ${s.b} = <b>${M(s.sum)}</b>${news[0]}.${drops[0] ? ` Ở đây ${drops[0]} vì chỉ làm tổng nhỏ đi.` : ""}`, `${M(t.v)} + left ${s.a} + right ${s.b} = <b>${M(s.sum)}</b>${news[1]}.${drops[1] ? ` Here ${drops[1]}: it would only lower the sum.` : ""}`], { at: s.k, path: s.path, best: s.bestPath, sent: before, calc, lines: [2, 4, 5, 7] });
        if (s.k) push(2, [`Node ${M(t.v)}: gửi lên cha ${M(s.gain)}`, `Node ${M(t.v)} sends up ${M(s.gain)}`], [`Cha chỉ nối được <b>một bên</b>, nên lấy bên lớn hơn: ${M(t.v)} + max(${s.a}, ${s.b}) = <b>${M(s.gain)}</b>.${s.gain > 0 ? "" : " Không dương, cha sẽ coi như 0."}`, `The parent can extend only <b>one side</b>, so take the larger: ${M(t.v)} + max(${s.a}, ${s.b}) = <b>${M(s.gain)}</b>.${s.gain > 0 ? "" : " Not positive, so the parent will count it as 0."}`], { at: s.k, path: s.chain, best: s.bestPath, sent: s.sent, calc, lines: [8, 9] });
      }
    }
    if (!log.length) push(2, ["Chạy hết cây", "Run through the tree"], ["Mỗi node làm đúng hai việc đó.", "Every node does those two jobs."]);
    const all = { ...gain };
    delete all[0];
    const look = { best: bestPath, sent: n <= 60 ? all : {} };
    push(3, [`Đáp án: ${M(best)}`, `Answer: ${M(best)}`], [bestPath.length > 1 ? `Đường tốt nhất: ${names(bestPath).join(" → ")}, tổng <b>${M(best)}</b>.` : `Đường tốt nhất là một node duy nhất: <b>${M(best)}</b>.`, bestPath.length > 1 ? `The best path: ${names(bestPath).join(" → ")}, with sum <b>${M(best)}</b>.` : `The best path is one single node: <b>${M(best)}</b>.`], { ...look, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi node chỉ xử lý một lần: thời gian <b>O(n)</b>. Bảng gain và thứ tự duyệt tốn bộ nhớ <b>O(n)</b>.", "Each node is handled once: <b>O(n)</b> time. The gain table and the visiting order take <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trên cây, thứ <b>trả về cho cha</b> và thứ <b>ghi vào đáp án</b> có thể khác nhau. Ở đây: trả về một bên, ghi lại cả hai bên.", "On a tree, what you <b>return to the parent</b> and what you <b>record as an answer</b> can differ. Here: return one side, record both."], look);
    return { answer: best, steps };
  },

  draw(st, g) {
    const { W } = g, T = st.T, n = T.length, M = (x) => x < 0 ? "−" + -x : String(x);
    const pitch = Math.min(96, (W - 6) / n), d = Math.min(44, pitch - 2), lh = 74, top = d / 2 + 22, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh;
    const link = (path, a, b) => { const i = path?.indexOf(a) ?? -1; return i >= 0 && (path[i + 1] === b || path[i - 1] === b); };
    const key = n + ":";
    T.forEach((t, k) => {
      const now = st.path?.includes(k), good = st.best?.includes(k), fork = st.fork?.includes(k), at = st.at === k;
      if (t.p >= 0) {
        const hot = link(st.path, k, t.p), kept = link(st.best, k, t.p), off = k in st.sent && st.sent[k] <= 0;
        g.line(key + "e" + k, X(t.p), Y(t.p), X(k), Y(k), { c: hot || fork ? "red" : kept ? "g0" : "line", w: hot || kept || fork ? 5 : 2, dash: off && !hot && !kept });
        if (k in st.sent) {
          const mx = (X(k) + X(t.p)) / 2, my = (Y(k) + Y(t.p)) / 2, v = st.sent[k];
          g.box(key + "s" + k, mx, my, 32, 21, { t: M(v), size: 14, bold: v > 0, c: v > 0 ? "g2" : "soft", dash: v <= 0, ink: v > 0 ? "ink" : "soft", edge: 2, r: 10, layer: 2, from: [X(k), Y(k)] });
        }
      }
      g.box(key + "n" + k, X(k), Y(k), d, d, { t: M(t.v), size: Math.min(18, d * .46), r: d / 2, c: at || now || fork ? "red" : good ? "g0" : "soft", on: now || good || fork, fill: at ? "solid" : good || fork ? "tint" : "pane", bold: good || at });
      if (st.top === k) g.text("top", Math.max(50, Math.min(W - 50, X(k))), Y(k) - d / 2 - 12, ["điểm cao nhất", "highest node"], { c: "g0", bold: true, size: 14 });
    });
    if (st.fork) g.text("no", X(1) + d / 2 + 10, Y(1), ["rẽ ba!", "a fork!"], { a: "start", c: "red", bold: true });
    // Key to the marks, under the tree.
    const y = top + Math.max(...T.map((t) => t.d)) * lh + d / 2 + 26, run = Object.keys(st.sent).length > 0;
    if (st.best && !st.fork) { const x = run ? W / 2 - 102 : W / 2 - 36; g.line("k1", x - 40, y, x - 12, y, { c: "g0", w: 5 }); g.text("k1t", x - 4, y, ["đường tốt nhất", "best path"], { a: "start", size: 14 }); }
    if (run) { g.box("k2", W / 2 + 22, y, 28, 19, { t: "x", size: 13, c: "g2", edge: 2, r: 10 }); g.text("k2t", W / 2 + 44, y, ["gửi lên cha (gain)", "sent up (gain)"], { a: "start", size: 14 }); }
    g.text("floor", 0, y + 4, "");
  },
};
