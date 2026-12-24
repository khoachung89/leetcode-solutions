const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 987, Vertical Order Traversal of a Binary Tree. Every node gets a column and a row, and one sort by column, row and value gives the whole output. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a binary tree column view visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 8, 2, 5, 9, 3, 1, null, null, null, null, null, 6]] },
    three: { name: ["Ba nút cùng một ô", "Three in one spot"], input: [[1, 2, 3, 4, 5, 6, null, null, 9, 8, null, 7]] },
    chain: { name: ["Cây lệch", "Lopsided tree"], input: [[1, 2, null, 3, null, null, 4]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), out = [1 + R(9)], q = [1]; let left = 5 + R(4);
    while (q.length) { const d = q.shift(); for (let k = 0; k < 2; k++) if (d < 4 && left > 0 && R(4)) { out.push(1 + R(9)); q.push(d + 1); left--; } else out.push(null); }
    while (out.at(-1) === null) out.pop(); return [out];
  },
  code: [
    "records = []",
    "def visit(node, row, col):",
    "    if node is None: return",
    "    records.append((col, row, node.val))",
    "    visit(node.left,  row + 1, col - 1)",
    "    visit(node.right, row + 1, col + 1)",
    "visit(root, 0, 0)",
    "records.sort()             # col, row, val",
    "return groups of equal col, in order",
  ],

  record([tree]) {
    const nodes = [], steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const mk = (val, up, side) => { const v = { id: nodes.length, val, up, row: up ? up.row + 1 : 0, col: up ? up.col + side : 0 }; nodes.push(v); return v; };
    const q = [mk(tree[0])]; for (let i = 1; q.length && i < tree.length;) { const v = q.shift(); for (const side of [-1, 1]) { if (i < tree.length && tree[i] !== null) { const c = mk(tree[i], v, side); v[side < 0 ? "l" : "r"] = c; q.push(c); } i++; } }
    const pre = []; (function go(v) { if (!v) return; pre.push(v); go(v.l); go(v.r); })(nodes[0]);
    const n = nodes.length, small = n <= 12, cmp = (x, y) => x.col - y.col || x.row - y.row || x.val - y.val, sorted = [...pre].sort(cmp), cols = [...new Set(sorted.map((v) => v.col))], group = (c) => sorted.filter((v) => v.col === c), answer = cols.map((c) => group(c).map((v) => v.val));
    // Check another way: level by level, each level sorted by value, dropped into columns.
    const by = new Map(); for (let r = 0, L = [nodes[0]]; L.length; r++) { [...L].sort((x, y) => x.val - y.val).forEach((v) => by.set(v.col, [...(by.get(v.col) || []), v.val])); L = L.flatMap((v) => [v.l, v.r].filter(Boolean)); }
    if (JSON.stringify([...by].sort((x, y) => x[0] - y[0]).map((e) => e[1])) !== JSON.stringify(answer)) throw new Error("levels disagree");
    const ids = (xs) => xs.map((v) => v.id), tie = nodes.map((v) => nodes.filter((w) => w.col === v.col && w.row === v.row)).find((x) => x.length > 1), wrong = cols.find((c) => String(pre.filter((v) => v.col === c).map((v) => v.val)) !== String(group(c).map((v) => v.val))), s = (k, one, many) => `${k} ${k === 1 ? one : many}`;

    push(0, ["Một cây nhị phân", "A binary tree"], [`Cây có <b>${n} nút</b>. Ta nhìn nó <b>theo từng cột dọc</b>, từ trái sang phải.`, `The tree has <b>${s(n, "node", "nodes")}</b>. We read it <b>column by column</b>, from left to right.`], { bare: true });
    push(0, ["Tọa độ của mỗi nút", "Coordinates"], ["Gốc ở hàng 0, cột 0. Con trái xuống một hàng và <b>lùi một cột</b>, con phải xuống một hàng và <b>tiến một cột</b>.", "The root is at row 0, column 0. A left child goes down and <b>one column left</b>, a right child down and <b>one column right</b>."]);
    push(0, ["Thứ tự cần in", "The order we need"], tie ? [`Trong một cột, đi từ trên xuống. Nút nào <b>trùng cả hàng lẫn cột</b>, như ${tie.map((v) => v.val).join(" và ")}, thì số nhỏ trước.`, `Within a column, go top to bottom. Nodes sharing <b>both row and column</b>, like ${tie.map((v) => v.val).join(" and ")}, go smaller first.`] : ["Trong một cột, đi từ trên xuống. Nếu hai nút <b>trùng cả hàng lẫn cột</b> thì số nhỏ trước.", "Within a column, go top to bottom. If two nodes share <b>both row and column</b>, the smaller value goes first."], tie ? { hot: ids(tie) } : {});
    push(1, ["Gặp nút nào ghi luôn nút đó?", "Write nodes as we meet them?"], wrong !== undefined ? [`Duyệt cây rồi ghi thẳng vào cột thì cột ${wrong} thành <b>${pre.filter((v) => v.col === wrong).map((v) => v.val).join(", ")}</b>. Đúng ra phải là ${group(wrong).map((v) => v.val).join(", ")}.`, `Walking the tree and writing straight into columns gives column ${wrong} as <b>${pre.filter((v) => v.col === wrong).map((v) => v.val).join(", ")}</b>. It should be ${group(wrong).map((v) => v.val).join(", ")}.`] : ["Ở cây này thì may mắn đúng. Nhưng duyệt sâu có thể gặp <b>nút ở dưới trước nút ở trên</b> trong cùng một cột.", "It happens to work on this tree. But going deep first can meet <b>a lower node before a higher one</b> in the same column."], wrong !== undefined ? { band: wrong } : {});
    push(1, ["Duyệt theo từng hàng?", "Go level by level?"], tie ? [`Hết lộn trên dưới, nhưng ${tie.map((v) => v.val).join(" và ")} nằm <b>cùng một ô</b> thì vẫn phải so giá trị.`, `That fixes top and bottom, but ${tie.map((v) => v.val).join(" and ")} sit <b>in the same spot</b>, so their values still need comparing.`] : ["Hết lộn trên dưới, nhưng hai nút <b>cùng một ô</b> thì vẫn phải so giá trị.", "That fixes top and bottom, but two nodes <b>in the same spot</b> still need their values compared."], tie ? { hot: ids(tie) } : {});
    push(2, ["Ghi lại rồi sắp xếp một lần", "Record, then sort once"], ["Mỗi nút ghi thành bộ <b>(cột, hàng, giá trị)</b>. So các bộ từ trái sang phải chính là đúng thứ tự đề cần.", "Record each node as <b>(column, row, value)</b>. Comparing those from left to right is exactly the order we need."], { list: [], lines: [0] });
    if (small) pre.forEach((v, i) => push(2, [`Nút ${v.val}: (${v.col}, ${v.row}, ${v.val})`, `Node ${v.val}: (${v.col}, ${v.row}, ${v.val})`], v.up ? [`Con ${v.col < v.up.col ? "trái" : "phải"} của ${v.up.val}: hàng ${v.row}, <b>cột ${v.up.col} ${v.col < v.up.col ? "− 1" : "+ 1"} = ${v.col}</b>.`, `${v.col < v.up.col ? "Left" : "Right"} child of ${v.up.val}: row ${v.row}, <b>column ${v.up.col} ${v.col < v.up.col ? "− 1" : "+ 1"} = ${v.col}</b>.`] : ["Gốc đứng ở <b>hàng 0, cột 0</b>.", "The root stands at <b>row 0, column 0</b>."], { list: ids(pre.slice(0, i + 1)), at: v.id, lines: v.up ? [v.col < v.up.col ? 4 : 5, 3] : [6, 3] }));
    push(2, ["Sắp xếp các bộ", "Sort the records"], ["So <b>cột trước, rồi hàng, rồi giá trị</b>. Thứ tự lúc duyệt không còn quan trọng.", "Compare <b>column first, then row, then value</b>. The order we walked in no longer matters."], { list: ids(sorted), color: true, lines: [7] });
    if (small) cols.forEach((c, i) => push(2, [`Cột ${c}`, `Column ${c}`], [`Các bộ có cột ${c} đứng liền nhau: <b>${group(c).map((v) => v.val).join(", ")}</b>.`, `Records with column ${c} stand together: <b>${group(c).map((v) => v.val).join(", ")}</b>.`], { list: ids(sorted), color: true, band: c, upto: i, lines: [8] }));
    const end = { list: ids(sorted), color: true, upto: cols.length };
    push(3, [`Kết quả: ${cols.length} cột`, `Result: ${s(cols.length, "column", "columns")}`], [`Đọc từ trái sang phải: <b>${small ? answer.map((x) => `[${x.join(", ")}]`).join(" ") : "mỗi cột một nhóm"}</b>.`, `From left to right: <b>${small ? answer.map((x) => `[${x.join(", ")}]`).join(" ") : "one group per column"}</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Duyệt cây tốn O(n), sắp xếp tốn <b>O(n log n)</b>. Bộ nhớ <b>O(n)</b> cho các bộ đã ghi.", "The walk takes O(n) and the sort <b>O(n log n)</b>. Memory is <b>O(n)</b> for the records."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đề nêu nhiều mức ưu tiên, hãy <b>xếp chúng thành một bộ theo đúng thứ tự</b> rồi để phép sắp xếp lo.", "When a problem lists several priorities, <b>put them in one tuple in that order</b> and let the sort handle it."], end);
    return { answer, steps, nodes, pre: ids(pre), cols };
  },

  draw(st, g, { nodes, pre, cols }) {
    const { W } = g, side = W > 640, lo = cols[0], nc = cols.length, rows = Math.max(...nodes.map((v) => v.row)) + 1, p = Math.min(side ? 92 : 62, (W - 8) / nc), rh = Math.min(50, 200 / rows), z = Math.min(30, p * .62), top = 40, CC = (c) => "g" + (((c - lo) % 5 + 5) % 5);
    const cx = (c) => W / 2 + (c - lo - (nc - 1) / 2) * p, n = nodes.length, per = Math.min(n, side ? 8 : 4), lines = Math.ceil(n / per), H = top + rows * rh + 6;
    g.text("floor", 0, H + lines * 34 + 8, "");
    const X = (v) => { const mate = pre.map((i) => nodes[i]).filter((w) => w.col === v.col && w.row === v.row), k = mate.indexOf(v); return cx(v.col) + (k - (mate.length - 1) / 2) * (z + 1); }, Y = (v) => top + rh / 2 + v.row * rh;
    if (!st.bare) cols.forEach((c, i) => { const on = st.band === c; g.box("b" + c, cx(c), top + rows * rh / 2, p - 4, rows * rh + 4, { t: "", r: 6, c: on ? CC(c) : "line", fill: on ? "tint" : "pane", dim: on ? undefined : .6, layer: 0 }); g.text("bh" + c, cx(c), 22, c, { size: 16, bold: true, c: on || st.color ? CC(c) : "soft" }); });
    if (!st.bare) g.text("bl", W / 2, 5, ["cột", "column"], { size: 14, c: "soft" });
    nodes.forEach((v) => { if (v.up) g.line("e" + v.id, X(v.up), Y(v.up), X(v), Y(v), { c: st.at === v.id ? "g1" : "soft", w: st.at === v.id ? 3 : 1.5, layer: 0 }); });
    nodes.forEach((v) => { const on = st.at === v.id || st.hot?.includes(v.id), seen = st.list?.includes(v.id); g.box("n" + v.id, X(v), Y(v), z, z, { t: v.val, size: 16, bold: true, r: z / 2, c: st.color ? CC(v.col) : on ? "g1" : seen ? "g0" : "ink", fill: st.color || on || seen ? "tint" : "pane", on: on || st.band === v.col, layer: 1 }); });
    if (!st.list) return;
    const cw = Math.min(side ? 104 : 84, (W - 4) / per);
    st.list.forEach((id, i) => { const v = nodes[id], r = Math.floor(i / per), k = Math.min(per, n - r * per), on = st.at === id || st.band === v.col; g.box("r" + id, W / 2 + (i % per - (k - 1) / 2) * cw, H + 20 + r * 34, cw - 6, 28, { t: `${v.col}, ${v.row}, ${v.val}`, size: 15, bold: true, c: st.color ? CC(v.col) : st.at === id ? "g1" : "g0", fill: "tint", on, pop: st.at === id, dim: st.band !== undefined && !on ? .5 : undefined }); });
  },
};
