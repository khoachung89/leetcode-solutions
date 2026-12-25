const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1091, Shortest Path in Binary Matrix. A wave spreads from the corner, one ring per step, in all eight directions. The first time it touches the far corner is the shortest path, because every nearer cell was reached before. Viewers play, pause, step or scrub, switch language, change speed and try random small square grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 0, 1, 0], [1, 1, 0, 1, 0], [0, 0, 0, 1, 0], [0, 1, 1, 0, 1], [0, 0, 0, 1, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 0], [1, 1, 0], [1, 1, 0]]] },
    ex1: { name: ["Không có đường", "No way through"], input: [[[0, 0, 1, 0], [0, 0, 1, 0], [0, 1, 1, 0], [0, 0, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6), g = arr(n, () => arr(n, () => (r(0, 2) ? 0 : 1))); if (r(0, 5)) { g[0][0] = 0; g[n - 1][n - 1] = 0; } return [g];
  },
  code: [
    ["góc đầu hoặc góc cuối bị chặn:     trả về −1", "first or last corner blocked:     return −1"],
    ["lớp 1 = góc đầu", "layer 1 = the first corner"],
    ["lớp kế tiếp = các ô 0 chưa tới,     chạm một ô của lớp này theo 8 hướng", "next layer = open cells not reached yet,     touching a cell of this layer in 8 directions"],
    ["gặp góc cuối:     trả về số của lớp", "last corner reached:     return the layer number"],
    ["không còn ô mới:     trả về −1", "no new cells:     return −1"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, D = G.map((q) => q.map(() => 0)), F = G.map((q) => q.map(() => null)), L = [], blk = G[0][0] || G[n - 1][n - 1]; let cur = blk ? [] : [[0, 0]]; if (!blk) D[0][0] = 1; let answer = -1, d = 1; while (cur.length) { L.push(cur.length); if (D[n - 1][n - 1]) { answer = D[n - 1][n - 1]; break; } const nx = []; for (const [i, j] of cur) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < n && z < n && !G[x][z] && !D[x][z]) { D[x][z] = d + 1; F[x][z] = [i, j]; nx.push([x, z]); } } cur = nx; d++; } const P = []; if (answer > 0) { let c = [n - 1, n - 1]; while (c) { P.unshift(c); c = F[c[0]][c[1]]; } } const sm = n <= 8, m = L.length;
    push(0, ["Đi từ góc trên trái tới góc dưới phải", "From the top left to the bottom right"], ["Chỉ qua ô trống, được bước sang <b>8 ô kề</b>, cả đường chéo. Đường ngắn nhất qua bao nhiêu ô?", "Only over open cells, stepping to any of the <b>8 neighbours</b>, diagonals too. How many cells does the shortest path have?"], { k: 0 });
    push(0, answer > 0 ? [`Ngắn nhất: ${num(answer)} ô`, `Shortest: ${numE(answer)} cell${es(answer)}`] : ["Không có đường: −1", "No path: −1"], answer > 0 ? ["Tính cả ô đầu và ô cuối.", "The first and last cells both count."] : [blk ? "Một trong hai góc bị chặn." : "Các ô chặn cắt rời hai góc.", blk ? "One of the two corners is blocked." : "The blocked cells cut the corners apart."], { k: 0, p: answer > 0 });
    push(1, ["Thử mọi đường đi?", "Try every path?"], ["Số đường tăng theo hàm mũ. Và đường <b>tìm thấy đầu tiên</b> khi đi sâu chưa chắc là ngắn nhất.", "The number of paths explodes. And the <b>first one found</b> by going deep need not be the shortest."], { k: 0 });
    push(2, ["Lan ra như sóng", "Spread like a wave"], ["Mỗi bước tốn như nhau. Lan ra từng lớp: <b>lớp d gồm các ô cần đúng d ô để tới</b>.", "Every step costs the same. Spread layer by layer: <b>layer d holds the cells that take exactly d cells to reach</b>."], { k: 0, lines: [0] });
    if (blk) push(2, ["Góc bị chặn", "A corner is blocked"], ["Không thể đi, trả về −1 ngay.", "Impossible, return −1 at once."], { k: 0, lines: [0] }); else if (sm) for (let i = 1; i <= m; i++) { const hit = answer === i; push(2, [`Lớp ${i}: ${L[i - 1]} ô`, `Layer ${i}: ${L[i - 1]} cell${es(L[i - 1])}`], hit ? ["<b>Chạm góc cuối.</b> Mọi ô gần hơn đã xét trước, nên đây là ngắn nhất.", "<b>The last corner is reached.</b> All nearer cells came earlier, so this is the shortest."] : i === m ? ["Từ đây không còn ô mới nào để lan tới.", "From here there is no new cell to spread to."] : i === 1 ? ["Bắt đầu từ góc trên trái.", "Start in the top left corner."] : [`Các ô trống chưa có số, chạm vào một ô mang số ${i - 1}.`, `Open cells without a number that touch a cell numbered ${i - 1}.`], { k: i, lines: i === 1 && !hit ? [1] : hit ? [3] : i === m ? [2, 4] : [2] }); } else push(2, ["Lan từng lớp", "Layer by layer"], [`${num(m)} lớp.`, `${numE(m)} layers.`], { k: 0, lines: [1, 2, 3, 4] });
    end([answer > 0 ? `Đường ngắn nhất qua <b>${num(answer)}</b> ô.` : "<b>−1</b>: không có đường.", answer > 0 ? `The shortest path has <b>${numE(answer)}</b> cell${es(answer)}.` : "<b>−1</b>: there is no path."], ["Mỗi ô vào một lớp nhiều nhất một lần: <b>O(n²)</b>.", "Each cell joins a layer at most once: <b>O(n²)</b>."], ["Mỗi bước tốn như nhau mà cần ngắn nhất? <b>Lan theo lớp (BFS)</b>.", "Equal steps and the shortest way? <b>Spread in layers (BFS)</b>."], { k: sm ? m : 0, p: answer > 0 });
    return { answer, steps, G: sm ? G : [], D, P, n, sm, answer };
  },

  draw(st, g, { G, D, P, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const C = ["g0", "g1", "g3", "g4"], on = new Set(st.p ? P.map((q) => q.join()) : []), last = n - 1; const t = table("gr", G.map((q, i) => q.map((v, j) => (v ? "" : st.k && D[i][j] && D[i][j] <= st.k ? String(D[i][j]) : ""))), (v, i, j) => { const o = on.has(i + "," + j); if (G[i][j]) return "ink#"; if (st.k && D[i][j] && D[i][j] <= st.k) return C[(D[i][j] - 1) % 4] + (o || (D[i][j] === st.k && !st.done) ? "!" : ""); return o || (!i && !j) || (i === last && j === last) ? "g2" : ""; }, { max: 40, h: Math.min(40, (W - 14) / n), size: 17 }); if (st.p) for (let q = 1; q < P.length; q++) { const [a, b] = P[q - 1], [c, d] = P[q], x1 = t.X(b), y1 = t.Y(a), x2 = t.X(d), y2 = t.Y(c), l = Math.hypot(x2 - x1, y2 - y1), e = 12; g.line("p" + q, x1 + ((x2 - x1) / l) * e, y1 + ((y2 - y1) / l) * e, x2 - ((x2 - x1) / l) * e, y2 - ((y2 - y1) / l) * e, { c: "g2", w: 4, layer: 2 }); } y += 4; if (!st.done) note("lg", ["ô đặc: bị chặn", "solid: blocked"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer > 0 ? [`${answer} ô`, `${answer} cell${answer === 1 ? "" : "s"}`] : ["−1", "−1"]);
    g.text("floor", 0, y, "");
  },
};
