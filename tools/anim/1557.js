const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1557, Minimum Number of Vertices to Reach All Nodes. Nobody can reach a node with no incoming arrow, so it must be chosen. From any other node you can walk backwards, and without cycles that walk ends at one of those. So they are also enough. Viewers play, pause, step or scrub, switch language, change speed and try random graphs without cycles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[2, 0], [2, 5], [5, 3], [0, 3], [6, 5], [3, 1], [4, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, [[0, 1], [0, 2], [2, 5], [3, 4], [4, 2]]] },
    ex1: { name: ["Một đỉnh là đủ", "One node is enough"], input: [4, [[3, 2], [2, 1], [1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 7), p = Array.from({ length: n }, (_, i) => i), E = []; for (let i = n - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r(0, 9) < 3) E.push([p[i], p[j]]); if (!E.length) E.push([p[0], p[1]]); return [n, E];
  },
  code: [
    ["có mũi tên vào[v] = false với mọi v", "incoming[v] = false for every v"],
    ["với mỗi mũi tên u → v:     có mũi tên vào[v] = true", "for each arrow u → v:     incoming[v] = true"],
    ["trả về mọi v     không có mũi tên nào đi vào", "return every v     with no incoming arrow"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const I = Array(n).fill(false), O = Array(n).fill(0); E.forEach(([a, b]) => { I[b] = true; O[a]++; }); const answer = []; for (let v = 0; v < n; v++) if (!I[v]) answer.push(v); const ad = Array.from({ length: n }, () => []), sm = n <= 9 && E.length <= 14; E.forEach(([a, b], q) => ad[a].push([b, q])); const cov = (S) => { const s = new Set(S), q = [...S], ed = new Set(); while (q.length) { const x = q.pop(); ad[x].forEach(([z, e]) => { ed.add(e); if (!s.has(z)) { s.add(z); q.push(z); } }); } return [s, ed]; }, mxO = Math.max(...O), bo = O.indexOf(mxO), sh = answer.length <= 8 ? answer.join(", ") : `${num(answer.length)}`, w = I.map((x, i) => i).filter((i) => I[i]);
    push(0, ["Xuất phát từ đâu để tới hết?", "Where to start to reach them all?"], ["Đi theo chiều mũi tên. Chọn <b>ít đỉnh xuất phát nhất</b> sao cho tới được mọi đỉnh. Đồ thị không có vòng.", "Follow the arrows. Choose the <b>fewest starting nodes</b> so every node can be reached. There are no cycles."], {});
    push(0, [`Chọn ${sh}`, `Choose ${sh}`], [`Cần ${num(answer.length)} đỉnh.`, `It takes ${numE(answer.length)} node${es(answer.length)}.`], { S: answer });
    push(1, ["Chọn đỉnh tới được nhiều nhất trước?", "Pick the node that reaches the most first?"], ["Phải đi thử từ từng đỉnh xem phủ được bao nhiêu, và <b>khó chắc là ít nhất</b>. Hãy hỏi ngược lại: đỉnh nào <b>bắt buộc</b> phải chọn?", "You would have to explore from every node, and it is <b>hard to be sure it is minimal</b>. Ask the reverse: which nodes are <b>forced</b>?"], {});
    push(2, ["Không ai trỏ tới thì phải chọn", "No arrow in means it is forced"], ["Đỉnh không có mũi tên đi vào thì <b>không ai tới được</b>, nên phải bắt đầu từ nó. Chỉ cần đánh dấu các đỉnh có mũi tên đi vào.", "A node with no incoming arrow <b>cannot be reached</b>, so you must start there. Just mark the nodes that have one."], { m: [], lines: [0] });
    if (sm) { const m = []; E.forEach(([a, b], q) => { m.push(b); if (E.length <= 8 || q === E.length - 1) push(2, E.length <= 8 ? [`${a} → ${b}: ${b} có người trỏ tới`, `${a} → ${b}: ${b} has an arrow in`] : ["Duyệt mọi mũi tên", "Go over all arrows"], E.length <= 8 ? ["Đánh dấu, khỏi phải chọn.", "Mark it; no need to choose it."] : ["Đánh dấu đầu nhọn của từng mũi tên.", "Mark the head of each arrow."], { m: m.slice(), e: E.length <= 8 ? q : null, lines: [1] }); }); push(2, [`Còn lại: ${sh}`, `What remains: ${sh}`], ["Các đỉnh này không ai trỏ tới, <b>bắt buộc</b> phải chọn.", "Nothing points to these, so they are <b>forced</b>."], { S: answer, m, lines: [2] }); push(2, ["Và chừng đó là đủ", "And they are enough"], ["Từ đỉnh bất kỳ cứ đi <b>ngược mũi tên</b>. Không có vòng nên phải dừng, và chỗ dừng chính là một đỉnh đã chọn.", "From any node walk <b>against the arrows</b>. With no cycle you must stop, and you stop at a chosen node."], { S: answer, all: true, lines: [2] }); } else push(2, ["Đánh dấu đầu nhọn của mọi mũi tên", "Mark the head of every arrow"], [`${num(E.length)} mũi tên.`, `${numE(E.length)} arrows.`], { lines: [1, 2] });
    end([`Các đỉnh xuất phát: <b>${sh}</b>.`, `Starting nodes: <b>${sh}</b>.`], ["Một lượt qua mũi tên và đỉnh: <b>O(n + e)</b>.", "One pass over arrows and nodes: <b>O(n + e)</b>."], ["Hỏi tập nhỏ nhất? Tìm những thứ <b>bắt buộc</b>, rồi cho thấy chừng đó là đủ.", "Asked for a smallest set? Find what is <b>forced</b>, then show it is enough."], { S: answer, all: true, lines: [2] });
    return { answer, steps, n, E: sm ? E : [], sm, sh, answer };
  },

  draw(st, g, { n, E, sm, sh }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đồ thị quá lớn để vẽ)", "(graph too large to draw)"]); else { const P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n + (n % 2 ? 0 : Math.PI / n); return [0.5 + 0.4 * Math.cos(a), 0.5 + 0.46 * Math.sin(a), String(i)]; }), S = st.S || [], m = st.m || []; graph("m", P, E.map(([a, b]) => [a, b, ""]), (i) => (S.includes(i) ? "g2!" : st.e != null && E[st.e][1] === i ? "g1!" : st.all ? "g0" : m.includes(i) ? "line" : "g0"), (j) => (st.e === j ? "g1!" : st.all ? "g2" : "soft"), { arrow: true, h: 210, r: 18 }); if (st.m && !st.done) note("lg", st.S ? ["xanh lá: phải chọn", "green: must be chosen"] : ["xám: đã có mũi tên đi vào", "gray: has an arrow in"], { size: 14 }); }
    if (st.done) ans(sh);
    g.text("floor", 0, y, "");
  },
};
