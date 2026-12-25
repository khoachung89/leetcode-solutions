const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1372, Longest ZigZag Path in a Binary Tree. A node needs one number from its parent: how long the zigzag is that just arrived. Turning the other way adds one, going the same way again starts over at one. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 1, null, null, 1, null, null, 1, null, null, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, null, 1, null, null, 1, 1, null, 1]] },
    ex1: { name: ["Chỉ đi một hướng", "Always the same way"], input: [[1, 1, null, 1, null, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10), out = [1]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 2) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(1); k++; open++; } } } return [out];
  },
  code: [
    ["đi từ gốc xuống;     mỗi nút mang độ dài zigzag vừa tới nó,     gốc mang 0", "walk down from the root;     each node carries the zigzag that just reached it,     the root carries 0"],
    ["    con ở phía NGƯỢC với bước vừa đi:     độ dài + 1", "    child on the OTHER side than the last step:     length + 1"],
    ["    con ở phía CÙNG với bước vừa đi:     bắt đầu lại từ 1", "    child on the SAME side as the last step:     start over at 1"],
    ["trả về độ dài lớn nhất gặp được", "return the largest length met"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ p: -1, d: 0, l: -1, r: -1, s: "" }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1, s }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, sm = n <= 13 && D <= 7, Z = Array(n).fill(0), T = [], od = []; let answer = 0, bi = 0; const S2 = [0]; while (S2.length) { const u = S2.pop(), t = N[u]; if (t.p >= 0) { Z[u] = N[t.p].s && N[t.p].s !== t.s ? Z[t.p] + 1 : 1; if (Z[u] > answer) { answer = Z[u]; bi = u; } T.push({ u, z: Z[u], up: Z[t.p], sm: N[t.p].s === t.s, rt: t.p === 0, s: t.s, b: answer }); } od.push(u); if (t.r >= 0) S2.push(t.r); if (t.l >= 0) S2.push(t.l); } const path = [bi]; for (let q = answer, u = bi; q > 0; q--) { u = N[u].p; path.push(u); } const f0 = (() => { let b = 0; for (const f of ["l", "r"]) { let u = 0, s = f, k = 0; while (N[u][s] >= 0) { u = N[u][s]; k++; s = s === "l" ? "r" : "l"; } b = Math.max(b, k); } return b; })();
    push(0, ["Đường zigzag dài nhất trong cây", "The longest zigzag in the tree"], ["Đi xuống, mỗi bước <b>đổi hướng</b>: trái, phải, trái, phải… Được bắt đầu ở <b>bất kỳ nút nào</b>, đi hướng nào trước cũng được. Đếm số bước.", "Go down, <b>changing sides</b> at every step: left, right, left, right… Start at <b>any node</b>, in either direction. Count the steps."], { k: 0 });
    push(0, [`Dài nhất ${num(answer)} bước`, `${numE(answer)} step${es(answer)} at best`], answer ? ["Đường được tô đậm.", "The highlighted path."] : ["Cây chỉ có một nút.", "The tree is a single node."], { k: 0, pa: path });
    push(1, ["Từ mỗi nút, đi zigzag hết mức?", "From every node, zigzag as far as possible?"], [`${f0 < answer ? `Chỉ đi từ gốc thì được ${num(f0)}, chưa đủ. ` : ""}Thử từ <b>mọi nút</b> thì đi lại cùng những đoạn đường, cây lệch 50.000 nút sẽ rất chậm.`, `${f0 < answer ? `From the root alone we get ${numE(f0)}, not enough. ` : ""}Trying <b>every node</b> walks the same stretches again and again, very slow on a lopsided tree of 50,000 nodes.`], { k: 0 });
    push(2, ["Mang theo một con số khi đi xuống", "Carry one number on the way down"], ["Tại mỗi nút chỉ cần biết <b>đường zigzag vừa tới đây dài bao nhiêu</b>. Đổi hướng thì +1, đi tiếp cùng hướng thì bắt đầu lại từ 1.", "At each node it is enough to know <b>how long the zigzag arriving here is</b>. Change sides: +1. Same side again: start over at 1."], { k: 1, lines: [0] });
    if (sm) T.forEach((t, z) => push(2, [`${t.s === "l" ? "Sang trái" : "Sang phải"}: ${t.z}`, `Go ${t.s === "l" ? "left" : "right"}: ${t.z}`], t.rt ? ["Bước đầu tiên từ gốc.", "The first step from the root."] : t.sm ? [`Lại cùng hướng với bước trước, nên đường zigzag mới <b>bắt đầu từ nút cha</b>: 1.`, `The same side as the step before, so a new zigzag <b>starts at the parent</b>: 1.`] : [`Ngược hướng với bước trước: ${t.up} + 1 = <b>${t.z}</b>.`, `The other side than before: ${t.up} + 1 = <b>${t.z}</b>.`], { k: z + 2, u: t.u, b: t.b, lines: t.sm && !t.rt ? [2] : [1] })); else push(2, ["Đi hết cây một lượt", "Walk the tree once"], ["Mỗi nút một phép tính.", "One calculation per node."], { k: 1, lines: [1, 2] });
    end([`<b>${num(answer)}</b> bước.`, `<b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi nút một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Đường bắt đầu ở đâu cũng được? Tính cho <b>đường kết thúc tại mỗi nút</b>.", "The path may start anywhere? Compute the one <b>ending at each node</b>."], { k: n, pa: path, lines: [3] });
    return { answer, steps, N: sm ? N : [], rk, Z: sm ? Z : [], od: sm ? od : [], n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, Z, od, n, D, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(52, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11, Math.min(16, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 48, pa = new Set(st.pa || []), dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) { const o = pa.has(i) && pa.has(t.p), sh = dn.has(i); g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: o ? "g2" : sh ? (t.s === "l" ? "g3" : "g1") : "line", w: o ? 5 : sh ? 3 : 2 }); } }); N.forEach((t, i) => { const sh = dn.has(i), cur = st.u === i, p = pa.has(i); g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: sh ? String(Z[i]) : "", size: Math.min(16, r + 2), bold: true, r, c: p ? "g2" : sh && t.p >= 0 ? (t.s === "l" ? "g3" : "g1") : sh ? "g0" : "line", fill: sh || p ? "tint" : "pane", on: cur || p }); }); y = Y(D - 1) + r + 10; if (st.b != null) chips("s", [g.t(["dài nhất: ", "longest: "]) + st.b], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([`${out} bước`, `${outE} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
