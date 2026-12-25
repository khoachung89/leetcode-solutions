const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1530, Number of Good Leaf Nodes Pairs. The path between two leaves turns exactly once. Let each node hand up how far below it its leaves are; where the left list and the right list meet, count the pairs with a small enough sum. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, null, 6, null, null, 7, 8], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, null, 4], 3] },
    ex1: { name: ["Cây đầy đủ", "A full tree"], input: [[1, 2, 3, 4, 5, 6, 7], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 11), v = arr(n, () => r(1, 9)), out = [v[0]]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(v[k++]); open++; } } } return [out, r(1, 6)];
  },
  code: [
    ["dfs(nút) trả về:   các lá bên dưới cách nút bao xa", "dfs(node) returns:   how far below it each leaf is"],
    ["    là lá:   trả về [0]", "    a leaf:   return [0]"],
    ["    trái = dfs(con trái) + 1 cho mỗi lá", "    left = dfs(left child),   + 1 for each leaf"],
    ["    phải = dfs(con phải) + 1 cho mỗi lá", "    right = dfs(right child),   + 1 for each leaf"],
    ["    mỗi cặp a trong trái, b trong phải có a + b ≤ distance:   đếm + 1", "    each a in left, b in right with a + b ≤ distance:   count + 1"],
    ["    trả về trái và phải gộp lại", "    return left and right put together"],
    ["trả về đếm", "return count"],
  ],

  record([L, dist]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, po = [], s2 = [0]; while (s2.length) { const u = s2.pop(); po.push(u); if (N[u].l >= 0) s2.push(N[u].l); if (N[u].r >= 0) s2.push(N[u].r); } po.reverse();
    const lf = N.map((t) => t.l < 0 && t.r < 0), nl = lf.filter(Boolean).length, H = N.map(() => []), sm = n <= 12 && D <= 6, T = []; let answer = 0; po.forEach((u) => { if (lf[u]) { H[u] = [[u, 0]]; return; } const up = (k) => (k < 0 ? [] : H[k].map(([x, d]) => [x, d + 1]).filter(([, d]) => d <= dist)), a = up(N[u].l), b = up(N[u].r); let got = 0; a.forEach(([, p]) => b.forEach(([, q]) => { if (p + q <= dist) got++; })); answer += got; H[u] = a.concat(b); if (sm) T.push({ u, a, b, got, sum: answer }); }); const tot = (nl * (nl - 1)) / 2, ds = (X) => X.map(([, d]) => d).join(", "), all = T.map((t) => t.u);
    push(0, ["Cặp lá ở gần nhau", "Pairs of leaves close together"], [`Hai lá là <b>cặp tốt</b> khi đường đi giữa chúng dài không quá <b>${dist}</b> cạnh. Có mấy cặp?`, `Two leaves form a <b>good pair</b> when the path between them has at most <b>${dist}</b> edge${es(dist)}. How many pairs?`], { k: 0 });
    push(0, [`Có ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], nl < 2 ? ["Cây chỉ có một lá nên không có cặp nào.", "There is only one leaf, so no pair."] : [`Trong ${num(tot)} cặp lá có thể chọn.`, `Out of ${numE(tot)} possible pair${es(tot)} of leaves.`], { k: 0, lf: 1 });
    push(1, ["Thử từng cặp lá?", "Try every pair of leaves?"], ["Mỗi cặp lại phải lần ngược lên tìm chỗ gặp. Cây 512 lá đã có <b>130.816</b> cặp.", "Each pair must climb to find where they meet. With 512 leaves there are already <b>130,816</b> pairs."], { k: 0, lf: 1 });
    push(2, ["Đường đi chỉ rẽ một lần", "The path turns only once"], ["Hai lá gặp nhau ở đúng <b>một nút</b>: một lá bên trái nó, một lá bên phải. Vậy mỗi nút chỉ cần biết các lá bên dưới <b>cách mình bao xa</b>.", "Two leaves meet at exactly <b>one node</b>: one leaf on its left, one on its right. So a node only needs to know <b>how far</b> the leaves below it are."], { k: 1, lf: 1, lines: [0, 1] });
    if (sm) T.forEach((t, z) => { const two = t.a.length && t.b.length, one = N[t.u].l < 0 || N[t.u].r < 0; push(2, one ? [`Nút ${N[t.u].v}: chỉ có một con`, `Node ${N[t.u].v}: only one child`] : [`Nút ${N[t.u].v}: thêm ${t.got} cặp`, `Node ${N[t.u].v}: ${t.got} more pair${es(t.got)}`], one ? [H[t.u].length ? "Không có cặp nào rẽ ở đây. Mỗi lá <b>xa thêm 1</b>." : "Các lá bên dưới đã quá xa, bỏ hết.", H[t.u].length ? "No pair turns here. Each leaf is <b>1 farther</b>." : "The leaves below are too far now, drop them."] : two ? [`Trái cách <b>${ds(t.a)}</b>, phải cách <b>${ds(t.b)}</b>. Có ${t.got} cặp cộng lại không quá ${dist}.`, `Left at <b>${ds(t.a)}</b>, right at <b>${ds(t.b)}</b>. ${t.got} pair${t.got === 1 ? " adds" : "s add"} up to at most ${dist}.`] : ["Có một bên toàn lá quá xa nên không ghép được.", "On one side every leaf is too far, so nothing pairs up."], { k: z + 2, u: t.u, a: t.a.map((x) => x[0]), b: t.b.map((x) => x[0]), sum: t.sum, lines: two && !one ? [2, 3, 4, 5] : [2, 3, 5] }); }); else push(2, ["Đi từ dưới lên", "Work from the bottom up"], ["Mỗi nút gộp danh sách của hai con.", "Each node merges the lists of its children."], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> cặp.`, `<b>${numE(answer)}</b> pair${es(answer)}.`], ["Chỉ cần đếm có mấy lá ở mỗi khoảng cách (tối đa 10): <b>O(n · distance²)</b>.", "It is enough to count leaves per distance (at most 10): <b>O(n · distance²)</b>."], ["Đường đi trong cây? Đếm nó ở <b>nút nó rẽ</b>, mỗi đường được đếm đúng một lần.", "Paths in a tree? Count each at the <b>node where it turns</b>, so it is counted exactly once."], { k: 99, lines: [6] });
    return { answer, steps, N: sm ? N : [], H: sm ? H.map((h) => h.map((x) => x[1])) : [], lf: sm ? lf : [], all, rk, n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, H, lf, all, rk, n, D, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11, Math.min(15, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 58, dn = new Set(all.slice(0, Math.max(0, st.k - 1))), A = new Set(st.a || []), B = new Set(st.b || []), on = N.map(() => ""); const mark = (s, c) => s.forEach((x) => { for (let q = x; q !== st.u && q >= 0; q = N[q].p) on[q] = c; }); mark(A, "g0"); mark(B, "g1"); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: on[i] || "soft", w: on[i] ? 4 : 1.8 }); }); N.forEach((t, i) => { const cur = st.u === i, tone = cur ? "g3" : on[i] && lf[i] ? on[i] : lf[i] && (st.lf || st.k) ? "g2" : "line"; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(15, r + 2), bold: true, r, c: tone, fill: tone === "line" ? "pane" : "tint", on: cur || !!(on[i] && lf[i]) }); const has = st.k && (lf[i] || dn.has(i)); if (has) { const q = H[i].slice().sort((a, b) => a - b).join(" ") || "–"; g.box("s" + i, X(rk[i]), Y(t.d) + r + 12, q.length * 7.2 + 9, 18, { t: q, size: 13, bold: true, r: 5, c: cur ? "g3" : "soft", fill: "solid", layer: 2 }); } }); y = Y(D - 1) + r + 26; if (st.k) note("lg", ["dưới mỗi nút: các lá cách nó bao xa", "below each node: how far its leaves are"], { size: 13, c: "soft" }); if (st.sum != null) chips("sc", [g.t(["số cặp: ", "pairs: "]) + st.sum], () => "g2", { size: 15.5, h: 32 }); }
    if (st.done) ans([`${out} cặp`, outE]);
    g.text("floor", 0, y, "");
  },
};
