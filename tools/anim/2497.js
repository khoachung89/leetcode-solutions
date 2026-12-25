const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2497, Maximum Star Sum of a Graph. Fix the centre first. Then each neighbour is its own choice: only positive values help, and of those take the k largest. Try every node as the centre. Viewers play, pause, step or scrub, switch language, change speed and try random small graphs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -2, 6, 5, 9, -4, 4], [[0, 1], [0, 2], [2, 3], [3, 4], [3, 5], [3, 6], [6, 0], [1, 5]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 10, -10, -20], [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [3, 6]], 2] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-1, -2, -3], [[0, 1], [1, 2]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7), e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r(0, 9) < 4) e.push([i, j]); return [arr(n, () => r(-6, 12)), e, r(0, Math.min(3, n - 1))];
  },
  code: [
    ["với mỗi cạnh (a, b):", "for each edge (a, b):"],
    ["    giá trị của b > 0:   ghi vào danh sách của a,     và ngược lại", "    value of b > 0:   put it in a's list,     and the other way round"],
    ["tốt nhất = giá trị lớn nhất của một đỉnh          (sao không cánh)", "best = largest single value          (a star with no arms)"],
    ["với mỗi tâm c:", "for each centre c:"],
    ["    sắp xếp danh sách của c giảm dần", "    sort c's list in descending order"],
    ["    tốt nhất = max(tốt nhất,   giá trị c + tổng k số đầu)", "    best = max(best,   value of c + sum of the first k)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([V, E, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = V.length, adj = V.map(() => []); E.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); }); const f = (v) => (v < 0 ? "−" + num(-v) : num(v)), fE = (v) => (v < 0 ? "−" + numE(-v) : numE(v)), T = []; let answer = -Infinity, bi = 0; for (let c = 0; c < n; c++) { const pos = adj[c].filter((b) => V[b] > 0).sort((a, b) => V[b] - V[a]), tk = pos.slice(0, k), s = tk.reduce((q, b) => q + V[b], V[c]), up = s > answer; if (up) { answer = s; bi = c; } T.push({ c, tk, s, up, a: answer, neg: adj[c].filter((b) => V[b] <= 0).length, sk: pos.length - tk.length }); } const sm = n <= 8, B = T[bi];
    let hv = 0; V.forEach((v, i) => { if (v > V[hv]) hv = i; }); const eq = (t, g) => [V[t.c], ...t.tk.map((b) => V[b])].map((v, i) => (i ? `+ ${g(v)}` : g(v))).join(" ");
    push(0, [`Chọn một đỉnh và tối đa ${num(k)} đỉnh kề`, `Pick a node and up to ${numE(k)} neighbour${es(k)}`], ["Nhóm này gọi là một <b>ngôi sao</b>. Tìm tổng giá trị lớn nhất.", "Such a group is a <b>star</b>. Find the largest total value."], {});
    push(0, [`Lớn nhất là ${f(answer)}`, `The best is ${fE(answer)}`], sm ? [`Tâm mang số ${f(V[bi])}: <b>${eq(B, f)}</b>.`, `The centre holds ${fE(V[bi])}: <b>${eq(B, fE)}</b>.`] : ["Đỉnh kề có giá trị âm thì đừng lấy.", "Never take a negative neighbour."], { c: bi, tk: B.tk });
    push(1, ["Lấy đỉnh lớn nhất làm tâm?", "Centre at the largest node?"], T[hv].s < answer ? [`Tâm ${f(V[hv])} chỉ được <b>${f(T[hv].s)}</b>. Đỉnh kề mới là chỗ quyết định.`, `Centre ${fE(V[hv])} gives just <b>${fE(T[hv].s)}</b>. The neighbours matter too.`] : ["Lần này đúng, nhưng một đỉnh nhỏ hơn có <b>nhiều đỉnh kề lớn</b> có thể thắng.", "It works here, but a smaller node with <b>big neighbours</b> may win."], { c: hv, tk: T[hv].tk, bad: T[hv].s < answer });
    push(2, ["Biết tâm thì chọn cánh rất dễ", "With the centre fixed, arms are easy"], ["Mỗi đỉnh kề là một lựa chọn riêng. Chỉ lấy số <b>dương</b>, và lấy <b>k số lớn nhất</b>.", "Each neighbour is a separate choice. Take only <b>positive</b> ones, the <b>k largest</b>."], { lines: [0, 1, 2] });
    if (sm) T.forEach((t) => { const why = t.tk.length ? [`${eq(t, f)} = <b>${f(t.s)}</b>.`, `${eq(t, fE)} = <b>${fE(t.s)}</b>.`] : ["Không lấy đỉnh kề nào.", "No neighbour is taken."]; push(2, [`Tâm mang số ${f(V[t.c])}: được ${f(t.s)}`, `Centre with ${fE(V[t.c])}: ${fE(t.s)}`], [`${why[0]} Tốt nhất: <b>${f(t.a)}</b>.`, `${why[1]} Best: <b>${fE(t.a)}</b>.`], { c: t.c, tk: t.tk, nb: true, lines: [3, 4, 5] }); }); else push(2, ["Thử mọi đỉnh làm tâm", "Try every node as centre"], ["Mỗi cạnh chỉ nằm trong hai danh sách.", "Each edge sits in just two lists."], { lines: [3, 4, 5] });
    end([`Tổng lớn nhất: <b>${f(answer)}</b>.`, `Largest total: <b>${fE(answer)}</b>.`], ["Các danh sách có 2m số, sắp xếp hết: <b>O(n + m log m)</b>.", "The lists hold 2m values; sorting them: <b>O(n + m log m)</b>."], ["Nhiều thứ phải chọn? <b>Cố định một thứ</b> cho phần còn lại thành dễ.", "Many choices at once? <b>Fix one</b> and the rest turns easy."], { c: bi, tk: B.tk, lines: [6] });
    return { answer, steps, V, E: sm ? E : [], adj: sm ? adj : [], n, sm, out: f(answer), outE: fE(answer) };
  },

  draw(st, g, { V, E, adj, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đồ thị quá lớn để vẽ)", "(graph too large to draw)"]); else { const P = V.map((v, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [n === 1 ? 0.5 : 0.5 + 0.44 * Math.cos(a), n === 1 ? 0.5 : 0.5 + 0.46 * Math.sin(a), String(v).replace("-", "−")]; }), on = st.c != null, tk = st.tk || [], col = st.bad ? "red" : "g2"; graph("g", P, E.map(([a, b]) => [a, b]), (i) => (i === st.c ? (st.bad ? "red!" : "g1!") : tk.includes(i) ? col : on && adj[st.c].includes(i) && st.nb ? "~" : on ? "-" : V[i] > 0 ? "g0" : "red"), (j) => { const [p, q] = E[j]; const hit = on && ((p === st.c && tk.includes(q)) || (q === st.c && tk.includes(p))); return hit ? col + "!" : on ? "-" : ""; }, { h: 170, r: 17, w: Math.min(W, 270) }); note("lg", on ? [`cam: tâm, ${st.bad ? "đỏ" : "xanh lá"}: đỉnh được lấy`, `orange: centre, ${st.bad ? "red" : "green"}: neighbours taken`] : ["số trong vòng: giá trị của đỉnh", "inside a circle: the node's value"], { size: 12.5 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
