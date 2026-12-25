const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 64, Minimum Path Sum. Every cell of a cost grid takes the cheaper of the totals above and on its left, and a small arrow remembers which one won, so the cheapest route appears at the end. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]] },
    bait: { name: ["Mồi rẻ, bẫy đắt", "Cheap bait"], input: [[[2, 1, 1, 9], [3, 8, 9, 9], [2, 2, 1, 1]]] },
    wide: { name: ["2 hàng, 5 cột", "2 rows, 5 columns"], input: [[[1, 2, 6, 1, 3], [4, 1, 1, 5, 2]]] },
  },
  random() {
    const m = 3 + Math.floor(Math.random() * 2), n = 3 + Math.floor(Math.random() * 2);
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(Math.random() * 10)))];
  },
  code: [
    "best = [0] * cols",
    "for i, row in enumerate(grid):",
    "    for j in range(cols):",
    "        if i == 0 and j == 0: best[j] = row[j]",
    "        elif i == 0:",
    ["            best[j] = best[j - 1] + row[j]    # chỉ từ trái", "            best[j] = best[j - 1] + row[j]    # only from the left"],
    "        elif j == 0:",
    ["            best[j] = best[j] + row[j]        # chỉ từ trên", "            best[j] = best[j] + row[j]        # only from above"],
    "        else:",
    "            best[j] = min(best[j], best[j - 1]) + row[j]",
    "return best[-1]",
  ],

  record([G]) {
    const m = G.length, n = G[0].length, steps = [], T = G.map((r) => r.map(() => null)), from = G.map((r) => r.map(() => null));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, T: T.map((r) => [...r]), from: from.map((r) => [...r]), ...extra });
    const cost = (p) => p.reduce((x, [i, j]) => x + G[i][j], 0), sum = (p) => `${p.length > 1 ? `${p.map(([i, j]) => G[i][j]).join(" + ")} = ` : ""}`;
    // Independent answer: the cheapest way from each cell to the goal, counted backwards.
    const rest = G.map((r) => [...r]);
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) if (i < m - 1 || j < n - 1) rest[i][j] += Math.min(rest[i + 1]?.[j] ?? Infinity, rest[i][j + 1] ?? Infinity);
    const want = rest[0][0];
    // The route shown first: the dearest of three simple ones, so that there is something to improve.
    const walk = (right) => { const p = [[0, 0]]; for (let i = 0, j = 0; i < m - 1 || j < n - 1;) { if (i === m - 1 || j < n - 1 && right(i, j)) j++; else i++; p.push([i, j]); } return p; };
    const edge = [walk(() => true), walk(() => false), walk((i, j) => i >= j)].reduce((p, q) => cost(q) > cost(p) ? q : p);

    push(0, ["Mỗi ô có một cái giá", "Every cell has a price"], ["Đi từ góc trên bên trái tới góc dưới bên phải, chỉ bước <b>phải</b> hoặc <b>xuống</b>. Bước vào ô nào thì trả giá của ô đó, kể cả ô đầu và ô cuối.", "Go from the top left to the bottom right, stepping only <b>right</b> or <b>down</b>. You pay for every cell you stand on, the first and last included."], { ends: true });
    push(0, ["Tìm tổng nhỏ nhất", "Find the smallest total"], [`Đường này tốn ${sum(edge)}<b>${cost(edge)}</b>. ${cost(edge) === want ? "Có đường nào <b>rẻ hơn</b> không?" : "Có đường <b>rẻ hơn</b>, và ta cần tổng rẻ nhất."}`, `This route costs ${sum(edge)}<b>${cost(edge)}</b>. ${cost(edge) === want ? "Is there a <b>cheaper</b> one?" : "There is a <b>cheaper</b> one, and we need the smallest total."}`], { ends: true, route: edge });

    const greedy = [[0, 0]];
    for (let i = 0, j = 0; i < m - 1 || j < n - 1;) { if (i === m - 1 || j < n - 1 && G[i][j + 1] <= G[i + 1][j]) j++; else i++; greedy.push([i, j]); }
    const gc = cost(greedy);
    push(1, ["Luôn bước sang ô rẻ hơn?", "Always step to the cheaper cell?"], gc > want ? [`Cách tham lam này tốn ${sum(greedy)}<b>${gc}</b>, trong khi có đường chỉ tốn <b>${want}</b>. Một bước rẻ bây giờ có thể dẫn vào vùng đắt về sau.`, `This greedy walk costs ${sum(greedy)}<b>${gc}</b>, while some route costs only <b>${want}</b>. A cheap step now can lead into an expensive area later.`]
      : [`Lần này cách tham lam tốn <b>${gc}</b>, đúng là rẻ nhất. Nhưng đó là <b>may mắn</b>: một bước rẻ bây giờ có thể dẫn vào vùng đắt về sau.`, `This time the greedy walk costs <b>${gc}</b>, which is the minimum. But that is <b>luck</b>: a cheap step now can lead into an expensive area later.`], { ends: true, route: greedy, bad: gc > want });
    let all = 1;
    for (let i = 1; i < m; i++) all = all * (n - 1 + i) / i;
    all = Math.round(all);
    push(1, ["Hay thử hết mọi đường?", "Or try every route?"], [`Lưới này có ${all} đường, thử hết còn được. Nhưng lưới 200 × 200 có số đường dài tới <b>119 chữ số</b>.`, `This grid has ${all} route${all === 1 ? "" : "s"}, so trying all is possible. But for a 200 × 200 grid the number of routes has <b>119 digits</b>.`], { ends: true });

    push(2, ["Vào một ô chỉ có hai lối", "Only two ways into a cell"], ["Đường rẻ nhất tới một ô phải đi qua ô <b>trên</b> hoặc ô <b>trái</b>. Nếu đã biết tổng rẻ nhất của hai ô đó, chỉ cần lấy <b>số nhỏ hơn</b> rồi cộng giá ô này.", "The cheapest route into a cell comes through the cell <b>above</b> or on the <b>left</b>. If we know the best totals of those two, take the <b>smaller</b> and add this cell's price."], { hint: m > 1 && n > 1, cur: m > 1 && n > 1 ? [m - 1, n - 1] : undefined, both: true });
    const best = Array(n).fill(0);
    best[0] = T[0][0] = G[0][0];
    push(2, ["Ô đầu tiên", "The first cell"], [`Tổng tới ô xuất phát chính là giá của nó: <b>${G[0][0]}</b>. Số nhỏ ở góc là giá, số lớn là <b>tổng rẻ nhất</b> tới ô đó.`, `The total at the start is just its price: <b>${G[0][0]}</b>. The small number in the corner is the price, the big one the <b>best total</b> to that cell.`], { cur: [0, 0], row: [...best], upto: 1, lines: [0, 1, 2, 3] });
    if (n > 1) {
      for (let j = 1; j < n; j++) { best[j] = T[0][j] = best[j - 1] + G[0][j]; from[0][j] = "L"; }
      push(2, ["Hàng đầu: chỉ từ bên trái", "Top row: only from the left"], [`Phía trên không có gì, nên cứ cộng dồn: <b>${best.join(", ")}</b>. Mảng <b>best</b> bên dưới giữ một hàng.`, `Nothing lies above, so keep adding up: <b>${best.join(", ")}</b>. The array <b>best</b> below holds one row.`], { rowAt: 0, row: [...best], upto: n, lines: [4, 5] });
    }
    const few = (m - 1) * n <= 12;
    for (let i = 1; i < m; i++) {
      const go = (j) => {
        const up = best[j], lf = j ? best[j - 1] : Infinity;
        best[j] = T[i][j] = Math.min(up, lf) + G[i][j]; from[i][j] = up <= lf ? "U" : "L";
        return [up, lf];
      };
      if (!few && i > 1) {
        for (let j = 0; j < n; j++) go(j);
        push(2, [`Điền nhanh hàng ${i + 1}`, `Row ${i + 1} in one go`], ["Vẫn quy tắc đó, từ trái sang phải: <b>min(trên, trái) + giá</b>. Mũi tên nhỏ cho biết ta đã chọn bên nào.", "The same rule, from left to right: <b>min(above, left) + price</b>. The small arrows show which one was chosen."], { rowAt: i, row: [...best], upto: n, lines: [6, 7, 8, 9] });
        continue;
      }
      for (let j = 0; j < n; j++) {
        const [up, lf] = go(j), v = G[i][j], at = { cur: [i, j], row: [...best], upto: j + 1 };
        if (!j) push(2, [`Cột đầu: ${up} + ${v} = ${best[0]}`, `First column: ${up} + ${v} = ${best[0]}`], ["Bên trái không có gì, chỉ vào được từ <b>trên</b>.", "Nothing lies on the left, so it can only be entered from <b>above</b>."], { ...at, pick: "U", lines: [6, 7] });
        else push(2, [`min(${up}, ${lf}) + ${v} = ${best[j]}`, `min(${up}, ${lf}) + ${v} = ${best[j]}`], up === lf ? [`Trên và trái đều là ${up}, chọn bên nào cũng được. Cộng giá ${v} thành <b>${best[j]}</b>.`, `Above and left are both ${up}, so either will do. Add the price ${v} to get <b>${best[j]}</b>.`]
          : [`Tới từ trên tốn ${up}, từ trái tốn ${lf}. Chọn bên <b>${up < lf ? "trên" : "trái"}</b> vì rẻ hơn, rồi cộng giá ${v}.`, `Coming from above costs ${up}, from the left ${lf}. Take <b>${up < lf ? "above" : "left"}</b>, the cheaper one, and add the price ${v}.`], { ...at, both: true, pick: from[i][j], lines: [8, 9] });
      }
    }
    const answer = best[n - 1], path = [[m - 1, n - 1]];
    while (path[0][0] || path[0][1]) { const [i, j] = path[0]; path.unshift(from[i][j] === "U" ? [i - 1, j] : [i, j - 1]); }
    if (answer !== want || cost(path) !== want) throw new Error("recorded run differs from counting backwards");
    const look = { goal: true, row: [...best], upto: n };
    push(3, ["Xong", "Done"], [`Ô cuối cho đáp án: tổng nhỏ nhất là <b>${answer}</b>.`, `The last cell holds the answer: the smallest total is <b>${answer}</b>.`], { ...look, lines: [10] });
    push(3, ["Lần ngược mũi tên", "Follow the arrows back"], [`Từ đích đi ngược các mũi tên, ta thấy một đường rẻ nhất: ${sum(path)}<b>${answer}</b>. Bài chỉ hỏi tổng nên code không cần lưu mũi tên.`, `Going back along the arrows from the goal shows a cheapest route: ${sum(path)}<b>${answer}</b>. Only the total is asked, so the code need not store arrows.`], { ...look, route: path });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô một phép min và một phép cộng: thời gian <b>O(m·n)</b>. Chỉ giữ một hàng: bộ nhớ <b>O(n)</b>.", "One min and one addition per cell: <b>O(m·n)</b> time. Only one row is kept: <b>O(n)</b> memory."], { ...look, route: path });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cùng khung với bài đếm đường 62 và 63, chỉ thay <b>cộng</b> bằng <b>min</b>. Tham lam nhìn một bước, còn quy hoạch động so được mọi đường.", "The same frame as the counting problems 62 and 63, with <b>min</b> in place of <b>plus</b>. Greedy sees one step; dynamic programming compares all routes."], { ...look, route: path });
    return { G, m, n, answer, steps };
  },

  draw(s, g, { G, m, n }) {
    const { W } = g, phone = W < 500, cell = Math.min((W - 4) / n, (phone ? 232 : 270) / m, 78), c = cell - 9, x0 = (W - cell * n) / 2, top = 24, X = (j) => x0 + (j + .5) * cell, Y = (i) => top + (i + .5) * cell, big = Math.min(23, c * .42);
    const is = (p, i, j) => p?.[0] === i && p[1] === j;
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
      const v = s.T[i][j], cur = is(s.cur, i, j), goal = i === m - 1 && j === n - 1, on = s.route?.some((p) => is(p, i, j)), hot = cur || s.goal && goal && !s.route;
      const src = s.cur && (is(s.cur, i + 1, j) ? "U" : s.both && is(s.cur, i, j + 1) ? "L" : null), won = src && src === s.pick;
      g.box(`c${i}-${j}`, X(j), Y(i), c, c, { c: hot || on && s.bad ? "red" : on ? "g1" : src ? won ? "g2" : "g0" : v !== null || s.rowAt === i ? "soft" : "line", fill: hot || on || src ? "tint" : "pane", on: !!(hot || on || won || s.rowAt === i || s.ends && (goal || !i && !j)), r: 5 });
      // Before a total is known the price stands alone; afterwards it moves to the corner.
      g.text(`p${i}-${j}`, v === null ? X(j) : X(j) - c * .3, v === null ? Y(i) : Y(i) - c * .3, String(G[i][j]), { size: v === null ? big : 13, c: v === null ? "ink" : "soft" });
      if (v !== null) g.text(`t${i}-${j}`, X(j) + c * .06, Y(i) + c * .12, String(v), { size: big, bold: true, c: "ink" });
      const f = s.from[i][j], way = on && s.route && s.goal, ac = way ? "g1" : cur ? "g2" : "soft", w = way || cur ? 4 : 2;
      if (f === "U") g.line(`f${i}-${j}`, X(j) + c * .06, Y(i) - c / 2 - 12, X(j) + c * .06, Y(i) - c / 2 + 5, { arrow: true, c: ac, w, layer: 2 });
      if (f === "L") g.line(`f${i}-${j}`, X(j) - c / 2 - 12, Y(i) + c * .12, X(j) - c / 2 + 5, Y(i) + c * .12, { arrow: true, c: ac, w, layer: 2 });
    }
    if (s.hint) {
      g.line("up", X(n - 1), Y(m - 2) + c / 2 - 4, X(n - 1), Y(m - 1) - c / 2 + 6, { arrow: true, c: "g0", w: 4, layer: 2 });
      g.line("lf", X(n - 2) + c / 2 - 4, Y(m - 1), X(n - 1) - c / 2 + 6, Y(m - 1), { arrow: true, c: "g0", w: 4, layer: 2 });
    }
    if (s.ends) {
      g.text("from", Math.max(32, X(0)), 11, ["xuất phát", "start"], { size: 14, bold: true, c: "ink" });
      g.text("goal", X(n - 1), top + m * cell + 12, ["đích", "goal"], { size: 14, bold: true, c: "ink" });
      const p = s.route || [];
      for (let k = 0; k + 1 < p.length; k++) {
        const [a, b] = p[k], [d, e] = p[k + 1], r = c / 2 - 4, right = e > b;
        g.line("r" + k, X(b) + (right ? r : 0), Y(a) + (right ? 0 : r), X(e) - (right ? r : 0), Y(d) - (right ? 0 : r), { c: s.bad ? "red" : "g1", w: 4, layer: 2, arrow: true });
      }
    }
    const y = top + m * cell + 14;
    if (s.row) {
      g.text("rl", W / 2, y, ["mảng best (viền đậm: đã cập nhật)", "array best (thick edge: updated)"], { size: 14, bold: true });
      s.row.forEach((v, j) => {
        const cur = s.cur && j === s.cur[1], done = j < s.upto;
        g.box("w" + j, X(j), y + 32, c, 34, { t: v, size: Math.min(20, c * .4), c: cur ? "red" : done ? "g2" : "g0", fill: "tint", on: done, r: 5 });
      });
    }
    g.text("floor", 0, y + 42, "");
  },
};
