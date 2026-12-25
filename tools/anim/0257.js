const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 257, Binary Tree Paths. Every node on the stack carries the text of its own path, and a leaf hands that text to the result. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a depth first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, null, 5]] },
    full: { name: ["Bốn chiếc lá", "Four leaves"], input: [[1, 2, 3, 4, 5, 6, 7]] },
    line: { name: ["Chỉ một đường", "A single path"], input: [[4, 7, null, 2]] },
  },
  random() {
    let count = 0;
    const grow = (d) => d < 4 && count < 8 && Math.random() < [1, .92, .65, .4][d] ? (count++, [1 + Math.floor(Math.random() * 9), grow(d + 1), grow(d + 1)]) : null, out = [], q = [grow(0)];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "stack = [(root, str(root.val))]",
    "while stack:",
    "    node, path = stack.pop()",
    "    if node is a leaf:",
    "        result.append(path)",
    "        continue",
    "    if node.right:",
    "        stack.append((node.right, path + \"->\" + str(node.right.val)))",
    "    if node.left:",
    "        stack.append((node.left, path + \"->\" + str(node.left.val)))",
    "return result",
  ],

  record([list]) {
    const T = [], steps = [], show = (v) => String(v).replace("-", "−");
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
    const leaf = (k) => T[k].l === undefined && T[k].r === undefined, path = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.unshift(k); return out; }, word = (k) => path(k).map((x) => show(T[x].v)).join(" → ");
    // Reference answer: climb from every leaf to the root, leaves taken from left to right.
    const leaves = T.map((_, k) => k).filter(leaf).sort((a, b) => T[a].x - T[b].x), plain = leaves.map((k) => path(k).map((x) => T[x].v).join("->")), found = [], seen = [], raw = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], found: [...found], ...extra });

    push(0, ["Liệt kê mọi đường từ gốc tới lá", "List every path from root to leaf"], ["Mỗi đường viết thành một chuỗi, các số nối nhau bằng mũi tên.", "Each path is written as one string, with arrows between the numbers."]);
    push(0, [`Ở đây có ${leaves.length} lá`, `Here there ${leaves.length === 1 ? "is 1 leaf" : `are ${leaves.length} leaves`}`], leaves.length ? ["Mỗi lá cho <b>đúng một đường</b>.", "Each leaf gives <b>exactly one path</b>."] : ["Cây rỗng nên <b>không có đường nào</b>.", "The tree is empty, so there is <b>no path</b>."], { leaves, found: leaves });
    push(1, ["Làm sao biết đã đi qua đâu?", "How do we know where we came from?"], ["Nút chỉ biết các con của nó, <b>không biết cha</b>. Tới lá rồi thì không lần ngược lên được.", "A node knows its children but <b>not its parent</b>. From a leaf there is no way back up."], { leaves });
    push(1, ["Mang đường đi theo mình", "Carry the path along"], ["Mỗi nút trong ngăn xếp giữ <b>chuỗi đường đi của riêng nó</b>. Xuống con thì nối thêm số của con.", "Every node on the stack keeps <b>the text of its own path</b>. Going down adds the child's number."]);

    const stack = T.length ? [0] : [];
    push(2, T.length ? ["Bắt đầu ở gốc", "Start at the root"] : ["Không có gốc", "No root"], T.length ? [`Đường đi lúc này chỉ có <b>${show(T[0].v)}</b>.`, `So far the path is just <b>${show(T[0].v)}</b>.`] : ["Trả về danh sách rỗng ngay.", "Return an empty list at once."], { wait: [...stack], lines: [0] });
    while (stack.length) {
      const k = stack.pop();
      seen.push(k);
      const isLeaf = leaf(k);
      if (isLeaf) { found.push(k); raw.push(path(k).map((x) => T[x].v).join("->")); } else { if (T[k].r !== undefined) stack.push(T[k].r); if (T[k].l !== undefined) stack.push(T[k].l); }
      const next = stack[stack.length - 1], kids = [T[k].l, T[k].r].filter((x) => x !== undefined).map((x) => show(T[x].v));
      push(2, isLeaf ? [`${show(T[k].v)} là lá: ghi lại`, `${show(T[k].v)} is a leaf: write it down`] : [`Tới ${show(T[k].v)}`, `Reach ${show(T[k].v)}`], isLeaf ? [`Đường <b>${word(k)}</b> đã trọn vẹn. ${next === undefined ? "Không còn nút nào chờ." : `Quay lại <b>${show(T[next].v)}</b> đang chờ.`}`, `The path <b>${word(k)}</b> is complete. ${next === undefined ? "No node is waiting." : `Go back to <b>${show(T[next].v)}</b>, which is waiting.`}`] : [`Đường lúc này: <b>${word(k)}</b>. Đưa ${kids.join(" và ")} vào ngăn xếp, con trái sẽ được lấy trước.`, `The path so far: <b>${word(k)}</b>. Put ${kids.join(" and ")} on the stack${kids.length > 1 ? "; the left one comes off first" : ""}.`].map((x) => kids.length > 1 ? x : x.replace(", con trái sẽ được lấy trước", "")), { now: k, path: path(k), good: isLeaf, wait: [...stack], fresh: isLeaf ? k : undefined, lines: isLeaf ? [1, 2, 3, 4, 5] : [1, 2, 6, 7, 8, 9] });
    }
    if (raw.join() !== plain.join()) throw new Error("recorded run differs from climbing up from the leaves");

    push(3, ["Xong", "Done"], [`Trả về <b>${found.length}</b> đường.`, `Return <b>${found.length}</b> path${found.length === 1 ? "" : "s"}.`], { leaves, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút xét một lần, nhưng chép chuỗi tốn thêm theo độ sâu: nhiều nhất <b>O(n·h)</b> thời gian và bộ nhớ, với h là chiều cao.", "Each node is seen once, but copying its path costs up to the depth: at most <b>O(n·h)</b> time and memory, where h is the height."], { leaves });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đưa <b>cả nút lẫn đường đi</b> vào ngăn xếp thì không bao giờ phải lần ngược lại.", "Put <b>both the node and its path</b> on the stack and you never have to walk back."], { leaves });
    return { T, leaves, answer: raw, steps };
  },

  draw(st, g, { T, leaves }) {
    const { W } = g, n = T.length, deep = Math.max(0, ...T.map((t) => t.d)), pitch = Math.min(80, (W - 12) / Math.max(4, n)), d = Math.min(46, pitch + 2), lh = 68, top = 38, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−"), tone = ["g2", "g3", "g4", "g0"];
    if (!n) g.text("none", W / 2, top, ["cây rỗng", "empty tree"], { size: 18 });
    T.forEach((t, k) => {
      const on = st.path?.includes(k), wait = st.wait?.includes(k), end = st.leaves?.includes(k), col = on ? st.good ? "g2" : "g0" : wait ? "g1" : end ? "g2" : "soft";
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: on ? 4 : 2, c: on ? col : "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: Math.min(20, d * .46, (d - 6) / show(t.v).length * 1.7), r: d / 2, layer: 2, c: col, fill: col === "soft" ? "pane" : "tint", on: on || end, pop: st.now === k, dim: st.seen.includes(k) && !on && !end && st.part === 2 ? .4 : undefined });
    });
    const low = top + deep * lh + d / 2 + 26, word = (k) => { const out = []; for (; k >= 0; k = T[k].p) out.unshift(show(T[k].v)); return out.join("→"); };
    if (st.wait?.length) g.text("cap", W / 2, low, ["cam: đang chờ trong ngăn xếp", "orange: waiting on the stack"], { size: 14, c: "g1" });
    const cols = W < 500 ? 2 : 4, w = Math.min(200, (W - 8) / cols);
    st.found.forEach((k, i) => { const t = word(k); g.box("r" + k, W / 2 + (i % cols - (Math.min(cols, leaves.length) - 1) / 2) * w, low + 38 + Math.floor(i / cols) * 44, w - 8, 36, { t, size: Math.min(18, (w - 16) / t.length * 1.6), c: "g2", fill: "tint", on: st.fresh === k, from: st.fresh === k ? [X(k), Y(k)] : undefined }); });
    g.text("floor", 0, low + 20 + Math.max(1, Math.ceil(leaves.length / cols)) * 44, "");
  },
};
