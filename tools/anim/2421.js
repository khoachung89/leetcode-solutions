const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2421, Number of Good Paths. Switch nodes on from the smallest value up, and equal nodes that land in the same group form good paths. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a union-find on a tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 3, 2, 1, 3], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]] },
    lc: { name: ["Năm đỉnh", "Five nodes"], input: [[1, 3, 2, 1, 3], [[0, 1], [0, 2], [2, 3], [2, 4]]] },
    same: { name: ["Bằng nhau hết", "All equal"], input: [[4, 4, 4, 4], [[0, 1], [1, 2], [2, 3]]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(5, 7); return [Array.from({ length: n }, () => R(1, 3)), Array.from({ length: n - 1 }, (_, i) => [R(Math.max(0, Math.ceil(i / 2) - 1), Math.min(i, Math.ceil((i + 1) / 2))), i + 1])]; },
  code: [
    ["kết quả = n, mỗi đỉnh là một đường", "result = n, each node alone is a path"],
    ["với mỗi giá trị v, từ nhỏ tới lớn:", "for each value v, small to large:"],
    ["    bật các đỉnh mang v,", "    switch on the nodes with v,"],
    ["    gộp với đỉnh kề có giá trị ≤ v", "    join neighbours with value ≤ v"],
    ["    mỗi nhóm có c đỉnh mang v:", "    a group holding c nodes with v:"],
    ["        kết quả += c · (c − 1) / 2", "        result += c · (c − 1) / 2"],
  ],

  record([V, E]) {
    const n = V.length, Ad = Array.from({ length: n }, () => []); for (const [a, b] of E) { Ad[a].push(b); Ad[b].push(a); } const par = [...Array(n).keys()], find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; }, ord = [...par].sort((a, b) => V[a] - V[b]), small = n <= 8, log = []; let ans = n; for (let i = 0; i < n; ) { let j = i; while (j < n && V[ord[j]] === V[ord[i]]) j++; const grp = ord.slice(i, j), v = V[ord[i]]; for (const u of grp) for (const w of Ad[u]) if (V[w] <= v) { const a = find(u), b = find(w); if (a !== b) par[a] = b; } const c = new Map(); for (const u of grp) { const r = find(u); c.set(r, (c.get(r) || 0) + 1); } const o = ans; for (const x of c.values()) ans += (x * (x - 1)) / 2; if (small) log.push({ v, grp, o, ans, cs: [...c.values()], id: V.map((x, k) => (x <= v ? find(k) : -1)) }); i = j; }
    if (n <= 60) { let z = n; for (let s = 0; s < n; s++) { const go = (u, p) => { for (const w of Ad[u]) if (w !== p && V[w] <= V[s]) { if (V[w] === V[s] && w > s) z++; go(w, u); } }; go(s, -1); } if (z !== ans) throw new Error("walking from every node disagrees"); }
    const P = Array(n).fill(-1), C = Array.from({ length: n }, () => []), dep = Array(n).fill(0); if (small) { const q = [0], s = new Set([0]); for (const u of q) for (const w of Ad[u]) if (!s.has(w)) { s.add(w); P[w] = u; C[u].push(w); dep[w] = dep[u] + 1; q.push(w); } }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), fit = small && Math.max(...dep) <= 4;
    push(0, ["Đường đi đẹp trên cây", "Good paths in a tree"], ["Đường đẹp có <b>hai đầu mang cùng giá trị</b>, và mọi đỉnh ở giữa <b>không lớn hơn</b> hai đầu. Một đỉnh đứng riêng cũng tính. Đếm tất cả.", "A good path has <b>equal values at both ends</b>, and nothing in between is <b>larger</b>. A single node counts too. Count them all."], {});
    push(1, ["Thử mọi cặp đỉnh?", "Try every pair of nodes?"], [`${f(n)} đỉnh có ${f((n * (n - 1)) / 2)} cặp, mỗi cặp phải <b>đi dọc đường</b> để xem có đỉnh nào lớn hơn. Với 30\u00a0000 đỉnh thì quá lâu.`, `${n === 1 ? "One node has" : `${e(n)} nodes have`} ${e((n * (n - 1)) / 2)} ${n === 2 ? "pair" : "pairs"}, each needing <b>a walk along its path</b> to look for a larger node. With 30,000 nodes that is too slow.`], {});
    push(2, ["Bật đèn từ giá trị nhỏ", "Switch on from the smallest"], ["Bật dần các đỉnh theo giá trị tăng dần. Khi bật xong giá trị v, hai đỉnh <b>cùng nhóm</b> nghĩa là đường nối chúng <b>không có gì lớn hơn v</b>.", "Switch nodes on in order of value. Once v is on, two nodes <b>in the same group</b> have a path between them with <b>nothing above v</b>."], { lines: [0, 1, 2, 3] });
    if (fit) log.forEach((l) => { const a = l.ans - l.o, big = l.cs.filter((c) => c > 1); push(2, [`Bật các đỉnh mang số ${l.v}`, `Switch on the nodes with ${l.v}`], a ? [`Có nhóm chứa <b>${big.join(" và ")} đỉnh</b> mang số ${l.v}. Mỗi cặp trong cùng nhóm là một đường: thêm <b>${a}</b>.`, `${big.length > 1 ? "Groups hold" : "One group holds"} <b>${big.join(" and ")} nodes</b> with ${l.v}. Every pair within a group is a path: <b>${a}</b> more.`] : [l.grp.length > 1 ? `Các đỉnh số ${l.v} ở <b>những nhóm khác nhau</b>, chưa có đường mới.` : `Chỉ có <b>một đỉnh</b> mang số ${l.v}, không có đường mới.`, l.grp.length > 1 ? `The nodes with ${l.v} are in <b>different groups</b>, so no new path.` : `Only <b>one node</b> holds ${l.v}, so no new path.`], { id: l.id, v: l.v, ans: l.ans, calc: big.length === 1 ? [{ t: `${big[0]} × ${big[0] - 1} / 2 = ${a}`, c: "g2" }] : undefined, lines: a ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); });
    else push(2, ["Lần lượt từng giá trị", "One value at a time"], ["Mỗi cạnh chỉ được <b>gộp một lần</b>.", "Each edge is <b>joined once</b>."], { lines: [1, 2, 3, 4, 5] });
    const F = fit ? { id: log.at(-1).id, ans, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], [`${f(n)} đường chỉ gồm một đỉnh, và <b>${f(ans - n)} đường</b> dài hơn.`, `${e(n)} single-node ${n === 1 ? "path" : "paths"}, plus <b>${e(ans - n)} longer ${ans - n === 1 ? "one" : "ones"}</b>.`], F);
    push(3, ["Chi phí", "Cost"], ["Sắp xếp theo giá trị, rồi gộp nhóm <b>gần như O(1)</b> mỗi cạnh.", "Sort by value, then join groups at <b>almost O(1)</b> per edge."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["\"Không có gì lớn hơn v trên đường\" thì <b>thêm dần theo giá trị</b> và dùng <b>union-find</b>.", "\"Nothing larger than v on the way\" means <b>add by value</b> and use <b>union-find</b>."], F);
    return { answer: ans, steps, V, P, C, n, dep, small: fit };
  },

  draw(st, g, { V, P, C, n, dep, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`cây ${n} đỉnh`, `a tree of ${n} ${n === 1 ? "node" : "nodes"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const Z = Array(n); let lf = 0; const go = (v) => { if (!C[v].length) Z[v] = lf++; else { C[v].forEach(go); Z[v] = (Z[C[v][0]] + Z[C[v].at(-1)]) / 2; } }; go(0); const D = Math.max(...dep), u = Math.min(110, (W - 50) / Math.max(1, lf)), x = (v) => W / 2 + (Z[v] - (lf - 1) / 2) * u, H = D > 3 ? 54 : 66, y = (v) => 28 + dep[v] * H, on = (v) => st.id && st.id[v] >= 0, ids = st.id ? [...new Set(st.id.filter((i) => i >= 0))] : [], col = (v) => ["g0", "g1", "g3", "g4", "red", "g2"][ids.indexOf(st.id[v]) % 6]; for (let v = 1; v < n; v++) { const q = on(v) && on(P[v]); g.line("e" + v, x(P[v]), y(P[v]), x(v), y(v), { c: q ? col(v) : "line", w: q ? 5 : 2, layer: 0 }); } for (let v = 0; v < n; v++) { const o = on(v), me = o && V[v] === st.v; g.box("n" + v, x(v), y(v), 42, 38, { t: String(V[v]), size: 19, bold: true, c: o ? col(v) : "line", ink: o ? "bg" : "ink", fill: o ? "solid" : "pane", on: me, r: 19, layer: 1 }); }
    const Y = 28 + D * H + 44; g.text("cap", W / 2, Y, st.id ? ["cùng màu: cùng nhóm, xám: chưa bật", "same color: one group, gray: still off"] : ["mỗi đỉnh mang một giá trị", "each node holds a value"], { size: 14 }); g.text("b", W / 2, Y + 30, st.ans !== undefined ? [`đã đếm: ${st.ans}`, `counted: ${st.ans}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, Y + 48, "");
  },
};
