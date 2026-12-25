const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 812, Largest Triangle Area. Every three points are tried, with the area from the cross product. Viewers play, pause, step or scrub, switch language, change speed and try random points. It reads like a geometry visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0], [0, 1], [1, 0], [0, 2], [2, 0]]] },
    four: { name: ["Bốn điểm", "Four points"], input: [[[0, 0], [3, 0], [0, 1], [1, 7]]] },
    line: { name: ["Thẳng hàng", "All on one line"], input: [[[-1, 0], [0, 0], [1, 0], [2, 0]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = {}, k = 4 + f(2); while (Object.keys(m).length < k) { const p = [f(7), f(6)]; m[p] = p; } return [Object.values(m)]; },
  code: [
    "best = 0",
    "for a, b, c in combinations(points, 3):",
    "    twice = abs((b.x - a.x) * (c.y - a.y)",
    "              - (c.x - a.x) * (b.y - a.y))",
    "    best = max(best, twice)",
    "return best / 2",
  ],

  record([P]) {
    const n = P.length, steps = [], name = (i) => String.fromCharCode(65 + i), num = (v) => String(v).replace("-", "−"), vi = (v) => num(v).replace(".", ","), at = (i) => `(${P[i].map(num).join(", ")})`, trios = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) trios.push([i, j, k]);
    // Reference answer: the other form of the shoelace formula.
    const plain = Math.max(...trios.map(([i, j, k]) => Math.abs(P[i][0] * (P[j][1] - P[k][1]) + P[j][0] * (P[k][1] - P[i][1]) + P[k][0] * (P[i][1] - P[j][1])))) / 2;
    const twice = ([i, j, k]) => Math.abs((P[j][0] - P[i][0]) * (P[k][1] - P[i][1]) - (P[k][0] - P[i][0]) * (P[j][1] - P[i][1])), goal = trios.find((t) => twice(t) / 2 === plain), word = (t) => t.map(name).join("");
    let best = 0, win;
    const calc = () => [{ c: "g2", t: [`lớn nhất <strong>${vi(best / 2)}</strong>`, `largest <strong>${num(best / 2)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, win, ...extra });

    push(0, ["Tam giác lớn nhất từ các điểm này", "The largest triangle from these points"], [`Chọn ba trong ${n} điểm sao cho <b>diện tích</b> lớn nhất.`, `Choose three of the ${n} points so that the <b>area</b> is largest.`]);
    push(0, [`Ở đây là ${vi(plain)}`, `Here it is ${num(plain)}`], plain ? [`Tam giác ${word(goal)}.`, `Triangle ${word(goal)}.`] : ["Mọi điểm thẳng hàng: diện tích bằng 0.", "All points lie on one line: the area is 0."], { win: plain ? goal : undefined });
    push(1, ["Đo ba cạnh rồi dùng công thức Heron?", "Measure the sides and use Heron's formula?"], ["Phải lấy <b>căn bậc hai</b> nhiều lần: chậm và có sai số nhỏ.", "It takes several <b>square roots</b>: slow, with small errors."]);
    push(1, ["Tích chéo cho diện tích ngay", "The cross product gives the area"], ["Từ một đỉnh vẽ hai cạnh. <b>Tích chéo</b> của chúng là hai lần diện tích, tính bằng số nguyên. Nhiều nhất 50 điểm nên <b>thử hết mọi bộ ba</b> là đủ.", "Take two sides from one corner. Their <b>cross product</b> is twice the area, in whole numbers. With at most 50 points, <b>trying every three</b> is enough."]);

    push(2, [`Có ${trios.length} bộ ba`, `There ${trios.length === 1 ? "is 1 choice" : `are ${trios.length} choices`}`], ["Thử lần lượt.", "Try them in turn."], { calc: calc(), lines: [0, 1] });
    let skipped = 0;
    trios.forEach((t) => {
      const [i, j, k] = t, v = twice(t), a = (P[j][0] - P[i][0]) * (P[k][1] - P[i][1]), b = (P[k][0] - P[i][0]) * (P[j][1] - P[i][1]), better = v > best;
      if (better) { best = v; win = t; }
      if (trios.length > 12 && !better) { skipped++; return; }
      push(2, [`${word(t)}: diện tích ${vi(v / 2)}`, `${word(t)}: area ${num(v / 2)}`], [`|${num(a)} − ${b < 0 ? `(${num(b)})` : b}| / 2 = ${vi(v / 2)}. ${better ? "<b>Lớn nhất tới giờ.</b>" : v ? "Không lớn hơn." : "Ba điểm <b>thẳng hàng</b>."}`, `|${num(a)} − ${b < 0 ? `(${num(b)})` : b}| / 2 = ${num(v / 2)}. ${better ? "<b>The largest so far.</b>" : v ? "Not larger." : "The three are <b>on one line</b>."}`], { t, calc: calc(), lines: [1, 2, 3, 4] });
    });
    if (skipped) push(2, [`${skipped} bộ ba khác không lớn hơn`, `${skipped} other${skipped === 1 ? " is" : "s are"} not larger`], ["Đã thử hết.", "All have been tried."], { calc: calc(), lines: [1, 2, 3, 4] });
    const answer = best / 2;
    if (answer !== plain) throw new Error("recorded run differs from the other formula");

    push(3, ["Xong", "Done"], [`Trả về <b>${vi(answer)}</b>.`, `Return <b>${num(answer)}</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mọi bộ ba: thời gian <b>O(n³)</b>, bộ nhớ <b>O(1)</b>.", "Every three points: <b>O(n³)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tích chéo vừa cho <b>diện tích</b>, vừa cho biết <b>ba điểm có thẳng hàng không</b> (bằng 0). Chia 2 để tới cuối cùng.", "The cross product gives <b>the area</b> and also tells <b>if three points are in line</b> (zero). Halve only at the end."]);
    return { P, answer, steps };
  },

  draw(st, g, { P }) {
    const { W } = g, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys), rx = Math.max(1, x2 - x1), ry = Math.max(1, y2 - y1), u = Math.min(90, (W - 60) / rx, 290 / ry), X = (x) => W / 2 + (x - (x1 + x2) / 2) * u, base = 26 + (y2 - y1) * u, Y = (y) => base - (y - y1) * u, d = Math.max(20, Math.min(30, u * .72)), num = (v) => String(v).replace("-", "−");
    if (rx <= 12 && ry <= 12) { for (let x = x1; x <= x2; x++) g.line("gx" + x, X(x), Y(y1), X(x), Y(y2) - (y1 === y2 ? 1 : 0), { c: "line", w: 1, layer: 0 }); for (let y = y1; y <= y2; y++) g.line("gy" + y, X(x1), Y(y), X(x2) + (x1 === x2 ? 1 : 0), Y(y), { c: "line", w: 1, layer: 0 }); }
    const edge = (key, t, c, w, dash) => t && [[0, 1], [1, 2], [0, 2]].forEach(([a, b], k) => g.line(key + k, X(P[t[a]][0]), Y(P[t[a]][1]), X(P[t[b]][0]), Y(P[t[b]][1]), { c, w, dash, layer: 1 }));
    const same = st.t && st.win && st.t.join() === st.win.join();
    if (st.win) edge("win", st.win, "g2", 5);
    if (st.t && !same) edge("try", st.t, "g1", 3, true);
    P.forEach(([x, y], i) => { const w = st.win?.includes(i), t = st.t?.includes(i); g.box("p" + i, X(x), Y(y), d, d, { t: String.fromCharCode(65 + i), size: d * .55, r: d / 2, c: w && (!st.t || t) ? "g2" : t ? "g1" : w ? "g2" : "g0", fill: "tint", on: t, layer: 2 }); });
    // Coordinates, a few to a row.
    const cols = W < 500 ? 3 : 5, cw = Math.min(110, (W - 8) / cols), low = base + d / 2 + 30;
    P.forEach(([x, y], i) => { const r = Math.floor(i / cols), here = Math.min(cols, P.length - r * cols); g.text("c" + i, W / 2 + (i % cols - (here - 1) / 2) * cw, low + r * 24, `${String.fromCharCode(65 + i)} (${num(x)}, ${num(y)})`, { size: 15, c: st.t?.includes(i) ? "g1" : "soft" }); });
    g.text("floor", 0, low + Math.ceil(P.length / cols) * 24 - 8, "");
  },
};
