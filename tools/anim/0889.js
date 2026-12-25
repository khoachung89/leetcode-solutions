const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 889, Construct Binary Tree from Preorder and Postorder Traversal. The second value of the preorder is the root of the left subtree, and in the postorder a root always comes last in its block. Its place there tells how long the left block is. Viewers play, pause, step or scrub, switch language, change speed and try random two orders of a small tree.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 6, 5, 3, 7, 1], [6, 2, 3, 1, 7, 5, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4, 5, 3, 6, 7], [4, 5, 2, 6, 7, 3, 1]] },
    ex1: { name: ["Một chuỗi dài", "A single chain"], input: [[1, 2, 3, 4], [4, 3, 2, 1]] },
  },
  expected: (c) => (c.output && c.output["$check"] ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), vs = arr(n, () => 0).map((_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [vs[i], vs[j]] = [vs[j], vs[i]]; } const A = [], B = [], go = (a, b) => { if (a >= b) return; A.push(vs[a]); const l = r(0, b - a - 1); go(a + 1, a + 1 + l); go(a + 1 + l, b); B.push(vs[a]); }; go(0, n); return [A, B];
  },
  code: [
    ["dựng(khối trước, khối sau):", "build(pre block, post block):"],
    ["    khối rỗng:     không có cây", "    empty block:     no tree"],
    ["    gốc = số đầu của khối trước,     chỉ một số thì xong", "    root = first of the pre block,     a single value: done"],
    ["    q = số thứ hai của khối trước:     gốc của cây trái", "    q = second of the pre block:     root of the left subtree"],
    ["    trong khối sau,     cây trái chạy từ đầu tới q", "    in the post block,     the left subtree runs from the start to q"],
    ["    dựng(phần trái của hai khối),     dựng(phần phải của hai khối)", "    build(left parts of both),     build(right parts of both)"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ps = new Map(B.map((v, i) => [v, i])), N = [], S = [], go = (a, b, s, p, d) => { if (!s) return -1; const id = N.length; N.push({ v: A[a], p, d, l: -1, r: -1 }); const l = s > 1 ? ps.get(A[a + 1]) - b + 1 : 0; if (n <= 11) S.push({ a, b, s, l }); N[id].l = go(a + 1, b, l, id, d + 1); N[id].r = go(a + 1 + l, b + l, s - 1 - l, id, d + 1); return id; }; go(0, 0, n, -1, 0); const io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const pst = (i, o) => { if (i < 0) return o; pst(N[i].l, o); pst(N[i].r, o); o.push(N[i].v); return o; }, answer = [], q = [0]; for (let i = 0; i < q.length; i++) { answer.push(q[i] < 0 ? null : N[q[i]].v); if (q[i] >= 0) q.push(N[q[i]].l, N[q[i]].r); } while (answer.at(-1) === null) answer.pop(); if (n <= 2000 && (pst(0, []).join() !== B.join() || N.map((t) => t.v).join() !== A.join())) throw new Error("orders"); const D = Math.max(...N.map((t) => t.d)) + 1, sm = n <= 10 && D <= 7, on = N.filter((t) => (t.l < 0) !== (t.r < 0)).length;
    push(0, ["Dựng lại cây từ hai thứ tự duyệt", "Rebuild a tree from two orders"], ["<b>Duyệt trước</b>: gốc, cả cây trái, cả cây phải. <b>Duyệt sau</b>: cả cây trái, cả cây phải, gốc. Tìm một cây cho đúng hai hàng này.", "<b>Preorder</b>: root, whole left subtree, whole right one. <b>Postorder</b>: whole left, whole right, root. Find a tree that gives both rows."], { k: 0 });
    push(0, ["Đây là một cây khớp", "Here is a matching tree"], [on ? "Nút chỉ có một con thì con đó để bên nào cũng được, nên có nhiều đáp án." : "Nút nào cũng có 0 hoặc 2 con, nên chỉ có một đáp án.", on ? "A node with a single child may have it on either side, so there are several answers." : "Every node has 0 or 2 children, so this is the only answer."], { k: n });
    push(1, ["Thử mọi chỗ cắt trái phải?", "Try every split into left and right?"], ["Ở mỗi gốc lại thử mọi kích thước cây trái thì bùng nổ rất nhanh. Phải có cách <b>biết ngay</b> cây trái dài bao nhiêu.", "Trying every left size at every root explodes quickly. We need to <b>know at once</b> how long the left part is."], { k: 0 });
    push(2, ["Số thứ hai là manh mối", "The second value is the clue"], ["Trong hàng duyệt trước, ngay sau gốc là <b>gốc của cây trái</b>. Trong hàng duyệt sau, gốc đó <b>đứng cuối khối của nó</b>. Vậy tìm thấy nó là biết khối trái kết thúc ở đâu.", "In the preorder, right after the root comes <b>the root of the left subtree</b>. In the postorder that root <b>stands last in its block</b>. Find it and you know where the left block ends."], { k: 0, lines: [0] });
    if (sm) S.forEach((t, k) => { const v = A[t.a], w = A[t.a + 1], rs = t.s - 1 - t.l; push(2, t.s === 1 ? [`Khối chỉ có ${v}: nút lá`, `Block of just ${v}: a leaf`] : [`Gốc ${v}, cây trái ${t.l} nút`, `Root ${v}, left subtree of ${t.l}`], t.s === 1 ? ["Không còn gì để chia.", "Nothing left to split."] : [`Kế sau ${v} là <b>${w}</b>. Ở hàng dưới, ${w} đứng thứ ${t.l} trong khối, nên cây trái có <b>${t.l}</b> nút, cây phải ${rs ? `có <b>${rs}</b>` : "rỗng"}.`, `After ${v} comes <b>${w}</b>. In the lower row ${w} is number ${t.l} of the block, so the left has <b>${t.l}</b> node${es(t.l)}, the right ${rs ? `has <b>${rs}</b>` : "is empty"}.`], { k: k + 1, u: k, t, lines: t.s === 1 ? [2] : [2, 3, 4, 5] }); }); else push(2, ["Chia khối cho tới khi hết", "Split blocks until none remain"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([sm ? `Cây đã dựng xong, gốc là <b>${A[0]}</b>.` : `Đã dựng <b>${num(n)}</b> nút.`, sm ? `The tree is built, its root is <b>${A[0]}</b>.` : `All <b>${numE(n)}</b> nodes are built.`], ["Bảng băm cho vị trí, mỗi nút O(1): <b>O(n)</b>.", "A hash table for positions, O(1) per node: <b>O(n)</b>."], ["Tìm <b>một phần tử đánh dấu ranh giới</b> trong cả hai dãy, rồi chia để trị.", "Find <b>one item that marks the border</b> in both rows, then divide and conquer."], { k: n });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], N: sm ? N : [], rk, n, D, sm, answer };
  },

  draw(st, g, { A, B, N, rk, n, D, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const sw = 54, u = Math.min(36, (W - sw - 10) / n), x0 = sw + (W - sw - 10 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, t = st.t; [[A, "a", ["trước", "pre"], (i) => i === t.a ? "s" : i > t.a && i <= t.a + t.l ? "l" : i > t.a + t.l && i < t.a + t.s ? "r" : ""], [B, "b", ["sau", "post"], (i) => i === t.b + t.s - 1 ? "s" : i >= t.b && i < t.b + t.l ? "l" : i >= t.b + t.l && i < t.b + t.s - 1 ? "r" : ""]].forEach(([L, k, nm, f], z) => { const cy = y + 16 + z * 36; g.text(k + "l", x0 - 8, cy, nm, { size: 13, c: "soft", a: "end" }); L.forEach((v, i) => { const q = t ? f(i) : "", hk = t && t.s > 1 && v === A[t.a + 1]; g.box(k + i, X(i), cy, u - 4, 29, { t: String(v), size: 14.5, bold: true, r: 6, c: !t ? "soft" : q === "s" ? "g2" : q === "l" ? "g0" : q === "r" ? "g1" : "line", ink: t && !q ? "soft" : undefined, fill: q || !t ? "tint" : "pane", on: !!hk }); }); }); const cw = Math.min(40, (W - 24) / n), XT = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11, Math.min(15, cw / 2 - 1)), y0 = y + 84 + r, dy = D > 5 ? 38 : 44, Y = (d) => y0 + d * dy; N.forEach((q, i) => { if (q.p >= 0) g.line("e" + i, XT(rk[q.p]), Y(q.d - 1), XT(rk[i]), Y(q.d), { c: i < st.k ? "soft" : "line", w: i < st.k ? 2 : 1.2, dash: i >= st.k }); }); N.forEach((q, i) => g.box("n" + i, XT(rk[i]), Y(q.d), 2 * r, 2 * r, { t: i < st.k ? String(q.v) : "", size: Math.max(11, r - 1), bold: true, r, c: i < st.k ? "g2" : "line", fill: i < st.k ? "tint" : "pane", dash: i >= st.k, on: st.u === i })); y = Y(D - 1) + r + 8; if (t) note("lg", ["xanh dương: cây trái, cam: cây phải", "blue: left subtree, orange: right subtree"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`dựng xong ${n} nút`, `${n} node${n === 1 ? "" : "s"} built`]);
    g.text("floor", 0, y, "");
  },
};
