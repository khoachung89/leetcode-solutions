const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 882, Reachable Nodes In Subdivided Graph. Every edge is drawn with its new nodes as dots, Dijkstra measures the distance to the original nodes with a heap, and then the leftover moves walk into each edge from both ends. Viewers play, pause, step or scrub, switch language, change speed and try random graphs. It reads like a Dijkstra shortest path visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 10], [0, 2, 1], [1, 2, 2]], 6, 3] },
    square: { name: ["Bốn nút", "Four nodes"], input: [[[0, 1, 3], [1, 2, 4], [0, 3, 1], [2, 3, 2], [1, 3, 5]], 6, 4] },
    apart: { name: ["Có nút không tới được", "Nodes out of reach"], input: [[[0, 1, 3], [2, 3, 2]], 5, 4] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(3, 4), all = n === 3 ? [[0, 1], [0, 2], [1, 2]] : [[0, 1], [1, 2], [2, 3], [0, 3], R(0, 1) ? [0, 2] : [1, 3]];
    const kept = all.filter(() => Math.random() < .85);
    return [(kept.length ? kept : all).map(([u, v]) => [u, v, R(0, 6)]), R(2, 9), n];
  },
  code: [
    "for u, v, cnt in edges:",
    ["    adj[u].append((v, cnt + 1))    # và chiều ngược lại", "    adj[u].append((v, cnt + 1))    # and the other way round"],
    "dist[0] = 0; heap = [(0, 0)]",
    "while heap:",
    "    d, u = heapq.heappop(heap)",
    "    if d > dist[u]: continue",
    "    for v, w in adj[u]:",
    "        if d + w < dist[v]:",
    "            dist[v] = d + w",
    "            heapq.heappush(heap, (d + w, v))",
    "result = sum(1 for d in dist if d <= maxMoves)",
    "for u, v, cnt in edges:",
    "    from_u, from_v = max(0, maxMoves - dist[u]), max(0, maxMoves - dist[v])",
    "    result += min(cnt, from_u + from_v)",
  ],

  record([edges, M, n]) {
    const steps = [], dist = new Array(n).fill(Infinity), adj = Array.from({ length: n }, () => []);
    const pl = (v, w, ws = w + "s") => `${v} ${v === 1 ? w : ws}`, fresh = edges.reduce((s, e) => s + e[2], 0), done = new Array(n).fill(false);
    edges.forEach(([u, v, c], i) => { adj[u].push([v, c + 1, i]); adj[v].push([u, c + 1, i]); });
    const heap = [], solve = [], tally = [];
    let total;
    const snap = () => ({ dist: [...dist], heap: heap.map((h) => [...h]), done: [...done], tally: [...tally] });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const sol = (title, text, extra = {}) => solve.push([title, text, { ...snap(), ...extra }]);
    const order = () => heap.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

    dist[0] = 0; heap.push([0, 0]);
    sol(["Bắt đầu từ nút 0", "Start at node 0"], ["Tới nút 0 mất 0 bước, các nút khác tạm ghi ∞. Hàng đợi ưu tiên (heap) luôn đưa ra nút <b>gần nhất</b> trước.", "Node 0 is 0 moves away, the others are ∞ for now. The heap always hands out the <b>nearest</b> node first."], { lines: [2] });
    while (heap.length) {
      order();
      const [d, u] = heap.shift();
      if (d > dist[u]) {
        sol([`Bỏ qua (${d}, nút ${u})`, `Skip (${d}, node ${u})`], [`Nút ${u} đã có đường ngắn hơn: ${dist[u]} bước. Mục ghi ${d} này <b>đã cũ</b>, bỏ đi.`, `Node ${u} already has a shorter way: ${pl(dist[u], "move")}. This entry with ${d} is <b>out of date</b>, so drop it.`], { node: u, lines: [4, 5] });
        continue;
      }
      done[u] = true;
      const open = adj[u].filter(([v]) => !done[v]);
      sol([`Lấy nút ${u}, cách ${d} bước`, `Take node ${u}, ${pl(d, "move")} away`], [`Đây là nút gần nhất trong heap, nên ${d} <b>chắc chắn là ngắn nhất</b>. ${open.length ? "Thử các cạnh đi ra từ nó." : "Không còn cạnh nào dẫn tới nút chưa chốt."}`, `It is the nearest in the heap, so ${d} <b>is final</b>. ${open.length ? "Try the edges leaving it." : "No edge leads to a node that is still open."}`], { node: u, lines: [3, 4, 5] });
      for (const [v, w, i] of open) {
        const nd = d + w, old = dist[v], better = nd < old;
        if (better) { dist[v] = nd; heap.push([nd, v]); order(); }
        const calc = [{ c: "red", t: `${d} + ${w} = <strong>${nd}</strong>` }];
        sol(better ? [`Tới nút ${v} mất ${nd} bước`, `Node ${v} takes ${pl(nd, "move")}`] : [`Đường qua ${u} không ngắn hơn`, `Going through ${u} is not shorter`], better ? [`Cạnh ${u}–${v} dài ${w}. Đi qua nút ${u} hết ${d} + ${w} = <b>${nd}</b>, ${old === Infinity ? "đường đầu tiên tìm được" : `ngắn hơn ${old}`}. Ghi lại và đưa vào heap.`, `Edge ${u}–${v} has length ${w}. Through node ${u} it takes ${d} + ${w} = <b>${nd}</b>, ${old === Infinity ? "the first way found" : `shorter than ${old}`}. Note it and put it in the heap.`] : [`Cạnh ${u}–${v} dài ${w}: ${d} + ${w} = ${nd}, không ngắn hơn ${old} đã có. Giữ nguyên.`, `Edge ${u}–${v} has length ${w}: ${d} + ${w} = ${nd}, not shorter than the ${old} we have. Keep it.`], { node: u, edge: i, goal: v, calc, lines: better ? [6, 7, 8, 9] : [6, 7] });
      }
    }
    const left = (x) => Math.max(0, M - dist[x]), reached = dist.filter((d) => d <= M).length, reach = edges.map(([u, v, c]) => [Math.min(c, left(u)), Math.min(c, left(v))]);
    total = reached;
    const sum = () => ({ c: "g2", t: [`tổng <strong>${total}</strong>`, `total <strong>${total}</strong>`] });
    sol([`${reached} nút gốc tới được`, `${pl(reached, "original node")} in reach`], [`Đếm các nút gốc cách nút 0 không quá <b>${M} bước</b>. Giờ còn các nút mới nằm giữa các cạnh.`, `Count the original nodes at most <b>${pl(M, "move")}</b> from node 0. What remains are the new nodes inside the edges.`], { nodes: true, calc: [sum()], lines: [10] });
    edges.forEach(([u, v, c], i) => {
      const fu = left(u), fv = left(v), add = Math.min(c, fu + fv), over = fu + fv > c;
      total += add; tally[i] = add;
      const vi = (x, f) => dist[x] > M ? `nút ${x} ngoài tầm với nên 0` : `từ ${x}: ${M} − ${dist[x]} = ${f}`, en = (x, f) => dist[x] > M ? `node ${x} is out of reach, so 0` : `from ${x}: ${M} − ${dist[x]} = ${f}`;
      sol([`Cạnh ${u}–${v}: thêm ${add} nút`, `Edge ${u}–${v}: ${add} more`], [`Số bước còn lại, ${vi(u, fu)}; ${vi(v, fv)}. ${!c ? "Cạnh này không có nút mới nào." : over ? `Cạnh chỉ có <b>${c} nút mới</b>, nên không tính quá ${c}.` : "Hai đoạn không chồng lên nhau, cộng cả hai."}`, `Moves left, ${en(u, fu)}; ${en(v, fv)}. ${!c ? "This edge has no new nodes." : over ? `The edge has only <b>${pl(c, "new node")}</b>, so count no more than ${c}.` : "The two walks do not overlap, so add both."}`], { nodes: true, edge: i, calc: [{ c: "red", t: `min(${c}, ${fu} + ${fv}) = <strong>${add}</strong>` }, sum()], lines: [11, 12, 13] });
    });
    // Check: walk the really subdivided graph, move by move.
    if (fresh < 3000) {
      const links = Array.from({ length: n }, () => []);
      for (const [u, v, c] of edges) { let p = u; for (let k = 0; k < c; k++) { links.push([]); const q = links.length - 1; links[p].push(q); links[q].push(p); p = q; } links[p].push(v); links[v].push(p); }
      const at = new Array(links.length).fill(-1), queue = [0];
      at[0] = 0;
      for (const x of queue) if (at[x] < M) for (const y of links[x]) if (at[y] < 0) { at[y] = at[x] + 1; queue.push(y); }
      if (queue.length !== total) throw new Error("edge counting differs from walking the subdivided graph");
    }

    const none = edges.map(() => [0, 0]);
    push(0, ["Mỗi cạnh được chèn thêm nút", "Every edge gets extra nodes"], !edges.length ? ["Đồ thị này chỉ có nút, không có cạnh nào để chèn thêm nút.", "This graph has no edges, so nothing is inserted."] : [`Số trên cạnh là số <b>nút mới</b> (chấm nhỏ) được chèn vào. Cạnh ${edges[0][0]}–${edges[0][1]} có ${edges[0][2]} nút mới, nên đi hết cạnh mất ${edges[0][2] + 1} bước.`, `The number on an edge says how many <b>new nodes</b> (small dots) are inserted. Edge ${edges[0][0]}–${edges[0][1]} has ${edges[0][2]}, so crossing it takes ${pl(edges[0][2] + 1, "move")}.`], { plain: true, reach: none });
    push(0, [`Từ nút 0, đi tối đa ${M} bước`, `From node 0, at most ${pl(M, "move")}`], [`Mỗi bước sang một nút kề. Đếm xem tới được bao nhiêu nút, <b>cả nút gốc lẫn nút mới</b>. Ở đây là <b>${total}</b> nút được tô.`, `Each move goes to a neighbour. Count the nodes we can reach, <b>original and new</b>. Here it is the <b>${total}</b> painted ${total === 1 ? "one" : "ones"}.`], { plain: true, one: true, nodes: true, reach, dist });
    push(1, ["Dựng hết các nút mới ra?", "Build all the new nodes?"], [`Ở đây chỉ có ${n + fresh} nút. Nhưng đề cho tới 10\u00a0000 cạnh, mỗi cạnh tới 10\u00a0000 nút mới: <b>100 triệu nút</b>. Đi từng nút một là quá nhiều.`, `Here there ${n + fresh === 1 ? "is only 1 node" : `are only ${n + fresh} nodes`}. But the limits allow 10,000 edges with 10,000 new nodes each: <b>100 million nodes</b>. Too many to walk one by one.`], { plain: true, reach: none });
    const over = edges.findIndex(([u, v, c]) => c && left(u) && left(v) && left(u) + left(v) > c), [ou, ov, oc] = edges[over] || [];
    push(1, ["Coi chừng đếm hai lần", "Beware of counting twice"], over >= 0 ? [`Vào cạnh ${ou}–${ov} được từ cả hai đầu: từ ${ou} còn ${left(ou)} bước, từ ${ov} còn ${left(ov)} bước. Cộng lại là ${left(ou) + left(ov)}, nhưng cạnh chỉ có <b>${oc} nút mới</b>.`, `Edge ${ou}–${ov} can be entered from both ends: ${pl(left(ou), "move")} left at ${ou}, ${left(ov)} at ${ov}. That adds up to ${left(ou) + left(ov)}, but the edge has only <b>${pl(oc, "new node")}</b>.`] : ["Một cạnh có thể được đi vào từ cả hai đầu. Nếu hai đoạn gặp nhau, cộng thẳng hai bên sẽ <b>đếm trùng</b> các nút ở giữa.", "An edge can be entered from both ends. If the two walks meet, simply adding them <b>counts the middle twice</b>."], { plain: true, nodes: true, edge: over, reach: reach.map((r, i) => i === over ? r : [0, 0]), dist });
    push(2, ["Cạnh có nút mới là một cạnh dài", "An edge with new nodes is a long edge"], ["Cạnh có cnt nút mới chỉ là một đoạn dài <b>cnt + 1 bước</b>. Giữ nguyên các nút gốc, ghi độ dài lên cạnh, rồi tìm đường ngắn nhất bằng <b>Dijkstra</b>.", "An edge with cnt new nodes is just a stretch of <b>cnt + 1 moves</b>. Keep the original nodes, write the length on each edge, and find shortest ways with <b>Dijkstra</b>."], { reach: none, lines: [0, 1] });
    for (const [title, text, extra] of solve) push(2, title, text, { ...extra, reach: reach.map((r, i) => i in extra.tally ? r : [0, 0]) });
    const end = { ...snap(), nodes: true, reach };
    push(3, [`Đáp án: ${total}`, `The answer: ${total}`], [`${reached} nút gốc và ${total - reached} nút mới: tổng cộng <b>${total}</b> nút tới được trong ${M} bước.`, `${pl(reached, "original node")} and ${pl(total - reached, "new node")}: <b>${total}</b> in all within ${pl(M, "move")}.`], { ...end, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Dijkstra trên các nút gốc: <b>O(E log V)</b>. Sau đó mỗi cạnh chỉ cần một phép tính, dù có bao nhiêu nút mới. Bộ nhớ <b>O(V + E)</b>.", "Dijkstra on the original nodes: <b>O(E log V)</b>. Then each edge needs one calculation, however many new nodes it has. Memory is <b>O(V + E)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Một chuỗi nút thẳng hàng chỉ là <b>một cạnh có độ dài</b>, không cần dựng ra. Khi đi vào từ hai đầu, <b>đừng tính quá số nút thật có</b>.", "A chain of nodes is just <b>one edge with a length</b>; there is no need to build it. When entering from both ends, <b>never count more than what is there</b>."], end);
    return { edges, M, n, answer: total, steps };
  },

  draw(st, g, { edges, M, n }) {
    const { W } = g;
    if (n > 4 || edges.some((e) => e[2] > 14)) return;
    const wide = W >= 900, area = wide ? 640 : W, r = wide ? 24 : 20, gw = Math.min(area - 2 * r - 12, 540), gh = n < 3 ? 40 : wide ? 230 : 196, xl = (area - gw) / 2, top = r + 30;
    const P = [[[.5, 0]], [[0, 0], [1, 0]], [[0, 0], [1, 0], [.5, 1]], [[0, 0], [1, 0], [1, 1], [0, 1]]][n - 1].map(([x, y]) => [xl + x * gw, top + y * gh]);
    const cx = P.reduce((s, p) => s + p[0], 0) / n, cy = P.reduce((s, p) => s + p[1], 0) / n, dist = st.dist;
    edges.forEach(([u, v, c], i) => {
      const [x1, y1] = P[u], [x2, y2] = P[v], len = Math.hypot(x2 - x1, y2 - y1), hot = st.edge === i, [a, b] = st.reach[i];
      g.line("e" + i, x1, y1, x2, y2, { c: hot ? "red" : "soft", w: hot ? 4 : 1.8 });
      const gap = (len - 2 * r) / (c + 1), dr = Math.min(wide ? 8 : 7, gap / 2 - 1.5);
      for (let k = 1; k <= c; k++) {
        const t = (r + k * gap) / len, fu = k <= a, fv = c + 1 - k <= b, col = st.one ? fu || fv ? "g2" : "soft" : fu && fv ? "g3" : fu ? "g0" : fv ? "g1" : "soft";
        g.box(`d${i}-${k}`, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 2 * dr, 2 * dr, { r: dr, c: col, fill: col === "soft" ? "pane" : "solid", edge: 1.5 });
      }
      // The label sits on the inner side of the edge.
      let nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, inward = (cx - mx) * nx + (cy - my) * ny;
      if (inward < -1 || Math.abs(inward) <= 1 && ny > 0) { nx = -nx; ny = -ny; }
      const got = st.tally && i in st.tally, words = got ? `+${st.tally[i]}` : st.plain ? [`${c} nút mới`, `${c} new`] : [`dài ${c + 1}`, `length ${c + 1}`];
      const half = g.t(words).length * 3.9, off = 17 + Math.abs(nx) * (half * .85 + 5);
      g.text("l" + i, mx + nx * off, my + ny * off, words, { size: 15, bold: got || hot, c: hot ? "red" : got ? "g2" : "soft" });
    });
    P.forEach(([x, y], v) => {
      const ok = st.nodes && dist[v] <= M, now = st.node === v, goal = st.goal === v, set = st.done && st.done[v] && !st.nodes;
      g.box("n" + v, x, y, 2 * r, 2 * r, { t: String(v), r, size: wide ? 21 : 18, c: now || goal ? "red" : ok ? "g2" : set ? "g4" : "ink", fill: now ? "solid" : ok || set ? "tint" : "pane", on: now || goal, edge: 2 });
      if (dist) {
        const up = y <= top, w = dist[v] === Infinity ? "∞" : String(dist[v]), tx = Math.max(32, Math.min(area - 32, x));
        g.text("t" + v, tx, y + (up ? -r - 14 : r + 15), [`cách ${w}`, `dist ${w}`], { size: 15, bold: true, c: goal ? "red" : ok ? "g2" : set ? "g4" : "soft" });
      }
    });
    const base = top + gh + r + (n < 3 ? 26 : 46);
    if (wide) {
      const px = 700;
      g.text("mv", px, 20, [`tối đa ${M} bước`, `at most ${M} move${M === 1 ? "" : "s"}`], { a: "start", size: 17, bold: true, c: "ink" });
      if (st.heap && !st.nodes) {
        g.text("ht", px, 62, ["heap: (khoảng cách, nút), gần nhất trước", "heap: (distance, node), nearest first"], { a: "start", size: 15 });
        st.heap.forEach(([d, v], i) => g.box(`h${d}-${v}`, px + 38 + (i % 4) * 84, 96 + Math.floor(i / 4) * 44, 74, 34, { t: `(${d}, ${v})`, size: 17, c: "g0", fill: "tint" }));
        if (!st.heap.length) g.text("he", px, 96, ["trống", "empty"], { a: "start", size: 16 });
        g.box("kd", px + 9, 186, 18, 18, { c: "g4", fill: "tint", r: 9, edge: 2 });
        g.text("kdt", px + 28, 186, ["đã chốt khoảng cách ngắn nhất", "shortest distance is final"], { a: "start", size: 15 });
      } else if (st.nodes && !st.one && !st.plain) {
        g.text("ht", px, 56, ["nút mới tới được trên mỗi cạnh", "new nodes in reach on each edge"], { a: "start", size: 15 });
        const f = (x) => Math.max(0, M - dist[x]);
        edges.forEach(([u, v, c], i) => g.text("q" + i, px, 84 + i * 27, `${u}–${v}:  ${i in st.tally ? `min(${c}, ${f(u)} + ${f(v)}) = ${st.tally[i]}` : "?"}`, { a: "start", size: 17, bold: st.edge === i, c: st.edge === i ? "red" : i in st.tally ? "ink" : "soft" }));
      }
    } else if (st.heap && !st.nodes) {
      g.text("ht", 2, base, "heap:", { a: "start", size: 15 });
      st.heap.slice(0, 4).forEach(([d, v], i) => g.box(`h${d}-${v}`, 82 + i * 69, base, 63, 30, { t: `(${d}, ${v})`, size: 16, c: "g0", fill: "tint" }));
      if (!st.heap.length) g.text("he", 50, base, ["trống", "empty"], { a: "start", size: 15 });
      g.text("hd", 2, base + 28, ["(khoảng cách, nút), gần nhất đứng trước", "(distance, node), nearest first"], { a: "start", size: 14 });
    }
    // What the coloured dots mean.
    if (st.reach.some(([a, b]) => a || b) && !st.one) [["g0", ["đi vào từ nút số nhỏ", "from lower node"]], ["g1", ["đi vào từ nút số lớn", "from higher node"]], ["g3", ["cả hai phía", "from both ends"]]].forEach(([c, words], i) => {
      const x = wide ? 709 : i % 2 ? W / 2 + 6 : 10, y = wide ? 240 + i * 25 : base + Math.floor(i / 2) * 25;
      g.box("k" + c, x, y, 15, 15, { r: 8, c, fill: "solid" });
      g.text("kt" + c, x + 14, y, words, { a: "start", size: 14.5 });
    });
    g.text("floor", 0, wide ? Math.max(base - 22, 290) : base + 28, "");
  },
};
