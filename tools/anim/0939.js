const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 939, Minimum Area Rectangle. Two opposite corners already fix an upright rectangle. For every pair of points, just ask whether the other two corners are in the set. Viewers play, pause, step or scrub, switch language, change speed and try random a few points on a small grid.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0], [0, 3], [4, 0], [4, 3], [2, 3], [2, 0], [2, 1], [4, 1], [1, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1], [1, 3], [3, 1], [3, 3], [2, 2]]] },
    ex1: { name: ["Chỉ có hình nghiêng", "Only a tilted one"], input: [[[0, 1], [1, 0], [1, 2], [2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), u = new Set(), P = []; while (P.length < n) { const a = r(0, 4), b = r(0, 3); if (!u.has(a * 9 + b)) { u.add(a * 9 + b); P.push([a, b]); } } return [P];
  },
  code: [
    ["cho mọi điểm vào một tập hợp,     nhỏ nhất = 0", "put all points into a set,     least = 0"],
    ["với mỗi hai điểm (x1, y1),     (x2, y2):", "for every two points (x1, y1),     (x2, y2):"],
    ["    x1 = x2 hoặc y1 = y2:     không phải đường chéo,     bỏ qua", "    x1 = x2 or y1 = y2:     not a diagonal,     skip"],
    ["    có đủ (x1, y2) và (x2, y1) trong tập hợp:", "    both (x1, y2) and (x2, y1) are in the set:"],
    ["        giữ diện tích |x1 − x2| · |y1 − y2| nếu nhỏ hơn", "        keep the area |x1 − x2| · |y1 − y2| if it is smaller"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, H = new Map(P.map((q, i) => [q.join(), i])), R = [], miss = []; let best = 0, bi = -1, dg = 0; const sn = new Set(); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const [a, b] = P[i], [c, d] = P[j]; if (a === c || b === d) continue; dg++; const s = H.get(a + "," + d), t = H.get(c + "," + b); if (s == null || t == null) { if (!miss.length) miss.push([i, j, [a, d], [c, b], s != null || t != null]); continue; } const ar = Math.abs(a - c) * Math.abs(b - d), k = [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)].join(); if (sn.has(k)) continue; sn.add(k); const im = !best || ar < best; if (im) { best = ar; bi = R.length; } R.push({ i, s, j, t, w: Math.abs(a - c), h: Math.abs(b - d), ar, im, best }); } const answer = best, m = R.length, sm = n <= 9 && P.every((q) => q[0] <= 12 && q[1] <= 12), nm = (i) => "ABCDEFGHI"[i], nR = (q) => nm(q.i) + nm(q.s) + nm(q.j) + nm(q.t), c4 = Math.round(n * (n - 1) * (n - 2) * (n - 3) / 24), np = n * (n - 1) / 2, pt = (q, s) => `(${q[0]}${s} ${q[1]})`;
    push(0, ["Hình chữ nhật đứng thẳng nhỏ nhất", "The smallest upright rectangle"], ["Bốn đỉnh lấy từ các điểm đã cho, cạnh phải <b>ngang và dọc</b>. Không có hình nào thì trả về 0.", "All four corners are given points, the sides must be <b>level and upright</b>. If there is none, return 0."], {});
    push(0, bi < 0 ? ["Không có hình nào: 0", "There is none: 0"] : [`Diện tích nhỏ nhất: ${num(answer)}`, `The least area: ${numE(answer)}`], bi < 0 ? ["Không bốn điểm nào tạo thành hình như vậy.", "No four points form one."] : sm ? [`Hình ${nR(R[bi])}.`, `Rectangle ${nR(R[bi])}.`] : [`Có ${num(m)} hình.`, `There ${m === 1 ? "is 1 rectangle" : `are ${numE(m)} rectangles`}.`], { r: bi, ok: 1 });
    push(1, ["Thử mọi bộ bốn điểm?", "Try all sets of four points?"], [`${num(n)} điểm có ${num(c4)} bộ bốn. Với 500 điểm là khoảng <b>2,6 tỉ</b> bộ.`, `${numE(n)} point${es(n)} give ${numE(c4)} set${es(c4)} of four. With 500 points it is about <b>2.6 billion</b>.`], {});
    push(2, ["Hai góc đối diện là đủ", "Two opposite corners are enough"], ["Biết góc (x1, y1) và (x2, y2) thì hai góc kia <b>buộc phải</b> là (x1, y2) và (x2, y1). Chỉ cần tra xem chúng có trong tập hợp không.", "Given corners (x1, y1) and (x2, y2), the other two <b>must be</b> (x1, y2) and (x2, y1). Just look them up in the set."], { r: m ? 0 : null, dg: 1, lines: [0] });
    if (sm) { if (miss.length) { const [i, j, a, b, one] = miss[0]; push(2, [`${nm(i)} và ${nm(j)}: thiếu góc`, `${nm(i)} and ${nm(j)}: a corner is missing`], [`Cần có ${pt(a, ";")} và ${pt(b, ";")}, nhưng ${one ? "một điểm" : "cả hai"} không có. Bỏ qua.`, `We need ${pt(a, ",")} and ${pt(b, ",")}, but ${one ? "one of them is" : "both are"} missing. Skip.`], { x: miss[0].slice(0, 4), b: 0, lines: [1, 3] }); } R.slice(0, 9).forEach((q, i) => push(2, [`${nm(q.i)} và ${nm(q.j)}: đủ góc, diện tích ${q.ar}`, `${nm(q.i)} and ${nm(q.j)}: complete, area ${q.ar}`], [`${q.w} × ${q.h} = <b>${q.ar}</b>. ${q.im ? "Nhỏ nhất tới giờ." : `Không nhỏ hơn ${q.best}.`}`, `${q.w} × ${q.h} = <b>${q.ar}</b>. ${q.im ? "The least so far." : `Not less than ${q.best}.`}`], { r: i, dg: 1, b: q.best, im: q.im, lines: q.im ? [1, 3, 4] : [1, 3] })); } if (!sm || (!m && !miss.length)) push(2, ["Xét mọi cặp điểm", "Go over all pairs"], [dg ? `${num(np)} cặp.` : "Không cặp nào là đường chéo.", dg ? `${numE(np)} pairs.` : "No pair is a diagonal."], { lines: [1, 2, 3, 4] });
    end([bi < 0 ? "Không có hình nào: <b>0</b>." : `Diện tích nhỏ nhất: <b>${num(answer)}</b>.`, bi < 0 ? "No rectangle: <b>0</b>." : `The least area: <b>${numE(answer)}</b>.`], ["Mọi cặp điểm, mỗi cặp hai lần tra: <b>O(n²)</b>.", "All pairs, two lookups each: <b>O(n²)</b>."], ["Hỏi: <b>cần chọn bao nhiêu thứ</b> thì phần còn lại bị ép buộc? Chỉ duyệt chừng đó, rồi tra bảng băm.", "Ask: <b>how many choices</b> fix all the rest? Loop only over those and look up the others."], { r: bi, ok: 1 });
    return { answer, steps, P: sm ? P : [], R: sm ? R.map((q) => [q.i, q.s, q.j, q.t]) : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, R, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(các điểm quá xa để vẽ)", "(points too far apart to draw)"]); else { const mx = Math.max(1, ...P.map((p) => p[0])), mz = Math.max(1, ...P.map((p) => p[1])), s = Math.min(54, 200 / mx, 180 / mz), x0 = W / 2 - (mx * s) / 2, y0 = y + 14 + mz * s, X = (p) => x0 + p[0] * s, Y = (p) => y0 - p[1] * s; for (let i = 0; i <= mx; i++) g.line("gx" + i, x0 + i * s, y0, x0 + i * s, y0 - mz * s, { c: "line", w: 1, layer: 0 }); for (let i = 0; i <= mz; i++) g.line("gy" + i, x0, y0 - i * s, x0 + mx * s, y0 - i * s, { c: "line", w: 1, layer: 0 }); const q = st.r != null && st.r >= 0 ? R[st.r] : null, c = st.ok || st.im ? "g2" : "g0", f = st.x, V = q ? q.map((i) => P[i]) : f ? [P[f[0]], f[2], P[f[1]], f[3]] : null; if (V) { V.forEach((a, i) => { const b = V[(i + 1) % 4]; g.line("s" + i, X(a), Y(a), X(b), Y(b), { c: f ? "red" : c, w: f ? 2 : 3.6, dash: !!f, layer: 0 }); }); if (st.dg || f) g.line("d", X(V[0]), Y(V[0]), X(V[2]), Y(V[2]), { c: "g1", w: 2.2, dash: true, layer: 0 }); } if (f) [f[2], f[3]].forEach((a, i) => { if (!P.some((p) => p[0] === a[0] && p[1] === a[1])) g.box("m" + i, X(a), Y(a), 20, 20, { t: "?", size: 13, bold: true, r: 10, c: "red", fill: "pane", dash: true }); }); P.forEach((p, i) => { const di = (q && st.dg && (q[0] === i || q[2] === i)) || (f && (f[0] === i || f[1] === i)); g.box("p" + i, X(p), Y(p), 21, 21, { t: "ABCDEFGHI"[i], size: 12.5, bold: true, r: 10.5, c: di ? "g1" : q && q.includes(i) ? c : "soft", fill: "tint", on: !!di }); }); y = y0 + 18; if (st.b) note("b", [`nhỏ nhất: ${st.b}`, `least: ${st.b}`], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans([`diện tích ${out}`, `area ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
