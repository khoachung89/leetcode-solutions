const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 329, Longest Increasing Path in a Matrix. Arrows point from every cell to its larger neighbours, then the grid is peeled layer by layer, starting from cells with no smaller neighbour. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a topological sort visualizer on a matrix.",
  limit: 400,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[7, 8, 9, 10], [6, 2, 4, 5], [5, 1, 8, 6], [3, 4, 6, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[9, 9, 4], [6, 6, 8], [2, 1, 1]]] },
    snake: { name: ["Đường ngoằn ngoèo", "A winding path"], input: [[[1, 2, 3], [6, 5, 4], [7, 8, 9]]] },
  },
  random() {
    const m = 3 + Math.floor(Math.random() * 2), n = 3 + Math.floor(Math.random() * 2);
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 12)))];
  },
  code: [
    ["for p in cells:                # near(p): các ô kề p", "for p in cells:                # near(p): cells next to p"],
    "    indeg[p] = sum(val[q] < val[p] for q in near(p))",
    "layer = [p for p in cells if indeg[p] == 0]",
    "length = 0",
    "while layer:",
    "    length += 1; nxt = []",
    "    for p in layer:",
    "        for q in near(p):",
    "            if val[q] > val[p]:",
    "                indeg[q] -= 1",
    "                if indeg[q] == 0: nxt.append(q)",
    "    layer = nxt",
    "return length",
  ],

  record([matrix]) {
    const m = matrix.length, n = matrix[0].length, N = m * n, val = matrix.flat(), steps = [];
    const near = (p) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [Math.floor(p / n) + a, p % n + b]).filter(([r, c]) => r >= 0 && r < m && c >= 0 && c < n).map(([r, c]) => r * n + c);
    const cells = val.map((_, p) => p), next = cells.map((p) => near(p).filter((q) => val[q] > val[p])), prev = cells.map((p) => near(p).filter((q) => val[q] < val[p])), edges = next.flat().length;
    const indeg = prev.map((x) => x.length), layerOf = Array(N).fill(0), layers = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, indeg: [...indeg], layerOf: [...layerOf], layers: layers.map((x) => [...x]), ...extra });
    const list = (ps) => { const v = ps.map((p) => val[p]); return v.length > 8 ? v.slice(0, 7).join(", ") + ", …" : v.join(", "); }, s = (k) => k === 1 ? "" : "s";

    push(0, ["Đi sao cho số luôn tăng", "Walk so that the numbers always rise"], ["Từ một ô được đi sang ô kề bên: lên, xuống, trái, phải. Số ở ô sau phải <b>lớn hơn hẳn</b> ô trước. Tìm đường đi <b>qua nhiều ô nhất</b>.", "From a cell we may step up, down, left or right. The next number must be <b>strictly larger</b>. Find the path that visits <b>the most cells</b>."]);
    const walk = [val.indexOf(Math.min(...val))];
    while (next[walk[walk.length - 1]].length) walk.push(next[walk[walk.length - 1]].reduce((a, b) => val[b] < val[a] ? b : a));
    push(0, ["Thử một đường", "Try one path"], walk.length > 1 ? [`Bắt đầu từ ô nhỏ nhất, luôn sang ô kề lớn hơn mà nhỏ nhất có thể: <b>${list(walk)}</b>, dài ${walk.length} ô. Liệu có đường nào dài hơn?`, `Start at the smallest cell and always step to the smallest larger neighbour: <b>${list(walk)}</b>, ${walk.length} cells. Is there anything longer?`]
      : [`Ô ${val[walk[0]]} này không có ô kề nào lớn hơn, nên đường chỉ dài 1 ô. Bắt đầu chỗ khác có dài hơn không?`, `This ${val[walk[0]]} has no larger neighbour, so the path has just 1 cell. Would another start be longer?`], { path: walk });

    // How often a plain search, started from every cell, enters each cell: the number of rising paths that end there.
    const byValue = [...cells].sort((a, b) => val[a] - val[b]), visits = Array(N).fill(1);
    for (const p of byValue) for (const q of prev[p]) visits[p] += visits[q];
    const total = visits.reduce((a, b) => a + b, 0), hot = visits.indexOf(Math.max(...visits)), big = (x) => x > 1e9 ? "> 10⁹" : String(x);
    push(1, ["Thử từ mọi ô, đi mọi hướng?", "From every cell, in every direction?"], total > N
      ? [`Lưới chỉ có ${N} ô, nhưng đi kiểu này ghé ô tổng cộng <b>${big(total)}</b> lần. Riêng ô ${val[hot]} được tính lại <b>${big(visits[hot])}</b> lần.`, `The grid has only ${N} cells, yet this visits cells <b>${big(total)}</b> times. The cell ${val[hot]} alone is worked out <b>${big(visits[hot])}</b> times.`]
      : [`Lưới này không có bước tăng nào nên mỗi ô chỉ ghé một lần. Nhưng khi có nhiều đường tăng, một ô bị <b>tính đi tính lại</b> theo mọi đường dẫn tới nó.`, `This grid has no rising step, so each cell is visited once. With many rising paths, a cell is <b>worked out again</b> for every path that reaches it.`], { visits, mark: total > N ? [hot] : [] });
    push(1, ["Ghi nhớ thì đủ nhanh, nhưng rất sâu", "Memory helps, but it goes deep"], ["Lưu kết quả của từng ô thì hết tính lại. Nhưng đệ quy có thể sâu bằng số ô: lưới 200 × 200 là <b>40.000 tầng</b>, dễ tràn ngăn xếp. Ta sẽ làm không cần đệ quy.", "Storing each cell's result ends the repeats. But recursion can be as deep as the number of cells: 200 × 200 means <b>40,000 levels</b>, which can overflow the stack. We will do it without recursion."]);

    push(2, ["Vẽ mũi tên từ nhỏ sang lớn", "Draw arrows from small to large"], [`Mỗi cặp ô kề nhau có một mũi tên về phía số lớn hơn, bằng nhau thì không có. Có ${edges} mũi tên. Số luôn tăng nên <b>không thể đi vòng</b> về chỗ cũ.`, `Each pair of neighbours gets an arrow towards the larger number, and none if they are equal. That makes ${edges} arrow${s(edges)}. Numbers only rise, so we can <b>never go in a circle</b>.`], { arrows: true });
    push(2, ["Đếm mũi tên đi vào", "Count the incoming arrows"], ["Mỗi ô ghi số ô kề <b>nhỏ hơn nó</b>. Ô ghi 0 không có gì đứng trước, nên mọi đường đi dài nhất đều <b>bắt đầu từ ô ghi 0</b>.", "Each cell notes how many neighbours are <b>smaller</b>. A cell with 0 has nothing before it, so every longest path <b>starts at a cell with 0</b>."], { arrows: true, count: true, mark: cells.filter((p) => !indeg[p]), lines: [0, 1, 2, 3] });

    let layer = cells.filter((p) => !indeg[p]), length = 0;
    while (layer.length) {
      length++;
      layers.push(layer);
      for (const p of layer) layerOf[p] = length;
      const cut = layer.flatMap((p) => next[p].map((q) => [p, q])), last = !cut.length, one = layer.length === 1;
      push(2, [`Lớp ${length}: ${layer.length} ô`, `Layer ${length}: ${layer.length} cell${s(layer.length)}`], [`${one ? "Ô" : "Các ô"} <b>${list(layer)}</b> không còn chờ ai. ${length === 1 ? `Đường dài nhất kết thúc ở ${one ? "đó" : "mỗi ô này"} chỉ có 1 ô.` : `Đường dài nhất kết thúc ở ${one ? "đó" : "mỗi ô này"} có đúng <b>${length} ô</b>.`}${last ? " Không còn mũi tên nào đi ra: hết." : ""}`,
        `${one ? "The cell" : "The cells"} <b>${list(layer)}</b> wait${one ? "s" : ""} for nobody. The longest path ending ${one ? "there" : "at each of them"} has ${length === 1 ? "just 1 cell" : `exactly <b>${length} cells</b>`}.${last ? " No arrow leaves this layer, so we are finished." : ""}`], { arrows: true, count: true, now: layer, length, lines: last ? [4, 5, 11, 12] : [4, 5] });
      const nxt = [];
      for (const [, q] of cut) if (!--indeg[q]) nxt.push(q);
      if (!last) push(2, [`Gỡ lớp ${length}`, `Peel layer ${length} off`], [`Bỏ ${cut.length} mũi tên đi ra từ lớp này, ô nhận mũi tên giảm số đếm. ${nxt.length === 1 ? "Ô" : "Các ô"} <b>${list(nxt)}</b> vừa về 0: đó là lớp kế tiếp.`, `Remove the ${cut.length} arrow${s(cut.length)} leaving this layer, and the cells they point to count down. <b>${list(nxt)}</b> just reached 0: the next layer.`], { arrows: true, count: true, cut: cut.map((e) => e.join()), mark: nxt, length, lines: [6, 7, 8, 9, 10, 11] });
      layer = nxt;
    }
    // Walk back from the last layer, one layer at a time.
    const path = [layers[length - 1][0]];
    while (layerOf[path[0]] > 1) path.unshift(prev[path[0]].find((q) => layerOf[q] === layerOf[path[0]] - 1));
    if (path.length !== length || path.some((p) => p === undefined)) throw new Error("no path of that length");

    const look = { arrows: true, count: true, path, length };
    push(3, [`Dài nhất: ${length} ô`, `Longest: ${length} cell${s(length)}`], length > 1 ? [`Bóc được ${length} lớp nên đáp án là <b>${length}</b>. Đi ngược từ lớp cuối về lớp 1 ta có một đường: <b>${list(path)}</b>.`, `We peeled ${length} layers, so the answer is <b>${length}</b>. Walking back from the last layer to layer 1 gives one such path: <b>${list(path)}</b>.`] : ["Chỉ có một lớp vì không ô nào có hàng xóm lớn hơn. Đáp án là <b>1</b>.", "There is only one layer, since no cell has a larger neighbour. The answer is <b>1</b>."], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi ô vào đúng một lớp, mỗi mũi tên bị gỡ đúng một lần, mỗi ô có nhiều nhất 4 hàng xóm: <b>O(m · n)</b> thời gian và bộ nhớ.", "Each cell joins exactly one layer, each arrow is removed once, and a cell has at most 4 neighbours: <b>O(m · n)</b> time and memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi bước đi chỉ có <b>một chiều</b> (luôn tăng), đó là đồ thị không vòng. Bóc từng lớp, và <b>số lớp chính là độ dài</b> đường dài nhất.", "When steps go <b>one way only</b> (always up), the graph has no cycles. Peel it layer by layer, and <b>the number of layers is the length</b> of the longest path."], look);
    return { m, n, val, next, answer: length, steps };
  },

  draw(st, g, { m, n, val, next, answer }) {
    const { W } = g, phone = W < 500, side = W >= 900, gap = phone ? 24 : 32, cw = Math.min(phone ? 76 : 104, (W - 4 - gap * (n - 1)) / n), ch = phone ? Math.min(54, 60) : Math.min(66, (400 - gap * (m - 1)) / m);
    const gridW = n * cw + (n - 1) * gap, listW = side ? 300 : 0, x0 = (W - gridW - (side && st.count ? listW + 70 : 0)) / 2, X = (p) => x0 + (p % n) * (cw + gap) + cw / 2, Y = (p) => 4 + Math.floor(p / n) * (ch + gap) + ch / 2;
    const onPath = new Set((st.path || []).slice(1).map((q, i) => st.path[i] + "," + q));
    if (st.arrows || st.path) next.forEach((qs, p) => qs.forEach((q) => {
      const key = p + "," + q, dx = Math.sign(X(q) - X(p)), dy = Math.sign(Y(q) - Y(p)), a = [X(p) + dx * (cw / 2 + 3), Y(p) + dy * (ch / 2 + 3)], b = [X(q) - dx * (cw / 2 + 4), Y(q) - dy * (ch / 2 + 4)], cut = st.cut?.includes(key), path = onPath.has(key), dead = st.layerOf[p] && !st.now?.includes(p) && !cut && !path;
      if (!st.arrows && !path) return;
      g.line("e" + key, ...a, ...b, { arrow: true, c: path || cut ? "red" : dead ? "line" : "soft", w: path ? 4 : cut ? 3 : 2, dash: cut });
    }));
    val.forEach((v, p) => {
      const mark = st.mark?.includes(p), now = st.now?.includes(p), path = st.path?.includes(p), done = st.layerOf[p], c = now || path ? "red" : mark ? "g1" : done ? "g2" : "line", note = st.visits || st.count, vy = Y(p) - (note ? ch * .16 : 0);
      g.box("c" + p, X(p), Y(p), cw, ch, { c, fill: now || path || mark || done ? "tint" : "pane", on: now || path || mark });
      g.text("v" + p, X(p), vy, v, { size: phone ? 20 : 24, c: "ink", bold: true });
      if (st.visits) g.text("k" + p, X(p), Y(p) + ch * .29, v === undefined ? "" : (st.visits[p] > 1e6 ? "> 10⁶" : st.visits[p]) + " ×", { size: phone ? 13 : 15, c: mark ? "g1" : "soft", bold: mark });
      else if (st.count) g.text("k" + p, X(p), Y(p) + ch * .29, done ? [`lớp ${done}`, `layer ${done}`] : [`còn ${st.indeg[p]}`, `${st.indeg[p]} in`], { size: phone ? 13 : 15, c: now || path ? "red" : done ? "g2" : mark ? "g1" : "soft", bold: !!(done || mark) });
    });
    const bottom = 4 + m * ch + (m - 1) * gap;
    // Wide screens also list the layers.
    if (side && st.count) {
      const lx = x0 + gridW + 70, rh = Math.min(40, (bottom - 26) / Math.max(answer, 1));
      g.text("lt", lx, 12, ["Các lớp đã bóc", "Layers so far"], { a: "start", size: 15, bold: true });
      st.layers.forEach((ps, i) => {
        const y = 26 + (i + .5) * rh, wide = Math.min(rh - 6, 30), step = Math.min(wide + 6, (listW - 66) / Math.max(1, ps.length));
        g.text("ln" + i, lx, y, [`lớp ${i + 1}`, `layer ${i + 1}`], { a: "start", size: 14 });
        ps.forEach((p, q) => g.box("l" + p, lx + 66 + q * step + wide / 2, y, Math.min(wide, step - 2), wide, { t: val[p], size: 14, r: 5, c: st.now?.includes(p) || st.path?.includes(p) ? "red" : "g2", fill: "tint", on: st.path?.includes(p), from: [X(p), Y(p)] }));
      });
    }
    g.text("floor", 0, bottom - 6, "");
  },
};
