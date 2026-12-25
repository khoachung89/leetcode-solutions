const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1232, Check If It Is a Straight Line. The first two points fix a direction; every other point is tested with a cross product. Viewers play, pause, step or scrub, switch language, change speed and try random points. It reads like a collinearity visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]] },
    bent: { name: ["Bị lệch", "Off the line"], input: [[[1, 1], [2, 2], [3, 4], [4, 5], [5, 6], [7, 7]]] },
    up: { name: ["Thẳng đứng", "Vertical"], input: [[[2, 1], [2, 5], [2, -3], [2, 3]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), dx = f(3), dy = dx ? f(5) - 2 : 1, a = Array.from({ length: 4 + f(2) }, (_, i) => [i * dx, i * dy]); if (f(2)) { const k = 2 + f(a.length - 2); a[k] = [a[k][0] + 1, a[k][1] + (dy === dx ? 2 : 1)]; } return [a]; },
  code: [
    "(x0, y0), (x1, y1) = coordinates[0], coordinates[1]",
    "dx, dy = x1 - x0, y1 - y0",
    "for x, y in coordinates[2:]:",
    "    if dx * (y - y0) != dy * (x - x0):",
    "        return False",
    "return True",
  ],

  record([P]) {
    const n = P.length, steps = [], neg = (v) => String(v).replace("-", "−"), pt = ([x, y]) => `(${neg(x)}, ${neg(y)})`, par = (v) => v < 0 ? `(${neg(v)})` : String(v);
    // Reference answer: every three points must span a triangle of area zero.
    let plain = true;
    if (n < 20) for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) for (let k = 0; k < j; k++) if (P[i][0] * (P[j][1] - P[k][1]) + P[j][0] * (P[k][1] - P[i][1]) + P[k][0] * (P[i][1] - P[j][1])) plain = false;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ok: 0, ...extra });

    push(0, ["Các điểm có thẳng hàng không?", "Do all points lie on one line?"], [`Có ${n} điểm. Có đường thẳng nào đi qua <b>tất cả</b>?`, `There are ${n} points. Is there one line through <b>all</b> of them?`]);
    const badAt = P.findIndex(([x, y], i) => i > 1 && (P[1][0] - P[0][0]) * (y - P[0][1]) !== (P[1][1] - P[0][1]) * (x - P[0][0]));
    push(0, plain ? ["Ở đây là có", "Here they do"] : ["Ở đây là không", "Here they do not"], plain ? ["Mọi điểm nằm trên đường này.", "Every point is on this line."] : [`Điểm ${pt(P[badAt])} nằm ngoài đường qua hai điểm đầu.`, `The point ${pt(P[badAt])} is off the line through the first two.`], { line: true, bad: plain ? undefined : badAt, ok: plain ? n : 0 });
    push(1, ["So độ dốc từng cặp?", "Compare slopes?"], ["Phải <b>chia</b>: đường thẳng đứng thì chia cho 0, số thập phân thì dễ lệch.", "That needs <b>division</b>: vertical lines divide by 0, and decimals drift."]);
    push(1, ["Hai điểm đầu đã chốt đường thẳng", "The first two points fix the line"], ["Với mỗi điểm sau, so hai tích <b>dx · (y − y0)</b> và <b>dy · (x − x0)</b>. Bằng nhau là nằm trên đường. Toàn số nguyên.", "For every later point compare <b>dx · (y − y0)</b> with <b>dy · (x − x0)</b>. Equal means on the line. All whole numbers."], { line: true });

    const [[x0, y0], [x1, y1]] = P, dx = x1 - x0, dy = y1 - y0;
    push(2, [`Hướng đi: dx = ${neg(dx)}, dy = ${neg(dy)}`, `Direction: dx = ${neg(dx)}, dy = ${neg(dy)}`], [`Từ ${pt(P[0])} tới ${pt(P[1])}.`, `From ${pt(P[0])} to ${pt(P[1])}.`], { line: true, ok: 2, lines: [0, 1] });
    let answer = true, bad;
    for (let i = 2; i < n; i++) { const [x, y] = P[i], a = dx * (y - y0), b = dy * (x - x0), good = a === b; push(2, good ? [`${pt(P[i])}: ${neg(a)} = ${neg(b)}`, `${pt(P[i])}: ${neg(a)} = ${neg(b)}`] : [`${pt(P[i])}: ${neg(a)} khác ${neg(b)}`, `${pt(P[i])}: ${neg(a)} is not ${neg(b)}`], [`${par(dx)} × ${par(y - y0)} và ${par(dy)} × ${par(x - x0)}. ${good ? "Nằm trên đường." : "<b>Lệch: dừng lại.</b>"}`, `${par(dx)} × ${par(y - y0)} and ${par(dy)} × ${par(x - x0)}. ${good ? "On the line." : "<b>Off the line: stop.</b>"}`], { line: true, ok: good ? i + 1 : i, now: i, bad: good ? undefined : i, lines: good ? [2, 3] : [2, 3, 4] }); if (!good) { answer = false; bad = i; break; } }
    if (n < 20 && answer !== plain) throw new Error("recorded run differs from triangle areas");

    const end = { line: true, ok: answer ? n : bad, bad };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [answer ? 5 : 4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi điểm hai phép nhân: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Two products per point: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Kiểm tra thẳng hàng thì <b>nhân chéo</b>, đừng chia. Bài 1037 là ba điểm, bài 149 tìm đường qua nhiều điểm nhất.", "To test collinearity, <b>cross-multiply</b> and never divide. 1037 has three points; 149 seeks the line with the most."], end);
    return { P, answer, steps };
  },

  draw(st, g, { P }) {
    const { W } = g, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), span = Math.max(x1 - x0, y1 - y0, 1), S = Math.min(230, W - 60), u = S / span, H = Math.max((y1 - y0) * u, 40), top = 34, X = (x) => W / 2 + (x - (x0 + x1) / 2) * u, Y = (y) => top + H / 2 - (y - (y0 + y1) / 2) * u;
    if (st.line) {
      const [ax, ay] = [X(P[0][0]), Y(P[0][1])], vx = X(P[1][0]) - ax, vy = Y(P[1][1]) - ay, L = W / 2 - S / 2 - 22, R = W / 2 + S / 2 + 22, T = top - 24, B = top + H + 24; let lo = -Infinity, hi = Infinity;
      [[ax, vx, L, R], [ay, vy, T, B]].forEach(([a, v, m, M]) => { if (v) { const p = (m - a) / v, q = (M - a) / v; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); } });
      g.line("L", ax + vx * lo, ay + vy * lo, ax + vx * hi, ay + vy * hi, { c: "g1", w: 3, dash: true, layer: 0 });
    }
    P.forEach(([x, y], i) => { const bad = st.bad === i, ok = i < st.ok; g.box("p" + i, X(x), Y(y), 26, 26, { t: String(i + 1), size: 14, r: 13, c: bad ? "red" : ok ? "g2" : "g0", fill: bad || ok ? "tint" : "pane", on: st.now === i || bad }); });
    g.text("floor", 0, top + H + 32, "");
  },
};
