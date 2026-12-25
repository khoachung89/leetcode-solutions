const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2316, Count Unreachable Pairs of Nodes in an Undirected Graph. Two nodes cannot reach each other exactly when they are in different groups, so only the group sizes matter. Take the groups one by one and pair each with the nodes that are still left. Viewers play, pause, step or scrub, switch language, change speed and try random small graphs with several groups.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, [[0, 3], [3, 6], [6, 0], [0, 5], [1, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7, [[0, 2], [0, 5], [2, 4], [1, 6], [5, 4]]] },
    ex1: { name: ["Cả đồ thị là một nhóm", "One single group"], input: [3, [[0, 1], [0, 2], [1, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 10), s = new Set(), e = []; for (let q = r(0, n); q--;) { const a = r(0, n - 1), b = r(0, n - 1), k = Math.min(a, b) + "," + Math.max(a, b); if (a !== b && !s.has(k)) { s.add(k); e.push([a, b]); } } return [n, e];
  },
  code: [
    ["gộp hai đầu của mỗi cạnh vào một nhóm          (union-find)", "merge the two ends of every edge into one group          (union-find)"],
    ["còn = n,     cặp = 0", "left = n,     pairs = 0"],
    ["với mỗi nhóm cỡ s:", "for each group of size s:"],
    ["    còn −= s", "    left −= s"],
    ["    cặp += s × còn          (ghép với các đỉnh chưa xét)", "    pairs += s × left          (pair with nodes not handled yet)"],
    ["trả về cặp", "return pairs"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const p = Array.from({ length: n }, (_, i) => i), f = (x) => { while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; }; E.forEach(([a, b]) => { const u = f(a), v = f(b); if (u !== v) p[Math.max(u, v)] = Math.min(u, v); }); const mp = new Map(); for (let i = 0; i < n; i++) { const q = f(i); if (!mp.has(q)) mp.set(q, []); mp.get(q).push(i); } const C = [...mp.values()], T = []; let left = n, ans0 = 0, dbl = 0; C.forEach((c, z) => { const s = c.length; left -= s; ans0 += s * left; dbl += s * (n - s); if (z < 12) T.push({ z, s, left, a: ans0 }); }); const answer = ans0, sm = n <= 14, tot = (n * (n - 1)) / 2;
    push(0, ["Cặp nào không tới được nhau?", "Which pairs cannot reach each other?"], [`Đồ thị có ${num(n)} đỉnh. Đếm các cặp đỉnh <b>không có đường đi</b> giữa chúng.`, `The graph has ${numE(n)} node${es(n)}. Count the pairs with <b>no path</b> between them.`], {});
    push(0, [`Có ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], [`Trong tổng số ${num(tot)} cặp. Hai đỉnh <b>khác nhóm</b> thì không tới được nhau.`, `Out of ${numE(tot)}. Nodes in <b>different groups</b> cannot reach each other.`], { col: 99 });
    push(1, ["Mỗi nhóm nhân với tất cả đỉnh ngoài nhóm?", "Each group times everyone outside it?"], answer ? [`Ra ${num(dbl)}, <b>gấp đôi</b>: cặp nào cũng bị đếm từ cả hai phía.`, `That gives ${numE(dbl)}, <b>twice</b> too many: every pair is counted from both sides.`] : ["Cặp nào cũng sẽ bị <b>đếm hai lần</b>, từ cả hai phía.", "Every pair would be <b>counted twice</b>, once from each side."], { col: 99 });
    push(2, ["Tìm các nhóm trước", "Find the groups first"], [`Gộp hai đầu mỗi cạnh. Được <b>${num(C.length)}</b> nhóm, chỉ cần biết <b>cỡ</b> của chúng.`, `Merge the ends of each edge. We get <b>${numE(C.length)}</b> group${es(C.length)}; only their <b>sizes</b> matter.`], { col: 99, a: null, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Nhóm cỡ ${t.s} × ${t.left} đỉnh còn lại`, `Group of ${t.s} × ${t.left} left`], t.left ? [`Thêm <b>${t.s * t.left}</b> cặp. Tổng: <b>${t.a}</b>.`, `Add <b>${t.s * t.left}</b> pair${es(t.s * t.left)}. Total: <b>${t.a}</b>.`] : [`Không còn đỉnh nào để ghép. Tổng: <b>${t.a}</b>.`, `Nobody is left to pair with. Total: <b>${t.a}</b>.`], { col: 99, cur: t.z, z: t.z + 1, lines: [2, 3, 4] })); else push(2, ["Ghép từng nhóm với phần còn lại", "Pair each group with the rest"], ["Nhóm đã xét rồi thì không ghép lại nữa.", "A group already handled is not used again."], { lines: [2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp không tới được nhau.`, `<b>${numE(answer)}</b> pair${es(answer)} cannot reach each other.`], ["Union-find gần như tuyến tính: <b>O(n + e)</b>.", "Union-find is almost linear: <b>O(n + e)</b>."], ["Đếm cặp giữa các nhóm? Ghép với <b>phần còn lại</b> để khỏi trùng.", "Pairs across groups? Pair with <b>what is left</b> to avoid doubles."], { col: 99, z: T.length, lines: [5] });
    return { answer, steps, n, E: sm ? E : [], C: sm ? C : [], T, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, E, C, T, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đồ thị quá lớn để vẽ)", "(graph too large to draw)"]); else { const kd = ["g0", "g1", "g3", "g4", "g2"], r = 13, rad = (s) => (s === 1 ? 0 : s === 2 ? 22 : Math.max(24, (s * 38) / (2 * Math.PI))), wd = (s) => 2 * rad(s) + 2 * r + 14, rows = [[]]; let w = 0; C.forEach((c, z) => { const q = wd(c.length); if (w + q > W - 12 && rows[rows.length - 1].length) { rows.push([]); w = 0; } rows[rows.length - 1].push(z); w += q; }); const pos = Array(n), ctr = []; let yy = y + 4; rows.forEach((q) => { const R = Math.max(...q.map((z) => (C[z].length === 2 ? 0 : rad(C[z].length)))), tw = q.reduce((a, z) => a + wd(C[z].length), 0); let x = W / 2 - tw / 2; const cy = yy + R + r + 5; q.forEach((z) => { const s = C[z].length, cx = x + wd(s) / 2; ctr[z] = [cx, cy, s]; C[z].forEach((v, k) => { const t = -Math.PI / 2 + (2 * Math.PI * k) / s; pos[v] = s === 1 ? [cx, cy] : s === 2 ? [cx + (k ? 22 : -22), cy] : [cx + rad(s) * Math.cos(t), cy + rad(s) * Math.sin(t)]; }); x += wd(s); }); yy = cy + R + r + 12; }); const gi = Array(n); C.forEach((c, z) => c.forEach((v) => { gi[v] = z; })); const co = (v) => (st.col ? kd[gi[v] % 5] : "g0"), old = (v) => st.cur != null && gi[v] < st.cur; E.forEach(([a, b], i) => g.line("e" + i, pos[a][0], pos[a][1], pos[b][0], pos[b][1], { c: st.col ? (old(a) ? "soft" : co(a)) : "soft", w: 2, dim: old(a) })); for (let v = 0; v < n; v++) g.box("n" + v, pos[v][0], pos[v][1], 2 * r, 2 * r, { t: String(v), size: 14, bold: true, r, c: old(v) ? "soft" : co(v), fill: old(v) ? "pane" : "tint", ink: old(v) ? "soft" : undefined, on: gi[v] === st.cur }); y = yy; if (st.z) chips("t", T.slice(0, st.z).map((t) => `${t.s} × ${t.left} = ${t.s * t.left}`), (_, i) => kd[i % 5] + (i === st.cur ? "!" : ""), { size: 13, h: 25 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
