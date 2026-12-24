const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4100, Minimum Cost Path with Even XOR Parity. Every node of a tree is just even or odd, each keeps its cheapest even and odd path going down, and paths are joined where they meet. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a tree dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 4], [0, 2, 6], [1, 3, 3], [1, 4, 2], [2, 5, 2]], [7, 5, 3, 4, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 4], [0, 2, 6], [0, 3, 3], [3, 4, 5]], [3, 1, 7, 1, 3]] },
    none: { name: ["Không có đường", "No path"], input: [[[0, 1, 5], [0, 2, 7], [0, 3, 9]], [1, 3, 5, 9]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), n = 5 + R(2);
    return [Array.from({ length: n - 1 }, (_, i) => [R(Math.min(i + 1, 4)), i + 1, 1 + R(9)]), Array.from({ length: n }, () => 1 + R(15))];
  },
  code: [
    ["bit = [popcount(x) & 1 for x in values]", "bit = [popcount(x) & 1 for x in values]"],
    ["down[u][bit[u]] = 0             # đường chỉ có u", "down[u][bit[u]] = 0             # the path u alone"],
    ["for v in reversed(order):       # con trước, cha sau", "for v in reversed(order):       # children before parents"],
    "    u, c = parent[v], up_cost[v]",
    ["    for p in 0, 1:              # ghép hai nửa cùng loại", "    for p in 0, 1:              # join two halves of a kind"],
    "        best = min(best, down[u][p] + c + down[v][p])",
    ["    for q in 0, 1:              # nối dài lên u", "    for q in 0, 1:              # extend up to u"],
    "        down[u][bit[u] ^ q] = min(..., down[v][q] + c)",
    "return best",
  ],

  record([edges, values]) {
    const n = values.length, adj = values.map(() => []), pop = (x) => { let c = 0; for (; x; x = Math.floor(x / 2)) c += x % 2; return c; }, bit = values.map((x) => pop(x) & 1), steps = [];
    edges.forEach(([u, v, c]) => { adj[u].push([v, c]); adj[v].push([u, c]); });
    const parent = Array(n).fill(-1), up = Array(n).fill(0), order = [], seen = new Set([0]), stack = [0];
    while (stack.length) { const u = stack.pop(); order.push(u); for (const [v, c] of adj[u]) if (!seen.has(v)) { seen.add(v); parent[v] = u; up[v] = c; stack.push(v); } }
    const climb = (u) => { const out = []; for (; u >= 0; u = parent[u]) out.push(u); return out; }, route = (a, b) => { const A = climb(a), B = climb(b), top = A.find((x) => B.includes(x)); return [...A.slice(0, A.indexOf(top) + 1), ...B.slice(0, B.indexOf(top)).reverse()]; };
    const cost = (p) => p.slice(1).reduce((s, v, i) => s + (parent[v] === p[i] ? up[v] : up[p[i]]), 0), odd = (p) => p.reduce((s, v) => s + bit[v], 0);
    let slow = Infinity;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const p = route(a, b); if (odd(p) % 2 === 0) slow = Math.min(slow, cost(p)); }

    // down[u][p] = [cost, the node where that path ends]
    const down = values.map((_, u) => [0, 1].map((p) => p === bit[u] ? [0, u] : [Infinity, -1])), copy = () => down.map((d) => d.map((x) => x[0]));
    let best = Infinity, ends = null;
    const first = copy(), rounds = [];
    for (const v of [...order].reverse()) {
      const u = parent[v];
      if (u < 0) continue;
      const c = up[v], join = [0, 1].map((p) => ({ p, a: down[u][p][0], b: down[v][p][0], sum: down[u][p][0] + c + down[v][p][0], ends: [down[u][p][1], down[v][p][1]] })), was = best, before = copy();
      for (const j of join) if (j.sum < best) { best = j.sum; ends = j.ends; }
      for (const q of [0, 1]) if (down[v][q][0] + c < down[u][bit[u] ^ q][0]) down[u][bit[u] ^ q] = [down[v][q][0] + c, down[v][q][1]];
      rounds.push({ u, v, c, join, better: best < was, before, after: copy(), best, path: ends ? route(...ends) : [] });
    }
    if (best !== slow) throw new Error("the tree tables differ from trying every pair");
    const answer = best === Infinity ? -1 : best, path = ends ? route(...ends) : [], vals = (p) => p.map((v) => values[v]).join(" ^ "), xor = (p) => p.reduce((s, v) => s ^ values[v], 0), cheap = edges.reduce((a, b) => b[2] < a[2] ? b : a), bad = bit[cheap[0]] !== bit[cheap[1]];
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 40) steps.push({ part, title, text, path: [], ...extra }); }, bin = (x) => x.toString(2), dash = (x) => x === Infinity ? "∞" : x, chip = (b) => ({ c: "g2", t: [`Rẻ nhất: <strong>${b === Infinity ? "chưa có" : b}</strong>`, `Cheapest: <strong>${b === Infinity ? "none yet" : b}</strong>`] });
    const word = (p) => p ? ["lẻ", "odd"] : ["chẵn", "even"];

    push(0, ["Đường đi trên cây có số ở mỗi nút", "Paths on a tree with numbers"], path.length ? [`Chọn hai nút khác nhau, XOR mọi số trên đường nối chúng. Kết quả phải có <b>số bit 1 chẵn</b>. Ở đây ${vals(path)} = ${xor(path)}, viết nhị phân là ${bin(xor(path))}: ${pop(xor(path))} bit 1, hợp lệ.`, `Pick two different nodes and XOR every number on the path between them. The result must have an <b>even count of 1 bits</b>. Here ${vals(path)} = ${xor(path)}, in binary ${bin(xor(path))}: ${pop(xor(path))} of them, so it is fine.`] : ["Chọn hai nút khác nhau, XOR mọi số trên đường nối chúng. Kết quả phải có <b>số bit 1 chẵn</b>. Cây này không có đường nào như vậy.", "Pick two different nodes and XOR every number on the path between them. The result must have an <b>even count of 1 bits</b>. This tree has no such path."], { path });
    push(0, ["Tìm đường rẻ nhất", "Find the cheapest one"], answer < 0 ? ["Giá của đường là tổng các cạnh. Không có đường hợp lệ nào, nên trả về <b>-1</b>.", "A path costs the sum of its edges. No path is allowed here, so the answer is <b>-1</b>."] : [`Giá của đường là tổng các cạnh. Trong các đường hợp lệ, rẻ nhất là <b>${answer}</b>.`, `A path costs the sum of its edges. Among the allowed ones the cheapest costs <b>${answer}</b>.`], { path });
    push(1, ["Lấy luôn cạnh rẻ nhất?", "Just take the cheapest edge?"], bad ? [`Cạnh rẻ nhất giá ${cheap[2]}, nhưng ${values[cheap[0]]} ^ ${values[cheap[1]]} = ${values[cheap[0]] ^ values[cheap[1]]}, nhị phân ${bin(values[cheap[0]] ^ values[cheap[1]])}, có số bit 1 <b>lẻ</b>. Không được.`, `The cheapest edge costs ${cheap[2]}, but ${values[cheap[0]]} ^ ${values[cheap[1]]} = ${values[cheap[0]] ^ values[cheap[1]]}, in binary ${bin(values[cheap[0]] ^ values[cheap[1]])}, has an <b>odd</b> count of 1 bits. Not allowed.`] : [`Ở đây cạnh rẻ nhất, giá ${cheap[2]}, <b>tình cờ</b> hợp lệ. Nhưng chỉ cần XOR của nó có số bit 1 lẻ là phải tìm đường khác.`, `Here the cheapest edge, ${cheap[2]}, is allowed <b>by luck</b>. If its XOR had an odd count of 1 bits, we would need another path.`], { path: cheap.slice(0, 2), wrong: bad });
    push(1, ["Thử mọi cặp nút?", "Try every pair of nodes?"], [`Cây này có ${n * (n - 1) / 2} cặp. Với 100.000 nút thì khoảng <b>5 tỉ</b> cặp, chưa kể đi dọc từng đường.`, `This tree has ${n * (n - 1) / 2} pair${n === 2 ? "" : "s"}. With 100,000 nodes there are about <b>5 billion</b>, not counting the walk along each path.`]);
    push(2, ["Ý chính: mỗi nút chỉ là chẵn hoặc lẻ", "Key idea: a node is just even or odd"], ["Khi XOR, các bit 1 trùng nhau mất đi <b>theo cặp</b>, nên tính chẵn lẻ không đổi. Chỉ cần biết mỗi số có số bit 1 chẵn hay lẻ. Đường hợp lệ khi <b>số nút lẻ trên đường là chẵn</b>.", "In a XOR, matching 1 bits vanish <b>in pairs</b>, so even or odd is kept. We only need to know that about each number. A path is allowed when it has <b>an even number of odd nodes</b>."], { label: true, lines: [0] });
    push(2, ["Mỗi nút giữ hai con số", "Every node keeps two numbers"], ["Giá rẻ nhất của đường <b>đi xuống từ nút đó</b>: ô trái cho đường loại chẵn, ô phải cho loại lẻ. Lúc đầu mới có đường gồm một mình nó, giá 0.", "The cheapest path <b>going down from that node</b>: the left box for even paths, the right box for odd ones. At first there is only the node itself, at cost 0."], { label: true, down: first, lines: [1] });
    for (const e of rounds) {
      const ok = e.join.filter((j) => j.sum < Infinity), eq = (l) => ok.map((j) => `${word(j.p)[l]} + ${word(j.p)[l]}: ${j.a} + ${e.c} + ${j.b} = <b>${j.sum}</b>`).join(l ? "; " : "; ");
      push(2, [`Ghép nhánh ${values[e.v]} vào nút ${values[e.u]}`, `Join branch ${values[e.v]} to node ${values[e.u]}`], ok.length ? [`Hai nửa <b>cùng loại</b> ghép lại thành đường hợp lệ. ${eq(0)}.${e.better ? ` Rẻ nhất tới giờ: ${e.best}.` : ""} Rồi nối dài các đường của ${values[e.v]} lên ${values[e.u]}.`, `Two halves <b>of the same kind</b> make an allowed path. ${eq(1)}.${e.better ? ` Cheapest so far: ${e.best}.` : ""} Then extend the paths of ${values[e.v]} up to ${values[e.u]}.`] : [`Chưa có hai nửa nào cùng loại để ghép. Chỉ nối dài các đường của ${values[e.v]} lên ${values[e.u]}, cộng thêm ${e.c}.`, `No two halves are of the same kind yet. Just extend the paths of ${values[e.v]} up to ${values[e.u]}, adding ${e.c}.`], { label: true, down: e.after, u: e.u, v: e.v, path: e.better ? e.path : [], changed: [0, 1].filter((p) => e.after[e.u][p] !== e.before[e.u][p]), calc: [chip(e.best)], lines: ok.length ? [2, 3, 4, 5, 6, 7] : [2, 3, 6, 7] });
    }
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer < 0 ? ["Không ghép được đường nào, nên trả về <b>-1</b>.", "No path could be joined, so return <b>-1</b>."] : [`Đường qua các nút ${path.map((v) => values[v]).join(", ")} có ${odd(path)} nút lẻ và giá <b>${answer}</b>.`, `The path through ${path.map((v) => values[v]).join(", ")} has ${odd(path)} odd nodes and costs <b>${answer}</b>.`], { path, label: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cạnh được ghép đúng một lần với vài phép tính: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "Each edge is joined exactly once with a few operations: <b>O(n)</b> time and <b>O(n)</b> memory."], { path, label: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đường đi trên cây luôn có một <b>nút cao nhất</b>. Mỗi nút giữ đường tốt nhất đi xuống, rồi ghép hai nhánh tại nút đó. Điều kiện phụ như chẵn lẻ thì thêm một ô nhớ.", "A path on a tree always has one <b>highest node</b>. Let each node keep its best path going down and join two branches there. An extra condition like even or odd just needs one more box."], { path, label: true });
    // Places: leaves get columns, a parent stands over the middle of its children.
    const kids = values.map((_, u) => order.filter((v) => parent[v] === u).sort((a, b) => a - b)), x = Array(n).fill(0), depth = Array(n).fill(0);
    let col = 0;
    if (n <= 40) { const put = (u, d) => { depth[u] = d; kids[u].forEach((v) => put(v, d + 1)); x[u] = kids[u].length ? (x[kids[u][0]] + x[kids[u][kids[u].length - 1]]) / 2 : col++; }; put(0, 0); }
    return { values, edges, n, bit, parent, up, x, depth, cols: Math.max(1, col), high: Math.max(...depth), answer, steps, dash: String(Math.max(...edges.map((e) => e[2]))).length };
  },

  draw(st, g, { values, n, bit, parent, up, x, depth, cols, high }) {
    const { W } = g, side = W >= 640, cw = Math.min(side ? 150 : 90, (W - 4) / cols), lh = side ? 98 : 94, r = side ? 19 : 17, X = (u) => W / 2 + (x[u] - (cols - 1) / 2) * cw, Y = (u) => r + 8 + depth[u] * lh, on = (v) => st.path.includes(v) && st.path.includes(parent[v]), tw = Math.min(side ? 34 : 28, cw / 2 - 3);
    for (let v = 1; v < n; v++) {
      const u = parent[v], hot = st.v === v, use = on(v), xa = X(u), ya = Y(u), xb = X(v), yb = Y(v) - r, f = .74, c = use ? (st.wrong ? "red" : "g2") : hot ? "g3" : "soft";
      g.line("e" + v, xa, ya, xb, yb, { c, w: use || hot ? 4 : 1.5 });
      g.box("c" + v, xa + (xb - xa) * f, ya + (yb - ya) * f, 10 + String(up[v]).length * 9, 20, { t: up[v], size: 14, c: use || hot ? c : "line", fill: "pane", r: 6, bold: use || hot, layer: 1 });
    }
    for (let u = 0; u < n; u++) {
      const use = st.path.includes(u), odd = bit[u], hot = st.u === u || st.v === u, s = String(values[u]);
      g.box("n" + u, X(u), Y(u), r * 2, r * 2, { t: s, size: Math.min(18, r * 2.6 / s.length), r: r, c: st.label ? (odd ? "g1" : "g0") : use ? (st.wrong ? "red" : "g2") : "soft", fill: st.label ? (odd ? "solid" : "tint") : use ? "tint" : "pane", on: use || hot, layer: 2 });
      if (st.down) [0, 1].forEach((p) => { const v = st.down[u][p], now = st.u === u && st.changed.includes(p), words = v === Infinity ? "∞" : String(v); g.box(`d${u}-${p}`, X(u) + (p ? tw / 2 : -tw / 2), Y(u) + r + 15, tw - 2, 22, { t: words, size: Math.min(15, (tw - 4) / (words.length * .56)), c: now ? "red" : p ? "g1" : "g0", fill: now ? "tint" : "pane", on: now, r: 4, layer: 2, dim: v === Infinity && .6 }); });
    }
    const y = r + 8 + high * lh + r + 48;
    if (st.label) { g.text("k0", W / 2 - 12, y, ["xanh: số bit 1 chẵn", "blue: even 1 bits"], { a: "end", size: 14, c: "g0" }); g.text("k1", W / 2 + 12, y, ["cam: số bit 1 lẻ", "orange: odd 1 bits"], { a: "start", size: 14, c: "g1" }); }
    g.text("floor", 0, y, "");
  },
};
