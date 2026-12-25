const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2049, Count Nodes With the Highest Score. Removing a node leaves at most three pieces, its children's subtrees and everything above it. So subtree sizes, added up from the leaves, give every score in constant time. Viewers play, pause, step or scrub, switch language, change speed and try random small binary trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 0, 0, 1, 1, 2, 3, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 2, 0, 2, 0]] },
    ex1: { name: ["Một chuỗi", "A chain"], input: [[-1, 0, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 10), p = [-1], k = [2]; for (let i = 1; i < n; i++) { let q; do q = r(0, i - 1); while (!k[q]); k[q]--; p.push(q); k.push(2); } return [p];
  },
  code: [
    ["đi từ lá lên gốc:     cỡ[v] = 1 + tổng cỡ các con", "from the leaves up:     size[v] = 1 + sizes of its children"],
    ["với mỗi nút v:", "for each node v:"],
    ["    điểm = tích cỡ các con", "    score = product of its children's sizes"],
    ["    nếu v không phải gốc:     điểm ×= n − cỡ[v]          (phần phía trên)", "    if v is not the root:     score ×= n − size[v]          (the part above)"],
    ["trả về số nút có điểm lớn nhất          (điểm cần số 64 bit)", "return how many nodes have the top score          (scores need 64 bits)"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, K = P.map(() => []); P.forEach((p, i) => { if (p >= 0) K[p].push(i); }); const od = [0]; for (let i = 0; i < od.length; i++) od.push(...K[od[i]]); const sz = Array(n).fill(1); for (let i = n - 1; i > 0; i--) sz[P[od[i]]] += sz[od[i]]; const pc = P.map((_, v) => [...K[v].map((k) => sz[k]), ...(v ? [n - sz[v]] : [])]), sc = pc.map((q) => q.reduce((a, b) => a * b, 1)), mx = sc.reduce((a, b) => Math.max(a, b)), answer = sc.filter((v) => v === mx).length, dep = Array(n).fill(0); od.slice(1).forEach((v) => { dep[v] = dep[P[v]] + 1; }); const lv = K.filter((k) => !k.length).length, sm = n <= 12 && Math.max(...dep) <= 6 && lv <= 6;
    const rg = (v) => { const g = Array(n).fill(0); K[v].forEach((k, z) => { const s = [k]; while (s.length) { const u = s.pop(); g[u] = z + 1; s.push(...K[u]); } }); g[v] = -1; return g; }, b0 = sc.indexOf(mx);
    push(0, ["Xoá một nút, cây vỡ thành mảnh", "Remove a node, the tree falls apart"], ["<b>Điểm</b> của nút là tích số nút của các mảnh còn lại. Có bao nhiêu nút đạt điểm cao nhất?", "A node's <b>score</b> is the product of the pieces' sizes. How many nodes reach the top score?"], {});
    push(0, [`${num(answer)} nút cùng đạt ${num(mx)} điểm`, `${numE(answer)} node${es(answer)} with score ${numE(mx)}`], sm ? [`Ví dụ xoá nút ${b0}: ${pc[b0].join(" × ")} = ${mx}.`, `Removing node ${b0}, say: ${pc[b0].join(" × ")} = ${mx}.`] : ["Mỗi màu là một mảnh.", "Each colour is one piece."], { v: b0, g: sm ? rg(b0) : [], nz: true });
    push(1, ["Xoá thử rồi đếm từng mảnh?", "Remove each and count the pieces?"], ["Mỗi nút phải đi lại cả cây: <b>O(n²)</b>. Các mảnh đó thật ra <b>đoán được ngay</b>.", "Every node costs a walk over the whole tree: <b>O(n²)</b>. Those pieces can be <b>known at once</b>."], {});
    push(2, ["Cỡ của mỗi cây con", "The size of every subtree"], ["Cộng từ lá lên gốc: 1 + cỡ các con. Số nhỏ dưới mỗi nút.", "Add from the leaves up: 1 + the children's sizes. The small numbers."], { sz: true, lines: [0] });
    if (sm) { let b = 0, c = 0; P.forEach((_, v) => { const up = sc[v] > b, eq = sc[v] === b; if (up) { b = sc[v]; c = 1; } else if (eq) c++; push(2, [`Xoá nút ${v}: ${pc[v].join(" × ")}${pc[v].length > 1 ? ` = ${sc[v]}` : ""}`, `Remove ${v}: ${pc[v].join(" × ")}${pc[v].length > 1 ? ` = ${sc[v]}` : ""}`], [v ? `Phần phía trên có ${n} − ${sz[v]} = ${n - sz[v]} nút.${up ? " <b>Cao nhất</b> tới giờ." : ""}` : "Gốc: không có phần phía trên.", v ? `Above it: ${n} − ${sz[v]} = ${n - sz[v]} node${es(n - sz[v])}.${up ? " The <b>highest</b> so far." : ""}` : "The root: nothing above."], { sz: true, v, g: rg(v), b, c, up: up || eq, lines: [1, 2, 3] }); }); } else push(2, ["Mỗi nút tối đa ba mảnh", "At most three pieces per node"], ["Hai cây con và phần phía trên.", "Two subtrees and the part above."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> nút đạt điểm cao nhất.`, `<b>${numE(answer)}</b> node${es(answer)} reach the top score.`], ["Vài lượt đi qua cây: <b>O(n)</b>. Cây có thể là chuỗi dài, nên tránh đệ quy.", "A few passes over the tree: <b>O(n)</b>. It may be one long chain, so avoid recursion."], ["Xoá một nút của cây? Các mảnh là <b>cây con của các con</b> và <b>phần còn lại</b>.", "Removing a tree node? The pieces are <b>its children's subtrees</b> and <b>the rest</b>."], { sz: true, win: true, lines: [4] });
    return { answer, steps, P: sm ? P : [], sz, sc, mx, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, sz, sc, mx, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const pc = ["g1", "g0", "g3"], f = st.g || []; tree("t", P, (i) => st.win ? (sc[i] === mx ? "g2#" : "") : st.g ? (i === st.v ? "red~" : pc[f[i]]) : "g0", { e: (i) => st.g && (i === st.v || P[i] === st.v) ? "red~" : st.g ? pc[f[i]] : "", sub: (i) => (st.sz ? (st.win ? String(sc[i]) : String(sz[i])) : ""), subc: st.win ? "g2" : "soft", dy: 56, gap: 60, r: 15 }); y += 4; if (st.b != null) chips("c", [[`cao nhất: ${st.b}`, `highest: ${st.b}`], [`số nút: ${st.c}`, `nodes: ${st.c}`]], () => "g2" + (st.up ? "!" : ""), { size: 14, h: 27 }); if (st.win) note("nt", ["(số nhỏ: điểm của mỗi nút)", "(small numbers: each node's score)"], { size: 12.5 }); }
    if (st.done) ans([`${out} nút`, `${outE} node${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
