const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1210, Minimum Moves to Reach Target with Rotations. A two-cell snake slides and turns through a grid, and breadth-first search runs over its position and direction together. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a BFS state visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 1, 1], [0, 0, 1, 1], [1, 0, 0, 1], [1, 0, 0, 0]]] },
    open: { name: ["Bảng trống", "Empty grid"], input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]] },
    stuck: { name: ["Bị kẹt", "Stuck"], input: [[[0, 0, 0, 1], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 0, 0]]] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 2), g = Array.from({ length: n }, () => Array.from({ length: n }, () => (Math.random() < 0.2 ? 1 : 0))); g[0][0] = g[0][1] = g[n - 1][n - 1] = g[n - 1][n - 2] = 0; return [g]; },
  code: [
    ["queue = [(0, 0, ngang)]    # (ô đuôi, hướng)", "queue = [(0, 0, across)]   # (tail cell, direction)"],
    "while queue:",
    "    r, c, o = queue.popleft()",
    ["    if (r, c, o) == (n-1, n-2, ngang): return moves", "    if (r, c, o) == (n-1, n-2, across): return moves"],
    ["    if o == ngang:", "    if o == across:"],
    ["        phải: cần ô trước đầu trống", "        right: the cell ahead is free"],
    ["        xuống, xoay: cần 2 ô dưới trống", "        down, turn: both cells below are free"],
    ["    else:   # dọc", "    else:   # upright"],
    ["        xuống: cần ô dưới đầu trống", "        down: the cell below the head is free"],
    ["        phải, xoay: cần 2 ô bên phải trống", "        right, turn: both cells to the right are free"],
    "return -1",
  ],

  record([grid]) {
    const n = grid.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, free = (r, c) => r < n && c < n && grid[r][c] === 0, key = (q) => q.join(",");
    const NAME = { R: ["sang phải", "right"], D: ["xuống", "down"], T: ["xoay", "turn"] };
    const next = ([r, c, o]) => { const z = []; if (!o) { if (free(r, c + 2)) z.push(["R", [r, c + 1, 0]]); if (free(r + 1, c) && free(r + 1, c + 1)) z.push(["D", [r + 1, c, 0]], ["T", [r, c, 1]]); } else { if (free(r + 2, c)) z.push(["D", [r + 1, c, 1]]); if (free(r, c + 1) && free(r + 1, c + 1)) z.push(["R", [r, c + 1, 1]], ["T", [r, c, 0]]); } return z; };
    const goal = key([n - 1, n - 2, 0]), dist = { "0,0,0": 0 }, from = {}, levels = [[[0, 0, 0]]];
    while (levels.at(-1).length && dist[goal] === undefined) { const nx = []; for (const q of levels.at(-1)) for (const [m, t] of next(q)) if (dist[key(t)] === undefined) { dist[key(t)] = levels.length; from[key(t)] = [m, q]; nx.push(t); } levels.push(nx); }
    if (!levels.at(-1).length) levels.pop();
    const answer = dist[goal] ?? -1;
    // check: relax every move until nothing changes
    const rel = { "0,0,0": 0 }; for (let ch = true; ch;) { ch = false; for (const k of Object.keys(rel)) for (const [, t] of next(k.split(",").map(Number))) if (!(rel[key(t)] <= rel[k] + 1)) { rel[key(t)] = rel[k] + 1; ch = true; } }
    if ((rel[goal] ?? -1) !== answer) throw new Error(`relaxation gives ${rel[goal]}, not ${answer}`);
    const dot = grid.map((row) => row.map(() => false)); for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) dot[r][c] = !grid[r][c] && ((!r && !c) || (r && dot[r - 1][c]) || (c && dot[r][c - 1])); const lone = dot[n - 1][n - 2] ? 2 * n - 3 : -1;
    const path = []; if (answer >= 0) for (let k = goal; from[k]; k = key(from[k][1])) path.unshift([from[k][0], k.split(",").map(Number)]);
    const start = [0, 0, 0], end = [n - 1, n - 2, 0], one = (snake, x = {}) => ({ mode: "one", snake, ...x }), two = (d, x = {}) => ({ mode: "two", d, ...x });

    push(0, ["Con rắn dài hai ô", "A snake two cells long"], ["Rắn nằm ngang ở góc trên trái, phải tới <b>nằm ngang ở góc dưới phải</b>. Ô đen là tường. Tìm <b>ít bước nhất</b>.", "The snake starts across the top-left corner and must end <b>across the bottom-right corner</b>. Dark cells are walls. Find the <b>fewest moves</b>."], one(start, { goal: true }));
    push(0, ["Ba kiểu đi", "Three kinds of move"], ["Rắn <b>sang phải</b>, <b>xuống</b>, hoặc <b>xoay</b> quanh đuôi giữa ngang và dọc.", "The snake slides <b>right</b>, slides <b>down</b>, or <b>turns</b> around its tail between across and upright."], { mode: "rule", words: false });
    push(1, ["Coi rắn như một ô?", "Treat the snake as one cell?"], lone < 0 ? ["Một ô cũng <b>không có đường</b> tới đích, nên rắn càng không.", "Even a single cell has <b>no route</b> to the end, so neither does the snake."] : answer < 0 ? [`Một ô thì tới được sau ${lone} bước, nhưng <b>rắn bị kẹt</b> vì chỗ rẽ quá hẹp.`, `A single cell gets there in ${lone} moves, but <b>the snake is stuck</b>: the corner is too tight.`] : answer === lone ? [`Ở đây kết quả trùng nhau (${lone}). Nhưng bảng chật thì rắn phải <b>xoay</b> hoặc <b>bị kẹt</b>.`, `Here the answers agree (${lone}). But in a tight grid the snake must <b>turn</b> or gets <b>stuck</b>.`] : [`Một ô chỉ cần ${lone} bước. Rắn phải <b>xoay để lọt qua</b> nên cần nhiều hơn.`, `A single cell needs only ${lone} moves. The snake must <b>turn to fit through</b>, so it needs more.`], one(start, { goal: true }));
    push(2, ["Nhớ cả chỗ lẫn hướng", "Remember place and direction"], ["Một trạng thái là <b>ô đuôi + hướng</b>. Vẽ hai bảng: rắn nằm ngang và rắn đứng dọc. Xoay là <b>nhảy sang bảng kia</b>.", "A state is <b>tail cell + direction</b>. Draw two boards, across and upright. A turn <b>jumps to the other board</b>."], two(0, { lines: [0] }));
    push(2, ["Khi nào đi được?", "When is a move allowed?"], ["Trượt dọc theo thân cần <b>một ô</b> trống. Trượt ngang thân hoặc xoay cần <b>cả hai ô</b> bên cạnh trống.", "Sliding along the body needs <b>one</b> free cell. Sliding sideways or turning needs <b>both cells</b> beside it."], { mode: "rule", words: true, lines: [4, 5, 6, 7, 8, 9] });
    const full = levels.length - 1, cap = Math.min(full, 12), at = ([r, c, o]) => [`${o ? "dọc" : "ngang"} (${r}, ${c})`, `${o ? "upright" : "across"} (${r}, ${c})`];
    for (let d = 1; d <= cap; d++) { const L = levels[d], done = d === answer, ls = (k) => L.slice(0, 3).map((q) => at(q)[k]).join(", ") + (L.length > 3 ? ", …" : ""), turns = L.filter((q) => from[key(q)][0] === "T").length; push(2, [`Sau ${d} bước: ${L.length} trạng thái mới`, `After ${s(d, "move", "moves")}: ${s(L.length, "new state", "new states")}`], done ? [`Tới <b>đích</b>. BFS đi theo từng lớp nên ${d} là <b>ít nhất</b>.`, `The <b>goal</b> is reached. BFS goes layer by layer, so ${d} is the <b>fewest</b>.`] : [`Tới được <b>${ls(0)}</b>${turns ? `, có ${turns} trạng thái nhờ xoay` : ""}.`, `Now reachable: <b>${ls(1)}</b>${turns ? `, ${turns} by turning` : ""}.`], two(d, { lines: done ? [3] : [1, 2, 4, 5, 6, 7, 8, 9] })); }
    if (full > cap) push(2, [`Đi tiếp tới bước ${full}`, `Continue to move ${full}`], ["Các lớp sau làm <b>y như vậy</b>.", "Later layers work <b>the same way</b>."], two(full, { lines: [1, 2] }));
    if (answer < 0) push(2, ["Không còn trạng thái mới", "No new states"], ["Hàng đợi đã <b>trống</b> mà chưa tới đích, nên trả về −1.", "The queue is <b>empty</b> before the goal is reached, so return −1."], two(full, { lines: [10] }));
    let last = start; const runs = []; path.forEach(([m, q]) => { if (runs.length && runs.at(-1).m === m && m !== "T") { runs.at(-1).k++; runs.at(-1).q = q; } else runs.push({ m, q, k: 1 }); });
    const trail = [start]; let used = 0; runs.forEach((x) => { used += x.k; push(3, [`Đi lại đường: ${NAME[x.m][0]}${x.k > 1 ? ` ${x.k} lần` : ""}`, `Retrace: ${NAME[x.m][1]}${x.k > 1 ? ` ${x.k} times` : ""}`], [`Đã dùng <b>${used} trên ${answer}</b> bước.`, `<b>${used} of ${answer}</b> moves used.`], one(x.q, { goal: true, trail: trail.slice() })); trail.push(x.q); last = x.q; });
    const fin = answer < 0 ? two(full) : one(last, { goal: true, trail });
    push(3, [`Kết quả: ${answer < 0 ? "−1" : answer}`, `Result: ${answer < 0 ? "−1" : answer}`], answer < 0 ? ["Rắn <b>không thể</b> tới đích.", "The snake <b>cannot</b> reach the goal."] : [`Rắn tới đích sau ít nhất <b>${answer} bước</b>.`, `The snake needs at least <b>${s(answer, "move", "moves")}</b>.`], fin);
    push(3, ["Chi phí", "Cost"], ["Có tối đa 2n² trạng thái, mỗi trạng thái thử 3 nước đi: thời gian và bộ nhớ <b>O(n²)</b>.", "There are at most 2n² states with 3 moves each: time and memory are <b>O(n²)</b>."], fin);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi vị trí chưa đủ để biết nước đi tiếp, hãy <b>thêm thông tin vào trạng thái</b> rồi vẫn chạy BFS như thường.", "When a position does not tell which moves come next, <b>add more to the state</b> and run the same BFS."], fin);
    return { answer, steps, dist, grid };
  },

  draw(st, g, { grid, dist }) {
    const { W } = g, side = W > 640, cx = W / 2, n = grid.length, H = side ? 250 : 236;
    g.text("floor", 0, H + 24, "");
    if (st.mode === "one") {
      const cs = Math.min(52, 228 / n), x0 = cx - (n * cs) / 2, y0 = 14 + (232 - n * cs) / 2, X = (c) => x0 + (c + 0.5) * cs, Y = (r) => y0 + (r + 0.5) * cs, gx = (r, c) => st.goal && r === n - 1 && c >= n - 2;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) g.box(`a${r}-${c}`, X(c), Y(r), cs - 3, cs - 3, grid[r][c] ? { c: "soft", fill: "solid" } : { c: gx(r, c) ? "g2" : "soft", fill: gx(r, c) ? "tint" : "pane", dash: gx(r, c) });
      const body = ([r, c, o], k, opt) => g.box(k, X(c + (o ? 0 : 0.5)), Y(r + (o ? 0.5 : 0)), (o ? 1 : 2) * cs - 12, (o ? 2 : 1) * cs - 12, { r: 14, ...opt });
      const [r, c, o] = st.snake; body(st.snake, "snake", { c: "g1", fill: "tint", on: true, layer: 1 });
      g.text("tl", X(c), Y(r), ["đuôi", "tail"], { size: 14, c: "ink", layer: 2 }); g.text("hd", X(c + (o ? 0 : 1)), Y(r + (o ? 1 : 0)), ["đầu", "head"], { size: 14, c: "ink", bold: true, layer: 2 });
      return;
    }
    const gap = side ? 90 : 18, m = st.mode === "rule" ? 3 : n, cs = Math.min(side ? 46 : 52, (W - gap - 8) / 2 / m, 200 / m), bw = m * cs;
    [0, 1].forEach((o) => {
      const x0 = cx + (o ? gap / 2 : -gap / 2 - bw), y0 = 38, X = (c) => x0 + (c + 0.5) * cs, Y = (r) => y0 + (r + 0.5) * cs;
      g.text(`h${o}`, x0 + bw / 2, 16, o ? ["Đứng dọc", "Upright"] : ["Nằm ngang", "Across"], { size: 15, bold: true, c: "ink" });
      if (st.mode === "rule") {
        const tag = o ? { "2,0": "↓", "0,1": "→ ↺", "1,1": "→ ↺" } : { "0,2": "→", "1,0": "↓ ↻", "1,1": "↓ ↻" };
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const t = tag[`${r},${c}`], along = t && t.length === 1; g.box(`m${o}${r}-${c}`, X(c), Y(r), cs - 3, cs - 3, { t: t || "", size: 18, bold: true, c: t ? (along ? "g3" : "g2") : "soft", fill: t ? "tint" : "pane", dim: !t }); }
        g.box(`ms${o}`, X(o ? 0 : 0.5), Y(o ? 0.5 : 0), (o ? 1 : 2) * cs - 12, (o ? 2 : 1) * cs - 12, { r: 14, c: "g1", fill: "tint", on: true, layer: 1 });
        g.text(`mt${o}`, X(0), Y(0), ["đuôi", "tail"], { size: 14, c: "ink", layer: 2 }); g.text(`mh${o}`, X(o ? 0 : 1), Y(o ? 1 : 0), ["đầu", "head"], { size: 14, bold: true, c: "ink", layer: 2 });
      } else for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const d = dist[`${r},${c},${o}`], see = d !== undefined && d <= st.d, now = see && d === st.d, goal = !o && r === n - 1 && c === n - 2; g.box(`b${o}${r}-${c}`, X(c), Y(r), cs - 3, cs - 3, grid[r][c] ? { c: "soft", fill: "solid" } : { t: see ? String(d) : "", size: 16, bold: true, c: now ? "g1" : see ? "g0" : goal ? "g2" : "soft", fill: see ? "tint" : "pane", on: now, dash: goal && !see }); }
    });
    g.text("lg", cx, 38 + bw + 20, st.mode === "rule" ? (st.words ? ["Ô có mũi tên phải trống mới đi được", "Cells with an arrow must be free for that move"] : ["→ sang phải, ↓ xuống, ↻ ↺ xoay", "→ right, ↓ down, ↻ ↺ turn"]) : ["Số ở ô đuôi: tới đó sau mấy bước", "Number at the tail cell: moves to get there"], { size: 14 });
  },
};
