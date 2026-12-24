const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1368, Minimum Cost to Make at Least One Valid Path in a Grid. Following a sign is free and changing one costs 1, so a queue with two ends spreads one cost at a time. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a grid and 0-1 breadth-first search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 4, 1], [3, 2, 3, 1], [1, 4, 4, 1], [2, 1, 4, 2]]] },
    free: { name: ["Không phải đổi", "Nothing to change"], input: [[[1, 1, 3], [3, 2, 2], [1, 1, 4]]] },
    snake: { name: ["Biển xen kẽ", "Alternating rows"], input: [[[1, 1, 1, 1], [2, 2, 2, 2], [1, 1, 1, 1], [2, 2, 2, 2]]] },
  },
  random() { const c = 4 + Math.floor(Math.random() * 2), r = 3 + Math.floor(Math.random() * 2); return [Array.from({ length: r }, () => Array.from({ length: c }, () => 1 + Math.floor(Math.random() * 4)))]; },
  code: [
    ["dist = vô cùng, trừ dist[0][0] = 0", "dist = infinity, except dist[0][0] = 0"],
    "dq = deque([(0, 0)])",
    "while dq:",
    "    r, c = dq.popleft()",
    ["    if (r, c) là ô cuối: return dist[r][c]", "    if (r, c) is the last cell: return dist[r][c]"],
    ["    for mỗi ô kề:", "    for each neighbour:"],
    ["        w = 0 nếu đúng hướng biển, 1 nếu phải đổi", "        w = 0 if the sign points there, else 1"],
    ["        if dist[r][c] + w nhỏ hơn: cập nhật", "        if dist[r][c] + w is smaller: update it"],
    ["            w = 0: thêm vào đầu hàng;  w = 1: thêm vào cuối", "            w = 0: push to the front;  w = 1: to the back"],
  ],

  record([grid]) {
    const R = grid.length, C = grid[0].length, n = R * C, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), D = [[0, 1], [0, -1], [1, 0], [-1, 0]], G = (i) => grid[Math.floor(i / C)][i % C], nb = (i) => D.map(([a, b], k) => { const r = Math.floor(i / C) + a, c = (i % C) + b; return r >= 0 && r < R && c >= 0 && c < C ? [r * C + c, G(i) === k + 1 ? 0 : 1, k + 1] : null; }).filter(Boolean);
    const dist = Array(n).fill(Infinity), par = Array(n), done = Array(n).fill(false), q = [0]; dist[0] = 0; while (q.length) { const i = q.shift(); if (done[i]) continue; done[i] = true; for (const [j, w, k] of nb(i)) if (dist[i] + w < dist[j]) { dist[j] = dist[i] + w; par[j] = [i, w, k]; if (w) q.push(j); else q.unshift(j); } }
    const ans = dist[n - 1], path = [n - 1], turn = {}; while (path[0]) { const [i, w, k] = par[path[0]]; if (w) turn[i] = k; path.unshift(i); }
    const e = Array(n).fill(Infinity); e[0] = 0; for (let ch = true; ch;) { ch = false; for (let i = 0; i < n; i++) for (const [j, w] of nb(i)) if (e[i] + w < e[j]) { e[j] = e[i] + w; ch = true; } } if (e[n - 1] !== ans) throw new Error(`relaxing every move gives ${e[n - 1]}, not ${ans}`);
    const s = Array(n).fill(Infinity); s[0] = 0; const sp = Array(n); for (let i = 0; i < n; i++) for (const [j, w, k] of nb(i)) if ((k === 1 || k === 3) && s[i] + w < s[j]) { s[j] = s[i] + w; sp[j] = [i, w, k]; } const short = [n - 1], sturn = {}; while (short[0]) { const [i, w, k] = sp[short[0]]; if (w) sturn[i] = k; short.unshift(i); }
    const small = R <= 5 && C <= 6, cells = (z) => z.length;

    push(0, ["Đi theo biển chỉ đường", "Follow the signs"], ["Mỗi ô có một mũi tên. Đi theo mũi tên thì <b>miễn phí</b>, đổi hướng một mũi tên thì <b>tốn 1</b>. Từ góc trên trái tới góc dưới phải tốn ít nhất bao nhiêu?", "Every cell has an arrow. Following it is <b>free</b>, and turning one arrow <b>costs 1</b>. What is the least cost from the top left to the bottom right?"], {});
    push(1, ["Đường ngắn nhất?", "The shortest route?"], s[n - 1] > ans ? [`Đi <b>ít ô nhất</b> thì rẻ nhất cũng phải đổi <b>${s[n - 1]} biển</b>. Đi vòng xa hơn lại có thể <b>rẻ hơn</b>.`, `Using <b>the fewest cells</b> takes at least <b>${s[n - 1]} ${s[n - 1] === 1 ? "turn" : "turns"}</b>. A longer way round can be <b>cheaper</b>.`] : ["Ở đây đường ít ô nhất cũng là rẻ nhất. Nhưng nhiều bảng khác thì <b>đi vòng lại rẻ hơn</b>, nên đếm số ô là chưa đủ.", "Here the route with the fewest cells is also the cheapest. On other grids <b>a longer way round is cheaper</b>, so counting cells is not enough."], small && s[n - 1] > ans ? { path: short, turn: sturn, bad: true } : {});
    push(2, ["Hàng chờ hai đầu", "A queue with two ends"], ["Bước miễn phí thì cho ô mới vào <b>đầu hàng</b>, bước tốn 1 thì cho vào <b>cuối hàng</b>. Nhờ vậy ô rẻ luôn được <b>xử lý trước</b>.", "A free move puts the new cell at <b>the front</b>, a move that costs 1 puts it at <b>the back</b>. So cheap cells are always <b>handled first</b>."], { lv: -1, lines: [0, 1, 8] });
    if (small) for (let d = 0; d <= ans; d++) { const z = [...dist.keys()].filter((i) => dist[i] === d), seeds = z.filter((i) => i && par[i][1] === 1), nx = dist.filter((x) => x === d + 1).length, hit = d === ans; push(2, [`Tốn ${d}`, `Cost ${d}`], [d === 0 ? `Cứ theo mũi tên từ ô đầu thì tới được <b>${cells(z)} ô miễn phí</b>${hit ? ", có cả <b>ô cuối</b>" : ""}.` : `Đổi <b>một biển</b> để sang ${seeds.length} ô mới, rồi lại theo mũi tên${z.length > seeds.length ? ` miễn phí tới ${z.length - seeds.length} ô nữa` : ""}${hit ? ". Đã chạm <b>ô cuối</b>" : ""}.`, d === 0 ? `Following arrows from the start reaches <b>${cells(z)} ${z.length === 1 ? "cell" : "cells"} for free</b>${hit ? ", including <b>the last one</b>" : ""}.` : `Turn <b>one arrow</b> to step into ${seeds.length} new ${seeds.length === 1 ? "cell" : "cells"}${z.length > seeds.length ? `, then follow arrows for free to ${z.length - seeds.length} more` : ""}${hit ? ". <b>The last cell</b> is reached" : ""}.`], { lv: d, lines: hit ? [2, 3, 4] : [2, 3, 5, 6, 7, 8] }); }
    else push(2, ["Loang theo từng mức giá", "Spread one cost at a time"], [`Hết các ô tốn 0 thì tới các ô tốn 1, cứ thế tới ô cuối: <b>${ans}</b>.`, `After all cells of cost 0 come those of cost 1, and so on until the last cell: <b>${ans}</b>.`], { lines: [2, 3, 5, 6, 7, 8] });
    const E = small ? { path, turn, end: true } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], ans ? [`Đổi <b>${ans} biển</b>${small ? " (tô cam)" : ""} là đi được từ đầu tới cuối.`, `Turning <b>${ans} ${ans === 1 ? "arrow" : "arrows"}</b>${small ? " (orange)" : ""} opens a way from start to end.`] : ["Đã có sẵn đường, <b>không phải đổi biển nào</b>.", "A way already exists, so <b>no arrow is turned</b>."], { ...E, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ được xử lý vài lần, mỗi lần nhìn 4 hướng: <b>khoảng 4 × số ô</b>. Không cần sắp xếp gì.", "Each cell is handled only a few times, looking 4 ways: <b>about 4 × the number of cells</b>. Nothing needs sorting."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Mỗi bước chỉ tốn <b>0 hoặc 1</b>? Dùng hàng chờ hai đầu: <b>0 vào đầu, 1 vào cuối</b>.", "Every move costs only <b>0 or 1</b>? Use a queue with two ends: <b>0 to the front, 1 to the back</b>."], E);
    return { answer: ans, steps, R, C, n, dist, G, par };
  },

  draw(st, g, { R, C, n, dist, G }) {
    const { W } = g, side = W > 640, c = Math.min(C, 6), r = Math.min(R, 5), w = Math.min(side ? 78 : 66, (W - 4) / c), h = Math.min(58, 250 / r), cs = ["g2", "g0", "g3", "g4", "g1"], X = (i) => W / 2 + ((i % C) - (c - 1) / 2) * w, Y = (i) => 6 + (Math.floor(i / C) + 0.5) * h, ar = ["", "→", "←", "↓", "↑"];
    for (let i = 0; i < n; i++) { if (i % C >= c || i >= r * C) continue; const kn = st.lv !== undefined && dist[i] <= st.lv, wait = st.lv >= 0 && dist[i] === st.lv + 1, on = st.path?.includes(i), tn = st.turn?.[i], now = st.lv >= 0 && dist[i] === st.lv, col = tn ? "g1" : on ? (st.bad ? "g0" : "g2") : kn ? cs[dist[i] % 5] : "soft"; g.box("c" + i, X(i), Y(i), w - 7, h - 7, { t: "", c: col, fill: kn || on ? "tint" : "pane", on: !!(now || on), dash: wait, r: 5 });
      const num = kn; g.text("a" + i, X(i) - (num ? 12 : 0), Y(i), ar[tn || G(i)], { size: 24, bold: true, c: tn ? "g1" : kn || on ? "ink" : undefined }); if (num) g.text("d" + i, X(i) + 14, Y(i), String(dist[i]), { size: 17, bold: true, c: col }); }
    const y = 6 + r * h; if (st.lv >= 0) g.text("lg", W / 2, y + 16, dist.some((d) => d === st.lv + 1) ? [`viền đứt: chờ ở cuối hàng, giá ${st.lv + 1}`, `dashed: waiting at the back, cost ${st.lv + 1}`] : ["không còn ô nào chờ", "no cells are waiting"], { size: 14 }); else if (!st.path) { g.text("s", X(0), y + 14, "", { size: 14 }); }
    g.text("floor", 0, y + 28, "");
  },
};
