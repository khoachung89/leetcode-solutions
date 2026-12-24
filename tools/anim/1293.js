const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1293, Shortest Path in a Grid with Obstacles Elimination. A wave spreads one step at a time and each cell shows the most wall breaks left, so a later visit with more breaks still counts. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a breadth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 0, 0, 0], [0, 0, 0, 1, 0], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0]], 1] },
    walls: { name: ["Không đủ lượt phá", "Not enough breaks"], input: [[[0, 1, 1], [1, 1, 1], [1, 0, 0]], 1] },
    many: { name: ["Thừa lượt phá", "Plenty of breaks"], input: [[[0, 1, 1], [1, 1, 1], [1, 1, 0]], 4] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), m = 4, n = 4 + R(2), g = Array.from({ length: m }, () => Array.from({ length: n }, () => (Math.random() < 0.45 ? 1 : 0))); g[0][0] = g[m - 1][n - 1] = 0; return [g, 1 + R(2)]; },
  code: [
    "if k >= m + n - 2: return m + n - 2",
    ["best[ô] = -1; best[đầu] = k     # lượt phá còn lại nhiều nhất", "best[cell] = -1; best[start] = k   # most breaks left"],
    ["queue = [(đầu, k)]; steps = 0", "queue = [(start, k)]; steps = 0"],
    ["    lấy hết một lớp; gặp đích thì return steps", "    take one whole layer; at the target, return steps"],
    ["    for mỗi ô kề:", "    for each neighbour:"],
    ["        nleft = left - grid[kề]", "        nleft = left - grid[neighbour]"],
    ["        if nleft > best[kề]: best[kề] = nleft; queue.append(...)", "        if nleft > best[nb]: best[nb] = nleft; queue.append(...)"],
    "    steps += 1",
    "return -1",
  ],

  record([grid, k]) {
    const m = grid.length, n = grid[0].length, N = m * n, T = N - 1, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, wall = (p) => grid[Math.floor(p / n)][p % n], nb = (p) => { const r = Math.floor(p / n), c = p % n; return [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < m && b < n).map(([a, b]) => a * n + b); };
    // rule(left, best) decides whether an arrival is kept
    const bfs = (keep) => { const best = Array(N).fill(-1), par = new Map([[k, null]]); best[0] = k; let layer = [[0, k]], out = [], hit = null; for (let d = 0; layer.length; d++) { out.push({ cells: layer.map((x) => x[0]), best: best.slice(), again: layer.filter((x) => x[2]).map((x) => x[0]) }); hit = layer.find((x) => x[0] === T); if (hit) break; const nx = []; for (const [p, l] of layer) for (const q of nb(p)) { const z = l - wall(q); if (z >= 0 && keep(z, best[q])) { nx.push([q, z, best[q] >= 0]); best[q] = z; par.set(q * (k + 1) + z, p * (k + 1) + l); } } layer = nx; } const path = []; if (hit) for (let x = T * (k + 1) + hit[1]; x !== null && x !== undefined; x = par.get(x)) path.unshift(Math.floor(x / (k + 1))); return { d: hit ? out.length - 1 : -1, out, path }; };
    const free = k >= m + n - 2, real = bfs((z, b) => z > b), naive = bfs((_, b) => b < 0), answer = real.d, f = (x) => (x < 0 ? "−1" : String(x));
    { const ds = new Map([[k, 0]]), q = [[0, k]]; let a = -1; for (const [p, l] of q) { const d = ds.get(p * (k + 1) + l); if (p === T) { a = d; break; } for (const y of nb(p)) { const z = l - wall(y); if (z >= 0 && !ds.has(y * (k + 1) + z)) { ds.set(y * (k + 1) + z, d + 1); q.push([y, z]); } } } if (a !== answer) throw new Error(`search over all states gives ${a}, not ${answer}`); }
    const broke = real.path.filter(wall).length;

    push(0, ["Tới góc dưới bên phải", "Reach the bottom-right corner"], [`Đi từ <b>S</b> tới <b>T</b>, mỗi bước sang một ô kề. Được <b>phá tối đa ${k} bức tường</b>. Cần ít bước nhất.`, `Walk from <b>S</b> to <b>T</b>, one neighbour at a time. You may <b>break at most ${s(k, "wall", "walls")}</b>. Use the fewest steps.`], {});
    push(1, ["Mỗi ô chỉ ghé một lần?", "Visit each cell only once?"], naive.d !== answer ? [`Số trong ô là <b>lượt phá còn lại</b> khi tới lần đầu. Chỉ giữ lần đầu thì ra <b>${f(naive.d)}</b>, đáp án là <b>${f(answer)}</b>: tới sớm nhưng <b>đã phí lượt phá</b>.`, `Numbers are the <b>breaks left</b> on the first visit. Keeping only that gives <b>${f(naive.d)}</b>, but the answer is <b>${f(answer)}</b>: early, yet <b>the break is spent</b>.`] : [`Ở đây vẫn ra ${f(answer)}, nhưng <b>chỉ là may</b>. Tới sớm mà hết lượt phá có thể thua tới muộn còn lượt.`, `Here it still gives ${f(answer)}, but only <b>by luck</b>. Arriving early with no breaks can lose to arriving later with some.`], { best: naive.out.at(-1).best, bad: naive.d !== answer });
    push(2, ["Nhớ lượt phá còn lại", "Remember the breaks left"], [`Lan ra từng lớp bước. Mỗi ô nhớ <b>số lượt phá còn lại nhiều nhất</b>. Tới lại ô cũ chỉ đáng nếu <b>còn nhiều lượt hơn</b>.`, `Spread one step at a time. Each cell keeps the <b>most breaks left</b>. A second visit matters only with <b>more breaks left</b>.`], { best: real.out[0].best, cells: [0], d: 0, lines: [1, 2] });
    if (free) push(2, ["Thừa lượt phá thì đi thẳng", "With plenty of breaks, go straight"], [`Đường thẳng xuống góc dài ${m + n - 2} bước. Có ${k} lượt nên <b>phá hết tường trên đường</b> cũng được.`, `A direct path to the corner takes ${s(m + n - 2, "step", "steps")}. With ${s(k, "break", "breaks")} you can <b>break every wall on it</b>.`], { best: real.out[0].best, cells: [0], d: 0, lines: [0] });
    else { real.out.slice(1, 16).forEach((o, q) => { const d = q + 1, hit = o.cells.includes(T), ag = [...new Set(o.again)], w = o.cells.filter(wall).length; push(2, [`Sau ${d} bước`, `After ${s(d, "step", "steps")}`], hit ? ["<b>Tới đích</b>. Lớp nào xa hơn cũng tốn nhiều bước hơn, nên dừng.", "<b>The target is reached</b>. Every later layer takes more steps, so stop."] : ag.length ? [`<b>${ag.length > 1 ? `${ag.length} ô tím` : "Ô tím"} được ghé lại</b> vì lần này còn nhiều lượt phá hơn.`, `<b>The purple ${ag.length > 1 ? "cells are" : "cell is"} visited again</b>, because more breaks are left this time.`] : [`Tới ${o.cells.length} ô mới.${w ? ` ${w} ô là tường, <b>mất 1 lượt phá</b>.` : ""}`, `${s(o.cells.length, "new cell", "new cells")}.${w ? ` ${w === 1 ? "One is a wall" : `${w} are walls`}, which <b>costs 1 break</b>.` : ""}`], { best: o.best, cells: o.cells, again: ag, d, lines: hit ? [3] : ag.length ? [5, 6] : [4, 5, 6, 7] }); });
      if (answer < 0) push(2, ["Không lan được nữa", "The wave stops"], ["Mọi ô còn lại đều cần <b>nhiều lượt phá hơn</b>.", "Every remaining cell needs <b>more breaks</b>."], { best: real.out.at(-1).best, lines: [8] }); }
    const E = { best: real.out.at(-1).best, path: real.path, end: true };
    push(3, [`Kết quả: ${f(answer)}`, `Result: ${f(answer)}`], answer < 0 ? [`Không có đường nào phá nhiều nhất ${k} tường.`, `No path breaks at most ${s(k, "wall", "walls")}.`] : [`Đường ngắn nhất dài <b>${answer} bước</b>, ${broke ? `phá ${broke} tường` : "không phá tường nào"}.`, `The shortest path takes <b>${s(answer, "step", "steps")}</b> and breaks ${broke ? s(broke, "wall", "walls") : "no walls"}.`], { ...E, lines: free ? [0] : answer < 0 ? [8] : [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô được ghé lại tối đa k lần, mỗi lần với nhiều lượt phá hơn. Tổng cộng <b>m·n·k</b>.", "A cell is revisited at most k times, each time with more breaks left. In total <b>m·n·k</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có <b>nguồn lực bị tiêu dần</b>, đừng chỉ đánh dấu ô đã ghé. Hãy nhớ <b>còn bao nhiêu nguồn lực</b> ở đó.", "When a <b>resource gets used up</b>, do not just mark a cell as visited. Remember <b>how much is left</b> there."], E);
    return { answer, steps, grid, m, n, T, k };
  },

  draw(st, g, { grid, m, n, T, k }) {
    const { W } = g, M = Math.min(m, 6), Q = Math.min(n, 8), cs = Math.min(66, (W - 8) / Q, 280 / M), X = (p) => W / 2 + ((p % n) - (Q - 1) / 2) * cs, Y = (p) => cs / 2 + 4 + Math.floor(p / n) * cs, cur = new Set(st.cells || []), ag = new Set(st.again || []), pa = new Set(st.path || []);
    for (let r = 0; r < M; r++) for (let c = 0; c < Q; c++) { const p = r * n + c, w = grid[r][c], v = st.best && st.best[p] >= 0 ? st.best[p] : null, col = st.bad && p === T ? "red" : pa.has(p) ? "g1" : ag.has(p) ? "g3" : cur.has(p) ? "g1" : v !== null ? "g0" : p === T || p === 0 ? "g2" : w ? "soft" : "line"; g.box("c" + p, X(p), Y(p), cs - 5, cs - 5, { t: v !== null ? String(v) : p === 0 ? "S" : p === T ? "T" : "", size: 19, bold: true, c: col, fill: v === null && w ? "solid" : v !== null || p === T || p === 0 ? "tint" : "pane", on: cur.has(p) || pa.has(p) || (st.bad && p === T), r: 5, layer: 0 }); if (w && v !== null) g.box("w" + p, X(p), Y(p), cs - 15, cs - 15, { t: "", c: "red", fill: "none", dash: true, r: 3, layer: 1 }); }
    (st.path || []).slice(1).forEach((p, i) => { const a = st.path[i], dx = Math.sign(X(p) - X(a)), dy = Math.sign(Y(p) - Y(a)); g.line("p" + i, X(a) + dx * 14, Y(a) + dy * 14, X(p) - dx * 14, Y(p) - dy * 14, { c: "g1", w: 4, layer: 2 }); });
    const yb = M * cs + 24; g.text("floor", 0, yb + 8, ""); g.text("b", W / 2, yb, st.best ? [`số trong ô: lượt phá còn lại${st.d !== undefined ? ` · bước ${st.d}` : ""}`, `numbers: breaks left${st.d !== undefined ? ` · step ${st.d}` : ""}`] : [`lượt phá: ${k}`, `breaks: ${k}`], { size: 15, c: "ink" });
  },
};
