const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1878, Get Biggest Three Rhombus Sums in a Grid. A rhombus is fixed by its top corner and its size, so all of them can be listed. Walk the border in four sides that each leave out their last cell, and keep only the three largest different sums. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1, 4, 2, 5], [2, 6, 1, 7, 3], [5, 3, 9, 2, 4], [1, 8, 2, 6, 3], [4, 2, 5, 1, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
    ex1: { name: ["Chỉ có một giá trị", "Just one value"], input: [[[7, 7, 7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 5); return [arr(m, () => arr(n, () => r(1, 9)))];
  },
  code: [
    ["với mỗi ô (r, c) làm đỉnh trên:", "for each cell (r, c) as the top corner:"],
    ["    thêm giá trị ô đó vào nhóm 3 số lớn nhất          (cỡ 0)", "    offer the cell’s value to the top three          (size 0)"],
    ["    với k = 1, 2, …     khi hình thoi còn nằm trong lưới:", "    for k = 1, 2, …     while the rhombus fits:"],
    ["        đi 4 cạnh, mỗi cạnh k ô          (bỏ ô cuối cạnh)", "        walk 4 sides of k cells each          (skipping each side’s end)"],
    ["        thêm tổng vào nhóm 3 số lớn nhất, khác nhau", "        offer the sum to the top three different values"],
    ["trả về nhóm đó", "return the top three"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, top = [], add = (v) => { if (top.includes(v)) return false; top.push(v); top.sort((a, b) => b - a); if (top.length > 3) return top.pop() !== v; return true; }, side = (r, c, k) => { const P = []; for (let t = 0; t < k; t++) P.push([r + t, c + t]); for (let t = 0; t < k; t++) P.push([r + k + t, c + k - t]); for (let t = 0; t < k; t++) P.push([r + 2 * k - t, c - t]); for (let t = 0; t < k; t++) P.push([r + k - t, c - k + t]); return P; }; const Z = []; let cnt = 0, W3 = {}; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) { cnt++; if (add(G[r][c])) W3[G[r][c]] = [[r, c]]; for (let k = 1; r + 2 * k < m && c - k >= 0 && c + k < n; k++) { cnt++; const P = side(r, c, k), v = P.reduce((a, [i, j]) => a + G[i][j], 0); if (add(v)) W3[v] = P; Z.push({ r, c, k, P, v }); } } const answer = top.slice(), sm = m <= 6 && n <= 6 && Math.max(...G.flat()) <= 999;
    const cs = [...new Set(G.flat())].sort((a, b) => b - a).slice(0, 3), T = []; { let t = cs.slice(); [...Z].sort((a, b) => a.k - b.k || a.r - b.r || a.c - b.c).forEach((z) => { let up = false; if (!t.includes(z.v)) { const q = [...t, z.v].sort((a, b) => b - a).slice(0, 3); up = q.includes(z.v); t = q; } T.push({ ...z, up, t: t.slice() }); }); } const bigZ = Z.length ? Z.reduce((a, z) => (z.k > a.k ? z : a), Z[0]) : null, dbl = bigZ ? bigZ.v + G[bigZ.r][bigZ.c] + G[bigZ.r + bigZ.k][bigZ.c + bigZ.k] + G[bigZ.r + 2 * bigZ.k][bigZ.c] + G[bigZ.r + bigZ.k][bigZ.c - bigZ.k] : 0;
    push(0, ["Tổng trên viền các hình thoi", "Sums along rhombus borders"], ["Hình thoi là hình vuông xoay chéo, chỉ tính <b>các ô trên viền</b>. Một ô đơn cũng là hình thoi. Tìm ba tổng <b>khác nhau</b> lớn nhất.", "A rhombus is a square standing on a corner; only <b>its border cells</b> count. A single cell is one too. Find the three largest <b>different</b> sums."], { P: sm && bigZ ? bigZ.P : null });
    push(0, [`Đáp án: ${answer.map(num).join(", ")}`, `The answer: ${answer.map(numE).join(", ")}`], answer.length < 3 ? ["Không đủ ba tổng khác nhau nên trả về ít hơn.", "There aren’t three different sums, so fewer are returned."] : ["Hình đang tô là hình có tổng lớn nhất.", "The shaded one has the largest sum."], { P: sm ? W3[answer[0]] : null, top: answer });
    push(1, ["Cộng trọn cả bốn cạnh?", "Add all four full sides?"], bigZ && sm ? [`Được <b>${dbl}</b>, sai: bốn đỉnh thuộc hai cạnh nên <b>bị cộng hai lần</b>. Đúng ra là ${bigZ.v}.`, `That gives <b>${dbl}</b>, which is wrong: each corner lies on two sides and is <b>added twice</b>. It should be ${bigZ.v}.`] : ["Bốn đỉnh thuộc hai cạnh nên sẽ <b>bị cộng hai lần</b>.", "Each corner lies on two sides, so it would be <b>added twice</b>."], { P: sm && bigZ ? bigZ.P : null, cr: sm && bigZ ? [[bigZ.r, bigZ.c], [bigZ.r + bigZ.k, bigZ.c + bigZ.k], [bigZ.r + 2 * bigZ.k, bigZ.c], [bigZ.r + bigZ.k, bigZ.c - bigZ.k]] : [] });
    if (bigZ && sm) push(2, ["Mỗi cạnh bỏ ô cuối", "Each side skips its last cell"], [`Cạnh nào cũng lấy đúng k = ${bigZ.k} ô, ô cuối để dành cho cạnh sau. Được <b>4 × ${bigZ.k} ô</b>, không trùng.`, `Every side takes exactly k = ${bigZ.k} cell${es(bigZ.k)} and leaves the end to the next side: <b>4 × ${bigZ.k} cells</b>, no repeats.`], { P: bigZ.P, k4: bigZ.k, lines: [2, 3] });
    push(2, ["Cỡ 0: từng ô một", "Size 0: every single cell"], [`Ba giá trị lớn nhất khác nhau: ${cs.map(num).join(", ")}.`, `The largest different values: ${cs.map(numE).join(", ")}.`], { top: cs, one: sm ? cs : [], lines: [0, 1] });
    if (sm) { const sh = T.length <= 7 ? T : T.filter((t) => t.up).slice(0, 7), rest = T.length - sh.length; sh.forEach((t) => push(2, [`Cỡ ${t.k}: tổng ${t.v}`, `Size ${t.k}: sum ${t.v}`], t.up ? [`Vào nhóm ba số lớn nhất: ${t.t.join(", ")}.`, `It enters the top three: ${t.t.join(", ")}.`] : ["Không đủ lớn, hoặc đã có rồi.", "Too small, or already there."], { P: t.P, up: t.up, top: t.t, lines: [2, 3, 4] })); if (rest > 0) push(2, [`${rest} hình thoi còn lại không vào được`, `The other ${rest} don’t get in`], ["Tổng nhỏ hơn, hoặc trùng một số đã có.", "Their sums are smaller or already there."], { top: answer, lines: [4] }); } else push(2, ["Duyệt mọi hình thoi", "Go through every rhombus"], [`Có ${num(cnt)} hình.`, `There are ${numE(cnt)}.`], { top: answer, lines: [2, 3, 4] });
    end([`Ba tổng lớn nhất: <b>${answer.map(num).join(", ")}</b>.`, `The largest sums: <b>${answer.map(numE).join(", ")}</b>.`], ["Mỗi đỉnh trên, mỗi cỡ, đi hết viền: <b>O(m · n · min(m, n)²)</b>. Lưới nhỏ nên đủ nhanh.", "Every top corner, size and border: <b>O(m · n · min(m, n)²)</b>. Fast enough for a small grid."], ["Đi vòng một viền? Mỗi cạnh <b>lấy đầu, bỏ cuối</b> để không cộng trùng.", "Walking a border? Each side <b>keeps its start and drops its end</b>, so nothing repeats."], { P: sm ? W3[answer[0]] : null, top: answer, lines: [5] });
    return { answer, steps, G: sm ? G : [], m, n, sm, out: answer.map(num).join(", "), outE: answer.map(numE).join(", "), answer };
  },

  draw(st, g, { G, m, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(44, (W - 20) / n, 220 / m), X = (j) => W / 2 + (j - (n - 1) / 2) * u, y0 = y + 6, Y = (i) => y0 + (i + 0.5) * u, on = new Map((st.P || []).map((p, i) => [p.join(), i])), cr = new Set((st.cr || []).map((p) => p.join())), C = ["g0", "g1", "g3", "g4"], us = new Set(); G.forEach((R, i) => R.forEach((v, j) => { const q = on.get(i + "," + j), hit = q != null, c4 = cr.has(i + "," + j), o = st.one && st.one.includes(v) && !us.has(v); if (o) us.add(v); const c = c4 ? "red" : hit ? (st.k4 ? C[Math.floor(q / st.k4)] : st.up === false ? "soft" : "g2") : o ? "g2" : "line"; g.box(`c${i}_${j}`, X(j), Y(i), u - 7, u - 7, { t: String(v), size: Math.min(17, u - 14), bold: hit || o, r: 6, c, fill: hit || o ? "tint" : "pane", on: c4, layer: 1 }); })); if (st.P && st.P.length > 1) { const k = st.P.length / 4; for (let s = 0; s < 4; s++) { const a = st.P[s * k], b = st.P[((s + 1) * k) % st.P.length]; g.line("s" + s, X(a[1]), Y(a[0]), X(b[1]), Y(b[0]), { c: st.k4 ? C[s] : st.cr ? "red" : st.up === false ? "soft" : "g2", w: 3, layer: 0 }); } } y = y0 + m * u + 8; if (st.top && !st.done) chips("t", st.top, () => "g3", { size: 15, h: 29 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
