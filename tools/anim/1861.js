const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1861, Rotating the Box. Falling after the turn is the same as sliding right before it. In each row a pointer remembers the farthest free cell, and an obstacle resets it. Viewers play, pause, step or scrub, switch language, change speed and try random small boxes with stones and obstacles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["#", "#", ".", "*", "#", "."], ["#", ".", "#", ".", ".", "."], ["*", "#", ".", "#", "*", "."]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["#", ".", "*", "."], ["#", "#", "*", "."]]] },
    ex1: { name: ["Một hàng", "One row"], input: [[["#", ".", "#"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 6); return [arr(m, () => arr(n, () => "##.."[r(0, 3)] === "#" ? "#" : r(0, 3) ? "." : "*"))];
  },
  code: [
    ["với mỗi hàng i,     đáp = cột cuối:", "for each row i,     land = the last column:"],
    ["    đi j từ phải sang trái:", "    walk j from right to left:"],
    ["        gặp vật cản:     đáp = j − 1", "        an obstacle:     land = j − 1"],
    ["        gặp đá:     đặt đá ở cột đáp,     đáp − 1", "        a stone:     put it at column land,     land − 1"],
    ["    ô (i, j) sang lưới mới là (j, m − 1 − i)", "    cell (i, j) goes to (j, m − 1 − i) in the new grid"],
  ],

  record([G]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 7 && n <= 7, ST = [], T = [], answer = Array.from({ length: n }, () => Array(m).fill(".")); G.forEach((R, i) => R.forEach((c, j) => { if (c === "#") ST.push([i, j]); })); const pos = ST.map((p) => p.slice()), at = (i, j) => ST.findIndex((p) => p[0] === i && p[1] === j); for (let i = 0; i < m; i++) { let land = n - 1; for (let j = n - 1; j >= 0; j--) { const c = G[i][j]; if (c === "*") { answer[j][m - 1 - i] = "*"; land = j - 1; if (sm) T.push({ i, j, k: 0, land, p: pos.map((x) => x.slice()) }); } else if (c === "#") { answer[land][m - 1 - i] = "#"; const to = land; if (sm) pos[at(i, j)] = [i, land]; land--; if (sm) T.push({ i, j, k: 1, to, land, p: pos.map((x) => x.slice()) }); } } if (sm) T.push({ i, end: true, p: pos.map((x) => x.slice()) }); }
    const mv = ST.filter((p, q) => pos[q][1] !== p[1]).length;
    push(0, ["Xoay hộp cho đá rơi", "Turn the box and let stones fall"], ["Xoay hộp 90° theo chiều kim đồng hồ. Đá (tròn) rơi xuống tới khi chạm đáy, vật cản (vuông) hoặc đá khác. <b>Vật cản đứng yên</b>.", "Turn the box 90° clockwise. Stones (round) fall until they hit the floor, an obstacle (square) or another stone. <b>Obstacles stay put</b>."], { p: ST });
    push(0, ["Hộp sau khi xoay", "The box afterwards"], ["Cạnh phải cũ trở thành đáy.", "The old right side is now the floor."], { p: pos, rot: true });
    push(1, ["Xoay rồi thả từng viên?", "Turn, then drop stone by stone?"], ["Mỗi viên có thể rơi qua cả cột, từng ô một: tới <b>O(m · n²)</b> bước.", "Each stone may fall down a whole column, cell by cell: up to <b>O(m · n²)</b> steps."], { p: ST, rot: true });
    push(2, ["Rơi xuống chính là trượt sang phải", "Falling is just sliding right"], ["Trong hộp chưa xoay, đáy nằm ở <b>bên phải</b>. Mỗi hàng tính riêng, đá dồn về phải.", "Before the turn, the floor is on <b>the right</b>. Each row is separate, and its stones gather on the right."], { p: ST, ar: true, lines: [0] });
    if (sm) { const f = T.filter((t) => t.i === 0 && !t.end), rows = T.filter((t) => t.end); f.slice(0, 6).forEach((t) => push(2, t.k ? [`Đá ở cột ${t.j} trượt tới cột ${t.to}`, `Stone at column ${t.j} slides to ${t.to}`] : [`Vật cản ở cột ${t.j}`, `Obstacle at column ${t.j}`], t.k ? [t.land >= 0 ? `Viên kế tiếp sẽ đáp ở cột ${t.land}.` : "Hết chỗ trong hàng.", t.land >= 0 ? `The next one will land at column ${t.land}.` : "The row is full."] : [t.land >= 0 ? `Đá bên trái chỉ tới được cột ${t.land}.` : "Bên trái không còn gì.", t.land >= 0 ? `Stones on its left can reach only column ${t.land}.` : "Nothing is left of it."], { p: t.p, row: 0, land: t.land, j: t.j, lines: t.k ? [1, 3] : [1, 2] })); rows.slice(f.length ? 1 : 0).forEach((t) => push(2, [`Hàng ${t.i} cũng vậy`, `Row ${t.i} likewise`], ["Quét một lượt từ phải sang trái.", "One scan from right to left."], { p: t.p, row: t.i, lines: [1, 2, 3] })); } else push(2, ["Từng hàng một", "Row by row"], ["Mỗi hàng quét một lượt.", "One scan per row."], { p: [], lines: [1, 2, 3] });
    push(2, ["Giờ mới xoay", "Now turn it"], ["Ô (i, j) sang hàng j, cột m − 1 − i. Thật ra có thể <b>ghi thẳng</b> vào lưới mới khi quét.", "Cell (i, j) goes to row j, column m − 1 − i. In code each stone is <b>written straight</b> into the new grid."], { p: pos, rot: true, lines: [4] });
    end([sm ? `Có ${mv} viên đá đã rơi xuống.` : "Hộp đã xoay xong.", sm ? `${mv} stone${es(mv)} fell.` : "The box has been turned."], ["Mỗi ô xem một lần: <b>O(m · n)</b>.", "Each cell is seen once: <b>O(m · n)</b>."], ["Mô phỏng rơi? Chỉ cần nhớ <b>chỗ đáp kế tiếp</b>, không cần rơi từng ô.", "Simulating a fall? Remember <b>the next landing spot</b> instead of moving cell by cell."], { p: pos, rot: true, lines: [4] });
    return { answer, steps, G: sm ? G : [], m, n, sm, answer };
  },

  draw(st, g, { G, m, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hộp quá lớn để vẽ)", "(box too large to draw)"]); else { const big = Math.max(m, n), s = Math.min(42, (W - 40) / big, 240 / big), R = st.rot, C = R ? m : n, H = R ? n : m, y0 = y + 14, P = (i, j) => { const a = R ? j : i, b = R ? m - 1 - i : j; return [W / 2 + (b - (C - 1) / 2) * s, y0 + (a + 0.5) * s]; }; G.forEach((row, i) => row.forEach((c, j) => { const [x, z] = P(i, j), ob = c === "*", l = st.row === i && st.land === j; g.box(`c${i}_${j}`, x, z, s - 3, s - 3, { t: "", r: 4, c: ob ? "ink" : l ? "g2" : st.row === i ? "g0" : "line", fill: ob ? "solid" : l ? "tint" : "pane", on: l || (ob && st.j === j && st.row === i), layer: 0 }); })); st.p.forEach(([i, j], q) => { const [x, z] = P(i, j), now = st.row === i && (st.j == null || (st.land != null && j === st.land + 1)); g.box("s" + q, x, z, s - 12, s - 12, { t: "", r: (s - 12) / 2, c: "g1", fill: now ? "solid" : "tint", on: now, layer: 2 }); }); const [xa, ya] = [W / 2 - (C * s) / 2, y0 + H * s + 3]; if (R) g.line("fl", xa - 6, ya, xa + C * s + 6, ya, { c: "g3", w: 4 }); else g.line("fl", xa + C * s + 3, y0 - 6, xa + C * s + 3, y0 + H * s + 6, { c: "g3", w: 4 }); y = y0 + H * s + 14; if (st.ar) chips("ar", [["đá dồn về phải →", "stones gather right →"]], () => "g3", { size: 14, h: 28 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
