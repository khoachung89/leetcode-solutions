const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3608, Minimum Time for K Connected Components. Union-find is good at adding edges and bad at removing them, so run time backwards: edges come back from the latest to the earliest. The first one that would leave fewer than k pieces must be gone. Viewers play, pause, step or scrub, switch language, change speed and try random networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[0, 1, 1], [0, 2, 3], [1, 2, 2], [1, 3, 9], [2, 4, 5], [3, 4, 7], [3, 5, 6], [4, 5, 8]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[0, 1, 2], [1, 2, 4]], 3] },
    ex1: { name: ["Đủ mảnh từ đầu", "Enough from the start"], input: [3, [[0, 2, 5]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), e = []; for (let a = 0; a + 1 < n; a++) for (let b = a + 1; b < n && b < a + 3; b++) if (r(0, 9) < 7) e.push([a, b, r(1, 12)]); return [n, e, r(2, 4)];
  },
  code: [
    ["số mảnh = n      (mọi cạnh đã mất)", "pieces = n      (every edge is gone)"],
    ["với mỗi cạnh (u, v, t) theo thời điểm giảm dần:", "for each edge (u, v, t) from the latest time down:"],
    ["    nếu u và v đã cùng mảnh:   bỏ qua", "    if u and v are already in one piece:   skip"],
    ["    nếu số mảnh − 1 < k:   return t      (cạnh này buộc phải mất)", "    if pieces − 1 < k:   return t      (this edge has to be gone)"],
    ["    nối hai mảnh,   số mảnh −= 1", "    join the two pieces,   pieces −= 1"],
    ["return 0", "return 0"],
  ],

  record([n, E, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pa = Array.from({ length: n }, (_, i) => i), fd = (x) => { while (pa[x] !== x) { pa[x] = pa[pa[x]]; x = pa[x]; } return x; }, od = E.map((_, j) => j).sort((a, b) => E[b][2] - E[a][2]), T = [], e2 = E.map(() => 0), sm = n <= 12; let c = n, answer = 0; const cp = () => (sm ? pa.map((_, i) => fd(i)) : []); for (const j of od) { const [u, v, w] = E[j], a = fd(u), b = fd(v); if (a === b) { e2[j] = 2; if (T.length < 20) T.push({ j, sk: true, c, w, es: [...e2], cp: cp() }); continue; } if (c - 1 < k) { answer = w; T.push({ j, st: true, c, w, es: [...e2], cp: cp() }); break; } pa[Math.max(a, b)] = Math.min(a, b); c--; e2[j] = 1; if (T.length < 20) T.push({ j, c, w, es: [...e2], cp: cp() }); } const e0 = E.map(() => 0), i0 = Array.from({ length: n }, (_, i) => i), all = (() => { const q = [...i0], f = (x) => (q[x] === x ? x : (q[x] = f(q[x]))); if (n > 12) return i0; E.forEach(([u, v]) => { const a = f(u), b = f(v); if (a !== b) q[Math.max(a, b)] = Math.min(a, b); }); return q.map((_, i) => f(i)); })(), a1 = { es: E.map(() => 1), cp: all }, nc = new Set(all).size, fin = { es: E.map((e, j) => (e[2] > answer ? 1 : 0)), cp: cp(), c };
    push(0, ["Các cạnh biến mất dần", "Edges disappear over time"], ["Tới thời điểm t, mọi cạnh ghi số <b>≤ t</b> đều mất. Đồ thị vỡ dần thành nhiều mảnh.", "At time t every edge labelled <b>≤ t</b> is gone. The graph breaks into more pieces."], a1);
    push(0, [`Khi nào có ít nhất ${num(k)} mảnh?`, `When are there at least ${numE(k)} piece${es(k)}?`], answer ? [`Sớm nhất tại t = <b>${num(answer)}</b>.`, `The earliest is t = <b>${numE(answer)}</b>.`] : ["Ngay từ đầu đã đủ: <b>t = 0</b>.", "There are enough from the start: <b>t = 0</b>."], fin);
    push(1, ["Xóa từng cạnh rồi đếm mảnh?", "Delete edges and recount?"], ["Mỗi lần xóa lại phải duyệt cả đồ thị. Cấu trúc hợp nhất chỉ giỏi <b>thêm</b> cạnh, không giỏi xóa.", "Each deletion needs a full walk. Union-find is good at <b>adding</b> edges, not deleting."], a1);
    push(1, ["Dừng khi xóa k − 1 cạnh?", "Stop after k − 1 deletions?"], ["Xóa cạnh nằm trong vòng thì <b>không vỡ thêm mảnh</b>.", "Deleting an edge on a cycle <b>creates no new piece</b>."], a1);
    push(2, ["Cho thời gian chạy ngược", "Run time backwards"], [`Ở cuối mọi cạnh đã mất, có <b>${num(n)}</b> mảnh. Lùi lại, cạnh mất muộn nhất <b>quay về trước</b>.`, `At the end all edges are gone: <b>${numE(n)}</b> piece${es(n)}. Going back, the latest edge <b>returns first</b>.`], { es: e0, cp: i0, c: n, lines: [0, 1] });
    T.slice(0, 14).forEach((t) => { const [u, v] = E[t.j]; push(2, [`Cạnh ${u} – ${v}, thời điểm ${num(t.w)}`, `Edge ${u} – ${v}, time ${numE(t.w)}`], t.sk ? ["Hai đầu đã cùng mảnh, số mảnh <b>không đổi</b>.", "Both ends are already together; the count <b>does not change</b>."] : t.st ? [`Nối vào thì chỉ còn ${t.c - 1} mảnh, ít hơn ${k}. Cạnh này <b>buộc phải mất</b>.`, `Joining would leave ${t.c - 1}, fewer than ${k}. This edge <b>has to be gone</b>.`] : [`Quay về, còn <b>${t.c}</b> mảnh.`, `It returns, leaving <b>${t.c}</b> pieces.`.replace("1</b> pieces", "1</b> piece")], { es: t.es, cp: t.cp, c: t.c, j: t.j, sp: t.st, lines: t.sk ? [1, 2] : t.st ? [1, 3] : [1, 3, 4] }); });
    if (!answer) push(2, ["Mọi cạnh đã quay về", "Every edge is back"], [`Vẫn còn ${num(c)} mảnh, không cần mất cạnh nào.`, `Still ${numE(c)} piece${es(c)}; no edge has to go.`], { ...fin, lines: [5] });
    end([`t = <b>${num(answer)}</b>.`, `t = <b>${numE(answer)}</b>.`], ["Chủ yếu là sắp xếp các cạnh: <b>O(E log E)</b>.", "Mostly sorting the edges: <b>O(E log E)</b>."], ["Phải <b>xóa dần</b>? Đảo thời gian để thành <b>thêm dần</b>.", "Deleting over time? <b>Reverse time</b> and it becomes adding."], { ...fin, lines: [answer ? 3 : 5] });
    return { answer, steps, n, E, k };
  },

  draw(st, g, { n, E, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const P = [0, [[.5, .5]], [[0, .5], [1, .5]], [[0, .5], [.5, 0], [1, .8]], [[0, .5], [.5, 0], [.5, 1], [1, .5]], [[0, .2], [.5, 0], [.12, 1], [.95, .28], [.8, 1]], [[0, .3], [.4, 0], [.22, 1], [.8, .1], [.65, 1], [1, .75]]][n]; if (!P) note("b", ["(quá nhiều đỉnh để vẽ)", "(too many nodes to draw)"]);
    else { const sz = st.cp.map((c) => st.cp.filter((x) => x === c).length), co = ["g0", "g1", "g3", "g4", "g2", "g0"]; y = 12; graph("g", P, E, (i) => (sz[i] > 1 ? co[st.cp[i]] : ""), (j) => (j === st.j ? (st.sp ? "red!" : st.es[j] === 2 ? "g1!" : "g2!") : st.es[j] ? co[st.cp[E[j][0]]] + (st.es[j] === 1 ? "!" : "") : "-~"), { h: 200, w: Math.min(W - 40, 400) }); y += 4; }
    note("n", ["nét đứt mờ: cạnh đã mất; mỗi màu là một mảnh", "faint dashes: gone; one color per piece"], { size: 13 });
    if (st.c != null) chips("z", [[`số mảnh: ${st.c}`, `pieces: ${st.c}`], [`cần ≥ ${k}`, `need ≥ ${k}`]], (_, i) => (i ? "" : st.c >= k ? "g2" : "red")); if (st.done) ans(`t = ${answer}`);
    g.text("floor", 0, y, "");
  },
};
