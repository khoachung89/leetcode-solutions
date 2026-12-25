const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3613, Minimize Maximum Component Cost. Raise a weight limit W and keep every edge up to it. The answer is the W at which only k pieces remain, which is Kruskal's algorithm stopped early. Viewers play, pause, step or scrub, switch language, change speed and try random networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[0, 1, 4], [0, 2, 5], [1, 2, 3], [1, 3, 9], [2, 4, 6], [3, 4, 2], [3, 5, 7], [4, 5, 8]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[0, 1, 4], [1, 2, 3], [1, 3, 2], [3, 4, 6]], 2] },
    ex1: { name: ["Không cần cạnh nào", "No edge needed"], input: [3, [[0, 1, 9], [1, 2, 1]], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), e = []; for (let a = 1; a < n; a++) e.push([r(Math.max(0, a - 2), a - 1), a, r(1, 9)]); for (let a = 0; a + 1 < n; a++) for (let b = a + 1; b < n && b < a + 3; b++) if (r(0, 9) < 4 && !e.some((q) => q[0] === a && q[1] === b)) e.push([a, b, r(1, 9)]); return [n, e, r(1, 3)];
  },
  code: [
    ["số mảnh = n;   nếu số mảnh ≤ k:   return 0", "pieces = n;   if pieces ≤ k:   return 0"],
    ["với mỗi cạnh (u, v, w) theo trọng số tăng dần:", "for each edge (u, v, w) by increasing weight:"],
    ["    nếu u và v đã cùng mảnh:   bỏ qua", "    if u and v are already in one piece:   skip"],
    ["    nối hai mảnh,   số mảnh −= 1", "    join the two pieces,   pieces −= 1"],
    ["    nếu số mảnh ≤ k:   return w", "    if pieces ≤ k:   return w"],
  ],

  record([n, E, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pa = Array.from({ length: n }, (_, i) => i), fd = (x) => { while (pa[x] !== x) { pa[x] = pa[pa[x]]; x = pa[x]; } return x; }, od = E.map((_, j) => j).sort((a, b) => E[a][2] - E[b][2]), T = [], es2 = E.map(() => 0); let c = n, answer = 0, dn = c <= k; const cp = () => (n <= 12 ? pa.map((_, i) => fd(i)) : []); for (const j of od) { if (dn) break; const [u, v, w] = E[j], a = fd(u), b = fd(v); if (a === b) { es2[j] = 2; T.push({ j, sk: true, c, w, es: [...es2], cp: cp() }); continue; } pa[Math.max(a, b)] = Math.min(a, b); c--; es2[j] = 1; if (c <= k) { dn = true; answer = w; } T.push({ j, c, w, es: [...es2], cp: cp(), dn }); } const e0 = E.map(() => 0), i0 = Array.from({ length: n }, (_, i) => i), fe = E.map((e, j) => (es2[j] === 1 || (c > 0 && e[2] <= answer) ? 1 : 3)), mxw = E.length ? Math.max(...E.map((e) => e[2])) : 0, fin = { es: fe, cp: cp(), c };
    push(0, [`Xóa cạnh, còn nhiều nhất ${num(k)} mảnh`, `Delete edges, leaving at most ${numE(k)} piece${es(k)}`], ["Giá của một mảnh là <b>cạnh nặng nhất</b> trong mảnh. Muốn giá lớn nhất <b>càng nhỏ càng tốt</b>.", "A piece costs its <b>heaviest edge</b>. Make the largest cost <b>as small as possible</b>."], { es: e0, cp: i0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer ? [`Bỏ mọi cạnh nặng hơn ${num(answer)}, còn <b>${c}</b> mảnh.`, `Drop every edge heavier than ${numE(answer)}, leaving <b>${c}</b> piece${es(c)}.`] : ["Số đỉnh đã không quá k, <b>xóa hết cạnh</b> cũng được.", "There are at most k nodes already, so <b>all edges can go</b>."], fin);
    push(1, ["Xóa k − 1 cạnh nặng nhất?", "Delete the k − 1 heaviest edges?"], ["Cạnh nằm trong vòng thì xóa đi <b>không tách thêm mảnh</b>. Có thể còn xóa được nhiều hơn.", "Removing an edge on a cycle <b>splits nothing</b>, so more can often go."], { es: e0, cp: i0 });
    push(1, ["Thử mọi cách xóa?", "Try every deletion?"], ["Có <b>2 mũ số cạnh</b> cách. Quá nhiều.", "There are <b>2 to the number of edges</b> ways. Far too many."], { es: e0, cp: i0 });
    push(2, ["Đặt một ngưỡng W", "Set a limit W"], ["Cạnh nào không quá W thì <b>giữ hết</b>: giữ thêm chỉ làm bớt mảnh. Tăng W dần tới khi còn k mảnh.", "Keep <b>every edge</b> up to W: extra edges only reduce the pieces. Raise W until k pieces remain."], { es: e0, cp: i0, c: n, lines: [0, 1] });
    T.slice(0, 14).forEach((t) => { const [u, v] = E[t.j]; push(2, [`Cạnh ${u} – ${v}, nặng ${num(t.w)}`, `Edge ${u} – ${v}, weight ${numE(t.w)}`], t.sk ? ["Hai đầu đã cùng mảnh, số mảnh <b>không đổi</b>.", "Both ends are already together; the count <b>does not change</b>."] : t.dn ? [`Còn <b>${t.c}</b> mảnh, đủ rồi. Dừng ở <b>${num(t.w)}</b>.`, `<b>${t.c}</b> piece${es(t.c)} left, enough. Stop at <b>${numE(t.w)}</b>.`] : [`Nối hai mảnh, còn <b>${t.c}</b>.`, `Joins two pieces, <b>${t.c}</b> left.`], { es: t.es, cp: t.cp, c: t.c, j: t.j, lines: t.sk ? [1, 2] : t.dn ? [1, 3, 4] : [1, 3] }); });
    end([`Chi phí lớn nhất: <b>${num(answer)}</b>.`, `The largest cost: <b>${numE(answer)}</b>.`], ["Chủ yếu là sắp xếp các cạnh: <b>O(E log E)</b>.", "Mostly sorting the edges: <b>O(E log E)</b>."], ["Làm nhỏ nhất <b>giá trị lớn nhất</b>? Tăng dần ngưỡng, dừng khi vừa đủ.", "Minimize a <b>maximum</b>? Raise a limit and stop as soon as it suffices."], { ...fin, lines: [answer ? 4 : 0] });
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
    else { const sz = st.cp.map((c) => st.cp.filter((x) => x === c).length), co = ["g0", "g1", "g3", "g4", "g2", "g0"]; y = 12; graph("g", P, E, (i) => (sz[i] > 1 ? co[st.cp[i]] : ""), (j) => (j === st.j ? (st.es[j] === 2 ? "red!" : "g2!") : st.es[j] === 1 ? co[st.cp[E[j][0]]] + "!" : st.es[j] === 2 ? "red~" : st.es[j] === 3 ? "-~" : ""), { h: 200, w: Math.min(W - 40, 400) }); y += 4; }
    note("n", st.es.includes(3) ? ["mỗi màu là một mảnh; nét đứt mờ: đã xóa", "one color per piece; faint dashes: deleted"] : ["mỗi màu là một mảnh, đỉnh trắng đứng riêng", "one color per piece, plain nodes stand alone"], { size: 13 });
    if (st.c != null) chips("z", [[`số mảnh: ${st.c}`, `pieces: ${st.c}`], [`cần ≤ ${k}`, `need ≤ ${k}`]], (_, i) => (i ? "" : st.c <= k ? "g2" : "g1")); if (st.done) ans([`chi phí ${answer}`, `cost ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
