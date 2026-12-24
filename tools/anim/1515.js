const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1515, Best Position for a Service Centre. Two upright lines are compared again and again, and a third of the range is thrown away each time. Viewers play, pause, step or scrub, switch language, change speed and try random customers. It reads like a ternary search on a convex function visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 8], [8, 1], [9, 2], [5, 2], [3, 7]]] },
    lc: { name: ["Bốn góc hình thoi", "A diamond"], input: [[[0, 1], [1, 0], [1, 2], [2, 1]]] },
    flat: { name: ["Tam giác dẹt", "A flat triangle"], input: [[[0, 0], [10, 0], [5, 1]]] },
  },
  expected: (c) => +c.output.toFixed(5),
  random() { const p = [], n = 4 + Math.floor(Math.random() * 3); while (p.length < n) { const q = [Math.floor(Math.random() * 13), Math.floor(Math.random() * 9)]; if (!p.some((z) => Math.abs(z[0] - q[0]) + Math.abs(z[1] - q[1]) < 2)) p.push(q); } return [p]; },
  code: [
    ["def total(x, y): tổng khoảng cách tới mọi khách", "def total(x, y): sum of distances to all customers"],
    ["def best_y(x): tìm tam phân y, trả total nhỏ nhất", "def best_y(x): ternary search y, smallest total"],
    ["lo, hi = x nhỏ nhất, x lớn nhất", "lo, hi = smallest x, largest x"],
    ["repeat 100 lần:", "repeat 100 times:"],
    ["    m1, m2 = hai điểm chia ba lo .. hi", "    m1, m2 = the two points cutting lo .. hi in three"],
    ["    if best_y(m1) < best_y(m2): hi = m2", "    if best_y(m1) < best_y(m2): hi = m2"],
    ["    else: lo = m1", "    else: lo = m1"],
    "return best_y((lo + hi) / 2)",
  ],

  record([P]) {
    const n = P.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), T = (x, y) => P.reduce((t, [a, b]) => t + Math.hypot(x - a, y - b), 0), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), small = n <= 8, f2 = (v) => v.toFixed(2), f1 = (v) => String(+v.toFixed(2));
    const R = n > 20 ? 60 : 80, by = (x) => { let a = y0, b = y1; for (let i = 0; i < R; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (T(x, p) < T(x, q)) b = q; else a = p; } const y = (a + b) / 2; return [T(x, y), y]; }; let lo = x0, hi = x1; const tr = []; for (let i = 0; i < R; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3, A = by(a), B = by(b), left = A[0] < B[0]; if (i < 5) tr.push({ lo, hi, a, b, A, B, left, eq: Math.abs(A[0] - B[0]) < 1e-9 }); if (left) hi = b; else lo = a; } const X = (lo + hi) / 2, [ans, Y] = by(X);
    { let cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, st = Math.max(x1 - x0, y1 - y0, 1e-3), cur = T(cx, cy); while (st > 1e-9) { let mv = false; for (let a = 0; a < 16; a++) { const x = cx + st * Math.cos((a * Math.PI) / 8), y = cy + st * Math.sin((a * Math.PI) / 8), v = T(x, y); if (v < cur) { cur = v; cx = x; cy = y; mv = true; break; } } if (!mv) st /= 2; } if (Math.abs(cur - ans) > 1e-5) throw new Error(`walking downhill gives ${cur}, not ${ans}`); }
    const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n, mt = T(mx, my), res = f1(ans);

    push(0, ["Đặt trạm ở đâu?", "Where should the centre go?"], [`Có ${n} khách trên bản đồ. Đặt một trạm ở <b>bất kỳ điểm nào</b>, kể cả tọa độ lẻ, sao cho <b>tổng khoảng cách</b> tới mọi khách nhỏ nhất.`, `There ${n === 1 ? "is 1 customer" : `are ${n} customers`} on a map. Put a centre at <b>any point</b>, fractions included, so that the <b>total distance</b> to all customers is smallest.`], {});
    push(1, ["Lấy trung bình tọa độ?", "Average the coordinates?"], mt > ans + 0.005 ? [`Điểm trung bình cho tổng <b>${f2(mt)}</b>, trong khi có chỗ chỉ <b>${f2(ans)}</b>. Trung bình làm nhỏ tổng <b>bình phương</b>, không phải tổng khoảng cách.`, `The average point gives <b>${f2(mt)}</b>, while some place gives <b>${f2(ans)}</b>. The average minimises <b>squared</b> distances, not distances.`] : ["Lần này điểm trung bình cũng tốt nhất, nhưng thường thì không: nó làm nhỏ tổng <b>bình phương</b> khoảng cách.", "Here the average happens to be best, but usually not: it minimises <b>squared</b> distances."], small ? { pt: [mx, my, "red"] } : {});
    push(2, ["Tổng có hình cái bát", "The total is shaped like a bowl"], ["Đi về phía chỗ tốt nhất thì tổng <b>chỉ giảm</b>, đi quá thì <b>chỉ tăng</b>. Vậy so hai vạch dọc là biết nên bỏ bên nào.", "Walking towards the best place the total <b>only falls</b>; beyond it, it <b>only rises</b>. So comparing two upright lines shows which side to drop."], { lines: [0, 1, 2] });
    if (small && x1 > x0) tr.forEach((r, i) => push(2, [`Vòng ${i + 1}: ${r.eq ? "bằng nhau" : r.left ? "vạch trái tốt hơn" : "vạch phải tốt hơn"}`, `Round ${i + 1}: ${r.eq ? "a tie" : r.left ? "left line wins" : "right line wins"}`], [`${i ? "" : "Trên mỗi vạch, chấm là điểm tốt nhất của vạch đó. "}${r.eq ? "Hai vạch <b>bằng nhau</b> nên chỗ tốt nhất ở giữa. Bỏ phần bên trái vạch trái." : r.left ? "Chỗ tốt nhất không thể nằm <b>bên phải vạch phải</b>. Bỏ phần đó." : "Chỗ tốt nhất không thể nằm <b>bên trái vạch trái</b>. Bỏ phần đó."}`, `${i ? "" : "The dot on each line is its best point. "}${r.eq ? "The lines <b>tie</b>, so the best place is between them. Drop what is left of the left line." : r.left ? "The best place cannot lie <b>right of the right line</b>. Drop that part." : "The best place cannot lie <b>left of the left line</b>. Drop that part."}`], { r, calc: [{ t: [`trái ${f2(r.A[0])}`, `left ${f2(r.A[0])}`], c: r.left ? "g2" : "g1" }, { t: [`phải ${f2(r.B[0])}`, `right ${f2(r.B[0])}`], c: r.left ? "g1" : "g2" }], lines: [3, 4, r.left ? 5 : 6] }));
    push(2, ["Lặp cho tới khi thật hẹp", "Repeat until it is tiny"], ["Mỗi vòng giữ lại <b>hai phần ba</b>. Sau 100 vòng khoảng còn lại nhỏ hơn mọi sai số cần quan tâm.", "Each round keeps <b>two thirds</b>. After 100 rounds the range left is far smaller than any error that matters."], small ? { pt: [X, Y, "g2"], lines: [3, 7] } : { lines: [3, 4, 5, 6, 7] });
    const E = small ? { pt: [X, Y, "g2"], fan: true } : {};
    push(3, [`Kết quả: ${res}`, `Result: ${res}`], small ? [`Đặt trạm ở <b>(${f1(X)}; ${f1(Y)})</b>, tổng khoảng cách khoảng <b>${res}</b>.`, `Put the centre at <b>(${f1(X)}, ${f1(Y)})</b>; the total distance is about <b>${res}</b>.`] : [`Tổng khoảng cách nhỏ nhất khoảng <b>${res}</b>.`, `The smallest total distance is about <b>${res}</b>.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vòng của x gọi hai lần tìm y, mỗi lần 100 vòng: <b>khoảng 40 000 × n</b> phép tính khoảng cách.", "Each round on x runs two searches on y of 100 rounds each: <b>about 40,000 × n</b> distances."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hàm có <b>một đáy duy nhất</b> thì tìm tam phân: so hai điểm giữa, bỏ một phần ba. Hai chiều thì <b>lồng hai lần tìm</b>.", "A function with <b>a single bottom</b>? Ternary search: compare two inner points, drop a third. In two dimensions, <b>nest two searches</b>."], E);
    return { answer: +ans.toFixed(5), steps, P, n, small, x0, x1, y0, y1 };
  },

  draw(st, g, { P, n, small, x0, x1, y0, y1 }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} khách`, `${n} customers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const H = 220, k = Math.min((Math.min(W, 640) - 44) / Math.max(1, x1 - x0), H / Math.max(1, y1 - y0)), X = (x) => W / 2 + (x - (x0 + x1) / 2) * k, Y = (y) => 24 + H / 2 - (y - (y0 + y1) / 2) * k, top = Y(y1) - 16, bot = Y(y0) + 16, r = st.r;
    if (r) { const l = X(r.lo), h = X(r.hi), a = X(r.a), b = X(r.b), ka = r.left ? l : a, kb = r.left ? b : h, da = r.left ? b : l, db = r.left ? h : a, m = (top + bot) / 2; g.box("keep", (ka + kb) / 2, m, Math.max(2, kb - ka), bot - top, { c: "g0", fill: "tint", r: 2, layer: 0 }); g.box("drop", (da + db) / 2, m, Math.max(2, db - da), bot - top, { c: "red", fill: "tint", r: 2, layer: 0, dash: true }); [["a", r.a, r.A, r.left], ["b", r.b, r.B, !r.left]].forEach(([z, x, v, win]) => { const c = win ? "g2" : "g1"; g.line("v" + z, X(x), top, X(x), bot, { c, w: 3, layer: 1 }); g.box("d" + z, X(x), Y(v[1]), 13, 13, { c, fill: "solid", r: 7, layer: 2 }); }); }
    if (st.pt) { const [x, y, c] = st.pt; P.forEach((p, i) => g.line("f" + i, X(x), Y(y), X(p[0]), Y(p[1]), { c, w: 2, layer: 0, dash: !st.fan })); g.box("pt", X(x), Y(y), 18, 18, { c, fill: "solid", r: 9, layer: 2 }); }
    P.forEach(([x, y], i) => g.box("p" + i, X(x), Y(y), 20, 20, { t: "", c: "ink", fill: "pane", r: 10, layer: 1 })); g.text("floor", 0, H + 44, "");
  },
};
