const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3259, Maximum Energy Boost From Two Drinks. Only the drink you hold this hour matters. You either held it an hour ago, or you held the other one two hours ago and skipped the hour in between, so the rest hour never needs a state of its own. Viewers play, pause, step or scrub, switch language, change speed and try random energy lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 2, 5, 1, 2], [1, 1, 7, 1, 1, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 1], [1, 1, 3]] },
    ex1: { name: ["Không cần đổi", "No need to switch"], input: [[5, 5, 5], [1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 9))];
  },
  code: [
    ["a[i] = tổng tốt nhất nếu giờ i uống A,     b[i] = nếu giờ i uống B", "a[i] = best total if hour i drinks A,     b[i] = if it drinks B"],
    ["với mỗi giờ i:", "for each hour i:"],
    ["    a[i] = A[i] + max(a[i − 1],   b[i − 2])          (uống tiếp   hoặc   vừa đổi)", "    a[i] = A[i] + max(a[i − 1],   b[i − 2])          (keep going   or   just switched)"],
    ["    b[i] = B[i] + max(b[i − 1],   a[i − 2])", "    b[i] = B[i] + max(b[i − 1],   a[i − 2])"],
    ["trả về max của hai số cuối", "return the larger of the last two"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [A, B], D = [[], []], F = [[], []], sm = n <= 8 && [...A, ...B].every((v) => v < 100); for (let i = 0; i < n; i++) for (const q of [0, 1]) { const s = i ? D[q][i - 1] : 0, o = i > 1 ? D[1 - q][i - 2] : 0; F[q].push(o > s ? 2 : i ? 1 : 0); D[q].push(V[q][i] + Math.max(s, o)); } const answer = Math.max(D[0][n - 1], D[1][n - 1]), P = []; let q = D[0][n - 1] >= D[1][n - 1] ? 0 : 1, i = n - 1; while (i >= 0) { P.unshift([q, i]); const f = F[q][i]; if (f === 2) { q = 1 - q; i -= 2; } else i--; } const sa = A.reduce((x, z) => x + z, 0), sb = B.reduce((x, z) => x + z, 0), L = "AB";
    push(0, ["Mỗi giờ uống A hoặc B", "Drink A or B each hour"], ["Muốn đổi loại phải <b>nghỉ một giờ</b>, không nhận gì. Tìm tổng năng lượng lớn nhất.", "Switching costs <b>one empty hour</b>. Find the largest total energy."], {});
    push(0, [`Nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], P.length < n ? [`Đổi loại ${num(n - P.length)} lần, mỗi lần bỏ trống một giờ.`, `It switches ${numE(n - P.length)} time${es(n - P.length)}, each skipping one hour.`] : ["Uống một loại từ đầu tới cuối là tốt nhất.", "Staying with one drink all along is best."], { P: sm ? P : [] });
    push(1, ["Chỉ uống một loại suốt?", "Stay with a single drink?"], [`Được ${num(sa)} với A, ${num(sb)} với B.${answer > Math.max(sa, sb) ? ` Kém hơn <b>${num(answer)}</b>.` : " Ở đây vừa đủ tốt, nhưng không phải lúc nào cũng vậy."}`, `That gives ${numE(sa)} with A, ${numE(sb)} with B.${answer > Math.max(sa, sb) ? ` Less than <b>${numE(answer)}</b>.` : " Good enough here, but not in general."}`], {});
    push(1, ["Mỗi giờ lấy loại nhiều hơn?", "Take the stronger one each hour?"], ["Đổi liên tục thì <b>mất rất nhiều giờ nghỉ</b>.", "Switching all the time <b>wastes many hours</b>."], {});
    push(2, ["Chỉ cần biết đang uống loại nào", "Only the current drink matters"], ["Uống A ở giờ i: hoặc giờ trước <b>cũng uống A</b>, hoặc <b>hai giờ trước uống B</b> rồi nghỉ.", "Drinking A at hour i: either <b>A an hour ago</b>, or <b>B two hours ago</b> and then a rest."], { k: 0, lines: [0] });
    if (sm) for (let j = 0; j < n; j++) { const f = (z) => { const s = j ? D[z][j - 1] : 0, o = j > 1 ? D[1 - z][j - 2] : null; return j ? (o == null ? `${V[z][j]} + ${s}` : `${V[z][j]} + max(${s}, ${o})`) : `${V[z][j]}`; }; push(2, [`Giờ ${j + 1}: A được ${num(D[0][j])}, B được ${num(D[1][j])}`, `Hour ${j + 1}: A gets ${numE(D[0][j])}, B gets ${numE(D[1][j])}`], [`A: ${f(0)} = <b>${num(D[0][j])}</b>. B: ${f(1)} = <b>${num(D[1][j])}</b>.`, `A: ${f(0)} = <b>${numE(D[0][j])}</b>. B: ${f(1)} = <b>${numE(D[1][j])}</b>.`], { k: j + 1, i: j, lines: [1, 2, 3] }); } else push(2, ["Đi lần lượt từng giờ", "Go hour by hour"], ["Mỗi giờ chỉ cần nhìn lại hai giờ.", "Each hour looks back just two hours."], { lines: [1, 2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Mỗi giờ vài phép tính: <b>O(n)</b>.", "A few steps per hour: <b>O(n)</b>."], ["Đổi trạng thái phải chờ một bước? <b>Nhìn lại hai bước</b>, khỏi cần trạng thái nghỉ.", "Switching costs a waiting step? <b>Look two steps back</b> and skip the rest state."], { P: sm ? P : [], k: sm ? n : undefined, lines: [4] });
    return { answer, steps, A, B, D, F, n, sm };
  },

  draw(st, g, { A, B, D, F, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều giờ để vẽ)", "(too many hours to draw)"]); else { const V = [A, B], u = Math.min(74, (W - 34) / n), h = 74, X = (i) => W / 2 + 12 + (i - (n - 1) / 2) * u, y0 = y + 42, Y = (q) => y0 + q * h, P = st.P || [], on = (q, i) => P.some((e) => e[0] === q && e[1] === i), k = st.k ?? 0; for (let i = 0; i < n; i++) g.text("h" + i, X(i), y + 6, [`${u > 44 ? "giờ " : ""}${i + 1}`, `${u > 44 ? "hour " : ""}${i + 1}`], { size: 12.5 }); ["A", "B"].forEach((l, q) => g.text("l" + q, X(0) - u / 2 - 10, Y(q), l, { size: 16, bold: true, c: q ? "g1" : "g0" }));
    const ar = (key, a, b, c, w) => { const [q1, i1] = a, [q2, i2] = b, ux = X(i2) - X(i1), uy = Y(q2) - Y(q1); if (q1 === q2) g.line(key, X(i1) + u / 2 - 5, Y(q1), X(i2) - u / 2 + 5, Y(q2), { c, w }); else g.line(key, X(i1) + u / 2 - 6, Y(q1) + Math.sign(uy) * 24, X(i2) - u / 2 + 6, Y(q2) - Math.sign(uy) * 24, { c, w }); }; if (P.length) P.slice(1).forEach((e, z) => ar("p" + z, P[z], e, "g2", 5)); else if (st.i != null) [0, 1].forEach((q) => { const f = F[q][st.i]; if (f) ar("a" + q, f === 2 ? [1 - q, st.i - 2] : [q, st.i - 1], [q, st.i], "g2", 5); });
    V.forEach((w, q) => w.forEach((v, i) => { const kn = i < k; g.box("c" + q + "_" + i, X(i), Y(q), u - 10, 50, { t: "", r: 7, ...look(on(q, i) ? "g2!" : P.length ? "-" : i === st.i ? (q ? "g1!" : "g0!") : (q ? "g1" : "g0") + (st.i != null && !kn ? "-" : "")) }); g.text("v" + q + "_" + i, X(i), Y(q) - (kn ? 13 : 0), kn ? "+" + v : v, { size: kn ? 13 : 18, bold: !kn }); if (kn) g.text("d" + q + "_" + i, X(i), Y(q) + 9, D[q][i], { size: 18, bold: true }); })); y = Y(1) + 32; if (st.k != null) note("n", ["số lớn: tổng tốt nhất tới giờ đó", "large number: best total up to that hour"], { size: 13 }); }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
