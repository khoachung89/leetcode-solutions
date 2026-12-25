const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3588, Find Maximum Area of a Triangle. Twice the area is base times height, and the two are independent. On each row or column take the widest pair, then the point farthest from that line. Viewers play, pause, step or scrub, switch language, change speed and try random points in the plane.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3], [6, 3], [3, 5], [8, 5], [2, 7], [5, 1], [8, 7], [8, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1], [1, 2], [3, 2], [3, 3]]] },
    ex1: { name: ["Thẳng hàng hết", "All on one line"], input: [[[1, 1], [2, 2], [3, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), o = [], n = r(4, 8); while (o.length < n) { const x = r(1, 8), z = r(1, 7); if (!S.has(x * 10 + z)) { S.add(x * 10 + z); o.push([x, z]); } } return [o];
  },
  code: [
    ["với mỗi hàng y = c:", "for each row y = c:"],
    ["    đáy = x lớn nhất − x nhỏ nhất trên hàng đó", "    base = largest x − smallest x on that row"],
    ["    cao = max(c − y nhỏ nhất,   y lớn nhất − c)      (của mọi điểm)", "    height = max(c − smallest y,   largest y − c)      (over all points)"],
    ["    tốt nhất = max(tốt nhất,   đáy · cao)", "    best = max(best,   base · height)"],
    ["làm lại như vậy với mỗi cột x = c", "do the same for each column x = c"],
    ["return tốt nhất,   hoặc −1 nếu bằng 0", "return best,   or −1 if it is 0"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let best = 0, bq = null; const T = [], sm = P.length <= 14; for (const ax of [1, 0]) { const o = 1 - ax, lo = new Map(), hi = new Map(); let a = P[0], b = P[0]; for (const p of P) { if (p[ax] < a[ax]) a = p; if (p[ax] > b[ax]) b = p; const c = p[ax]; if (!lo.has(c) || p[o] < lo.get(c)[o]) lo.set(c, p); if (!hi.has(c) || p[o] > hi.get(c)[o]) hi.set(c, p); } for (const c of [...lo.keys()].sort((x, z) => x - z)) { const u = lo.get(c), v = hi.get(c), ba = v[o] - u[o], f = c - a[ax] >= b[ax] - c ? a : b, he = Math.abs(f[ax] - c), ar = ba * he, up = ar > best; if (up) { best = ar; bq = { u, v, f, ax }; } if (sm && ba) T.push({ ax, c, u, v, f, ba, he, ar, up, best }); } } const answer = best || -1;
    push(0, ["Tam giác có một cạnh ngang hoặc dọc", "A triangle with a horizontal or vertical side"], ["Chọn ba điểm. Trả về <b>hai lần diện tích</b> lớn nhất, để khỏi có số lẻ.", "Pick three points. Return <b>twice the largest area</b>, which avoids fractions."], bq ? { t: bq } : {});
    push(0, best ? [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`] : ["Ở đây không có tam giác nào", "No triangle here"], best ? ["Hai lần diện tích = <b>đáy · chiều cao</b>.", "Twice the area = <b>base · height</b>."] : ["Trả về <b>−1</b>.", "Return <b>−1</b>."], bq ? { t: bq } : {});
    push(1, ["Thử mọi bộ ba điểm?", "Try every three points?"], ["Với 100.000 điểm thì số bộ ba <b>không đếm xuể</b>.", "With 100,000 points the triples are <b>beyond counting</b>."], {});
    push(1, ["Chọn ba điểm xa nhau nhất?", "Take the three most distant points?"], ["Chưa chắc có cạnh nào <b>song song với trục</b>.", "They may have no side <b>parallel to an axis</b>."], {});
    push(2, ["Cố định hàng chứa cạnh đáy", "Fix the row that holds the base"], ["Đáy và chiều cao <b>độc lập</b>: lấy hai điểm xa nhau nhất trên hàng, rồi điểm xa hàng đó nhất.", "Base and height are <b>independent</b>: the widest pair on the row, then the point farthest from it."], { lines: [0, 1, 2] });
    T.slice(0, 14).forEach((t) => push(2, t.ax ? [`Hàng y = ${t.c}: ${num(t.ar)}`, `Row y = ${t.c}: ${numE(t.ar)}`] : [`Cột x = ${t.c}: ${num(t.ar)}`, `Column x = ${t.c}: ${numE(t.ar)}`], [`Đáy ${num(t.ba)}, cao ${num(t.he)}: ${num(t.ba)} · ${num(t.he)} = <b>${num(t.ar)}</b>.${t.up ? " Tốt nhất tới giờ." : ""}`, `Base ${numE(t.ba)}, height ${numE(t.he)}: ${numE(t.ba)} · ${numE(t.he)} = <b>${numE(t.ar)}</b>.${t.up ? " Best so far." : ""}`], { t: { u: t.u, v: t.v, f: t.f, ax: t.ax, c: t.c }, b: num(t.best), lines: t.ax ? [0, 1, 2, 3] : [4, 1, 2, 3] }));
    if (!T.length && sm) push(2, ["Không hàng, cột nào có hai điểm", "No row or column has two points"], ["Vậy không có cạnh nào song song với trục.", "So no side is parallel to an axis."], { lines: [4] });
    end(best ? [`Hai lần diện tích: <b>${num(answer)}</b>.`, `Twice the area: <b>${numE(answer)}</b>.`] : ["Không có tam giác: <b>−1</b>.", "No triangle: <b>−1</b>."], ["Mỗi điểm xét vài lần: <b>O(n)</b>.", "Each point is seen a few times: <b>O(n)</b>."], ["Tích của hai thứ <b>độc lập</b>? Làm lớn nhất từng thứ một.", "A product of two <b>independent</b> things? Maximize each alone."], { ...(bq ? { t: bq } : {}), lines: [5] });
    return { answer, steps, P, sm };
  },

  draw(st, g, { P, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều điểm để vẽ)", "(too many points to draw)"]); else { const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys), w = Math.min(W - 70, 330), h = 200, x0 = (W - w) / 2 + 8, y0 = y + 12, X = (v) => x0 + (b > a ? (v - a) / (b - a) : .5) * w, Y = (v) => y0 + h - (d > c ? (v - c) / (d - c) : .5) * h, s = 14; g.line("ax", x0 - s, y0 + h + s, x0 + w + s, y0 + h + s, { c: "line", w: 2 }); g.line("ay", x0 - s, y0 + h + s, x0 - s, y0 - s + 4, { c: "line", w: 2 });
    [...new Set(xs)].forEach((v) => g.text("tx" + v, X(v), y0 + h + s + 12, v, { size: 12 })); [...new Set(ys)].forEach((v) => g.text("ty" + v, x0 - s - 12, Y(v), v, { size: 12 })); const t = st.t; if (t) { const XY = (p) => [X(p[0]), Y(p[1])], [u, v, f] = [XY(t.u), XY(t.v), XY(t.f)], hor = t.ax === 1; g.line("ba", ...u, ...v, { c: "g0", w: 5 }); g.line("s1", ...u, ...f, { c: "g1", w: 2 }); g.line("s2", ...v, ...f, { c: "g1", w: 2 }); hor ? g.line("he", f[0], f[1], f[0], u[1], { c: "g2", w: 3, dash: true }) : g.line("he", f[0], f[1], u[0], f[1], { c: "g2", w: 3, dash: true }); hor ? g.line("ex", x0 - s, u[1], x0 + w + s, u[1], { c: "g0", w: 1.5, dash: true }) : g.line("ex", u[0], y0 + h + s, u[0], y0 - s + 4, { c: "g0", w: 1.5, dash: true }); }
    P.forEach((p, i) => { const same = (q) => q && q[0] === p[0] && q[1] === p[1]; g.box("p" + i, X(p[0]), Y(p[1]), 15, 15, { r: 7.5, layer: 2, ...look(t && same(t.f) ? "g1#" : t && (same(t.u) || same(t.v)) ? "g0#" : t ? "soft" : "g3#") }); }); y = y0 + h + s + 24; if (t) note("n", ["xanh đậm: đáy; nét đứt xanh lá: chiều cao", "blue: base; dashed green: height"], { size: 13 }); }
    if (st.b && !st.done) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => "g4"); if (st.done) ans(answer < 0 ? "−1" : answer);
    g.text("floor", 0, y, "");
  },
};
