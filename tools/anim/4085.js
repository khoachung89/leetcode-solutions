const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4085, Find Root of a Colored Tree. Levels must cycle red, blue, white, so the colours of an edge already say which end is the parent. Turn every edge into an arrow, and the only possible root is the node no arrow enters. Viewers play, pause, step or scrub, switch language, change speed and try random coloured trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 2], [2, 3], [3, 1], [3, 5], [1, 4]], "RRWBBW"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 1], [3, 2], [1, 4], [2, 0]], "BRRWB"] },
    ex1: { name: ["Hai gốc", "Two roots"], input: [[[0, 1], [1, 2]], "RBR"] },
    ex2: { name: ["Cùng màu", "Same colour"], input: [[[0, 1], [1, 2]], "RBB"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8), deg = arr(n, () => 0), p = [-1], e = [], st = r(0, 2), d = [0]; for (let i = 1; i < n; i++) { let q; do q = r(0, i - 1); while (deg[q] >= 2); deg[q]++; d[i] = d[q] + 1; e.push([q, i]); } const m = arr(n, (i) => i).sort(() => Math.random() - .5), c = []; for (let i = 0; i < n; i++) c[m[i]] = "RBW"[(st + d[i]) % 3]; if (r(0, 9) < 3) c[r(0, n - 1)] = "RBW"[r(0, 2)]; return [e.map(([a, b]) => (r(0, 1) ? [m[a], m[b]] : [m[b], m[a]])), c.join("")];
  },
  code: [
    ["với mỗi cạnh (u, v):", "for each edge (u, v):"],
    ["    cùng màu: return −1", "    same colour: return −1"],
    ["    màu v kế sau màu u (R→B→W→R): u là cha, vào[v] += 1", "    v's colour follows u's (R→B→W→R): u is the parent, in[v] += 1"],
    ["    ngược lại: v là cha, vào[u] += 1", "    otherwise: v is the parent, in[u] += 1"],
    ["phải có đúng một đỉnh vào = 0, các đỉnh khác vào = 1", "exactly one node must have in = 0, the others in = 1"],
    ["đỉnh đó có nhiều hơn hai hàng xóm: return −1", "if that node has more than two neighbours: return −1"],
    ["return đỉnh đó", "return that node"],
  ],

  record([E, C]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, I = "RBW", adj = Array.from({ length: n }, () => []); E.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); }); const hang = (root) => { const p = Array(n).fill(-1), q = [root]; for (const u of q) for (const v of adj[u]) if (v !== p[u]) { p[v] = u; q.push(v); } return p; };
    const inn = Array(n).fill(0), dir = []; let same = -1; E.forEach(([u, v], j) => { if (same >= 0) return; if (C[u] === C[v]) { same = j; return; } const f = (I.indexOf(C[u]) + 1) % 3 === I.indexOf(C[v]); dir.push(f ? [u, v] : [v, u]); inn[f ? v : u]++; });
    const roots = same < 0 ? inn.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0) : [], two = inn.findIndex((x) => x > 1), ok = same < 0 && roots.length === 1 && two < 0, fat = ok && adj[roots[0]].length > 2, answer = ok && !fat ? roots[0] : -1, P0 = hang(0), P = answer < 0 ? P0 : hang(answer), nm = { R: ["đỏ", "red"], B: ["xanh", "blue"], W: ["trắng", "white"] };
    const W1 = answer < 0 ? ["Không có gốc nào hợp lệ: <b>−1</b>.", "No root works: <b>−1</b>."] : [`Gốc là đỉnh <b>${answer}</b>.`, `The root is node <b>${answer}</b>.`];
    push(0, ["Cây chưa biết gốc", "A tree with no root yet"], ["Phải chọn một đỉnh làm gốc sao cho mỗi tầng <b>cùng một màu</b>, đi xuống theo vòng <b>đỏ → xanh → trắng → đỏ</b>, và mỗi đỉnh có <b>tối đa hai con</b>.", "Choose a root so that every level has <b>one colour</b>, going down in the cycle <b>red → blue → white → red</b>, and each node has <b>at most two children</b>."], { p: P0 });
    push(0, ["Đỉnh nào làm gốc được?", "Which node can be the root?"], W1, { p: P, dir: answer < 0 ? [] : dir });
    push(1, ["Thử từng đỉnh làm gốc?", "Try each node as the root?"], ["Mỗi lần thử phải đi hết cả cây. Với 100.000 đỉnh là <b>10 tỉ</b> bước.", "Each trial walks the whole tree. For 100,000 nodes that is <b>10 billion</b> steps."], { p: P0 });
    push(2, ["Màu đã nói ai là cha", "The colours say who is the parent"], ["Vòng chỉ có 3 màu, nên với hai màu khác nhau, <b>đúng một chiều</b> là “màu kế sau”. Mỗi cạnh tự biến thành một mũi tên cha → con.", "The cycle has only 3 colours, so for two different ones <b>exactly one direction</b> is “the next colour”. Every edge turns into an arrow parent → child."], { p: P0, lines: [0] });
    E.slice(0, 14).forEach(([u, v], j) => { if (same >= 0 && j > same) return; if (j === same) push(2, [`Cạnh ${u}–${v}: cùng màu`, `Edge ${u}–${v}: same colour`], [`Cha và con phải khác màu, mà cả hai đều <b>${nm[C[u]][0]}</b>. Dừng.`, `Parent and child must differ, but both are <b>${nm[C[u]][1]}</b>. Stop.`], { p: P0, dir: dir.slice(0, j), bad: [u, v], lines: [0, 1] }); else { const [a, b] = dir[j]; push(2, [`Cạnh ${u}–${v}: cha là ${a}`, `Edge ${u}–${v}: the parent is ${a}`], [`Sau ${nm[C[a]][0]} là ${nm[C[b]][0]}, nên mũi tên đi từ <b>${a}</b> tới <b>${b}</b>.`, `After ${nm[C[a]][1]} comes ${nm[C[b]][1]}, so the arrow goes from <b>${a}</b> to <b>${b}</b>.`], { p: P0, dir: dir.slice(0, j + 1), now: j, lines: [0, a === u ? 2 : 3] }); } });
    if (same < 0) push(2, roots.length === 1 && two < 0 ? [`Chỉ đỉnh ${roots[0]} không có mũi tên vào`, `Only node ${roots[0]} has no arrow in`] : ["Mũi tên không tạo thành cây có gốc", "The arrows do not form a rooted tree"], ok ? [fat ? `Nhưng nó có ${adj[roots[0]].length} con, <b>quá hai</b>.` : "Nó là gốc duy nhất có thể. Treo cây lên từ đó, các tầng màu <b>tự khớp</b>.", fat ? `But it has ${adj[roots[0]].length} children, <b>more than two</b>.` : "It is the only possible root. Hang the tree from it and the levels <b>fall into place</b>."] : [roots.length > 1 ? `Có tới ${roots.length} đỉnh không có cha: ${roots.slice(0, 5).join(", ")}.` : `Đỉnh ${two} có hơn một cha.`, roots.length > 1 ? `${roots.length} nodes have no parent: ${roots.slice(0, 5).join(", ")}.` : `Node ${two} has more than one parent.`], { p: P, dir, roots, lines: [4, ...(ok ? [5] : [])] });
    end(W1, ["Mỗi cạnh xét một lần: <b>O(n)</b>.", "Each edge is seen once: <b>O(n)</b>."], ["Hãy dịch luật của cả cây thành <b>luật trên từng cạnh</b>. Ở đây mỗi cạnh tự biết chiều của nó.", "Turn a rule about the whole tree into <b>a rule on each edge</b>. Here every edge knows its own direction."], { p: P, dir, roots, lines: [answer < 0 ? (same < 0 ? 4 : 1) : 6] });
    return { answer, steps, C };
  },

  draw(st, g, { C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const hue = { R: "red", B: "g0", W: "" }, dir = st.dir || [], t = (y = 4, tree("n", st.p, (i) => hue[C[i]] + (st.roots && st.roots.includes(i) || st.bad && st.bad.includes(i) ? "!" : ""), { r: 17, dy: 62, gap: 74, e: () => (dir.length ? "-" : "") }));
    dir.forEach(([a, b], j) => { const dx = t.X(b) - t.X(a), dy = t.Y(b) - t.Y(a), d = Math.hypot(dx, dy); g.line("d" + a + "_" + b, t.X(a) + dx / d * 19, t.Y(a) + dy / d * 19, t.X(b) - dx / d * 20, t.Y(b) - dy / d * 20, { arrow: true, c: j === st.now ? "g1" : "g2", w: j === st.now ? 4 : 2.5 }); });
    chips("c", [["đỏ", "red"], ["→ xanh", "→ blue"], ["→ trắng", "→ white"], ["→ đỏ", "→ red"]], (v, i) => ["red", "g0", "", "red"][i], { size: 14 });
    if (st.done) ans([`đáp án ${answer < 0 ? "−1" : answer}`, `answer ${answer < 0 ? "−1" : answer}`]);
    g.text("floor", 0, y, "");
  },
};
