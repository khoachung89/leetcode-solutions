const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1761, Minimum Degree of a Connected Trio in a Graph. Every edge looks for nodes joined to both of its ends, and each triangle found is scored from three known degrees. Viewers play, pause, step or scrub, switch language, change speed and try random graphs. It reads like a triangle counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [4, 5], [4, 6], [5, 6], [1, 6]]] },
    lc: { name: ["Một bộ ba", "One trio"], input: [6, [[1, 2], [1, 3], [3, 2], [4, 1], [5, 2], [3, 6]]] },
    none: { name: ["Không có bộ ba", "No trio"], input: [4, [[1, 2], [2, 3], [3, 4], [4, 1]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 5 + R(2), E = []; for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (Math.random() < 0.52) E.push([a, b]); if (!E.length) E.push([1, 2]); return [n, E]; },
  code: [
    ["kề[v] = tập đỉnh nối với v;  bậc[v] = cỡ tập", "adj[v] = nodes joined to v;  deg[v] = its size"],
    ["for cạnh (a, b):", "for edge (a, b):"],
    ["    for c trong kề[a] ∩ kề[b]:", "    for c in adj[a] ∩ adj[b]:"],
    ["        bậc bộ ba = bậc[a] + bậc[b] + bậc[c] − 6", "        trio = deg[a] + deg[b] + deg[c] − 6"],
    ["        giữ số nhỏ nhất", "        keep the smallest"],
    ["return số nhỏ nhất, hoặc −1", "return the smallest, or −1"],
  ],

  record([n, E]) {
    const adj = Array.from({ length: n + 1 }, () => new Set()); E.forEach(([a, b]) => { adj[a].add(b); adj[b].add(a); }); const dg = (v) => adj[v].size, small = n <= 7 && E.length <= 14, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }); let best = Infinity, bt = null; const log = [], seen = new Set();
    for (const [a, b] of E) for (const c of adj[a]) if (adj[b].has(c)) { const T = [a, b, c].sort((x, y) => x - y), key = T.join(), s = dg(a) + dg(b) + dg(c) - 6; if (seen.has(key)) continue; seen.add(key); const up = s < best; if (up) { best = s; bt = T; } if (small) log.push({ T, s, up }); } const ans = best === Infinity ? -1 : best;
    if (n <= 40) { let z = Infinity; for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) for (let c = b + 1; c <= n; c++) if (adj[a].has(b) && adj[b].has(c) && adj[a].has(c)) { const Z = new Set([a, b, c]); z = Math.min(z, E.filter(([x, y]) => Z.has(x) !== Z.has(y)).length); } if ((z === Infinity ? -1 : z) !== ans) throw new Error("counting outside edges by hand disagrees"); }
    const S = small ? { on: true } : {};
    push(0, ["Bộ ba ít dính ra ngoài nhất", "The trio least tied to others"], ["Bộ ba là ba đỉnh <b>đôi một nối nhau</b>. Bậc của bộ ba là số cạnh nối <b>từ trong ra ngoài</b>. Bậc nhỏ nhất là bao nhiêu? Không có bộ ba thì trả về −1.", "A trio is three nodes <b>all joined to each other</b>. Its degree is the number of edges going <b>from inside to outside</b>. What is the smallest? Return −1 if there is no trio."], S);
    push(1, ["Đếm lại cạnh cho từng bộ ba?", "Recount the edges for each trio?"], ["400 đỉnh có hơn <b>mười triệu bộ ba</b>. Với mỗi bộ lại đi qua mọi cạnh để đếm thì quá chậm.", "400 nodes give over <b>ten million trios</b>. Walking all edges for each one is far too slow."], S);
    push(2, ["Bậc của ba đỉnh là đủ", "Three degrees are enough"], ["Cộng bậc ba đỉnh thì <b>mỗi cạnh trong tam giác bị đếm hai lần</b>. Có ba cạnh như vậy, nên trừ đi <b>6</b> là còn đúng số cạnh ra ngoài.", "Add the three degrees and <b>each side of the triangle is counted twice</b>. There are three sides, so take away <b>6</b> and only outside edges remain."], { ...S, ...(small ? { deg: true } : {}), lines: [0] });
    if (small) { if (!log.length) push(2, ["Xem từng cạnh", "Check every edge"], ["Hai đầu của mỗi cạnh <b>không có đỉnh chung nào</b> nối với cả hai.", "The two ends of every edge have <b>no common neighbour</b>."], { on: true, deg: true, lines: [1, 2] }); const pick = log.length > 8 ? log.slice(0, 8) : log; pick.forEach((e) => { const d = e.T.map(dg); push(2, [`Bộ ba ${e.T.join(", ")}`, `Trio ${e.T.join(", ")}`], [`${e.T[0]} nối với ${e.T[1]}, và cả hai cùng nối với ${e.T[2]}. Có <b>${e.s} cạnh ra ngoài</b>${e.up ? ", ít nhất tới giờ" : ""}.`, `${e.T[0]} is joined to ${e.T[1]}, and both are joined to ${e.T[2]}. <b>${e.s} ${e.s === 1 ? "edge goes" : "edges go"} outside</b>${e.up ? ", the fewest so far" : ""}.`], { on: true, deg: true, T: e.T, calc: [{ t: `${d.join(" + ")} − 6 = ${e.s}`, c: e.up ? "g2" : "soft" }], lines: [1, 2, 3, 4] }); }); if (log.length > 8) push(2, ["Các bộ ba còn lại", "The other trios"], [`Làm y như vậy với ${log.length - 8} bộ ba nữa.`, `The same goes for ${log.length - 8} more.`], { on: true, deg: true, lines: [1, 2, 3, 4] }); }
    else push(2, ["Duyệt theo cạnh", "Go edge by edge"], ["Mỗi cạnh tìm các đỉnh <b>nối với cả hai đầu</b>. Mỗi đỉnh như vậy là một bộ ba.", "Every edge looks for nodes <b>joined to both ends</b>. Each one makes a trio."], { lines: [1, 2, 3, 4] });
    const F = small ? { on: true, deg: true, T: bt || undefined, end: true } : {}; push(3, [`Kết quả: ${ans < 0 ? "−1" : ans}`, `Result: ${ans < 0 ? "−1" : ans}`], ans < 0 ? ["Đồ thị <b>không có bộ ba nào</b>.", "The graph has <b>no trio</b>."] : [`Bộ ba <b>${bt.join(", ")}</b> chỉ có <b>${ans} cạnh</b> ra ngoài.`, `The trio <b>${bt.join(", ")}</b> has just <b>${ans} ${ans === 1 ? "edge" : "edges"}</b> going outside.`], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cạnh so hai danh sách kề: tối đa <b>số cạnh × số đỉnh</b>, cỡ 32 triệu phép thử rất nhẹ.", "Each edge compares two neighbour lists: at most <b>edges × nodes</b>, about 32 million very light checks."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm tam giác? Đi theo <b>cạnh</b> rồi tìm hàng xóm chung. Đếm cạnh ra ngoài? <b>Cộng bậc rồi trừ phần bên trong</b>.", "Looking for triangles? Walk the <b>edges</b> and find common neighbours. Counting outside edges? <b>Add degrees, subtract the inside</b>."], F);
    return { answer: ans, steps, n, E, adj, small };
  },

  draw(st, g, { n, E, adj, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} đỉnh, ${E.length} cạnh`, `${n} nodes, ${E.length} edges`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const rx = side ? 190 : Math.min(110, W / 2 - 70), ry = 100, cy = 136, A = (v) => -Math.PI / 2 + ((v - 1) * 2 * Math.PI) / n + (n % 2 ? 0 : Math.PI / n), X = (v) => W / 2 + rx * Math.cos(A(v)), Y = (v) => cy + ry * Math.sin(A(v)), T = new Set(st.T || []); E.forEach(([a, b]) => { const i = T.has(a) + T.has(b), c = i === 2 ? (st.end ? "g2" : "g1") : i === 1 ? "g3" : "line"; g.line(`e${a}-${b}`, X(a), Y(a), X(b), Y(b), { c: st.T ? c : "g0", w: i === 2 ? 6 : i === 1 ? 3 : 2.5, dash: i === 1, dim: st.T && !i, layer: 0 }); });
    for (let v = 1; v <= n; v++) { const on = T.has(v), dx = Math.cos(A(v)), dy = Math.sin(A(v)); g.box("n" + v, X(v), Y(v), 34, 34, { t: String(v), size: 17, bold: true, c: on ? (st.end ? "g2" : "g1") : "soft", fill: on ? "tint" : "pane", on, r: 17, layer: 1 }); if (st.deg) g.text("d" + v, X(v) + (Math.abs(dx) < 0.3 ? 24 : Math.sign(dx) * 24), Y(v) + (Math.abs(dx) < 0.3 ? dy * 6 : dy * 8), [`bậc ${adj[v].size}`, `deg ${adj[v].size}`], { size: 14, a: dx < -0.3 ? "end" : "start", c: on ? "ink" : "soft", bold: on, layer: 2 }); }
    if (st.T) g.text("lg", W / 2, 272, ["nét đứt tím: cạnh ra ngoài", "dashed purple: edges going outside"], { size: 14 }); g.text("floor", 0, 284, "");
  },
};
