const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1615, Maximal Network Rank. Count the roads at each city. For a pair, add the two counts and take one away if a road joins them directly, since that road was counted twice. Viewers play, pause, step or scrub, switch language, change speed and try random road maps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[1, 3], [1, 4], [0, 1], [0, 3], [3, 5], [2, 4], [4, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 1], [0, 3], [1, 2], [1, 3]]] },
    ex1: { name: ["Hai cụm tách rời", "Two separate groups"], input: [6, [[0, 1], [0, 2], [3, 4], [3, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 7), E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r(0, 9) < 4) E.push([i, j]); return [n, E];
  },
  code: [
    ["bậc[i] = số đường chạm thành phố i,     kề[i][j] = có đường nối thẳng không", "degree[i] = roads touching city i,     adjacent[i][j] = joined directly or not"],
    ["tốt nhất = 0", "best = 0"],
    ["với mọi cặp i &lt; j:", "for every pair i &lt; j:"],
    ["    hạng = bậc[i] + bậc[j]     − 1 nếu i, j kề nhau", "    rank = degree[i] + degree[j]     − 1 if i, j are adjacent"],
    ["    tốt nhất = max(tốt nhất, hạng)", "    best = max(best, rank)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = Array(n).fill(0), K = new Set(); E.forEach(([a, b]) => { D[a]++; D[b]++; K.add(a * n + b); K.add(b * n + a); }); const rk = (i, j) => D[i] + D[j] - (K.has(i * n + j) ? 1 : 0); let answer = 0, bp = null; const T = []; for (let i = 0; i + 1 < n; i++) { let q = -1, v = -1; for (let j = i + 1; j < n; j++) { const z = rk(i, j); if (z > v) { v = z; q = j; } } const up = v > answer || !bp; if (up) { answer = v; bp = [i, q]; } if (n <= 8) T.push({ i, j: q, v, up, best: answer }); } const sm = n <= 8, [p, q] = bp, od = D.map((_, i) => i).sort((x, z) => D[z] - D[x] || x - z), t2 = [od[0], od[1]].sort((x, z) => x - z), tv = rk(t2[0], t2[1]), bad = tv < answer, adj = K.has(p * n + q), f = (i, j) => `${D[i]} + ${D[j]}${K.has(i * n + j) ? " − 1" : ""} = ${rk(i, j)}`;
    push(0, ["Hai thành phố chạm nhiều đường nhất", "Two cities touching the most roads"], ["Hạng của một cặp là số đường <b>chạm ít nhất một</b> trong hai thành phố. Tìm hạng lớn nhất.", "A pair's rank is how many roads <b>touch at least one</b> of the two cities. Find the largest rank."], {});
    push(0, [`Hạng lớn nhất: ${num(answer)}`, `Largest rank: ${numE(answer)}`], [`Cặp ${p} và ${q}.`, `Cities ${p} and ${q}.`], { s: bp });
    push(1, ["Lấy hai thành phố nhiều đường nhất?", "Take the two busiest cities?"], bad ? [`Chọn ${t2[0]} và ${t2[1]} chỉ được <b>${tv}</b>: có đường nối thẳng nên đường đó <b>bị đếm hai lần</b>. Khi bậc bằng nhau phải xét kỹ.`, `Picking ${t2[0]} and ${t2[1]} gives only <b>${tv}</b>: the road between them is <b>counted twice</b>. Ties need care.`] : ["Ở đây thì đúng, nhưng khi bậc bằng nhau, cặp có <b>đường nối thẳng</b> sẽ kém đi 1.", "It works here, but with equal degrees, a pair <b>joined directly</b> loses 1."], { s: t2, bad, dg: true });
    push(2, ["Đếm đường ở mỗi thành phố", "Count the roads at each city"], ["Hạng = bậc của hai thành phố cộng lại, <b>trừ 1 nếu có đường nối thẳng</b>. Có bậc và bảng kề rồi thì mỗi cặp tính tức thì.", "Rank = the two degrees added, <b>minus 1 if joined directly</b>. With degrees and an adjacency table, each pair is instant."], { dg: true, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Thành phố ${t.i}: tốt nhất đi với ${t.j}`, `City ${t.i}: best with ${t.j}`], [`${f(t.i, t.j)}. ${t.up ? `Hạng lớn nhất giờ là <b>${t.best}</b>.` : `Không hơn ${t.best}.`}`, `${f(t.i, t.j)}. ${t.up ? `The largest rank is now <b>${t.best}</b>.` : `Not above ${t.best}.`}`], { s: [t.i, t.j], dg: true, lines: [2, 3, 4] })); else push(2, ["Thử mọi cặp", "Try every pair"], [`${num((n * (n - 1)) / 2)} cặp, mỗi cặp một phép tính.`, `${numE((n * (n - 1)) / 2)} pairs, one calculation each.`], { dg: true, lines: [2, 3, 4] });
    end([`Hạng lớn nhất là <b>${num(answer)}</b>.`, `The largest rank is <b>${numE(answer)}</b>.`], ["Đếm bậc rồi thử mọi cặp: <b>O(n² + m)</b>.", "Count degrees, then try every pair: <b>O(n² + m)</b>."], ["Cộng hai nhóm thì nhớ <b>trừ phần chung</b> bị đếm hai lần.", "Adding two groups? Remember to <b>subtract the overlap</b> counted twice."], { s: bp, dg: true, lines: [5] });
    return { answer, steps, n, E: sm ? E : [], D: sm ? D : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, E, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bản đồ quá lớn để vẽ)", "(map too large to draw)"]); else { const P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n + (n % 2 ? 0 : Math.PI / n); return [0.5 + 0.38 * Math.cos(a), 0.5 + 0.46 * Math.sin(a), String(i)]; }), S = st.s || []; graph("m", P, E.map(([a, b]) => [a, b, ""]), (i) => (S.includes(i) ? (st.bad ? "red!" : "g1!") : "g0"), (j) => { const [a, b] = E[j]; const h = S.includes(a) + S.includes(b); return h === 2 ? "red!" : h === 1 ? (st.bad ? "g1!" : "g2!") : S.length ? "line" : "soft"; }, { h: 190, r: 17 }); if (st.dg) { y += 4; note("dl", ["số đường ở mỗi thành phố:", "roads at each city:"], { size: 14 }); cells("d", D.map(String), (v, i) => (S.includes(i) ? (st.bad ? "red" : "g1") : ""), { max: 38, h: 30, size: 16 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
