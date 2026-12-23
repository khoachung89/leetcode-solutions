const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 332, Reconstruct Itinerary. Tickets are arrows between airports, a stack follows the smallest one, and every dead end fills the trip from its last stop backwards. Viewers play, pause, step or scrub, switch language, change speed and try random tickets. It reads like a Hierholzer Eulerian path visualizer.",
  limit: 300,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["JFK", "ANC"], ["LAX", "SFO"], ["JFK", "LAX"], ["SFO", "SEA"], ["LAX", "JFK"], ["SEA", "LAX"]]] },
    small: { name: ["Ngõ cụt ngay đầu", "A quick dead end"], input: [[["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], names = ["ATL", "BOS", "HAN", "LAX", "NRT", "SFO", "SIN"].sort(() => Math.random() - .5).slice(0, 2 + Math.floor(Math.random() * 3)), all = ["JFK", ...names], tickets = [];
    let at = "JFK";
    for (let k = 4 + Math.floor(Math.random() * 4); k; k--) { const free = all.filter((x) => x !== at && tickets.filter((t) => t[0] === at && t[1] === x).length < 2); if (!free.length) break; const to = pick(free); tickets.push([at, to]); at = to; }
    return [tickets.sort(() => Math.random() - .5)];
  },
  code: [
    "graph = defaultdict(list)",
    "for a, b in sorted(tickets, reverse=True):",
    ["    graph[a].append(b)       # vé nhỏ nhất nằm cuối", "    graph[a].append(b)       # smallest one goes last"],
    'route, stack = [], ["JFK"]',
    "while stack:",
    "    top = stack[-1]",
    "    if graph[top]:",
    "        stack.append(graph[top].pop())",
    "    else:",
    ["        route.append(stack.pop())    # hết vé: ghi lại", "        route.append(stack.pop())    # no ticket left"],
    "return route[::-1]",
  ],

  record([tickets]) {
    const E = tickets.length, steps = [], ports = ["JFK", ...[...new Set(tickets.flat())].filter((x) => x !== "JFK").sort()];
    // Ticket numbers leaving each airport, the largest destination first, so that pop() gives the smallest.
    const outgoing = () => { const g = {}; for (const p of ports) g[p] = tickets.map((_, k) => k).filter((k) => tickets[k][0] === p).sort((a, b) => tickets[a][1] < tickets[b][1] ? 1 : tickets[a][1] > tickets[b][1] ? -1 : 0); return g; };
    const state = Array(E).fill("free"), order = Array(E).fill(0), route = [], stack = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: [...state], order: [...order], route: [...route], stack: stack.map((x) => ({ ...x })), ...extra });

    push(0, ["Dùng hết vé, mỗi vé một lần", "Use every ticket exactly once"], [`Có ${E} tấm vé, mỗi vé là một mũi tên. Xuất phát từ <b>JFK</b>, hãy xếp thành một chuyến đi dùng <b>hết mọi vé</b>.`, `There ${E === 1 ? "is 1 ticket" : `are ${E} tickets`}, each drawn as an arrow. Start at <b>JFK</b> and build one trip that uses <b>every ticket</b>.`]);
    // Count the different valid trips of a small example.
    let trips = null;
    if (E <= 9) {
      const found = new Set(), left = outgoing(), used = new Set();
      const go = (at, path) => { if (used.size === E) return void found.add(path.join()); for (const k of left[at]) if (!used.has(k)) { used.add(k); go(tickets[k][1], [...path, tickets[k][1]]); used.delete(k); } };
      go("JFK", ["JFK"]);
      trips = found.size;
    }
    push(0, ["Nhiều chuyến thì chọn chuyến nhỏ nhất", "Several trips? Take the smallest"], trips === null ? ["Nếu có nhiều chuyến hợp lệ, chọn chuyến <b>đứng đầu theo thứ tự chữ cái</b> khi đọc lần lượt tên sân bay.", "If several trips are valid, choose the one that comes <b>first in alphabetical order</b>, reading airport by airport."]
      : [`Ở đây có <b>${trips}</b> chuyến dùng hết vé. ${trips > 1 ? "Phải chọn" : "Nếu có nhiều hơn, phải chọn"} chuyến <b>đứng đầu theo thứ tự chữ cái</b>, đọc lần lượt tên sân bay.`, `Here <b>${trips}</b> trip${trips === 1 ? "" : "s"} can use every ticket. ${trips > 1 ? "We must pick" : "If there were more, we would pick"} the one <b>first in alphabetical order</b>, read airport by airport.`]);

    // The trap: always fly to the smallest destination and never look back.
    const g0 = outgoing(), greedy = ["JFK"], taken = [];
    while (g0[greedy[greedy.length - 1]].length) { const k = g0[greedy[greedy.length - 1]].pop(); taken.push(k); greedy.push(tickets[k][1]); }
    const stuck = E - taken.length, end = greedy[greedy.length - 1], look0 = state.map((_, k) => taken.includes(k) ? "walk" : stuck ? "lost" : "free");
    push(1, ["Cứ bay tới nơi nhỏ nhất?", "Always fly to the smallest?"], stuck ? [`Đi như vậy được <b>${greedy.join(" → ")}</b> rồi kẹt ở ${end}: không còn vé rời đi, mà vẫn còn <b>${stuck}</b> vé chưa dùng.`, `That gives <b>${greedy.join(" → ")}</b>, and then we are stuck at ${end}: no ticket leaves it, yet <b>${stuck}</b> ${stuck === 1 ? "is" : "are"} still unused.`]
      : [`Với bộ vé này thì may mắn đi được hết. Nhưng với ba vé JFK → KUL, JFK → NRT, NRT → JFK, ta bay tới KUL ngay và <b>kẹt</b>, còn thừa 2 vé.`, `With these tickets we are lucky and use them all. But with JFK → KUL, JFK → NRT and NRT → JFK we fly to KUL at once and get <b>stuck</b> with 2 tickets unused.`], { state: look0, port: end });
    push(1, ["Lùi lại thử đường khác?", "Go back and try another way?"], ["Quay lui thì luôn tìm được, nhưng có thể phải thử lại rất nhiều thứ tự: đề cho tới <b>300 vé</b>. Ta muốn đi qua mỗi vé <b>đúng một lần</b> mà không phải làm lại.", "Backtracking always finds it, but may retry a huge number of orders: there can be <b>300 tickets</b>. We want to walk each ticket <b>just once</b> and never redo it."], { state: look0, port: end });

    push(2, ["Ngõ cụt chính là điểm cuối", "A dead end is the final stop"], ["Sân bay hết vé rời đi thì chỉ có thể đứng <b>cuối</b> phần còn lại của chuyến đi. Vậy kẹt ở đâu, ta ghi nơi đó vào <b>chỗ trống cuối cùng</b> rồi lùi một bước.", "An airport with no ticket out can only stand at the <b>end</b> of what remains of the trip. So where we get stuck, we write that stop into <b>the last free place</b> and step back."], { rows: true });
    const graph = outgoing();
    stack.push({ p: "JFK", e: null, id: 0 });
    push(2, ["Bắt đầu từ JFK", "Start at JFK"], ["Ngăn xếp giữ đường đang đi. Vé rời mỗi sân bay được xếp sẵn để lấy ra <b>nơi nhỏ nhất trước</b>.", "The stack keeps the current walk. The tickets of each airport are sorted so that <b>the smallest destination</b> comes out first."], { rows: true, port: "JFK", lines: [0, 1, 2, 3] });
    let made = 0;
    while (stack.length) {
      const top = stack[stack.length - 1], left = graph[top.p];
      if (left.length) {
        const names = [...new Set(left.map((k) => tickets[k][1]))].reverse(), k = left.pop(), to = tickets[k][1];
        state.forEach((x, q) => { if (x === "now") state[q] = "walk"; });
        state[k] = "now";
        stack.push({ p: to, e: k, id: ++made });
        push(2, [`Bay ${top.p} → ${to}`, `Fly ${top.p} → ${to}`], names.length > 1 ? [`${top.p} còn vé đi ${names.join(", ")}. Chọn <b>${to}</b>, nhỏ nhất theo bảng chữ cái, và đặt lên ngăn xếp.`, `${top.p} still has tickets to ${names.join(", ")}. Take <b>${to}</b>, first in the alphabet, and put it on the stack.`]
          : [`${top.p} chỉ còn vé đi <b>${to}</b>. Bay tới đó và đặt lên ngăn xếp.`, `${top.p} only has tickets to <b>${to}</b> left. Fly there and put it on the stack.`], { rows: true, port: to, lines: [4, 5, 6, 7] });
      } else {
        stack.pop(); route.push(top);
        state.forEach((x, q) => { if (x === "now") state[q] = "walk"; });
        if (top.e !== null) { state[top.e] = "done"; order[top.e] = E + 1 - route.length; }
        const place = E + 2 - route.length, back = stack.length ? stack[stack.length - 1].p : null;
        push(2, [`${top.p} hết vé: ghi vào ô ${place}`, `${top.p} has no ticket left: place ${place}`], [`Không còn vé rời ${top.p}, nên nó là điểm dừng thứ <b>${place}</b> của chuyến đi.${back ? ` Lùi về ${back} và xét tiếp.` : " Ngăn xếp trống: xong."}`, `No ticket leaves ${top.p} any more, so it is stop number <b>${place}</b> of the trip.${back ? ` Step back to ${back} and go on.` : " The stack is empty: finished."}`], { rows: true, port: back, wrote: top.id, lines: [4, 5, 8, 9] });
      }
    }
    const answer = route.map((x) => x.p).reverse();
    const pool = tickets.map((x) => x.join());
    for (let i = 0; i < E; i++) { const k = pool.indexOf(answer[i] + "," + answer[i + 1]); if (k < 0) throw new Error("a ticket is missing"); pool.splice(k, 1); }
    if (order.some((k, e) => answer[k - 1] !== tickets[e][0] || answer[k] !== tickets[e][1])) throw new Error("the numbers on the tickets do not match the trip");

    const look = { rows: true, final: true };
    push(3, ["Chuyến đi hoàn chỉnh", "The complete trip"], [`${E <= 10 ? `<b>${answer.join(" → ")}</b>. ` : ""}Số trên mỗi mũi tên là thứ tự dùng vé. Cả ${E} vé đều được dùng đúng một lần.`, `${E <= 10 ? `<b>${answer.join(" → ")}</b>. ` : ""}The number on each arrow says when it is used. ${E === 1 ? "The ticket is" : `All ${E} tickets are`} used exactly once.`], look);
    push(3, ["Chi phí", "Cost"], ["Sắp xếp E vé mất <b>O(E log E)</b>. Sau đó mỗi vé vào và ra ngăn xếp đúng một lần: O(E). Bộ nhớ O(E).", "Sorting the E tickets takes <b>O(E log E)</b>. After that each ticket enters and leaves the stack once: O(E). Memory is O(E)."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đi qua <b>mỗi cạnh đúng một lần</b> là đường đi Euler. Thuật toán Hierholzer: cứ đi tới khi kẹt, rồi <b>ghi ngược từ cuối về đầu</b>.", "Walking <b>every edge exactly once</b> is an Eulerian path. Hierholzer's algorithm: walk until stuck, then <b>write the trip from the end backwards</b>."], look);
    return { tickets, ports, E, answer, steps };
  },

  draw(st, g, { tickets, ports, E }) {
    const { W } = g, phone = W < 500, side = W >= 900, w = phone ? 54 : 66, h = phone ? 30 : 38, n = ports.length;
    const GW = side ? 520 : Math.min(W, 560), GH = phone ? 226 : side ? 330 : 270, cell = Math.min(phone ? 46 : 58, (side ? 500 : W - 4) / (E + 1)), rowW = cell * (E + 1);
    const total = side && st.rows ? GW + 50 + rowW : GW, gx = side ? (W - total) / 2 : (W - GW) / 2, cx = gx + GW / 2, cy = GH / 2 + 4, rx = GW / 2 - w / 2 - (phone ? 20 : 34), ry = n === 2 ? 0 : GH / 2 - h / 2 - (new Set(tickets.map(String)).size < E ? phone ? 30 : 38 : 14);
    const at = {};
    ports.forEach((p, k) => { const a = Math.PI + k * 2 * Math.PI / n; at[p] = [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
    // Tickets: a straight arrow, or curved ones when a pair of airports has several.
    const twins = {}, badges = [];
    tickets.forEach(([a, b], k) => {
      const key = a + b, dup = twins[key] = (twins[key] ?? -1) + 1, many = tickets.filter((x) => x.join("") === key || x.join("") === b + a).length > 1, bend = many ? (phone ? 13 : 18) + dup * (phone ? 20 : 26) : 0, [x1, y1] = at[a], [x2, y2] = at[b], dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, qx = (x1 + x2) / 2 + dy / len * bend * 2, qy = (y1 + y2) / 2 - dx / len * bend * 2;
      const edge = (x, y, out) => { const ux = qx - x, uy = qy - y, t = Math.min((w / 2 + out) / (Math.abs(ux) || .01), (h / 2 + out) / (Math.abs(uy) || .01)); return [x + ux * t, y + uy * t]; };
      const s = st.state[k], c = s === "now" || s === "walk" && !st.rows ? "red" : s === "walk" ? "g0" : s === "done" ? "g2" : s === "lost" ? "g1" : "soft";
      const [p1, q1] = edge(x1, y1, 2), [p2, q2] = edge(x2, y2, 5);
      g.line("e" + k, p1, q1, p2, q2, { bend, arrow: true, c, w: s === "now" ? 5 : s === "free" ? 2 : 3.5, dash: s === "lost" });
      // The badge sits on the arrow, at the spot farthest from the airports and the badges placed before it.
      const el = Math.hypot(p2 - p1, q2 - q1) || 1, mx = (p1 + p2) / 2 + (q2 - q1) / el * bend * 2, my = (q1 + q2) / 2 - (p2 - p1) / el * bend * 2, on = (t) => [(1 - t) ** 2 * p1 + 2 * t * (1 - t) * mx + t * t * p2, (1 - t) ** 2 * q1 + 2 * t * (1 - t) * my + t * t * q2];
      const room = ([x, y]) => Math.min(30, ...badges.map(([a, b]) => Math.hypot(a - x, b - y)), ...ports.map((p) => Math.max(Math.abs(at[p][0] - x) - w / 2, Math.abs(at[p][1] - y) - h / 2) + 14));
      const spot = [.4, .5, .3, .6, .7].map(on).reduce((a, b) => room(b) > room(a) + 1 ? b : a);
      badges.push(spot);
      if (st.order[k]) g.box("o" + k, ...spot, 22, 22, { t: st.order[k], size: 14, r: 11, c: "g2", fill: "solid", layer: 1 });
    });
    ports.forEach((p) => {
      const here = st.port === p, on = st.stack.some((x) => x.p === p);
      g.box("p" + p, ...at[p], w, h, { t: p, size: phone ? 16 : 19, r: h / 2, c: here ? "red" : on ? "g0" : p === "JFK" ? "ink" : "line", fill: here ? "solid" : on ? "tint" : "pane", on: here, edge: 1.5, bold: true, layer: 1 });
    });
    // The current walk, and the trip that fills from its end.
    if (st.rows) {
      const x0 = side ? gx + GW + 50 : (W - rowW) / 2, X = (i) => x0 + (i + .5) * cell, ch = phone ? 32 : 40, y1 = side ? 100 : GH + 38, y2 = y1 + ch + (side ? 80 : 32), size = Math.min(phone ? 14 : 17, cell * .34);
      g.text("ls", x0, y1 - ch / 2 - 13, ["Ngăn xếp (đường đang đi)", "Stack (the current walk)"], { a: "start", size: phone ? 14 : 15, c: "g0", bold: true });
      g.text("lr", x0, y2 - ch / 2 - 13, ["Chuyến đi, điền từ cuối lên đầu", "The trip, filled from the end"], { a: "start", size: phone ? 14 : 15, c: "g2", bold: true });
      for (let i = 0; i <= E; i++) {
        g.box("slot" + i, X(i), y2, cell - 4, ch, { layer: 0, fill: "none", dash: true });
        g.text("sn" + i, X(i), y2 + ch / 2 + 11, i + 1, { size: 13 });
      }
      if (!st.stack.length) g.text("empty", x0 + 4, y1, ["trống", "empty"], { a: "start", size: 14 });
      st.stack.forEach((x, i) => g.box("s" + x.id, X(i), y1, cell - 4, ch, { t: x.p, size, c: i === st.stack.length - 1 ? "red" : "g0", fill: "tint", on: i === st.stack.length - 1, from: at[x.p] }));
      st.route.forEach((x, i) => g.box("s" + x.id, X(E - i), y2, cell - 4, ch, { t: x.p, size, c: "g2", fill: st.wrote === x.id || st.final ? "solid" : "tint" }));
      g.text("floor", 0, y2 + ch / 2 + 14, "");
    }
    g.text("floor2", 0, GH, "");
  },
};
