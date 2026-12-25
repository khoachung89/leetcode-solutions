const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1926, Nearest Exit from Entrance in Maze. A wave spreads from the entrance one step at a time, so the first border cell it reaches is the nearest exit. The entrance itself does not count. Viewers play, pause, step or scrub, switch language, change speed and try random small mazes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["+","+","+","+",".","+"],[".",".",".","+",".","+"],["+",".","+",".",".","+"],["+",".",".",".","+","+"],["+","+","+",".","+","+"]], [1, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["+", "+", ".", "+"], [".", ".", ".", "+"], ["+", "+", "+", "."]], [1, 2]] },
    ex1: { name: ["Không có lối ra", "No way out"], input: [[["+","+","+","+","+"],["+",".",".",".","+"],["+",".","+","+","+"],["+","+","+",".","."]], [1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 6), G = arr(m, () => arr(n, () => (r(0, 9) < 4 ? "+" : "."))), i = r(0, m - 1), j = r(0, n - 1); G[i][j] = "."; return [G, [i, j]];
  },
  code: [
    ["hàng đợi = [lối vào],     đánh dấu lối vào", "queue = [entrance],     mark the entrance"],
    ["khi hàng đợi còn ô:", "while the queue has cells:"],
    ["    lấy một ô, xét 4 ô kề còn trống và chưa đánh dấu", "    take a cell, look at its 4 open, unmarked neighbours"],
    ["    ô kề nằm trên viền:     trả về số bước + 1", "    a neighbour on the border:     return steps + 1"],
    ["    còn không:     đánh dấu và cho vào hàng đợi", "    otherwise:     mark it and add it to the queue"],
    ["trả về −1", "return −1"],
  ],

  record([G, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, D = G.map((R) => R.map(() => -1)), F = {}, dr = [[1, 0], [-1, 0], [0, 1], [0, -1]], bd = (i, j) => i === 0 || j === 0 || i === m - 1 || j === n - 1, [si, sj] = E; D[si][sj] = 0; let cur = [E], answer = -1, ex = null, k = 0; const L = []; while (cur.length && !ex) { k++; const nx = []; for (const [i, j] of cur) { for (const [a, b] of dr) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= m || z >= n || G[x][z] !== "." || D[x][z] >= 0) continue; D[x][z] = k; F[x + "," + z] = [i, j]; nx.push([x, z]); if (bd(x, z) && !ex) { answer = k; ex = [x, z]; } } } if (nx.length) L.push(nx.length); cur = nx; }
    const back = (p, f) => { const o = [p]; while (f[p.join()]) { p = f[p.join()]; o.unshift(p); } return o; }, path = ex ? back(ex, F) : [], sm = m <= 7 && n <= 8; let dp = null; { const sn = new Set([E.join()]), f = {}, go = (i, j) => { for (const [a, b] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) { const x = i + a, z = j + b, q = x + "," + z; if (x < 0 || z < 0 || x >= m || z >= n || G[x][z] !== "." || sn.has(q)) continue; sn.add(q); f[q] = [i, j]; if (bd(x, z)) return [x, z]; const t = go(x, z); if (t) return t; } return null; }; if (sm) { const t = go(si, sj); if (t) dp = back(t, f); } } const worse = dp && dp.length - 1 > answer, eb = bd(si, sj);
    push(0, ["Lối ra gần nhất ở đâu?", "Where is the nearest exit?"], [`Lối ra là ô trống nằm trên <b>viền</b>, nhưng <b>không tính lối vào</b>. Mỗi bước sang một ô kề. Cần ít nhất mấy bước?`, `An exit is an open cell on <b>the border</b>, but <b>not the entrance</b>. Each step moves to an adjacent cell. How few steps?`], { k: 0 });
    push(0, answer < 0 ? ["Không ra được: −1", "No way out: −1"] : [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`], answer < 0 ? ["Không tới được ô viền nào khác.", "No other border cell can be reached."] : ["Đường đi ngắn nhất được tô xanh lá.", "The shortest way is drawn in green."], { k: 0, P: path });
    push(1, ["Cứ đi tới khi gặp lối ra?", "Just walk until an exit shows up?"], worse ? [`Đi một mạch theo một hướng thì ra sau <b>${dp.length - 1}</b> bước, trong khi chỉ cần ${answer}.`, `Following one way to its end gets out after <b>${dp.length - 1}</b> steps, when ${answer} would do.`] : eb ? ["Đi sâu một mạch có thể gặp lối ra <b>xa hơn</b> trước. Và lối vào nằm trên viền <b>không phải</b> là lối ra.", "Going deep may meet <b>a farther exit</b> first. And an entrance on the border <b>isn’t</b> an exit."] : ["Đi sâu một mạch có thể gặp lối ra <b>xa hơn</b> trước.", "Going deep may meet <b>a farther exit</b> first."], { k: 0, P: worse ? dp : [], bad: true });
    push(2, ["Lan ra như sóng", "Spread like a wave"], [`Đánh dấu lối vào là bước 0, để <b>không bao giờ tính nó là lối ra</b>.`, "Mark the entrance as step 0, so that <b>it is never taken for an exit</b>."], { k: 1, lines: [0] });
    if (sm) L.forEach((c, i) => { const last = i === L.length - 1 && ex; push(2, [`Bước ${i + 1}`, `Step ${i + 1}`], last ? [`Chạm <b>ô viền</b> đầu tiên: dừng ngay. Mọi ô gần hơn đều đã xét rồi.`, "The first <b>border cell</b>: stop. Every nearer cell has been checked."] : [`Thêm ${c} ô cách lối vào ${i + 1} bước, chưa có ô viền nào.`, `${c} more cell${es(c)} at distance ${i + 1}, none on the border.`], { k: i + 2, hit: last ? ex : null, lines: last ? [2, 3] : [2, 4] }); }); else push(2, ["Lan từng lớp", "Layer by layer"], ["Dừng ở ô viền đầu tiên.", "Stop at the first border cell."], { k: 0, lines: [1, 2, 3, 4] });
    if (!ex) push(2, ["Hết ô để lan", "Nowhere left to spread"], ["Hàng đợi rỗng mà chưa chạm viền: trả về −1.", "The queue is empty and no border was reached: return −1."], { k: 99, lines: [5] });
    end(answer < 0 ? ["Không có đường ra: <b>−1</b>.", "There is no way out: <b>−1</b>."] : [`Cần ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi ô vào hàng đợi nhiều nhất một lần: <b>O(m · n)</b>.", "Each cell enters the queue at most once: <b>O(m · n)</b>."], ["Mỗi bước tốn như nhau và cần đường ngắn nhất? <b>Duyệt theo chiều rộng</b>.", "Equal steps and the shortest way? <b>Breadth-first search</b>."], { k: ex ? 0 : 99, P: path, lines: [ex ? 3 : 5] });
    return { answer, steps, G: sm ? G : [], D: sm ? D : [], si, sj, m, n, sm, answer };
  },

  draw(st, g, { G, D, si, sj, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mê cung quá lớn để vẽ)", "(maze too large to draw)"]); else { const u = Math.min(44, (W - 20) / n, 230 / m), X = (j) => W / 2 + (j - (n - 1) / 2) * u, y0 = y + 10, Y = (i) => y0 + (i + 0.5) * u, on = new Set((st.P || []).map((p) => p.join())); G.forEach((R, i) => R.forEach((c, j) => { const en = i === si && j === sj, d = D[i][j], kn = d >= 0 && d < st.k, nw = kn && d === st.k - 1 && d > 0, hit = st.hit && st.hit[0] === i && st.hit[1] === j, p = on.has(i + "," + j); g.box(`c${i}_${j}`, X(j), Y(i), u - 3, u - 3, { t: c === "+" ? "" : en && !kn ? "●" : kn ? String(d) : "", size: Math.min(17, u - 14), bold: true, r: 4, c: c === "+" ? "soft" : hit ? "g2" : en ? "g1" : p ? (st.bad ? "red" : "g2") : nw ? "g3" : kn ? "g0" : "line", fill: c === "+" ? "solid" : hit ? "solid" : en || p || kn ? "tint" : "pane", on: en || nw || hit, dim: c === "+" }); })); if (st.P) for (let q = 1; q < st.P.length; q++) g.line("p" + q, X(st.P[q - 1][1]), Y(st.P[q - 1][0]), X(st.P[q][1]), Y(st.P[q][0]), { c: st.bad ? "red" : "g2", w: 3.4, layer: 2, arrow: q === st.P.length - 1 }); y = y0 + m * u + 10; if (st.P && st.P.length && !st.done) chips("s", [[`${st.P.length - 1} bước`, `${st.P.length - 1} step${st.P.length === 2 ? "" : "s"}`]], () => (st.bad ? "red" : "g2"), { size: 14, h: 27 }); }
    if (st.done) ans(answer < 0 ? "−1" : answer);
    g.text("floor", 0, y, "");
  },
};
