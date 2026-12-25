const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 814, Binary Tree Pruning. Whether a node stays depends on everything below it, so treat both children first. After that the question is local: a 0 with no children left has no 1 below and goes as well. Viewers play, pause, step or scrub, switch language, change speed and try random small trees of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 0, 0, 0, 1, null, null, 0, null, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, null, 0, 0, 1]] },
    ex1: { name: ["Cắt sạch cả cây", "The whole tree goes"], input: [[0, 0, 0, null, null, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10), v = () => (r(0, 2) ? 0 : 1), out = [v()]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { k++; out.push(v()); open++; } } } return [out];
  },
  code: [
    ["tỉa(nút):", "prune(node):"],
    ["    nút rỗng: trả về rỗng", "    empty node: return empty"],
    ["    con trái = tỉa(con trái),     con phải = tỉa(con phải)", "    left = prune(left),     right = prune(right)"],
    ["    nút là 0 và không còn con nào:     trả về rỗng (bị cắt)", "    node is 0 and has no child left:     return empty (cut)"],
    ["    ngược lại: trả về nút này", "    otherwise: return this node"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, od = [], kp = Array(n).fill(true), S = [], s0 = [[0, 0]], sm = n <= 12 && D <= 6; while (s0.length) { const [u, f] = s0.pop(); if (u < 0) continue; if (!f) { s0.push([u, 1], [N[u].r, 0], [N[u].l, 0]); continue; } od.push(u); const a = N[u].l >= 0 && kp[N[u].l], b = N[u].r >= 0 && kp[N[u].r]; if (N[u].v === 0 && !a && !b) kp[u] = false; if (sm) S.push({ u, lf: N[u].l < 0 && N[u].r < 0, ch: (a ? 1 : 0) + (b ? 1 : 0), kp: [...kp] }); } const answer = [], qq = [0]; while (qq.length) { const u = qq.shift(); if (u < 0 || !kp[u]) { answer.push(null); continue; } answer.push(N[u].v); qq.push(N[u].l, N[u].r); } while (answer.length && answer.at(-1) === null) answer.pop(); const all = Array(n).fill(true), cut = kp.filter((x) => !x).length, l1 = N.filter((t) => t.v === 0 && t.l < 0 && t.r < 0).length, l1k = N.map((t) => !(t.v === 0 && t.l < 0 && t.r < 0));
    push(0, ["Cắt mọi cây con không có số 1", "Cut every subtree without a 1"], ["Mỗi nút là 0 hoặc 1. Cây con nào <b>không chứa số 1 nào</b> thì cắt bỏ. Cây còn lại ra sao?", "Each node is 0 or 1. Every subtree <b>without any 1</b> is cut off. What remains?"], { k: 0, kp: all });
    push(0, cut === n ? ["Không còn gì", "Nothing remains"] : [`Cắt ${num(cut)} nút, còn ${num(n - cut)}`, `${numE(cut)} cut, ${numE(n - cut)} remain`], [cut === n ? "Cả cây không có số 1 nào." : cut ? "Nút 0 nào có số 1 ở phía dưới thì vẫn được giữ." : "Cây con nào cũng có số 1.", cut === n ? "The tree has no 1 at all." : cut ? "A 0 with a 1 somewhere below it stays." : "Every subtree has a 1."], { k: 0, kp, fin: 1 });
    push(1, ["Cắt hết các lá 0 một lượt?", "Cut all the 0 leaves in one go?"], l1 < cut ? [`Chỉ cắt được <b>${num(l1)}</b> nút. Cắt xong lại <b>lộ ra lá 0 mới</b>, phải lặp lại nhiều lượt. Còn hỏi từng nút "bên dưới có số 1 không" thì xem đi xem lại cùng một chỗ.`, `That cuts just <b>${numE(l1)}</b>. Then <b>new 0 leaves appear</b>, so you repeat. And asking each node "is there a 1 below" looks at the same places again and again.`] : ["Ở đây đủ, nhưng thường cắt xong lại <b>lộ ra lá 0 mới</b>, phải lặp lại nhiều lượt. Còn hỏi từng nút \"bên dưới có số 1 không\" thì xem đi xem lại cùng một chỗ.", "Enough here, but usually <b>new 0 leaves appear</b>, so you repeat. And asking each node \"is there a 1 below\" looks at the same places again and again."], { k: 0, kp: l1k, one: 1 });
    push(2, ["Xử lý hai con trước, rồi mới tới cha", "Children first, then the parent"], ["Đi từ dưới lên. Khi tới một nút thì hai con đã tỉa xong. Nếu nút là <b>0 và không còn con nào</b> thì chắc chắn bên dưới không có số 1: cắt luôn.", "Go from the bottom up. When we reach a node both children are done. If it is <b>0 with no child left</b>, there is surely no 1 below: cut it."], { k: 0, kp: all, lines: [0, 1] });
    if (sm) S.forEach((t, z) => { const v = N[t.u].v, c = !t.kp[t.u]; push(2, c ? [t.lf ? "Lá 0: cắt" : "Nút 0 không còn con: cắt", t.lf ? "Leaf 0: cut" : "A 0 with no child left: cut"] : v ? [t.lf ? "Lá 1: giữ" : "Nút 1: giữ", t.lf ? "Leaf 1: keep" : "Node 1: keep"] : ["Nút 0 còn con: giữ", "A 0 with a child left: keep"], c ? ["Trả về rỗng cho cha của nó.", "Return empty to its parent."] : v ? ["Chính nó là số 1 nên không bao giờ bị cắt.", "It is a 1 itself, never cut."] : ["Con còn lại nghĩa là bên dưới vẫn có số 1.", "A child that stayed means there is a 1 below."], { k: z + 1, u: t.u, kp: t.kp, lines: c ? [2, 3] : [2, 4] }); }); else push(2, ["Từ lá lên gốc", "From the leaves to the root"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, kp: all, lines: [2, 3, 4] });
    end([cut === n ? "Trả về <b>cây rỗng</b>." : `Còn <b>${num(n - cut)}</b> nút.`, cut === n ? "Return an <b>empty tree</b>." : `<b>${numE(n - cut)}</b> node${es(n - cut)} remain.`], ["Mỗi nút xét đúng một lần: <b>O(n)</b>.", "Each node is handled once: <b>O(n)</b>."], ["Câu hỏi về <b>cả cây con</b>: làm con trước, cha sau, và cho hàm <b>trả về gốc mới</b> của cây con.", "For a question about <b>a whole subtree</b>, do the children first and let the function <b>return the new root</b>."], { k: n, kp, fin: 1 });
    return { answer, steps, N: sm ? N : [], rk, od, n, D, sm, left: n - cut, answer };
  },

  draw(st, g, { N, rk, od, n, D, sm, left }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 56, dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) { const k = st.kp[i]; g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: k ? (st.fin ? "g2" : "soft") : "line", w: k ? 2 : 1.4, dash: !k }); } }); N.forEach((t, i) => { const k = st.kp[i], cu = st.u === i; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(16.5, r + 2), bold: true, r, c: !k ? "red" : st.fin ? "g2" : cu ? "g1" : dn.has(i) ? "g2" : t.v ? "g0" : "soft", fill: !k ? "pane" : st.fin || dn.has(i) || t.v ? "tint" : "pane", dash: !k, on: cu }); if (!k) g.text("x" + i, X(rk[i]) + r + 5, Y(t.d) - r + 3, "✗", { size: 13, bold: true, c: "red" }); }); y = Y(D - 1) + r + 14; note("lg", ["viền đứt: đã cắt", "dashed: cut off"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(left ? [`còn ${left} nút`, `${left} node${left === 1 ? "" : "s"} left`] : ["cây rỗng", "empty tree"]);
    g.text("floor", 0, y, "");
  },
};
