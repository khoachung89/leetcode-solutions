const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 913, Cat and Mouse. Two pieces move on a small graph while two tables hold every position of the game, and results spread backwards from the finished positions. Viewers play, pause, step or scrub, switch language, change speed and try random graphs. It reads like a retrograde analysis visualizer.",
  samples: {
    main: { name: ["Chuột thắng", "The mouse wins"], input: [[[2, 3], [2, 4], [0, 1], [0, 4], [1, 3]]] },
    cat: { name: ["Mèo thắng", "The cat wins"], input: [[[3], [3, 4], [3, 4], [0, 1, 2], [1, 2]]] },
    draw: { name: ["Hòa", "A draw"], input: [[[2], [2, 4], [0, 1, 3], [2, 4], [1, 3]]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), n = 5 + R(2);
    for (;;) {
      const g = Array.from({ length: n }, () => new Set()), join = (a, b) => { if (a !== b) g[a].add(b), g[b].add(a); };
      const order = g.map((_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      for (let i = 1; i < n; i++) join(order[i], order[R(i)]);
      for (let k = 1 + R(3); k > 0; k--) join(R(n), R(n));
      if (!g[1].has(0) && g.every((s, i) => !i || [...s].some((v) => v))) return [g.map((s) => [...s].sort((a, b) => a - b))];
    }
  },
  code: [
    ["queue = deque(finished)       # chuột ở 0, hoặc mèo trùng chuột", "queue = deque(finished)       # mouse at 0, or cat on the mouse"],
    "while queue:",
    "    m, c, t = queue.popleft(); result = color[m][c][t]",
    ["    for pm, pc, pt in parents(m, c, t):   # lùi một nước", "    for pm, pc, pt in parents(m, c, t):   # one move earlier"],
    "        if color[pm][pc][pt] != DRAW: continue",
    ["        if result == win(pt):             # người đi chọn nước này", "        if result == win(pt):             # the mover picks it"],
    "            color[pm][pc][pt] = result; queue.append((pm, pc, pt))",
    "        else:",
    "            degree[pm][pc][pt] -= 1",
    ["            if degree[pm][pc][pt] == 0:   # nước nào cũng thua", "            if degree[pm][pc][pt] == 0:   # every move loses"],
    "                color[pm][pc][pt] = result; queue.append((pm, pc, pt))",
    "return color[1][2][0]",
  ],

  record([graph]) {
    const n = graph.length, steps = [], id = (m, c, t) => (m * n + c) * 2 + t, color = Array(n * n * 2).fill(0), depth = Array(n * n * 2).fill(0), deg = Array(n * n * 2).fill(0), queue = [];
    const next = (m, c, t) => t ? graph[c].filter((v) => v).map((v) => [m, v, 0]) : graph[m].map((v) => [v, c, 1]);
    const snap = () => ({ color: [...color], deg: [...deg] }), who = (t) => t ? ["mèo", "the cat"] : ["chuột", "the mouse"], win = (r) => r === 1 ? ["chuột thắng", "the mouse wins"] : r === 2 ? ["mèo thắng", "the cat wins"] : ["hòa", "a draw"], cap = (s) => s[0].toUpperCase() + s.slice(1);
    const at = (m, c, t) => [`Chuột ở ${m}, mèo ở ${c}, tới lượt ${who(t)[0]}`, `Mouse at ${m}, cat at ${c}, ${who(t)[1]} to move`];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, m: 1, c: 2, ...extra });
    let live = 0;
    for (let m = 0; m < n; m++) for (let c = 1; c < n; c++) for (const t of [0, 1]) { deg[id(m, c, t)] = next(m, c, t).length; live++; }

    // A plain recursion with memory, where a position still being worked out counts as a draw.
    const memo = new Map(), busy = new Set(), naive = (m, c, t) => {
      if (!m) return 1;
      if (m === c) return 2;
      const k = id(m, c, t);
      if (memo.has(k)) return memo.get(k);
      if (busy.has(k)) return 0;
      busy.add(k);
      const res = next(m, c, t).map((s) => naive(...s)), mine = t ? 2 : 1, r = res.includes(mine) ? mine : res.includes(0) ? 0 : 3 - mine;
      busy.delete(k);
      memo.set(k, r);
      return r;
    };
    naive(1, 2, 0);

    for (let c = 1; c < n; c++) for (const t of [0, 1]) { color[id(0, c, t)] = 1; queue.push([0, c, t]); color[id(c, c, t)] = 2; queue.push([c, c, t]); }
    const first = snap(), known = queue.length, events = [];
    for (let head = 0; head < queue.length; head++) {
      const [m, c, t] = queue[head], r = color[id(m, c, t)];
      for (const [pm, pc, pt] of t ? graph[m].map((v) => [v, c, 0]) : graph[c].filter((v) => v).map((v) => [m, v, 1])) {
        const p = id(pm, pc, pt);
        if (color[p]) continue;
        const pick = r === (pt ? 2 : 1);
        if (!pick && --deg[p]) continue;
        color[p] = r; depth[p] = depth[id(m, c, t)] + 1;
        queue.push([pm, pc, pt]);
        events.push({ s: [pm, pc, pt], to: [m, c, t], pick, r, d: depth[p], ...snap() });
      }
    }
    const answer = color[id(1, 2, 0)], goal = id(1, 2, 0), final = snap(), blank = { color: first.color.map(() => 0), deg: first.deg };
    const wrong = [...memo].filter(([k, r]) => r !== color[k]).length;

    push(0, ["Mèo đuổi chuột trên đồ thị", "A chase on a graph"], ["Chuột bắt đầu ở <b>1</b>, mèo ở <b>2</b>, đỉnh <b>0</b> là hang. Hai bên thay nhau đi theo một cạnh, chuột đi trước, và <b>bắt buộc phải đi</b>.", "The mouse starts at <b>1</b>, the cat at <b>2</b>, and node <b>0</b> is the hole. They take turns moving along an edge, mouse first, and <b>must move</b>."]);
    push(0, ["Khi nào ván kết thúc?", "When does it end?"], ["Chuột vào hang thì <b>chuột thắng</b>. Mèo trùng chỗ với chuột thì <b>mèo thắng</b>. Mèo không được vào hang.", "If the mouse gets into the hole, <b>the mouse wins</b>. If they share a node, <b>the cat wins</b>. The cat may not enter the hole."], { holeOn: true });
    push(0, ["Ai thắng nếu cả hai chơi giỏi nhất?", "Who wins with perfect play?"], ["Trả về 1 nếu chuột thắng, 2 nếu mèo thắng, 0 nếu <b>hòa</b>, tức là hai bên cứ đi vòng mãi.", "Return 1 if the mouse wins, 2 if the cat wins, and 0 for a <b>draw</b>, where they circle forever."]);
    push(1, ["Thử mọi nước đi?", "Try every line of play?"], ["Hai bên có thể đi tới đi lui, nên một ván có thể <b>dài vô tận</b>. Thử hết các ván thì không bao giờ dừng.", "Both can walk back and forth, so a game may be <b>endless</b>. Trying every game never stops."]);
    push(1, ["Đệ quy có nhớ kết quả?", "Recursion with memory?"], [`Gặp lại một thế đang tính dở thì <b>chưa có đáp án</b> để dùng. ${wrong ? `Nếu coi đại là hòa thì ở đồ thị này có <b>${wrong}</b> thế bị ghi sai.` : "Coi đại là hòa thì có đồ thị sẽ ghi sai kết quả."}`, `When a position still being worked out comes up again, there is <b>no answer</b> to use yet. ${wrong ? `Calling it a draw records <b>${wrong}</b> wrong position${wrong === 1 ? "" : "s"} on this graph.` : "Calling it a draw gives wrong results on some graphs."}`]);
    push(2, ["Liệt kê mọi thế cờ", "List every position"], [`Một thế gồm chỗ của chuột, chỗ của mèo và lượt của ai. Ở đây chỉ có <b>${live}</b> thế. Số trong ô là <b>số nước</b> mà người tới lượt có thể đi.`, `A position is where the mouse is, where the cat is, and whose turn it is. Here there are only <b>${live}</b>. The number in a cell is <b>how many moves</b> the player to move has.`], { ...blank, tables: true });
    push(2, ["Bắt đầu từ ván đã xong", "Start from finished games"], [`Chuột ở 0 là chuột thắng, hai bên trùng chỗ là mèo thắng. Vậy <b>${known} thế</b> đã biết kết quả. Từ đó ta <b>đi lùi</b>.`, `Mouse at 0 means the mouse wins, sharing a node means the cat wins. So <b>${known} positions</b> are known. From here we work <b>backwards</b>.`], { ...first, tables: true, lines: [0] });
    let i = 0;
    const seen = { pick: 0, all: 0 }, small = events.length <= 14;
    const show = (e) => {
      const [m, c, t] = e.s, to = t ? e.to[1] : e.to[0], k = next(m, c, t).length, w = win(e.r);
      push(2, e.pick ? [`${cap(who(t)[0])} có nước thắng`, `${cap(who(t)[1])} has a winning move`] : [`${cap(who(t)[0])} hết đường`, `${cap(who(t)[1])} is out of options`],
        e.pick ? [`${at(...e.s)[0]}. Chỉ cần sang <b>${to}</b> là tới thế đã biết ${w[0]}, nên thế này cũng <b>${w[0]}</b>.`, `${at(...e.s)[1]}. Going to <b>${to}</b> reaches a position where ${w[1]}, so here <b>${w[1]}</b> too.`]
          : [`${at(...e.s)[0]}. ${k === 1 ? "Nước duy nhất" : `Cả ${k} nước`} đều dẫn tới thế ${w[0]}, nên thế này <b>${w[0]}</b>.`, `${at(...e.s)[1]}. ${k === 1 ? "The only move leads" : `All ${k} moves lead`} to positions where ${w[1]}, so here <b>${w[1]}</b>.`],
        { color: e.color, deg: e.deg, tables: true, m, c, hot: [id(...e.s)], from: e.pick ? [id(...e.to)] : next(m, c, t).map((s) => id(...s)), moves: e.pick ? [[t ? c : m, to]] : next(m, c, t).map((s) => [t ? c : m, t ? s[1] : s[0]]), mc: e.r, lines: e.pick ? [2, 3, 5, 6] : [2, 3, 8, 9, 10] });
    };
    while (i < events.length) {
      const e = events[i], kind = e.pick ? "pick" : "all";
      if (small || !seen[kind]) { seen[kind]++; show(e); i++; continue; }
      let j = i;
      while (j < events.length && events[j].d === e.d && seen[events[j].pick ? "pick" : "all"]) j++;
      const part = events.slice(i, j), a = part.filter((x) => x.r === 1).length, b = part.length - a;
      if (part.length === 1) { show(e); i++; continue; }
      push(2, [`Lùi tiếp: thêm ${part.length} thế`, `Further back: ${part.length} more`], [`Vẫn hai luật đó: có nước thắng thì chọn, hết nước thì thua. ${a && b ? `Thêm <b>${a}</b> thế chuột thắng và <b>${b}</b> thế mèo thắng.` : `Cả ${a + b} thế này đều <b>${a ? "chuột" : "mèo"} thắng</b>.`}`, `The same two rules: take a winning move if there is one, lose if there is none. ${a && b ? `<b>${a}</b> more for the mouse and <b>${b}</b> for the cat.` : `All ${a + b} go to <b>the ${a ? "mouse" : "cat"}</b>.`}`], { color: events[j - 1].color, deg: events[j - 1].deg, tables: true, noPieces: true, hot: part.map((x) => id(...x.s)), lines: [1, 2, 3, 5, 6, 8, 9, 10] });
      i = j;
    }
    const left = live - final.color.filter(Boolean).length;
    push(2, ["Không lùi được nữa", "Nothing left to spread"], left ? [`Còn <b>${left}</b> thế chưa tô. Không bên nào ép thắng được từ đó, nên chúng là <b>hòa</b>.`, `<b>${left}</b> position${left === 1 ? " stays" : "s stay"} uncoloured. Neither side can force a win from there, so ${left === 1 ? "it is a <b>draw</b>" : "they are <b>draws</b>"}.`] : ["Mọi thế đều đã có kết quả, không thế nào hòa.", "Every position has a result, and none is a draw."], { ...final, tables: true, noPieces: true, lines: [1] });
    const tail = { ...final, tables: true, goal };
    push(3, [`Kết quả: ${answer}, ${win(answer)[0]}`, `Result: ${answer}, ${win(answer)[1]}`], [`Đọc ô chuột 1, mèo 2 trong bảng lượt chuột: <b>${win(answer)[0]}</b>.`, `Read the cell mouse 1, cat 2 in the mouse's table: <b>${win(answer)[1]}</b>.`], { ...tail, lines: [11] });
    let s = [1, 2, 0], moves = 0;
    while (s[0] && s[0] !== s[1] && moves < (answer ? 40 : 4)) {
      const [m, c, t] = s, opts = next(m, c, t).filter((x) => color[id(...x)] === answer), good = answer === (t ? 2 : 1), pickOne = opts.reduce((x, y) => answer && (good ? depth[id(...y)] < depth[id(...x)] : depth[id(...y)] > depth[id(...x)]) ? y : x), a = t ? c : m, b = t ? pickOne[1] : pickOne[0], over = !pickOne[0] || pickOne[0] === pickOne[1];
      s = pickOne; moves++;
      push(3, [`Chơi thử, nước ${moves}: ${who(t)[0]} ${a} sang ${b}`, `Play it, move ${moves}: ${who(t)[1]} ${a} to ${b}`], over ? [s[0] ? "Mèo trùng chỗ với chuột. <b>Mèo thắng</b>, đúng như bảng đã nói." : "Chuột vào hang. <b>Chuột thắng</b>, đúng như bảng đã nói.", s[0] ? "They share a node. <b>The cat wins</b>, as the table said." : "The mouse is in the hole. <b>The mouse wins</b>, as the table said."]
        : answer ? good ? ["Bên thắng luôn đi tới thế <b>gần đích hơn</b> một nước.", "The winning side always goes to a position <b>one move closer</b> to the end."] : ["Bên thua chỉ có thể <b>kéo dài</b> ván cờ.", "The losing side can only <b>drag it out</b>."]
          : moves < 4 ? ["Đi tới một ô chưa tô là an toàn. Nước khác có thể <b>dâng chiến thắng</b> cho đối thủ.", "Moving to an uncoloured cell is safe. Another move might <b>hand over the win</b>."] : ["Cứ thế này mãi, không ai ép được ai. Ván cờ <b>hòa</b>.", "It goes on like this, and neither can force anything. <b>A draw</b>."],
        { ...tail, goal: undefined, m: s[0], c: s[1], moves: [[a, b]], mc: answer || 3, at: id(...s) });
    }
    push(3, ["Chi phí", "Cost"], ["Có khoảng 2n² thế, mỗi thế được lùi qua tối đa n cạnh: <b>O(n³)</b> thời gian, O(n²) bộ nhớ.", "There are about 2n² positions, each spreading over at most n edges: <b>O(n³)</b> time and O(n²) memory."], tail);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trò chơi có thể đi vòng thì đừng đệ quy xuôi. Hãy <b>lùi từ các thế đã xong</b>, thế nào không tô được chính là hòa.", "When a game can loop, do not recurse forwards. <b>Work back from finished positions</b>, and whatever stays uncoloured is a draw."], tail);
    return { answer, steps, graph, n };
  },

  draw(st, g, { graph, n }) {
    const { W } = g, side = W > 640, on = st.tables, gw = side ? 360 : W, gh = side ? 290 : 178, r = side ? 100 : 60, cx = on && side ? gw / 2 + 10 : W / 2, cy = gh / 2, tint = { 1: "g2", 2: "g1", 3: "g0" };
    const pos = (v) => { const a = Math.PI * (2 * v / n - .5); return [cx + Math.cos(a) * r * (side ? 1.25 : 1.5), cy + Math.sin(a) * r]; };
    for (let a = 0; a < n; a++) for (const b of graph[a]) if (a < b) {
      const hot = st.moves?.some(([x, y]) => x === a && y === b || x === b && y === a);
      g.line(`e${a}_${b}`, ...pos(a), ...pos(b), { c: hot ? tint[st.mc] : "line", w: hot ? 4 : 1.8 });
    }
    for (let v = 0; v < n; v++) g.box("n" + v, ...pos(v), 32, 32, { t: String(v), size: 17, bold: true, r: 16, c: v ? "ink" : "g3", fill: v ? "pane" : "tint", on: !v && st.holeOn, dash: !v });
    g.text("hole", pos(0)[0] + 24, pos(0)[1] - (side ? 14 : 10), ["hang", "hole"], { a: "start", size: 14, c: "g3", bold: true });
    if (!st.noPieces) {
      const [mx, my] = pos(st.m), [kx, ky] = pos(st.c), up = (v) => v ? -25 : 27;
      g.box("mouse", mx, my + (st.m === st.c ? -25 : up(st.m)), 52, 21, { t: ["Chuột", "Mouse"], size: 14, c: "g2", fill: "solid", r: 10, layer: 2 });
      g.box("cat", kx, ky + (st.m === st.c ? 25 : -25), 42, 21, { t: ["Mèo", "Cat"], size: 14, c: "g1", fill: "solid", r: 10, layer: 2 });
    }
    if (!on) { g.text("floor", 0, gh, ""); return; }
    const gap = side ? 40 : 16, lab = 24, area = side ? W - gw - 30 : W, u = Math.min(side ? 40 : 34, ((area - gap) / 2 - lab) / (n - 1)), tw = lab + u * (n - 1), sx = (side ? gw + 30 : 0) + (area - 2 * tw - gap) / 2, y0 = side ? 58 : gh + 50;
    [0, 1].forEach((t) => {
      const x0 = sx + t * (tw + gap) + lab;
      g.text("tt" + t, x0 + u * (n - 1) / 2, y0 - 40, t ? ["Lượt mèo", "Cat to move"] : ["Lượt chuột", "Mouse to move"], { size: 15, bold: true, c: t ? "g1" : "g2" });
      for (let c = 1; c < n; c++) g.text(`h${t}_${c}`, x0 + (c - .5) * u, y0 - 14, String(c), { size: 14, c: "g1", bold: c === st.c && !st.noPieces });
      for (let m = 0; m < n; m++) {
        const y = y0 + (m + .5) * u;
        g.text(`v${t}_${m}`, x0 - 12, y, String(m), { size: 14, c: "g2", bold: m === st.m && !st.noPieces });
        for (let c = 1; c < n; c++) {
          const k = (m * n + c) * 2 + t, r = st.color[k], hot = st.hot?.includes(k) || st.goal === k || st.at === k, src = st.from?.includes(k), x = x0 + (c - .5) * u;
          g.box("s" + k, x, y, u - 3, u - 3, { c: r ? tint[r] : hot ? "red" : "line", fill: r ? hot ? "solid" : "tint" : "pane", on: hot || src, r: 5, t: r ? r === 1 ? ["C", "M"] : ["M", "C"] : String(st.deg[k]), size: 14, bold: hot, dim: !hot && !src && (st.hot || st.goal !== undefined || st.at !== undefined) && .5 });
        }
      }
    });
    const yb = y0 + n * u + 20;
    g.text("lg1", sx + tw + gap / 2, yb, ["Hàng: chỗ chuột. Cột: chỗ mèo.", "Row: mouse. Column: cat."], { size: 14 });
    g.text("lg2", sx + tw + gap / 2, yb + 21, ["C: chuột thắng, M: mèo thắng", "M: mouse wins, C: cat wins"], { size: 14 });
  },
};
