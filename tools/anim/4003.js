const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4003, Minimum Cost Path with Alternating Directions III. Which moves are free depends on whether the turn is odd or even, so the grid is copied twice, one per parity, and Dijkstra settles the cheapest copy of a cell each time. Viewers play, pause, step or scrub, switch language, change speed and try random penalties. It reads like a state expansion shortest path visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 3, [[0, 8, 9], [9, 1, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 2, [[5, 3], [1, 4]]] },
    line: { name: ["Một hàng", "A single row"], input: [1, 4, [[3, 0, 2, 7]]] },
  },
  random() {
    const [m, n] = [[2, 2], [2, 3], [2, 3], [3, 2]][Math.floor(Math.random() * 4)];
    return [m, n, Array.from({ length: m }, () => Array.from({ length: n }, () => Math.random() < .3 ? 0 : 1 + Math.floor(Math.random() * 9)))];
  },
  code: [
    ["# trạng thái: (ô, lượt kế tiếp lẻ hay chẵn)", "# state: (cell, is the next turn odd or even)"],
    "heap = [(1, start, ODD)]",
    "while heap:",
    "    d, cell, p = heappop(heap)",
    "    if cell == goal: return d",
    ["    push(d + penalty[cell], cell, other(p))         # đứng chờ", "    push(d + penalty[cell], cell, other(p))         # wait"],
    "    for each neighbour (i, j):",
    ["        cost = (i + 1) * (j + 1)                    # tiền vào ô", "        cost = (i + 1) * (j + 1)                    # entry fee"],
    ["        if direction breaks the rule of p: cost += penalty[cell]", "        if direction breaks the rule of p: cost += penalty[cell]"],
    "        push(d + cost, (i, j), other(p))",
  ],

  record([m, n, pen]) {
    const N = m * n, steps = [], V = pen.flat(), fee = (c) => (Math.floor(c / n) + 1) * (c % n + 1), MV = [[0, 1, 1, "→"], [1, 0, 1, "↓"], [0, -1, 0, "←"], [-1, 0, 0, "↑"]], next = (c, k) => { const i = Math.floor(c / n) + MV[k][0], j = c % n + MV[k][1]; return i < 0 || j < 0 || i >= m || j >= n ? -1 : i * n + j; }, big = N > 200;
    const solve = (mono) => {
      const dist = Array(2 * N).fill(Infinity), prev = Array(2 * N).fill(null), done = Array(2 * N).fill(false), log = []; dist[1] = 1;
      for (;;) {
        let s = -1; for (let t = 0; t < 2 * N; t++) if (!done[t] && dist[t] < Infinity && (s < 0 || dist[t] < dist[s])) s = t; if (s < 0) break;
        done[s] = true; const c = s >> 1, p = s & 1, up = [], put = (t, w, k) => { if (dist[s] + w < dist[t]) { dist[t] = dist[s] + w; prev[t] = { s, k }; up.push({ t, k, w }); } };
        if (c === N - 1) { log.push({ s, up, dist: [...dist], done: [...done] }); const o = []; for (let t = s; prev[t]; t = prev[t].s) o.unshift({ from: prev[t].s >> 1, to: t >> 1, k: prev[t].k, p: prev[t].s & 1 }); return { cost: dist[s], log, path: o }; }
        if (!mono) put(c * 2 + 1 - p, V[c], -1);
        MV.forEach(([, , f], k) => { const q = next(c, k); if (q >= 0 && !(mono && !f)) put(q * 2 + 1 - p, fee(q) + (f !== p ? V[c] : 0), k); });
        log.push({ s, up, dist: [...dist], done: [...done] });
      }
    };
    if (big) throw new Error("grid too large to draw");
    const best = solve(false), mono = solve(true), answer = best.cost;
    { const d = Array(2 * N).fill(Infinity); d[1] = 1; for (let go = true; go;) { go = false; for (let s = 0; s < 2 * N; s++) { const c = s >> 1, p = s & 1, put = (t, w) => { if (d[s] + w < d[t]) { d[t] = d[s] + w; go = true; } }; if (d[s] === Infinity) continue; put(s ^ 1, V[c]); MV.forEach(([, , f], k) => { const q = next(c, k); if (q >= 0) put(q * 2 + 1 - p, fee(q) + (f !== p ? V[c] : 0)); }); } } if (Math.min(d[2 * N - 1], d[2 * N - 2]) !== answer) throw new Error("Dijkstra differs from relaxing until nothing changes"); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, at = (c) => [`(${Math.floor(c / n) + 1}, ${c % n + 1})`, `(${Math.floor(c / n) + 1}, ${c % n + 1})`], word = (p) => p.map((e) => e.k < 0 ? ["chờ", "wait"] : [MV[e.k][3], MV[e.k][3]]), say = (p, l) => word(p).map((w) => w[l]).join(" "), odd = (p, l) => p ? ["lẻ", "odd"][l] : ["chẵn", "even"][l], extraOf = (p) => p.reduce((s, e) => s + (e.k < 0 || MV[e.k][2] !== e.p ? V[e.from] : 0), 0), worse = mono.cost > answer;

    push(0, ["Lượt lẻ và lượt chẵn", "Odd turns and even turns"], ["Vào ô nào trả <b>tiền vào</b> = hàng × cột. Lượt 1, 3, 5… nên đi <b>→ hoặc ↓</b>; lượt 2, 4, 6… nên đi <b>← hoặc ↑</b>. Đi trái luật thì trả thêm <b>tiền phạt</b> của ô đang đứng. Đứng chờ một lượt cũng trả tiền phạt đó.", "Entering a cell costs its <b>fee</b> = row × column. Turns 1, 3, 5… should go <b>→ or ↓</b>; turns 2, 4, 6… should go <b>← or ↑</b>. Going against the rule adds the <b>penalty</b> of the cell you stand on. Waiting one turn costs that penalty too."]);
    push(0, ["Tìm cách đi rẻ nhất", "Find the cheapest way"], [`Cách tốt nhất: ${say(best.path, 0)}. Tiền vào các ô là ${answer - extraOf(best.path)}, tiền phạt là ${extraOf(best.path)}, tổng <b>${answer}</b>.`, `The best way: ${say(best.path, 1)}. Entry fees are ${answer - extraOf(best.path)}, penalties ${extraOf(best.path)}, <b>${answer}</b> in total.`], { path: best.path });
    push(1, ["Chỉ đi phải và xuống?", "Only go right and down?"], worse ? [`Bài đường đi nhỏ nhất quen thuộc chỉ cần → và ↓. Ở đây cách đó tốn <b>${mono.cost}</b>, trong khi biết chờ hoặc lùi đúng lúc thì chỉ tốn <b>${answer}</b>.`, `The familiar minimum path only needs → and ↓. Here that costs <b>${mono.cost}</b>, while waiting or stepping back at the right time costs <b>${answer}</b>.`] : [`Bài đường đi nhỏ nhất quen thuộc chỉ cần → và ↓. Ở đây tình cờ cũng tốn ${answer}, nhưng có lúc chờ một lượt ở ô phạt 0 lại rẻ hơn nhiều.`, `The familiar minimum path only needs → and ↓. Here it happens to cost ${answer} too, but at times waiting one turn on a cell with penalty 0 is much cheaper.`], { path: mono.path, bad: worse });
    push(1, ["Mỗi ô một giá rẻ nhất?", "One best price per cell?"], ["Vẫn thiếu. Cùng đứng ở một ô, nhưng lượt tới là lẻ hay chẵn thì <b>bước nào miễn phạt</b> lại khác nhau. Giá rẻ hơn mà sai nhịp có thể thành đắt.", "Still not enough. Standing on the same cell, whether the next turn is odd or even decides <b>which moves avoid the penalty</b>. A cheaper price at the wrong beat can end up dearer."]);
    push(2, ["Nhân đôi lưới", "Make two copies of the grid"], ["Một bản cho “lượt tới là <b>lẻ</b>”, một bản cho “lượt tới là <b>chẵn</b>”. Mỗi hành động, kể cả chờ, đều <b>nhảy sang bản kia</b>. Giá không bao giờ âm nên dùng được Dijkstra.", "One copy for “the next turn is <b>odd</b>”, one for “the next turn is <b>even</b>”. Every action, waiting included, <b>jumps to the other copy</b>. Prices are never negative, so Dijkstra works."], { dist: Array.from({ length: 2 * N }, (_, i) => i === 1 ? 1 : Infinity), done: Array(2 * N).fill(false), lines: [0, 1] });
    for (const e of best.log) {
      const c = e.s >> 1, p = e.s & 1, last = c === N - 1;
      const ups = (l) => e.up.map((u) => { const free = u.k >= 0 && MV[u.k][2] === p; return `${u.k < 0 ? ["chờ", "wait"][l] : MV[u.k][3]} ${e.dist[e.s]} + ${u.k < 0 ? V[c] : free ? fee(u.t >> 1) : `${fee(u.t >> 1)} + ${V[c]}`} = <b>${e.dist[u.t]}</b>`; }).join("; ");
      push(2, last ? [`Tới đích với giá ${e.dist[e.s]}`, `The goal is settled at ${e.dist[e.s]}`] : [`Chốt ô ${at(c)[0]}, lượt ${odd(p, 0)}: ${e.dist[e.s]}`, `Settle ${at(c)[1]}, ${odd(p, 1)} turn: ${e.dist[e.s]}`], last ? ["Ô rẻ nhất chưa chốt chính là đích, nên không còn cách nào rẻ hơn. Dừng lại.", "The cheapest unsettled cell is the goal itself, so nothing can be cheaper. Stop."] : [`Đây là giá rẻ nhất chưa chốt. ${e.up.length ? `Từ đây: ${ups(0)}.` : "Từ đây không cải thiện được ô nào."}`, `This is the cheapest price not settled yet. ${e.up.length ? `From here: ${ups(1)}.` : "Nothing gets better from here."}`], { dist: e.dist, done: e.done, now: e.s, up: e.up.map((u) => u.t), lines: last ? [2, 3, 4] : [3, 5, 6, 7, 8, 9] });
    }
    push(3, [`Rẻ nhất: ${answer}`, `Cheapest: ${answer}`], [`Cách đi: ${say(best.path, 0)}, tốn <b>${answer}</b> (đã gồm 1 cho ô xuất phát).`, `The way: ${say(best.path, 1)}, costing <b>${answer}</b> (with 1 for the starting cell).`], { path: best.path, calc: [{ c: "g2", t: [`Tổng: <strong>${answer}</strong>`, `Total: <strong>${answer}</strong>`] }], lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Có 2 · m · n trạng thái, mỗi cái tối đa 5 hành động: <b>O(m·n · log(m·n))</b>. Bộ nhớ O(m·n).", "There are 2 · m · n states with at most 5 actions each: <b>O(m·n · log(m·n))</b>. Memory is O(m·n)."], { path: best.path });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi giá của bước đi phụ thuộc vào <b>một thông tin phụ</b> như nhịp chẵn lẻ, hãy ghép nó vào trạng thái. Lưới thành nhiều bản, và Dijkstra chạy như thường.", "When a move's price depends on <b>one extra fact</b>, like odd or even, put it into the state. The grid becomes several copies and Dijkstra runs as usual."], { path: best.path });
    return { m, n, V, fee: V.map((_, c) => fee(c)), answer, steps };
  },

  draw(st, g, { m, n, V, fee }) {
    const { W } = g, side = W >= 640, N = m * n, H = Math.max(210, 60 + m * 62);
    if (!st.dist) {
      const gap = n > 3 ? 21 : 28, a = Math.min(side ? 96 : 76, (W - 6 - gap * (n - 1)) / n), h = Math.min(56, (H - 30 - gap * (m - 1)) / m), x0 = W / 2 - (n * a + (n - 1) * gap) / 2, y0 = (H - 24 - m * h - (m - 1) * gap) / 2, X = (c) => x0 + (c % n) * (a + gap) + a / 2, Y = (c) => y0 + Math.floor(c / n) * (h + gap) + h / 2, p = st.path || [], on = new Set([0, ...p.map((e) => e.to)]), waits = new Map(), col = st.bad ? "red" : "g2", s = Math.min(13, a * .19);
      p.forEach((e, i) => { if (e.k < 0) waits.set(e.from, i + 1); });
      V.forEach((v, c) => {
        const use = st.path && on.has(c); g.box("c" + c, X(c), Y(c), a, h, { c: use ? col : c === 0 || c === N - 1 ? "g2" : "line", fill: use ? "tint" : "pane", r: 8, layer: 0 });
        g.text("f" + c, X(c), Y(c) - (waits.has(c) ? 17 : 9), [`vào ${fee[c]}`, `fee ${fee[c]}`], { size: s, bold: true, c: "g0" }); g.text("v" + c, X(c), Y(c) + (waits.has(c) ? 0 : 10), [`phạt ${v}`, `pen. ${v}`], { size: s, c: "red", bold: v === 0 });
      });
      p.forEach((e, i) => { if (e.k < 0) return; const x1 = X(e.from), y1 = Y(e.from), x2 = X(e.to), y2 = Y(e.to), hz = y1 === y2, d = Math.sign(hz ? x2 - x1 : y2 - y1), o = 5 * d, legal = (e.k < 2 ? 1 : 0) === e.p; if (hz) { g.line("m" + i, x1 + d * a / 2, y1 + o, x2 - d * a / 2, y1 + o, { c: legal ? col : "g1", w: 3.5, arrow: true }); g.text("k" + i, (x1 + x2) / 2, y1 + o - 12, i + 1, { size: 12, bold: true, c: legal ? col : "g1" }); } else { g.line("m" + i, x1 + o, y1 + d * h / 2, x1 + o, y2 - d * h / 2, { c: legal ? col : "g1", w: 3.5, arrow: true }); g.text("k" + i, x1 + o + 12, (y1 + y2) / 2, i + 1, { size: 12, bold: true, c: legal ? col : "g1" }); } });
      waits.forEach((i, c) => g.text("w" + c, X(c), Y(c) + 17, [`lượt ${i}: chờ`, `turn ${i}: wait`], { size: s, bold: true, c: "g1" }));
      g.text("cap", W / 2, H - 8, st.path ? ["cam: lượt phải trả tiền phạt", "orange: turns that pay a penalty"] : ["viền xanh: xuất phát và đích", "green border: start and goal"], { size: side ? 14 : 13, c: st.path ? "g1" : "soft" });
    } else {
      const mid = side ? 48 : 14, a = Math.min(side ? 86 : 54, (W - 4 - mid) / 2 / n), h = Math.min(56, a), y0 = 34, GX = (p) => p ? W / 2 - mid / 2 - n * a : W / 2 + mid / 2;
      [1, 0].forEach((p) => {
        g.text("t" + p, GX(p) + n * a / 2, 14, p ? ["lượt lẻ: → ↓", "odd: → ↓"] : ["lượt chẵn: ← ↑", "even: ← ↑"], { size: side ? 15 : 13.5, bold: true, c: p ? "g0" : "g3" });
        for (let c = 0; c < N; c++) { const s = c * 2 + p, x = GX(p) + (c % n + .5) * a, y = y0 + (Math.floor(c / n) + .5) * h, now = st.now === s, up = st.up?.includes(s), d = st.dist[s]; g.box(`s${s}`, x, y, a - 5, h - 5, { t: d === Infinity ? "" : d, size: Math.min(18, a * .34), bold: now || st.done[s] || up, r: 6, c: now ? "g1" : up ? "g2" : st.done[s] ? p ? "g0" : "g3" : "line", fill: now ? "solid" : up || st.done[s] ? "tint" : "pane", on: up }); }
      });
      const y = y0 + m * h + 16; g.text("cap", W / 2, y, ["cam: vừa chốt, viền xanh: giá mới", "orange: just settled, green: new price"], { size: side ? 14 : 13, c: "soft" });
      g.text("cap2", W / 2, y + 18, ["ô tô màu: đã chốt", "filled: settled"], { size: side ? 14 : 13, c: "soft" });
    }
    g.text("floor", 0, H, "");
  },
};
