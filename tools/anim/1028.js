const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1028, Recover a Tree From Preorder Traversal. Dashes give each node's depth, and a stack of the current path tells which node is its parent. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a stack and binary tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1-4--7---2--5-3--6---8"] },
    chain: { name: ["Cây một nhánh", "One long branch"], input: ["9-12--7---30-5"] },
    small: { name: ["Ba nút", "Three nodes"], input: ["5-5-5"] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), out = []; let left = 5 + R(4);
    (function go(d) { left--; out.push("-".repeat(d) + (1 + R(R(3) ? 9 : 60))); for (let c = 0; c < 2; c++) if (left > 0 && d < 3 && (R(4) || !d)) go(d + 1); })(0);
    return [out.join("")];
  },
  code: [
    "while i < n:",
    ["    depth = count_dashes()      # tầng của nút", "    depth = count_dashes()      # node's level"],
    "    node = TreeNode(read_number())",
    "    while len(stack) > depth:",
    "        stack.pop()",
    "    if stack:",
    "        if stack[-1].left is None:",
    "            stack[-1].left = node",
    "        else: stack[-1].right = node",
    "    stack.append(node)",
    "return stack[0]",
  ],

  record([text]) {
    const steps = [], push = (part, title, words, extra = {}) => steps.push({ part, title, text: words, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const toks = [...text.matchAll(/(-*)(\d+)/g)].map((m, id) => ({ id, d: m[1].length, v: Number(m[2]), s: m[0], par: -1, l: -1, r: -1 })), n = toks.length, st = [], last = toks[n - 1], small = n <= 10;
    const plan = []; for (const t of toks) { const pops = []; while (st.length > t.d) pops.unshift(st.pop()); if (st.length) { t.par = st.at(-1); const p = toks[t.par]; if (p.l < 0) p.l = t.id; else p.r = t.id; } st.push(t.id); plan.push({ pops, stack: [...st], side: t.par < 0 ? 0 : toks[t.par].l === t.id ? 1 : 2 }); }
    const back = []; (function go(i) { if (i < 0) return; back.push("-".repeat(toks[i].d) + toks[i].v); go(toks[i].l); go(toks[i].r); })(0); if (back.join("") !== text || toks.some((t) => t.par >= 0 && toks[t.par].d !== t.d - 1)) throw new Error("the tree does not read back");
    const answer = []; for (let q = [0]; q.length;) { const i = q.shift(); if (i < 0) { answer.push(null); continue; } answer.push(toks[i].v); q.push(toks[i].l, toks[i].r); } while (answer.at(-1) === null) answer.pop();
    let col = 0; (function go(i) { if (i < 0) return; go(toks[i].l); toks[i].x = col++; go(toks[i].r); })(0);

    push(0, ["Cây viết thành một chuỗi", "A tree written as one string"], [`Duyệt cây theo thứ tự <b>gốc, trái, phải</b> rồi ghi lần lượt ${n} giá trị.`, `Visit the tree as <b>root, left, right</b> and write ${n === 1 ? "its value" : `its ${n} values`} in that order.`], { built: n });
    push(0, ["Số gạch là độ sâu", "Dashes give the depth"], [`Trước mỗi giá trị có số gạch bằng <b>tầng của nút</b>: ${last.v} có ${last.d} gạch nên ở tầng ${last.d}.`, `Each value has as many dashes as <b>its level</b>: ${last.v} has ${last.d}, so it sits on level ${last.d}.`], { built: n, cur: n - 1 });
    push(0, ["Dựng lại cây", "Rebuild the tree"], ["Chỉ có chuỗi, hãy <b>dựng lại cây</b>. Nút nào chỉ có một con thì đó luôn là <b>con trái</b>.", "Given only the string, <b>rebuild the tree</b>. A node with a single child always has it on <b>the left</b>."], { built: 0 });
    push(1, ["Dò ngược để tìm cha?", "Search backwards for the parent?"], last.par >= 0 ? [`Cha của ${last.v} là nút <b>gần nhất phía trước ở tầng ${last.d - 1}</b>, tức ${toks[last.par].v}. Dò ngược cho từng nút có thể mất <b>O(n²)</b>.`, `The parent of ${last.v} is the <b>closest earlier node on level ${last.d - 1}</b>, namely ${toks[last.par].v}. Searching back for every node can take <b>O(n²)</b>.`] : ["Cha là nút <b>gần nhất phía trước ở tầng ngay trên</b>. Dò ngược cho từng nút có thể mất <b>O(n²)</b>.", "The parent is the <b>closest earlier node one level up</b>. Searching back for every node can take <b>O(n²)</b>."], { built: 0, cur: n - 1, look: last.par });
    push(2, ["Chỉ giữ đường đi từ gốc", "Keep only the path from the root"], ["Ngăn xếp chứa <b>đường từ gốc tới nút vừa đọc</b>, mỗi tầng một nút. Cha cần tìm luôn nằm trong đó.", "A stack holds <b>the path from the root to the last node</b>, one node per level. The parent is always on it."], { built: 0, stack: [], lines: [0] });
    const KEEP = 12;
    plan.slice(0, small ? n : KEEP).forEach(({ pops, stack, side }, i) => {
      const t = toks[i], p = toks[t.par], names = pops.map((q) => toks[q].v).join(", ");
      push(2, i ? [`Đọc ${t.v} ở tầng ${t.d}`, `Read ${t.v} on level ${t.d}`] : [`Đọc ${t.v}: đây là gốc`, `Read ${t.v}: the root`], i ? pops.length ? [`Ngăn xếp chỉ được giữ ${t.d} nút nên bỏ ra <b>${names}</b>. Đỉnh còn lại là ${p.v}: ${t.v} thành <b>con ${side === 1 ? "trái" : "phải"}</b> của nó.`, `The stack may keep only ${s(t.d, "node", "nodes")}, so <b>${names}</b> ${pops.length > 1 ? "come" : "comes"} off. The top is now ${p.v}, and ${t.v} becomes its <b>${side === 1 ? "left" : "right"} child</b>.`] : [`Ngăn xếp đang có đúng ${t.d} nút. Đỉnh là ${p.v}: ${t.v} thành <b>con trái</b> của nó.`, `The stack already holds ${s(t.d, "node", "nodes")}. The top is ${p.v}, and ${t.v} becomes its <b>left child</b>.`] : ["Không có gạch nào nên ở <b>tầng 0</b>. Đưa vào ngăn xếp.", "It has no dashes, so it is on <b>level 0</b>. Put it on the stack."], { built: i + 1, cur: i, stack, pops, lines: pops.length ? [3, 4, side === 1 ? 7 : 8, 9] : i ? [1, 2, 7, 9] : [1, 2, 9] });
    });
    if (!small && n > KEEP) push(2, [`Còn ${n - KEEP} nút nữa`, `${s(n - KEEP, "node", "nodes")} to go`], ["Làm <b>y như vậy</b> tới hết chuỗi.", "Do <b>the same</b> to the end of the string."], { built: n, stack: plan.at(-1).stack, lines: [0, 3, 9] });
    push(3, ["Kết quả", "Result"], [`Đáy ngăn xếp là gốc <b>${toks[0].v}</b> của cây đã dựng xong.`, `The bottom of the stack is <b>${toks[0].v}</b>, the root of the finished tree.`], { built: n, done: true, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự đọc một lần, mỗi nút vào và ra ngăn xếp tối đa một lần: thời gian <b>O(n)</b>. Ngăn xếp cao bằng cây: <b>O(h)</b>.", "Each character is read once and each node enters and leaves the stack at most once: <b>O(n)</b> time. The stack is as tall as the tree: <b>O(h)</b>."], { built: n, done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Với thứ tự gốc, trái, phải, <b>độ sâu là đủ</b> để biết cha. Cắt ngăn xếp còn đúng <b>độ sâu</b> phần tử thì đỉnh chính là cha.", "In root, left, right order <b>the depth is enough</b> to find the parent. Cut the stack to <b>depth</b> items and its top is the parent."], { built: n, done: true });
    return { answer, steps, toks, n };
  },

  draw(st, g, { toks, n }) {
    const { W } = g, side = W > 640, cx = W / 2, ch = side ? 11 : 9.5, pad = 11, tw = toks.map((t) => t.s.length * ch + t.d * 1.5 + pad), all = tw.reduce((a, b) => a + b, 0) + (n - 1) * 3, f = Math.min(1, (W - 6) / all);
    let x = cx - all * f / 2;
    toks.forEach((t, i) => { const w = tw[i] * f, on = st.cur === i, look = st.look === i; g.box("t" + i, x + w / 2, 22, w, 32, { t: t.s.replaceAll('-', '-\u2009'), size: 16, bold: on || look, c: on ? "g1" : look ? "g0" : "ink", fill: on || look ? "tint" : "pane", on, r: 5 }); x += w + 3 * f; });
    if (st.look >= 0) { let a = cx - all * f / 2, m = []; toks.forEach((t, i) => { m.push(a + tw[i] * f / 2); a += (tw[i] + 3) * f; }); g.line("look", m[st.cur], 42, m[st.look], 42, { bend: 26, arrow: true, c: "g0", w: 2.5 }); }
    const deep = Math.max(...toks.map((t) => t.d)), u = Math.min(side ? 76 : 48, (W - 10) / n), z = Math.min(36, u + 4), X = (t) => cx + (t.x - (n - 1) / 2) * u, Y = (t) => 76 + t.d * 50, stack = st.stack, y2 = 76 + deep * 50 + 48;
    g.text("floor", 0, y2 + 56, "");
    toks.slice(0, st.built).forEach((t, i) => {
      const cur = st.cur === i && !!stack, inS = stack?.includes(i);
      if (t.par >= 0) g.line("e" + i, X(toks[t.par]), Y(toks[t.par]), X(t), Y(t), { c: cur ? "g1" : inS ? "g0" : st.done ? "g2" : "soft", w: cur || inS ? 3.5 : 2, layer: 0 });
      g.box("n" + i, X(t), Y(t), z, z, { t: t.v, size: 17, bold: true, r: z / 2, c: cur ? "g1" : inS ? "g0" : st.done ? "g2" : "ink", fill: cur || inS || st.done ? "tint" : "pane", on: cur, pop: cur, layer: 1 });
    });
    if (stack) {
      const k = deep + 1, w = side ? 74 : 60; g.text("sname", cx, y2 - 8, ["Ngăn xếp, theo tầng", "Stack, by level"], { size: 15 });
      for (let d = 0; d < k; d++) { const id = stack[d], cur = id !== undefined && id === st.cur, gone = id === undefined && st.pops?.find((q) => toks[q].d === d); g.box("s" + d, cx + (d - (k - 1) / 2) * w, y2 + 24, w - 8, 34, { t: id !== undefined ? toks[id].v : gone !== undefined && gone !== false ? toks[gone].v : "", size: 17, bold: id !== undefined, c: cur ? "g1" : id !== undefined ? "g0" : gone !== undefined && gone !== false ? "red" : "line", fill: id !== undefined ? "tint" : "pane", on: cur, dash: id === undefined }); }
    }
  },
};
