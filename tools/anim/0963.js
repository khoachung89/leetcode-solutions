const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 963, Minimum Area Rectangle II. Think of diagonals, not of corners. Two point pairs with the same middle and the same length are always the two diagonals of a rectangle, however it is turned. Viewers play, pause, step or scrub, switch language, change speed and try random a few points on a small grid.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0], [3, 2], [2, 3], [0, 1], [4, 3], [3, 4], [4, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 1], [1, 0], [0, 1]]] },
    ex1: { name: ["Không có hình nào", "No rectangle"], input: [[[0, 3], [1, 2], [3, 1], [1, 3], [2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 7), P = [], u = new Set(), ad = (x, z) => { if (!u.has(x + "," + z) && x >= 0 && z >= 0 && x < 7 && z < 7 && P.length < 7) { u.add(x + "," + z); P.push([x, z]); } }; if (n > 3 && r(0, 2)) { const x = r(1, 3), z = r(0, 2), a = r(1, 2), b = r(0, 2), t = r(1, 2); if (x - b * t >= 0) { ad(x, z); ad(x + a, z + b); ad(x - b * t, z + a * t); ad(x + a - b * t, z + b + a * t); } } while (P.length < n) ad(r(0, 5), r(0, 5)); return [P];
  },
  code: [
    ["với mỗi cặp điểm:     tính điểm giữa và độ dài", "for each pair of points:     find its middle and its length"],
    ["    gom các cặp có cùng điểm giữa và cùng độ dài", "    group pairs with the same middle and the same length"],
    ["trong mỗi nhóm,     với mỗi hai cặp:", "in each group,     for every two pairs:"],
    ["    chúng là hai đường chéo của một hình chữ nhật", "    they are the two diagonals of a rectangle"],
    ["    tính diện tích,     giữ cái nhỏ nhất", "    work out the area,     keep the least"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, G = new Map(); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [a, b] = P[i], [c, d] = P[j], k = [a + c, b + d, (a - c) ** 2 + (b - d) ** 2].join(); if (!G.has(k)) G.set(k, []); G.get(k).push([i, j]); } const R = []; let best = Infinity, bi = -1; G.forEach((v) => { for (let a = 0; a < v.length; a++) for (let b = a + 1; b < v.length; b++) { const [p, q] = v[a], [s, t] = v[b], ar = Math.abs((P[s][0] - P[p][0]) * (P[t][1] - P[p][1]) - (P[s][1] - P[p][1]) * (P[t][0] - P[p][0])); const im = ar < best; if (im) { best = ar; bi = R.length; } R.push({ p, q, s, t, ar, im, best, l: (P[p][0] - P[q][0]) ** 2 + (P[p][1] - P[q][1]) ** 2, sl: P[p][0] !== P[s][0] && P[p][1] !== P[s][1] }); } }); const answer = bi < 0 ? 0 : best, m = R.length, np = n * (n - 1) / 2, sm = n <= 9 && P.every((q) => q[0] <= 12 && q[1] <= 12), nm = (i) => "ABCDEFGHI"[i], nR = (q) => nm(q.p) + nm(q.s) + nm(q.q) + nm(q.t), ax = R.filter((q) => !q.sl), axm = ax.length ? Math.min(...ax.map((q) => q.ar)) : 0;
    push(0, ["Hình chữ nhật nhỏ nhất", "The smallest rectangle"], ["Bốn đỉnh lấy từ các điểm đã cho, cạnh có thể <b>xoay nghiêng</b>. Tìm diện tích nhỏ nhất, không có thì trả về 0.", "All four corners are given points, and the sides may be <b>tilted</b>. Find the least area, or 0 if there is none."], {});
    push(0, bi < 0 ? ["Không có hình nào: 0", "There is none: 0"] : [`Diện tích nhỏ nhất: ${num(answer)}`, `The least area: ${numE(answer)}`], bi < 0 ? ["Không bốn điểm nào tạo thành hình chữ nhật.", "No four points make a rectangle."] : sm ? [`Hình ${nR(R[bi])}.`, `Rectangle ${nR(R[bi])}.`] : [`Có ${num(m)} hình.`, `There ${m === 1 ? "is 1 rectangle" : `are ${numE(m)} rectangles`}.`], { r: bi, ok: 1 });
    push(1, ["Chỉ tìm hình có cạnh ngang, dọc?", "Only look for upright ones?"], axm === answer ? [bi < 0 ? "Lần này cũng không có, nhưng hình nghiêng vẫn được tính, nên phải tìm cả hai loại." : "Lần này trùng đáp án, nhưng hình nghiêng cũng được tính, có thể còn nhỏ hơn.", bi < 0 ? "None here either, but tilted ones count too, so both kinds must be searched." : "It matches this time, but tilted ones count too and may be smaller."] : [ax.length ? `Được ${num(axm)}, <b>sai</b>: còn hình nghiêng nhỏ hơn. Thử mọi bộ bốn điểm thì lại phải dò thứ tự đỉnh.` : "Không có hình nào như vậy, mà vẫn có hình nghiêng. <b>Sai</b>. Thử mọi bộ bốn điểm thì lại phải dò thứ tự đỉnh.", ax.length ? `It gives ${numE(axm)}, <b>wrong</b>: a tilted one is smaller. Trying all fours means guessing the order of corners.` : "There are none, yet tilted ones exist. <b>Wrong</b>. Trying all fours means guessing the order of corners."], {});
    push(2, ["Nhìn vào hai đường chéo", "Look at the two diagonals"], ["Hai đoạn thẳng <b>cùng điểm giữa</b> và <b>dài bằng nhau</b> thì luôn là hai đường chéo của một hình chữ nhật, dù nó xoay thế nào.", "Two segments with <b>the same middle</b> and <b>the same length</b> are always the diagonals of a rectangle, however it is turned."], { r: m ? 0 : null, dg: 1, lines: [0] });
    push(2, [`${num(np)} cặp điểm, ${num(G.size)} nhóm`, `${numE(np)} pair${es(np)}, ${numE(G.size)} group${es(G.size)}`], [m ? `Gom theo (điểm giữa, độ dài). Nhóm có từ hai cặp cho ${num(m)} hình chữ nhật.` : "Gom theo (điểm giữa, độ dài). Không nhóm nào có hai cặp.", m ? `Group by (middle, length). Groups with two or more pairs give ${numE(m)} rectangle${es(m)}.` : "Group by (middle, length). No group has two pairs."], { lines: [0, 1] });
    if (sm) R.slice(0, 9).forEach((q, i) => push(2, [`${nm(q.p)}${nm(q.q)} và ${nm(q.s)}${nm(q.t)}: diện tích ${num(q.ar)}`, `${nm(q.p)}${nm(q.q)} and ${nm(q.s)}${nm(q.t)}: area ${numE(q.ar)}`], [`Cùng điểm giữa, cùng độ dài √${q.l}. ${q.im ? "<b>Nhỏ nhất tới giờ.</b>" : `Không nhỏ hơn ${num(q.best)}.`}`, `Same middle, same length √${q.l}. ${q.im ? "<b>The least so far.</b>" : `Not less than ${numE(q.best)}.`}`], { r: i, dg: 1, b: q.best, im: q.im, lines: [2, 3, 4] }));
    end([bi < 0 ? "Không có hình chữ nhật nào: <b>0</b>." : `Diện tích nhỏ nhất: <b>${num(answer)}</b>.`, bi < 0 ? "No rectangle: <b>0</b>." : `The least area: <b>${numE(answer)}</b>.`], ["Xét mọi cặp điểm: <b>O(n²)</b>, cộng với số hình tìm được.", "Go over all pairs: <b>O(n²)</b>, plus the rectangles found."], ["Tìm một đặc điểm <b>chỉ phụ thuộc vào cặp điểm</b>, rồi gom nhóm bằng bảng băm.", "Find a feature that <b>depends on a pair only</b>, then group with a hash table."], { r: bi, ok: 1 });
    return { answer, steps, P: sm ? P : [], R: sm ? R.map((q) => [q.p, q.s, q.q, q.t]) : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, R, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(các điểm quá xa để vẽ)", "(points too far apart to draw)"]); else { const mx = Math.max(1, ...P.map((p) => p[0])), mz = Math.max(1, ...P.map((p) => p[1])), s = Math.min(46, 186 / Math.max(mx, mz)), x0 = W / 2 - (mx * s) / 2, y0 = y + 14 + mz * s, X = (p) => x0 + p[0] * s, Y = (p) => y0 - p[1] * s; for (let i = 0; i <= mx; i++) g.line("gx" + i, x0 + i * s, y0, x0 + i * s, y0 - mz * s, { c: "line", w: 1, layer: 0 }); for (let i = 0; i <= mz; i++) g.line("gy" + i, x0, y0 - i * s, x0 + mx * s, y0 - i * s, { c: "line", w: 1, layer: 0 }); const q = st.r != null && st.r >= 0 ? R[st.r] : null, c = st.ok || st.im ? "g2" : "g0"; if (q) { q.forEach((a, i) => { const b = q[(i + 1) % 4]; g.line("s" + i, X(P[a]), Y(P[a]), X(P[b]), Y(P[b]), { c, w: 3.4, layer: 0 }); }); if (st.dg) { [[q[0], q[2]], [q[1], q[3]]].forEach(([a, b], i) => g.line("d" + i, X(P[a]), Y(P[a]), X(P[b]), Y(P[b]), { c: "g1", w: 2.2, dash: true, layer: 0 })); g.box("m", (X(P[q[0]]) + X(P[q[2]])) / 2, (Y(P[q[0]]) + Y(P[q[2]])) / 2, 8, 8, { r: 4, c: "g1", fill: "solid", layer: 0 }); } } P.forEach((p, i) => g.box("p" + i, X(p), Y(p), 20, 20, { t: "ABCDEFGHI"[i], size: 12, bold: true, r: 10, c: q && q.includes(i) ? c : "soft", fill: "tint" })); y = y0 + 18; if (st.b != null) note("b", [`nhỏ nhất: ${st.b}`, `least: ${st.b}`], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans([`diện tích ${out}`, `area ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
