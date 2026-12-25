const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1833, Maximum Ice Cream Bars. Swapping a dear bar for a cheaper one never lowers the count, so buy from the cheapest up. Prices are small numbers, so counting the bars at each price replaces sorting. Viewers play, pause, step or scrub, switch language, change speed and try random prices and money.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 5, 2, 3, 1, 6, 2], 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 4, 1], 7] },
    ex1: { name: ["Không đủ mua que nào", "Not enough for any"], input: [[10, 6, 8, 7, 7, 8], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9)), r(1, 30)];
  },
  code: [
    ["đếm[g] = số que giá g", "count[p] = bars that cost p"],
    ["với giá g = 1, 2, …     (tăng dần):", "for price p = 1, 2, …     (rising):"],
    ["    g > tiền:     dừng", "    p > money:     stop"],
    ["    lấy = nhỏ hơn giữa đếm[g] và ⌊tiền / g⌋", "    take = min(count[p], ⌊money / p⌋)"],
    ["    đã mua + lấy,     tiền − lấy × g", "    bought + take,     money − take × p"],
    ["trả về đã mua", "return bought"],
  ],

  record([A, M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, top = Math.max(...A), C = Array(top + 1).fill(0); A.forEach((c) => C[c]++); let m = M, answer = 0; const T = [], bt = {}; for (let g = 1; g <= top; g++) { if (!C[g]) continue; if (g > m) { if (T.length < 12) T.push({ g, stop: true, m, b: answer }); break; } const t = Math.min(C[g], Math.floor(m / g)); answer += t; m -= t * g; bt[g] = t; if (T.length < 12) T.push({ g, t, m, b: answer, c: C[g] }); } const sm = top <= 10 && n <= 12 && M <= 99999; let q = M, on = 0; for (const c of A) { if (c > q) break; q -= c; on++; }
    const bb = (x) => { const o = {}; T.slice(0, x).forEach((t) => { if (t.t) o[t.g] = t.t; }); return o; };
    push(0, ["Mua được nhiều que kem nhất", "Buy as many ice creams as possible"], [`Có <b>${num(M)}</b> đồng, mỗi que mua một lần. Mua nhiều nhất được mấy que?`, `With <b>${numE(M)}</b> coin${es(M)}, each bar can be bought once. How many at most?`], { b: {}, m: M });
    push(0, [`Nhiều nhất ${num(answer)} que`, `At most ${numE(answer)} bar${es(answer)}`], [`Còn thừa ${num(m)} đồng.`, `${numE(m)} coin${es(m)} left over.`], { b: bt, m });
    push(1, ["Mua lần lượt theo danh sách?", "Buy in the order of the list?"], on < answer ? [`Chỉ được <b>${num(on)}</b> que rồi hết tiền: mấy que <b>đắt</b> đã ngốn hết.`, `Only <b>${numE(on)}</b> before the money runs out: the <b>dear</b> ones ate it up.`] : ["Ở đây không thua, nhưng gặp que <b>đắt</b> trước thì sẽ hết tiền sớm.", "No loss here, but meeting a <b>dear</b> bar first would drain the money."], { b: {}, m: M });
    push(2, ["Rẻ trước, đắt sau", "Cheap first, dear last"], ["Đổi một que đắt lấy que rẻ hơn thì <b>số que không giảm</b>. Giá là số nhỏ, nên chỉ cần <b>đếm số que ở mỗi giá</b>, khỏi sắp xếp.", "Trading a dear bar for a cheaper one <b>never lowers the count</b>. Prices are small, so just <b>count the bars at each price</b>, no sorting."], { b: {}, m: M, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, t.stop ? [`Giá ${t.g}: không đủ tiền`, `Price ${t.g}: too dear`] : [`Giá ${t.g}: mua ${t.t} que`, `Price ${t.g}: buy ${t.t}`], t.stop ? [`Chỉ còn ${t.m} đồng. Mọi que sau còn đắt hơn, <b>dừng</b>.`, `Only ${t.m} coin${es(t.m)} left. Everything after costs more, so <b>stop</b>.`] : [t.t < t.c ? `Có ${t.c} que nhưng chỉ đủ tiền cho <b>${t.t}</b>. Còn ${t.m} đồng.` : `Lấy hết ${t.c} que giá này. Còn ${t.m} đồng.`, t.t < t.c ? `There are ${t.c}, but the money covers only <b>${t.t}</b>. ${t.m} coin${es(t.m)} left.` : `Take all ${t.c} at this price. ${t.m} coin${es(t.m)} left.`], { b: bb(i + 1), m: t.m, g: t.g, stop: t.stop, k: t.b, lines: t.stop ? [1, 2] : [1, 3, 4] })); else push(2, ["Đi từ giá thấp lên", "Walk up the prices"], ["Mỗi mức giá lấy một lần.", "Each price is handled once."], { b: bt, m, lines: [1, 2, 3, 4] });
    end([`Mua được nhiều nhất <b>${num(answer)}</b> que.`, `At most <b>${numE(answer)}</b> bar${es(answer)} can be bought.`], ["Với G là giá cao nhất: <b>O(n + G)</b>.", "With G the highest price: <b>O(n + G)</b>."], ["Muốn <b>nhiều món nhất</b>? Lấy món rẻ nhất trước, rồi dùng cách đổi chỗ để chứng minh.", "Want <b>the most items</b>? Take the cheapest first, and prove it by swapping."], { b: bt, m, lines: [5] });
    return { answer, steps, C: sm ? C : [], top, sm, M, n, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { C, top, sm, M, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều que kem để vẽ)", "(too many bars to draw)"]); else { const u = Math.min(52, (W - 14) / top), mc = Math.max(...C), h = Math.min(32, 130 / mc), X = (g0) => W / 2 + (g0 - (top + 1) / 2) * u, yb = y + 12 + mc * h; for (let p = 1; p <= top; p++) { const got = st.b[p] || 0, now = st.g === p; for (let k = 0; k < C[p]; k++) g.box(`i${p}_${k}`, X(p), yb - (k + 0.5) * h, u - 8, h - 4, { t: k < got ? "✓" : "", size: Math.min(15, h - 6), bold: true, r: 6, c: k < got ? "g2" : now ? (st.stop ? "red" : "g1") : "g0", fill: k < got || now ? "tint" : "pane", on: now }); g.text("p" + p, X(p), yb + 15, String(p), { size: 15, bold: !!C[p], c: now ? (st.stop ? "red" : "g1") : C[p] ? "ink" : "soft" }); } g.line("ax", X(1) - u / 2, yb, X(top) + u / 2, yb, { c: "soft", w: 1.6 }); g.text("pl", W / 2, yb + 33, ["giá", "price"], { size: 13, c: "soft" }); y = yb + 50; const bw = Math.min(260, W - 40), f = M ? st.m / M : 0; g.box("m0", W / 2, y + 10, bw, 20, { t: "", r: 5, c: "line", fill: "pane", layer: 0 }); if (f > 0.01) g.box("m1", W / 2 - bw / 2 + (bw * f) / 2, y + 10, bw * f, 20, { t: "", r: 5, c: "g3", fill: "tint" }); y += 28; if (!st.done) chips("mo", [[`tiền: ${st.m}`, `money: ${st.m}`], ...(st.k != null ? [[`đã mua: ${st.k}`, `bought: ${st.k}`]] : [])], (v, i) => (i ? "g2" : "g3"), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} que`, outE]);
    g.text("floor", 0, y, "");
  },
};
