const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 983, Minimum Cost For Tickets. Look at the last travel day: some pass ends there. Try all three kinds, and what lies before that pass is a smaller problem already solved. Viewers play, pause, step or scrub, switch language, change speed and try random travel days and ticket prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 5, 6, 11, 12, 14, 30], [3, 8, 20]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 6, 7, 8, 20], [2, 7, 15]] },
    ex1: { name: ["Vé dài lại rẻ hơn", "The long pass is cheaper"], input: [[1, 5, 20], [6, 9, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = []; let d = 0; for (let i = r(1, 9); i--;) { d += r(0, 2) ? r(1, 4) : r(5, 25); o.push(d); } const a = r(1, 6); return [o, [a, r(a, a * 5), r(a * 2, a * 12)]];
  },
  code: [
    ["rẻ[0] = 0", "cheap[0] = 0"],
    ["với mỗi ngày đi d, thứ i = 1, 2, …:", "for each travel day d, number i = 1, 2, …:"],
    ["    thử vé 1, 7, 30 ngày kết thúc đúng ngày d:     giá vé     + rẻ[số ngày đi trước khi vé bắt đầu]", "    try a 1, 7, 30 day pass ending on day d:     its price     + cheap[travel days before the pass starts]"],
    ["    rẻ[i] = nhỏ nhất trong ba", "    cheap[i] = the least of the three"],
    ["trả về rẻ[n]", "return cheap[n]"],
  ],

  record([A, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = [1, 7, 30], dp = [0], B = [null], O = [null]; for (let i = 1; i <= n; i++) { const d = A[i - 1], o = L.map((l, q) => { let j = i - 1; while (j > 0 && A[j - 1] > d - l) j--; return [q, j, dp[j] + C[q]]; }), b = o.reduce((x, z) => (z[2] < x[2] ? z : x)); dp.push(b[2]); B.push(b); O.push(o); } const plan = (i) => { const p = []; while (i > 0) { p.unshift([B[i][0], B[i][1], i]); i = B[i][1]; } return p; }, answer = dp[n], ch = [0, 1, 2].reduce((x, z) => (C[z] / L[z] < C[x] / L[x] ? z : x)), gp = []; for (let i = 0; i < n;) { let j = i; while (j < n && A[j] < A[i] + L[ch]) j++; gp.push([ch, i, j]); i = j; } const gv = gp.length * C[ch], sm = n <= 9, best = plan(n);
    push(0, [`${num(n)} ngày đi, ba loại vé`, `${numE(n)} travel day${es(n)}, three kinds of pass`], [`Vé 1 ngày giá ${num(C[0])}, 7 ngày giá ${num(C[1])}, 30 ngày giá ${num(C[2])}. Mọi ngày đi đều phải có vé, <b>tốn ít nhất</b>.`, `1 day costs ${numE(C[0])}, 7 days ${numE(C[1])}, 30 days ${numE(C[2])}. Cover every travel day <b>as cheaply as possible</b>.`], { p: [] });
    push(0, [`Rẻ nhất: ${num(answer)}`, `The cheapest: ${numE(answer)}`], [`Mua ${num(best.length)} vé.`, `Buying ${numE(best.length)} pass${best.length === 1 ? "" : "es"}.`], { p: best });
    push(1, ["Mua loại rẻ nhất tính theo ngày?", "Buy the kind with the best daily price?"], gv > answer ? [`Loại ${L[ch]} ngày rẻ nhất mỗi ngày, nhưng tốn <b>${num(gv)}</b>. Vé dài phủ cả những ngày không đi.`, `The ${L[ch]} day pass is best per day, but costs <b>${numE(gv)}</b>. A long pass also covers days you do not travel.`] : [`Lần này cũng ra ${num(gv)}, nhưng vé dài phủ cả những ngày không đi, nên không phải lúc nào cũng lợi.`, `It gives ${numE(gv)} here too, but a long pass also covers days without travel, so it does not always pay.`], { p: gp, bad: gv > answer });
    push(2, ["Vé nào phủ ngày đi cuối cùng?", "Which pass covers the last travel day?"], ["Có thể coi nó <b>kết thúc đúng ngày đó</b>. Trước khi vé bắt đầu là <b>cùng bài toán, ít ngày hơn</b>, đã giải xong.", "We may let it <b>end exactly on that day</b>. Before it starts lies <b>the same problem with fewer days</b>, already solved."], { p: [], k: 0, lines: [0] });
    if (sm) for (let i = 1; i <= n; i++) push(2, [`Tới ngày ${num(A[i - 1])}: rẻ nhất ${num(dp[i])}`, `Up to day ${numE(A[i - 1])}: cheapest ${numE(dp[i])}`], [`Tốt nhất là vé <b>${L[B[i][0]]} ngày</b>, phủ ${i - B[i][1]} ngày đi: ${num(dp[B[i][1]])} + ${num(C[B[i][0]])}.`, `Best is a <b>${L[B[i][0]]} day</b> pass covering ${i - B[i][1]} travel day${es(i - B[i][1])}: ${numE(dp[B[i][1]])} + ${numE(C[B[i][0]])}.`], { p: plan(i), k: i, lines: [1, 2, 3] }); else push(2, ["Tính cho từng ngày đi", "Work through the travel days"], [`${num(n)} ngày.`, `${numE(n)} days.`], { p: [], k: 0, lines: [1, 2, 3] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The least total: <b>${numE(answer)}</b>.`], ["Mỗi ngày đi chỉ so ba lựa chọn: <b>O(số ngày)</b>.", "Only three choices per travel day: <b>O(days)</b>."], ["Hỏi về <b>quyết định cuối cùng</b>: phần trước nó luôn là bài toán nhỏ hơn.", "Ask about the <b>last decision</b>: what comes before is always a smaller problem."], { p: best });
    return { answer, steps, A: sm ? A : [], C, dp: sm ? dp : [], O: sm ? O : [], B: sm ? B : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, C, dp, O, B, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const L = [1, 7, 30], l = (q) => (q ? " days" : " day"), K = ["g0", "g1", "g3"], u = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u; chips("pr", L.map((v, i) => v + g.t([" ngày: ", l(i) + ": "]) + C[i]), (v, i) => K[i], { size: 13.5, h: 26 }); const c2 = y + 20; A.forEach((d, i) => g.box("d" + i, X(i), c2, u - 5, 34, { t: String(d), size: Math.max(11, Math.min(16, ((u - 8) / String(d).length) * 1.6)), bold: true, r: 7, c: st.k != null && i >= st.k ? "line" : "soft", fill: st.k != null && i >= st.k ? "pane" : "tint", on: st.k === i + 1 })); const c3 = c2 + 32; st.p.forEach(([q, a, b], j) => { g.box("p" + a, (X(a) + X(b - 1)) / 2, c3, (b - a) * u - 5, 20, { t: (b - a) * u > 58 ? L[q] + g.t([" ngày", l(q)]) : String(L[q]), size: 12.5, bold: true, r: 6, c: st.bad ? "red" : K[q], fill: "solid", on: st.k === b }); }); y = c3 + 18; if (st.k) { chips("op", O[st.k].map(([q, j, v]) => L[q] + g.t([" ngày: ", l(q) + ": "]) + dp[j] + " + " + C[q] + " = " + v), (v, q) => (q === B[st.k][0] ? "g2!" : "soft"), { size: 12.5, h: 25 }); } if (st.k != null) table("dp", [dp.slice(1).map((v, i) => (i < st.k ? String(v) : ""))], (v, i, j) => (v === "" ? "line" : j === st.k - 1 ? "g2!" : "g2"), { side: [["rẻ", "cheap"]], sw: 44, max: 42, h: 28, size: 14.5 }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
