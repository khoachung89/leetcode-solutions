const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3543, Maximum Weighted K-Edge Path. The heaviest path so far can overshoot later, so keeping one best value fails. Keep every reachable sum below t for each node, one edge at a time; adding an edge just shifts a whole row. Viewers play, pause, step or scrub, switch language, change speed and try random networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[0, 1, 3], [0, 2, 2], [1, 2, 2], [1, 3, 4], [2, 3, 3], [2, 4, 5], [3, 4, 1]], 3, 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[0, 1, 1], [1, 2, 2]], 2, 4] },
    ex1: { name: ["Không đường nào đủ nhẹ", "No path is light enough"], input: [3, [[0, 1, 6], [1, 2, 8]], 1, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), e = []; for (let a = 0; a + 1 < n; a++) for (let b = a + 1; b < n && b < a + 3; b++) if (r(0, 9) < 8) e.push([a, b, r(1, 5)]); return [n, e, r(1, 3), r(4, 10)];
  },
  code: [
    ["tới[v] = {0} với mọi đỉnh v      (đường 0 cạnh)", "reach[v] = {0} for every node v      (paths with 0 edges)"],
    ["lặp k lần:", "repeat k times:"],
    ["    mới[v] = rỗng;   với mỗi cạnh u → v nặng w:", "    next[v] = empty;   for each edge u → v of weight w:"],
    ["        thêm s + w vào mới[v] với mọi s trong tới[u],   nếu s + w < t", "        add s + w to next[v] for every s in reach[u],   if s + w < t"],
    ["    tới = mới", "    reach = next"],
    ["return tổng lớn nhất trong mọi tới[v],   hoặc −1", "return the largest sum in any reach[v],   or −1"],
  ],

  record([n, E, k, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let R = Array.from({ length: n }, () => { const a = new Uint8Array(t); a[0] = 1; return a; }); const H = n <= 7 && k <= 6 ? [R] : null, cut = []; for (let j = 0; j < k; j++) { const N = Array.from({ length: n }, () => new Uint8Array(t)); let c = 0; for (const [u, v, w] of E) for (let s = 0; s < t; s++) if (R[u][s]) { if (s + w < t) N[v][s + w] = 1; else c++; } R = N; if (H) H.push(R); cut.push(c); } let answer = -1, bv = -1; R.forEach((a, v) => { for (let s = t - 1; s > answer; s--) if (a[s]) { answer = s; bv = v; } }); const way = []; if (H && answer >= 0) { let v = bv, s = answer; for (let j = k; j > 0; j--) { const e = E.findIndex(([a, b, w]) => b === v && s >= w && H[j - 1][a][s - w]); way.unshift(e); s -= E[e][2]; v = E[e][0]; } } const sn = (j) => (H ? { m: H[j].map((a) => [...a]), j } : { j }), cn = (j) => (H ? H[j].reduce((a, q) => a + q.reduce((x, z) => x + z, 0), 0) : 0);
    push(0, [`Đường đi đúng ${num(k)} cạnh`, `A path of exactly ${numE(k)} edge${es(k)}`], [`Bắt đầu và kết thúc ở đâu cũng được. Tổng lớn nhất nhưng phải <b>nhỏ hơn ${num(t)}</b>.`, `Start and end anywhere. The largest sum that stays <b>below ${numE(t)}</b>.`], { way });
    push(0, answer < 0 ? ["Ở đây không có đường nào", "Here there is no such path"] : [`Tốt nhất: ${num(answer)}`, `The best: ${numE(answer)}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : k ? [`${way.length ? way.map((e) => E[e][2]).join(" + ") + ` = <b>${num(answer)}</b>` : num(answer)}.`, `${way.length ? way.map((e) => E[e][2]).join(" + ") + ` = <b>${numE(answer)}</b>` : numE(answer)}.`] : ["Không đi cạnh nào, tổng là 0.", "With no edges the sum is 0."], { way });
    push(1, ["Giữ đường nặng nhất tới mỗi đỉnh?", "Keep the heaviest path to each node?"], [`Nó có thể <b>vượt ${num(t)}</b> ở bước sau, trong khi đường nhẹ hơn thì không.`, `It may <b>pass ${numE(t)}</b> on the next step while a lighter one would not.`], {});
    push(1, ["Liệt kê mọi đường?", "List every path?"], ["Số đường <b>bùng nổ</b>. Nhưng t chỉ tới 600, nên số <b>tổng khác nhau</b> rất ít.", "Paths <b>explode</b>. But t is at most 600, so there are few <b>different sums</b>."], {});
    push(2, ["Nhớ mọi tổng đạt được", "Remember every reachable sum"], ["Mỗi hàng là một đỉnh, mỗi cột là một tổng. Đi 0 cạnh thì tổng nào cũng là <b>0</b>.", "Each row is a node, each column a sum. With 0 edges every sum is <b>0</b>."], { ...sn(0), lines: [0] });
    for (let j = 1; j <= Math.min(k, 6); j++) push(2, [`Đường ${j} cạnh`, `Paths of ${j} edge${es(j)}`], [`Qua cạnh nặng w thì cả hàng <b>dịch sang phải w ô</b>.${cut[j - 1] ? ` Bỏ ${num(cut[j - 1])} tổng chạm mức ${num(t)}.` : ""}`, `Along an edge of weight w the whole row <b>shifts right by w</b>.${cut[j - 1] ? ` ${numE(cut[j - 1])} sum${es(cut[j - 1])} reaching ${numE(t)} dropped.` : ""}`], { ...sn(j), lines: [1, 2, 3, 4] });
    push(2, answer < 0 ? ["Bảng trống", "The table is empty"] : ["Lấy ô xa nhất về bên phải", "Take the rightmost cell"], answer < 0 ? ["Không có đường nào thỏa.", "No path qualifies."] : [`Đó là <b>${num(answer)}</b>, ở đỉnh ${bv}.`, `That is <b>${numE(answer)}</b>, at node ${bv}.`], { ...sn(k), hit: answer < 0 ? null : [bv, answer], lines: [5] });
    end(answer < 0 ? ["Không có đường nào: <b>−1</b>.", "No such path: <b>−1</b>."] : [`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["k lượt, mỗi lượt duyệt các cạnh và t tổng: <b>O(k · E · t)</b>.", "k rounds over the edges and t sums: <b>O(k · E · t)</b>."], ["Có chặn trên thì một giá trị tốt nhất <b>không đủ</b>. Nhớ cả tập tổng.", "With an upper limit one best value is <b>not enough</b>. Keep the whole set of sums."], { way, ...sn(k), hit: answer < 0 ? null : [bv, answer], lines: [5] });
    return { answer, steps, n, E, k, t };
  },

  draw(st, g, { n, E, k, t, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const P = [0, [[.5, .5]], [[0, .5], [1, .5]], [[0, .5], [.5, 0], [1, .8]], [[0, .5], [.5, 0], [.5, 1], [1, .5]], [[0, .4], [.45, 0], [.3, 1], [1, .1], [.88, 1]], [[0, .4], [.36, 0], [.22, 1], [.78, 0], [.64, 1], [1, .6]]][n]; if (!P) note("b", ["(quá nhiều đỉnh để vẽ)", "(too many nodes to draw)"]); else { const wy = new Set(st.way || []), wn = new Set((st.way || []).flatMap((e) => [E[e][0], E[e][1]])); y = 10; const G = graph("g", P, E.map(([u, v]) => [u, v]), (i) => (wn.has(i) ? "g2!" : ""), (j) => (wy.has(j) ? "g2!" : ""), { arrow: true, h: 156, w: Math.min(W - 40, 380) }); E.forEach(([u, v, w], j) => g.box("w" + j, (G.X(u) + G.X(v)) / 2, (G.Y(u) + G.Y(v)) / 2, 20, 18, { t: w, size: 14, bold: true, r: 5, layer: 2, edge: 0, ink: wy.has(j) ? "g2" : "soft" })); y += 2;
    if (st.m && t <= 14) { const sw = 54, c = Math.min(36, (W - sw - 8) / t), rh = 24, x0 = (W - sw - t * c) / 2 + sw; g.text("hd", x0 - sw / 2 - 2, y + 8, ["tổng", "sum"], { size: 13 }); for (let s = 0; s < t; s++) g.text("h" + s, x0 + (s + .5) * c, y + 8, s, { size: 13 }); y += 18; st.m.forEach((q, v) => { g.text("v" + v, x0 - sw / 2 - 2, y + rh / 2, [`đỉnh ${v}`, `node ${v}`], { size: 13, c: "ink" }); q.forEach((b, s) => { const hit = st.hit && st.hit[0] === v && st.hit[1] === s; g.box(`c${v}_${s}`, x0 + (s + .5) * c, y + rh / 2, c - 4, rh - 4, { r: 4, t: b ? "●" : "", size: 13, ...look(hit ? "g2#" : b ? "g0" : "") }); }); y += rh; }); y += 6; note("n", [`● tổng đạt được bằng đúng ${st.j} cạnh`, `● sums reached with exactly ${st.j} edge${st.j === 1 ? "" : "s"}`], { size: 13 }); } }
    if (st.done) ans(answer < 0 ? "−1" : [`tổng ${answer}`, `sum ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
