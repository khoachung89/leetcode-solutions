const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2250, Count Number of Rectangles Containing Each Point. A rectangle holds the point when its top right corner is neither lower nor further left. Heights are at most 100, so group rectangles by height, sort the lengths in every group, and binary search each group high enough. Viewers play, pause, step or scrub, switch language, change speed and try random a few small rectangles and points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 1], [2, 3], [5, 3], [3, 5], [1, 5], [6, 2]], [[3, 2], [2, 4], [5, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 3], [2, 5]], [[2, 1], [1, 4]]] },
    ex1: { name: ["Điểm nằm ngoài một chút", "Points just outside"], input: [[[5, 5]], [[5, 5], [6, 5], [5, 6]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), mk = (k) => { const q = [], s = new Set(); while (q.length < k) { const a = [r(1, 7), r(1, 5)]; if (!s.has(String(a))) { s.add(String(a)); q.push(a); } } return q; }; return [mk(r(1, 7)), mk(r(1, 4))];
  },
  code: [
    ["gom hình chữ nhật theo chiều cao,   sắp chiều dài trong mỗi nhóm", "group rectangles by height,   sort the lengths in each group"],
    ["với mỗi điểm (x, y):", "for each point (x, y):"],
    ["    với mỗi chiều cao h từ y tới 100:", "    for each height h from y to 100:"],
    ["        cộng số chiều dài ≥ x trong nhóm h          (tìm nhị phân)", "        add how many lengths in group h are ≥ x          (binary search)"],
    ["trả về các kết quả", "return the results"],
  ],

  record([R, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mx = Math.max(...R.map((v) => v[0]), ...P.map((v) => v[0])), my = Math.max(...R.map((v) => v[1]), ...P.map((v) => v[1])), sm = mx <= 9 && my <= 7, B = new Map(); R.forEach(([l, h]) => { if (!B.has(h)) B.set(h, []); B.get(h).push(l); }); for (const v of B.values()) v.sort((a, b) => a - b); const Hs = [...B.keys()].sort((a, b) => a - b), cnt = (L, x) => { let lo = 0, hi = L.length; while (lo < hi) { const m = (lo + hi) >> 1; if (L[m] >= x) hi = m; else lo = m + 1; } return L.length - lo; }, answer = P.map(([x, y]) => Hs.reduce((a, h) => a + (h >= y ? cnt(B.get(h), x) : 0), 0)), D = {}; if (sm) R.forEach(([l, h]) => { D[l + "," + h] = (D[l + "," + h] || 0) + 1; }); const nb = [num(R.length * P.length), numE(R.length * P.length)];
    push(0, ["Điểm nằm trong bao nhiêu hình?", "How many rectangles hold each point?"], ["Mọi hình chữ nhật có góc dưới trái ở <b>gốc toạ độ</b>. Biên cũng tính là trong.", "Every rectangle has its lower left corner at <b>the origin</b>. The edge counts as inside."], { o: true, q: 0 });
    push(0, sm ? [`Kết quả: ${answer.join(", ")}`, `Result: ${answer.join(", ")}`] : ["Mỗi điểm một kết quả", "One count per point"], ["Lần lượt cho từng điểm.", "In the order of the points."], { o: true, res: P.length });
    push(1, ["So từng điểm với từng hình?", "Compare every point with every rectangle?"], [`Ở đây chỉ ${nb[0]} phép, nhưng 50.000 điểm × 50.000 hình là <b>2,5 tỉ</b>.`, `Only ${nb[1]} checks here, but 50,000 points × 50,000 rectangles is <b>2.5 billion</b>.`], { o: true, q: 0 });
    push(2, ["Chỉ cần nhìn góc trên phải", "Only the top right corner matters"], ["Hình chứa điểm khi góc của nó <b>không thấp hơn</b> và <b>không ở bên trái</b> điểm.", "A rectangle holds the point when its corner is <b>not lower</b> and <b>not to the left</b> of it."], { q: 0, sh: true });
    push(2, ["Chiều cao chỉ tới 100", "Heights go only up to 100"], ["Gom góc theo <b>chiều cao</b>, sắp chiều dài trong mỗi hàng.", "Group the corners by <b>height</b> and sort the lengths in every row."], { row: -1, lines: [0] });
    if (sm) P.forEach(([x, y], z) => { let t = 0; if (z === 0) { const L = Hs.filter((h) => h >= y); L.forEach((h) => { const c = cnt(B.get(h), x); t += c; push(2, [`Điểm (${x}, ${y}), hàng cao ${h}: thêm ${c}`, `Point (${x}, ${y}), height ${h}: ${c} more`], [`Tìm nhị phân chiều dài ≥ ${x}. Tổng: <b>${t}</b>.`, `Binary search for lengths ≥ ${x}. Total: <b>${t}</b>.`], { q: z, sh: true, row: h, t, res: 0, lines: [2, 3] }); }); if (!L.length) push(2, [`Điểm (${x}, ${y}): 0 hình`, `Point (${x}, ${y}): 0 rectangles`], ["Không hình nào đủ cao.", "None is tall enough."], { q: z, sh: true, res: 1, lines: [2] }); } else push(2, [`Điểm (${x}, ${y}): ${answer[z]} hình`, `Point (${x}, ${y}): ${answer[z]} rectangle${es(answer[z])}`], [`Các hàng từ chiều cao ${y} trở lên, chiều dài ≥ ${x}.`, `Rows of height ${y} and up, lengths ≥ ${x}.`], { q: z, sh: true, res: z + 1, lines: [2, 3] }); }); else push(2, ["Mỗi điểm: tối đa 100 lần tìm", "Each point: at most 100 searches"], ["Chỉ xét các nhóm đủ cao.", "Only the groups that are tall enough."], { lines: [2, 3] });
    end(["Đếm xong cho mọi điểm.", "Every point is counted."], ["Sắp một lần, rồi mỗi điểm ≤ 100 lần tìm nhị phân: <b>O(R·log R + P·100·log R)</b>.", "Sort once, then ≤ 100 binary searches per point: <b>O(R·log R + P·100·log R)</b>."], ["Hai chiều mà một chiều <b>rất nhỏ</b>? Duyệt thẳng chiều nhỏ đó.", "Two dimensions and one is <b>tiny</b>? Just loop over the tiny one."], { res: P.length, lines: [4] });
    return { answer, steps, R: sm ? R : [], P: sm ? P : [], D, mx, my, sm, out: sm ? answer.join(", ") : num(P.length) + " kết quả", outE: sm ? answer.join(", ") : numE(P.length) + " results", answer };
  },

  draw(st, g, { R, P, D, mx, my, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(toạ độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const s = Math.min(36, (W - 60) / mx), v = 32, xo = W / 2 - (s * mx) / 2 + 6, yb = y + 14 + v * my, X = (p) => xo + p * s, Y = (q) => yb - q * v; g.line("ax", X(0), yb, X(mx) + 12, yb, { c: "soft", w: 1.6 }); g.line("ay", X(0), yb, X(0), Y(my) - 10, { c: "soft", w: 1.6 }); for (let p = 1; p <= mx; p++) g.text("tx" + p, X(p), yb + 13, String(p), { size: 12, c: "soft" }); for (let q = 1; q <= my; q++) g.text("ty" + q, X(0) - 13, Y(q), String(q), { size: 12, c: st.row === q ? "g1" : "soft", bold: st.row === q }); const Q = st.q != null ? P[st.q] : null; if (st.sh) g.box("sh", (X(Q[0]) + X(mx) + 12) / 2, (Y(Q[1]) + Y(my) - 10) / 2, X(mx) + 12 - X(Q[0]), Y(Q[1]) - Y(my) + 10, { t: "", r: 0, c: "g2", fill: "tint", dash: true, layer: 0 }); if (st.row > 0) g.line("rw", X(Q[0]), Y(st.row), X(mx) + 12, Y(st.row), { c: "g1", w: 3 }); if (st.row === -1) for (let q = 1; q <= my; q++) g.line("rl" + q, X(0), Y(q), X(mx) + 12, Y(q), { c: "line", w: 2 }); if (st.o) R.forEach(([a, b], i) => { g.line("ra" + i, X(0), Y(b), X(a), Y(b), { c: "g0", w: 1.6 }); g.line("rb" + i, X(a), Y(b), X(a), yb, { c: "g0", w: 1.6 }); }); Object.keys(D).forEach((k) => { const [a, b] = k.split(",").map(Number), ins = Q && a >= Q[0] && b >= Q[1], c = st.sh ? (ins ? "g2" : "soft") : "g0"; g.box("d" + k, X(a), Y(b), 15, 15, { t: D[k] > 1 ? String(D[k]) : "", size: 11, bold: true, r: 8, c, fill: "solid" }); }); if (Q) g.box("q", X(Q[0]), Y(Q[1]), 22, 22, { t: "", r: 11, c: "red", fill: "none", on: true, layer: 2 }); y = yb + 30; chips("p", P.map(([a, b], i) => `(${a}, ${b})${st.res > i ? " → " + answer[i] : st.q === i && st.t != null ? " → " + st.t : ""}`), (_, i) => (st.res > i && st.q !== i ? "g2" : st.q === i ? "red!" : ""), { size: 13.5, h: 26 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
