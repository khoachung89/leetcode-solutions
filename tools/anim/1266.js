const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1266, Minimum Time Visiting All Points. Each leg goes diagonally first and straight after, so it costs the larger of the two distances. Viewers play, pause, step or scrub, switch language, change speed and try random points. It reads like a grid walking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1], [3, 4], [-1, 0]]] },
    three: { name: ["Ba chặng", "Three legs"], input: [[[0, 0], [4, 1], [2, 5], [6, 5]]] },
    still: { name: ["Đứng yên", "Standing still"], input: [[[2, 2], [2, 2], [4, 3]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 3 + f(3) }, () => [f(8), f(7)])]; },
  code: [
    "total = 0",
    "for (x1, y1), (x2, y2) in zip(points, points[1:]):",
    "    total += max(abs(x2 - x1), abs(y2 - y1))",
    "return total",
  ],

  record([P]) {
    const n = P.length, steps = [], neg = (v) => String(v).replace("-", "−"), pt = ([x, y]) => `(${neg(x)}, ${neg(y)})`;
    // Reference answer: walk second by second.
    const turn = P.map(() => null);
    let plain = 0;
    for (let i = 1; i < n; i++) { let [x, y] = P[i - 1]; const [a, b] = P[i]; while (x !== a || y !== b) { const dx = Math.sign(a - x), dy = Math.sign(b - y); if (dx && dy) turn[i] = [x + dx, y + dy]; x += dx; y += dy; plain++; } }
    let total = 0;
    const calc = () => [{ c: "g2", t: [`thời gian <strong>${total}</strong>`, `time <strong>${total}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, legs: 0, ...extra });

    push(0, ["Đi qua các điểm theo thứ tự", "Visit the points in order"], ["Mỗi giây đi được <b>một ô ngang, một ô dọc, hoặc một ô chéo</b>. Tìm thời gian ít nhất.", "Each second you move <b>one cell sideways, up or down, or diagonally</b>. Find the least time."]);
    push(0, [`Ở đây là ${plain} giây`, `Here it takes ${plain} second${plain === 1 ? "" : "s"}`], ["Đường đi được tô màu.", "The route is coloured."], { legs: n - 1 });
    push(1, ["Tìm đường bằng BFS?", "Search with BFS?"], ["Không có vật cản nào, nên <b>không cần dò</b>: đường ngắn nhất tính thẳng ra được.", "Nothing blocks the way, so <b>no search is needed</b>: the shortest path has a formula."]);
    push(1, ["Đi chéo trước, đi thẳng sau", "Diagonal first, straight after"], ["Một bước chéo giảm <b>cả hai khoảng cách</b>. Khi một bên hết thì đi thẳng nốt bên kia. Tổng cộng đúng bằng <b>khoảng cách lớn hơn</b>.", "A diagonal step shrinks <b>both distances</b>. When one is used up, go straight for the other. In all that is <b>the larger distance</b>."]);

    push(2, n > 1 ? [`Đứng ở ${pt(P[0])}`, `Start at ${pt(P[0])}`] : ["Chỉ có một điểm", "There is only one point"], n > 1 ? [`Có ${n - 1} chặng.`, `There ${n === 2 ? "is 1 leg" : `are ${n - 1} legs`}.`] : ["Không phải đi đâu cả.", "There is nowhere to go."], { at: 0, calc: calc(), lines: [0] });
    for (let i = 1; i < n; i++) { const dx = Math.abs(P[i][0] - P[i - 1][0]), dy = Math.abs(P[i][1] - P[i - 1][1]), d = Math.max(dx, dy), s = Math.min(dx, dy); total += d; push(2, [`Tới ${pt(P[i])}: max(${dx}, ${dy}) = ${d}`, `To ${pt(P[i])}: max(${dx}, ${dy}) = ${d}`], d ? [`${s} bước chéo, rồi ${d - s} bước thẳng.`, `${s} diagonal step${s === 1 ? "" : "s"}, then ${d - s} straight.`] : ["Đã ở đó rồi.", "Already there."], { at: i, legs: i, calc: calc(), lines: [1, 2] }); }
    if (total !== plain) throw new Error("recorded run differs from walking");

    push(3, ["Xong", "Done"], [`Trả về <b>${total}</b>.`, `Return <b>${total}</b>.`], { legs: n - 1, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chặng một phép tính: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One formula per leg: <b>O(n)</b> time, <b>O(1)</b> memory."], { legs: n - 1 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Có đi chéo thì khoảng cách là <b>max(|dx|, |dy|)</b> (Chebyshev). Không đi chéo thì là |dx| + |dy| (Manhattan).", "With diagonals the distance is <b>max(|dx|, |dy|)</b> (Chebyshev). Without them it is |dx| + |dy| (Manhattan)."], { legs: n - 1 });
    return { P, turn, answer: total, steps };
  },

  draw(st, g, { P, turn }) {
    const { W } = g, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), c = Math.min(44, (W - 50) / Math.max(x1 - x0, 1), 230 / Math.max(y1 - y0, 1)), X = (x) => W / 2 + (x - (x0 + x1) / 2) * c, Y = (y) => 26 + (y1 - y) * c, bot = Y(y0);
    for (let x = x0; x <= x1; x++) g.line("v" + x, X(x), 26, X(x), bot, { c: "line", w: 1, layer: 0 });
    for (let y = y0; y <= y1; y++) g.line("h" + y, X(x0), Y(y), X(x1), Y(y), { c: "line", w: 1, layer: 0 });
    for (let i = 1; i <= st.legs; i++) { const a = P[i - 1], b = P[i], t = turn[i] ?? a, now = st.at === i, o = { w: now ? 6 : 4, layer: 1, dim: st.at !== undefined && !now && .5 }; if (t !== a) g.line("d" + i, X(a[0]), Y(a[1]), X(t[0]), Y(t[1]), { c: "g2", ...o }); if (t[0] !== b[0] || t[1] !== b[1]) g.line("s" + i, X(t[0]), Y(t[1]), X(b[0]), Y(b[1]), { c: "g1", ...o }); }
    const seen = {};
    P.forEach(([x, y], i) => { const k = `${x},${y}`; if (seen[k] !== undefined && st.at !== i) return; seen[k] = i; });
    Object.entries(seen).forEach(([k, i]) => { const [x, y] = k.split(",").map(Number); g.box("p" + k, X(x), Y(y), 28, 28, { t: String(i + 1), size: 15, r: 14, c: st.at === i ? "g3" : "g0", fill: st.at === i ? "solid" : "tint", on: st.at === i, layer: 2 }); });
    g.text("k1", W / 2 - 60, bot + 38, ["chéo", "diagonal"], { size: 15, c: "g2" }); g.text("k2", W / 2 + 60, bot + 38, ["thẳng", "straight"], { size: 15, c: "g1" });
    g.text("floor", 0, bot + 54, "");
  },
};
