const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1315, Sum of Nodes with Even-Valued Grandparent. Do not send the grandparent looking for grandchildren. Let each node arrive already knowing whether its parent and its grandparent are even; one step down, the parent's answer becomes the grandparent's. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 6, 5, 2, null, 9, null, 1, 8, null, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 7, 8, 2, 7, 1, 3, 9, null, 1, 4, null, null, null, 5]] },
    ex1: { name: ["Không ai có ông chẵn", "No even grandparent"], input: [[1, 2, 3, 4, 5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 11), out = [r(1, 9)]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(r(1, 9)); k++; open++; } } } return [out];
  },
  code: [
    ["đi từ gốc với (cha chẵn = sai,     ông chẵn = sai),     tổng = 0", "walk from the root with (parent even = no,     grandparent even = no),     total = 0"],
    ["tới một nút:     ông chẵn     →     tổng + giá trị", "at a node:     grandparent even     →     total + value"],
    ["xuống hai con với:     cha chẵn = nút này chẵn,     ông chẵn = cha chẵn cũ", "go down to both children with:     parent even = this node is even,     grandparent even = the old parent even"],
    ["trả về tổng", "return total"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, sm = n <= 13 && D <= 6, T = [], S2 = [[0, false, false]], ok = Array(n).fill(false); let answer = 0; while (S2.length) { const [u, pe, ge] = S2.pop(), v = N[u].v; if (ge) { answer += v; ok[u] = true; } if (sm) T.push({ u, pe, ge, s: answer, p: N[u].p, g: N[u].p < 0 ? -1 : N[N[u].p].p }); const e = v % 2 === 0; if (N[u].r >= 0) S2.push([N[u].r, e, pe]); if (N[u].l >= 0) S2.push([N[u].l, e, pe]); } const cnt = ok.filter(Boolean).length;
    push(0, ["Cộng những nút có ông là số chẵn", "Add the nodes whose grandparent is even"], ["Ông là <b>cha của cha</b>. Nút nào có ông mang số chẵn thì cộng giá trị của nút đó.", "The grandparent is <b>the parent's parent</b>. If it holds an even number, add the node's value."], { k: 0 });
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], cnt ? [sm ? `${ok.map((x, i) => (x ? N[i].v : 0)).filter(Boolean).join(" + ")} = ${answer}.` : `Có ${num(cnt)} nút như vậy.`, sm ? `${ok.map((x, i) => (x ? N[i].v : 0)).filter(Boolean).join(" + ")} = ${answer}.` : `There are ${numE(cnt)} such nodes.`] : ["Không nút nào có ông chẵn.", "No node has an even grandparent."], { k: 0, al: 1 });
    push(1, ["Từ mỗi nút chẵn, nhìn xuống bốn đứa cháu?", "From each even node, look down at four grandchildren?"], ["Đúng, nhưng phải kiểm tra <b>rất nhiều chỗ trống</b>: có con trái không, con trái có con phải không… Rất dễ sót.", "Correct, but <b>many missing nodes</b> must be checked: is there a left child, does it have a right child… Easy to get wrong."], { k: 0 });
    push(2, ["Để mỗi nút tự biết về ông của mình", "Let each node know about its grandparent"], ["Khi đi xuống, mang theo hai câu trả lời: <b>cha có chẵn không</b> và <b>ông có chẵn không</b>. Xuống một tầng thì cha cũ thành ông.", "On the way down carry two answers: <b>is the parent even</b> and <b>is the grandparent even</b>. One level lower, the old parent is the grandparent."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, z) => { const v = N[t.u].v, gv = t.g >= 0 ? N[t.g].v : null; push(2, t.ge ? [`Nút ${v}: cộng ${v}`, `Node ${v}: add ${v}`] : [`Nút ${v}: không cộng`, `Node ${v}: skip`], gv == null ? [t.p < 0 ? "Gốc không có cha." : "Không có ông.", t.p < 0 ? "The root has no parent." : "It has no grandparent."] : [`Ông là ${gv}, ${t.ge ? `<b>chẵn</b>. Tổng ${t.s}.` : "lẻ."}`, `The grandparent is ${gv}, ${t.ge ? `<b>even</b>. Total ${t.s}.` : "odd."}`], { k: z + 1, u: t.u, p: t.p, gr: t.g, s: t.s, lines: t.ge ? [1, 2] : [1] }); }); else push(2, ["Đi hết cây một lượt", "Walk the tree once"], ["Mỗi nút một phép kiểm tra.", "One check per node."], { k: 0, lines: [1, 2] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi nút một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Cần biết về tổ tiên? <b>Mang thông tin xuống</b> khi đi, đừng quay ngược lên.", "Need something from the ancestors? <b>Carry it down</b> instead of looking back up."], { k: n, al: 1, lines: [3] });
    return { answer, steps, N: sm ? N : [], rk, ok, od: sm ? T.map((t) => t.u) : [], n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, ok, od, n, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(52, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11, Math.min(16, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 52, dn = new Set(od.slice(0, st.k)); N.forEach((t, i) => { if (t.p >= 0) { const on = st.u != null && (i === st.u || (i === st.p && st.gr >= 0)); g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: on ? "g1" : "soft", w: on ? 4 : 1.8 }); } }); N.forEach((t, i) => { const cur = st.u === i, gr = st.gr === i && st.gr >= 0, a = (st.al || dn.has(i)) && ok[i], ev = t.v % 2 === 0; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(16, r + 2), bold: true, r: ev ? r : 5, c: a ? "g2" : gr ? (ev ? "g3" : "red") : cur ? "g1" : "g0", fill: a || gr || cur ? "tint" : "pane", on: cur || gr }); }); y = Y(D - 1) + r + 10; note("lg", ["tròn: số chẵn, vuông: số lẻ", "round: even, square: odd"], { size: 13 }); if (st.s != null) chips("s", [g.t(["tổng: ", "total: "]) + st.s], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
