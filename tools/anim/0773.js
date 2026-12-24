const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 773, Sliding Puzzle. Every layout of the 2 by 3 board becomes one state, breadth-first search spreads from the start wave by wave, and the shortest solution is then played on the board tile by tile. Viewers play, pause, step or scrub, switch language, change speed and try random boards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 1, 2], [5, 0, 3]]] },
    never: { name: ["Không thể giải", "Impossible"], input: [[[1, 2, 3], [5, 4, 0]]] },
    long: { name: ["14 bước", "14 moves"], input: [[[3, 2, 4], [1, 5, 0]]] },
  },
  random() {
    const x = [0, 1, 2, 3, 4, 5];
    for (let i = 5; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
    return [[x.slice(0, 3), x.slice(3)]];
  },
  code: [
    ["moves = [[1,3], [0,2,4], [1,5], [0,4], [1,3,5], [2,4]]   # ô kề", "moves = [[1,3], [0,2,4], [1,5], [0,4], [1,3,5], [2,4]]   # neighbours"],
    ["dist = {start: 0}                  # start: bàn viết thành chuỗi", "dist = {start: 0}                  # start: the board as a string"],
    "queue = deque([start])",
    "while queue:",
    "    state = queue.popleft()",
    "    if state == '123450': return dist[state]",
    "    z = state.index('0')",
    "    for nb in moves[z]:",
    "        nxt = swap(state, z, nb)",
    ["        if nxt not in dist:            # chưa gặp bao giờ", "        if nxt not in dist:            # never seen before"],
    "            dist[nxt] = dist[state] + 1",
    "            queue.append(nxt)",
    "return -1",
  ],

  record([board]) {
    const MOVES = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]], GOAL = "123450", start = board.flat().join(""), steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const swap = (s, a, b) => { const x = [...s]; [x[a], x[b]] = [x[b], x[a]]; return x.join(""); };
    // The real search. queue keeps every board in the order it was found; pops[i] says what taking queue[i] did.
    const dist = new Map([[start, 0]]), from = new Map(), queue = [start], pops = [];
    let answer = -1;
    for (let head = 0; head < queue.length; head++) {
      const s = queue[head], z = s.indexOf("0"), next = [];
      if (s === GOAL) { answer = dist.get(s); pops.push({ s, next, tail: queue.length }); break; }
      for (const nb of MOVES[z]) {
        const x = swap(s, z, nb), fresh = !dist.has(x);
        if (fresh) { dist.set(x, dist.get(s) + 1); from.set(x, s); queue.push(x); }
        next.push({ x, fresh, tile: s[nb] });
      }
      pops.push({ s, next, tail: queue.length });
    }
    const dists = queue.map((s) => dist.get(s)), z0 = start.indexOf("0"), near = MOVES[z0], tiles = near.map((k) => start[k]);
    const list = (x, l) => x.length < 2 ? x.join("") : x.slice(0, -1).join(", ") + [" và ", " and "][l] + x[x.length - 1];

    /* 1. the problem */
    push(0, ["Trượt các ô số về đúng chỗ", "Slide the tiles home"], ["Bàn 2×3 có năm ô số 1 đến 5 và một <b>ô trống</b>. Cần đưa nó về đúng thứ tự như hình đích.", "A 2×3 board holds tiles 1 to 5 and one <b>empty cell</b>. It has to end up in the order shown as the goal."], { kind: "play", s: start });
    push(0, ["Một bước là một lần trượt", "One move is one slide"], [`Chỉ ô nằm sát ô trống mới trượt được. Lúc này là các ô ${list(tiles, 0)}.`, `Only a tile next to the empty cell can slide. Right now those are tiles ${list(tiles, 1)}.`], { kind: "play", s: start, arrows: near });
    push(0, ["Cần ít bước nhất", "As few moves as possible"], ["Trả về <b>số bước ít nhất</b> để tới đích, hoặc <b>-1</b> nếu không cách nào tới được. Phải chắc chắn cả hai điều đó.", "Return the <b>fewest moves</b> that reach the goal, or <b>-1</b> if nothing ever does. We have to be sure of either claim."], { kind: "play", s: start });

    /* 2. the trap */
    let walks = Array.from({ length: 6 }, (_, i) => +(i === z0));
    for (let k = 0; k < 10; k++) walks = walks.map((_, i) => MOVES[i].reduce((sum, j) => sum + walks[j], 0));
    const paths = walks.reduce((a, b) => a + b);
    let wave = [start];
    const met = new Set(wave);
    for (let k = 0; k < 10; k++) { const next = []; for (const s of wave) for (const nb of MOVES[s.indexOf("0")]) { const x = swap(s, s.indexOf("0"), nb); if (!met.has(x)) { met.add(x); next.push(x); } } wave = next; }
    push(1, ["Thử mọi dãy bước?", "Try every sequence of moves?"], [`Mỗi lượt có 2 hoặc 3 lựa chọn. Chỉ sau 10 bước, từ bàn này đã có <b>${paths} dãy</b> khác nhau.`, `Each turn offers 2 or 3 choices. After only 10 moves this board already has <b>${paths} different sequences</b>.`], { kind: "trap", s: start, mid: swap(start, z0, near[0]), paths });
    push(1, ["Phần lớn là đi vòng", "Most of them go in circles"], [`Trượt ô ${tiles[0]} qua rồi trượt về là lại gặp bàn cũ. ${paths} dãy đó chỉ đi qua <b>${met.size} bàn khác nhau</b>. Và nếu không giải được, cách này chạy mãi.`, `Slide tile ${tiles[0]} over and back, and the old board returns. Those ${paths} sequences visit only <b>${met.size} different boards</b>. And with no solution, this never stops.`], { kind: "trap", s: start, mid: swap(start, z0, near[0]), paths, boards: met.size });

    /* 3. the solution */
    push(2, ["Xem cả bàn là một điểm", "Treat a whole board as one point"], ["Đọc bàn theo thứ tự ô 0 đến 5 thành một <b>chuỗi 6 ký tự</b>. Chỉ có 6! = <b>720</b> chuỗi, nên nhớ hết được những bàn đã gặp.", "Read cells 0 to 5 in order as a <b>6-character string</b>. There are only 6! = <b>720</b> of them, so we can remember every board we have met."], { kind: "code", s: start, lines: [0, 1], calc: [{ c: "g0", t: `start = <strong>${start}</strong>` }, { c: "g1", t: `moves[${z0}] = <strong>[${near.join(", ")}]</strong>` }] });
    push(2, ["Lan ra từng đợt như sóng", "Spread out in waves"], ["Các bàn cách xuất phát 1 bước, rồi 2 bước, rồi 3… Lần <b>đầu tiên</b> gặp một bàn chính là đường ngắn nhất tới nó. Hàng đợi giữ đúng thứ tự này.", "Boards 1 move away, then 2, then 3… The <b>first</b> time we meet a board is the shortest way to it. A queue keeps this order."], { kind: "bfs", cur: start, next: [], head: 0, tail: 1, lines: [1, 2, 3] });
    const single = Math.min(4, pops.length), last = pops.length - 1;
    const goalStep = (i) => push(2, i ? ["Gặp đích!", "The goal!"] : ["Bàn này đã đúng sẵn", "Already in order"], [`Bàn vừa lấy ra là 123450. Khoảng cách của nó là <b>${answer}</b>, và không đợt nào trước đó chứa đích, nên đây là ít nhất.`, `The board just taken out is 123450. Its distance is <b>${answer}</b>, and no earlier wave held the goal, so this is the fewest.`], { kind: "bfs", cur: GOAL, next: [], win: true, head: i + 1, tail: pops[i].tail, lines: [4, 5] });
    let i = 0;
    for (; i < single; i++) {
      const p = pops[i], fresh = p.next.filter((x) => x.fresh).length, old = p.next.length - fresh, d = dists[i];
      if (p.s === GOAL) { goalStep(i); continue; }
      push(2, [`Lấy ${p.s} ra khỏi hàng đợi`, `Take ${p.s} off the queue`], [`Ô trống ở vị trí ${p.s.indexOf("0")} nên có ${p.next.length} cách trượt. ${fresh ? `Có ${fresh} bàn mới, ghi khoảng cách <b>${d + 1}</b>.` : "Không có bàn nào mới."}${old ? ` Còn ${old} bàn <b>đã gặp</b> thì bỏ.` : ""}`,
        `The empty cell is at position ${p.s.indexOf("0")}, so there are ${p.next.length} slides. ${fresh ? `${fresh} board${fresh > 1 ? "s are" : " is"} new and get${fresh > 1 ? "" : "s"} distance <b>${d + 1}</b>.` : "None is new."}${old ? ` ${old} ${old > 1 ? "were" : "was"} <b>seen before</b>, so skip ${old > 1 ? "them" : "it"}.` : ""}`],
        { kind: "bfs", cur: p.s, next: p.next, head: i + 1, tail: p.tail, lines: [4, 6, 7, 8, 9, 10, 11] });
    }
    // The rest wave by wave, several waves in one step when there are many.
    if (i <= last) {
      const ends = [], stop = answer < 0 ? pops.length : queue.indexOf(GOAL);
      for (let k = i; k < stop; k++) if (k === stop - 1 || dists[k + 1] !== dists[k]) ends.push(k);
      const per = Math.ceil(ends.length / 5);
      let first = i;
      for (let q = Math.min(per, ends.length) - 1; ends.length; q += per) {
        const e = ends[Math.min(q, ends.length - 1)], n = e - first + 1, a = dists[first], b = dists[e], tail = pops[e].tail, wait = tail - e - 1, end = e === stop - 1;
        push(2, wait ? (n === 1 ? ["Tua nhanh: 1 bàn", "Fast-forward: 1 board"] : [`Tua nhanh: ${n} bàn`, `Fast-forward: ${n} boards`]) : ["Hàng đợi đã cạn", "The queue is empty"],
          wait ? [`Vẫn làm y như vậy với các bàn cách ${a === b ? a : `${a} đến ${b}`} bước. Giờ đã gặp <b>${tail} bàn</b>, còn ${wait} bàn đang chờ.`, `The same routine for boards ${a === b ? a : `${a} to ${b}`} move${b === 1 ? "" : "s"} away. Now <b>${tail} boards</b> have been met and ${wait} ${wait === 1 ? "is" : "are"} waiting.`]
            : [`Đã đi hết <b>${tail} bàn</b> tới được mà không thấy đích. Đúng một nửa trong 720 bàn: nửa kia không bao giờ chạm tới.`, `All <b>${tail} reachable boards</b> are done and the goal was not there. That is exactly half of the 720: the other half can never be reached.`],
          { kind: "bfs", some: queue.slice(e + 1, Math.min(tail, e + 7)), head: e + 1, tail, lines: wait ? [3, 4, 6, 7, 8, 9, 10, 11] : [3, 12] });
        first = e + 1;
        if (end) break;
      }
      if (answer >= 0) goalStep(last);
    }
    const path = [];
    if (answer > 0) {
      for (let s = GOAL; s; s = from.get(s)) path.unshift(s);
      for (let k = 0; k < path.length; k++) {
        const tile = k && path[k - 1][path[k].indexOf("0")], left = answer - k;
        push(2, k ? [`Bước ${k}: trượt ô ${tile}`, `Move ${k}: slide tile ${tile}`] : ["Chơi lại đường vừa tìm", "Play the path we found"],
          k ? (left ? [`Ô ${tile} trượt vào chỗ trống. Còn <b>${left}</b> bước.`, `Tile ${tile} slides into the gap. <b>${left}</b> move${left > 1 ? "s" : ""} to go.`] : ["Mọi ô đã về đúng chỗ.", "Every tile is home."]) : ["Mỗi bàn được tìm ra từ một bàn trước đó. Lần ngược các liên kết ấy từ đích, ta có một lời giải ngắn nhất.", "Each board was found from an earlier one. Following those links back from the goal gives one shortest solution."],
          { kind: "play", s: path[k], moved: tile || undefined, k, lines: [10] });
      }
    }

    /* 4. the result */
    const end = answer < 0 ? { kind: "bfs", some: [], head: queue.length, tail: queue.length } : { kind: "play", s: GOAL, k: answer };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer < 0 ? ["Không dãy trượt nào đưa bàn này về đích. Ta <b>biết chắc</b>, vì đã xem hết mọi bàn tới được.", "No sequence of slides solves this board. We <b>know for certain</b>, because every reachable board was checked."] : answer ? [`Cần ít nhất <b>${answer} bước</b>. BFS đã gặp ${queue.length} bàn để khẳng định điều đó.`, `At least <b>${answer} move${answer > 1 ? "s are" : " is"} needed</b>. The search met ${queue.length} boards to prove it.`] : ["Bàn đã ở đúng thứ tự nên cần <b>0 bước</b>.", "The board is already in order, so it takes <b>0 moves</b>."], { ...end, lines: [answer < 0 ? 12 : 5] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất 720 bàn, mỗi bàn tối đa 3 cách trượt, chuỗi dài 6. Với cỡ bàn cố định này, thời gian và bộ nhớ đều là <b>hằng số</b>.", "At most 720 boards, up to 3 slides each, strings of length 6. For this fixed board size, time and memory are both <b>constant</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi “ít bước nhất” mà mỗi bước giá như nhau: coi <b>mỗi trạng thái là một điểm</b>, mỗi bước là một cạnh, rồi chạy <b>BFS</b> và nhớ những gì đã gặp.", "When asked for the “fewest moves” and every move costs the same, make <b>each state a point</b> and each move an edge, then run <b>BFS</b> and remember what you have met."], end);
    return { queue, dists, path, answer, steps };
  },

  draw(st, g, { queue, dists, path }) {
    const { W } = g, side = W >= 640, GOAL = "123450";
    const cellAt = (cx, cy, c, i) => [cx + (i % 3 - 1) * c, cy + (Math.floor(i / 3) - .5) * c];
    // A whole board drawn small; o.c is the colour of its frame.
    const mini = (key, s, cx, cy, c, o = {}) => {
      g.box("f" + key, cx, cy, c * 3 + 8, c * 2 + 8, { c: o.c || "line", fill: "none", on: o.on, dash: o.dash, dim: o.dim, r: 8, from: o.from });
      [...s].forEach((v, i) => { const [x, y] = cellAt(cx, cy, c, i); g.box(key + "-" + v, x, y, c - 3, c - 3, { t: v === "0" ? "" : v, c: "g0", fill: v === "0" ? "none" : "tint", edge: v === "0" ? 0 : 1, size: Math.max(14, c * .5), r: 5, dim: o.dim, from: o.from && [o.from[0] + x - cx, o.from[1] + y - cy] }); });
    };

    if (st.kind === "play") {
      const c = side ? 84 : 58, small = side ? 48 : 32, gap = side ? 130 : 46, total = c * 3 + gap + small * 3, x = (W - total) / 2 + c * 1.5, gx = (W + total) / 2 - small * 1.5, y = 40 + c;
      g.text("now", x, 14, st.k === undefined ? ["bàn đang có", "the board now"] : st.k ? [`sau ${st.k} bước`, `after ${st.k} move${st.k > 1 ? "s" : ""}`] : ["xuất phát", "start"], { size: 15 });
      g.text("aim", gx, y - small - 20, ["đích", "goal"], { size: 15 });
      g.box("frame", x, y, c * 3 + 12, c * 2 + 12, { c: st.s === GOAL ? "g2" : "line", on: st.s === GOAL, fill: "none", r: 12, layer: 0 });
      const z = st.s.indexOf("0"), [zx, zy] = cellAt(x, y, c, z);
      g.box("hole", zx, zy, c - 8, c - 8, { c: "soft", fill: "none", dash: true, layer: 0 });
      [...st.s].forEach((v, i) => {
        if (v === "0") return;
        const [tx, ty] = cellAt(x, y, c, i), home = GOAL[i] === v, hot = st.moved === v || st.arrows?.includes(i);
        g.box("T" + v, tx, ty, c - 6, c - 6, { t: v, c: hot ? "red" : home ? "g2" : "g0", fill: home ? "solid" : "tint", on: hot, size: c * .46 });
      });
      for (const i of st.arrows || []) { const [ax, ay] = cellAt(x, y, c, i), dx = Math.sign(zx - ax), dy = Math.sign(zy - ay); g.line("a" + i, ax + dx * c * .34, ay + dy * c * .34, ax + dx * c * .8, ay + dy * c * .8, { arrow: true, c: "red", w: 3, layer: 2 }); }
      g.line("to", x + c * 1.5 + 14, y, gx - small * 1.5 - 12, y, { arrow: true, c: "soft" });
      mini("goal", GOAL, gx, y, small);
      const low = y + c + 30;
      g.text("legend", W / 2, low, ["tô đặc: ô đã đúng chỗ", "solid: tile already in place"], { size: 14, c: "g2", bold: true });
      if (st.k !== undefined && path.length) {
        // The path as a row of stops.
        const n = path.length - 1, w = Math.min(side ? 60 : 46, (W - 30) / n), px = (k) => W / 2 + (k - n / 2) * w, py = low + 36;
        g.line("rail", px(0), py, px(n), py, { c: "line", w: 3 });
        g.line("gone", px(0), py, px(st.k), py, { c: "g0", w: 4 });
        for (let k = 0; k <= n; k++) { const here = k === st.k; g.box("p" + k, px(k), py, here ? 26 : 12, here ? 26 : 12, { t: here ? k : "", size: 14, r: 13, c: here ? "red" : k < st.k ? "g0" : "line", fill: here || k < st.k ? "solid" : "pane" }); }
        g.text("rail0", W / 2, py + 28, ["số bước đã đi", "moves made"], { size: 14 });
      }
      return;
    }

    if (st.kind === "trap") {
      const c = side ? 44 : 27, w = c * 3 + 8, gap = side ? 90 : (W - w * 3) / 2 - 3, X = [-1, 0, 1].map((k) => W / 2 + k * (w + gap)), y = 34 + c;
      const back = [...st.s].findIndex((v, i) => v !== "0" && st.mid[i] === "0");
      [st.s, st.mid, st.s].forEach((s, k) => mini("m" + k, s, X[k], y, c, { c: k === 1 ? "line" : st.boards ? "red" : "line", on: k !== 1 && !!st.boards }));
      for (const k of [0, 1]) g.line("s" + k, X[k] + w / 2 + 6, y, X[k + 1] - w / 2 - 6, y, { arrow: true, c: "red", w: 2 });
      ["xuất phát|start", `trượt ô ${st.s[back]}|slide tile ${st.s[back]}`, "trượt về|slide back"].forEach((x, k) => g.text("l" + k, X[k], 14, x.split("|"), { size: 14 }));
      if (st.boards) g.text("same", W / 2, y + c + 26, ["hai bàn viền đỏ là một", "the two red boards are the same"], { size: 14, c: "red", bold: true });
      const by = y + c + 70, bw = Math.min(W - 20, 640), x0 = (W - bw) / 2;
      const bar = (key, yy, n, words, color) => { const w = Math.max(3, bw * n / st.paths); g.text(key + "t", x0, yy, words, { a: "start", size: 15, c: color, bold: true }); g.box(key, x0 + w / 2, yy + 24, w, 20, { c: color, fill: "solid", edge: 0, r: 3 }); };
      bar("b1", by, st.paths, [`${st.paths} dãy dài 10 bước`, `${st.paths} sequences of 10 moves`], "red");
      if (st.boards) bar("b2", by + 62, st.boards, [`${st.boards} bàn khác nhau`, `${st.boards} different boards`], "g0");
      g.text("floor", 0, by + 90, "");
      return;
    }

    if (st.kind === "code") {
      const c = side ? 74 : 56, y = 12 + c, s = side ? 58 : 46, sy = y + c + 74;
      g.box("frame", W / 2, y, c * 3 + 12, c * 2 + 12, { fill: "none", r: 12, layer: 0 });
      [...st.s].forEach((v, i) => {
        const [x, ty] = cellAt(W / 2, y, c, i), sx = W / 2 + (i - 2.5) * s, hole = v === "0", color = hole ? "g1" : "g0";
        g.box("T" + v, x, ty, c - 6, c - 6, { t: v, c: color, fill: hole ? "none" : "tint", dash: hole, size: c * .42 });
        g.text("i" + i, x - c * .32, ty - c * .3, i, { size: 13 });
        g.box("S" + v, sx, sy, s - 4, 42, { t: v, c: color, fill: hole ? "none" : "tint", dash: hole, size: 21, from: [x, ty] });
        g.text("si" + i, sx, sy + 34, i, { size: 13 });
      });
      g.text("as", W / 2, sy - 38, ["đọc từ ô 0 tới ô 5, số 0 là ô trống", "read cell 0 to cell 5, 0 is the empty cell"], { size: 14 });
      return;
    }

    /* The search: the board just taken and its slides, the queue, and how many boards each distance holds. */
    const aw = side ? W * .48 : W, ax = aw / 2, c = side ? Math.min(38, (aw - 44) / 9) : 27, cc = side ? 46 : 31, cy = 30 + cc, ny = cy + cc + (side ? 70 : 46) + c, known = queue.slice(0, st.tail);
    if (st.cur) {
      g.text("take", ax, 11, st.win ? ["đây là đích", "this is the goal"] : st.next.length ? ["vừa lấy ra", "just taken out"] : ["xuất phát", "start"], { size: 14, c: st.win ? "g2" : "red", bold: true });
      mini(st.cur, st.cur, ax, cy, cc, { c: st.win ? "g2" : "red", on: true });
      const w = Math.min(c * 3 + 34, aw / 3), n = st.next.length;
      st.next.forEach(({ x, fresh, tile }, k) => {
        const nx = ax + (k - (n - 1) / 2) * w;
        g.line("to" + k, ax + (k - (n - 1) / 2) * cc, cy + cc + 7, nx, ny - c - 8, { arrow: true, c: fresh ? "g2" : "soft", dash: !fresh });
        mini(x, x, nx, ny, c, { c: fresh ? "g2" : "soft", on: fresh, dash: !fresh, dim: fresh ? 0 : .5, from: [ax, cy] });
        g.text("nl" + k, nx, ny + c + 18, fresh ? [`mới: ô ${tile}`, `new: tile ${tile}`] : ["đã gặp", "seen"], { size: 14, c: fresh ? "g2" : "soft", bold: fresh });
      });
    } else if (st.some.length) {
      const w = Math.min(c * 3 + 26, aw / 3);
      g.text("take", ax, 11, ["vài bàn đang chờ ở đợt kế tiếp", "some boards waiting in the next wave"], { size: 14, c: "g2", bold: true });
      st.some.forEach((s, k) => { const row = Math.floor(k / 3), len = Math.min(3, st.some.length - row * 3); mini(s, s, ax + (k % 3 - (len - 1) / 2) * w, 32 + c + row * (c * 2 + 24), c, { c: "g2" }); });
    } else g.text("take", ax, side ? 120 : 80, ["không còn bàn nào để xét", "no boards left to look at"], { size: 16, c: "red", bold: true });

    const rx = side ? W * .53 : 0, rw = W - rx, qy = side ? 11 : ny + c + 42, wait = known.slice(st.head), cw = side ? 72 : 62, show = Math.min(wait.length, Math.floor((rw - 42) / cw));
    g.text("ql", rx, qy, wait.length ? [`hàng đợi: ${wait.length} bàn`, `queue: ${wait.length} board${wait.length > 1 ? "s" : ""}`] : ["hàng đợi: trống", "queue: empty"], { size: 14, a: "start", c: "g0", bold: true });
    for (let k = 0; k < show; k++) g.box("q" + wait[k], rx + cw / 2 + k * cw, qy + 27, cw - 6, 28, { t: wait[k], size: 14, c: "g0", fill: "pane" });
    if (wait.length > show) g.text("more", rx + show * cw + 4, qy + 27, "+" + (wait.length - show), { size: 14, a: "start" });
    const top = Math.max(...dists), count = Array(top + 1).fill(0), done = Array(top + 1).fill(0);
    known.forEach((_, k) => { count[dists[k]]++; if (k < st.head) done[dists[k]]++; });
    const most = Math.max(...dists.reduce((a, d) => (a[d]++, a), Array(top + 1).fill(0))), bw = Math.min(side ? 46 : 40, rw / (top + 1)), hh = side ? 130 : 52, base = qy + (side ? 226 : 136), hx = (d) => rx + bw * (d + .5) + (side ? 0 : (rw - bw * (top + 1)) / 2);
    g.text("hl", side ? rx : W / 2, base - hh - 26, ["số bàn theo khoảng cách (tô đặc: đã xét)", "boards at each distance (solid: done)"], { size: 14, a: side ? "start" : "middle" });
    count.forEach((n, d) => {
      const h = hh * n / most, h2 = hh * done[d] / most, label = bw >= 22 || d % 3 === 0, live = st.cur && dists[queue.indexOf(st.cur)] === d;
      g.box("H" + d, hx(d), base - h / 2, bw - 4, h, { c: "g0", fill: "tint", edge: n ? 1 : 0, r: 2 });
      g.box("D" + d, hx(d), base - h2 / 2, bw - 4, h2, { c: "g0", fill: "solid", edge: 0, r: 2 });
      if (n && label) g.text("n" + d, hx(d), base - h - 9, n, { size: 13, c: "ink" });
      if (label) g.text("d" + d, hx(d), base + 12, d, { size: 13, c: live ? "red" : "soft", bold: live });
    });
    g.line("base", hx(0) - bw / 2, base, hx(top) + bw / 2, base, { c: "line" });
    g.text("floor", 0, base + 14, "");
  },
};
