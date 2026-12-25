const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3112, Minimum Time to Visit Disappearing Nodes. Arriving earlier is never worse, so the earliest time is an ordinary shortest path with one extra filter. Dijkstra simply ignores an arrival at a node that has already vanished. Viewers play, pause, step or scrub, switch language, change speed and try random small networks with deadlines.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[0, 1, 2], [0, 2, 6], [1, 2, 1], [1, 3, 5], [2, 4, 3], [3, 4, 2]], [9, 5, 4, 6, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[0, 1, 2], [1, 2, 1], [0, 2, 4]], [1, 1, 5]] },
    ex1: { name: ["Kịp cả ba đỉnh", "All three in time"], input: [3, [[0, 1, 2], [1, 2, 1], [0, 2, 4]], [1, 3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), e = []; for (let a = 0; a + 1 < n; a++) for (let b = a + 1; b < n && b < a + 3; b++) if (r(0, 9) < 8) e.push([a, b, r(1, 6)]); return [n, e, arr(n, () => r(1, 14))];
  },
  code: [
    ["đưa (thời điểm 0, đỉnh 0) vào heap", "push (time 0, node 0) into a heap"],
    ["khi heap còn:   lấy (d, u) sớm nhất", "while the heap has items:   pop the earliest (d, u)"],
    ["    u đã xong:   bỏ qua,          nếu chưa:   kết quả[u] = d", "    u is finished:   skip,          otherwise:   result[u] = d"],
    ["    với mỗi cạnh u – v dài w:", "    for each edge u – v of length w:"],
    ["        d + w ≥ lúc v biến mất:   không tới kịp", "        d + w ≥ time v vanishes:   too late"],
    ["        nếu không:   đưa (d + w, v) vào heap", "        otherwise:   push (d + w, v)"],
    ["đỉnh chưa bao giờ được lấy ra:   −1", "nodes never popped:   −1"],
  ],

  record([n, E, X]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 6 && E.length <= 12 && X.every((v) => v < 1000), ad = Array.from({ length: n }, () => []); E.forEach(([u, v, w], j) => { ad[u].push([v, w, j]); ad[v].push([u, w, j]); }); const D = Array(n).fill(Infinity), dn = Array(n).fill(false), pe = Array(n).fill(null), T = [], sp = () => ({ d: D.map((x) => (x === Infinity ? null : x)), pe: pe.map((x) => x && [...x]), dn: [...dn] }), t0 = (D[0] = 0, sm ? sp() : {}); for (;;) { let u = -1; for (let i = 0; i < n; i++) if (!dn[i] && D[i] < Infinity && (u < 0 || D[i] < D[u])) u = i; if (u < 0) break; dn[u] = true; const up = [], cl = []; for (const [v, w, j] of ad[u]) { if (dn[v]) continue; const a = D[u] + w; if (a >= X[v]) { cl.push([v, a, j]); continue; } if (a < D[v]) { D[v] = a; pe[v] = [u, j]; up.push([v, a]); } } if (sm) T.push({ u, up, cl, ...sp() }); } const answer = D.map((x) => (x === Infinity ? -1 : x)), lt = T[T.length - 1], ok = answer.filter((x) => x >= 0).length;
    push(0, ["Đỉnh nào cũng có lúc biến mất", "Every node vanishes at some time"], ["Bắt đầu ở đỉnh 0 lúc 0. Phải tới một đỉnh <b>trước khi nó biến mất</b>. Tìm lúc tới sớm nhất của mọi đỉnh.", "Start at node 0 at time 0. You must reach a node <b>before it vanishes</b>. Find each earliest arrival."], { X });
    push(0, [`Tới được ${num(ok)} trên ${num(n)} đỉnh`, `${numE(ok)} of ${numE(n)} nodes are reached`], ["Đỉnh không tới kịp có đáp án <b>−1</b>.", "A node missed gets <b>−1</b>."], sm ? { X, d: lt.d, pe: lt.pe, dn: lt.dn } : { X });
    push(1, ["Liệt kê mọi đường đi?", "List every path?"], ["Số đường <b>bùng nổ</b>, mỗi đường lại phải xét hạn của từng đỉnh.", "Paths <b>explode</b> in number, each with deadlines to check."], { X });
    push(2, ["Tới sớm không bao giờ thiệt", "Arriving early never hurts"], ["Vậy chỉ cần đường ngắn nhất, thêm <b>một luật lọc</b>: đỉnh đã biến mất thì không bước vào.", "So this is a shortest path plus <b>one filter</b>: never step onto a vanished node."], { X, ...t0, lines: [0] });
    T.forEach((t) => { const V = [], N = []; if (t.up.length) { V.push(t.up.map(([v, a]) => `tới ${v} lúc <b>${a}</b>`).join(", ")); N.push(t.up.map(([v, a]) => `reach ${v} at <b>${a}</b>`).join(", ")); } if (t.cl.length) { V.push(t.cl.map(([v, a]) => `đỉnh ${v} lúc ${a} thì <b>đã mất</b>`).join(", ")); N.push(t.cl.map(([v, a]) => `node ${v} at ${a} is <b>already gone</b>`).join(", ")); } const up1 = (w) => w[0].toUpperCase() + w.slice(1); push(2, [`Lấy đỉnh ${t.u}, tới lúc ${num(D[t.u])}`, `Take node ${t.u}, reached at ${numE(D[t.u])}`], V.length ? [V.map(up1).join(". ") + ".", N.map(up1).join(". ") + "."] : ["Không có đỉnh nào được sớm hơn.", "No node gets an earlier time."], { X, ...t, up: t.up.map((q) => q[0]), cl: t.cl.map((q) => q[2]), cv: t.cl.map((q) => q[0]), lines: t.cl.length ? (t.up.length ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]) : [1, 2, 3, 5] }); }); if (!sm) push(2, ["Dijkstra với một luật lọc", "Dijkstra with one filter"], ["Luôn xử lý đỉnh tới sớm nhất trước.", "Always process the earliest node first."], { lines: [1, 2, 3, 4, 5] });
    end([`Tới được <b>${num(ok)}</b> đỉnh, còn lại là −1.`, `<b>${numE(ok)}</b> node${es(ok)} reached, the rest get −1.`], ["Như Dijkstra thường: <b>O((n + m) log m)</b>.", "Same as plain Dijkstra: <b>O((n + m) log m)</b>."], ["Có thêm hạn chót? Dijkstra vẫn đúng vì <b>tới sớm luôn tốt hơn</b>.", "Deadlines added? Dijkstra still works because <b>earlier is always better</b>."], sm ? { X, d: lt.d, pe: lt.pe, dn: lt.dn, lines: [6] } : { lines: [6] });
    return { answer, steps, n, E, sm, ok, sh: sm ? answer.map((v) => (v < 0 ? "−1" : v)).join(", ") : "" };
  },

  draw(st, g, { n, E, sm, ok, sh }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const P = [0, [[.5, .5]], [[0, .5], [1, .5]], [[0, .5], [.5, 0], [1, .8]], [[0, .5], [.5, 0], [.5, 1], [1, .5]], [[0, .4], [.5, 0], [.3, 1], [1, .1], [.88, 1]], [[0, .4], [.36, 0], [.22, 1], [.78, 0], [.64, 1], [1, .6]]][n], kd = {}; if (!sm || !P) note("b", ["(quá nhiều đỉnh để vẽ)", "(too many nodes to draw)"]); else { if (st.pe) st.pe.forEach((q, v) => { if (q) kd[q[1]] = st.up && st.up.includes(v) ? "g1!" : "g2"; }); (st.cl || []).forEach((j) => { kd[j] = "red!~"; }); y = 12; const G = graph("g", P, E.map(([u, v]) => [u, v]), (i) => (i === st.u ? "g0!" : st.up && st.up.includes(i) ? "g1!" : st.cv && st.cv.includes(i) ? "red!" : st.dn && st.dn[i] ? "g2" : ""), (j) => kd[j] || "", { h: 180, w: Math.min(W - 40, 400) }); E.forEach(([u, v, w], j) => { const c = look(kd[j] || "").c; g.box("w" + j, (G.X(u) + G.X(v)) / 2, (G.Y(u) + G.Y(v)) / 2, 22, 18, { t: w, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: c === "line" ? "soft" : c }); }); y += 2; const c0 = Math.min(44, (W - 80) / n), X = (i) => W / 2 + 34 + (i - (n - 1) / 2) * c0, rw = (key, lb, L, lk, h) => { g.text(key + "l", X(0) - c0 / 2 - 34, y + h / 2, lb, { size: 12.5, c: "soft" }); L.forEach((v, i) => g.box(key + i, X(i), y + h / 2, c0 - 4, h, { t: v, size: 15, bold: true, r: 5, ...look(lk(i)) })); y += h + 5; }; rw("h", ["đỉnh", "node"], Array.from({ length: n }, (_, i) => i), () => "-", 20); rw("x", ["biến mất", "vanishes"], st.X, (i) => (st.cv && st.cv.includes(i) ? "red!" : "red"), 27); if (st.d) rw("d", ["tới lúc", "arrival"], st.d.map((v) => (v == null ? (st.done ? "−1" : "?") : v)), (i) => (i === st.u ? "g0!" : st.up && st.up.includes(i) ? "g1!" : st.dn[i] ? "g2" : ""), 30); }
    if (st.done) ans(sm ? [`[${sh}]`, `[${sh}]`] : [`${ok} đỉnh`, `${ok} nodes`]);
    g.text("floor", 0, y, "");
  },
};
