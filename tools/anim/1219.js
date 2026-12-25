const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1219, Path with Maximum Gold. No clever rule finds this path, but there are at most 25 gold cells, so try every path: take a cell, go on, then put it back when returning. Viewers play, pause, step or scrub, switch language, change speed and try random small mines.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 0, 5], [7, 9, 8], [0, 4, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 6, 0], [5, 8, 7], [0, 9, 0]]] },
    ex1: { name: ["Vàng nằm rời nhau", "Separate gold"], input: [[[1, 0, 100], [0, 0, 0], [50, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 4); return [arr(r(1, 3), () => arr(n, () => (r(0, 2) ? r(1, 20) : 0)))];
  },
  code: [
    ["với mỗi ô có vàng làm điểm xuất phát:     thử(ô đó)", "for each gold cell as the start:     try(that cell)"],
    ["thử(ô):", "try(cell):"],
    ["    tạm lấy vàng ở ô          (ô thành 0 nên không đi lại được)", "    take the gold for now          (the cell becomes 0, so no return)"],
    ["    tốt nhất = lớn nhất trong thử(ô kề còn vàng)", "    best = largest of try(neighbour with gold)"],
    ["    trả vàng lại chỗ cũ          (để đường khác dùng)", "    put the gold back          (for other paths)"],
    ["    trả về vàng của ô + tốt nhất", "    return the cell's gold + best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, D = [[1, 0], [-1, 0], [0, 1], [0, -1]], G = A.map((x) => [...x]), T = [], pt = []; let answer = 0, bp = [], lf = 0; const nb = (x, z) => D.map(([a, b]) => [x + a, z + b]).filter(([a, b]) => a >= 0 && a < m && b >= 0 && b < n && G[a][b] > 0); const go = (x, z, s) => { const v = G[x][z]; G[x][z] = 0; pt.push([x, z]); const N = nb(x, z); if (!N.length) { lf++; const up = s + v > answer; if (up) { answer = s + v; bp = pt.map((p) => [...p]); } if (T.length < 400) T.push({ p: pt.map((p) => [...p]), s: s + v, up, b: answer }); } N.forEach(([a, b]) => go(a, b, s + v)); pt.pop(); G[x][z] = v; }; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (A[i][j]) go(i, j, 0); const k = A.flat().filter((v) => v).length, sm = m <= 6 && n <= 7; let gp = []; if (k) { const M = Math.max(...A.flat()); let c = null; A.forEach((x, i) => x.forEach((v, j) => { if (v === M && !c) c = [i, j]; })); while (c) { gp.push(c); G[c[0]][c[1]] = 0; const N = nb(...c).sort((p, q) => G[q[0]][q[1]] - G[p[0]][p[1]]); c = N[0] || null; } } const gs = gp.reduce((s, [a, b]) => s + A[a][b], 0), S = (p) => p.map(([a, b]) => A[a][b]).join(" + "), sh = T.slice(0, 9), lo = T.slice(9).filter((t) => t.up).slice(-3);
    push(0, ["Đi nhặt được nhiều vàng nhất", "Collect as much gold as possible"], ["Bắt đầu ở <b>ô bất kỳ có vàng</b>, đi 4 hướng, không vào ô 0, không quay lại ô cũ.", "Start at <b>any gold cell</b>, move in 4 directions, never enter a 0 or revisit a cell."], { p: [] });
    push(0, [`Nhiều nhất là ${num(answer)}`, `The most is ${numE(answer)}`], bp.length && bp.length <= 8 ? [`${S(bp)}.`, `${S(bp)}.`] : ["Xem đường đi trong hình.", "See the path in the picture."], { p: bp, c: "g2" });
    push(1, ["Từ ô lớn nhất, luôn sang ô lớn nhất bên cạnh?", "From the largest, always to the largest next?"], gs < answer ? [`Được ${S(gp)} = <b>${num(gs)}</b>, kém ${num(answer)}. Ô lớn nhất có khi nên nằm <b>giữa</b> đường đi.`, `That gives ${S(gp)} = <b>${numE(gs)}</b>, less than ${numE(answer)}. The largest cell may belong in the <b>middle</b>.`] : ["Ở đây thì trúng, nhưng nói chung sai: ô lớn nhất có khi nên nằm <b>giữa</b> đường đi.", "Lucky here, but wrong in general: the largest cell may belong in the <b>middle</b>."], { p: gs < answer ? gp : [], c: "red" });
    push(2, ["Chỉ có tối đa 25 ô vàng", "There are at most 25 gold cells"], [`Con số nhỏ như vậy là lời mời <b>thử hết mọi đường</b>. Ở đây có ${num(k)} ô.`, `A number that small invites us to <b>try every path</b>. Here there are ${numE(k)}.`], { p: [], lines: [0] });
    const line = (t) => push(2, [t.up ? `Hết đường: ${t.p.length} ô, được ${num(t.s)}` : `Hết đường, được ${num(t.s)}`, t.up ? `Dead end: ${t.p.length} cell${es(t.p.length)}, ${numE(t.s)}` : `Dead end with ${numE(t.s)}`], [t.up ? "<b>Tốt nhất tới giờ.</b> Trả vàng lại, lùi về thử hướng khác." : `Không hơn ${num(t.b)}. Trả vàng lại, lùi về thử hướng khác.`, t.up ? "<b>Best so far.</b> Put the gold back and step back to try another way." : `Not better than ${numE(t.b)}. Put the gold back and step back to try another way.`], { p: t.p, c: t.up ? "g2" : "g1", b: t.b, lines: [1, 2, 3, 4, 5] });
    if (sm) { sh.forEach(line); if (T.length > 9) { lo.forEach(line); push(2, [`Thử hết cả ${num(lf)} đường`, `All ${numE(lf)} paths tried`], [`Không đường nào hơn <b>${num(answer)}</b>.`, `None beats <b>${numE(answer)}</b>.`], { p: bp, c: "g2", b: answer, lines: [0] }); } } if (!sm || !T.length) push(2, k ? ["Thử mọi đường", "Try every path"] : ["Không có ô vàng nào", "There is no gold"], k ? [`${num(lf)} đường, tốt nhất ${num(answer)}.`, `${numE(lf)} paths, the best has ${numE(answer)}.`] : ["Kết quả là 0.", "The answer is 0."], { p: [], lines: [0, 1, 2, 3, 4, 5] });
    end([`Nhiều nhất <b>${num(answer)}</b> vàng.`, `At most <b>${numE(answer)}</b> gold.`], ["Mỗi bước tối đa 3 hướng mới: <b>O(k · 3ᵏ)</b>, với k ≤ 25 và thực tế ít hơn nhiều.", "At most 3 new ways per step: <b>O(k · 3ᵏ)</b>, with k ≤ 25 and far less in practice."], ["Giới hạn rất nhỏ? <b>Thử hết</b> theo kiểu: làm, đi tiếp, rồi hoàn tác.", "A very small limit? <b>Try everything</b>: do it, go on, then undo it."], { p: bp, c: "g2" });
    return { answer, steps, A: sm ? A : [[0]], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(the grid is too large to draw)"]); else { const m = A.length, n = A[0].length, c = Math.min(56, (W - 12) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 4, X = (j) => x0 + (j + 0.5) * c, Y = (i) => y0 + (i + 0.5) * c, id = new Map(st.p.map((p, i) => [p.join(), i])); A.forEach((row, i) => row.forEach((v, j) => { const q = id.get(i + "," + j), on = q != null; g.box("c" + i + "_" + j, X(j), Y(i), c - 5, c - 5, { t: v ? String(v) : "", size: 17, bold: on, r: 8, c: !v ? "soft" : on ? st.c : "g4", fill: !v ? "tint" : on ? "tint" : "pane", on, dim: !v }); })); for (let q = 1; q < st.p.length; q++) { const [a, b] = st.p[q - 1], [d, e] = st.p[q]; const f = 0.36; g.line("s" + q, X(b) + (X(e) - X(b)) * f, Y(a) + (Y(d) - Y(a)) * f, X(e) - (X(e) - X(b)) * f, Y(d) - (Y(d) - Y(a)) * f, { c: st.c, w: 4, arrow: true, layer: 2 }); } y = y0 + m * c + 10; const sum = st.p.reduce((s, [a, b]) => s + A[a][b], 0), L = [g.t(["đường này ", "this path "]) + sum]; if (st.b != null) L.push(g.t(["tốt nhất ", "best "]) + st.b); chips("sm", L, (v, i) => (i ? "g2" : st.p.length ? st.c : "line"), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} vàng`, `${outE} gold`]);
    g.text("floor", 0, y, "");
  },
};
