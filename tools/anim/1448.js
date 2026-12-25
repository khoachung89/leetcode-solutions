const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1448, Count Good Nodes in Binary Tree. A node needs just one number from above: the largest value on the path from the root. Compare, count, then hand the larger of the two down to the children. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 4, 6, 7, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 4, 3, null, 1, 5]] },
    ex1: { name: ["Chỉ gốc là tốt", "Only the root is good"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), v = arr(n, () => r(-2, 9)), out = [v[0]]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(v[k++]); open++; } } } return [out];
  },
  code: [
    ["đi từ gốc xuống,     mang theo lớn nhất = −∞", "walk down from the root,     carrying largest = −∞"],
    ["    tới một nút:     giá trị ≥ lớn nhất:     nút tốt,     đếm + 1,     lớn nhất = giá trị", "    at a node:     value ≥ largest:     it is good,     count + 1,     largest = value"],
    ["    đi xuống hai con,     mang theo lớn nhất", "    go down to both children,     carrying largest"],
    ["trả về đếm", "return count"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, S = (v) => String(v).replace("-", "−"), sm = n <= 13 && D <= 6 && N.every((t) => Math.abs(t.v) <= 99), T = [], S2 = [[0, -Infinity]], B = Array(n).fill(0), G = Array(n).fill(false); let answer = 0; while (S2.length) { const [u, b] = S2.pop(), ok = N[u].v >= b, nb = ok ? N[u].v : b; B[u] = nb; G[u] = ok; if (ok) answer++; if (sm) { const pt = []; for (let q = u; q >= 0; q = N[q].p) pt.unshift(q); T.push({ u, b: b === -Infinity ? null : b, ok, nb, pt, c: answer }); } if (N[u].r >= 0) S2.push([N[u].r, nb]); if (N[u].l >= 0) S2.push([N[u].l, nb]); } const pr = N.filter((t) => t.p < 0 || t.v >= N[t.p].v).length, w1 = N.findIndex((t, i) => !G[i] && t.p >= 0 && t.v >= N[t.p].v);
    push(0, ["Nút không bị ai phía trên lớn hơn", "Nodes with nothing larger above"], ["Một nút là <b>tốt</b> nếu trên đường từ gốc xuống nó không có số nào <b>lớn hơn</b> nó. Có mấy nút tốt?", "A node is <b>good</b> if nothing on the path from the root down to it is <b>larger</b>. How many good nodes?"], { k: 0 });
    push(0, [`Có ${num(answer)} nút tốt`, `${numE(answer)} good node${es(answer)}`], ["Gốc luôn tốt vì không có ai phía trên.", "The root is always good, with nothing above it."], { k: 0, all: 1 });
    push(1, ["Chỉ so với nút cha?", "Compare only with the parent?"], pr !== answer && w1 >= 0 && sm ? [`Sẽ đếm ra ${pr}. Ví dụ nút ${S(N[w1].v)} không nhỏ hơn cha nó, nhưng phía trên còn có số <b>${S(B[w1])}</b>.`, `That counts ${pr}. For example ${S(N[w1].v)} is not below its parent, but further up there is <b>${S(B[w1])}</b>.`] : ["Không đủ: số lớn hơn có thể nằm <b>cao hơn cha</b>, ở ông hay cụ.", "Not enough: the larger number may sit <b>above the parent</b>."], { k: 0, w1: pr !== answer ? w1 : -1 });
    push(2, ["Mang theo số lớn nhất", "Carry the largest number"], ["Không cần nhớ cả đường đi, chỉ cần <b>số lớn nhất</b> đã gặp từ gốc. Mỗi nút nhận số đó từ cha.", "No need to remember the path, only the <b>largest number</b> met since the root. Each node gets it from its parent."], { k: 0, c: 0, lines: [0] });
    if (sm) T.forEach((t, z) => push(2, t.b === null ? [`Gốc ${S(N[t.u].v)}: tốt`, `Root ${S(N[t.u].v)}: good`] : [`${S(N[t.u].v)} ${t.ok ? "≥" : "<"} ${S(t.b)}: ${t.ok ? "tốt" : "không tốt"}`, `${S(N[t.u].v)} ${t.ok ? "≥" : "<"} ${S(t.b)}: ${t.ok ? "good" : "not good"}`], N[t.u].l < 0 && N[t.u].r < 0 ? [t.ok ? "Trên đường xuống không có số nào lớn hơn nó." : `Phía trên có số ${S(t.b)} lớn hơn nó.`, t.ok ? "Nothing on the way down is larger." : `There is a larger ${S(t.b)} above it.`] : [`Truyền xuống hai con số <b>${S(t.nb)}</b>.`, `Hand <b>${S(t.nb)}</b> down to its children.`], { k: z + 1, u: t.u, pt: t.pt, c: t.c, lines: t.ok ? [1, 2] : [2] })); else push(2, ["Đi hết cây một lượt", "Walk the tree once"], ["Mỗi nút một phép so sánh.", "One comparison per node."], { k: 0, lines: [1, 2] });
    end([`Có <b>${num(answer)}</b> nút tốt.`, `<b>${numE(answer)}</b> good node${es(answer)}.`], ["Mỗi nút một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Nút cần biết gì về <b>tổ tiên</b>? Gói lại thành một con số và truyền xuống khi đi.", "What does a node need to know about its <b>ancestors</b>? Pack it into one number and hand it down."], { k: n, all: 1, lines: [3] });
    return { answer, steps, N: sm ? N : [], rk, B, G, od: T.map((t) => t.u), n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, B, G, od, n, D, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const S = (v) => String(v).replace("-", "−"), cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11, Math.min(16, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 58, pt = new Set(st.pt || []), dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) { const o = pt.has(i); g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: o ? "g0" : "soft", w: o ? 4 : 1.8 }); } }); N.forEach((t, i) => { const cur = st.u === i, sh = st.all || dn.has(i); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: S(t.v), size: Math.min(16, r + 2), bold: true, r, c: st.w1 === i ? "red" : sh ? (G[i] ? "g2" : "red") : "line", fill: sh || st.w1 === i ? "tint" : "pane", on: cur || st.w1 === i }); if (dn.has(i) && !(t.l < 0 && t.r < 0)) { const q = "≥ " + S(B[i]); g.box("s" + i, X(rk[i]), Y(t.d) + r + 12, q.length * 7.4 + 8, 18, { t: q, size: 12.5, bold: true, r: 5, c: cur ? "g1" : "soft", fill: "solid", layer: 2 }); } }); y = Y(D - 1) + r + 12; if (st.c != null) { note("lg", ["nhãn dưới nút: con phải từ số này trở lên", "label: children need at least this"], { size: 13 }); chips("sc", [g.t(["đếm: ", "count: "]) + st.c], () => "g2", { size: 15, h: 30 }); } }
    if (st.done) ans([`${out} nút`, outE]);
    g.text("floor", 0, y, "");
  },
};
