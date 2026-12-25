const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1037, Valid Boomerang. Three points make a boomerang when the cross product of two arrows is not zero. Viewers play, pause, step or scrub, switch language, change speed and try random points. It reads like a geometry cross product visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1], [2, 3], [3, 2]]] },
    line: { name: ["Thẳng hàng", "On one line"], input: [[[0, 0], [1, 2], [2, 4]]] },
    same: { name: ["Hai điểm trùng nhau", "Two equal points"], input: [[[0, 0], [0, 0], [1, 1]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); if (f(3)) return [Array.from({ length: 3 }, () => [f(7), f(6)])]; const x = f(3), y = f(3), a = f(3), b = f(2); return [[[x, y], [x + a, y + b], [x + 2 * a, y + 2 * b]]]; },
  code: [
    "(x1, y1), (x2, y2), (x3, y3) = points",
    "left = (x2 - x1) * (y3 - y1)",
    "right = (y2 - y1) * (x3 - x1)",
    "return left != right",
  ],

  record([P]) {
    const [[x1, y1], [x2, y2], [x3, y3]] = P, steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : String(v);
    // Reference answer: the triangle's area by the shoelace formula.
    const area2 = Math.abs(x1 * y2 - x2 * y1 + x2 * y3 - x3 * y2 + x3 * y1 - x1 * y3), plain = area2 !== 0, dup = new Set(P.map(String)).size < 3;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), ax = x2 - x1, ay = y2 - y1, bx = x3 - x1, by = y3 - y1, L = ax * by, R = ay * bx;

    push(0, ["Ba điểm có tạo thành boomerang?", "Do three points make a boomerang?"], ["Ba điểm phải <b>khác nhau</b> và <b>không thẳng hàng</b>.", "The points must be <b>all different</b> and <b>not on one line</b>."]);
    push(0, plain ? ["Ở đây là có", "Here they do"] : ["Ở đây là không", "Here they do not"], plain ? ["Có một góc gập.", "There is a bend."] : dup ? ["Có hai điểm trùng nhau.", "Two points coincide."] : ["Cả ba nằm trên một đường thẳng.", "All three lie on one line."], { tri: true });
    push(1, ["So hai độ dốc?", "Compare two slopes?"], ["Độ dốc là <b>phép chia</b>: đường thẳng đứng thì chia cho 0, và số thập phân dễ sai lệch.", "A slope is <b>a division</b>: a vertical line divides by zero, and decimals may be off."], { arrows: true });
    push(1, ["Nhân chéo thay cho chia", "Cross-multiply instead"], ["Từ điểm 1 vẽ hai mũi tên tới điểm 2 và 3. Hai mũi tên nằm trên một đường thẳng đúng khi <b>ax · by = ay · bx</b>. Toàn số nguyên.", "Draw arrows from point 1 to points 2 and 3. They share a line exactly when <b>ax · by = ay · bx</b>. Whole numbers only."], { arrows: true });

    push(2, [`Mũi tên a = (${show(ax)}, ${show(ay)})`, `Arrow a = (${show(ax)}, ${show(ay)})`], [`Từ điểm 1 tới điểm 2: (${x2} − ${x1}, ${y2} − ${y1}).`, `From point 1 to point 2: (${x2} − ${x1}, ${y2} − ${y1}).`], { a: true, lines: [0] });
    push(2, [`Mũi tên b = (${show(bx)}, ${show(by)})`, `Arrow b = (${show(bx)}, ${show(by)})`], [`Từ điểm 1 tới điểm 3: (${x3} − ${x1}, ${y3} − ${y1}).`, `From point 1 to point 3: (${x3} − ${x1}, ${y3} − ${y1}).`], { arrows: true, lines: [0] });
    const answer = L !== R;
    push(2, answer ? [`${show(L)} khác ${show(R)}`, `${show(L)} is not ${show(R)}`] : [`${show(L)} bằng ${show(R)}`, `${show(L)} equals ${show(R)}`], [`${show(ax)} × ${par(by)} = <b>${show(L)}</b> và ${show(ay)} × ${par(bx)} = <b>${show(R)}</b>. ${answer ? "Có góc gập." : "Không có góc gập."}`, `${show(ax)} × ${par(by)} = <b>${show(L)}</b> and ${show(ay)} × ${par(bx)} = <b>${show(R)}</b>. ${answer ? "There is a bend." : "There is no bend."}`], { arrows: true, tri: true, lines: [1, 2, 3] });
    if (answer !== plain) throw new Error("recorded run differs from the shoelace area");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { arrows: true, tri: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Vài phép tính: <b>O(1)</b> thời gian và bộ nhớ.", "A few operations: <b>O(1)</b> time and memory."], { arrows: true, tri: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hiệu hai tích là <b>tích có hướng</b>, bằng hai lần diện tích tam giác. Bằng 0 là thẳng hàng, <b>kể cả khi hai điểm trùng nhau</b>. Bài 1232 và 149 cũng dùng.", "The difference of the products is the <b>cross product</b>, twice the triangle's area. Zero means one line, <b>equal points included</b>. 1232 and 149 use it too."], { arrows: true, tri: true });
    return { P, answer, steps };
  },

  draw(st, g, { P, answer }) {
    const { W } = g, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs) - 1, y0 = Math.min(...ys) - 1, nx = Math.max(...xs) + 1 - x0, ny = Math.max(...ys) + 1 - y0, u = Math.min(52, (W - 20) / Math.max(nx, 3), 250 / Math.max(ny, 3)), left = W / 2 - nx * u / 2, base = 12 + ny * u, X = (x) => left + (x - x0) * u, Y = (y) => base - (y - y0) * u;
    if (nx <= 12 && ny <= 12) { for (let i = 0; i <= nx; i++) g.line("v" + i, left + i * u, 12, left + i * u, base, { c: "line", w: 1, dim: .6, layer: 0 }); for (let j = 0; j <= ny; j++) g.line("h" + j, left, 12 + j * u, left + nx * u, 12 + j * u, { c: "line", w: 1, dim: .6, layer: 0 }); }
    const arrow = (key, a, b, c, w) => { const [x1, y1] = [X(a[0]), Y(a[1])], [x2, y2] = [X(b[0]), Y(b[1])], L = Math.hypot(x2 - x1, y2 - y1); if (L > 40) g.line(key, x1 + (x2 - x1) / L * 15, y1 + (y2 - y1) / L * 15, x2 - (x2 - x1) / L * 18, y2 - (y2 - y1) / L * 18, { arrow: true, c, w, layer: 1 }); };
    if (st.arrows || st.a) arrow("a", P[0], P[1], "g1", 6);
    if (st.arrows) arrow("b", P[0], P[2], "g3", 3);
    if (st.tri && String(P[1]) !== String(P[2])) g.line("c", X(P[1][0]), Y(P[1][1]), X(P[2][0]), Y(P[2][1]), { c: answer ? "g2" : "red", w: 3, dash: true, layer: 0 });
    if (st.tri && !st.arrows && String(P[0]) !== String(P[1])) g.line("d", X(P[0][0]), Y(P[0][1]), X(P[1][0]), Y(P[1][1]), { c: answer ? "g2" : "red", w: 3, dash: true, layer: 0 });
    P.forEach((q, i) => { const twin = P.slice(0, i).filter((r) => String(r) === String(q)).length; g.box("p" + i, X(q[0]) + twin * 13, Y(q[1]) - twin * 13, 27, 27, { t: String(i + 1), size: 16, bold: true, r: 14, c: ["g0", "g1", "g3"][i], fill: "tint", layer: 2 }); });
    g.text("floor", 0, base + 14, "");
  },
};
