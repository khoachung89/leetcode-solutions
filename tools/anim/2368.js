const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2368, Reachable Nodes With Restrictions. Walk from node 0 and treat every forbidden node as already visited, so the walk simply never enters it. Whatever hangs behind a forbidden node is lost too. Viewers play, pause, step or scrub, switch language, change speed and try random small trees with forbidden nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, [[0, 1], [2, 0], [1, 3], [4, 1], [2, 5], [2, 6], [7, 4], [6, 8]], [4, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7, [[0, 1], [1, 2], [3, 1], [4, 0], [0, 5], [5, 6]], [4, 5]] },
    ex1: { name: ["Cấm mọi lối ra", "Every way out is closed"], input: [5, [[0, 1], [0, 2], [0, 3], [3, 4]], [1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 10), e = []; for (let i = 1; i < n; i++) { const p = r(Math.max(0, i - 4), i - 1); e.push(r(0, 1) ? [p, i] : [i, p]); } const q = Array.from({ length: n - 1 }, (_, i) => i + 1).filter(() => r(0, 3) === 0); return [n, e, q.length ? q : [r(1, n - 1)]];
  },
  code: [
    ["đánh dấu mọi đỉnh cấm là \"đã thăm\"", "mark every forbidden node as \"visited\""],
    ["hàng đợi = [0],     đã thăm 0,     đếm = 0", "queue = [0],     0 is visited,     count = 0"],
    ["hàng đợi còn đỉnh:   lấy u ra,     đếm += 1", "while the queue is not empty:   take u,     count += 1"],
    ["    với mỗi hàng xóm v của u chưa thăm:   đánh dấu, thêm vào hàng đợi", "    for each unvisited neighbour v of u:   mark it, add it to the queue"],
    ["trả về đếm", "return count"],
  ],

  record([n, E, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const J = Array.from({ length: n }, () => []); E.forEach(([a, b]) => { J[a].push(b); J[b].push(a); }); const par = Array(n).fill(-1), dep = Array(n).fill(0), sn = Array(n).fill(false), o = [0]; sn[0] = true; for (let h = 0; h < o.length; h++) for (const v of J[o[h]]) if (!sn[v]) { sn[v] = true; par[v] = o[h]; dep[v] = dep[o[h]] + 1; o.push(v); }
    const bad = Array(n).fill(false); R.forEach((x) => { bad[x] = true; }); const vis = [...bad], q = [0], T = []; vis[0] = true; for (let h = 0; h < q.length; h++) { const nw = [], cl = []; for (const v of J[q[h]]) if (!vis[v]) { vis[v] = true; q.push(v); nw.push(v); } else if (bad[v]) cl.push(v); if (n <= 14) T.push({ u: q[h], nw, cl, q: q.slice(h + 1), D: q.slice(0, h + 1) }); } const answer = q.length, lost = n - R.length - answer, sm = n <= 14 && Math.max(...dep) <= 6;
    push(0, ["Đi từ đỉnh 0, tránh đỉnh cấm", "Walk from 0, avoid forbidden nodes"], [`Các đỉnh đỏ bị cấm: <b>${sm ? R.join(", ") : num(R.length) + " đỉnh"}</b>. Tới được bao nhiêu đỉnh, tính cả đỉnh 0?`, `Red nodes are forbidden: <b>${sm ? R.join(", ") : numE(R.length) + " nodes"}</b>. How many can we reach, counting 0?`], {});
    push(0, [`Tới được ${num(answer)} đỉnh`, `${numE(answer)} node${es(answer)} can be reached`], lost ? [`${num(lost)} đỉnh không bị cấm nhưng nằm <b>phía sau đỉnh cấm</b> nên cũng mất.`, `${numE(lost)} allowed node${es(lost)} sit${lost === 1 ? "s" : ""} <b>behind a forbidden one</b>, so ${lost === 1 ? "it is" : "they are"} lost too.`] : ["Đỉnh nào không bị cấm đều tới được.", "Every allowed node can be reached."], { D: q });
    push(1, ["Lấy tổng trừ số đỉnh cấm?", "Total minus forbidden?"], lost ? [`Được ${num(n - R.length)}, sai: quên các đỉnh bị <b>đỉnh cấm chắn đường</b>.`, `That gives ${numE(n - R.length)}, wrong: it forgets nodes <b>cut off</b> by a forbidden one.`] : ["Lần này đúng, nhưng thường có đỉnh bị <b>đỉnh cấm chắn đường</b>.", "It works here, but often a forbidden node <b>cuts others off</b>."], { wr: true });
    push(2, ["Coi đỉnh cấm là đã thăm", "Treat forbidden nodes as visited"], ["Khi đi bình thường, ta không vào lại đỉnh đã thăm. Vậy là <b>tự động tránh</b> được chúng.", "A walk never re-enters visited nodes, so it <b>avoids them by itself</b>."], { q: [0], lines: [0, 1] });
    if (sm) T.forEach((t, k) => push(2, [`Đỉnh ${t.u}: đếm được ${k + 1}`, `Node ${t.u}: count is ${k + 1}`], t.nw.length ? [`Đi tiếp được: <b>${t.nw.join(", ")}</b>.${t.cl.length ? ` Bị chặn: ${t.cl.join(", ")}.` : ""}`, `Goes on to <b>${t.nw.join(", ")}</b>.${t.cl.length ? ` Blocked: ${t.cl.join(", ")}.` : ""}`] : t.cl.length ? [`Đường tiếp bị chặn: ${t.cl.join(", ")}.`, `The way on is blocked: ${t.cl.join(", ")}.`] : ["Không còn hàng xóm mới.", "No new neighbours."], { D: t.D, u: t.u, nw: t.nw, q: t.q, lines: [2, 3] })); else push(2, ["Đi theo từng vòng", "Walk ring by ring"], ["Mỗi đỉnh vào hàng đợi đúng một lần.", "Each node enters the queue once."], { lines: [2, 3] });
    end([`Tới được <b>${num(answer)}</b> đỉnh.`, `<b>${numE(answer)}</b> node${es(answer)} can be reached.`], ["Mỗi đỉnh và cạnh xem một lần: <b>O(n)</b>.", "Each node and edge once: <b>O(n)</b>."], ["Có chỗ bị cấm? <b>Đánh dấu là đã thăm</b> ngay từ đầu.", "Forbidden places? <b>Mark them visited</b> from the start."], { D: q, lines: [4] });
    return { answer, steps, par, bad, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { par, bad, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const D = st.D || [], nw = st.nw || []; const bh = (i) => { for (let v = par[i]; v >= 0; v = par[v]) if (bad[v]) return true; return false; }; tree("t", par, (i) => (bad[i] ? "red" + (nw.length || st.u != null ? "" : "") : i === st.u ? "g1!" : D.includes(i) ? "g2" : nw.includes(i) ? "g0!" : st.wr && bh(i) ? "red!~" : st.done ? "~" : ""), { r: 15, dy: 50, gap: 58, e: (i) => (bad[i] || bad[par[i]] ? "red~" : nw.includes(i) && par[i] === st.u ? "g1!" : D.includes(i) ? "g2" : "") }); y += 6; if (st.q && st.q.length) chips("q", [["hàng đợi:", "queue:"], ...st.q.map(String)], (_, i) => (i ? "g0" : ""), { size: 13, h: 24 }); }
    if (st.done) ans([`${out} đỉnh`, `${outE} node${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
