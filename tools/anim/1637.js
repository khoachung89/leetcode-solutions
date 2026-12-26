const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1637, Widest Vertical Area Between Two Points Containing No Points. The strip is endless up and down, so heights do not matter. Sort the x values and take the largest gap between neighbours. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 7 points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1], [9, 0], [1, 0], [1, 4], [5, 3], [8, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[8, 7], [9, 9], [7, 4], [9, 7]]] },
    ex1: { name: ["Cùng một cột", "One shared column"], input: [[[5, 1], [5, 9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => [r(0, 12), r(0, 9)])];
  },
  code: [
    "xs = sorted(x for x, y in points)",
    "best = 0",
    "for a, b in zip(xs, xs[1:]):    # neighbours",
    "    best = max(best, b - a)",
    "return best",
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, X0 = P.map((p) => p[0]), V = [...X0].sort((a, b) => a - b), S = []; let best = 0, at = 0; for (let i = 1; i < n; i++) { const d = V[i] - V[i - 1], up = d > best; if (up) { best = d; at = i; } S.push({ i, d, up, best }); } const answer = best, toy = n <= 8 && V[n - 1] <= 14 && Math.max(...P.map((p) => p[1])) <= 12;
    if (n < 300) { let v = 0; for (const a of V) for (const b of V) if (b > a && !V.some((x) => x > a && x < b)) v = Math.max(v, b - a); if (v !== answer) throw new Error("differs from trying every pair of edges"); }
    let gi = 1; for (let i = 1; i < n; i++) if (Math.abs(X0[i] - X0[i - 1]) > Math.abs(X0[gi] - X0[gi - 1])) gi = i; const raw = Math.abs(X0[gi] - X0[gi - 1]), bad = raw !== answer, rg = [Math.min(X0[gi], X0[gi - 1]), Math.max(X0[gi], X0[gi - 1])], sp = answer ? [V[at - 1], V[at]] : null;
    push(0, ["Dải dọc trống rộng nhất", "The widest empty vertical strip"], ["Hai mép đi qua hai điểm, bên trong <b>không có điểm nào</b>. Dải cao vô tận, điểm nằm ngay trên mép thì được.", "Its edges pass through points and <b>no point lies inside</b>. The strip is endless up and down; points on an edge are fine."]);
    push(0, [`Rộng nhất: ${num(answer)}`, `The widest: ${numE(answer)}`], answer ? [`Từ x = ${num(sp[0])} tới x = ${num(sp[1])}.`, `From x = ${numE(sp[0])} to x = ${numE(sp[1])}.`] : ["Mọi điểm nằm trên cùng một cột.", "All points share one column."], answer ? { strip: sp, ok: true } : {});
    push(1, ["Lấy hiệu theo thứ tự đã cho?", "Take gaps in the order given?"], bad ? [`Từ ${num(rg[0])} tới ${num(rg[1])} rộng <b>${num(raw)}</b>, nhưng bên trong <b>có điểm khác</b>. Không hợp lệ.`, `From ${numE(rg[0])} to ${numE(rg[1])} is <b>${numE(raw)}</b> wide, but <b>other points lie inside</b>. Not allowed.`] : ["Ở đây tình cờ đúng. Thường thì giữa hai điểm ấy còn <b>điểm khác</b> chen vào.", "It happens to work here. Usually <b>other points</b> lie between those two."], bad ? { strip: rg } : {});
    push(1, ["Độ cao không quan trọng", "Height does not matter"], ["Dải cao vô tận nên chỉ <b>hoành độ x</b> là đáng kể. Dải trống chính là khoảng giữa hai x <b>kề nhau</b> sau khi sắp xếp.", "The strip is endless, so only the <b>x values</b> count. An empty strip is the gap between two <b>neighbouring</b> x values once sorted."], { drop: true });
    if (toy) { push(2, ["Lấy x rồi sắp xếp", "Take the x values and sort"], [`${V.map(num).join(", ")}.`, `${V.map(numE).join(", ")}.`], { drop: true, xs: true, lines: [0, 1] });
      S.forEach((e) => push(2, [`${num(V[e.i])} − ${num(V[e.i - 1])} = ${num(e.d)}`, `${numE(V[e.i])} − ${numE(V[e.i - 1])} = ${numE(e.d)}`], e.up ? [`Rộng nhất tới giờ: <b>${num(e.best)}</b>.`, `The widest so far: <b>${numE(e.best)}</b>.`] : e.d ? [`Không rộng hơn ${num(e.best)}.`, `Not wider than ${numE(e.best)}.`] : ["Hai điểm cùng cột, không có dải nào.", "Two points in one column leave no strip."], { drop: true, xs: true, i: e.i, best: e.best, strip: e.d ? [V[e.i - 1], V[e.i]] : null, ok: true, lines: [2, 3] })); }
    else push(2, ["Sắp xếp rồi so các x kề nhau", "Sort and compare neighbours"], [`${num(n)} điểm.`, `${numE(n)} points.`], { lines: [0, 2, 3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Sắp xếp: <b>O(n log n)</b>, rồi một lượt so.", "Sorting: <b>O(n log n)</b>, then one pass."], ["Đọc kỹ xem dữ liệu nào <b>thừa</b>. Khoảng trống lớn nhất trên một trục = <b>sắp xếp rồi lấy hiệu kề nhau</b>, như bài 164.", "Check which data is <b>irrelevant</b>. The largest empty gap on an axis = <b>sort, then neighbour differences</b>, as in problem 164."], answer ? { strip: sp, ok: true, xs: true, drop: true } : { xs: true, drop: true });
    return { answer, steps, P, V, n, toy };
  },

  draw(st, g, { P, V, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(điểm quá xa nhau, không vẽ)", "(points too spread out to draw)"]); else {
      const x0 = Math.min(V[0], V[n - 1] - 6), x1 = V[n - 1], u = Math.min(40, (W - 44) / (x1 - x0)), X = (x) => W / 2 + (x - (x0 + x1) / 2) * u, H = 130, m = Math.max(...P.map((p) => p[1]), 1), base = y + H + 18, Y = (v) => base - 14 - v / m * (H - 16), k = st.ok ? "g2" : "red", on = (x) => st.strip && (x === st.strip[0] || x === st.strip[1]);
      if (st.strip) g.box("strip", (X(st.strip[0]) + X(st.strip[1])) / 2, base - H / 2 - 4, X(st.strip[1]) - X(st.strip[0]), H + 8, { r: 2, layer: 0, ...look(k) });
      g.line("ax", X(x0) - 14, base, X(x1) + 14, base, { c: "soft", w: 2 }); for (let x = x0; x <= x1; x++) g.text("n" + x, X(x), base + 13, x, { size: Math.min(13.5, u * .7), bold: V.includes(x), c: on(x) ? k : V.includes(x) ? "ink" : "soft" });
      P.forEach(([a, b], i) => { if (st.drop) g.line("d" + i, X(a), Y(b) + 8, X(a), base - 2, { c: "soft", w: 1.6, dash: true, layer: 0 }); g.box("p" + i, X(a), Y(b), 14, 14, { r: 7, ...look(on(a) ? k + "#" : "g0#") }); });
      y = base + 26;
      if (st.xs) { note("h", ["x sau khi sắp xếp", "x values, sorted"], { size: 13 }); cells("v", V, (v, i) => (st.i !== undefined ? (i === st.i || i === st.i - 1 ? "g1#" : "g0") : "g0"), { idx: false, h: 32, max: 44 }); } else y += 52;
      if (st.best !== undefined) note("b", [`rộng nhất: ${st.best}`, `widest: ${st.best}`], { size: 15, bold: true, c: "g2" }); else if (!st.done) y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
