const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 96, Unique Binary Search Trees. The trees are counted without drawing them: for every place of the root, the number of left shapes is multiplied by the number of right shapes, and the products fill a small table. Viewers play, pause, step or scrub, switch language, change speed and try other sizes.",
  samples: {
    main: { name: ["Ví dụ chính, n = 5", "Main example, n = 5"], input: [5] },
    three: { name: ["n = 3", "n = 3"], input: [3] },
    seven: { name: ["n = 7", "n = 7"], input: [7] },
  },
  random() { return [2 + Math.floor(Math.random() * 6)]; },
  code: [
    ["# count[k] = số cây có k nút", "# count[k] = number of trees with k nodes"],
    "count = [0] * (n + 1)",
    ["count[0] = 1  # cây rỗng", "count[0] = 1  # the empty tree"],
    "for k in range(1, n + 1):",
    ["    for left in range(k):  # số nút bên trái", "    for left in range(k):  # nodes on the left"],
    "        right = k - 1 - left",
    "        count[k] += count[left] * count[right]",
    "return count[n]",
  ],

  record([n]) {
    const steps = [], count = Array(n + 1).fill(null), num = (x) => [x.toLocaleString("vi"), x.toLocaleString("en")], s = (k) => k === 1 ? "" : "s";
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, count: [...count], ...extra });
    // Closed form C(2n, n) / (n + 1), used to check the table and for the numbers told in advance.
    const catalan = (k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * 2 * (2 * i - 1) / (i + 1); return Math.round(c); };
    const total = num(catalan(n)), calls = num(3 ** n);

    push(0, ["Có bao nhiêu cây tìm kiếm?", "How many search trees?"], ["Cây tìm kiếm: bên trái mỗi nút là số <b>nhỏ hơn</b>, bên phải là số <b>lớn hơn</b>. Với các số 1, 2, 3 có <b>5</b> hình dạng.", "Search tree: left of every node are <b>smaller</b> numbers, right of it are <b>larger</b> ones. The numbers 1, 2, 3 allow <b>5</b> shapes."], { view: "shapes" });
    push(0, [`Đếm với n = ${n}`, `Count them for n = ${n}`], [`Dùng các số từ 1 đến ${n}, mỗi số một lần. Chỉ cần trả về <b>số lượng</b>, không cần dựng cây.`, `Use each number from 1 to ${n} once. Only <b>how many</b> is asked, the trees themselves are not needed.`], { view: "ask" });
    const rows = [...new Set([n, 10, 19])].sort((a, b) => a - b).map((k) => ({ k, trees: num(catalan(k)), calls: num(3 ** k) }));
    push(1, ["Dựng hết các cây rồi đếm?", "Build every tree, then count?"], [`Với n = ${n} chỉ có ${total[0]} cây, nhưng số cây tăng rất nhanh: n = 19 đã hơn <b>1,7 tỉ</b> cây.`, `For n = ${n} there ${catalan(n) === 1 ? "is just 1 tree" : `are just ${total[1]} trees`}, but the number grows fast: n = 19 already gives more than <b>1.7 billion</b>.`], { view: "grow", rows, col: 1 });
    push(1, ["Đệ quy mà không ghi nhớ?", "Recursion with no memory?"], [`Đệ quy đếm từng cỡ nhưng hỏi lại cùng một cỡ nhiều lần: <b>3ⁿ</b> lần gọi. Với n = ${n} là ${calls[0]} lần, dù chỉ có ${n + 1} cỡ khác nhau.`, `Recursion counts by size but asks for the same size again and again: <b>3ⁿ</b> calls. For n = ${n} that is ${calls[1]} calls, though there are only ${n + 1} different sizes.`], { view: "grow", rows, col: 2 });

    push(2, ["Chỉ số lượng nút là quan trọng", "Only the number of nodes matters"], ["Thay 1, 2, 3 bằng 7, 8, 9: vẫn đúng 5 hình dạng ấy. Vậy chỉ cần nhớ <b>count[k]</b>, số cây có k nút.", "Swap 1, 2, 3 for 7, 8, 9 and the same 5 shapes remain. So just remember <b>count[k]</b>, the number of trees with k nodes."], { view: "shapes", twice: true, lines: [0] });
    const mid = Math.floor((n - 1) / 2);
    push(2, ["Chọn gốc, rồi nhân hai bên", "Pick the root, multiply the sides"], [`Gốc ở vị trí ${mid + 1}: bên trái ${mid} nút, bên phải ${n - 1 - mid} nút. Hai bên <b>không ảnh hưởng nhau</b>, nên số cây là tích.`, `Root at place ${mid + 1}: ${mid} node${s(mid)} on the left, ${n - 1 - mid} on the right. The sides <b>do not affect each other</b>, so the counts multiply.`], { view: "table", k: n, rows: [mid], idea: true, lines: [4, 5, 6] });
    count[0] = 1;
    push(2, ["Cây rỗng: một cách", "The empty tree: one way"], ["<b>count[0] = 1</b>. Một bên không có nút nào cũng là một cách. Nếu ghi 0, mọi tích có bên rỗng sẽ thành 0.", "<b>count[0] = 1</b>. A side with no nodes is still one way. With 0 here, every product with an empty side would become 0."], { view: "table", at: 0, lines: [1, 2] });
    for (let k = 1; k <= n; k++) {
      const parts = Array.from({ length: k }, (_, j) => count[j] * count[k - 1 - j]), sum = parts.reduce((a, b) => a + b, 0);
      if (k === 3) for (let j = 0; j < k; j++) push(2, [`3 nút, gốc ở vị trí ${j + 1}`, `3 nodes, root at place ${j + 1}`], [`Bên trái ${j} nút, bên phải ${2 - j} nút: ${count[j]} × ${count[2 - j]} = <b>${parts[j]}</b> cây.`, `${j} node${s(j)} on the left, ${2 - j} on the right: ${count[j]} × ${count[2 - j]} = <b>${parts[j]}</b> tree${s(parts[j])}.`], { view: "table", k, rows: Array.from({ length: j + 1 }, (_, i) => i), now: j, lines: [4, 5, 6] });
      count[k] = sum;
      const show = (l) => parts.map((p) => num(p)[l]).join(" + ");
      push(2, [`count[${k}] = ${num(sum)[0]}`, `count[${k}] = ${num(sum)[1]}`],
        k === 1 ? ["Chỉ có một nút: nó là gốc, hai bên rỗng. 1 × 1 = <b>1</b>.", "A single node: it is the root and both sides are empty. 1 × 1 = <b>1</b>."]
          : [`Gốc có thể ở ${k} vị trí. Cộng các tích: ${show(0)} = <b>${num(sum)[0]}</b>.`, `The root can be in ${k} places. Add the products: ${show(1)} = <b>${num(sum)[1]}</b>.`],
        { view: "table", k, rows: parts.map((_, j) => j), sum: true, lines: [3, 4, 5, 6] });
    }
    if (count[n] !== catalan(n)) throw new Error("the table differs from the closed form");
    const end = { view: "table", at: n };
    push(3, [`Đáp án: ${total[0]}`, `Answer: ${total[1]}`], [`Có <b>${total[0]}</b> cây tìm kiếm khác nhau với n = ${n}.`, `For n = ${n} there ${catalan(n) === 1 ? "is" : "are"} <b>${total[1]}</b> different search tree${s(catalan(n))}.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cỡ k cộng k tích: thời gian <b>O(n²)</b>. Chỉ giữ một bảng: bộ nhớ <b>O(n)</b>. Đây là dãy <b>số Catalan</b>.", "Each size k adds k products: <b>O(n²)</b> time. One table is kept: <b>O(n)</b> memory. These are the <b>Catalan numbers</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đếm cây: hỏi <b>gốc nằm ở đâu</b>, nhân số cách của hai bên, rồi cộng mọi vị trí gốc.", "To count trees: ask <b>where the root is</b>, multiply the ways of both sides, then add over every place of the root."], end);
    return { n, answer: count[n], steps };
  },

  draw(st, g, { n }) {
    const { W } = g, phone = W < 500, num = (x) => [x.toLocaleString("vi"), x.toLocaleString("en")];
    const rh = phone ? 32 : 36, ty = 60, first = ty + 66;
    g.text("floor", 0, first + n * rh + 22, "");
    if (st.view === "shapes") {
      // The five shapes with three nodes, as [value, depth, parent]; the value fixes the column.
      const F = [[[1, 0], [2, 1, 0], [3, 2, 1]], [[1, 0], [3, 1, 0], [2, 2, 1]], [[2, 0], [1, 1, 0], [3, 1, 0]], [[3, 0], [1, 1, 0], [2, 2, 1]], [[3, 0], [2, 1, 0], [1, 2, 1]]];
      const cell = Math.min(W / 5, 160), p = Math.min(34, cell * .3), d = Math.min(phone ? 21 : 32, p + 2), lh = d + 8;
      (st.twice ? [0, 6] : [0]).forEach((add, r) => F.forEach((f, k) => {
        const x0 = W / 2 + (k - 2) * cell - p, y0 = (st.twice ? 46 : 50) + r * (3 * lh + 34), P = ([v, dep]) => [x0 + (v - 1) * p, y0 + dep * lh];
        if (!k) g.text("sl" + r, W / 2, y0 - d / 2 - 16, add ? ["các số 7, 8, 9", "numbers 7, 8, 9"] : ["các số 1, 2, 3", "numbers 1, 2, 3"], { size: 15, bold: true, c: r ? "g1" : "g0" });
        f.forEach((q, i) => { if (i) g.line(`se${r},${k},${i}`, ...P(f[q[2]]), ...P(q), { c: "soft", w: 1.8 }); });
        f.forEach((q, i) => g.box(`sn${r},${k},${i}`, ...P(q), d, d, { t: String(q[0] + add), size: Math.max(13, d * .52), r: d / 2, c: r ? "g1" : "g0", fill: "tint", on: !i }));
      }));
      return;
    }
    if (st.view === "ask") {
      const c = Math.min(48, (W - 10) / n);
      for (let i = 1; i <= n; i++) g.box("q" + i, W / 2 + (i - (n + 1) / 2) * c, 40, c - 6, c - 6, { t: String(i), size: 19, r: c / 2, c: "g0", fill: "tint" });
      g.line("qa", W / 2, 74, W / 2, 104, { arrow: true, w: 3 });
      g.box("qr", W / 2, 136, 170, 48, { t: ["? cây", "? trees"], size: 22, c: "red", on: true, fill: "tint" });
      return;
    }
    if (st.view === "grow") {
      const w = [phone ? 44 : 70, phone ? 134 : 220, phone ? 134 : 220], gap = phone ? 8 : 16, X = (k) => W / 2 - (w[0] + w[1] + w[2] + 2 * gap) / 2 + w.slice(0, k).reduce((a, b) => a + b + gap, 0) + w[k] / 2;
      [["n", "n"], ["số cây", "trees"], ["lần gọi (3ⁿ)", "calls (3ⁿ)"]].forEach((h, k) => { if (k <= st.col) g.text("gh" + k, X(k), 24, h, { size: 15, bold: true, c: k === st.col ? "red" : "ink" }); });
      st.rows.forEach((row, r) => [String(row.k), row.trees, row.calls].forEach((t, k) => { if (k <= st.col) g.box(`g${r},${k}`, X(k), 62 + r * 52, w[k], 40, { t, size: phone ? 16 : 19, c: k === st.col ? "red" : "line", fill: k === st.col ? "tint" : "pane", on: k === st.col && r === st.rows.length - 1 }); }));
      return;
    }
    // The table count[0..n], and under it one line of nodes for every place of the root.
    const c = Math.min(phone ? 54 : 84, (W - 4) / (n + 1)), X = (i) => W / 2 + (i - n / 2) * c, one = st.now ?? (st.idea ? st.rows[0] : null), at = st.k ?? st.at;
    g.text("tt", W / 2, 16, ["count[k]: số cây có k nút", "count[k]: trees with k nodes"], { size: 15, bold: true, c: "ink" });
    for (let i = 0; i <= n; i++) {
      const L = one !== null && i === one, R = one !== null && i === st.k - 1 - one, col = i === at ? "red" : L ? "g0" : R ? "g1" : "line", v = st.count[i];
      g.box("c" + i, X(i), ty, c - 5, 34, { t: v === null ? i === at && st.k ? "?" : "" : num(v), size: Math.min(18, (c - 8) / (v === null ? 1 : String(v).length) * 1.6), c: col, fill: col === "line" ? "pane" : "tint", on: col !== "line", bold: i === at });
      if (L && R) g.box("both", X(i), ty, c + 1, 40, { layer: 0, c: "g1", fill: "none", edge: 2, r: 8 });
      g.text("k" + i, X(i), ty + 30, String(i), { size: 14, c: i === at ? "red" : "soft", bold: i === at });
    }
    if (st.k === undefined) return;
    const k = st.k, dot = phone ? 20 : 26, fw = phone ? 150 : 210, dw = n * dot, gap = phone ? 14 : 40, x0 = W / 2 - (dw + gap + fw) / 2 + dot / 2, fx = W / 2 + (dw + gap + fw) / 2;
    st.rows.forEach((j) => {
      const y = first + 12 + (st.idea ? 0 : j) * rh, dim = st.now !== undefined && j !== st.now;
      for (let i = 0; i < k; i++) g.box(`d${j},${i}`, x0 + (i + (n - k) / 2) * dot, y, dot - 3, dot - 3, { r: dot / 2, c: i === j ? "g2" : i < j ? "g0" : "g1", fill: i === j ? "solid" : "tint", on: false, dim });
      const a = st.count[j], b = st.count[k - 1 - j];
      const cx = fx - fw;
      g.text(`fa${j}`, cx + fw * .16, y, st.idea ? `count[${j}]` : num(a), { size: st.idea ? 15 : 17, c: "g0", bold: true, dim });
      g.text(`fx${j}`, cx + fw * (st.idea ? .44 : .4), y, "×", { size: 17, dim, c: "ink" });
      g.text(`fb${j}`, cx + fw * (st.idea ? .73 : .62), y, st.idea ? `count[${k - 1 - j}]` : num(b), { size: st.idea ? 15 : 17, c: "g1", bold: true, dim });
      if (!st.idea) g.text(`fp${j}`, fx, y, [`= ${num(a * b)[0]}`, `= ${num(a * b)[1]}`], { size: 17, c: "ink", bold: true, a: "end", dim });
    });
    if (st.idea) {
      const y = first + 46, x = (i) => x0 + i * dot, j = st.rows[0];
      g.text("ir", x(j), y, ["gốc", "root"], { c: "g2", bold: true, size: 15 });
    } else if (st.sum) g.text("sum", fx, first + 14 + k * rh, [`tổng = ${num(st.count[k])[0]}`, `sum = ${num(st.count[k])[1]}`], { a: "end", size: 17, bold: true, c: "red" });
    if (!st.idea) g.text("leg", x0 - dot / 2, first + 14 + k * rh, ["● đậm: gốc", "● solid: root"], { a: "start", size: 14, c: "g2" });
  },
};
