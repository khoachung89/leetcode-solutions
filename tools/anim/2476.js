const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2476, Closest Nodes Queries in a Binary Search Tree. Reading a search tree from left to right drops its values into a sorted row. In that row, the two answers to a query are simply the neighbours of the place where it would go, found by binary search. Viewers play, pause, step or scrub, switch language, change speed and try random small search trees and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 12, 1, 6, 10, 17, null, null, 5], [7, 10, 0, 20]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 2, 13, 1, 4, 9, 15, null, null, null, null, null, null, 14], [2, 5, 16]] },
    ex1: { name: ["Cây lệch một bên", "A lopsided tree"], input: [[2, null, 5, null, 9, null, 14], [6, 14, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const v = [], n = r(2, 8); while (v.length < n) { const x = r(1, 30); if (!v.includes(x)) v.push(x); } const T = {}; let q = null; const ins = (t, x) => { if (!t) return { x, l: null, r: null }; if (x < t.x) t.l = ins(t.l, x); else t.r = ins(t.r, x); return t; }; v.forEach((x) => { q = ins(q, x); }); const out = [], Q = [q]; while (Q.length) { const t = Q.shift(); out.push(t ? t.x : null); if (t) Q.push(t.l, t.r); } while (out[out.length - 1] === null) out.pop(); return [out, arr(r(1, 4), () => r(1, 33))];
  },
  code: [
    ["A = duyệt cây:   trái,   nút,   phải          (cho ra dãy tăng dần)", "A = walk the tree:   left,   node,   right          (gives increasing values)"],
    ["với mỗi truy vấn q:", "for each query q:"],
    ["    i = vị trí đầu tiên có A[i] ≥ q          (tìm nhị phân)", "    i = first position with A[i] ≥ q          (binary search)"],
    ["    A[i] = q:   trả lời (q, q)", "    A[i] = q:   answer (q, q)"],
    ["    không thì:   trả lời (A[i − 1],   A[i]),     thiếu bên nào ghi −1", "    otherwise:   answer (A[i − 1],   A[i]),     −1 for a missing side"],
  ],

  record([L, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [], q0 = []; if (L.length) { N.push({ v: L[0], p: -1, d: 0, l: -1, r: -1 }); q0.push(0); } for (let i = 1, h = 0; i < L.length; h++) { for (const s of ["l", "r"]) { if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; } } } const io = [], st0 = []; let c = 0; while (st0.length || c >= 0) { while (c >= 0) { st0.push(c); c = N[c].l; } c = st0.pop(); io.push(c); c = N[c].r; } const A = io.map((i) => N[i].v), n = A.length, rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const maxd = N.reduce((a, t) => Math.max(a, t.d), 0), sm = n <= 11 && maxd <= 6;
    const answer = [], T = []; for (const q of Q) { let lo = 0, hi = n; const pr = []; while (lo < hi) { const m = (lo + hi) >> 1; pr.push(m); if (A[m] >= q) hi = m; else lo = m + 1; } const eq = lo < n && A[lo] === q, a = eq ? [q, q] : [lo > 0 ? A[lo - 1] : -1, lo < n ? A[lo] : -1]; answer.push(a); T.push({ q, i: lo, eq, a, pr }); } const f = (a) => a.map((v) => (v < 0 ? "−1" : num(v))).join(", "), fE = (a) => a.map((v) => (v < 0 ? "−1" : numE(v))).join(", ");
    push(0, ["Hai số gần q nhất trong cây", "The two values nearest to q"], ["Với mỗi q, tìm số <b>lớn nhất không vượt quá q</b> và số <b>nhỏ nhất không dưới q</b>. Thiếu thì ghi −1.", "For each q find the <b>largest value not above q</b> and the <b>smallest not below q</b>. Use −1 if missing."], {});
    push(0, [`Ví dụ q = ${num(Q[0])}: (${f(answer[0])})`, `For example q = ${numE(Q[0])}: (${fE(answer[0])})`], ["Bên trái mỗi nút toàn số nhỏ hơn, bên phải toàn số lớn hơn.", "Left of a node all values are smaller, right of it all are larger."], { hit: answer[0] });
    push(1, ["Mỗi q đi từ gốc xuống?", "Walk down from the root each time?"], ["Cây có thể <b>lệch thành một đường dài</b> 100.000 nút. Khi đó mỗi q mất cả trăm nghìn bước.", "The tree may be <b>one long path</b> of 100,000 nodes. Then every query takes that many steps."], { path: true });
    push(2, ["Hình dạng cây không quan trọng", "The shape does not matter"], ["Đọc cây từ <b>trái sang phải</b>, các giá trị rơi xuống thành một dãy <b>tăng dần</b>.", "Read the tree from <b>left to right</b> and the values drop into an <b>increasing</b> row."], { up: 0, lines: [0] });
    if (sm) push(2, ["Dãy đã sắp xếp", "The sorted row"], [`Được <b>${n}</b> số, chỉ tốn một lượt duyệt.`, `<b>${n}</b> value${es(n)}, in a single walk.`], { up: n, lines: [0] });
    T.slice(0, 6).forEach((t, z) => push(2, [`q = ${num(t.q)}: trả lời (${f(t.a)})`, `q = ${numE(t.q)}: answer (${fE(t.a)})`], t.eq ? ["Có sẵn trong dãy, nên cả hai đều là q.", "It is in the row, so both are q."] : t.a[0] < 0 ? ["Không có số nào nhỏ hơn: bên trái ghi <b>−1</b>.", "Nothing is smaller: <b>−1</b> on the left."] : t.a[1] < 0 ? ["Không có số nào lớn hơn: bên phải ghi <b>−1</b>.", "Nothing is larger: <b>−1</b> on the right."] : ["Lấy hai hàng xóm của <b>chỗ sẽ chèn q</b>.", "Take the two neighbours of <b>where q would go</b>."], { up: n, i: t.i, eq: t.eq, q: t.q, hit: t.a, z: z + 1, lines: [1, 2, t.eq ? 3 : 4] }));
    end([Q.length <= 4 ? `Trả lời: <b>${answer.map((a) => `(${f(a)})`).join(" ")}</b>.` : `Đã trả lời ${num(Q.length)} truy vấn.`, Q.length <= 4 ? `Answers: <b>${answer.map((a) => `(${fE(a)})`).join(" ")}</b>.` : `All ${numE(Q.length)} queries answered.`], ["Duyệt O(n), mỗi truy vấn O(log n): <b>O(n + m log n)</b>.", "O(n) walk, O(log n) per query: <b>O(n + m log n)</b>."], ["Hỏi nhiều lần trên cây tìm kiếm? <b>Đổi sang dãy đã sắp</b> trước.", "Many queries on a search tree? <b>Turn it into a sorted row</b> first."], { up: n, lines: [], z: T.length });
    return { answer, steps, N, A, rk, n, maxd, sm, m: Q.length, qs: T.slice(0, 6).map((t) => `${t.q}: ${t.a.map((v) => (v < 0 ? "−1" : v)).join(", ")}`) };
  },

  draw(st, g, { N, A, rk, n, maxd, sm, m, qs }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(46, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.min(14, cw / 2 - 1), y0 = y + r + 3, Y = (d) => y0 + d * 32, hit = st.hit || []; N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(N[t.p].d), X(rk[i]), Y(t.d), { c: st.path ? "red" : "soft", w: 1.8 }); }); N.forEach((t, i) => g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(13.5, r + 1), bold: true, r, c: hit.includes(t.v) ? "g2" : "g0", fill: "tint", on: hit.includes(t.v) })); y = Y(maxd) + r + 14; if (st.up) { const ay = y + 16; A.forEach((v, k) => { const h = hit.includes(v); g.box("a" + k, X(k), ay, cw - 3, 28, { t: String(v), size: Math.min(15, cw * 0.4), bold: true, r: 5, c: h ? "g2" : "g3", fill: "tint", on: h }); }); const nk = (k) => N[rk.indexOf(k)]; if (st.q == null && !st.done) for (let k = 0; k < n; k++) g.line("f" + k, X(k), Y(nk(k).d) + r + 2, X(k), ay - 15, { c: "g3", w: 1.2, dash: true }); y = ay + 18; if (st.q != null) { const qx = st.eq ? X(st.i) : X(st.i) - cw / 2, qq = Math.max(26, Math.min(W - 26, qx)); g.line("ql", qx, y + 14, qx, st.eq ? ay + 15 : ay - 14, { c: "g1", w: 2.4, arrow: st.eq }); g.text("qt", qq, y + 23, "q = " + st.q, { size: 13.5, bold: true, c: "g1" }); } y += 34; if (st.z) chips("qs", qs.slice(0, st.z), (_, i) => (i === st.z - 1 && !st.done ? "g1!" : "g2"), { size: 12.5, h: 24 }); } }
    if (st.done) ans([`${m} truy vấn xong`, `${m} quer${m === 1 ? "y" : "ies"} done`]);
    g.text("floor", 0, y, "");
  },
};
