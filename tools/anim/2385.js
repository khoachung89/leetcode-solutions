const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2385, Amount of Time for Binary Tree to Be Infected. The infection also climbs to the parent, so remember every parent first. Then the tree is an ordinary map with up to three neighbours per node, and each minute adds one more ring. Viewers play, pause, step or scrub, switch language, change speed and try random small trees with distinct values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 9, 2, 5, 8, null, 1, null, null, 6], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 3, null, 4, 10, 6, 9, 2], 3] },
    ex1: { name: ["Bắt đầu từ lá cuối đường", "From the end of a path"], input: [[1, 2, null, 3, null, 4, null, 5], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 10), v = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [v[i], v[j]] = [v[j], v[i]]; } const out = [v[0]]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(v[k++]); open++; } } } return [out, v[r(0, n - 1)]];
  },
  code: [
    ["duyệt cây:   cha[con] = nút          (để đi ngược lên được)", "walk the tree:   parent[child] = node          (so we can go up)"],
    ["đã nhiễm = {start},     phút = 0", "infected = {start},     minute = 0"],
    ["lặp:", "repeat:"],
    ["    mới = con trái, con phải và cha của các nút vừa nhiễm,   nếu chưa nhiễm", "    new = left, right and parent of the latest nodes,   if healthy"],
    ["    mới rỗng thì dừng;   không thì nhiễm hết và phút += 1", "    stop if new is empty;   otherwise infect them all, minute += 1"],
    ["trả về phút", "return minute"],
  ],

  record([L, start]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1;
    const s0 = N.findIndex((t) => t.v === start), ds = Array(n).fill(-1), R = [[s0]]; ds[s0] = 0; for (;;) { const q = []; for (const i of R[R.length - 1]) for (const j of [N[i].l, N[i].r, N[i].p]) if (j >= 0 && ds[j] < 0) { ds[j] = R.length; q.push(j); } if (!q.length) break; R.push(q); } const answer = R.length - 1, sm = n <= 15 && D <= 7; const dn = Array(n).fill(false); dn[s0] = true; for (let i = 0; i < n; i++) if (N[i].p >= 0 && dn[N[i].p]) dn[i] = true; const miss = dn.filter((x) => !x).length;
    push(0, [`Bệnh bắt đầu ở nút ${num(start)}`, `The infection starts at ${numE(start)}`], ["Mỗi phút, bệnh lây sang <b>mọi nút kề</b>: hai con và cả nút cha. Bao lâu thì cả cây bị nhiễm?", "Every minute it spreads to <b>all neighbours</b>: both children and the parent. How long until the whole tree has it?"], { m: 0 });
    push(0, [`${num(answer)} phút`, `${numE(answer)} minute${es(answer)}`], ["Đó là khoảng cách tới <b>nút xa nhất</b>. Số nhỏ dưới mỗi nút là phút bị nhiễm.", "That is the distance to the <b>farthest node</b>. The small number shows each node's minute."], { m: answer, num: true });
    push(1, ["Chỉ đi xuống các con?", "Only go down to the children?"], miss ? [`Nút không biết cha mình là ai. Chỉ đi xuống thì <b>bỏ sót ${num(miss)} nút</b>.`, `Nodes do not know their parent. Going only down <b>misses ${numE(miss)} node${es(miss)}</b>.`] : ["Ở đây start là gốc nên đủ, nhưng nói chung phải <b>đi ngược lên cha</b> nữa.", "Start is the root here, so it works, but in general we must <b>climb up</b> too."], { m: 0, dn });
    push(2, ["Ghi lại cha của mỗi nút", "Remember every parent"], ["Duyệt cây một lượt. Giờ mỗi nút có <b>tối đa ba hàng xóm</b>, đi được cả hai chiều.", "One walk over the tree. Now each node has <b>up to three neighbours</b>, both ways."], { m: 0, par: true, lines: [0, 1] });
    if (sm) R.slice(1).forEach((q, k) => push(2, [`Phút ${k + 1}: nhiễm thêm ${q.map((i) => N[i].v).join(", ")}`, `Minute ${k + 1}: ${q.map((i) => N[i].v).join(", ")}`], q.some((i) => ds[i] === k + 1 && i === N[R[k].find((j) => N[j].p === i) ?? 0].p) ? ["Có nút bị lây <b>từ con lên cha</b>.", "Some of it goes <b>from a child up to its parent</b>."] : ["Lây xuống các con còn khoẻ.", "It goes down to healthy children."], { m: k + 1, num: true, cur: k + 1, lines: [2, 3, 4] })); else push(2, ["Lây từng vòng một", "One ring at a time"], ["Mỗi phút thêm đúng các nút cách start thêm 1 bước.", "Each minute adds the nodes one step farther from start."], { m: answer, lines: [2, 3, 4] });
    end([`Cả cây bị nhiễm sau <b>${num(answer)}</b> phút.`, `The whole tree is infected after <b>${numE(answer)}</b> minute${es(answer)}.`], ["Mỗi nút được thăm một lần: <b>O(n)</b>.", "Each node is visited once: <b>O(n)</b>."], ["Cần đi lên trong cây? <b>Lưu cha</b> rồi coi cây như đồ thị.", "Need to go up a tree? <b>Store parents</b> and treat it as a graph."], { m: answer, num: true, lines: [5] });
    return { answer, steps, N: sm ? N : [], rk, n, D, sm, ds, s0, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, n, D, sm, ds, s0, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(46, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(9.5, Math.min(15, cw / 2 - 1)), dy = 46, y0 = y + r + 3, Y = (d) => y0 + d * dy, far = Math.max(...ds); N.forEach((t, i) => { if (t.p < 0) return; const inf = Math.max(ds[i], ds[t.p]) <= st.m, now = st.cur && Math.max(ds[i], ds[t.p]) === st.cur, up = ds[t.p] > ds[i], a = up ? [X(rk[i]), Y(t.d), X(rk[t.p]), Y(t.d - 1)] : [X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d)], L0 = Math.hypot(a[2] - a[0], a[3] - a[1]), k = 1 - (r + 3) / L0; g.line("e" + i, a[0], a[1], now ? a[0] + (a[2] - a[0]) * k : a[2], now ? a[1] + (a[3] - a[1]) * k : a[3], { c: now ? "g1" : st.par ? "g3" : inf ? "red" : "soft", w: now ? 3.4 : st.par ? 2.8 : 1.8, arrow: !!now }); }); N.forEach((t, i) => { const on = ds[i] <= st.m, now = st.cur === ds[i] || (st.m === 0 && i === s0), c = st.dn ? (i === s0 ? "red" : st.dn[i] ? "g1" : "soft") : now ? (i === s0 ? "red" : "g1") : on ? "red" : "g0"; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(14, r + 1), bold: true, r, c, fill: st.dn && !st.dn[i] ? "pane" : "tint", on: now || (st.done && ds[i] === far), dash: !!st.dn && !st.dn[i] }); if (st.num && on) g.text("t" + i, X(rk[i]), Y(t.d) + r + 8, String(ds[i]), { size: 11.5, bold: true, c: now ? "g1" : "red" }); }); y = Y(D - 1) + r + 22; }
    if (st.done) ans([`${out} phút`, `${outE} minute${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
