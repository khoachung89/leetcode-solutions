const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3249, Count the Number of Good Nodes. A node only asks how big each child's subtree is. Walk so that children come before parents, pass the sizes up, and compare each one with the first size the parent saw. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1], [0, 2], [1, 3], [1, 4], [3, 7], [2, 5], [5, 6], [6, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 7], [3, 8]]] },
    ex1: { name: ["Cây cân đối", "A balanced tree"], input: [[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 10), k = Array(n).fill(0), E = []; for (let i = 1; i < n; i++) { let p; do p = r(Math.max(0, i - 4), i - 1); while (k[p] > 2); k[p]++; E.push([p, i]); } return [E];
  },
  code: [
    ["đi từ gốc,   ghi lại thứ tự          (cha trước con)", "walk from the root,   note the order          (parents before children)"],
    ["duyệt ngược thứ tự đó,   với mỗi đỉnh u,   cha là p:", "go through it backwards,   for each node u with parent p:"],
    ["    cỡ[p] += cỡ[u]", "    size[p] += size[u]"],
    ["    u là con đầu tiên p gặp:   nhớ cỡ[u]", "    u is the first child p meets:   remember size[u]"],
    ["    cỡ[u] khác cỡ đã nhớ:   p không tốt", "    size[u] differs from that:   p is not good"],
    ["trả về số đỉnh tốt", "return the number of good nodes"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length + 1, G = Array.from({ length: n }, () => []); E.forEach(([a, b]) => { G[a].push(b); G[b].push(a); }); const P = Array(n).fill(-2), O = [], sk = [0]; P[0] = -1; while (sk.length) { const u = sk.pop(); O.push(u); for (const v of G[u]) if (P[v] === -2) { P[v] = u; sk.push(v); } } const Z = Array(n).fill(1), F = Array(n).fill(0), gd = Array(n).fill(true), sm = n <= 12, K = P.map((_, i) => G[i].filter((v) => P[v] === i)), T = []; let answer = 0; for (let q = n - 1; q >= 0; q--) { const u = O[q], p = P[u]; if (gd[u]) answer++; if (sm) T.push({ u, z: K[u].map((v) => Z[v]), k: n - q, c: answer }); if (p < 0) continue; Z[p] += Z[u]; if (!F[p]) F[p] = Z[u]; else if (F[p] !== Z[u]) gd[p] = false; } const bd = gd.indexOf(false);
    push(0, ["Đỉnh tốt: các cây con của con cỡ bằng nhau", "Good node: its child subtrees are equal in size"], ["Lá không có con nên luôn <b>tốt</b>. Đếm các đỉnh tốt.", "A leaf has no children, so it is always <b>good</b>. Count the good nodes."], {});
    push(0, [`Có ${num(answer)} đỉnh tốt`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} good node${es(answer)}`], bd >= 0 ? [`Đỉnh ${bd} không tốt vì các cây con có cỡ ${sm ? K[bd].map((v) => Z[v]).join(", ") : "khác nhau"}.`, `Node ${bd} is not: its child subtrees have ${sm ? `sizes ${K[bd].map((v) => Z[v]).join(", ")}` : "different sizes"}.`] : ["Ở đây mọi đỉnh đều tốt.", "Here every node is good."], { all: true });
    push(1, ["Mỗi đỉnh đếm lại từng cây con?", "Recount the subtrees at every node?"], ["Cây là một đường dài thì tốn <b>O(n²)</b>.", "On one long line of nodes that costs <b>O(n²)</b>."], {});
    push(2, ["Làm con trước, cha sau", "Children first, parents after"], ["Mỗi con chỉ cần báo lên <b>cỡ cây con</b> của nó. Cỡ của lá là 1.", "Each child just reports <b>its subtree size</b>. A leaf has size 1."], { k: 0, lines: [0] });
    T.forEach((t) => push(2, [`Đỉnh ${t.u}: ${gd[t.u] ? "tốt" : "không tốt"}, cỡ ${num(Z[t.u])}`, `Node ${t.u}: ${gd[t.u] ? "good" : "not good"}, size ${numE(Z[t.u])}`], !t.z.length ? ["Là lá nên <b>luôn tốt</b>.", "A leaf is <b>always good</b>."] : t.z.length === 1 ? [`Chỉ có một con cỡ ${num(t.z[0])}, không có gì để lệch.`, `Just one child, of size ${numE(t.z[0])}; nothing to disagree with.`] : [`Các con cỡ ${t.z.join(", ")}: ${gd[t.u] ? "<b>bằng nhau</b>" : "<b>lệch nhau</b>"}.`, `Child sizes ${t.z.join(", ")}: ${gd[t.u] ? "<b>all equal</b>" : "<b>they differ</b>"}.`], { u: t.u, k: t.k, c: t.c, lines: !t.z.length ? [1] : gd[t.u] ? [1, 2, 3] : [1, 2, 4] })); if (!sm) push(2, ["Cộng cỡ từ dưới lên", "Add sizes from the bottom up"], ["Một lượt cho cả cây.", "One pass over the whole tree."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đỉnh tốt.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> good node${es(answer)}.`], ["Mỗi đỉnh và mỗi cạnh xét vài lần: <b>O(n)</b>.", "Each node and edge is seen a few times: <b>O(n)</b>."], ["Cha cần thông tin của con? <b>Đi ngược thứ tự từ gốc</b>, khỏi cần đệ quy.", "Parents need facts from children? <b>Go backwards through the root order</b>; no recursion needed."], { all: true, lines: [5] });
    return { answer, steps, P, Z, gd, O, n, sm };
  },

  draw(st, g, { P, Z, gd, O, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const dn = new Set(st.all ? O : st.k ? O.slice(n - st.k) : []), G = tree("t", P, (i) => (dn.has(i) ? (gd[i] ? "g2" : "red") + (i === st.u ? "!" : "") : ""), { r: 15, dy: 58, gap: 58, e: (i) => (P[i] === st.u && st.u != null ? "g1!" : "") }); P.forEach((_, i) => { if (dn.has(i)) g.box("sz" + i, G.X(i) + 22, G.Y(i) + 9, 18, 17, { t: Z[i], size: 12.5, bold: true, r: 4, layer: 2, c: "g1", ink: "ink", fill: "tint" }); }); y += 4; if (st.k != null || st.all) note("n", ["số cam: cỡ cây con", "orange: subtree size"], { size: 13 }); if (st.c != null) chips("z", [[`đỉnh tốt: ${st.c}`, `good: ${st.c}`]], () => "g2"); }
    if (st.done) ans([`${answer} đỉnh`, `${answer} node${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
