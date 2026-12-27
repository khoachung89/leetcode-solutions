const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1971, Find if Path Exists in Graph. Union-Find: every edge merges the groups of its two ends, and at the end two vertices are connected exactly when their groups have the same root. Viewers play, pause, step or scrub, switch language, change speed and try random graphs of 5 to 7 vertices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[0, 1], [1, 2], [2, 0], [3, 4], [5, 6], [2, 4]], 0, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, [[0, 1], [0, 2], [3, 5], [5, 4], [4, 3]], 0, 5] },
    ex1: { name: ["Điểm đầu là điểm cuối", "Start equals destination"], input: [1, [], 0, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 7), E = [], m = r(3, 6); for (let t = 0; t < 60 && E.length < m; t++) { const a = r(0, n - 1), b = r(0, n - 1); if (a !== b && !E.some(([x, z]) => (x === a && z === b) || (x === b && z === a))) E.push([a, b]); } const s = r(0, n - 1); return [n, E, s, (s + r(1, n - 1)) % n];
  },
  code: [
    "parent = list(range(n))",
    "def find(x):",
    "    while parent[x] != x:",
    "        x = parent[x]",
    "    return x",
    "for u, v in edges:",
    "    ru, rv = find(u), find(v)",
    "    if ru != rv:",
    "        parent[ru] = rv",
    "return find(source) == find(destination)",
  ],

  record([n, E, s, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = Array.from({ length: n }, (_, i) => i), find = (x) => { while (P[x] !== x) x = P[x]; return x; }, col = Array(n).fill("line"), pal = ["g0", "g3", "g4"]; let made = 0;
    const adj = P.map(() => []), S = []; let loop = null;
    const walk = (a, b, G) => { const from = { [a]: a }, Q = [a]; for (const x of Q) for (const z of G[x]) if (from[z] === undefined) { from[z] = x; Q.push(z); } if (from[b] === undefined) return null; const w = [b]; while (w[0] !== a) w.unshift(from[w[0]]); return w; };
    const shot = () => ({ P: [...P], C: P.map((_, i) => col[find(i)]) });
    E.forEach(([u, v]) => { const ru = find(u), rv = find(v), same = ru === rv; if (same) { if (!loop) loop = walk(u, v, adj); } else { P[ru] = rv; if (col[rv] === "line") col[rv] = col[ru] !== "line" ? col[ru] : pal[made++ % 3]; } adj[u].push(v); adj[v].push(u); S.push({ u, v, ru, rv, same, ...shot() }); });
    const rs = find(s), rd = find(d), answer = rs === rd, way = walk(s, d, adj); if (answer !== !!way) throw new Error("recorded run differs from a breadth-first search");
    const zero = { P: Array.from({ length: n }, (_, i) => i), C: Array(n).fill("line"), e: -1 }, last = { ...shot(), e: -1, seen: E.length }, direct = E.some(([a, b]) => (a === s && b === d) || (a === d && b === s));
    push(0, [`Có đường từ ${s} tới ${d} không?`, `Is there a path from ${s} to ${d}?`], [`Đồ thị có ${num(n)} đỉnh và ${num(E.length)} cạnh hai chiều. Chỉ cần trả lời <b>có hay không</b>, không cần đường đi.`, `The graph has ${numE(n)} ${n === 1 ? "vertex" : "vertices"} and ${numE(E.length)} two-way edge${es(E.length)}. Only <b>yes or no</b> matters, not the path itself.`], { ...zero });
    push(0, answer ? ["Đáp án: có", "The answer: yes"] : ["Đáp án: không", "The answer: no"], s === d ? ["Điểm đầu cũng là điểm cuối, không cần đi đâu.", "The start is the destination, so there is nowhere to go."] : answer ? [`Đi được: <b>${way.join(" → ")}</b>.`, `This works: <b>${way.join(" → ")}</b>.`] : [`Không dãy cạnh nào nối ${s} với ${d}: chúng ở hai cụm tách rời.`, `No chain of edges joins ${s} and ${d}: they sit in separate groups.`], { ...zero, way });
    push(1, loop ? ["Cứ đi theo cạnh thì quay vòng", "Just following edges can loop"] : ["Cứ đi theo cạnh từ đầu?", "Just follow edges from the start?"], [loop ? `Đi mà không đánh dấu thì kẹt mãi trong vòng <b>${[...loop, loop[0]].join(" → ")}</b>. Có đánh dấu mà dùng đệ quy thì 200.000 đỉnh dễ tràn ngăn xếp.` : "Không đánh dấu đỉnh đã qua thì gặp vòng là đi mãi. Dùng đệ quy thì 200.000 đỉnh dễ tràn ngăn xếp.", loop ? `Without marks we go round <b>${[...loop, loop[0]].join(" → ")}</b> forever. With marks but using recursion, 200,000 vertices can overflow the stack.` : "Without marking visited vertices, a cycle never ends. With recursion, 200,000 vertices can overflow the stack."], { ...zero, loop });
    push(1, ["Mỗi cạnh gộp hai nhóm làm một", "Each edge merges two groups"], ["Không cần đi. Hai đầu của một cạnh <b>chắc chắn cùng nhóm</b>. Gộp hết các cạnh rồi hỏi: hai đỉnh có <b>chung gốc</b> không?", "No walking needed. The two ends of an edge are <b>surely in one group</b>. Merge along every edge, then ask: do both vertices have the <b>same root</b>?"], { ...zero });
    push(2, ["Lúc đầu mỗi đỉnh một nhóm", "At first, each vertex is alone"], ["<b>parent[x]</b> chỉ về phía gốc của nhóm. Đỉnh nào chỉ vào chính nó thì là gốc.", "<b>parent[x]</b> points towards the root of the group. A vertex pointing to itself is a root."], { ...zero, uf: 1, lines: [0] });
    S.forEach((q, i) => push(2, q.same ? [`Cạnh ${q.u}–${q.v}: đã cùng nhóm`, `Edge ${q.u}–${q.v}: already together`] : [`Cạnh ${q.u}–${q.v}: gộp hai nhóm`, `Edge ${q.u}–${q.v}: merge two groups`], q.same ? [`Cả hai đều có gốc ${q.ru}. Bỏ qua.`, `Both have the root ${q.ru}. Nothing to do.`] : [`Gốc của ${q.u} là ${q.ru}, gốc của ${q.v} là ${q.rv}. Đặt <b>parent[${q.ru}] = ${q.rv}</b>.`, `The root of ${q.u} is ${q.ru}, the root of ${q.v} is ${q.rv}. Set <b>parent[${q.ru}] = ${q.rv}</b>.`], { P: q.P, C: q.C, e: i, seen: i + 1, ch: q.same ? -1 : q.ru, uf: 1, lines: q.same ? [5, 6, 7] : [5, 6, 7, 8] }));
    push(2, [`Gốc của ${s} là ${rs}, gốc của ${d} là ${rd}`, `Root of ${s} is ${rs}, root of ${d} is ${rd}`], answer ? ["<b>Chung gốc</b>, nên có đường nối.", "<b>The same root</b>, so a path exists."] : ["<b>Khác gốc</b>, nên không có đường nào.", "<b>Different roots</b>, so there is no path."], { ...last, uf: 1, fin: 1, lines: [9] });
    end(answer ? [`<b>true</b>: ${s} và ${d} cùng một nhóm.`, `<b>true</b>: ${s} and ${d} are in the same group.`] : [`<b>false</b>: ${s} và ${d} ở hai nhóm khác nhau.`, `<b>false</b>: ${s} and ${d} are in different groups.`], ["Gần như <b>O(n + số cạnh)</b> khi rút ngắn đường về gốc. Bộ nhớ O(n).", "Nearly <b>O(n + edges)</b> when paths to the root are shortened. Memory O(n)."], ["Chỉ hỏi hai đỉnh có nối với nhau không? Dùng <b>Union-Find</b>, rất hợp khi cạnh được thêm dần. BFS cũng đúng cho một câu hỏi.", "Only asking whether two vertices are connected? Use <b>Union-Find</b>, ideal when edges arrive over time. BFS also works for a single question."], { ...last, uf: 1, fin: 1 });
    return { answer, steps, n, E, s, d, answer };
  },

  draw(st, g, { n, E, s, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2; const on = (w, a, b) => w && w.some((x, i) => i + 1 < w.length && ((x === a && w[i + 1] === b) || (x === b && w[i + 1] === a))), lp = st.loop && [...st.loop, st.loop[0]];
    graph("v", Array.from({ length: n }, (_, i) => { if (n === 1) return [.5, .5]; const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [.5 + .5 * Math.cos(a), .5 + .5 * Math.sin(a)]; }), E, (i) => (st.fin && (i === s || i === d) ? (answer ? "g2#" : "red#") : st.way && st.way.includes(i) ? "g2" : st.loop && st.loop.includes(i) ? "red" : st.C[i]) + (i === s || i === d ? "!" : ""), (j) => { const [a, b] = E[j]; return on(st.way, a, b) ? "g2!" : on(lp, a, b) ? "red!" : j === st.e ? "g1!" : j < (st.seen || 0) ? st.C[a] : "line"; }, { h: n === 1 ? 70 : 210, w: Math.min(W - 30, 330), r: 17 });
    note("lg", s === d ? [`${st.fin ? "tô đặc" : "viền dày"}: đỉnh ${s}, vừa là đầu vừa là cuối`, `${st.fin ? "solid" : "thick border"}: vertex ${s}, both start and destination`] : [`${st.fin ? "tô đặc" : "viền dày"}: đầu ${s} và cuối ${d}`, `${st.fin ? "solid" : "thick border"}: start ${s} and destination ${d}`], { size: 13.5 });
    if (st.uf) { y += 4; table("p", [st.P.map(String)], (v, i, j) => (j === st.ch ? "g1#" : st.C[j]), { top: st.P.map((_, i) => i), side: ["parent"], sw: 58, h: 36 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
