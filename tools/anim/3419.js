const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3419, Minimize the Maximum Edge Weight of Graph. The limit on outgoing edges is a decoy, since a tree into node 0 needs just one per node. What remains is the smallest weight limit that still lets everyone reach node 0, found by binary search. Viewers play, pause, step or scrub, switch language, change speed and try random networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[1, 0, 4], [2, 0, 6], [2, 1, 2], [3, 1, 3], [4, 2, 1], [4, 3, 5], [3, 2, 7]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[1, 0, 1], [2, 0, 2], [3, 0, 1], [4, 3, 1], [2, 1, 1]], 2] },
    ex1: { name: ["Có đỉnh kẹt lại", "Someone is stranded"], input: [4, [[1, 0, 3], [2, 1, 5], [2, 3, 1]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), e = []; for (let a = 1; a < n; a++) for (let b = Math.max(0, a - 2); b < a; b++) if (b === a - 1 || r(0, 1)) e.push(r(0, 5) ? [a, b, r(1, 9)] : [b, a, r(1, 9)]); return [n, e, r(1, 2)];
  },
  code: [
    ["bỏ qua threshold     (cây hướng về 0 chỉ cần mỗi đỉnh một cạnh đi ra)", "ignore threshold     (a tree into 0 needs one outgoing edge per node)"],
    ["đảo chiều mọi cạnh,   trọng số = các giá trị khác nhau, đã sắp xếp", "reverse every edge,   weights = the distinct values, sorted"],
    ["tìm kiếm nhị phân W trong trọng số:", "binary search W in weights:"],
    ["    BFS từ 0,   chỉ đi cạnh đảo có trọng số ≤ W", "    BFS from 0,   using reversed edges of weight ≤ W only"],
    ["    thăm đủ n đỉnh:   ghi nhận W,   thử nhỏ hơn", "    all n nodes visited:   record W,   try smaller"],
    ["    chưa đủ:   thử lớn hơn", "    not all:   try larger"],
    ["trả về W đã ghi,   hoặc −1", "return the recorded W,   or −1"],
  ],

  record([n, E, th]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const rv = Array.from({ length: n }, () => []); E.forEach(([a, b, w], j) => rv[b].push([a, w, j])); const ws = [...new Set(E.map((e) => e[2]))].sort((a, b) => a - b), T = [], sm = n <= 6 && E.length <= 11, bfs = (W) => { const s = Array(n).fill(false), Q = [0], tr = []; s[0] = true; for (let h = 0; h < Q.length; h++) for (const [v, w, j] of rv[Q[h]]) if (w <= W && !s[v]) { s[v] = true; Q.push(v); tr.push(j); } return { s, Q, tr }; }; let lo = 0, hi = ws.length - 1, answer = -1, B = null; while (lo <= hi) { const m = (lo + hi) >> 1, q = bfs(ws[m]), ok = q.Q.length === n; T.push({ W: ws[m], ok, lo, hi, m, Q: q.Q.slice(0, 8), tr: sm ? q.tr : [], c: q.Q.length, s: sm ? q.s : null }); if (ok) { answer = ws[m]; B = T.at(-1); hi = m - 1; } else lo = m + 1; T.at(-1).best = answer; } const mx = ws.at(-1), al = sm ? bfs(mx) : null;
    push(0, ["Mọi đỉnh phải đi được tới đỉnh 0", "Every node must be able to reach node 0"], [`Được xóa cạnh. Mỗi đỉnh giữ tối đa ${num(th)} cạnh đi ra. Muốn cạnh nặng nhất còn lại <b>nhẹ nhất có thể</b>.`, `You may delete edges. Each node keeps at most ${numE(th)} outgoing edge${es(th)}. Make the heaviest one left <b>as light as possible</b>.`], {});
    push(0, answer < 0 ? ["Không làm được: −1", "Impossible: −1"] : [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer < 0 ? ["Dù giữ hết mọi cạnh, vẫn có đỉnh <b>không tới được 0</b>.", "Even with every edge kept, some node <b>cannot reach 0</b>."] : ["Các cạnh xanh lá đủ để ai cũng tới được 0.", "The green edges are enough for everyone to reach 0."], B ? { W: answer, tr: B.tr, s: B.s } : { s: al && al.s, W: mx, tr: al && al.tr });
    push(1, ["Giới hạn cạnh đi ra có khó không?", "Is the outgoing limit a problem?"], ["Không. Mỗi đỉnh chỉ cần <b>một cạnh</b> để đi về phía 0, mà giới hạn luôn ít nhất là 1.", "No. Each node needs just <b>one edge</b> toward 0, and the limit is at least 1."], {});
    push(1, ["Lấy cạnh nhẹ nhất của mỗi đỉnh?", "Take each node's lightest edge?"], ["Chưa chắc: các cạnh đó có thể <b>đi vòng tròn</b>, không về tới 0.", "Not safe: those edges may <b>go in circles</b> and never reach 0."], {});
    push(2, ["Đi ngược từ đỉnh 0", "Walk backward from node 0"], ["Thay vì hỏi từng đỉnh có tới 0 không, <b>đảo mọi cạnh</b> rồi xem 0 tới được những ai.", "Rather than asking each node, <b>reverse every edge</b> and see whom 0 can reach."], { lines: [0, 1] });
    T.slice(0, 8).forEach((t) => push(2, t.ok ? [`Giới hạn ${num(t.W)}: đủ`, `Limit ${numE(t.W)}: enough`] : [`Giới hạn ${num(t.W)}: chưa đủ`, `Limit ${numE(t.W)}: not enough`], t.ok ? [`Đi ngược từ 0 gặp ${t.Q.join(", ")}: đủ cả ${num(n)} đỉnh. <b>Thử nhỏ hơn</b>.`, `Backward from 0 we meet ${t.Q.join(", ")}: all ${numE(n)}. <b>Try smaller</b>.`] : [`Chỉ gặp ${t.Q.join(", ")}, tức ${num(t.c)} trên ${num(n)} đỉnh. <b>Phải lớn hơn</b>.`, `We only meet ${t.Q.join(", ")}, ${numE(t.c)} of ${numE(n)}. <b>It must be larger</b>.`], { W: t.W, tr: t.tr, s: t.s, bs: [t.lo, t.hi, t.m], best: t.best, lines: [2, 3, t.ok ? 4 : 5] }));
    end(answer < 0 ? ["Không có giới hạn nào đủ: <b>−1</b>.", "No limit is enough: <b>−1</b>."] : [`Giới hạn nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest limit is <b>${numE(answer)}</b>.`], ["Mỗi lần thử một BFS, thử log E lần: <b>O((n + E) · log E)</b>.", "One BFS per try, log E tries: <b>O((n + E) · log E)</b>."], ["Thấy một ràng buộc lạ? Kiểm tra xem nó có <b>thật sự ràng buộc</b> không.", "An odd constraint? Check whether it <b>really constrains</b> anything."], B ? { W: answer, tr: B.tr, s: B.s, lines: [6] } : { s: al && al.s, W: mx, tr: al && al.tr, lines: [6] });
    return { answer, steps, n, E, ws, sm };
  },

  draw(st, g, { n, E, ws, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đồ thị quá lớn để vẽ)", "(graph too large to draw)"]); else { const P = [0, 0, [[0, .5], [1, .5]], [[0, .5], [.6, 0], [1, .8]], [[0, .4], [.45, 0], [.4, 1], [1, .5]], [[0, .4], [.45, 0], [.3, 1], [1, .1], [.88, 1]], [[0, .4], [.36, 0], [.22, 1], [.78, 0], [.64, 1], [1, .6]]][n], tr = new Set(st.tr || []); y = 8; const k = new Map(), G = graph("g", P, E.map(([a, b]) => [a, b]), (i) => (i === 0 ? "g3!" : st.s ? (st.s[i] ? "g2" : "red!") : ""), (j) => (st.W == null ? "" : tr.has(j) ? "g2!" : E[j][2] <= st.W ? "g0" : "-~"), { arrow: true, h: 190, w: Math.min(W - 40, 380) }); E.forEach(([a, b, w], j) => { const c = st.W == null ? "ink" : tr.has(j) ? "g2" : w <= st.W ? "g0" : "soft"; g.box("w" + j, (G.X(a) + G.X(b)) / 2, (G.Y(a) + G.Y(b)) / 2, String(w).length * 8 + 8, 18, { t: w, size: 14, bold: true, r: 5, layer: 2, edge: 0, ink: c }); }); y += 4;
    note("n", st.s ? ["xanh lá: tới được 0; đỏ: không tới được", "green: can reach 0; red: cannot"] : ["số trên cạnh: trọng số", "on each edge: its weight"], { size: 13 }); if (st.bs) { note("wn", ["các giới hạn để thử:", "the limits to try:"], { size: 13 }); chips("z", ws, (_, i) => (i === st.bs[2] ? "g1!" : i < st.bs[0] || i > st.bs[1] ? "-" : ""), { size: 15, min: 32 }); } }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
