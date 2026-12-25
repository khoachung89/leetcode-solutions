const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1828, Queries on Number of Points Inside a Circle. A point is inside when the squared distance is at most the squared radius. No square root is needed, so points right on the edge are judged exactly. Viewers play, pause, step or scrub, switch language, change speed and try random points and circles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3], [4, 4], [5, 5], [3, 1], [6, 1]], [[3, 3, 2], [5, 2, 2], [4, 4, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3], [3, 3], [5, 3], [2, 2]], [[2, 3, 1], [4, 3, 1], [1, 1, 2]]] },
    ex1: { name: ["Điểm nằm đúng trên đường tròn", "Points right on the edge"], input: [[[3, 4], [0, 5], [5, 0], [4, 4]], [[0, 0, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => [r(0, 8), r(0, 8)]), arr(r(1, 4), () => [r(0, 8), r(0, 8), r(1, 5)])];
  },
  code: [
    ["với mỗi hình tròn (cx, cy, r):", "for each circle (cx, cy, r):"],
    ["    đếm = 0", "    count = 0"],
    ["    với mỗi điểm (x, y):", "    for each point (x, y):"],
    ["        (x − cx)² + (y − cy)² ≤ r²:     đếm + 1", "        (x − cx)² + (y − cy)² ≤ r²:     count + 1"],
    ["    ghi đếm", "    write count"],
    ["trả về các số đếm", "return the counts"],
  ],

  record([P, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, m = Q.length, d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2, answer = Q.map((q) => P.filter((p) => d2(p, q) <= q[2] ** 2).length); const x0 = Math.min(...P.map((p) => p[0]), ...Q.map((q) => q[0] - q[2])), x1 = Math.max(...P.map((p) => p[0]), ...Q.map((q) => q[0] + q[2])), y0 = Math.min(...P.map((p) => p[1]), ...Q.map((q) => q[1] - q[2])), y1 = Math.max(...P.map((p) => p[1]), ...Q.map((q) => q[1] + q[2])), sm = n <= 8 && m <= 5 && x1 - x0 <= 24 && y1 - y0 <= 24; const box = P.map((p, i) => [p, i]).find(([p]) => { const q = Q[0]; return Math.abs(p[0] - q[0]) <= q[2] && Math.abs(p[1] - q[1]) <= q[2] && d2(p, q) > q[2] ** 2; }), slant = P.map((p, i) => i).find((i) => P[i][0] !== Q[0][0] && P[i][1] !== Q[0][1]);
    push(0, ["Đếm điểm trong từng hình tròn", "Count the points in each circle"], ["Mỗi truy vấn là một hình tròn: tâm và bán kính. Bao nhiêu điểm nằm bên trong, <b>kể cả trên đường tròn</b>?", "Each query is a circle: a centre and a radius. How many points lie inside, <b>edge included</b>?"], { all: true });
    push(0, ["Số điểm của từng hình", "The count for each circle"], m <= 10 ? [`Lần lượt: ${answer.join(", ")}.`, `In order: ${answer.join(", ")}.`] : [`Có ${num(m)} hình tròn.`, `There are ${numE(m)} circles.`], { all: true, got: m });
    push(1, ["Chỉ xét ngang và dọc?", "Check only across and up?"], box ? [`Điểm (${box[0].join(", ")}) lệch không quá ${Q[0][2]} theo cả hai chiều nhưng <b>vẫn ở ngoài</b>. Phải dùng khoảng cách thật.`, `Point (${box[0].join(", ")}) is at most ${Q[0][2]} away each way, <b>yet outside</b>. Use the true distance.`] : ["Đó là hình vuông, góc của nó nằm ngoài hình tròn. Lấy căn bậc hai thì lại <b>dễ lệch ở mép</b>.", "That is a square, whose corners stick out of the circle. And a square root <b>may slip at the edge</b>."], { q: 0, sq: true, bad: box ? box[1] : -1 });
    push(2, ["So bình phương với bình phương", "Compare squares with squares"], slant != null && sm ? [`Điểm (${P[slant].join(", ")}): ${Math.abs(P[slant][0] - Q[0][0])}² + ${Math.abs(P[slant][1] - Q[0][1])}² = <b>${d2(P[slant], Q[0])}</b>, so với ${Q[0][2]}² = <b>${Q[0][2] ** 2}</b>. Toàn số nguyên, không cần căn.`, `Point (${P[slant].join(", ")}): ${Math.abs(P[slant][0] - Q[0][0])}² + ${Math.abs(P[slant][1] - Q[0][1])}² = <b>${d2(P[slant], Q[0])}</b> against ${Q[0][2]}² = <b>${Q[0][2] ** 2}</b>. Whole numbers only, no root.`] : ["Bình phương hai vế không đổi kết quả so sánh. Toàn số nguyên, không cần căn.", "Squaring both sides keeps the comparison. Whole numbers only, no root."], { q: 0, tri: slant != null ? slant : -1, lines: [0, 3] });
    if (sm) Q.forEach((q, j) => { const D = P.map((p) => d2(p, q)), ed = D.filter((d) => d === q[2] ** 2).length; push(2, [`Tâm (${q[0]}, ${q[1]}), bán kính ${q[2]}: ${answer[j]} điểm`, `Centre (${q[0]}, ${q[1]}), radius ${q[2]}: ${answer[j]}`], [`Các bình phương khoảng cách: ${D.join(", ")}. Đếm số nào <b>≤ ${q[2] ** 2}</b>${ed ? `, trong đó ${ed} điểm nằm đúng trên mép` : ""}.`, `Squared distances: ${D.join(", ")}. Count those <b>≤ ${q[2] ** 2}</b>${ed ? `, ${ed} of them right on the edge` : ""}.`], { q: j, D, got: j + 1, lines: [1, 2, 3, 4] }); }); else push(2, ["Thử mọi cặp", "Try every pair"], ["Chỉ cỡ vài trăm điểm và vài trăm hình, thử hết là đủ nhanh.", "Only a few hundred points and circles, so trying all is fast enough."], { q: 0, got: m, lines: [0, 1, 2, 3, 4] });
    end([m <= 10 ? `Các số đếm: <b>${answer.join(", ")}</b>.` : `Đã đếm xong ${num(m)} hình.`, m <= 10 ? `The counts: <b>${answer.join(", ")}</b>.` : `All ${numE(m)} circles are counted.`], ["n điểm, q hình tròn: <b>O(n · q)</b>.", "n points and q circles: <b>O(n · q)</b>."], ["So khoảng cách thì <b>so bình phương</b>: nhanh hơn và chính xác tuyệt đối.", "To compare distances, <b>compare their squares</b>: faster and exact."], { all: true, got: m, lines: [5] });
    return { answer, steps, P: sm ? P : [], Q: sm ? Q : [], x0, x1, y0, y1, sm, m, answer };
  },

  draw(st, g, { P, Q, x0, x1, y0, y1, sm, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều hoặc quá rộng để vẽ)", "(too many or too wide to draw)"]); else { const u = Math.min(40, (W - 44) / Math.max(1, x1 - x0), 196 / Math.max(1, y1 - y0)), X = (v) => W / 2 + (v - (x0 + x1) / 2) * u, yt = y + 14, Y = (v) => yt + (y1 - v) * u; for (let v = x0; v <= x1; v++) g.line("vx" + v, X(v), Y(y0), X(v), Y(y1), { c: "line", w: 1 }); for (let v = y0; v <= y1; v++) g.line("vy" + v, X(x0), Y(v), X(x1), Y(v), { c: "line", w: 1 }); const C = ["g3", "g4", "g0", "g1", "g2"]; Q.forEach((q, j) => { if (st.all || st.q === j) { const c = st.all ? C[j] : "g3"; g.box("c" + j, X(q[0]), Y(q[1]), 2 * q[2] * u, 2 * q[2] * u, { t: "", r: q[2] * u, c, fill: st.all ? "none" : "tint", on: true, layer: 0 }); g.box("o" + j, X(q[0]), Y(q[1]), 6, 6, { t: "", r: 3, c, fill: "solid", layer: 1 }); } }); if (st.sq) { const q = Q[0]; g.box("sq", X(q[0]), Y(q[1]), 2 * q[2] * u, 2 * q[2] * u, { t: "", r: 0, c: "red", fill: "none", dash: true, layer: 0 }); } if (st.tri >= 0) { const q = Q[0], p = P[st.tri]; g.line("t1", X(q[0]), Y(q[1]), X(p[0]), Y(q[1]), { c: "g0", w: 3 }); g.line("t2", X(p[0]), Y(q[1]), X(p[0]), Y(p[1]), { c: "g0", w: 3 }); g.line("t3", X(q[0]), Y(q[1]), X(p[0]), Y(p[1]), { c: "g1", w: 2.4, dash: true }); } P.forEach((p, i) => { const inn = st.D && st.D[i] <= Q[st.q][2] ** 2, c = st.D ? (inn ? "g2" : "soft") : st.bad === i ? "red" : st.tri === i ? "g1" : "ink"; if (st.D && inn) g.line("d" + i, X(Q[st.q][0]), Y(Q[st.q][1]), X(p[0]), Y(p[1]), { c: "g2", w: 1.6, dash: true }); g.box("p" + i, X(p[0]), Y(p[1]), 13, 13, { t: "", r: 6.5, c, fill: "solid", layer: 2 }); }); y = Y(y0) + 20; if (!st.done && st.got) cells("k", answer.map((v, i) => (i < st.got ? String(v) : "")), (v, i) => (v === "" ? "line~" : i === st.q ? "g2#" : "g2"), { idx: false, max: 40, size: 17 }); }
    if (st.done) ans(m <= 10 ? answer.join(", ") : "✓");
    g.text("floor", 0, y, "");
  },
};
