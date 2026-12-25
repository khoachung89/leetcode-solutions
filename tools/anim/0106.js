const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 106, Construct Binary Tree from Inorder and Postorder Traversal. The last value of a postorder range is the root, inorder splits the rest into left and right, and each node drops into the tree under its inorder cell. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a divide and conquer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 3, 15, 20, 7], [9, 15, 7, 20, 3]] },
    full: { name: ["Bảy nút", "Seven nodes"], input: [[4, 2, 5, 1, 6, 3, 7], [4, 5, 2, 6, 7, 3, 1]] },
    chain: { name: ["Chuỗi lệch", "A chain"], input: [[1, 2, 3, 4], [4, 3, 2, 1]] },
  },
  random() {
    const pool = Array.from({ length: 28 }, (_, k) => k - 4).sort(() => Math.random() - .5), value = () => pool.pop();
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
    // Read the tree in the two orders. at(q): the children of list[q] sit in the next free pair of places.
    const kids = {};
    for (let q = 0, k = 1; q < list.length; q++) if (list[q] !== null) { kids[q] = [k, k + 1]; k += 2; }
    const inorder = [], postorder = [], read = (q) => {
      if (q >= list.length || list[q] === null) return;
      read(kids[q][0]); inorder.push(list[q]); read(kids[q][1]); postorder.push(list[q]);
    };
    read(0);
    return [inorder, postorder];
  },
  code: [
    ["pos = {v: i for i, v in enumerate(inorder)}   # giá trị -> vị trí", "pos = {v: i for i, v in enumerate(inorder)}   # value -> index"],
    "stack = [(0, 0, n, dummy, 'left')]",
    "while stack:",
    "    p, q, size, parent, side = stack.pop()",
    "    if size == 0: continue",
    "    node = TreeNode(postorder[p + size - 1])",
    "    setattr(parent, side, node)",
    ["    k = pos[node.val] - q   # số nút của cây con trái", "    k = pos[node.val] - q   # size of the left subtree"],
    "    stack.append((p, q, k, node, 'left'))",
    "    stack.append((p + k, q + k + 1, size - 1 - k, node, 'right'))",
    "return dummy.left",
  ],

  record([inorder, order]) {
    // Every node is known by its inorder index i. place[i]: depth, parent, side.
    const n = order.length, pos = new Map(inorder.map((v, i) => [v, i])), steps = [], show = (v) => String(v).replace("-", "−"), names = (vs) => vs.map(show).join(", "), place = [], made = [], answer = [];
    const plan = (rows, ins, base, d, p, side) => {
      if (!rows.length) return;
      const root = rows[rows.length - 1], k = ins.indexOf(root);
      place[base + k] = { d, p, side };
      plan(rows.slice(0, k), ins.slice(0, k), base, d + 1, base + k, "left");
      plan(rows.slice(k, -1), ins.slice(k + 1), base + k + 1, d + 1, base + k, "right");
    };
    plan(order, inorder, 0, 0, -1, "root");
    const deep = Math.max(...place.map((x) => x.d)) + 1;
    let looks = 0;
    const cost = [];
    (function scan(p, q, size) { if (!size) return; const i = pos.get(order[p + size - 1]), k = i - q; cost[i] = k + 1; looks += k + 1; scan(p, q, k); scan(p + k, i + 1, size - 1 - k); })(0, 0, n);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, made: [...made], pend: [], ...extra });
    const nodes = (m) => [`${m} nút`, `${m} node${m === 1 ? "" : "s"}`];

    push(0, ["Dựng lại cây từ hai cách đọc", "Rebuild the tree from two readings"], ["<b>Postorder: trái, phải, gốc</b>. <b>Inorder: trái, gốc, phải</b>. Cùng một cây, mọi giá trị khác nhau.", "<b>Postorder: left, right, root</b>. <b>Inorder: left, root, right</b>. Same tree, all values different."]);
    push(0, ["Đây là cây cần tìm", "This is the tree to find"], ["Đọc nó theo hai cách thì ra đúng hai dãy ở trên. Mỗi nút nằm <b>ngay dưới ô inorder</b> của nó.", "Reading it both ways gives exactly the two rows above. Each node sits <b>right under its inorder cell</b>."], { made: place.map((_, i) => i) });
    const straight = place.every((x) => x.side !== "right") ? "right" : "left";
    push(1, ["Một dãy postorder là đủ?", "Is postorder alone enough?"], n > 1 ? [`Không. Chuỗi lệch ${straight === "left" ? "trái" : "phải"} này cũng có postorder <b>${names(order)}</b>, mà là cây khác. Phải có inorder để biết <b>trái hay phải</b>.`, `No. This chain leaning ${straight} also has postorder <b>${names(order)}</b>, yet it is another tree. Inorder is needed to tell <b>left from right</b>.`] : ["Một nút thì đủ. Từ hai nút trở lên thì không: con duy nhất nằm <b>bên trái hay bên phải</b>, postorder không cho biết.", "With one node, yes. From two nodes on, no: postorder does not tell whether an only child is on the <b>left or the right</b>."], { chain: n > 1 && straight });
    push(1, ["Quét inorder để tìm từng gốc?", "Scan inorder to find each root?"], [`Ở đây phải nhìn tổng cộng <b>${looks} ô</b>, chưa nhiều. Nhưng chuỗi lệch trái 3000 nút cần khoảng <b>4,5 triệu</b> lần nhìn: O(n²).`, `Here that takes <b>${looks} look${looks === 1 ? "" : "s"}</b> in all, not many yet. But a chain of 3000 nodes leaning left needs about <b>4.5 million</b>: O(n²).`], { cost: true });

    // The run of solution.py
    const stack = [{ p: 0, q: 0, size: n, d: 0, parent: -1 }], real = [], waiting = () => stack.filter((x) => x.size).map((x) => ({ ...x }));
    let first = true;
    while (stack.length) {
      const { p, q, size, d, parent, side } = stack.pop();
      if (!size) continue;
      const rp = p + size - 1, v = order[rp], i = pos.get(v), k = i - q, right = size - 1 - k, lp = p, sp = p + k, cur = { p, q, size, rp, i, k, lp, sp, right }, L = inorder.slice(q, i), R = inorder.slice(i + 1, q + size);
      if (first) {
        push(2, ["Postorder: gốc đứng cuối", "Postorder: the root comes last"], [`Phần tử cuối của dãy là <b>${show(v)}</b>, nên ${show(v)} là gốc. Lưu sẵn vị trí của mọi giá trị trong inorder vào <b>pos</b>.`, `The last value is <b>${show(v)}</b>, so ${show(v)} is the root. Store where every value sits in inorder in <b>pos</b>.`], { cur, level: 1, lines: [0, 1], calc: [{ c: "red", t: [`gốc <strong>${show(v)}</strong>`, `root <strong>${show(v)}</strong>`] }] });
        push(2, ["Inorder: gốc chia đôi hai bên", "Inorder: the root splits the rest"], [`pos cho biết ${show(v)} ở vị trí ${i}. Trước nó là cây con trái: <b>${L.length ? names(L) : "trống"}</b>. Sau nó là cây con phải: <b>${R.length ? names(R) : "trống"}</b>.`, `pos says ${show(v)} is at index ${i}. Before it is the left subtree: <b>${L.length ? names(L) : "empty"}</b>. After it, the right one: <b>${R.length ? names(R) : "empty"}</b>.`], { cur, level: 2, lines: [0], calc: [{ c: "red", t: `pos[${show(v)}] = <strong>${i}</strong>` }] });
      }
      made.push(i);
      real[i] = { l: k ? pos.get(order[lp + k - 1]) : undefined, r: right ? pos.get(order[sp + right - 1]) : undefined, parent, side };
      stack.push({ p: lp, q, size: k, d: d + 1, parent: i, side: "left" }, { p: sp, q: i + 1, size: right, d: d + 1, parent: i, side: "right" });
      const pend = waiting(), more = pend.length, where = parent < 0 ? ["gốc", "the root"] : side === "left" ? [`con trái của ${show(inorder[parent])}`, `the left child of ${show(inorder[parent])}`] : [`con phải của ${show(inorder[parent])}`, `the right child of ${show(inorder[parent])}`];
      const calc = [{ c: "red", t: [`gốc <strong>${show(v)}</strong>`, `root <strong>${show(v)}</strong>`] }, { c: "g0", t: [`trái: k = ${i} − ${q} = <strong>${k}</strong>`, `left: k = ${i} − ${q} = <strong>${k}</strong>`] }, { c: "g1", t: [`phải: ${size} − 1 − ${k} = <strong>${right}</strong>`, `right: ${size} − 1 − ${k} = <strong>${right}</strong>`] }];
      let text;
      if (first && size === 1) text = ["Hai bên đều trống, nên cây chỉ có một nút.", "Both sides are empty, so the tree is this one node."];
      else if (first && !(k && right)) text = [`Cây con ${k ? "phải" : "trái"} trống, nên cả <b>${k + right} ô</b> còn lại của postorder là cây con ${k ? "trái" : "phải"}. Một bài toán nhỏ hơn y hệt.`, `The ${k ? "right" : "left"} subtree is empty, so the other <b>${k + right} cell${k + right === 1 ? "" : "s"}</b> of postorder make the ${k ? "left" : "right"} one. The same problem again, only smaller.`];
      else if (first) text = [`Cây con trái có <b>${k} nút</b>, nên trong postorder nó là ${k} ô đầu. ${right} ô còn lại là cây con phải. Hai bài toán nhỏ y hệt.`, `The left subtree has <b>${nodes(k)[1]}</b>, so in postorder it is the first ${k === 1 ? "cell" : `${k} cells`}. The other ${right} ${right === 1 ? "makes" : "make"} the right subtree. Two smaller copies of the same problem.`];
      else if (size === 1) text = [`Đoạn chỉ còn một nút nên nó là lá. ${more ? "Lấy phần đang chờ tiếp theo." : "Không còn phần nào chờ."}`, `The range holds one node, so it is a leaf. ${more ? "Take the next waiting part." : "No part is waiting."}`];
      else text = [`Cuối đoạn postorder là <b>${show(v)}</b>. Trong inorder, bên trái nó: <b>${L.length ? names(L) : "trống"}</b>, bên phải: <b>${R.length ? names(R) : "trống"}</b>.`, `The last value of the postorder range is <b>${show(v)}</b>. In inorder, left of it: <b>${L.length ? names(L) : "nothing"}</b>, right of it: <b>${R.length ? names(R) : "nothing"}</b>.`];
      push(2, first ? ["Số lượng cắt nốt dãy postorder", "The count cuts postorder too"] : [`${show(v)} là ${where[0]}`, `${show(v)} is ${where[1]}`], text, { cur, level: 3, now: i, pend, calc, lines: [2, 3, 4, 5, 6, 7, 8, 9] });
      first = false;
    }
    // Check: the finished tree gives back both rows, and is the one planned with slices.
    const a = [], b = [], top = real.findIndex((x) => x.parent < 0), read = (i) => { if (i === undefined) return; read(real[i].l); b.push(inorder[i]); read(real[i].r); a.push(inorder[i]); };
    read(top);
    if (a.join() !== order.join() || b.join() !== inorder.join() || real.some((x, i) => x.parent !== place[i].p)) throw new Error("the rebuilt tree does not read back as the input");
    for (const q = [top]; q.length;) { const i = q.shift(); answer.push(i === undefined ? null : inorder[i]); if (i !== undefined) q.push(real[i].l, real[i].r); }
    while (answer[answer.length - 1] === null) answer.pop();

    push(3, ["Xong", "Done"], ["Mọi giá trị đã vào chỗ. Đọc lại cây theo hai cách thì ra <b>đúng hai dãy ban đầu</b>.", "Every value is in place. Reading the tree both ways gives back <b>exactly the two rows</b>."], { lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi giá trị thành một nút, tra pos mất O(1): thời gian <b>O(n)</b>. Bộ nhớ cho pos và ngăn xếp: <b>O(n)</b>.", "Each value makes one node and a pos lookup is O(1) on average: <b>O(n)</b> time. pos and the stack take <b>O(n)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Postorder cho biết <b>ai là gốc</b>, inorder cho biết <b>ai ở bên nào</b>. Dùng vị trí và số lượng, không cần cắt mảng ra.", "Postorder tells <b>who the root is</b>, inorder tells <b>who is on which side</b>. Use indexes and counts, no need to slice the arrays."]);
    return { order, inorder, place, deep, cost, answer, steps };
  },

  draw(st, g, { order, inorder, place, deep, cost }) {
    const { W } = g, n = order.length, big = W > 600, pitch = Math.min(big ? 76 : 56, (W - 4) / Math.max(4, n)), c = Math.min(big ? 48 : 38, pitch - 4), d = Math.min(big ? 44 : 38, pitch - 2), X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, x0 = X(0) - c / 2, show = (v) => String(v).replace("-", "−"), size = (v, w) => Math.min(20, w * .46, (w - 6) / show(v).length * 1.7);
    const y1 = 22 + c / 2, y2 = y1 + c + 28, top = y2 + c / 2 + 32 + d / 2, lh = big ? (deep > 3 ? 48 : 62) : 50, cur = st.cur, level = st.level || 0;
    g.text("rowA", x0, y1 - c / 2 - 12, "postorder", { a: "start", size: 14, bold: true });
    g.text("rowB", x0, y2 - c / 2 - 12, "inorder", { a: "start", size: 14, bold: true });
    // Colours of a cell: red the root, g0 its left subtree, g1 its right subtree
    const paint = (key, x, y, v, tone, inside, gone) => g.box(key, x, y, c, c, { t: show(v), size: size(v, c), c: tone, fill: tone === "line" ? "pane" : "tint", on: tone === "red", dim: (cur && !inside) || gone ? .35 : undefined });
    order.forEach((v, k) => {
      const inside = cur && k >= cur.p && k < cur.p + cur.size, tone = !inside || !level ? "line" : k === cur.rp ? "red" : level < 3 ? "line" : k >= cur.lp && k < cur.lp + cur.k ? "g0" : "g1";
      paint("a" + k, X(k), y1, v, tone, inside);
    });
    inorder.forEach((v, k) => {
      const inside = cur && k >= cur.q && k < cur.q + cur.size, tone = !inside || !level ? "line" : level > 1 && k === cur.i ? "red" : level < 2 ? "line" : k < cur.i ? "g0" : "g1";
      paint("b" + k, X(k), y2, v, tone, inside);
      if (st.part === 2) g.text("i" + k, X(k), y2 + c / 2 + 12, String(k), { size: 13 });
      if (st.cost) g.text("cost" + k, X(k), y2 + c / 2 + 14, String(cost[k]), { size: 16, c: "red", bold: true });
    });
    if (st.cost) g.text("costs", W / 2, y2 + c / 2 + 42, ["số ô phải nhìn để thấy gốc này", "cells looked at to find this root"], { size: 14, c: "red" });
    if (st.chain) {
      // Another tree with the same first row: a straight chain in that order
      const gap = Math.min(lh, (deep - 1) * lh / Math.max(1, n - 1) || 28, 50), w = Math.max(24, Math.min(d, gap * 1.2)), sx = Math.min(pitch, (W - w) / Math.max(1, n - 1)) * (st.chain === "left" ? -1 : 1);
      order.forEach((v, k) => {
        const at = n - 1 - k, x = (j) => W / 2 + (j - (n - 1) / 2) * sx, y = (j) => top + j * gap;
        if (at) g.line("h" + k, x(at - 1), y(at - 1), x(at), y(at), { layer: 1, c: "red" });
        g.box("m" + k, x(at), y(at), w, w, { t: show(v), size: Math.max(13, size(v, w)), r: w / 2, layer: 2, c: "red", fill: "tint" });
      });
    }
    const Y = (k) => top + place[k].d * lh;
    st.made.forEach((k) => {
      const now = st.now === k, p = place[k].p;
      if (p >= 0) g.line("e" + k, X(p), Y(p), X(k), Y(k), { layer: 1, w: now ? 4 : 2, c: now ? "red" : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(inorder[k]), size: size(inorder[k], d), r: d / 2, layer: 2, c: now ? "red" : "g2", fill: "tint", on: now, from: now ? [X(cur.rp), y1] : undefined });
    });
    // Parts of the tree still waiting on the stack, each as wide as its inorder range
    st.pend.forEach((x) => {
      const mid = (X(x.q) + X(x.q + x.size - 1)) / 2, y = top + x.d * lh, fresh = x.parent === st.now, tone = fresh ? (x.side === "left" ? "g0" : "g1") : "soft", key = x.q + "_" + x.size + "_" + x.d;
      g.line("f" + key, X(x.parent), Y(x.parent), mid, y - d / 2, { layer: 1, c: tone, dash: true });
      g.box("w" + key, mid, y, (x.size - 1) * pitch + d, d, { t: x.size === 1 ? "?" : [`${x.size} nút`, `${x.size} nodes`], size: 14, c: tone, fill: "pane", dash: true, edge: 2, r: d / 2, layer: 2 });
    });
    g.text("floor", 0, top + (deep - 1) * lh + d / 2 + 2, "");
  },
};
