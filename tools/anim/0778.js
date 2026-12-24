const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 778, Swim in Rising Water. Water rises over a grid of heights, one new cell goes under at each moment, and flooded neighbours join into groups with union-find until the two corners meet. Viewers play, pause, step or scrub, switch language, change speed and try random terrain.",
  samples: {
    main: { name: ["Đường vòng", "The long way round"], input: [[[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]]] },
    ponds: { name: ["Nhiều vũng nước", "Many ponds"], input: [[[3, 12, 1, 6], [8, 14, 10, 15], [0, 13, 5, 2], [9, 4, 11, 7]]] },
    small: { name: ["Ví dụ nhỏ", "Small example"], input: [[[0, 2], [1, 3]]] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 3), x = [...Array(n * n).keys()];
    for (let i = x.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
    return [Array.from({ length: n }, (_, r) => x.slice(r * n, r * n + n))];
  },
  code: [
    ["pos[grid[r][c]] = r * n + c          # với mọi ô: độ cao -> ô", "pos[grid[r][c]] = r * n + c          # for every cell: height -> cell"],
    ["parent = list(range(n * n))          # mỗi ô là một nhóm riêng", "parent = list(range(n * n))          # each cell is its own group"],
    "for t in range(n * n):",
    ["    idx = pos[t]                     # đúng một ô mới ngập", "    idx = pos[t]                     # exactly one new cell"],
    "    r, c = divmod(idx, n)",
    "    for nr, nc in neighbours(r, c):",
    ["        if grid[nr][nc] <= t:        # ô kề đã ngập", "        if grid[nr][nc] <= t:        # neighbour is under water"],
    "            parent[find(nr * n + nc)] = find(idx)",
    "    if find(0) == find(n * n - 1):",
    "        return t",
  ],

  record([grid]) {
    const n = grid.length, N = n * n, steps = [], h = grid.flat(), pos = Array(N), xy = (i) => [Math.floor(i / n), i % n];
    h.forEach((v, i) => { pos[v] = i; });
    const near = (i) => { const [r, c] = xy(i); return [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n).map(([a, b]) => a * n + b); };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, t: -1, root: null, ...extra });
    // The real run. runs[t] = after level t: the root of every flooded cell, and what this level joined.
    const parent = [...Array(N).keys()], find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }, runs = [];
    let answer = N - 1;
    for (let t = 0; t < N; t++) {
      const idx = pos[t], wet = near(idx).filter((k) => h[k] <= t), joined = new Set(wet.map(find)).size;
      for (const k of wet) parent[find(k)] = find(idx);
      runs.push({ idx, wet, joined, root: h.map((v, i) => v <= t ? find(i) : -1) });
      if (find(0) === find(N - 1)) { answer = t; break; }
    }
    // The route inside the flooded part, and an independent check that no lower level connects the corners.
    const route = (t) => {
      if (h[0] > t) return null;
      const from = new Map([[0, -1]]), q = [0];
      for (const i of q) for (const k of near(i)) if (h[k] <= t && !from.has(k)) { from.set(k, i); q.push(k); }
      if (!from.has(N - 1)) return { seen: q.length };
      const path = [];
      for (let i = N - 1; i >= 0; i = from.get(i)) path.unshift(i);
      return { seen: q.length, path };
    };
    if (!route(answer)?.path || route(answer - 1)?.path) throw new Error("recorded run differs from flood fill");
    // Best of the shortest paths: only right and down.
    const low = [], back = [];
    for (let i = 0; i < N; i++) {
      const [r, c] = xy(i), c1 = [r && i - n, c && i - 1].filter((k, q) => q ? c : r), b = c1.sort((a, z) => low[a] - low[z])[0];
      back[i] = c1.length ? b : -1; low[i] = Math.max(h[i], c1.length ? low[b] : 0);
    }
    const direct = [];
    for (let i = N - 1; i >= 0; i = back[i]) direct.unshift(i);

    /* 1. the problem */
    push(0, ["Nước dâng lên từng chút", "The water keeps rising"], [`Mỗi ô của bảng ${n}×${n} có một độ cao, không ô nào bằng ô nào. Lúc <b>t</b>, mực nước cao đúng bằng t.`, `Each cell of this ${n}×${n} grid has its own height, all different. At time <b>t</b> the water stands at exactly level t.`]);
    const demo = Math.min(answer, Math.floor(N / 3));
    push(0, ["Chỉ bơi qua ô đã ngập", "Swim only where it is flooded"], [`Lúc t = ${demo}, những ô có độ cao từ ${demo} trở xuống đã ngập. Bơi giữa hai ô kề nhau đã ngập thì <b>không mất thời gian</b>.`, `At t = ${demo}, every cell of height ${demo} or less is under water. Swimming between two flooded neighbours <b>takes no time</b>.`], { t: demo });
    push(0, ["Sớm nhất là lúc nào?", "How early can we get there?"], ["Tìm t <b>nhỏ nhất</b> để đi được từ góc trên trái tới góc dưới phải. Chỉ phải chờ nước, không phải đếm bước.", "Find the <b>smallest</b> t that lets us go from the top-left corner to the bottom-right one. We only wait for water, steps cost nothing."], { ends: true });

    /* 2. the trap */
    const same = low[N - 1] === answer;
    push(1, ["Đi đường ngắn nhất?", "Take the shortest path?"], same ? [`Chỉ đi sang phải và xuống, ô cao nhất phải qua là ${low[N - 1]}. Ở ví dụ này thì <b>tình cờ đúng</b>, nhưng đường vòng có thể thấp hơn.`, `Going only right and down, the highest cell on the way is ${low[N - 1]}. Here that <b>happens to be right</b>, but a detour can be lower.`]
      : [`Chỉ đi sang phải và xuống, khéo lắm vẫn phải qua ô cao <b>${low[N - 1]}</b>. Đường vòng chỉ cần chờ tới <b>${answer}</b>. Ít bước không có nghĩa là sớm.`, `Going only right and down, even the best route crosses height <b>${low[N - 1]}</b>. A detour needs only <b>${answer}</b>. Fewer steps does not mean earlier.`], { path: direct, peak: pos[low[N - 1]] });
    let work = 0;
    for (let t = 0; t <= answer; t++) work += route(t)?.seen || 0;
    const again = work - route(answer).seen;
    push(1, ["Mỗi lúc t lại dò từ đầu?", "Search again at every t?"], [`Đúng, nhưng phí: từ t = 0 tới ${answer} phải thăm tổng cộng <b>${work} lượt ô</b>, trong đó ${again} lượt là ô cũ. Với n = 50, có tới 2500 mức nước, mỗi mức tới 2500 ô.`, `Correct but wasteful: from t = 0 to ${answer} it makes <b>${work} cell visit${work === 1 ? "" : "s"}</b>, ${again} of them to cells already seen. With n = 50 there are up to 2500 levels of up to 2500 cells.`], { t: answer });

    /* 3. the solution */
    push(2, ["Mỗi lúc chỉ thêm đúng một ô", "Each moment adds just one cell"], [`Độ cao là các số 0 đến ${N - 1}, mỗi số một lần. Nên lúc t chỉ có <b>một ô mới ngập</b>: ô cao t. Giữ nguyên các vũng cũ, chỉ cần nối ô mới vào.`, `Heights are 0 to ${N - 1}, each used once. So at time t exactly <b>one new cell</b> floods: the one of height t. Keep the old ponds and just join the new cell.`], { lines: [0, 1], ends: true });
    const name = (i) => `(${xy(i).join(", ")})`;
    const roots = (t) => { const f = (i) => runs[t].root[i] < 0 ? null : h[runs[t].root[i]], a = f(0), b = f(N - 1); return [{ c: "g1", t: a === null ? ["góc đầu: chưa ngập", "start: still dry"] : [`góc đầu thuộc nhóm <strong>${a}</strong>`, `start is in group <strong>${a}</strong>`] }, { c: "g2", t: b === null ? ["góc đích: chưa ngập", "goal: still dry"] : [`góc đích thuộc nhóm <strong>${b}</strong>`, `goal is in group <strong>${b}</strong>`] }]; };
    for (let t = 0; t <= answer; t++) {
      const { idx, wet, joined, root } = runs[t], done = t === answer;
      // Long runs in which the new cell only makes one pond bigger are shown three at a time.
      let e = t;
      if (answer > 12 && t > 2) while (e < answer - 1 && e - t < 2 && runs[t].joined === 1 && runs[e + 1].joined === 1) e++;
      const at = { t: e, root: runs[e].root, fresh: runs.slice(t, e + 1).map((x) => x.idx), calc: roots(e), lines: done ? [2, 3, 4, 5, 6, 7, 8, 9] : wet.length ? [2, 3, 4, 5, 6, 7, 8] : [2, 3, 4, 5, 6, 8] };
      if (e > t) push(2, [`t = ${t} đến ${e}: vũng lớn dần`, `t = ${t} to ${e}: a pond grows`], [`Tua nhanh ${e - t + 1} ô: mỗi ô mới chỉ chạm đúng một nhóm nên nhập vào nhóm đó. Hai góc vẫn chưa chung nhóm.`, `Fast-forward ${e - t + 1} cells: each new one touches exactly one group and joins it. The corners are still not in one group.`], at);
      else if (done) push(2, [`t = ${t}: hai góc đã nối!`, `t = ${t}: the corners meet!`], N === 1 ? ["Bảng chỉ có một ô: vừa ngập là đã ở đích.", "There is only one cell: once it floods, we are there."] : [`Ô ${name(idx)} cao ${t} vừa ngập và nối ${joined === 1 ? "vào vũng bên cạnh" : `${joined} vũng thành một`}. Góc đầu và góc đích giờ <b>cùng một nhóm</b>.`, `Cell ${name(idx)} of height ${t} floods and ${joined === 1 ? "joins the pond beside it" : `ties ${joined} ponds into one`}. Start and goal are now <b>in the same group</b>.`], at);
      else push(2, joined > 1 ? [`t = ${t}: nối ${joined} vũng làm một`, `t = ${t}: ${joined} ponds become one`] : joined ? [`t = ${t}: vũng lớn thêm`, `t = ${t}: a pond grows`] : [`t = ${t}: một vũng mới`, `t = ${t}: a new pond`],
        joined > 1 ? [`Ô ${name(idx)} chạm ${joined} nhóm khác nhau và <b>gộp chúng lại</b>. Hai góc vẫn chưa chung nhóm.`, `Cell ${name(idx)} touches ${joined} different groups and <b>merges them</b>. The corners are still not in one group.`]
          : joined ? [`Ô ${name(idx)} chạm một nhóm đã ngập nên nhập vào. Nó thành <b>gốc</b> của nhóm, nên tên nhóm là ${t}.`, `Cell ${name(idx)} touches one flooded group and joins it. It becomes the <b>root</b>, so the group is now called ${t}.`]
            : [`Ô ${name(idx)} ngập, nhưng ${near(idx).length === 1 ? "ô kề" : "các ô kề"} còn khô. Nó đứng riêng thành nhóm ${t}.`, `Cell ${name(idx)} floods, but its neighbours are still dry. It stands alone as group ${t}.`], at);
      t = e;
    }

    /* 4. the result */
    const path = route(answer).path, end = { t: answer, path, peak: pos[answer] };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], N === 1 ? ["Vừa xuất phát là đã tới, ngay lúc t = 0.", "We start at the goal, at time t = 0."] : [`Có một đường mà ô cao nhất chỉ là <b>${answer}</b>. Sớm hơn thì không được: lúc t = ${answer - 1} hai góc còn khác nhóm.`, `There is a route whose highest cell is just <b>${answer}</b>. No earlier time works: at t = ${answer - 1} the corners were still in different groups.`], { ...end, lines: [8, 9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô ngập một lần và xem tối đa 4 ô kề: thời gian <b>O(n² · α(n²))</b>, gần như tỉ lệ với số ô. Bộ nhớ O(n²).", "Each cell floods once and looks at up to 4 neighbours: <b>O(n² · α(n²))</b> time, nearly linear in the number of cells. O(n²) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần đường đi có <b>điểm cao nhất thấp nhất</b>: thêm các ô từ thấp tới cao và dùng <b>Union-Find</b>, dừng ngay khi hai đầu chung nhóm.", "To find the route whose <b>highest point is lowest</b>, add cells from low to high with <b>Union-Find</b>, and stop as soon as both ends share a group."], end);
    return { n, h, pos, answer, steps };
  },

  draw(st, g, { n, h, pos }) {
    const { W } = g, side = W >= 640, N = n * n, panel = side && st.root, gw = side ? W * .5 : W;
    const c = Math.min(side ? 82 : 76, (side ? 290 : 256) / n, (gw - 16) / n), mid = panel ? gw / 2 : W / 2, x0 = mid - n * c / 2, y0 = side ? 84 : 92, X = (i) => x0 + (i % n + .5) * c, Y = (i) => y0 + (Math.floor(i / n) + .5) * c, b = c - 10, unit = (b - 4) / N;
    // The clock: heights 0 .. n*n-1 on a ruler, water reaching t.
    const rw = Math.min(W - 30, 560), rx = (W - rw) / 2, at = (t) => rx + rw * (t + 1) / N;
    g.text("clock", W / 2, 11, st.t < 0 ? ["chưa có nước", "no water yet"] : [`mực nước t = ${st.t}`, `water level t = ${st.t}`], { size: 15, c: "g0", bold: true });
    g.box("ruler", W / 2, 32, rw, 14, { fill: "pane", r: 7, layer: 0 });
    g.box("level", rx + (at(st.t) - rx) / 2, 32, at(st.t) - rx, 14, { c: "g0", fill: "solid", edge: 0, r: 7 });
    g.text("r0", rx, 52, 0, { size: 13 });
    g.text("r1", rx + rw, 52, N - 1, { size: 13 });

    const rs = st.root, color = (i) => rs[i] === rs[0] && rs[0] >= 0 ? "g1" : rs[i] === rs[N - 1] ? "g2" : "g3";
    g.text("S", x0 + 4, y0 - 12, ["đi từ đây", "start here"], { size: 14, c: "g1", bold: true, a: "start" });
    g.text("E", x0 + n * c - 4, y0 + n * c + 13, ["đích", "goal"], { size: 14, c: "g2", bold: true, a: "end" });
    for (let i = 0; i < N; i++) {
      const v = h[i], x = X(i), y = Y(i), foot = y + b / 2 - 1, wet = v <= st.t, earth = (v + 1) * unit, on = st.path?.includes(i), peak = st.peak === i, fresh = st.fresh?.includes(i), corner = st.ends && (i === 0 || i === N - 1);
      g.box("e" + i, x, foot - earth / 2, b - 2, earth, { c: "soft", fill: "tint", edge: 0, r: 2, layer: 0 });
      g.box("w" + i, x, wet ? foot - (earth + (st.t + 1) * unit) / 2 : foot - earth, b - 2, wet ? Math.max(3, (st.t - v) * unit) : 0, { c: "g0", fill: "solid", edge: 0, r: 2, layer: 0, dim: .5 });
      const col = peak || fresh ? "red" : rs && wet ? color(i) : on ? "red" : corner ? (i ? "g2" : "g1") : wet ? "g0" : "line";
      g.box("c" + i, x, y, b, b, { c: col, fill: "none", on: on || peak || fresh || corner || (rs && wet), edge: wet ? 2 : 1, pop: fresh });
      const root = rs && wet && rs[i] === i;
      if (root) g.box("root" + i, x, y, Math.min(34, b - 6), 26, { c: color(i), fill: "solid", r: 13, edge: 0 });
      g.text("h" + i, x, y, v, { size: Math.min(20, c * .4), c: root ? "bg" : "ink", bold: root || peak || on });
      // Bridges between flooded neighbours of one group.
      if (rs && wet) for (const [k, dx, dy] of [[i + 1, 1, 0], [i + n, 0, 1]]) if ((dx ? (i + 1) % n : k < N) && h[k] <= st.t) g.box("j" + i + "-" + k, x + dx * c / 2, y + dy * c / 2, dx ? 12 : 16, dx ? 16 : 12, { c: color(i), fill: "solid", edge: 0, r: 2 });
    }
    if (st.path) st.path.slice(1).forEach((k, q) => { const a = st.path[q], dx = X(k) - X(a), dy = Y(k) - Y(a); g.line("p" + q, X(a) + dx * .33, Y(a) + dy * .33, X(a) + dx * .67, Y(a) + dy * .67, { arrow: true, c: "red", w: 3, layer: 2 }); });
    const low = y0 + n * c + 13;
    if (st.path) g.text("peak", mid, low + 20, [`ô cao nhất: ${h[st.peak]}`, `highest cell: ${h[st.peak]}`], { size: 14, c: "red", bold: true });
    else if (rs) g.text("rootnote", mid, low + 20, ["số trên nền đặc: gốc nhóm", "solid number: group root"], { size: 14 });

    if (panel) {
      // The groups as union-find sees them, the root first.
      const px = gw + 20, pw = W - px, groups = new Map(), s = 34, per = Math.floor((pw - 60) / s);
      for (let t = st.t; t >= 0; t--) { const r = rs[pos[t]]; if (!groups.has(r)) groups.set(r, []); groups.get(r).push(t); }
      g.text("gt", px, y0 - 12, ["Các nhóm (Union-Find), gốc đứng đầu", "Groups (union-find), root first"], { a: "start", size: 15 });
      let y = y0 + 22;
      for (const [r, list] of groups) {
        const col = color(r);
        list.sort((a, z) => z - a).forEach((v, q) => {
          const row = Math.floor(Math.max(0, q - 1) / per), x = q ? px + 60 + ((q - 1) % per + .5) * s : px + 20;
          g.box("m" + v, x, y + row * 34, q ? 28 : 38, q ? 26 : 30, { t: v, size: q ? 15 : 17, c: col, fill: q ? "tint" : "solid", r: q ? 6 : 15, from: [X(pos[v]), Y(pos[v])] });
        });
        if (list.length > 1) g.line("ar" + r, px + 58, y, px + 43, y, { arrow: true, c: col });
        y += Math.ceil(Math.max(1, list.length - 1) / per) * 34 + 8;
      }
    }
    g.text("floor", 0, low + 24, "");
  },
};
