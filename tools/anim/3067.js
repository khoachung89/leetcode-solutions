const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3067, Count Pairs of Connectable Servers in a Weighted Tree Network. Two paths from a center share no edge exactly when they leave through different neighbors. So count the good nodes in each branch and pair every new branch with all the good nodes seen before. Viewers play, pause, step or scrub, switch language, change speed and try random small weighted trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1], [0, 2, 2], [1, 3, 1], [1, 4, 3], [2, 5, 4], [2, 6, 1]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 6, 3], [6, 5, 3], [0, 3, 1], [3, 2, 7], [3, 1, 6], [3, 4, 2]], 3] },
    ex1: { name: ["Chỉ có một nhánh", "Only a single branch"], input: [[[0, 1, 5]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 7); return [Array.from({ length: n - 1 }, (_, i) => [r(Math.max(0, i - 2), i), i + 1, r(1, 4)]), r(1, 3)];
  },
  code: [
    ["với mỗi đỉnh c làm trung tâm:", "for each node c as the center:"],
    ["    đã thấy = 0,     cặp[c] = 0", "    seen = 0,     pairs[c] = 0"],
    ["    với mỗi nhánh của c          (mỗi đỉnh kề mở một nhánh):", "    for each branch of c          (one per neighbor):"],
    ["        k = số đỉnh trong nhánh có khoảng cách tới c chia hết cho tốc độ", "        k = nodes in it whose distance to c is divisible by the speed"],
    ["        cặp[c] += đã thấy × k,     đã thấy += k", "        pairs[c] += seen × k,     seen += k"],
    ["trả về mảng cặp", "return pairs"],
  ],

  record([E, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length + 1, ad = Array.from({ length: n }, () => []), sm = n <= 8 && E.every((e) => e[2] < 100), T = [], answer = []; for (const [a, b, w] of E) { ad[a].push([b, w]); ad[b].push([a, w]); } for (let c = 0; c < n; c++) { let seen = 0, pr = 0; const D = sm ? Array(n).fill(0) : null, Br = sm ? Array(n).fill(-1) : null, K = []; ad[c].forEach(([v0, w0], z) => { let k = 0; const st = [[v0, c, w0]]; while (st.length) { const [u, p, d] = st.pop(); if (d % S === 0) k++; if (sm) { D[u] = d; Br[u] = z; } for (const [v, w] of ad[u]) if (v !== p) st.push([v, u, d + w]); } pr += seen * k; seen += k; K.push(k); }); answer.push(pr); if (sm) T.push({ c, D, Br, K, pr, out: [...answer] }); }
    const par = Array(n).fill(-1), wt = Array(n).fill(0); if (sm) { const q = [0], vs = new Set([0]); while (q.length) { const u = q.shift(); for (const [v, w] of ad[u]) if (!vs.has(v)) { vs.add(v); par[v] = u; wt[v] = w; q.push(v); } } } const mxa = answer.reduce((a, b) => Math.max(a, b), 0);
    push(0, ["Hai máy nối được qua máy ở giữa", "Two servers connected through a center"], [`Từ c tới a và tới b đều phải có <b>khoảng cách chia hết cho ${num(S)}</b>, hai đường <b>không chung cạnh</b>.`, `From c the distances to a and to b must be <b>divisible by ${numE(S)}</b>, on paths that <b>share no edge</b>.`], {});
    push(0, [`Nhiều nhất là ${num(mxa)} cặp cho một đỉnh`, `At most ${numE(mxa)} pair${es(mxa)} for one node`], ["Đáp án có một số cho mỗi đỉnh.", "The answer has one number per node."], { out: sm ? answer : null });
    push(1, ["Xét mọi bộ (c, a, b)?", "Check every (c, a, b)?"], ["Có <b>n³</b> bộ, tới một tỉ.", "There are <b>n³</b>, up to a billion."], {});
    push(2, ["Không chung cạnh = khác nhánh", "No shared edge = different branches"], ["Trong cây, hai đường từ c tách nhau <b>ngay tại c</b> khi và chỉ khi chúng đi qua hai đỉnh kề khác nhau.", "In a tree two paths from c split <b>right at c</b> exactly when they use different neighbors."], { out: [], lines: [0] });
    T.forEach((t) => push(2, [`Trung tâm ${t.c}: ${num(t.pr)} cặp`, `Center ${t.c}: ${numE(t.pr)} pair${es(t.pr)}`], t.K.length < 2 ? ["Chỉ có <b>một nhánh</b>, không ghép được.", "There is <b>one branch</b>, so nothing to pair."] : [`Số đỉnh tốt mỗi nhánh: <b>${t.K.join(", ")}</b>. Ghép các nhánh với nhau.`, `Good nodes per branch: <b>${t.K.join(", ")}</b>. Pair up the branches.`], { ...t, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Mỗi trung tâm duyệt cây một lần", "One tree walk per center"], ["Cộng dồn số đỉnh tốt đã thấy.", "Keep adding the good nodes seen."], { lines: [0, 1, 2, 3, 4] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : [`Có <b>${num(n)}</b> câu trả lời.`, `There are <b>${numE(n)}</b> answers.`], ["Mỗi trung tâm duyệt cả cây: <b>O(n²)</b>.", "Each center walks the tree: <b>O(n²)</b>."], ["Đếm cặp ở các nhóm <b>khác nhau</b>? Nhân nhóm mới với tổng đã thấy.", "Pairs from <b>different</b> groups? Multiply the new group by all seen so far."], { out: sm ? answer : null, lines: [5] });
    return { answer, steps, n, S, sm, par, wt, mxa };
  },

  draw(st, g, { n, S, sm, par, wt, mxa, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const co = ["g0", "g3", "g4", "g2", "soft", "ink"], on = st.c != null, br = (i) => co[st.Br[i] % 6], G = tree("t", par, (i) => (!on ? "" : i === st.c ? "g1#" : br(i) + (st.D[i] % S === 0 ? "!" : "-")), { r: 15, dy: 56, gap: 72, e: (i) => (on ? (i === st.c ? br(par[i]) : br(i)) : "") }); par.forEach((p, i) => { if (p < 0) return; const x = (G.X(p) + G.X(i)) / 2, yy = (G.Y(p) + G.Y(i)) / 2; g.box("w" + i, x, yy, 18, 17, { t: wt[i], size: 12.5, bold: true, r: 4, layer: 2, edge: 0, ink: "ink" }); }); if (on) { const lb = Array.from({ length: n }, (_, i) => i).filter((i) => i !== st.c); note("dn", [`khoảng cách tới ${st.c} (đậm: chia hết cho ${S}):`, `distance to ${st.c} (bold: divisible by ${S}):`], { size: 12.5 }); chips("d", lb.map((i) => `${i}: ${st.D[i]}`), (_, q) => br(lb[q]) + (st.D[lb[q]] % S === 0 ? "!" : "-"), { size: 13, h: 24, min: 36 }); } if (st.out && st.out.length) { note("on", ["số cặp của mỗi đỉnh:", "pairs for each node:"], { size: 13 }); cells("o", par.map((_, i) => (i < st.out.length ? st.out[i] : "")), (v, i) => (v === "" ? "-" : i === st.c ? "g2!" : "g2"), { max: 36, h: 26, size: 15 }); } }
    if (st.done) ans(sm ? [`[${answer.join(", ")}]`, `[${answer.join(", ")}]`] : [`nhiều nhất ${mxa}`, `at most ${mxa}`]);
    g.text("floor", 0, y, "");
  },
};
