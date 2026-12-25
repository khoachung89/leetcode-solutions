const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1620, Coordinate With Maximum Network Quality. The map is tiny, so simply work out the signal at every point. Going by x and then y, and replacing the best only when strictly better, settles ties by itself. Viewers play, pause, step or scrub, switch language, change speed and try random towers and radii.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 3, 10], [1, 1, 9], [5, 4, 11], [4, 1, 10]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 5], [2, 1, 7], [3, 1, 9]], 2] },
    ex1: { name: ["Hòa thì lấy x nhỏ hơn", "On a tie, smaller x wins"], input: [[[2, 0, 3], [0, 2, 3]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 4), () => [r(0, 5), r(0, 4), r(0, 12)]), r(1, 4)];
  },
  code: [
    ["tốt nhất = 0,     điểm = (0, 0)", "best = 0,     point = (0, 0)"],
    ["với x = 0 … x lớn nhất,     với y = 0 … y lớn nhất:", "for x = 0 … largest x,     for y = 0 … largest y:"],
    ["    tín hiệu = tổng ⌊q / (1 + khoảng cách)⌋     của các trạm trong bán kính", "    signal = sum of ⌊q / (1 + distance)⌋     over towers within the radius"],
    ["    lớn hơn hẳn tốt nhất → ghi lại điểm này", "    strictly above best → save this point"],
    ["trả về điểm", "return point"],
  ],

  record([T, rad]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mx = Math.max(...T.map((t) => t[0])), my = Math.max(...T.map((t) => t[1])), sig = (x, y) => T.reduce((a, [p, w, s]) => { const d = (p - x) ** 2 + (w - y) ** 2; return a + (d <= rad * rad ? Math.floor(s / (1 + Math.sqrt(d))) : 0); }, 0), V = [], CB = []; let best = 0, answer = [0, 0]; for (let x = 0; x <= mx; x++) { V.push([]); for (let y = 0; y <= my; y++) { const v = sig(x, y); V[x].push(v); if (v > best) { best = v; answer = [x, y]; } } CB.push([best, answer.slice()]); } const sm = mx <= 6 && my <= 5, st0 = T.reduce((a, t) => (t[2] > a[2] ? t : a)), sv = V[st0[0]][st0[1]], bad = sv < best, [ax, ay] = answer, near = T.map(([p, w, s]) => [s, (p - ax) ** 2 + (w - ay) ** 2]).filter((t) => t[1] <= rad * rad), f2 = (d) => (Number.isInteger(Math.sqrt(d)) ? String(Math.sqrt(d)) : Math.sqrt(d).toFixed(2)), ex = (c) => near.map(([s, d]) => (d ? `⌊${s} / ${(1 + Math.sqrt(d)).toFixed(Number.isInteger(Math.sqrt(d)) ? 0 : 2).replace(".", c)}⌋` : String(s))).join(" + ");
    push(0, ["Đứng ở đâu sóng mạnh nhất?", "Where is the signal strongest?"], [`Mỗi trạm có một cường độ. Ở cách trạm d (không quá <b>${num(rad)}</b>), ta nhận được <b>⌊cường độ / (1 + d)⌋</b>. Cộng mọi trạm lại.`, `Each tower has a strength. At distance d (at most <b>${numE(rad)}</b>) you receive <b>⌊strength / (1 + d)⌋</b>. Add up all towers.`], { k: 0, tw: true });
    push(0, [`Tốt nhất: (${ax}, ${ay})`, `The best: (${ax}, ${ay})`], best ? [near.length <= 3 ? `${ex(",")} = ${num(best)}.` : `Tín hiệu ở đó là ${num(best)}.`, near.length <= 3 ? `${ex(".")} = ${numE(best)}.` : `The signal there is ${numE(best)}.`] : ["Không đâu có sóng, nên trả về (0, 0).", "No signal anywhere, so return (0, 0)."], { k: 0, tw: true, B: answer });
    push(1, ["Đứng ngay ở trạm mạnh nhất?", "Stand at the strongest tower?"], bad ? [`Ở (${st0[0]}, ${st0[1]}) chỉ được <b>${sv}</b>. Đứng giữa vài trạm có khi <b>cộng được nhiều hơn</b>.`, `At (${st0[0]}, ${st0[1]}) you get only <b>${sv}</b>. Standing between several towers may <b>add up to more</b>.`] : ["Ở đây thì đúng, nhưng đứng giữa vài trạm có khi <b>cộng được nhiều hơn</b>.", "It works here, but standing between several towers may <b>add up to more</b>."], { k: 0, tw: true, B: [st0[0], st0[1]], bad });
    push(2, ["Bản đồ nhỏ thì thử hết", "A small map: try it all"], [`Tọa độ chỉ tới 50. Đi ra ngoài các trạm chỉ xa thêm, nên thử x từ 0 đến ${num(mx)}, y từ 0 đến ${num(my)} là đủ.`, `Coordinates go only up to 50. Going past the towers only gets farther, so x from 0 to ${numE(mx)} and y from 0 to ${numE(my)} is enough.`], { k: 0, tw: true, lines: [0] });
    if (sm) for (let x = 0; x <= mx; x++) { const ch = x ? CB[x][0] > CB[x - 1][0] : CB[x][0] > 0; push(2, [`Cột x = ${x}`, `Column x = ${x}`], ch ? [`Tìm được điểm tốt hơn: (${CB[x][1].join(", ")}) với <b>${CB[x][0]}</b>.`, `A better point: (${CB[x][1].join(", ")}) with <b>${CB[x][0]}</b>.`] : [`Không có gì <b>lớn hơn hẳn</b> ${CB[x][0]}. Bằng nhau thì giữ điểm cũ.`, `Nothing is <b>strictly above</b> ${CB[x][0]}. On a tie keep the old point.`], { k: x + 1, x, B: CB[x][0] ? CB[x][1] : null, lines: ch ? [1, 2, 3] : [1, 2] }); } else push(2, ["Thử lần lượt từng điểm", "Try the points one by one"], [`${num((mx + 1) * (my + 1))} điểm, mỗi điểm cộng ${num(T.length)} trạm.`, `${numE((mx + 1) * (my + 1))} points, each adding ${numE(T.length)} tower${es(T.length)}.`], { k: 0, lines: [1, 2, 3] });
    end([`Điểm tốt nhất: <b>(${ax}, ${ay})</b>, tín hiệu ${num(best)}.`, `The best point: <b>(${ax}, ${ay})</b>, signal ${numE(best)}.`], ["51 × 51 điểm, 50 trạm: khoảng <b>130.000</b> bước.", "51 × 51 points and 50 towers: about <b>130,000</b> steps."], ["Đọc giới hạn trước. Đủ nhỏ thì <b>thử hết</b> là lời giải đúng.", "Read the limits first. When small enough, <b>trying everything</b> is the right solution."], { k: mx + 1, B: answer, lines: [4] });
    return { answer, steps, T: sm ? T : [], V: sm ? V : [], mx, my, sm, av: `(${ax}, ${ay})`, answer };
  },

  draw(st, g, { T, V, mx, my, sm, av }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bản đồ quá lớn để vẽ)", "(map too large to draw)"]); else { const sw = 24, u = Math.min(52, (W - sw - 8) / (mx + 1)), h = 38, x0 = (W - sw - u * (mx + 1)) / 2 + sw, X = (x) => x0 + (x + 0.5) * u, y0 = y + 4, Yv = (q) => y0 + (my - q + 0.5) * h; for (let q = 0; q <= my; q++) g.text("ry" + q, x0 - 13, Yv(q), String(q), { size: 13 }); for (let x = 0; x <= mx; x++) { g.text("rx" + x, X(x), y0 + (my + 1) * h + 11, String(x), { size: 13, bold: st.x === x, c: st.x === x ? "g1" : "soft" }); for (let q = 0; q <= my; q++) { const tw = T.filter((t) => t[0] === x && t[1] === q), isB = st.B && st.B[0] === x && st.B[1] === q, sh = x < st.k, t = sh ? String(V[x][q]) : tw.length ? "▲" + tw[tw.length - 1][2] : ""; g.box(`c${x}_${q}`, X(x), Yv(q), u - 5, h - 5, { t, size: 15, bold: isB || tw.length > 0, r: 6, c: isB ? (st.bad ? "red" : "g2") : tw.length ? "g3" : st.x === x ? "g1" : sh ? "g0" : "line", fill: isB && !st.bad && sh ? "solid" : isB || sh || tw.length ? "tint" : "pane", on: tw.length > 0 || isB }); } } y = y0 + (my + 1) * h + 24; note("lg", st.k ? ["viền tím: chỗ có trạm", "purple edge: a tower stands here"] : ["▲ và cường độ của trạm", "▲ and the tower's strength"], { size: 14 }); }
    if (st.done) ans(av);
    g.text("floor", 0, y, "");
  },
};
