const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1453, Maximum Number of Darts Inside of a Circular Dartboard. The board is pushed until two darts sit on its edge, so only a few centres need checking. Viewers play, pause, step or scrub, switch language, change speed and try random darts. It reads like a computational geometry visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [3, 5], [1, -1], [2, 3], [4, 1], [1, 3]], 2] },
    five: { name: ["Bia bán kính 5", "Radius 5"], input: [[[-3, 0], [3, 0], [2, 6], [5, 4], [0, 9], [7, 8]], 5] },
    apart: { name: ["Quá xa nhau", "Too far apart"], input: [[[0, 0], [10, 0], [5, 9]], 4] },
  },
  random() { const s = new Set(); while (s.size < 6) s.add(Math.floor(Math.random() * 10) + "," + Math.floor(Math.random() * 8)); return [[...s].map((p) => p.split(",").map(Number)), 2 + Math.floor(Math.random() * 2)]; },
  code: [
    ["best = 1              # tâm ở ngay một mũi tên", "best = 1              # centred on any dart"],
    ["for mỗi cặp mũi tên p, q:", "for every pair of darts p, q:"],
    ["    if khoảng cách d > 2r: continue", "    if distance d > 2r: continue"],
    ["    h = sqrt(r*r - (d/2)**2)", "    h = sqrt(r*r - (d/2)**2)"],
    ["    for tâm in (trung điểm ± h theo hướng vuông góc):", "    for centre in (midpoint ± h, at a right angle):"],
    ["        best = max(best, số mũi tên cách tâm <= r)", "        best = max(best, darts within r of centre)"],
    "return best",
  ],

  record([P, r]) {
    const n = P.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), small = n <= 8, nm = (i) => "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i], inn = (c) => P.map((_, i) => i).filter((i) => Math.hypot(P[i][0] - c[0], P[i][1] - c[1]) <= r + 1e-7), en = (l) => `${l} ${l === 1 ? "dart" : "darts"}`;
    let best = 1, tried = 0, far = 0, farP = null, bc = P[0], bp = [0]; const ups = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [x1, y1] = P[i], [x2, y2] = P[j], dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); if (!d) continue; if (d > 2 * r) { far++; farP = farP || [i, j]; continue; } tried++; const h = Math.sqrt(Math.max(0, r * r - (d / 2) ** 2)), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, cs = [[mx - (dy / d) * h, my + (dx / d) * h], [mx + (dy / d) * h, my - (dx / d) * h]], cn = cs.map((c) => inn(c)), m = cn[0].length >= cn[1].length ? 0 : 1; if (cn[m].length > best) { best = cn[m].length; bc = cs[m]; bp = [i, j]; ups.push({ i, j, cs, cn, m, best }); } }
    let at = 0; P.forEach((p, i) => { if (inn(p).length > inn(P[at]).length) at = i; }); if (n <= 8 && r <= 5) { let z = 1; const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]); for (let x = Math.min(...xs) - r; x <= Math.max(...xs) + r; x += 0.25) for (let y = Math.min(...ys) - r; y <= Math.max(...ys) + r; y += 0.25) z = Math.max(z, inn([x, y]).length); if (z > best) throw new Error(`a board at a grid point holds ${z}, more than ${best}`); }

    push(0, ["Treo bia trúng nhiều mũi tên nhất", "Hang the board over the most darts"], [`Có ${n} mũi tên trên tường. Đặt một tấm bia tròn <b>bán kính ${r}</b> ở đâu cũng được, trên mép vẫn tính. Bia chứa được nhiều nhất mấy mũi?`, `There ${n === 1 ? "is 1 dart" : `are ${n} darts`} in the wall. A round board of <b>radius ${r}</b> can hang anywhere, and its edge counts. How many darts can it hold?`], {});
    push(1, ["Đặt tâm ngay ở mũi tên?", "Centre it on a dart?"], inn(P[at]).length < best ? [`Tốt nhất chỉ được <b>${inn(P[at]).length} mũi</b>, chưa phải nhiều nhất. Tâm có thể ở <b>vô số chỗ</b>, không thử hết được.`, `The best of those holds only <b>${en(inn(P[at]).length)}</b>, not the most possible. The centre could be in <b>endlessly many places</b>.`] : [`Lần này cũng được <b>${best} mũi</b>, nhưng không phải lúc nào cũng vậy. Mà tâm có thể ở <b>vô số chỗ</b>.`, `Here that also holds <b>${en(best)}</b>, but not always. And the centre could be in <b>endlessly many places</b>.`], small ? { circ: [[P[at], "g1"]], in: inn(P[at]) } : {});
    push(2, ["Đẩy bia cho tới khi chạm mép", "Push the board until darts touch"], ["Bia đang chứa từ hai mũi trở lên thì cứ đẩy nhẹ cho tới khi <b>hai mũi nằm đúng trên mép</b>, mà không mũi nào rơi ra. Vậy chỉ cần thử các tấm bia như thế.", "If a board holds two or more darts, nudge it until <b>two darts sit right on its edge</b>, losing none. So only such boards need checking."], small && ups.length ? { circ: [[ups[0].cs[ups[0].m], "g1"]], pair: [ups[0].i, ups[0].j] } : {});
    if (small) { ups.forEach(({ i, j, cs, cn, m, best: b }) => push(2, [`Mép qua ${nm(i)} và ${nm(j)}: ${b} mũi`, `Edge through ${nm(i)} and ${nm(j)}: ${b}`], cn[0].length === cn[1].length ? [`Có hai chỗ đặt bia để mép qua ${nm(i)} và ${nm(j)}, đều chứa <b>${b} mũi</b>. Kỷ lục mới.`, `Two boards have ${nm(i)} and ${nm(j)} on the edge, and both hold <b>${en(b)}</b>. A new best.`] : [`Có hai chỗ đặt bia để mép qua ${nm(i)} và ${nm(j)}: một chứa ${cn[1 - m].length}, một chứa <b>${b} mũi</b>. Kỷ lục mới.`, `Two boards have ${nm(i)} and ${nm(j)} on the edge: one holds ${cn[1 - m].length}, the other <b>${b}</b>. A new best.`], { circ: [[cs[1 - m], "g0"], [cs[m], "g2"]], pair: [i, j], in: cn[m], best: b, lines: [1, 3, 4, 5] }));
      if (far) push(2, [`${nm(farP[0])} và ${nm(farP[1])}: quá xa`, `${nm(farP[0])} and ${nm(farP[1])}: too far`], [`Hai mũi cách nhau hơn <b>${2 * r}</b> thì không tấm bia nào chứa cả hai. Bỏ qua ${far} cặp như vậy.`, `Darts more than <b>${2 * r}</b> apart never share a board. ${far === 1 ? "One such pair is" : `${far} such pairs are`} skipped.`], { pair: farP, badp: true, best, lines: [2] });
      push(2, ["Xong mọi cặp", "All pairs done"], [`Đã thử ${tried} cặp, mỗi cặp hai tấm bia. <b>Không cặp nào hơn ${best}</b>.`, `${tried === 1 ? "One pair was" : `${tried} pairs were`} tried, two boards each. <b>None beats ${best}</b>.`], { best, circ: [[bc, "g2"]], in: best === 1 ? [bp[0]] : inn(bc), lines: [1, 5] }); }
    else push(2, ["Thử mọi cặp", "Try every pair"], ["Mỗi cặp cho hai tấm bia, đếm mũi tên trong từng tấm.", "Each pair gives two boards; count the darts in each."], { lines: [1, 2, 3, 4, 5] });
    const E = small ? { circ: [[bc, "g2"]], in: inn(bc), fin: true, best } : {};
    push(3, [`Kết quả: ${best}`, `Result: ${best}`], [`Tấm bia tốt nhất chứa <b>${best} mũi tên</b>.`, `The best board holds <b>${en(best)}</b>.`], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Khoảng n² tấm bia, mỗi tấm đếm n mũi: <b>n³</b>. Với 100 mũi là khoảng một triệu phép tính.", "About n² boards and n darts to count in each: <b>n³</b>. For 100 darts that is about a million checks."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Có vô số vị trí? <b>Đẩy tới khi chạm</b> để chỉ còn hữu hạn chỗ đáng thử. Nhớ chừa sai số nhỏ cho mũi nằm ngay trên mép.", "Endlessly many positions? <b>Push until something touches</b>, and only a few remain. Allow a tiny error for darts right on the edge."], E);
    return { answer: best, steps, P, r, small, nm, bc, cirs: [...ups.flatMap((q) => q.cs), P[at], bc] };
  },

  draw(st, g, { P, r, small, nm, cirs }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${P.length} mũi tên, bán kính ${r}`, `${P.length} darts, radius ${r}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const xs = [...P.map((p) => [p[0], p[0]]), ...cirs.map((c) => [c[0] - r, c[0] + r])], ys = [...P.map((p) => [p[1], p[1]]), ...cirs.map((c) => [c[1] - r, c[1] + r])], lo = (a) => Math.min(...a.map((q) => q[0])), hi = (a) => Math.max(...a.map((q) => q[1])), H = 300, x1 = lo(xs), x2 = hi(xs), y1 = lo(ys), y2 = hi(ys), z = Math.min((W - 40) / (x2 - x1), (H - 24) / (y2 - y1), 40), X = (x) => W / 2 + (x - (x1 + x2) / 2) * z, Y = (y) => 14 + H / 2 - (y - (y1 + y2) / 2) * z;
    (st.circ || []).forEach(([c, col], i) => { const last = i === st.circ.length - 1; g.box("c" + i, X(c[0]), Y(c[1]), 2 * r * z, 2 * r * z, { c: col, fill: last ? "tint" : "none", dash: !last, r: r * z, layer: 0 }); g.box("o" + i, X(c[0]), Y(c[1]), 6, 6, { c: col, fill: "solid", r: 3 }); });
    if (st.pair) g.line("pr", X(P[st.pair[0]][0]), Y(P[st.pair[0]][1]), X(P[st.pair[1]][0]), Y(P[st.pair[1]][1]), { c: st.badp ? "red" : "g1", w: 2, dash: true });
    const s = 24; P.forEach((p, i) => { const pr = st.pair?.includes(i), on = st.in?.includes(i), c = pr ? (st.badp ? "red" : "g1") : on ? "g2" : "soft"; g.box("p" + i, X(p[0]), Y(p[1]), s, s, { t: nm(i), size: 14, bold: true, c, fill: pr || on ? "solid" : "pane", r: 12, layer: 2 }); });
    if (st.best !== undefined) g.text("b", W / 2, H + 34, [`nhiều nhất: ${st.best} mũi`, `best so far: ${st.best}`], { size: 16, bold: true, c: st.fin ? "g2" : "ink" }); g.text("floor", 0, H + 48, "");
  },
};
