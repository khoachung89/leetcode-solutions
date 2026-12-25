const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3593, Minimum Increments to Equalize Leaf Paths. Paths can only grow, so aim at the heaviest. At every node, a child branch lighter than its heaviest sibling is fixed by one change, raising that child itself, which lifts every path below it. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [2, 7]], [1, 2, 3, 4, 1, 5, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[0, 4], [0, 1], [1, 2], [1, 3]], [3, 4, 1, 1, 7]] },
    ex1: { name: ["Đã bằng nhau", "Already equal"], input: [4, [[0, 1], [0, 2], [0, 3]], [1, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [n, Array.from({ length: n - 1 }, (_, i) => [Math.floor(i / 2) + (i > 2 ? r(0, 1) : 0), i + 1]).map(([a, b]) => [Math.min(a, b - 1), b]), arr(n, () => r(1, 9))];
  },
  code: [
    ["duyệt cây từ lá lên gốc:", "visit the tree from the leaves up:"],
    ["    nặng[v] = giá[v] + max(nặng của các con)      (đường nặng nhất đi xuống)", "    heavy[v] = cost[v] + max(heavy of its children)      (heaviest way down)"],
    ["với mỗi nút v khác gốc:", "for each node v except the root:"],
    ["    nếu nặng[v] < nặng lớn nhất giữa các anh em:   đếm += 1", "    if heavy[v] < the largest among its siblings:   count += 1"],
    ["return đếm", "return count"],
  ],

  record([n, E, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ad = Array.from({ length: n }, () => []); E.forEach(([a, b]) => { ad[a].push(b); ad[b].push(a); }); const pa = Array(n).fill(-1), od = [0], sn = Array(n).fill(false); sn[0] = true; for (let h = 0; h < od.length; h++) for (const v of ad[od[h]]) if (!sn[v]) { sn[v] = true; pa[v] = od[h]; od.push(v); } const B = [...C], top = Array(n).fill(0), up = Array(n).fill(0), T = []; const kids = Array.from({ length: n }, () => []); od.forEach((v) => { if (pa[v] >= 0) kids[pa[v]].push(v); }); const sb = Array(n).fill(false), ad2 = Array(n).fill(0); let c = 0; for (let h = n - 1; h >= 0; h--) { const u = od[h]; if (kids[u].length) { const m = Math.max(...kids[u].map((v) => B[v])), low = kids[u].filter((v) => B[v] < m); low.forEach((v) => { ad2[v] = m - B[v]; c++; }); B[u] = C[u] + m; if (n <= 14) { sb[u] = true; T.push({ u, m, low, k: kids[u], c, b: B.map((x, i) => (sb[i] || !kids[i].length ? x : null)), ad: [...ad2] }); } } } const answer = c, lb = C.map((x, i) => (kids[i].length ? null : x)), z = Array(n).fill(0);
    push(0, ["Làm mọi đường từ gốc tới lá bằng nhau", "Make every root-to-leaf path equal"], ["Chỉ được <b>tăng</b> giá của nút. Đổi càng <b>ít nút</b> càng tốt.", "You may only <b>raise</b> node costs. Change as <b>few nodes</b> as possible."], { ad: z });
    push(0, answer ? [`Chỉ cần sửa ${num(answer)} nút`, `Changing ${numE(answer)} node${es(answer)} is enough`] : ["Ở đây không cần sửa gì", "Nothing to change here"], [`Mọi đường sẽ cùng bằng <b>${num(B[0])}</b>, đường nặng nhất.`, `Every path then sums to <b>${numE(B[0])}</b>, the heaviest one.`], { ad: ad2 });
    push(1, ["Sửa ở từng lá?", "Fix each leaf?"], ["Được, nhưng tốn: một lần tăng ở nút cha có thể nâng <b>cả nhóm lá</b> bên dưới.", "It works but costs more: one raise at a parent can lift <b>a whole group</b> of leaves."], { ad: z });
    push(1, ["Nhắm tổng cao hơn nữa?", "Aim for an even larger sum?"], ["Không có lợi. Đường nặng nhất đang <b>không phải sửa</b>, nhắm cao hơn thì phải sửa cả nó.", "No use. The heaviest path <b>needs no change</b>; a higher target would touch it too."], { ad: z });
    push(2, ["Nhìn từng nút, từ dưới lên", "Look at each node, bottom up"], ["Ghi dưới mỗi nút <b>đường nặng nhất đi xuống lá</b>, tính cả chính nó.", "Under each node write its <b>heaviest way down to a leaf</b>, itself included."], { ad: z, b: lb, lines: [0, 1] });
    T.slice(0, 12).forEach((t) => push(2, t.k.length === 1 ? [`Nút ${t.u}: chỉ một con`, `Node ${t.u}: a single child`] : [`Nút ${t.u}: so ${t.k.length} nhánh con`, `Node ${t.u}: compare ${t.k.length} branches`], t.low.length ? [`Nặng nhất là ${num(t.m)}. Nâng ${t.low.map((v) => `nút ${v} thêm <b>${num(t.ad[v])}</b>`).join(", ")}. Đã sửa ${t.c}.`, `The heaviest is ${numE(t.m)}. Raise ${t.low.map((v) => `node ${v} by <b>${numE(t.ad[v])}</b>`).join(", ")}. Changed: ${t.c}.`] : [`Không nhánh nào nhẹ hơn. Đã sửa ${t.c}.`, `No branch is lighter. Changed: ${t.c}.`], { ad: t.ad, b: t.b, u: t.u, k: t.k, low: t.low, lines: [0, 1, 2, 3] }));
    end([`Sửa ít nhất <b>${num(answer)}</b> nút.`, `At least <b>${numE(answer)}</b> node${es(answer)}.`], ["Mỗi nút thăm một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Cân bằng trên cây? Mỗi nhánh nhẹ chỉ cần <b>một lần nâng ở đỉnh nhánh</b>.", "Balancing a tree? Each light branch needs <b>one raise at its top</b>."], { ad: ad2, b: n <= 14 ? B : undefined, lines: [4] });
    return { answer, steps, n, pa, C };
  },

  draw(st, g, { n, pa, C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const big = Math.max(...C) > 999; tree("t", pa, (i) => (i === st.u ? "g3!" : st.low && st.low.includes(i) ? "g1!" : st.k && st.k.includes(i) ? "g2!" : st.ad[i] ? "g1" : ""), { t: (i) => C[i], r: big ? 22 : 17, gap: 58, dy: 66, size: big ? 7 : 16, e: (i) => (st.k && st.k.includes(i) ? (st.low.includes(i) ? "g1!" : "g2!") : ""), sub: st.b || st.ad.some((x) => x) ? (i) => (st.ad[i] ? (st.b && st.b[i] != null && !big ? `${st.b[i]} + ${st.ad[i]}` : `+${st.ad[i]}`) : st.b && st.b[i] != null ? String(st.b[i]) : "") : undefined }); note("n", st.b ? ["trong vòng: giá; bên dưới: đường nặng nhất", "inside: cost; below: heaviest way down"] : ["trong vòng: giá; cam: nút được nâng", "inside: cost; orange: raised"], { size: 13 }); }
    if (st.done) ans([`${answer} nút`, `${answer} node${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
