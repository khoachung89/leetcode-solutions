const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1779, Find Nearest Point That Has the Same X or Y Coordinate. Go through the points once, skip those that share neither coordinate, and replace the best only when a distance is strictly smaller, so ties keep the lower index. Viewers play, pause, step or scrub, switch language, change speed and try random positions with 4 to 6 points on a small grid.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 3, [[5, 4], [4, 6], [2, 1], [1, 3], [6, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 4, [[1, 2], [3, 1], [2, 4], [2, 3], [4, 4]]] },
    ex1: { name: ["Không điểm nào hợp lệ", "No valid point"], input: [3, 4, [[2, 3], [5, 6], [6, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const x = r(1, 7), y = r(1, 7), L = [], used = [x + "," + y], k = r(4, 6); while (L.length < k) { const t = r(0, 2), p = [t === 1 ? x : r(1, 7), t === 2 ? y : r(1, 7)]; if (!used.includes(p + "")) { used.push(p + ""); L.push(p); } } return [x, y, L];
  },
  code: [
    "best, best_dist = -1, inf",
    "for i, (px, py) in enumerate(points):",
    "    if px == x or py == y:",
    "        d = abs(px - x) + abs(py - y)",
    "        if d < best_dist:",
    "            best, best_dist = i, d",
    "return best",
  ],

  record([x, y, P]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = []; let b = -1, bd = Infinity; P.forEach(([p, q], i) => { const ok = p === x || q === y, d = Math.abs(p - x) + Math.abs(q - y), pb = b, pd = bd, win = ok && d < bd; if (win) { b = i; bd = d; } S.push({ i, p, q, ok, d, win, pb, pd, b, bd }); });
    const answer = b, V = S.filter((s) => s.ok).sort((s, t) => s.d - t.d || s.i - t.i), plain = V.length ? V[0].i : -1; if (answer !== plain) throw new Error("recorded run differs from sorting the valid points");
    const near = S.reduce((m, s) => (s.d < m.d ? s : m)), sh = (v) => (v < 0 ? "−1" : String(v)), pt = (s) => `(${s.p}, ${s.q})`, n = P.length, tie = V.length > 1 && V[0].d === V[1].d;
    push(0, ["Điểm gần nhất cùng hàng hoặc cùng cột", "The nearest point in your row or column"], [`Bạn đứng ở <b>(${x}, ${y})</b>. Điểm hợp lệ phải <b>cùng x hoặc cùng y</b>. Khoảng cách là số bước đi ngang cộng đi dọc. Trả về <b>chỉ số</b> của điểm.`, `You stand at <b>(${x}, ${y})</b>. A valid point has the <b>same x or the same y</b>. Distance is steps across plus steps up or down. Return the point's <b>index</b>.`]);
    push(0, [`Đáp án: ${sh(answer)}`, `The answer: ${sh(answer)}`], answer < 0 ? ["Không điểm nào nằm trên hàng hay cột của bạn, nên trả về <b>−1</b>.", "No point lies in your row or column, so return <b>−1</b>."] : [`Điểm số <b>${answer}</b>, cách ${bd} bước.` + (tie ? " Có điểm khác xa bằng thế, nhưng chỉ số lớn hơn." : ""), `Point number <b>${answer}</b>, ${bd} step${es(bd)} away.` + (tie ? " Another one is just as close, but its index is higher." : "")], { b: answer, all: 1, show: 1 });
    push(1, ["Lấy luôn điểm gần nhất?", "Just take the nearest point?"], near.i !== answer ? [`Gần nhất là điểm ${near.i} ở ${pt(near)}, cách ${near.d} bước. Nhưng nó khác cả x lẫn y nên <b>không hợp lệ</b>. Cách này <b>sai</b>.`, `The nearest is point ${near.i} at ${pt(near)}, ${near.d} step${es(near.d)} away. But neither its x nor its y matches, so it is <b>not valid</b>. This is <b>wrong</b>.`] : [`Ở đây điểm gần nhất tình cờ hợp lệ. Nhưng một điểm lệch chéo một ô chỉ cách 2 bước mà <b>không hợp lệ</b>: phải lọc trước khi so.`, "Here the nearest one happens to be valid. But a point one square off diagonally is only 2 steps away and <b>not valid</b>: filter before comparing."], { near: near.i });
    push(1, ["Lọc trước, rồi so nhỏ hơn hẳn", "Filter first, then compare strictly"], ["Chỉ xét điểm nằm trên hai dải màu. Chỉ thay khi khoảng cách <b>nhỏ hơn hẳn</b>: nếu bằng nhau, điểm gặp trước có chỉ số nhỏ hơn, nên được giữ.", "Only points on the two colored strips count. Replace only when the distance is <b>strictly smaller</b>: on a tie the earlier point has the lower index, so it stays."], { band: 1 });
    push(2, ["Chưa chọn điểm nào", "Nothing chosen yet"], ["Chỉ số tốt nhất là −1, khoảng cách tốt nhất là vô cùng.", "The best index is −1 and the best distance is infinity."], { upto: 0, b: -1, bd: "∞", lines: [0] });
    S.forEach((s) => push(2, !s.ok ? [`Điểm ${s.i} ở ${pt(s)}: không hợp lệ`, `Point ${s.i} at ${pt(s)}: not valid`] : s.win ? [`Điểm ${s.i}: cách ${s.d}, tốt nhất tới giờ`, `Point ${s.i}: distance ${s.d}, the best so far`] : [`Điểm ${s.i}: cách ${s.d}, không gần hơn`, `Point ${s.i}: distance ${s.d}, not closer`], !s.ok ? [`${s.p} khác ${x} và ${s.q} khác ${y}: bỏ qua.`, `${s.p} is not ${x} and ${s.q} is not ${y}: skip it.`] : [(s.p === x ? "Cùng x. " : "Cùng y. ") + (s.win ? (s.pb < 0 ? "Đây là điểm hợp lệ đầu tiên, giữ lại." : `${s.d} < ${s.pd}: thay cho điểm ${s.pb}.`) : s.d === s.pd ? `<b>Bằng</b> ${s.pd}: giữ điểm ${s.pb} vì chỉ số nhỏ hơn.` : `${s.d} > ${s.pd}: vẫn giữ điểm ${s.pb}.`), (s.p === x ? "Same x. " : "Same y. ") + (s.win ? (s.pb < 0 ? "It is the first valid point, so keep it." : `${s.d} < ${s.pd}: it replaces point ${s.pb}.`) : s.d === s.pd ? `<b>Equal</b> to ${s.pd}: keep point ${s.pb}, which has the lower index.` : `${s.d} > ${s.pd}: point ${s.pb} stays.`)], { i: s.i, ok: s.ok, upto: s.i + 1, b: s.b, bd: s.b < 0 ? "∞" : String(s.bd), lines: !s.ok ? [1, 2] : s.win ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }));
    end([answer < 0 ? "Không có điểm hợp lệ: <b>−1</b>." : `Trả về chỉ số <b>${answer}</b>.`, answer < 0 ? "There is no valid point: <b>−1</b>." : `Return the index <b>${answer}</b>.`], [`Xem mỗi điểm một lần: <b>O(n)</b>, ở đây ${n} điểm. Không cần sắp xếp.`, `Each point is looked at once: <b>O(n)</b>, here ${n} point${es(n)}. No sorting.`], ["Hòa thì lấy chỉ số nhỏ: duyệt từ trái sang phải và so bằng dấu <b>&lt;</b>. Viết nhầm &lt;= là thành lấy chỉ số lớn nhất.".replaceAll("&lt;", "<"), "Ties go to the lower index: scan left to right and compare with <b><</b>. Writing <= by mistake would pick the highest index."], { b: answer, all: 1, lines: [6] });
    return { answer, steps, x, y, P };
  },

  draw(st, g, { x: mx, y: my, P, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = Math.max(6, mx, my, ...P.flat()), p = Math.min(44, (W - 40) / M), x0 = W / 2 - M * p / 2 + 8, X = (v) => x0 + (v - .5) * p, Y = (v) => 6 + (M - v + .5) * p, s = Math.min(28, p - 6), ok = (i) => P[i][0] === mx || P[i][1] === my;
    const strip = st.band || st.upto !== undefined || st.all || st.near !== undefined;
    if (strip) { g.box("bx", X(mx), Y((M + 1) / 2), p, M * p, { t: "", c: "g0", fill: "tint", r: 3, layer: 0, dim: .6 }); g.box("by", X((M + 1) / 2), Y(my), M * p, p, { t: "", c: "g0", fill: "tint", r: 3, layer: 0, dim: .6 }); }
    for (let v = 1; v <= M; v++) { g.line("gx" + v, X(v), Y(M) - p / 2, X(v), Y(1) + p / 2, { c: "line", w: 1 }); g.line("gy" + v, X(1) - p / 2, Y(v), X(M) + p / 2, Y(v), { c: "line", w: 1 }); g.text("tx" + v, X(v), Y(1) + p / 2 + 11, v, { size: 13, bold: v === mx, c: v === mx ? "ink" : undefined }); g.text("ty" + v, X(1) - p / 2 - 10, Y(v), v, { size: 13, bold: v === my, c: v === my ? "ink" : undefined }); }
    const k = st.i !== undefined ? st.i : st.near; if (k !== undefined) { const [a, b] = P[k], c = st.near !== undefined && !ok(k) || st.ok === false ? "red" : "g1"; if (a !== mx) g.line("l1", X(mx), Y(my), X(a), Y(my), { c, w: 4 }); if (b !== my) g.line("l2", X(a), Y(my), X(a), Y(b), { c, w: 4 }); }
    P.forEach(([a, b], i) => { let c = "g0", fill = "tint", dim = false; if (i === k) { c = ok(i) ? "g1" : "red"; fill = "solid"; } else if (strip && !ok(i)) { c = "soft"; dim = st.all || i < st.upto ? .45 : false; } if (i === st.b && (i !== k || st.i !== undefined)) { c = "g2"; fill = "solid"; dim = false; } g.box("p" + i, X(a), Y(b), s, s, { t: i, size: 15, bold: true, c, fill, dim, on: i === k, r: s / 2, ink: fill === "solid" ? undefined : "ink" }); });
    g.box("me", X(mx), Y(my), s, s, { t: "", c: "g3", fill: "solid", r: 5 });
    y = 6 + M * p + 24; note("k", ["ô tím: bạn, hình tròn: điểm và chỉ số", "purple square: you, circles: point indices"], { size: 13 });
    if (st.bd !== undefined) note("n", st.b < 0 ? ["tốt nhất: chưa có", "best: none yet"] : [`tốt nhất: điểm ${st.b}, cách ${st.bd}`, `best: point ${st.b}, distance ${st.bd}`], { size: 16, bold: true, c: "g2" });
    if (st.done || st.show) ans(answer < 0 ? "−1" : [`chỉ số ${answer}`, `index ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
