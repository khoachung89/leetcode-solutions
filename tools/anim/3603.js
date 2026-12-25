const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3603, Minimum Cost Path with Alternating Directions II. Moving and waiting alternate with no choice, so each cell has a fixed price: its entry cost plus one wait. What is left is the ordinary cheapest path going right and down. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 3, [[3, 1, 4], [2, 9, 0], [1, 6, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 3, [[6, 1, 4], [3, 2, 5]]] },
    ex1: { name: ["Một hàng", "A single row"], input: [1, 4, [[0, 2, 3, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3), n = r(2, 4); return [m, n, arr(m, () => arr(n, () => r(0, 9)))];
  },
  code: [
    ["dp[0][0] = 1", "dp[0][0] = 1"],
    ["với mỗi ô (i, j) theo thứ tự hàng, cột:", "for each cell (i, j) in row order:"],
    ["    trước = min(dp ô trên,   dp ô trái)", "    before = min(dp above,   dp to the left)"],
    ["    giá = (i + 1)(j + 1) + chờ[i][j]      (ô đích không phải chờ)", "    price = (i + 1)(j + 1) + wait[i][j]      (no wait at the goal)"],
    ["    dp[i][j] = trước + giá", "    dp[i][j] = before + price"],
    ["return dp[m − 1][n − 1]", "return dp[m − 1][n − 1]"],
  ],

  record([m, n, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = Array.from({ length: m }, () => Array(n).fill(0)), F = Array.from({ length: m }, () => Array(n).fill(null)), T = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { if (!i && !j) { D[0][0] = 1; continue; } const up = i ? D[i - 1][j] : Infinity, lf = j ? D[i][j - 1] : Infinity, la = i === m - 1 && j === n - 1, e = (i + 1) * (j + 1), w = la ? 0 : C[i][j], b = Math.min(up, lf); D[i][j] = b + e + w; F[i][j] = lf < up ? [i, j - 1] : [i - 1, j]; if (T.length < 20) T.push({ i, j, up, lf, b, e, w, la }); } const answer = D[m - 1][n - 1], way = []; for (let q = [m - 1, n - 1]; q; q = F[q[0]][q[1]]) way.unshift(q);
    push(0, ["Đi từ góc trên trái tới góc dưới phải", "From the top-left to the bottom-right"], ["Chỉ sang phải hoặc xuống. Vào ô (i, j) trả <b>(i + 1)(j + 1)</b>, chờ ở ô nào trả giá chờ của ô đó.", "Only right or down. Entering (i, j) costs <b>(i + 1)(j + 1)</b>; waiting costs that cell's price."], { v: 0 });
    push(0, [`Rẻ nhất: ${num(answer)}`, `Cheapest: ${numE(answer)}`], ["Các giây luân phiên: đi, chờ, đi, chờ…", "Seconds alternate: move, wait, move, wait…"], { v: 0, way });
    push(1, ["Phải nhớ thêm thời gian?", "Must we track the time too?"], ["Không. Lịch bị <b>ép sẵn</b>: rời đi ngay, tới ô giữa đường nào cũng chờ đúng một lần.", "No. The schedule is <b>forced</b>: leave at once, then wait exactly once at every cell in between."], { v: 0 });
    push(1, ["Luôn sang ô rẻ hơn?", "Always step to the cheaper cell?"], ["Ô rẻ ngay bây giờ có thể dẫn tới <b>vùng rất đắt</b>.", "A cheap cell now may lead into <b>an expensive area</b>."], { v: 0 });
    push(2, ["Mỗi ô có một giá cố định", "Each cell has a fixed price"], ["Giá = <b>vào + chờ</b>. Ô đầu chỉ tốn 1, ô đích không phải chờ.", "Price = <b>enter + wait</b>. The start costs 1, and there is no wait at the goal."], { v: 1, at: [0, 0], lines: [0] });
    T.slice(0, 14).forEach((t, q) => { const both = t.up < Infinity && t.lf < Infinity; push(2, [`Ô (${t.i}, ${t.j}): ${num(D[t.i][t.j])}`, `Cell (${t.i}, ${t.j}): ${numE(D[t.i][t.j])}`], [`${both ? `Rẻ hơn giữa trên ${num(t.up)} và trái ${num(t.lf)}: ` : ""}${num(t.b)} + ${num(t.e)}${t.la ? "" : ` + ${num(t.w)}`} = <b>${num(D[t.i][t.j])}</b>.`, `${both ? `The cheaper of above ${numE(t.up)} and left ${numE(t.lf)}: ` : ""}${numE(t.b)} + ${numE(t.e)}${t.la ? "" : ` + ${numE(t.w)}`} = <b>${numE(D[t.i][t.j])}</b>.`], { v: q + 2, at: [t.i, t.j], fr: F[t.i][t.j], lines: [1, 2, 3, 4] }); });
    end([`Chi phí nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest cost: <b>${numE(answer)}</b>.`], ["Mỗi ô tính một lần: <b>O(m · n)</b>.", "Each cell once: <b>O(m · n)</b>."], ["Luật thời gian rối? Xem nó có <b>ép sẵn mọi thứ</b> không, rồi gộp vào giá của ô.", "A confusing time rule? Check if it <b>forces everything</b>, then fold it into the cell price."], { v: m * n, way, lines: [5] });
    return { answer, steps, m, n, C, D };
  },

  draw(st, g, { m, n, C, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (m * n > 40) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const c = Math.min(82, (W - 10) / n), h = 56, g1 = 14, X = (j) => W / 2 + (j - (n - 1) / 2) * c, y0 = y + h / 2 + 2, Y = (i) => y0 + i * (h + g1), wy = new Set((st.way || []).map(([a, b]) => a * n + b)), big = Math.max(...D.flat()) > 9999; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const cur = st.at && st.at[0] === i && st.at[1] === j, fr = st.fr && st.fr[0] === i && st.fr[1] === j, k = i * n + j, on = k < st.v, la = i === m - 1 && j === n - 1; g.box(`g${i}_${j}`, X(j), Y(i), c - 14, h, { r: 7, ...look(cur ? "g1!" : fr ? "g0!" : wy.has(k) ? "g2!" : on ? "g0" : "") }); g.text(`p${i}_${j}`, X(j), Y(i) + (on ? -14 : 0), !i && !j ? "1" : la ? `${(i + 1) * (j + 1)}` : `${(i + 1) * (j + 1)} + ${C[i][j]}`, { size: C[i][j] > 999 ? 10 : on ? 13 : 15, bold: !on, c: on ? undefined : "ink" }); if (on) g.text(`d${i}_${j}`, X(j), Y(i) + 9, D[i][j], { size: big ? 13 : 20, bold: true, c: "ink" }); }
    if (st.fr) { const [a, b] = st.fr, [i, j] = st.at; a === i ? g.line("fr", X(b) + c / 2 - 9, Y(i), X(j) - c / 2 + 9, Y(i), { c: "g1", w: 3, arrow: true, layer: 2 }) : g.line("fr", X(j), Y(a) + h / 2 - 1, X(j), Y(i) - h / 2 + 1, { c: "g1", w: 3, arrow: true, layer: 2 }); }
    if (st.way) st.way.slice(1).forEach(([i, j], q) => { const [a, b] = st.way[q]; a === i ? g.line("w" + q, X(b) + c / 2 - 9, Y(i), X(j) - c / 2 + 9, Y(i), { c: "g2", w: 3, arrow: true, layer: 2 }) : g.line("w" + q, X(j), Y(a) + h / 2 - 1, X(j), Y(i) - h / 2 + 1, { c: "g2", w: 3, arrow: true, layer: 2 }); });
    y = y0 + (m - 1) * (h + g1) + h / 2 + 8; note("n", st.v ? ["trên: vào + chờ; dưới: tổng rẻ nhất", "top: enter + wait; below: cheapest total"] : ["mỗi ô: vào + chờ", "each cell: enter + wait"], { size: 13 }); }
    if (st.done) ans([`chi phí ${answer}`, `cost ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
