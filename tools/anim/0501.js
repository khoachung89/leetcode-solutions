const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 501, Find Mode in Binary Search Tree. An in-order walk meets equal values side by side, so only the current run has to be counted. Viewers play, pause, step or scrub, switch language, change speed and try random search trees. It reads like an in-order traversal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 7, 3, 5, 7, 7]] },
    tie: { name: ["Đồng hạng", "A tie"], input: [[2, 1, 3]] },
    small: { name: ["Cây lệch", "A lopsided tree"], input: [[1, null, 2, 2]] },
  },
  random() {
    // Insert values into a search tree; equal values go left.
    let root = null;
    const add = (t, v) => { if (!t) return [v, null, null]; const s = v <= t[0] ? 1 : 2; t[s] = add(t[s], v); return t; }, deep = (t) => t ? 1 + Math.max(deep(t[1]), deep(t[2])) : 0, copy = (t) => t && [t[0], copy(t[1]), copy(t[2])], n = 3 + Math.floor(Math.random() * 6);
    for (let k = 0; k < n; k++) { const next = add(copy(root), 1 + Math.floor(Math.random() * 6)); if (deep(next) <= 4) root = next; }
    const out = [], q = [root];
    while (q.length) { const x = q.shift(); out.push(x ? x[0] : null); if (x) q.push(x[1], x[2]); }
    while (out[out.length - 1] === null) out.pop();
    return [out];
  },
  code: [
    "modes, best, run, prev = [], 0, 0, None",
    "for node in inorder(root):",
    "    run = run + 1 if node.val == prev else 1",
    "    prev = node.val",
    "    if run > best:",
    "        best, modes = run, [node.val]",
    "    elif run == best:",
    "        modes.append(node.val)",
    "return modes",
  ],

  record([list]) {
    const T = [{ v: list[0], p: -1, d: 0 }], steps = [], show = (v) => String(v).replace("-", "−"), order = [];
    for (let q = 0, k = 1; k < list.length; q++) for (const side of ["l", "r"]) { if (k < list.length && list[k] !== null) { T[q][side] = T.length; T.push({ v: list[k], p: q, d: T[q].d + 1 }); } k++; }
    const walk = (k) => { if (k === undefined) return; walk(T[k].l); T[k].x = order.length; order.push(k); walk(T[k].r); };
    walk(0);
    const count = new Map();
    T.forEach(({ v }) => count.set(v, (count.get(v) || 0) + 1));
    const most = Math.max(...count.values()), plain = [...count].filter(([, c]) => c === most).map(([v]) => v).sort((a, b) => a - b), seen = [];
    let best = 0, run = 0, prev, modes = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra }), sum = () => [{ c: "g0", t: [`đoạn này <strong>${run}</strong>`, `this run <strong>${run}</strong>`] }, { c: "g2", t: [`nhiều nhất <strong>${best}</strong>: ${modes.map(show).join(", ") || "–"}`, `best <strong>${best}</strong>: ${modes.map(show).join(", ") || "–"}`] }], ls = plain.map((v) => `<b>${show(v)}</b>`).join(", ");

    push(0, ["Giá trị nào xuất hiện nhiều nhất?", "Which value appears most often?"], ["Cây tìm kiếm này <b>cho phép trùng</b>. Nếu nhiều giá trị đồng hạng thì trả về tất cả.", "This search tree <b>may hold repeats</b>. If several values tie, return them all."]);
    push(0, [`Ở đây là ${plain.map(show).join(", ")}`, `Here it is ${plain.map(show).join(", ")}`], [`${plain.length > 1 ? "Mỗi giá trị xuất" : "Xuất"} hiện <b>${most}</b> lần.`, `${plain.length > 1 ? "Each appears" : "It appears"} <b>${most}</b> time${most === 1 ? "" : "s"}.`], { goal: plain });
    push(1, ["Đếm bằng bảng?", "Count in a table?"], ["Đúng, nhưng tốn thêm <b>O(n)</b> bộ nhớ và <b>bỏ phí</b> việc đây là cây tìm kiếm.", "It works, but takes <b>O(n)</b> memory and <b>ignores</b> that this is a search tree."]);
    push(1, ["Duyệt trái, gốc, phải thì ra dãy tăng", "Left, node, right gives sorted order"], ["Trong dãy đã sắp xếp, <b>các số bằng nhau đứng cạnh nhau</b>. Chỉ cần đếm đoạn hiện tại.", "In sorted order <b>equal numbers stand together</b>. Counting the current run is enough."], { row: true });

    push(2, ["Bắt đầu từ nút trái nhất", "Start from the leftmost node"], ["Chưa có đoạn nào.", "There is no run yet."], { calc: sum(), row: true, lines: [0] });
    for (const k of order) {
      const v = T[k].v, same = v === prev;
      run = same ? run + 1 : 1;
      prev = v;
      const up = run > best, tie = run === best;
      if (up) { best = run; modes = [v]; } else if (tie) modes.push(v);
      seen.push(k);
      push(2, same ? [`Lại là ${show(v)}: đoạn dài ${run}`, `${show(v)} again: a run of ${run}`] : [`${show(v)}: bắt đầu đoạn mới`, `${show(v)}: a new run`], up ? [`Dài nhất tới giờ. Danh sách chỉ còn <b>${show(v)}</b>.`, `The longest so far. The list is now just <b>${show(v)}</b>.`] : tie ? [`Bằng kỷ lục, nên <b>thêm ${show(v)}</b> vào danh sách.`, `It ties the best, so <b>add ${show(v)}</b> to the list.`] : [`Chưa bằng kỷ lục ${best}.`, `Still short of the best, ${best}.`], { now: k, calc: sum(), row: true, lines: up ? [1, 2, 3, 4, 5] : tie ? [1, 2, 3, 4, 6, 7] : [1, 2, 3, 4, 6] });
    }
    if (modes.join() !== plain.join()) throw new Error("recorded run differs from counting in a table");

    push(3, ["Xong", "Done"], [`Trả về ${ls}.`, `Return ${ls}.`], { goal: plain, row: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút một lần: thời gian <b>O(n)</b>. Ngoài ngăn xếp <b>O(h)</b> và kết quả ra, chỉ có vài biến.", "Each node once: <b>O(n)</b> time. Besides an <b>O(h)</b> stack and the result, just a few variables."], { goal: plain, row: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thấy <b>cây tìm kiếm</b>? Hãy nghĩ “duyệt giữa ra <b>mảng đã sắp xếp</b>”, rồi giải trên mảng đó.", "See a <b>search tree</b>? Think “in-order gives a <b>sorted array</b>”, then solve it on that array."], { goal: plain, row: true });
    return { T, order, answer: plain, steps };
  },

  draw(st, g, { T, order }) {
    const { W } = g, n = T.length, deep = Math.max(...T.map((t) => t.d)), pitch = Math.min(80, (W - 12) / Math.max(4, n)), d = Math.min(46, pitch + 2), lh = 64, top = 30, X = (k) => W / 2 + (T[k].x - (n - 1) / 2) * pitch, Y = (k) => top + T[k].d * lh, show = (v) => String(v).replace("-", "−"), fs = (v, w) => Math.min(20, w * .46, (w - 6) / show(v).length * 1.7), yr = top + deep * lh + d / 2 + 48, c = Math.min(46, pitch - 4);
    T.forEach((t, k) => {
      const now = st.now === k, good = st.goal?.includes(t.v), seen = st.seen.includes(k);
      if (t.p >= 0) g.line("e" + k, X(t.p), Y(t.p), X(k), Y(k), { layer: 1, w: 2, c: "line" });
      g.box("n" + k, X(k), Y(k), d, d, { t: show(t.v), size: fs(t.v, d), r: d / 2, layer: 2, c: now ? "g0" : good ? "g2" : "soft", fill: now || good ? "tint" : "pane", on: now || good, dim: seen && !now && !good && .45 });
      // Dropping each node straight down gives the sorted row.
      if (st.row && (seen || st.part !== 2)) {
        const cur = st.now !== undefined && T[st.now].v === t.v;
        g.box("r" + k, X(k), yr, c, Math.min(40, c), { t: show(t.v), size: fs(t.v, c), c: good ? "g2" : cur ? "g0" : "line", fill: good || cur ? "tint" : "pane", on: now, from: now ? [X(k), Y(k)] : undefined });
      }
    });
    g.text("cap", W / 2, yr + 36, st.row ? ["thứ tự duyệt: trái, gốc, phải", "in-order: left, node, right"] : "", { size: 14, c: "soft" });
    g.text("floor", 0, yr + 50, "");
  },
};
