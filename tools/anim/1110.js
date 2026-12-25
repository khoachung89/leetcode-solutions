const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1110, Delete Nodes And Return Forest. A surviving node starts a new tree exactly when its parent is gone. So one walk down is enough, carrying a single yes/no: was my parent deleted? Viewers play, pause, step or scrub, switch language, change speed and try random small trees with nodes to delete.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 1, 4, 7, 9, null, 2], [3, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, 7], [3, 5]] },
    ex1: { name: ["Xoá cả gốc", "The root goes too"], input: [[1, 2, 3], [1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), out = [1]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(++k); open++; } } } const d = []; for (let i = 1; i <= n; i++) if (!r(0, 2)) d.push(i); return [out, d];
  },
  code: [
    ["tập các giá trị cần xoá", "a set of the values to delete"],
    ["đi(nút, cha đã mất):", "walk(node, parent is gone):"],
    ["    nút này có trong tập:     mất", "    node is in the set:     it is gone"],
    ["    cha đã mất mà nút còn:     nút là gốc của một cây mới", "    parent gone but node stays:     it is the root of a new tree"],
    ["    đi(hai con, nút này có mất không)", "    walk(both children, is this node gone)"],
    ["    nút mất:     cắt khỏi cha", "    node gone:     cut it from its parent"],
    ["bắt đầu: đi(gốc, đúng)          (gốc coi như không có cha)", "start: walk(root, yes)          (the root counts as having no parent)"],
  ],

  record([L, X]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, S = new Set(X), G = N.map((t) => S.has(t.v)), od = [], st0 = [0], R = [], own = Array(n).fill(-1); while (st0.length) { const u = st0.pop(); od.push(u); const pg = N[u].p < 0 || G[N[u].p]; if (!G[u]) { if (pg) { own[u] = R.length; R.push(u); } else own[u] = own[N[u].p]; } if (N[u].r >= 0) st0.push(N[u].r); if (N[u].l >= 0) st0.push(N[u].l); } const ser = (r0) => { const o = [], q = [r0]; while (q.length) { const u = q.shift(); if (u < 0 || G[u]) { o.push(null); continue; } o.push(N[u].v); q.push(N[u].l, N[u].r); } while (o[o.length - 1] === null) o.pop(); return o; }, answer = R.map(ser), sm = n <= 12 && D <= 6, gn = G.filter(Boolean).length, rv = R.map((u) => N[u].v);
    push(0, [`Xoá ${sm && X.length <= 6 && X.length ? X.join(", ") : num(gn) + " nút"}, còn lại những cây nào?`, `Delete ${sm && X.length <= 6 && X.length ? X.join(", ") : numE(gn) + " node" + es(gn)}: which trees are left?`], ["Phần còn lại vỡ thành một <b>rừng</b>. Trả về gốc của từng cây, thứ tự nào cũng được.", "What remains is a <b>forest</b>. Return the root of each tree in any order."], { k: 0 });
    push(0, [`${num(R.length)} cây`, `${numE(R.length)} tree${es(R.length)}`], [R.length && R.length <= 8 ? `Gốc: ${rv.join(", ")}.` : R.length ? "Xem các bước sau." : "Không còn nút nào.", R.length && R.length <= 8 ? `Roots: ${rv.join(", ")}.` : R.length ? "See the next steps." : "No node is left."], { k: 0 });
    push(1, ["Xoá từng giá trị một?", "Delete the values one at a time?"], ["Mỗi lần lại phải <b>tìm nút, tìm cha nó</b>, rồi sửa danh sách gốc khi một gốc cũ cũng bị xoá. Vừa chậm vừa dễ sai.", "Each time one must <b>find the node and its parent</b>, and fix the list when an old root goes too. Slow and easy to get wrong."], { k: 0 });
    push(2, ["Khi nào một nút thành gốc?", "When does a node become a root?"], ["Khi nó <b>còn sống</b> mà <b>cha đã bị xoá</b> (hoặc không có cha). Chỉ cần truyền xuống một câu: \"cha mất chưa?\"", "When it <b>survives</b> but its <b>parent is deleted</b> (or it has none). Just pass one thing down: \"is the parent gone?\""], { k: 0, lines: [0, 6] });
    if (sm) od.forEach((u, z) => { const pg = N[u].p < 0 || G[N[u].p]; push(2, G[u] ? [`Nút ${N[u].v}: bị xoá`, `Node ${N[u].v}: deleted`] : pg ? [`Nút ${N[u].v}: gốc của cây mới`, `Node ${N[u].v}: root of a new tree`] : [`Nút ${N[u].v}: vẫn thuộc cây cũ`, `Node ${N[u].v}: stays in the same tree`], G[u] ? ["Cắt khỏi cha. Báo cho hai con: <b>cha đã mất</b>.", "Cut from its parent. Tell both children: <b>the parent is gone</b>."] : pg ? [N[u].p < 0 ? "Nó là gốc ban đầu, không có cha." : `Cha nó (${N[N[u].p].v}) đã bị xoá.`, N[u].p < 0 ? "It is the original root, without a parent." : `Its parent (${N[N[u].p].v}) was deleted.`] : [`Cha nó (${N[N[u].p].v}) còn, nên không có gì đổi.`, `Its parent (${N[N[u].p].v}) is still there, so nothing changes.`], { k: z + 1, u, lines: G[u] ? [1, 2, 4, 5] : pg ? [1, 3, 4] : [1, 4] }); }); else push(2, ["Đi một lượt từ gốc", "One walk from the root"], [`Tìm được ${num(R.length)} gốc.`, `${numE(R.length)} root${es(R.length)} found.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([R.length ? `<b>${num(R.length)}</b> cây${R.length <= 8 ? `, gốc ${rv.join(", ")}` : ""}.` : "Rừng rỗng: <b>[]</b>.", R.length ? `<b>${numE(R.length)}</b> tree${es(R.length)}${R.length <= 8 ? `, root${es(R.length)} ${rv.join(", ")}` : ""}.` : "An empty forest: <b>[]</b>."], ["Mỗi nút thăm một lần, tra tập O(1): <b>O(n)</b>.", "Each node is visited once with O(1) lookups: <b>O(n)</b>."], ["Con cần biết gì về cha? <b>Truyền xuống</b> khi đi, khỏi phải tìm ngược lên.", "What must a child know about its parent? <b>Pass it down</b> on the way, no searching upwards."], { k: n });
    return { answer, steps, N: sm ? N : [], rk, G, own, rs: R, od, n, D, sm, out: num(R.length), outE: numE(R.length), answer };
  },

  draw(st, g, { N, rk, G, own, rs, od, n, D, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 56, dn = new Set(od.slice(0, st.k)), C = ["g0", "g1", "g3", "g4", "g2"]; N.forEach((t, i) => { if (t.p >= 0) { const cut = (dn.has(i) && G[i]) || (dn.has(t.p) && G[t.p]), ok = dn.has(i) && !cut; g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: cut ? "red" : ok ? C[own[i] % 5] : "soft", w: ok ? 3 : 1.6, dash: cut }); } }); N.forEach((t, i) => { const v = dn.has(i), cu = st.u === i, rt = v && rs.includes(i); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(15.5, r + 1), bold: true, r, c: v ? (G[i] ? "red" : C[own[i] % 5]) : G[i] ? "red" : "soft", fill: rt ? "solid" : v ? "tint" : "pane", dash: G[i], on: cu }); }); y = Y(D - 1) + r + 12; const f = rs.filter((u) => dn.has(u)); if (st.k) chips("rt", f.length ? f.map((u) => g.t(["gốc ", "root "]) + N[u].v) : [g.t(["chưa có gốc nào", "no root yet"])], (v, i) => (f.length ? C[own[f[i]] % 5] : "line"), { size: 13.5, h: 26 }); else note("lg", ["viền đỏ nét đứt: nút cần xoá", "dashed red: nodes to delete"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} cây`, `${outE} tree${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
