const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3820, Pythagorean Distance Nodes in a Tree. Ask from the three marked nodes, not from every node: one breadth-first walk from each gives all distances, then each node is one small check. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [13, [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [6, 7], [0, 8], [8, 9], [9, 10], [10, 11], [11, 12]], 3, 7, 12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 1], [0, 2], [0, 3]], 1, 2, 3] },
    ex1: { name: ["Không có đỉnh nào", "No special node"], input: [4, [[0, 1], [1, 2], [2, 3]], 0, 3, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 9), e = []; for (let v = 1; v < n; v++) e.push([r(Math.max(0, v - 3), v - 1), v]); const p = Array.from({ length: n }, (_, i) => i).sort(() => r(0, 1) - .5); return [n, e, p[0], p[1], p[2]];
  },
  code: [
    ["dx = khoảng cách từ x tới mọi đỉnh          (một lần duyệt theo chiều rộng)", "dx = distances from x to every node          (one breadth-first walk)"],
    ["dy, dz = tương tự, từ y và từ z", "dy, dz = the same from y and from z"],
    ["với mỗi đỉnh u:", "for each node u:"],
    ["    a ≤ b ≤ c = dx[u], dy[u], dz[u] sắp tăng dần", "    a ≤ b ≤ c = dx[u], dy[u], dz[u] in increasing order"],
    ["    nếu a² + b² = c²:   đếm += 1", "    if a² + b² = c²:   count += 1"],
    ["return đếm", "return count"],
  ],

  record([n, E, x, y, z]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const adj = Array.from({ length: n }, () => []); E.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); }); const bfs = (s) => { const d = Array(n).fill(-1), q = [s]; d[s] = 0; for (const u of q) for (const v of adj[u]) if (d[v] < 0) { d[v] = d[u] + 1; q.push(v); } return d; }; const D = [x, y, z].map(bfs), F = Array(n).fill(-1); { const q = [0], sn = new Set(q); for (const u of q) for (const v of adj[u]) if (!sn.has(v)) { sn.add(v); F[v] = u; q.push(v); } }
    const tr = (u) => D.map((d) => d[u]).sort((a, b) => a - b), sp = [], no = []; for (let u = 0; u < n; u++) { const [a, b, c] = tr(u); (a * a + b * b === c * c ? sp : no).push(u); } const answer = sp.length, nm = ["x", "y", "z"], M3 = [x, y, z];
    push(0, ["Ba khoảng cách của một đỉnh", "A node's three distances"], [`Ba đỉnh đánh dấu là <b>x = ${x}, y = ${y}, z = ${z}</b>. Mỗi đỉnh có ba khoảng cách tới chúng.`, `The marked nodes are <b>x = ${x}, y = ${y}, z = ${z}</b>. Every node has three distances to them.`], { k: 0 });
    push(0, ["Đỉnh đặc biệt: a² + b² = c²", "Special node: a² + b² = c²"], [`Ba khoảng cách, xếp tăng dần, thỏa như <b>tam giác vuông</b>. Ở đây có <b>${answer}</b> đỉnh.`, `Its distances, sorted, fit a <b>right triangle</b>. Here there ${answer === 1 ? "is" : "are"} <b>${answer}</b>.`], { k: 0, S: sp });
    push(1, ["Từ mỗi đỉnh đi tìm x, y, z?", "Search for x, y, z from each node?"], ["100.000 đỉnh, mỗi đỉnh duyệt cả cây: <b>10 tỉ</b> bước.", "100,000 nodes each walking the whole tree: <b>10 billion</b> steps."], { k: 0 });
    push(1, ["Khoảng cách 0 có tính không?", "Does a distance of 0 count?"], ["Có. Đỉnh đánh dấu có a = 0, nên nó đặc biệt khi <b>cách đều hai đỉnh kia</b>.", "Yes. A marked node has a = 0, so it is special when <b>equally far from the other two</b>."], { k: 0 });
    M3.forEach((s, i) => push(2, [`Duyệt từ ${nm[i]} = ${s}`, `Walk from ${nm[i]} = ${s}`], i ? [`Khoảng cách từ ${s} tới <b>mọi đỉnh</b>, thêm số thứ ${i + 1}.`, `Distances from ${s} to <b>every node</b>: the ${i === 1 ? "second" : "third"} number.`] : ["Khoảng cách hai chiều như nhau, nên một lần duyệt từ x cho biết <b>mọi đỉnh cách x bao xa</b>.", "Distance works both ways, so one walk from x tells <b>how far every node is from x</b>."], { k: i + 1, src: s, lines: [i ? 1 : 0] }));
    const see = [...no.slice(0, 2), ...sp.slice(0, 4)].sort((a, b) => a - b), done = []; see.forEach((u) => { const [a, b, c] = tr(u), ok = sp.includes(u); if (ok) done.push(u); push(2, [`Đỉnh ${u}: ${a}, ${b}, ${c}`, `Node ${u}: ${a}, ${b}, ${c}`], [`${a * a} + ${b * b} ${ok ? "=" : "≠"} ${c * c}: <b>${ok ? "đặc biệt" : "không"}</b>.`, `${a * a} + ${b * b} ${ok ? "=" : "≠"} ${c * c}: <b>${ok ? "special" : "no"}</b>.`], { k: 3, u, ok, S: [...done], c: done.length, lines: [3, 4] }); });
    if (see.length < n) push(2, ["Kiểm tra nốt các đỉnh còn lại", "Check the remaining nodes"], [sp.length > done.length ? `Thêm ${sp.length - done.length} đỉnh đặc biệt nữa.` : "Không có thêm đỉnh đặc biệt nào.", sp.length > done.length ? `${sp.length - done.length} more special.` : "No more special nodes."], { k: 3, S: sp, c: answer, lines: [2] });
    end([`Có <b>${answer}</b> đỉnh đặc biệt.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> special node${es(answer)}.`], ["Ba lần duyệt cây và một phép thử mỗi đỉnh: <b>thời gian tuyến tính</b>.", "Three walks and one check per node: <b>linear time</b>."], ["Nhiều điểm hỏi tới ít đích? <b>Đi ngược từ đích</b>.", "Many points asking about few targets? <b>Walk back from the targets</b>."], { k: 3, S: sp, c: answer, lines: [5] });
    return { answer, steps, F, D, M3, dp: Math.max(...F.map((_, i) => { let d = 0; for (let u = i; F[u] >= 0; u = F[u]) d++; return d; })) };
  },

  draw(st, g, { F, D, M3, dp, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y = 4; const nm = ["x", "y", "z"]; tree("t", F, (i) => (st.u === i ? (st.ok ? "g2#" : "red!") : st.src === i ? "g1#" : st.S && st.S.includes(i) ? "g2!" : M3.includes(i) ? "g1!" : ""), { t: (i) => (M3.includes(i) ? nm[M3.indexOf(i)] : i), sub: (i) => (st.k ? D.slice(0, st.k).map((d) => d[i]).join(" ") : ""), r: dp > 4 ? 14 : 16, dy: dp > 4 ? 55 : 62, gap: 78 });
    note("n", st.k ? ["dưới mỗi đỉnh: khoảng cách tới x, y, z", "under each node: distances to x, y, z"] : ["viền cam: ba đỉnh đánh dấu", "orange edge: the marked nodes"], { size: 13 });
    if (st.c != null) chips("c", [[`đếm = ${st.c}`, `count = ${st.c}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
