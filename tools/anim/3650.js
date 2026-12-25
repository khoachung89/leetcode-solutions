const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3650, Minimum Cost Path with Edge Reversals. Turning an arrow around at a node is just another arrow, back along it at twice the price. A shortest path never revisits a node, so the once-per-node limit takes care of itself and plain Dijkstra works. Viewers play, pause, step or scrub, switch language, change speed and try random networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[0, 1, 6], [2, 0, 1], [2, 1, 2], [1, 3, 3], [4, 3, 1], [2, 4, 9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 1, 3], [3, 1, 1], [2, 3, 4], [0, 2, 2]]] },
    ex1: { name: ["Đảo mọi mũi tên", "Reverse every arrow"], input: [5, [[1, 0, 1], [2, 1, 1], [3, 2, 1], [4, 3, 1]]] },
    ex2: { name: ["Không tới được", "Unreachable"], input: [3, [[0, 1, 1000]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), e = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n && b < a + 3; b++) if (r(0, 9) < 7) e.push(r(0, 1) ? [a, b, r(1, 9)] : [b, a, r(1, 9)]); if (!e.length) e.push([0, 1, 3]); return [n, e];
  },
  code: [
    ["với mỗi cạnh u → v giá w:", "for each arrow u → v with price w:"],
    ["    thêm u → v giá w,   và v → u giá 2w      (đi ngược)", "    add u → v at w,   and v → u at 2w      (reversed)"],
    ["giá[0] = 0,   đưa 0 vào heap", "dist[0] = 0,   push 0 into a heap"],
    ["khi heap còn đỉnh:   lấy u có giá nhỏ nhất", "while the heap has nodes:   pop the cheapest u"],
    ["    nếu u = n − 1:   return giá[u]", "    if u = n − 1:   return dist[u]"],
    ["    với mỗi u → v giá c:   giá[v] = min(giá[v],   giá[u] + c)", "    for each u → v at c:   dist[v] = min(dist[v],   dist[u] + c)"],
    ["return −1", "return −1"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = Array(n).fill(Infinity), dn = Array(n).fill(false), pe = Array(n).fill(null), ad = Array.from({ length: n }, () => []); E.forEach(([u, v, w], j) => { ad[u].push([v, w, j, 0]); ad[v].push([u, 2 * w, j, 1]); }); D[0] = 0; const T = [], sp = () => ({ d: D.map((x) => (x === Infinity ? null : x)), pe: pe.map((x) => x && [...x]), dn: [...dn] }); let answer = -1; const t0 = sp(); for (;;) { let u = -1; for (let i = 0; i < n; i++) if (!dn[i] && D[i] < Infinity && (u < 0 || D[i] < D[u])) u = i; if (u < 0) break; dn[u] = true; if (u === n - 1) { answer = D[u]; T.push({ u, goal: true, up: [], ...sp() }); break; } const up = []; ad[u].forEach(([v, c, j, rv]) => { if (D[u] + c < D[v]) { D[v] = D[u] + c; pe[v] = [u, j, rv]; up.push([v, D[v], rv]); } }); T.push({ u, up, ...sp() }); } const way = []; if (answer >= 0) for (let v = n - 1; pe[v]; v = pe[v][0]) way.unshift([v, ...pe[v]]); const wr = way.filter((q) => q[3]).length, pth = [0, ...way.map((q) => q[0])].join(" → ");
    push(0, ["Đi từ đỉnh 0 tới đỉnh cuối", "Go from node 0 to the last node"], ["Tại mỗi đỉnh, một lần, được <b>đảo ngược</b> một mũi tên đi vào rồi đi theo nó với <b>giá gấp đôi</b>.", "Once at each node, you may <b>reverse</b> an incoming arrow and take it at <b>double price</b>."], {});
    push(0, answer < 0 ? ["Ở đây không tới được", "Here the end is unreachable"] : [`Rẻ nhất: ${num(answer)}`, `Cheapest: ${numE(answer)}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`Đường <b>${pth}</b>, ${wr ? `đảo ${wr} mũi tên (nét đứt)` : "không cần đảo"}.`, `The path <b>${pth}</b>, ${wr ? `reversing ${wr} arrow${es(wr)} (dashed)` : "with no reversal"}.`], { way });
    push(1, ["Nhớ đã đảo ở những đỉnh nào?", "Remember where you reversed?"], ["Số tổ hợp <b>bùng nổ</b>: mỗi đỉnh dùng hoặc chưa dùng.", "The combinations <b>explode</b>: each node used or not."], {});
    push(1, ["Có khi nào phạm luật một lần?", "Could the once rule ever break?"], ["Đường rẻ nhất <b>không quay lại</b> đỉnh cũ vì giá luôn dương. Mỗi đỉnh chỉ rời đi một lần nên luật <b>tự đúng</b>.", "A cheapest path <b>never returns</b> to a node, as prices are positive. You leave each node once, so the rule <b>holds by itself</b>."], { way });
    push(2, ["Biến phép đảo thành mũi tên", "Turn reversals into arrows"], ["Mỗi mũi tên giá w có thêm chiều ngược giá <b>2w</b>. Còn lại là tìm đường rẻ nhất quen thuộc.", "Each arrow of price w also works backwards at <b>2w</b>. What remains is an ordinary cheapest path."], { ...t0, lines: [0, 1, 2] });
    T.slice(0, 12).forEach((t) => push(2, t.goal ? [`Tới đích với giá ${num(D[t.u])}`, `The goal, at price ${numE(D[t.u])}`] : [`Chốt đỉnh ${t.u}, giá ${num(D[t.u])}`, `Settle node ${t.u} at ${numE(D[t.u])}`], t.goal ? ["Đỉnh rẻ nhất đang chờ chính là đích, <b>dừng</b>.", "The cheapest waiting node is the goal, so <b>stop</b>."] : t.up.length ? [t.up.map(([v, d, rv]) => `Đỉnh ${v}: <b>${num(d)}</b>${rv ? " (đi ngược)" : ""}`).join(", ") + ".", t.up.map(([v, d, rv]) => `Node ${v}: <b>${numE(d)}</b>${rv ? " (reversed)" : ""}`).join(", ") + "."] : ["Không làm đỉnh nào rẻ hơn.", "It makes no node cheaper."], { ...t, up: t.up.map((q) => q[0]), lines: t.goal ? [3, 4] : [3, 5] }));
    if (answer < 0) push(2, ["Hết đỉnh để đi", "Nothing left to visit"], ["Đích chưa bao giờ được chạm tới.", "The goal was never reached."], { ...T.at(-1), u: null, up: [], lines: [6] });
    end(answer < 0 ? ["Không tới được: <b>−1</b>.", "Unreachable: <b>−1</b>."] : [`Giá nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest price: <b>${numE(answer)}</b>.`], ["Số mũi tên chỉ gấp đôi: <b>O((n + m) log n)</b>.", "The arrows only double: <b>O((n + m) log n)</b>."], ["Luật lạ trên đồ thị? Thử biến nó thành <b>mũi tên có giá</b>.", "A strange rule on a graph? Try to turn it into <b>a priced arrow</b>."], { way, ...(({ d, pe, dn }) => ({ d, pe, dn }))(T.at(-1)), lines: [answer < 0 ? 6 : 4] });
    return { answer, steps, n, E };
  },

  draw(st, g, { n, E, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const P = [0, 0, [[0, .5], [1, .5]], [[0, .5], [.5, 0], [1, .8]], [[0, .5], [.5, 0], [.5, 1], [1, .5]], [[0, .2], [.5, 0], [.12, 1], [.95, .28], [.8, 1]], [[0, .5], [.32, 0], [.3, 1], [.72, 0], [.7, 1], [1, .5]]][n];
    const kind = {}; if (st.pe && !st.way) st.pe.forEach((q, v) => { if (q) kind[q[1]] = [q[2], st.up && st.up.includes(v) ? "g1!" : "g2"]; }); if (st.way) st.way.forEach((q) => { kind[q[2]] = [q[3], "g2!"]; });
    const E2 = E.map(([u, v, w], j) => (kind[j] && kind[j][0] ? [v, u, 2 * w] : [u, v, w])); y = 10;
    const G = graph("g", P, E2, (i) => (i === st.u ? "g0!" : st.way ? (i === 0 || st.way.some((q) => q[0] === i) ? "g2!" : "") : st.up && st.up.includes(i) ? "g1!" : st.dn && st.dn[i] ? "g2" : ""), (j) => (kind[j] ? kind[j][1] + (kind[j][0] ? "~" : "") : ""), { arrow: true, h: 190, w: Math.min(W - 40, 400) });
    if (Object.values(kind).some((q) => q[0])) note("nn", ["nét đứt: đi ngược mũi tên, giá gấp đôi", "dashed: against the arrow, double price"], { size: 13 }); else y += 4;
    if (st.d) { note("dn", ["giá rẻ nhất tới mỗi đỉnh", "cheapest price to each node"], { size: 13 }); cells("d", st.d.map((v) => (v == null ? "?" : v)), (v, i) => (i === st.u ? "g0!" : st.up && st.up.includes(i) ? "g1!" : st.dn[i] ? "g2" : ""), { h: 34, max: 52, size: 16 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`giá ${answer}`, `price ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
