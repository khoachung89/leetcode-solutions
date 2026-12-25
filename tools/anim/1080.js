const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1080, Insufficient Nodes in Root to Leaf Paths. Sums travel down from the root, verdicts travel back up from the leaves: a node stays exactly when at least one of its children stays. Viewers play, pause, step or scrub, switch language, change speed and try random small trees with a limit.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -4, 6, 9, 2, null, -8, null, null, -1, 4], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 8, 11, null, 17, 4, 7, 1, null, null, 5, 3], 22] },
    ex1: { name: ["Xoá hết", "Everything goes"], input: [[1, 2, 3], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), out = [r(-5, 9)]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(r(-5, 9)); k++; open++; } } } return [out, r(-3, 14)];
  },
  code: [
    ["giữ(nút, tổng phía trên):", "keep(node, sum above):"],
    ["    tổng = tổng phía trên + giá trị nút", "    sum = sum above + node value"],
    ["    là lá:     giữ khi tổng ≥ ngưỡng", "    a leaf:     keep when sum ≥ limit"],
    ["    con nào không được giữ:     cắt con đó", "    a child that is not kept:     cut it off"],
    ["    giữ khi còn ít nhất một con", "    keep when at least one child is left"],
    ["trả về gốc nếu giữ(gốc, 0),     không thì cây rỗng", "return the root if keep(root, 0),     otherwise an empty tree"],
  ],

  record([L, lim]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, T = [], K = Array(n).fill(false); N.forEach((t, i) => { T[i] = (t.p < 0 ? 0 : T[t.p]) + t.v; }); const lf = (i) => N[i].l < 0 && N[i].r < 0; for (let i = n - 1; i >= 0; i--) K[i] = lf(i) ? T[i] >= lim : (N[i].l >= 0 && K[N[i].l]) || (N[i].r >= 0 && K[N[i].r]); const answer = []; if (K[0]) { const q = [0]; while (q.length) { const u = q.shift(); if (u < 0 || !K[u]) { answer.push(null); continue; } answer.push(N[u].v); q.push(N[u].l, N[u].r); } while (answer.at(-1) === null) answer.pop(); }
    const post = [], s2 = [[0, 0]]; while (s2.length) { const [u, z] = s2.pop(); if (z) { if (!lf(u)) post.push(u); continue; } s2.push([u, 1]); if (N[u].r >= 0) s2.push([N[u].r, 0]); if (N[u].l >= 0) s2.push([N[u].l, 0]); } const sm = n <= 13 && D <= 5, nl = N.filter((_, i) => lf(i)).length, gl = N.filter((_, i) => lf(i) && K[i]).length, kp = K.filter(Boolean).length, w1 = N.findIndex((t, i) => T[i] < lim && K[i]), w2 = N.findIndex((t, i) => T[i] >= lim && !K[i]), all = N.map((_, i) => i), lv = all.filter(lf);
    push(0, [`Giữ những nút có đường đạt ${num(lim)}`, `Keep nodes on a path that reaches ${numE(lim)}`], [`Nút bị xoá khi <b>mọi</b> đường gốc tới lá qua nó đều có tổng nhỏ hơn ${num(lim)}.`, `A node goes when <b>every</b> root-to-leaf path through it sums to less than ${numE(lim)}.`], { v: [] });
    push(0, [`Còn lại ${num(kp)} / ${num(n)} nút`, `${numE(kp)} of ${numE(n)} node${es(n)} stay`], kp ? ["Trả về cây còn lại.", "Return the remaining tree."] : ["Cây rỗng.", "An empty tree."], { v: all });
    push(1, [`Xoá nút khi tổng tới nó dưới ${num(lim)}?`, `Delete when the sum so far is under ${numE(lim)}?`], sm && w1 >= 0 ? [`<b>Sai</b>: tới nút ${num(N[w1].v)} tổng mới là ${num(T[w1])}, nhưng phía dưới có lá đưa tổng lên đủ.`, `<b>Wrong</b>: at node ${numE(N[w1].v)} the sum is only ${numE(T[w1])}, yet a leaf below lifts it high enough.`] : sm && w2 >= 0 ? [`<b>Sai</b>: tới nút ${num(N[w2].v)} tổng là ${num(T[w2])}, nhưng xuống tới lá thì không đủ nữa.`, `<b>Wrong</b>: at node ${numE(N[w2].v)} the sum is ${numE(T[w2])}, but down at the leaves it is too low.`] : ["Giá trị có thể âm hoặc dương, nên tổng giữa đường chưa nói gì. Chỉ <b>tổng tại lá</b> mới quyết định.", "Values may be negative or positive, so a halfway sum proves nothing. Only the <b>sum at a leaf</b> decides."], { v: [], t: 1, w: w1 >= 0 ? w1 : w2 });
    push(2, ["Tổng đi xuống", "Sums go down"], ["Số nhỏ dưới mỗi nút là tổng từ gốc tới đó.", "The small number under a node is the sum from the root to it."], { v: [], t: 1, lines: [0, 1] });
    push(2, [`Lá: ${num(gl)} đủ, ${num(nl - gl)} không đủ`, `Leaves: ${numE(gl)} reach it, ${numE(nl - gl)} do not`], [`Lá là cuối đường, nên so thẳng tổng với <b>${num(lim)}</b>.`, `A leaf ends the path, so compare its sum with <b>${numE(lim)}</b>.`], { v: lv, t: 1, lines: [2] });
    if (sm) post.forEach((u, z) => { const ch = [N[u].l, N[u].r].filter((x) => x >= 0), g = ch.filter((x) => K[x]); push(2, K[u] ? [`Nút ${num(N[u].v)}: giữ`, `Node ${numE(N[u].v)}: stays`] : [`Nút ${num(N[u].v)}: xoá`, `Node ${numE(N[u].v)}: goes`], K[u] ? [`Còn con ${g.map((x) => num(N[x].v)).join(" và ")}, tức là có một đường đủ tổng.`, `Child ${g.map((x) => numE(N[x].v)).join(" and ")} stays, so some path is good enough.`] : [ch.length === 1 ? "Con duy nhất đã bị xoá. Chỗ trống bên kia <b>không phải là một đường</b>, không cứu được nó." : "Cả hai con đều bị xoá.", ch.length === 1 ? "Its only child is gone. The empty side <b>is not a path</b> and cannot save it." : "Both children are gone."], { v: [...lv, ...post.slice(0, z + 1)], t: 1, u, lines: [3, 4] }); }); else push(2, ["Quyết định đi ngược lên", "Verdicts go up"], ["Giữ khi còn ít nhất một con.", "Keep when a child is left."], { v: all, t: 1, lines: [3, 4] });
    end([kp ? (answer.length <= 14 ? `<b>[${answer.map((x) => (x === null ? "null" : num(x))).join(", ")}]</b>` : `Còn <b>${num(kp)}</b> nút.`) : "Cây rỗng: <b>[]</b>.", kp ? (answer.length <= 14 ? `<b>[${answer.map((x) => (x === null ? "null" : numE(x))).join(", ")}]</b>` : `<b>${numE(kp)}</b> nodes stay.`) : "An empty tree: <b>[]</b>."], ["Mỗi nút thăm một lần: <b>O(n)</b>.", "Each node is visited once: <b>O(n)</b>."], ["Thông tin <b>đi xuống</b> (tổng), quyết định <b>đi lên</b> (giữ hay xoá): duyệt con trước, cha sau.", "Facts <b>go down</b> (the sum), verdicts <b>go up</b> (keep or cut): children first, then the parent."], { v: all });
    return { answer, steps, N: sm ? N : [], rk, T, K, n, D, sm, kp, answer };
  },

  draw(st, g, { N, rk, T, K, n, D, sm, kp }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const mn = (v) => String(v).replace("-", "−"), cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11.5, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 64, dn = new Set(st.v); N.forEach((t, i) => { if (t.p >= 0) { const c = dn.has(i); g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: c ? (K[i] ? "g2" : "red") : "soft", w: c && K[i] ? 3 : 1.6, dash: c && !K[i] }); } }); N.forEach((t, i) => { const c = dn.has(i), o = st.u === i || (st.part === 1 && st.w === i); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: mn(t.v), size: Math.max(11, Math.min(15, r)), bold: true, r, c: c ? (K[i] ? "g2" : "red") : o ? "red" : "g0", fill: c && !K[i] ? "pane" : "tint", dash: c && !K[i], on: o }); if (st.t) { g.box("s" + i, X(rk[i]), Y(t.d) + r + 10, Math.min(cw, 9 + mn(T[i]).length * 7), 15, { t: mn(T[i]), size: 12, bold: true, r: 4, c: "line", ink: c ? (K[i] ? "g2" : "red") : "g1", fill: "pane" }); } }); y = Y(D - 1) + r + 24; }
    if (st.done) ans([`còn ${kp} nút`, `${kp} node${kp === 1 ? "" : "s"} left`]);
    g.text("floor", 0, y, "");
  },
};
