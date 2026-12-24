const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 847, Shortest Path Visiting All Nodes. A walk moves over a small graph while a table of states, where we stand and which nodes we have visited, fills level by level with breadth-first search until every node is visited. Viewers play, pause, step or scrub, switch language, change speed and try random graphs.",
  samples: {
    main: { name: ["Hình sao (LeetCode 1)", "Star (LeetCode 1)"], input: [[[1, 2, 3], [0], [0], [0]]] },
    two: { name: ["LeetCode 2", "LeetCode 2"], input: [[[1], [0, 2, 4], [1, 3, 4], [2], [1, 2]]] },
    fork: { name: ["Cây 5 node", "Tree with 5 nodes"], input: [[[1], [0, 2, 3], [1], [1, 4], [3]]] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k), n = 4 + R(2), near = Array.from({ length: n }, () => new Set());
    for (let i = 1; i < n; i++) { const j = R(i); near[i].add(j); near[j].add(i); }
    for (let k = R(3); k--;) { const a = R(n), b = R(n); if (a !== b) { near[a].add(b); near[b].add(a); } }
    return [near.map((s) => [...s].sort((a, b) => a - b))];
  },
  code: [
    "full = (1 << n) - 1",
    ["for v in range(n):               # bắt đầu ở đâu cũng được", "for v in range(n):               # we may start anywhere"],
    "    seen[v][1 << v] = True; queue.append((v, 1 << v))",
    "steps = 0",
    "while queue:",
    "    steps += 1",
    ["    for _ in range(len(queue)):  # cả một mức", "    for _ in range(len(queue)):  # one whole level"],
    "        node, mask = queue.popleft()",
    "        for nxt in graph[node]:",
    ["            nmask = mask | (1 << nxt)    # đánh dấu nxt đã thăm", "            nmask = mask | (1 << nxt)    # mark nxt as visited"],
    "            if nmask == full: return steps",
    "            if not seen[nxt][nmask]:",
    "                seen[nxt][nmask] = True; queue.append((nxt, nmask))",
  ],

  record([graph]) {
    const n = graph.length, full = (1 << n) - 1, steps = [], K = (v, m) => m * n + v, bits = (m) => graph.map((_, i) => i).filter((i) => m >> i & 1);
    const maskOf = (path) => path.reduce((m, v) => m | 1 << v, 0), set = (m) => `{${bits(m).join(", ")}}`, name = (v, m) => `(${v}, ${set(m)})`, way = (p) => p.join(" → ");

    // The run: breadth-first search over (node, visited set), level by level.
    const dist = new Map(), from = new Map(), levels = [[]], dups = [];
    const pathTo = (k) => { const p = []; for (; k !== undefined; k = from.get(k)) p.unshift(k % n); return p; };
    for (let v = 0; v < n; v++) { dist.set(K(v, 1 << v), 0); levels[0].push(K(v, 1 << v)); }
    let answer = n === 1 ? 0 : -1, goal = n === 1 ? K(0, 1) : null;
    while (answer < 0 && levels.at(-1).length) {
      const step = levels.length, now = [];
      search: for (const k of levels.at(-1)) for (const nxt of graph[k % n]) {
        const mask = (k - k % n) / n | 1 << nxt, to = K(nxt, mask);
        if (mask === full) { answer = step; goal = to; if (!dist.has(to)) { dist.set(to, step); from.set(to, k); now.push(to); } break search; }
        if (!dist.has(to)) { dist.set(to, step); from.set(to, k); now.push(to); }
        else if (n <= 6) dups.push({ to, step, path: [...pathTo(k), nxt], old: pathTo(to) });
      }
      levels.push(now);
    }
    const best = pathTo(goal);
    if (best.length - 1 !== answer || maskOf(best) !== full || best.some((v, i) => i && !graph[v].includes(best[i - 1]))) throw new Error("the walk is not valid");

    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: [], upto: -1, ...extra });
    const many = (k, vi, en, ens = en + "s") => [`${k} ${vi}`, `${k} ${k === 1 ? en : ens}`];
    const moves = many(answer, "bước", "step");

    /* 1. the problem */
    push(0, ["Đi qua mọi node, càng ngắn càng tốt", "Visit every node, as short as possible"], [`Đồ thị có ${n} node. Tìm đường đi <b>ngắn nhất</b> chạm mọi node. Bắt đầu và kết thúc ở đâu cũng được.`, `The graph has ${many(n, "", "node")[1].replace("  ", " ")}. Find the <b>shortest</b> walk that touches every node. It may start and end anywhere.`]);
    push(0, [`Ở đây cần ${moves[0]}`, `Here it takes ${moves[1]}`], [answer ? `Một đường ngắn nhất: <b>${way(best)}</b>. Được phép quay lại node cũ và đi lại cạnh cũ.` : "Chỉ có một node, đứng ở đó là xong: <b>0 bước</b>.", answer ? `One shortest walk: <b>${way(best)}</b>. Going back to a node or using an edge again is allowed.` : "There is only one node. Standing on it is enough: <b>0 steps</b>."], { path: best });

    /* 2. the trap */
    let simple = [];
    if (n <= 7) { const go = (p, m) => { if (p.length > simple.length) simple = [...p]; if (simple.length < n) for (const x of graph[p.at(-1)]) if (!(m >> x & 1)) go([...p, x], m | 1 << x); }; for (let v = 0; v < n && simple.length < n; v++) go([v], 1 << v); }
    if (simple.length && simple.length < n) push(1, ["BFS thường: không quay lại node cũ", "Plain BFS: never go back to a node"], [`Đường dài nhất không lặp node là ${way(simple)}, chỉ chạm <b>${simple.length} trên ${n}</b> node rồi kẹt. Muốn thăm hết thì <b>buộc phải quay lại</b>.`, `The longest walk without repeats is ${way(simple)}. It touches <b>${simple.length} of ${n}</b> nodes, then it is stuck. To see them all we <b>must go back</b>.`], { path: simple, stuck: true });
    else push(1, ["BFS thường: không quay lại node cũ", "Plain BFS: never go back to a node"], [`Đồ thị này may mắn đi hết được mà không cần lặp node. Nhưng với hình sao, từ một cánh ra cánh khác <b>buộc phải quay lại</b> node giữa.`, `This graph happens to allow a walk without repeats. But in a star, getting from one tip to the next <b>forces us back</b> through the middle.`], { path: simple });
    push(1, ["Vậy cho quay lại thoải mái?", "So allow going back freely?"], [`Khi đó số đường đi bùng nổ. Với 12 node nối nhau đôi một, riêng số đường dài 11 bước đã là 12 × 11¹¹, khoảng <b>3.400 tỷ</b>. Cần biết lúc nào hai đường là như nhau.`, `Then the number of walks explodes. With 12 nodes all joined to each other, walks of 11 steps alone number 12 × 11¹¹, about <b>3.4 trillion</b>. We need to know when two walks are the same.`]);

    /* 3. the solution */
    const twin = dups.find((d) => d.path.length === d.old.length && d.path.length > 3) || dups.find((d) => d.path.length === d.old.length) || dups[0];
    if (twin) {
      const [v, m] = [twin.to % n, (twin.to - twin.to % n) / n], a = twin.old, b = twin.path;
      push(2, ["Nhìn một đường đang đi dở", "Look at one unfinished walk"], [`Đi ${way(a)}: ta đang <b>đứng ở ${v}</b> và <b>đã thăm ${set(m)}</b>.`, `Walk ${way(a)}: we <b>stand at ${v}</b> and <b>have visited ${set(m)}</b>.`], { path: a, focus: twin.to });
      push(2, ["Đường khác, tình thế y hệt", "Another walk, the same situation"], [`Đi ${way(b)} cũng đứng ở ${v}, cũng đã thăm ${set(m)}. Từ đây trở đi hai đường có <b>cùng tương lai</b>, chỉ cần giữ đường ngắn nhất.`, `Walk ${way(b)} also stands at ${v} with ${set(m)} visited. From here on both have <b>the same future</b>, so keep only the shortest.`], { path: b, focus: twin.to });
    }
    push(2, ["Trạng thái = đang ở đâu + đã thăm gì", "State = where we are + what we visited"], [`Mỗi <b>cột</b> là một tập node đã thăm, mỗi <b>ô</b> trong cột là node đang đứng. Chỉ có ${n * 2 ** (n - 1)} ô. Đi một bước là nhảy từ ô này sang ô khác.`, `Each <b>column</b> is a set of visited nodes, each <b>box</b> in it is the node we stand on. There ${n === 1 ? "is only 1 box" : `are only ${n * 2 ** (n - 1)} boxes`}. One step jumps from box to box.`], { lines: [0] });
    const chip = (s, k) => [{ c: "g0", t: `steps = <strong>${s}</strong>` }, { c: "g0", t: [`hàng đợi: <strong>${k}</strong> trạng thái`, `queue: <strong>${k}</strong> state${k === 1 ? "" : "s"}`] }];
    push(2, ["Mức 0: xuất phát từ mọi node", "Level 0: start from every node"], [n > 1 ? `Bắt đầu ở đâu cũng được, nên đưa cả ${n} trạng thái xuất phát vào hàng đợi, mỗi cái <b>0 bước</b>.` : "Chỉ có một node, và nó đã được thăm ngay khi bắt đầu.", n > 1 ? `We may start anywhere, so all ${n} starting states enter the queue with <b>0 steps</b>.` : "There is only one node, and it is visited from the start."], { upto: 0, fresh: levels[0], calc: chip(0, levels[0].length), lines: [1, 2, 3] });
    const shown = dups.find((d) => d.step < answer || d.step === answer);
    for (let L = 1; L < levels.length; L++) {
      const now = levels[L], last = L === answer;
      if (L === 1 && !last) {
        const s = levels[0].slice().sort((a, b) => graph[b % n].length - graph[a % n].length)[0] % n, mine = now.filter((k) => from.get(k) === K(s, 1 << s));
        push(2, [`Mức 1: từ node ${s} đi một bước`, `Level 1: one step from node ${s}`], [`Từ ${name(s, 1 << s)} đi được tới ${mine.map((k) => k % n).join(", ")}. Mỗi bước thêm node vừa tới vào tập đã thăm, nên <b>sang cột có 2 node</b>.`, `From ${name(s, 1 << s)} we can reach ${mine.map((k) => k % n).join(", ")}. Each step adds the new node to the visited set, so we <b>move to a column with 2 nodes</b>.`], { upto: 0, fresh: mine, fan: s, extra: 1, calc: [chip(1, 0)[0]], lines: [4, 5, 6, 7, 8, 9, 11, 12] });
      }
      if (shown && shown.step === L) push(2, ["Trạng thái đã có: bỏ qua", "State already seen: skip it"], [`Đi ${way(shown.path)} thì tới ${name(shown.to % n, (shown.to - shown.to % n) / n)}. Ô này đã có số <b>${dist.get(shown.to)}</b> từ trước, đến lại không nhanh hơn.`, `Walking ${way(shown.path)} leads to ${name(shown.to % n, (shown.to - shown.to % n) / n)}. This box already holds <b>${dist.get(shown.to)}</b>, and coming back is no faster.`], { upto: L - 1, path: shown.path, dup: shown.to, calc: chip(L, levels[L - 1].length), lines: [9, 11] });
      if (!last) push(2, [`Mức ${L}: ${now.length} trạng thái mới`, `Level ${L}: ${many(now.length, "", "new state")[1].replace("  ", " ")}`], [`Từ mọi ô mức ${L - 1}, đi thêm một bước. Các ô chưa có số nhận số <b>${L}</b>. Ví dụ đường ${way(pathTo(now[now.length - 1]))}.`, `From every box of level ${L - 1}, take one more step. Boxes without a number get <b>${L}</b>. For example the walk ${way(pathTo(now[now.length - 1]))}.`], { upto: L, fresh: now, path: pathTo(now[now.length - 1]), focus: now[now.length - 1], calc: chip(L, now.length), lines: [5, 6, 7, 8, 9, 11, 12] });
      else push(2, [`Mức ${L}: đã thăm đủ, dừng!`, `Level ${L}: all visited, stop!`], [`Đường ${way(best)} chạm tới <b>cột cuối</b>, đủ ${n} node. BFS đi theo từng mức nên lần đầu tới đây là <b>ngắn nhất</b>.`, `The walk ${way(best)} reaches the <b>last column</b>, all ${n} nodes. BFS goes level by level, so the first arrival is <b>the shortest</b>.`], { upto: L, fresh: [goal], path: best, focus: goal, win: true, calc: [chip(L, 0)[0]], lines: [9, 10] });
    }

    /* 4. the result */
    const end = { upto: answer, path: best, focus: goal, win: true };
    push(3, [`Đáp án: ${moves[0]}`, `Answer: ${moves[1]}`], [answer ? `Đường ${way(best)}. Code chỉ trả về số bước; muốn có đường đi thì nhớ thêm mỗi ô tới từ ô nào.` : "Một node thì không cần đi đâu cả.", answer ? `The walk ${way(best)}. The code returns only the number of steps; to get the walk itself, also remember where each box came from.` : "With a single node there is nowhere to go."], { ...end });
    push(3, ["Chi phí", "Cost"], ["Bảng seen có n · 2ⁿ ô, mỗi ô xét tối đa n hàng xóm: thời gian <b>O(2ⁿ · n²)</b>, bộ nhớ O(n · 2ⁿ). Với 12 node là 49.152 ô, thay vì hàng nghìn tỷ đường.", "The table seen has n · 2ⁿ cells, each looking at up to n neighbours: <b>O(2ⁿ · n²)</b> time, O(n · 2ⁿ) memory. For 12 nodes that is 49,152 cells instead of trillions of walks."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi vị trí thôi chưa đủ mô tả tình thế, hãy <b>đưa thêm thông tin vào trạng thái</b> rồi chạy BFS như thường. Tập nhỏ thì lưu bằng bitmask.", "When the position alone does not describe the situation, <b>put more into the state</b> and run BFS as usual. Store a small set as a bitmask."], end);
    return { answer, steps, graph, dist, n };
  },

  draw(st, g, { graph, dist, n }) {
    const { W } = g, side = W >= 900, count = (m) => { let c = 0; for (; m; m &= m - 1) c++; return c; };
    // Columns of the table: visited sets, ordered by how many nodes they hold.
    const cols = Array.from({ length: 2 ** n - 1 }, (_, i) => i + 1).sort((a, b) => count(a) - count(b) || a - b);
    const lab = side ? 40 : 24, gap = side ? 14 : 5, room = side ? W - 330 : W, banks = [];
    const fits = (list) => (room - lab - gap * (count(list.at(-1)) - count(list[0]))) / list.length;
    if (fits(cols) >= 19) banks.push(cols); else { const k = cols.filter((m) => count(m) <= n / 2).length; banks.push(cols.slice(0, k), cols.slice(k)); }
    const cw = Math.min(side ? 46 : 40, ...banks.map(fits)), ch = Math.min(side ? 40 : 28, Math.max(banks.length > 1 && !side ? 18 : 21, cw * (banks.length > 1 && !side ? .9 : 1))), sq = [cw - (cw > 30 ? 6 : 2), ch - (ch > 30 ? 6 : 2)];
    const bankW = Math.max(...banks.map((b) => lab + b.length * cw + gap * (count(b.at(-1)) - count(b[0])))), hd = side ? 24 : 20, bankH = hd + n * ch, bg = side ? 14 : 6, tableH = banks.length * (bankH + bg);

    // The graph: a node joined to all others goes in the middle.
    const d = side ? 46 : 32, hub = n > 3 ? graph.findIndex((x) => x.length === n - 1) : -1, ring = graph.map((_, i) => i).filter((i) => i !== hub), rx = side ? 120 : 112, ry = side ? 108 : ring.length === 3 ? 54 : 47;
    const total = side ? 290 + 40 + bankW : W, gx = side ? (W - total) / 2 + 145 : W / 2, gy = side ? Math.max(ry + d / 2 + 6, (tableH + 20) / 2) : ry + d / 2 + 4;
    const P = (v) => { if (ring.length === 3) return v === hub ? [gx, gy + ry * .5] : [[gx, gy - ry], [gx + rx, gy + ry * .9], [gx - rx, gy + ry * .9]][ring.indexOf(v)]; if (v === hub || n === 1) return [gx, gy]; const a = -Math.PI / 2 + 2 * Math.PI * (ring.indexOf(v) + (ring.length % 2 ? 0 : .5)) / ring.length, f = ring.length === 4 ? 1.2 : 1; return [gx + rx * f * Math.cos(a), gy + ry * f * Math.sin(a)]; };
    graph.forEach((list, a) => list.forEach((b) => { if (a < b) g.line(`e${a}_${b}`, ...P(a), ...P(b), { c: "line", w: 3 }); }));
    const visited = new Set(st.path), at = st.path.at(-1), hue = st.stuck || st.dup !== undefined ? "g1" : "red";
    const arrow = (key, a, b, words) => {
      const [x1, y1] = P(a), [x2, y2] = P(b), len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len, r = d / 2 + 3, bend = side ? 14 : 9;
      const ox = uy * bend * .45, oy = -ux * bend * .45;
      g.line(key, x1 + ux * r + ox, y1 + uy * r + oy, x2 - ux * r + ox, y2 - uy * r + oy, { arrow: true, bend: bend * .7, c: hue, w: 3, layer: 1 });
      const go = r + (len - 2 * r) * .28, out = bend * 1.1, dot = side ? 21 : 17;
      if (words) g.box(key + "t", x1 + ux * go + uy * out, y1 + uy * go - ux * out, dot, dot, { t: words, size: side ? 15 : 13, r: dot / 2, c: hue, bold: true, edge: 1, layer: 2 });
    };
    st.path.forEach((v, i) => { if (i) arrow("a" + i, st.path[i - 1], v, String(i)); });
    if (st.fan !== undefined) graph[st.fan].forEach((v, i) => arrow("f" + i, st.fan, v));
    graph.forEach((_, v) => {
      const [x, y] = P(v), me = v === at || v === st.fan, on = visited.has(v);
      g.box("n" + v, x, y, d, d, { t: String(v), size: side ? 20 : 16, r: d / 2, c: me ? hue : on ? "g2" : "soft", fill: me ? "solid" : on ? "tint" : "pane", on: me || on, edge: 1.5, bold: true, layer: 2 });
    });

    // The table: a box exists only where the node belongs to the set, so a column of boxes is the set itself.
    const x0 = side ? (W - total) / 2 + 330 : (W - bankW) / 2, y0 = side ? Math.max(4, gy - tableH / 2) : gy + ry + d / 2 + 9, fresh = new Set(st.fresh || []);
    const off = st.part < 1 || st.part === 1;
    banks.forEach((bank, b) => {
      const top = y0 + b * (bankH + bg), c0 = count(bank[0]), X = (i) => x0 + lab + (i + .5) * cw + gap * (count(bank[i]) - c0), Y = (v) => top + hd + (v + .5) * ch;
      for (let v = 0; v < n; v++) g.text(`v${b}_${v}`, x0 + lab / 2 - 2, Y(v), String(v), { size: side ? 16 : 14, dim: off && .4 });
      g.text("at" + b, x0 + lab / 2 - 2, top + hd / 2 - 1, ["ở", "at"], { size: 14, dim: off && .4 });
      for (let c = c0; c <= count(bank.at(-1)); c++) {
        const own = bank.map((m, i) => [m, i]).filter(([m]) => count(m) === c), a = X(own[0][1]), z = X(own.at(-1)[1]), wide = z - a + cw;
        g.text("c" + c, (a + z) / 2, top + hd / 2 - 1, wide > 90 ? [`đã thăm ${c}`, `${c} visited`] : c === n && wide < 60 ? ["đủ", "all"] : String(c), { size: 14, dim: off && .4, c: c === n && st.win ? "red" : "soft", bold: c === n && st.win });
        if (c > c0) g.line("d" + c, a - cw / 2 - gap / 2, top + hd, a - cw / 2 - gap / 2, top + bankH - 2, { c: "line", w: 1 });
      }
      bank.forEach((m, i) => {
        for (let v = 0; v < n; v++) if (m >> v & 1) {
          const k = m * n + v, has = dist.has(k) && dist.get(k) <= st.upto || st.extra && fresh.has(k), now = fresh.has(k), focus = st.focus === k, dup = st.dup === k;
          g.box("s" + k, X(i), Y(v), ...sq, { t: has ? String(dist.get(k)) : "", size: side && cw > 28 ? 17 : 14, r: 3, c: dup ? "g1" : now || focus ? "red" : has ? "g0" : "line", fill: focus && now ? "solid" : has ? "tint" : "pane", on: now || focus || dup, dim: off && .4, bold: now || focus, pop: dup || focus });
        }
      });
    });
    g.text("floor", 0, Math.max(y0 + tableH - 8, side ? gy + ry * 1.05 + d / 2 : 0), "");
  },
};
