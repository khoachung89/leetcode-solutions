const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2925, Maximum Score After Applying Operations on a Tree. Turn it around: find the least value to leave behind so that every path from the root to a leaf keeps something. A node either stays itself and guards everything below, or is taken and each child's part guards itself. Viewers play, pause, step or scrub, switch language, change speed and try random small trees with values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], [12, 3, 9, 6, 4, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1], [0, 2], [0, 3], [2, 4], [4, 5]], [5, 2, 5, 2, 1, 1]] },
    ex1: { name: ["Chỉ một đường đi", "A single path"], input: [[[1, 0], [2, 1], [3, 2]], [4, 1, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8); return [Array.from({ length: n - 1 }, (_, i) => [r(Math.max(0, i - 2), i), i + 1]), arr(n, () => r(1, 12))];
  },
  code: [
    ["để[u] = ít nhất phải để lại trong cây con của u để mọi đường xuống lá còn gì đó", "keep[u] = least value to leave in u's subtree so every path down still has something"],
    ["từ lá lên gốc:", "from the leaves up to the root:"],
    ["    u là lá:   để[u] = giá trị của u", "    u is a leaf:   keep[u] = value of u"],
    ["    không thì:   để[u] = min(giá trị của u,   tổng để[con])", "    otherwise:   keep[u] = min(value of u,   sum of keep[child])"],
    ["trả về tổng mọi giá trị − để[0]", "return sum of all values − keep[0]"],
  ],

  record([E, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = V.length, ad = Array.from({ length: n }, () => []); for (const [a, b] of E) { ad[a].push(b); ad[b].push(a); } const par = Array(n).fill(-1), od = [0], vs = Array(n).fill(false); vs[0] = true; for (let i = 0; i < od.length; i++) for (const v of ad[od[i]]) if (!vs[v]) { vs[v] = true; par[v] = od[i]; od.push(v); } const kd = Array.from({ length: n }, () => []); od.forEach((v) => { if (par[v] >= 0) kd[par[v]].push(v); }); const KP = Array(n).fill(null), sm = n <= 11 && V.every((v) => v < 10000), T = [], lf = []; for (let z = n - 1; z >= 0; z--) { const u = od[z]; if (!kd[u].length) { KP[u] = V[u]; lf.push(u); } } for (let z = n - 1; z >= 0; z--) { const u = od[z]; if (!kd[u].length) continue; const s = kd[u].reduce((t, c) => t + KP[c], 0); KP[u] = Math.min(V[u], s); if (sm) T.push({ u, s, own: V[u] <= s, K: [...KP] }); } const tot = V.reduce((a, b) => a + b, 0), answer = tot - KP[0], ST = [], sk = [0]; while (sk.length) { const u = sk.pop(); if (!kd[u].length || V[u] <= kd[u].reduce((t, c) => t + KP[c], 0)) ST.push(u); else sk.push(...kd[u]); } const K0 = Array(n).fill(null); lf.forEach((u) => { K0[u] = V[u]; });
    push(0, ["Lấy giá trị mà cây vẫn khỏe", "Take values, keep the tree healthy"], ["Mọi đường từ gốc xuống lá phải <b>còn ít nhất một đỉnh</b> chưa lấy. Lấy được nhiều nhất bao nhiêu?", "Every path from root to leaf must <b>still hold a node</b> not taken. How much can we take?"], {});
    push(0, [`Nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], ST.length <= 6 ? [`Để lại đỉnh <b>${[...ST].sort((a, b) => a - b).join(", ")}</b> (cam), lấy hết phần còn lại.`, `Leave node${es(ST.length)} <b>${[...ST].sort((a, b) => a - b).join(", ")}</b> (orange), take the rest.`] : [`Để lại ${num(ST.length)} đỉnh.`, `Leave ${numE(ST.length)} nodes.`], { ST: sm ? ST : null });
    push(1, ["Thử mọi nhóm đỉnh để lấy?", "Try every set of nodes?"], [`Có <b>2 mũ ${num(n)}</b> nhóm.`, `There are <b>2 to the ${numE(n)}</b> sets.`], {});
    push(2, ["Hỏi ngược: để lại ít nhất bao nhiêu?", "Flip it: how little can we leave?"], [`Điểm = tổng ${num(tot)} trừ phần để lại. Lá thì <b>phải giữ chính nó</b>.`, `Score = total ${numE(tot)} minus what is left. A leaf <b>must keep itself</b>.`], { K: sm ? K0 : null, lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`Đỉnh ${t.u}: để lại ${t.K[t.u]}`, `Node ${t.u}: leave ${t.K[t.u]}`], [`min(chính nó ${V[t.u]}, các con ${kd[t.u].map((c) => KP[c]).join(" + ")}${kd[t.u].length > 1 ? ` = ${t.s}` : ""}): <b>${t.own ? "giữ nó" : "lấy nó, để các con lo"}</b>.`, `min(itself ${V[t.u]}, children ${kd[t.u].map((c) => KP[c]).join(" + ")}${kd[t.u].length > 1 ? ` = ${t.s}` : ""}): <b>${t.own ? "keep it" : "take it, the children guard"}</b>.`], { K: t.K, u: t.u, ch: kd[t.u], own: t.own, lines: [1, 3] })); if (!sm) push(2, ["Tính từ lá lên gốc", "Work from the leaves up"], ["Mỗi đỉnh chỉ cần kết quả của các con.", "A node only needs its children's results."], { lines: [1, 2, 3] });
    end([`${num(tot)} − ${num(KP[0])} = <b>${num(answer)}</b>.`, `${numE(tot)} − ${numE(KP[0])} = <b>${numE(answer)}</b>.`], ["Mỗi đỉnh một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Muốn <b>lấy nhiều nhất</b>? Có khi dễ hơn là tìm phần <b>để lại ít nhất</b>.", "To <b>take the most</b>, it may be easier to find the <b>least to leave</b>."], { ST: sm ? ST : null, K: sm ? [...KP] : null, lines: [4] });
    return { answer, steps, V, par, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { V, par, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { tree("t", par, (i) => (st.ST ? (st.ST.includes(i) ? "g1#" : "g2") : st.u === i ? (st.own ? "g1#" : "g2!") : st.ch && st.ch.includes(i) ? "g0!" : st.K && st.K[i] != null ? "g0" : ""), { t: (i) => V[i], r: 17, dy: 62, gap: 62, sub: st.K ? (i) => (st.K[i] == null ? null : st.K[i]) : undefined, subc: "g3" }); note("nn", st.K ? ["trong ô: giá trị; số tím: ít nhất phải để lại", "inside: value; purple: least to leave behind"] : ["trong ô: giá trị của đỉnh", "inside: value of the node"], { size: 12.5 }); }
    if (st.done) ans([`lấy được ${out}`, `take ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
