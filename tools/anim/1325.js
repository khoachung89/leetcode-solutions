const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1325, Delete Leaves With a Given Value. Look at the children first and the parent afterwards. By the time a node is reached its subtrees are already trimmed, so it is clear at once whether it has become a leaf. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 2, 5, null, 2, 2], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2, null, 2, 4], 2] },
    ex1: { name: ["Xóa sạch cả cây", "The whole tree goes"], input: [[1, 1, 1], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), out = [r(1, 3)]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 2) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(r(1, 3)); k++; open++; } } } return [out, r(1, 3)];
  },
  code: [
    ["xét(nút):     nút rỗng     →     trả về rỗng", "trim(node):     no node     →     return nothing"],
    ["    con trái = xét(con trái),     con phải = xét(con phải)          (con trước)", "    left = trim(left),     right = trim(right)          (children first)"],
    ["    không còn con nào và giá trị = target     →     trả về rỗng          (xóa)", "    no children left and value = target     →     return nothing          (delete)"],
    ["    trả về nút          (giữ)", "    return the node          (keep)"],
  ],

  record([L, tg]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = L.length ? [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }] : [], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = n ? 0 : -1; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(0, ...N.map((t) => t.d)) + 1, sm = n <= 13 && D <= 6, po = []; { const s = [0]; while (s.length) { const u = s.pop(); po.push(u); if (N[u].l >= 0) s.push(N[u].l); if (N[u].r >= 0) s.push(N[u].r); } po.reverse(); } const X = Array(n).fill(false), T = [], al = (i) => i >= 0 && !X[i]; po.forEach((u) => { const lf = !al(N[u].l) && !al(N[u].r), was = N[u].l < 0 && N[u].r < 0; X[u] = lf && N[u].v === tg; if (sm) T.push({ u, lf, was, x: X[u], X: [...X] }); }); const answer = []; if (n && !X[0]) { const q = [0]; while (q.length) { const u = q.shift(); if (u < 0) { answer.push(null); continue; } answer.push(N[u].v); q.push(al(N[u].l) ? N[u].l : -1, al(N[u].r) ? N[u].r : -1); } while (answer[answer.length - 1] === null) answer.pop(); } const gone = X.filter(Boolean).length, f1 = N.map((t) => t.l < 0 && t.r < 0 && t.v === tg), n1 = f1.filter(Boolean).length;
    push(0, [`Xóa mọi lá mang số ${num(tg)}`, `Delete every leaf holding ${numE(tg)}`], ["Lá là nút không có con. Xóa xong, nút cha có thể <b>thành lá mới</b> cũng mang số đó: phải xóa tiếp, cho tới khi hết.", "A leaf has no children. After deleting, a parent may <b>become a new leaf</b> with the same value: it goes too, until none is left."], { X: Array(n).fill(false) });
    push(0, answer.length ? [`Xóa ${num(gone)} nút`, `${numE(gone)} node${es(gone)} deleted`] : ["Cả cây bị xóa", "The whole tree is deleted"], [answer.length ? "Phần còn lại không có lá nào như vậy." : "Kết quả là cây rỗng.", answer.length ? "What remains has no such leaf." : "The result is an empty tree."], { X: [...X], fin: 1 });
    push(1, ["Quét một lượt, xóa các lá đó?", "One sweep deleting those leaves?"], n1 < gone ? [`Mới xóa được ${num(n1)} trong ${num(gone)} nút. Quét lại nhiều lần thì một cây dài toàn số đó sẽ tốn <b>n lượt</b>.`, `That deletes only ${numE(n1)} of ${numE(gone)}. Sweeping again and again takes <b>n rounds</b> on one long chain of them.`] : ["Có khi chưa đủ, vì xóa xong lại <b>có lá mới</b>. Quét lại nhiều lần thì chậm.", "Often not enough, since deleting <b>creates new leaves</b>. Sweeping again and again is slow."], { X: f1, fin: 1 });
    push(2, ["Con trước, cha sau", "Children first, parent afterwards"], ["Tới lượt cha thì các con <b>đã được xét xong</b>, nên biết ngay cha có thành lá hay không. Mỗi nút chỉ xét một lần.", "When the parent's turn comes its children are <b>already settled</b>, so we know at once whether it is a leaf. Each node is looked at once."], { X: Array(n).fill(false), lines: [0, 1] });
    if (sm) T.forEach((t, z) => { const v = N[t.u].v; push(2, t.x ? [`Nút ${v}: xóa`, `Node ${v}: delete`] : [`Nút ${v}: giữ`, `Node ${v}: keep`], t.x ? [t.was ? "Là lá và mang đúng số cần xóa." : "Các con đã bị xóa hết nên nó <b>vừa thành lá</b>, và mang đúng số đó.", t.was ? "A leaf with the unwanted value." : "Its children are gone, so it <b>has just become a leaf</b> with that value."] : v !== tg ? [`${v} không phải ${tg}.`, `${v} is not ${tg}.`] : ["Vẫn còn con, chưa phải lá.", "It still has a child, so it is not a leaf."], { X: t.X, u: t.u, k: z + 1, lines: t.x ? [2] : [3] }); }); else push(2, ["Đi từ dưới lên", "Go from the bottom up"], ["Mỗi nút một phép kiểm tra.", "One check per node."], { X: [], lines: [1, 2, 3] });
    end(answer.length ? [`Còn lại <b>${num(n - gone)}</b> nút.`, `<b>${numE(n - gone)}</b> node${es(n - gone)} left.`] : ["Cây rỗng.", "An empty tree."], ["Mỗi nút xét một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Quyết định của cha phụ thuộc các con? Duyệt <b>từ dưới lên</b> (hậu thứ tự).", "The parent's fate depends on the children? Go <b>bottom up</b> (postorder)."], { X: [...X], fin: 1, k: n, lines: [3] });
    return { answer, steps, N: sm ? N : [], rk, od: sm ? po : [], tg, n, D, sm, left: num(n - gone), leftE: numE(n - gone), em: answer.length === 0, answer };
  },

  draw(st, g, { N, rk, od, tg, n, D, sm, left, leftE, em }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 52, dn = new Set(od.slice(0, st.k || 0)); N.forEach((t, i) => { if (t.p >= 0) { const x = st.X[i]; g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: x ? "line" : "soft", w: x ? 1.4 : 2.2, dash: x }); } }); N.forEach((t, i) => { const x = st.X[i], cur = st.u === i; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: 16, bold: !x, r, c: x ? "red" : cur ? "g1" : dn.has(i) || st.fin ? "g2" : t.v === tg ? "g3" : "g0", fill: x ? "none" : "tint", dash: x, on: cur }); }); y = Y(D - 1) + r + 10; if (!st.done) note("lg", [`tím: mang số ${tg}, chưa xét`, `purple: holds ${tg}, not checked yet`], { size: 13 }); }
    if (st.done) ans(em ? ["cây rỗng", "empty tree"] : [`còn ${left} nút`, `${leftE} left`]);
    g.text("floor", 0, y, "");
  },
};
