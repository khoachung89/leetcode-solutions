const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 542, 01 Matrix. Let all the zeros spread at the same moment, like stones thrown into water together. The first ripple to touch a cell comes from its nearest zero, so every cell is written once. Viewers play, pause, step or scrub, switch language, change speed and try random grids up to 5 by 6.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 1, 0], [1, 1, 1, 1, 1], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 0], [0, 1, 0], [1, 1, 1]]] },
    ex1: { name: ["Một hàng", "A single row"], input: [[[1, 1, 1, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 5), b = r(1, 6), M = Array.from({ length: a }, () => Array.from({ length: b }, () => (r(0, 4) ? 1 : 0))); M[r(0, a - 1)][r(0, b - 1)] = 0; return [M];
  },
  code: [
    ["kc = 0 ở mọi ô 0, chưa có ở các ô khác", "dist = 0 at every 0, unset elsewhere"],
    ["hàng đợi = mọi ô 0", "queue = all the 0 cells"],
    ["lấy ô ra khỏi đầu hàng đợi:", "take a cell from the front of the queue:"],
    ["    với mỗi ô kề chưa có kc:", "    for each neighbour without a dist:"],
    ["        kc = kc của ô này + 1, cho vào hàng đợi", "        dist = this cell's dist + 1, add it to the queue"],
    ["trả về kc", "return dist"],
  ],

  record([M]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, D = M.map((q) => q.map((v) => (v ? -1 : 0))), rings = []; let F = []; M.forEach((q, i) => q.forEach((v, j) => { if (!v) F.push([i, j]); })); const zeros = F.length; while (F.length) { const G = []; for (const [a, b] of F) for (const [c, d] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (c >= 0 && d >= 0 && c < m && d < n && D[c][d] < 0) { D[c][d] = D[a][b] + 1; G.push([c, d]); } if (G.length) rings.push(G); F = G; } const answer = D.map((q) => [...q]), top = rings.length, ones = m * n - zeros; const far = top ? rings[top - 1][0] : null;
    push(0, ["Mỗi ô cách ô 0 gần nhất bao xa?", "How far is each cell from its nearest 0?"], ["Mỗi bước đi sang một ô <b>chung cạnh</b>. Ghi vào từng ô số bước ít nhất tới một ô 0.", "Each step goes to a cell <b>sharing a side</b>. Write into every cell the fewest steps to a 0."], { u: -1 });
    push(0, top ? [`Xa nhất là ${top} bước`, `The farthest is ${top} step${es(top)} away`] : ["Mọi ô đều là 0", "Every cell is 0"], ["Ô 0 thì khoảng cách là 0.", "A 0 cell has distance 0."], { u: top });
    push(1, ["Từ mỗi ô 1 đi tìm ô 0?", "Search for a 0 from each 1?"], top ? [`${ones} ô 1 là <b>${ones} lần tìm</b>. Như ô viền cam phải xem hết mọi ô trong vòng ${top} bước mới gặp ô 0. Lưới 10.000 ô thì có thể tới <b>100 triệu</b> lượt xem.`, `${ones} one${es(ones)} make${ones === 1 ? "s" : ""} <b>${ones} search${ones === 1 ? "" : "es"}</b>. The orange cell must look at everything within ${top} step${es(top)} to meet a 0. With 10,000 cells that can be <b>100 million</b> looks.`] : ["Ở đây không có ô 1 nào để tìm.", "There is no 1 to search from here."], { u: -1, far });
    push(2, ["Đảo lại: mọi ô 0 cùng lan ra", "Turn it round: all 0s spread together"], [`Cho <b>cả ${zeros} ô 0</b> vào hàng đợi ngay từ đầu, khoảng cách 0. Như ném nhiều viên đá xuống nước cùng lúc.`, `Put <b>${zeros === 1 ? "the only 0" : `all ${zeros} zeros`}</b> into the queue from the start, at distance 0. Like throwing stones into water at the same moment.`], { u: 0, lines: [0, 1] });
    rings.forEach((G, k) => push(2, [`Vòng ${k + 1}: ${G.length} ô`, `Ripple ${k + 1}: ${G.length} cell${es(G.length)}`], [k ? `Lan tiếp từ các ô ghi ${k}. Ô đã có số thì <b>bỏ qua</b>.` : "Các ô kề ô 0 mà chưa có số được ghi <b>1</b>. Chạm lần đầu là gần nhất, không phải sửa lại.", k ? `Spread on from the cells marked ${k}. Cells that already have a number are <b>skipped</b>.` : "Unmarked neighbours of a 0 get <b>1</b>. The first touch is the nearest, never to be corrected."], { u: k + 1, lines: [2, 3, 4] }));
    push(2, ["Hàng đợi đã hết", "The queue is empty"], ["Ô nào cũng đã có số.", "Every cell has its number."], { u: top, lines: [5] });
    end([`Lưới khoảng cách, lớn nhất là <b>${top}</b>.`, `The grid of distances; the largest is <b>${top}</b>.`], ["Mỗi ô vào hàng đợi một lần: <b>O(m · n)</b>.", "Each cell enters the queue once: <b>O(m · n)</b>."], ["Nhiều ô cùng hỏi “gần nhất?”: <b>lan ra từ mọi đích cùng lúc</b>.", "Many cells asking “which is nearest?”: <b>spread from all targets at once</b>."], { u: top });
    return { answer, steps, M, D, answer };
  },

  draw(st, g, { M, D }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const pal = ["g2", "g0", "g3", "g1", "g4"], t = st.u; table("d", M.map((q, i) => q.map((v, j) => (t < 0 ? String(v) : D[i][j] <= t ? String(D[i][j]) : ""))), (v, i, j) => { const d = D[i][j], F = st.far && st.far[0] === i && st.far[1] === j; if (t < 0) return F ? "g1!" : d === 0 ? "g2" : ""; if (d > t) return "-"; return pal[d % 5] + (d === t && !st.done && st.lines ? "!" : ""); }, { max: 48, h: 40, size: 17 });
    note("lg", t < 0 ? [" ", " "] : ["số trong ô: bước tới ô 0 gần nhất", "in the cells: steps to the nearest 0"], { size: 13, c: "soft" });
    g.text("floor", 0, y, "");
  },
};
