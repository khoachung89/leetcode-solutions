const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1584, Min Cost to Connect All Points. Grow one connected group from a single point. Each time bring in the outside point that is cheapest to reach, then see whether the newcomer offers the others a cheaper link. Viewers play, pause, step or scrub, switch language, change speed and try random points on a grid.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0], [2, 1], [1, 4], [8, 3], [10, 5], [7, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]] },
    ex1: { name: ["Các điểm thẳng hàng", "Points in a line"], input: [[[0, 0], [0, 1], [0, 2], [0, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), P = []; for (let q = r(1, 7); q--;) { const a = r(-4, 8), b = r(-4, 8); if (!S.has(a + "," + b)) { S.add(a + "," + b); P.push([a, b]); } } return [P];
  },
  code: [
    ["giá[v] = ∞,     riêng điểm đầu = 0,     tổng = 0", "cost[v] = ∞,     except the first point = 0,     total = 0"],
    ["lặp n lần:", "repeat n times:"],
    ["    u = điểm ngoài nhóm có giá nhỏ nhất", "    u = outside point with the least cost"],
    ["    đưa u vào nhóm,     tổng + giá[u]", "    bring u into the group,     total + cost[u]"],
    ["    với mỗi v còn ngoài nhóm:     giá[v] = min(giá[v], khoảng cách u đến v)", "    for each v still outside:     cost[v] = min(cost[v], distance u to v)"],
    ["trả về tổng", "return total"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, d = (a, b) => Math.abs(P[a][0] - P[b][0]) + Math.abs(P[a][1] - P[b][1]), B = Array(n).fill(Infinity), pr = Array(n).fill(-1), In = Array(n).fill(false), T = [], E = []; B[0] = 0; let answer = 0; for (let q = 0; q < n; q++) { let u = -1; for (let i = 0; i < n; i++) if (!In[i] && (u < 0 || B[i] < B[u])) u = i; In[u] = true; answer += B[u]; if (pr[u] >= 0) E.push([pr[u], u]); const ch = [], w = B[u]; for (let v = 0; v < n; v++) if (!In[v]) { const z = d(u, v); if (z < B[v]) { B[v] = z; pr[v] = u; ch.push(v); } } if (n <= 8) T.push({ u, w, ch, t: answer, In: In.slice(), B: B.map((x) => (x === Infinity ? null : x)), pr: pr.slice(), e: E.length }); } const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0v = Math.min(...ys), y1v = Math.max(...ys), sx = Math.max(1, x1 - x0), sy = Math.max(1, y1v - y0v), Z = P.map(([a, b]) => [x1 === x0 ? 0.5 : (a - x0) / sx, y1v === y0v ? 0.5 : 1 - (b - y0v) / sy]), okd = Z.every((a, i) => Z.every((b, j) => j <= i || Math.hypot((a[0] - b[0]) * 270, (a[1] - b[1]) * 170) >= 27)), sm = n <= 8 && okd && answer <= 9999, nm = (i) => "ABCDEFGH"[i], NN = []; let comp = 1; if (n > 1 && n <= 8) { const f = P.map((_, i) => i), rt = (x) => (f[x] === x ? x : (f[x] = rt(f[x]))); for (let i = 0; i < n; i++) { let b = -1; for (let j = 0; j < n; j++) if (j !== i && (b < 0 || d(i, j) < d(i, b))) b = j; NN.push([i, b]); f[rt(i)] = rt(b); } comp = new Set(P.map((_, i) => rt(i))).size; }
    push(0, ["Nối mọi điểm với chi phí nhỏ nhất", "Connect every point at the least cost"], ["Nối hai điểm tốn <b>|chênh x| + |chênh y|</b>. Cần mọi điểm đi tới được nhau.", "Joining two points costs <b>|x difference| + |y difference|</b>. Every point must be reachable from every other."], { E: [] });
    push(0, [`Ít nhất ${num(answer)}`, `At least ${numE(answer)}`], n > 1 && n <= 7 ? [`${E.map(([a, b]) => d(a, b)).join(" + ")} = ${num(answer)}.`, `${E.map(([a, b]) => d(a, b)).join(" + ")} = ${numE(answer)}.`] : n === 1 ? ["Chỉ có một điểm.", "There is only one point."] : [`Cần ${num(n - 1)} đường nối.`, `It takes ${numE(n - 1)} links.`], { E });
    push(1, ["Mỗi điểm nối với điểm gần nhất?", "Join each point to its nearest?"], comp > 1 ? [`Ra <b>${comp} cụm rời nhau</b>, chưa đi hết được.`, `That leaves <b>${comp} separate groups</b>.`] : ["Dễ thành <b>nhiều cụm rời nhau</b>. Ở đây thì may mắn liền một khối.", "That can leave <b>several separate groups</b>. Here it happens to hold together."], { E: comp > 1 ? NN : [], bad: comp > 1 });
    push(2, ["Cho một nhóm lớn dần", "Let one group grow"], ["Bắt đầu với điểm A. Mỗi lần kéo vào điểm ngoài nhóm có <b>đường nối rẻ nhất</b> tới nhóm. Đường rẻ nhất ra khỏi nhóm luôn an toàn để chọn.", "Start with point A. Each time pull in the outside point with the <b>cheapest link</b> to the group. The cheapest link leaving the group is always safe."], { E: [], B: sm ? P.map((_, i) => (i ? null : 0)) : [], In: P.map(() => false), lines: [0] });
    if (sm) T.forEach((t, q) => push(2, q ? [`Kéo ${nm(t.u)} vào: + ${t.w}, tổng ${t.t}`, `Pull in ${nm(t.u)}: + ${t.w}, total ${t.t}`] : ["Bắt đầu từ A", "Start from A"], t.ch.length ? [`Từ ${nm(t.u)}, nối tới ${t.ch.map((v) => `${nm(v)} (${t.B[v]})`).join(", ")} rẻ hơn trước.`, `From ${nm(t.u)}, links to ${t.ch.map((v) => `${nm(v)} (${t.B[v]})`).join(", ")} are cheaper than before.`] : q === n - 1 ? ["Mọi điểm đã vào nhóm.", "Every point is in the group."] : ["Không có đường nối nào rẻ hơn.", "No link gets cheaper."], { E: E.slice(0, t.e), B: t.B, In: t.In, u: t.u, pr: t.pr, lines: [1, 2, 3, 4] })); else push(2, ["Kéo vào từng điểm", "Pull in point by point"], [`${num(n)} lượt, mỗi lượt xem mọi điểm.`, `${numE(n)} rounds, each scanning all points.`], { E: [], lines: [1, 2, 3, 4] });
    end([`Chi phí nhỏ nhất: <b>${num(answer)}</b>.`, `The least cost: <b>${numE(answer)}</b>.`], ["n lượt, mỗi lượt xem n điểm: <b>O(n²)</b>.", "n rounds over n points: <b>O(n²)</b>."], ["Nối tất cả với tổng nhỏ nhất là <b>cây khung nhỏ nhất</b>. Mọi cặp đều nối được thì dùng Prim với mảng.", "Connecting everything cheaply is a <b>minimum spanning tree</b>. When all pairs may be joined, use Prim with an array."], { E, lines: [5] });
    return { answer, steps, P: sm ? P : [], Z: sm ? Z : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, Z, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều điểm để vẽ)", "(too many points to draw)"]); else { const nm = (i) => "ABCDEFGH"[i], w = Math.min(W - 50, 380), X = (i) => W / 2 + (Z[i][0] - 0.5) * w, y0 = y + 20, Yv = (i) => y0 + Z[i][1] * 170, r = 12, ln = (k, a, b, o) => { const dx = X(b) - X(a), dy = Yv(b) - Yv(a), L = Math.hypot(dx, dy) || 1; g.line(k, X(a) + (dx / L) * r, Yv(a) + (dy / L) * r, X(b) - (dx / L) * r, Yv(b) - (dy / L) * r, o); }; if (st.pr) st.pr.forEach((p, v) => { if (p >= 0 && !st.In[v]) ln("c" + v, p, v, { c: "g3", w: 1.6, dash: true }); }); st.E.forEach(([a, b], q) => ln("e" + a + "_" + b, a, b, { c: st.bad ? "red" : "g2", w: 3 })); for (let i = 0; i < n; i++) { const inn = st.In && st.In[i]; g.box("p" + i, X(i), Yv(i), 2 * r, 2 * r, { t: nm(i), size: 14, bold: true, r, c: st.u === i ? "g1" : inn || st.done ? "g2" : "g0", fill: "tint", on: st.u === i }); } y = y0 + 170 + 18; if (st.B) { note("lg", ["giá rẻ nhất để kéo vào nhóm:", "cheapest link into the group:"], { size: 14 }); cells("d", st.B.map((v, i) => (st.In[i] ? "✓" : v == null ? "" : String(v))), (v, i) => (st.u === i ? "g1" : st.In[i] ? "g2" : "g3"), { idx: false, max: 40, h: 28, size: 15 }); const cw = Math.min(40, (W - 14) / n); y += 4; for (let i = 0; i < n; i++) g.text("dn" + i, W / 2 + (i - (n - 1) / 2) * cw, y + 4, nm(i), { size: 13 }); y += 14; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
