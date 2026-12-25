const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 63, Unique Paths II. A robot moves right or down on a grid with walls; every free cell adds the routes from above and from the left, a wall passes on zero, and one rolling row below the grid holds the counts. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 0, 1, 0], [0, 1, 0, 0, 0], [0, 0, 0, 0, 0]]] },
    one: { name: ["Một bức tường", "One wall"], input: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]] },
    shut: { name: ["Bị chặn hết", "All blocked"], input: [[[0, 0, 1, 0], [0, 1, 0, 0], [1, 0, 0, 0]]] },
  },
  random() {
    const m = 3 + Math.floor(Math.random() * 2), n = 3 + Math.floor(Math.random() * 3);
    return [Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => i + j && i + j < m + n - 2 && Math.random() < .22 ? 1 : 0))];
  },
  code: [
    "ways = [0] * cols",
    ["ways[0] = 1    # một cách để đứng ở điểm xuất phát", "ways[0] = 1    # one way to be at the start"],
    "for row in obstacleGrid:",
    "    for j in range(cols):",
    "        if row[j] == 1:",
    ["            ways[j] = 0    # tường: không ai qua được", "            ways[j] = 0    # a wall: nobody gets through"],
    "        elif j > 0:",
    ["            ways[j] += ways[j - 1]    # trên + trái", "            ways[j] += ways[j - 1]    # above + left"],
    "return ways[-1]",
  ],

  record([G]) {
    const m = G.length, n = G[0].length, steps = [], T = G.map((r) => r.map(() => null)), walls = G.flat().filter(Boolean).length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, T: T.map((r) => [...r]), ...extra });
    const routes = (x) => x === 1 ? "1 route" : `${x} routes`;
    // Independent answer: count from the goal backwards; it also gives a valid route to draw.
    const left = G.map((r) => r.map(() => 0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) left[i][j] = G[i][j] ? 0 : i === m - 1 && j === n - 1 ? 1 : (left[i + 1]?.[j] ?? 0) + (left[i][j + 1] ?? 0);
    const want = left[0][0], good = [];
    if (want) for (let i = 0, j = 0; ;) { good.push([i, j]); if (i === m - 1 && j === n - 1) break; if (left[i][j + 1]) j++; else i++; }
    let all = 1;
    for (let i = 1; i < m; i++) all = all * (n - 1 + i) / i;
    all = Math.round(all);

    push(0, ["Lưới có tường chắn", "A grid with walls"], [`Robot đi từ góc trên bên trái tới góc dưới bên phải, chỉ bước <b>phải</b> hoặc <b>xuống</b>. ${walls ? `Có ${walls} ô là <b>tường</b>, không được bước vào.` : "Lưới có thể có <b>tường</b>, nhưng lần này không có."}`, `The robot goes from the top left to the bottom right, stepping only <b>right</b> or <b>down</b>. ${walls ? `${walls} cell${walls === 1 ? " is a <b>wall</b>" : "s are <b>walls</b>"} and cannot be entered.` : "There may be <b>walls</b>, but this grid has none."}`], { ends: true });
    push(0, ["Có bao nhiêu đường tới đích?", "How many routes get there?"], want ? [`Đây là một đường tránh được tường. Ta cần đếm <b>tất cả</b> các đường như vậy.`, `Here is one route that ${walls ? "avoids the walls" : "gets there"}. We need to count <b>all</b> such routes.`] : ["Lần này các bức tường <b>chặn hết</b> mọi đường. Thuật toán phải tự nhận ra điều đó và trả về 0.", "This time the walls <b>block every</b> route. The algorithm must find that out and return 0."], { ends: true, route: good });

    // Trap 1: the closed formula ignores walls. Trap 2: ones along the whole top row and left column.
    const w = G.flatMap((r, i) => r.map((x, j) => x ? [i, j] : null)).filter(Boolean).sort((a, b) => b[0] * b[1] - a[0] * a[1])[0], hit = [];
    if (w && w[0] + w[1]) {
      for (let j = 0; j <= w[1]; j++) if (!hit.length || !G[hit[hit.length - 1][0]][hit[hit.length - 1][1]]) hit.push([0, j]);
      for (let i = 1; i <= w[0]; i++) if (!G[hit[hit.length - 1][0]][hit[hit.length - 1][1]]) hit.push([i, w[1]]);
    }
    push(1, ["Dùng công thức của bài 62?", "Use the formula from problem 62?"], walls ? [`Không có tường thì có ${all} đường. Nhưng con số đó tính cả những đường <b>đâm vào tường</b>${hit.length ? " như đường này" : ""}. Trừ ra cũng khó, vì một đường có thể đụng nhiều bức tường.`, `Without walls there would be ${routes(all)}. But that counts routes that <b>run into a wall</b>${hit.length ? ", like this one" : ""}. Subtracting them is tricky, since one route may hit several walls.`]
      : [`Không có tường thì công thức cho ${all}, đúng. Nhưng chỉ cần <b>một bức tường</b> là nó sai, vì nó đếm cả đường đâm vào tường.`, `With no walls the formula gives ${all}, which is right. But <b>one wall</b> is enough to break it, as it counts routes through the wall.`], { ends: true, route: hit, crash: hit.length > 0 });
    const rw = G[0].indexOf(1), cw = G.findIndex((r) => r[0]), late = [];
    if (rw >= 0) for (let j = rw + 1; j < n; j++) if (!G[0][j]) late.push([0, j]);
    if (cw >= 0) for (let i = cw + 1; i < m; i++) if (!G[i][0]) late.push([i, 0]);
    const ones = G.map((r, i) => r.map((x, j) => !x && (!i || !j) ? 1 : null));
    push(1, ["Ghi 1 cho cả hàng đầu và cột đầu?", "Write 1 along the top and left edge?"], late.length ? [`Bài 62 làm vậy, ở đây thì <b>sai</b>. Ở hàng đầu và cột đầu chỉ có một đường đi thẳng, nên các ô đỏ <b>nằm sau bức tường</b> phải là 0.`, `Problem 62 does that, but here it is <b>wrong</b>. Along the edge there is only the straight route, so the red cells <b>behind a wall</b> must be 0.`]
      : ["Bài 62 làm vậy. Ở lưới này không sao, nhưng nếu có tường ở mép, mọi ô <b>phía sau nó</b> trên mép đó phải là 0.", "Problem 62 does that. On this grid it does no harm, but with a wall on the edge every cell <b>behind it</b> on that edge must be 0."], { T: ones, late });

    const ways = Array(n).fill(0);
    ways[0] = 1;
    push(2, ["Vẫn là trên + trái, tường là 0", "Still above + left, walls are 0"], ["Vào một ô chỉ có thể từ ô trên hoặc ô trái, nên <b>cộng</b> hai số đó. Bức tường ghi <b>0</b>, thế là nó tự động không góp gì cho hàng xóm.", "A cell can only be entered from above or from the left, so <b>add</b> those two. A wall gets <b>0</b>, and so it simply gives nothing to its neighbours."]);
    push(2, ["Một mảng cho cả lưới", "One array for the whole grid"], ["<b>ways[j]</b> đếm số đường tới cột j. Lúc đầu chỉ ways[0] = 1: có một cách để đứng ở điểm xuất phát.", "<b>ways[j]</b> counts the routes to column j. At first only ways[0] = 1: there is one way to be at the start."], { row: [...ways], upto: 0, lines: [0, 1] });
    const few = m * n <= 16;
    for (let i = 0; i < m; i++) {
      if (!few && i > 1) {
        for (let j = 0; j < n; j++) { ways[j] = G[i][j] ? 0 : j ? ways[j] + ways[j - 1] : ways[j]; T[i][j] = ways[j]; }
        push(2, [`Điền nhanh hàng ${i + 1}`, `Row ${i + 1} in one go`], ["Vẫn quy tắc đó, từ trái sang phải: tường thì 0, còn lại thì <b>trên + trái</b>.", "The same rule, from left to right: 0 for a wall, otherwise <b>above + left</b>."], { rowAt: i, row: [...ways], upto: n, lines: [2, 3, 4, 5, 6, 7] });
        continue;
      }
      for (let j = 0; j < n; j++) {
        const up = ways[j], lf = j ? ways[j - 1] : 0, was = { cur: [i, j] };
        if (G[i][j]) {
          ways[j] = 0; T[i][j] = 0;
          push(2, ["Gặp tường: ghi 0", "A wall: write 0"], [up || lf ? `Dù trên có ${up} và trái có ${lf}, không đường nào đi qua được. Các ô sau sẽ <b>nhận 0</b> từ đây.` : "Không đường nào đi qua được. Các ô sau sẽ <b>nhận 0</b> từ đây.", up || lf ? `Although above has ${up} and left has ${lf}, no route gets through. Later cells <b>receive 0</b> from here.` : "No route gets through. Later cells <b>receive 0</b> from here."], { ...was, row: [...ways], upto: j + 1, lines: [4, 5] });
        } else if (!j) {
          T[i][0] = up;
          push(2, i ? [`Cột đầu: giữ nguyên ${up}`, `First column: keep ${up}`] : ["Ô xuất phát: 1", "The start: 1"], i ? [up ? "Bên trái không có gì, chỉ vào được từ trên. ways[0] <b>giữ nguyên</b>." : "Chỉ vào được từ trên, mà phía trên đã bị chặn. Cả phần dưới của cột này đều là <b>0</b>.", up ? "Nothing is on the left; it can only be entered from above. ways[0] <b>stays</b>." : "It can only be entered from above, and that is blocked. The rest of this column is <b>0</b> too."] : ["Robot đang đứng ở đây: đúng một cách.", "The robot stands here: exactly one way."], { ...was, ...(i ? { up: true } : {}), row: [...ways], upto: 1, lines: [2, 3] });
        } else {
          ways[j] = up + lf; T[i][j] = ways[j];
          push(2, [`${up} + ${lf} = ${ways[j]}`, `${up} + ${lf} = ${ways[j]}`], i ? ways[j] ? [`Trên góp ${up}${G[i - 1][j] ? " (tường)" : ""}, trái góp ${lf}${G[i][j - 1] ? " (tường)" : ""}. Có <b>${ways[j]}</b> đường tới ô này.`, `Above gives ${up}${G[i - 1][j] ? " (a wall)" : ""}, left gives ${lf}${G[i][j - 1] ? " (a wall)" : ""}. <b>${routes(ways[j])}</b> to this cell.`] : ["Cả hai phía đều là 0: robot <b>không thể</b> tới ô này.", "Both sides give 0: the robot <b>cannot</b> get to this cell."]
            : lf ? ["Hàng đầu không có gì ở trên, chỉ nhận từ bên trái. Đi thẳng nên vẫn <b>một đường</b>.", "The top row has nothing above and receives only from the left. Going straight, that is still <b>one route</b>."] : ["Hàng đầu chỉ nhận từ bên trái, mà bên trái là 0. Ô này <b>không tới được</b>.", "The top row receives only from the left, and that is 0. This cell <b>cannot be reached</b>."], { ...was, up: i > 0, lf: true, row: [...ways], upto: j + 1, lines: [6, 7] });
        }
      }
    }
    const answer = ways[n - 1];
    if (answer !== want) throw new Error("recorded run differs from counting backwards");
    const look = { goal: true, row: [...ways], upto: n };
    push(3, ["Xong", "Done"], answer ? [`Ô cuối cho đáp án: <b>${answer}</b> đường.${walls ? ` Nếu không có tường thì là ${all}.` : ""}`, `The last cell holds the answer: <b>${routes(answer)}</b>.${walls ? ` Without walls it would be ${all}.` : ""}`] : ["Ô cuối là <b>0</b>: không đường nào tới được đích.", "The last cell is <b>0</b>: no route gets to the goal."], { ...look, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô được xét một lần: thời gian <b>O(m·n)</b>. Chỉ giữ một hàng: bộ nhớ <b>O(n)</b>.", "Each cell is handled once: <b>O(m·n)</b> time. Only one row is kept: <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Vật cản không cần xử lý riêng cho từng đường. Chỉ cần cho nó giá trị <b>0</b>, phép cộng sẽ lo phần còn lại, kể cả ở mép lưới.", "Obstacles need no special care per route. Give them the value <b>0</b> and the addition does the rest, even along the edges."], look);
    return { G, m, n, answer, steps };
  },

  draw(s, g, { G, m, n }) {
    const { W } = g, phone = W < 500, cell = Math.min((W - 4) / n, (phone ? 232 : 262) / m, 66), c = cell - 5, x0 = (W - cell * n) / 2, top = 24, X = (j) => x0 + (j + .5) * cell, Y = (i) => top + (i + .5) * cell, size = Math.min(22, c * .44);
    const is = (p, i, j) => p?.[0] === i && p[1] === j;
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
      const v = s.T[i][j], wall = G[i][j], cur = is(s.cur, i, j), goal = i === m - 1 && j === n - 1, late = s.late?.some((p) => is(p, i, j)), hot = cur || late || s.goal && goal;
      const src = s.cur && (s.up && is(s.cur, i + 1, j) ? "g0" : s.lf && is(s.cur, i, j + 1) ? "g2" : null);
      g.box(`c${i}-${j}`, X(j), Y(i), c, c, { t: wall ? v === null ? c > 40 ? ["tường", "wall"] : "✕" : "0" : v ?? "", size: wall && v === null ? c > 40 ? 13 : 16 : size, c: wall ? "soft" : hot ? "red" : src || (wall || v !== null || s.rowAt === i ? "soft" : "line"), fill: wall ? "solid" : hot || src ? "tint" : "pane", on: !!(hot || src || s.rowAt === i || s.ends && (goal || !i && !j)), bold: hot, r: 5 });
      // A wall stays grey; its role in this step is a frame around it.
      if (wall && (hot || src)) g.box(`o${i}-${j}`, X(j), Y(i), c + 1, c + 1, { c: hot ? "red" : src, fill: "none", on: true, layer: 2, r: 6 });
    }
    if (s.ends) {
      g.text("from", Math.max(32, X(0)), 11, ["xuất phát", "start"], { size: 14, bold: true, c: "ink" });
      g.text("goal", X(n - 1), top + m * cell + 12, ["đích", "goal"], { size: 14, bold: true, c: "ink" });
    }
    const p = s.route || [];
    for (let k = 0; k + 1 < p.length; k++) {
      const [a, b] = p[k], [d, e] = p[k + 1], end = k === p.length - 2, cut = end ? s.crash ? c / 2 + 1 : 5 : 0;
      g.line("r" + k, X(b), Y(a), X(e) - (e > b ? cut : 0), Y(d) - (d > a ? cut : 0), { c: s.crash ? "red" : "g1", w: 4, layer: 2, arrow: end });
    }
    if (s.cur && s.up) g.line("up", X(s.cur[1]), Y(s.cur[0] - 1) + c * (G[s.cur[0] - 1][s.cur[1]] ? .53 : .3), X(s.cur[1]), Y(s.cur[0]) - c * .28, { arrow: true, c: "g0", w: 3, layer: 2 });
    if (s.cur && s.lf) g.line("lf", X(s.cur[1] - 1) + c * (G[s.cur[0]][s.cur[1] - 1] ? .53 : .36), Y(s.cur[0]), X(s.cur[1]) - c * .34, Y(s.cur[0]), { arrow: true, c: "g2", w: 3, layer: 2 });
    const y = top + m * cell + 14;
    if (s.row) {
      g.text("rl", W / 2, y, ["mảng ways (viền đậm: đã cập nhật)", "array ways (thick edge: updated)"], { size: 14, bold: true });
      s.row.forEach((v, j) => {
        const cur = s.cur && j === s.cur[1], done = j < s.upto;
        g.box("w" + j, X(j), y + 32, c, 34, { t: v, size: Math.min(20, c * .44), c: cur ? "red" : done ? "g2" : "g0", fill: "tint", on: done, r: 5 });
      });
    }
    g.text("floor", 0, y + 42, "");
  },
};
