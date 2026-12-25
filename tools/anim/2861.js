const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2861, Maximum Number of Alloys. If x alloys are affordable, so are fewer, so the largest x is found by halving the range. Each guess is priced metal by metal: needed, in stock, to buy. The second machine starts from the best so far. Viewers play, pause, step or scrub, switch language, change speed and try random two metals or three, one or two machines and a small budget.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 2, 14, [[1, 1, 2], [2, 1, 1]], [4, 2, 3], [1, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2, 15, [[1, 1, 1], [1, 1, 10]], [0, 0, 0], [1, 2, 3]] },
    ex1: { name: ["Hết tiền, chỉ dùng kho", "No money, stock only"], input: [2, 1, 0, [[3, 2]], [10, 5], [1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 3), k = r(1, 2); return [n, k, r(0, 25), arr(k, () => arr(n, () => r(1, 4))), arr(n, () => r(0, 8)), arr(n, () => r(1, 4))];
  },
  code: [
    ["tốt = 0", "best = 0"],
    ["với mỗi máy:", "for each machine:"],
    ["    thấp = tốt,     cao = min(kho) + tiền", "    lo = best,     hi = min(stock) + budget"],
    ["    khi thấp < cao:     x = giữa (làm tròn lên)", "    while lo < hi:     x = middle (rounded up)"],
    ["        giá = tổng   max(0, cần × x − kho) × đơn giá", "        price = sum of   max(0, need × x − stock) × unit cost"],
    ["        giá ≤ tiền:   thấp = x,     nếu không:   cao = x − 1", "        price ≤ budget:   lo = x,     otherwise:   hi = x − 1"],
    ["    tốt = thấp", "    best = lo"],
    ["trả về tốt", "return best"],
  ],

  record([n, k, B, C, S, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 3 && k <= 3 && B < 100 && S.every((v) => v < 100), T = [], cap = Math.min(...S) + B; let best = 0; const buy = (c, x) => c.map((v, j) => Math.max(0, v * x - S[j])), cst = (c, x) => buy(c, x).reduce((a, v, j) => a + v * P[j], 0), M = []; C.forEach((c, m) => { let lo = best, hi = cap; while (lo < hi) { const x = lo + Math.floor((hi - lo + 1) / 2), q = cst(c, x), ok = q <= B, o = [lo, hi]; if (ok) lo = x; else hi = x - 1; if (sm) T.push({ m, x, q, ok, o, lo, hi, b: best }); } if (lo > best || !M.length) M[0] = m; best = Math.max(best, lo); }); const answer = best, bm = M[0], tb = (m, x) => ({ m, x, need: C[m].map((v) => v * x), buy: buy(C[m], x), pay: buy(C[m], x).map((v, j) => v * P[j]) });
    push(0, ["Làm nhiều hợp kim nhất trên một máy", "Make the most alloys on one machine"], [`Mỗi máy có công thức riêng. Có sẵn một ít kim loại, thiếu thì mua, không quá <b>${num(B)}</b> đồng.`, `Each machine has its own recipe. Some metal is in stock; buy the rest for at most <b>${numE(B)}</b>.`], {});
    push(0, [`Nhiều nhất ${num(answer)} hợp kim`, `At most ${numE(answer)} alloy${es(answer)}`], answer ? [`Dùng <b>máy ${bm + 1}</b>.`, `Using <b>machine ${bm + 1}</b>.`] : ["Không máy nào làm nổi một cái.", "No machine can make even one."], sm && answer ? tb(bm, answer) : {});
    push(1, ["Thử x = 1, 2, 3, … từng cái?", "Try x = 1, 2, 3, … one by one?"], ["Đáp án có thể tới <b>200.000.000</b>: quá chậm.", "The answer can reach <b>200,000,000</b>: too slow."], {});
    push(2, ["Làm được x thì làm được ít hơn", "If x works, fewer works too"], ["Câu trả lời là được, được, …, rồi <b>không, không</b>. Chia đôi khoảng để tìm ranh giới.", "The answers go yes, yes, …, then <b>no, no</b>. Halve the range to find the border."], { lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`Máy ${t.m + 1}, thử x = ${t.x}: tốn ${t.q}`, `Machine ${t.m + 1}, try x = ${t.x}: costs ${t.q}`], t.ok ? [`${t.q} ≤ ${B}: <b>làm được</b>. Tìm trong ${t.lo} … ${t.hi}.`, `${t.q} ≤ ${B}: <b>affordable</b>. Search ${t.lo} … ${t.hi}.`] : [`${t.q} > ${B}: <b>không đủ tiền</b>. Tìm trong ${t.lo} … ${t.hi}.`, `${t.q} > ${B}: <b>too expensive</b>. Search ${t.lo} … ${t.hi}.`], { ...t, ...tb(t.m, t.x), on: true, lines: [1, 2, 3, 4, 5] })); if (!T.length) push(2, sm ? ["Khoảng tìm chỉ có một số", "The range holds one number"] : ["Chia đôi cho từng máy", "Halve for each machine"], sm ? ["Không cần thử gì.", "Nothing to try."] : ["Mỗi máy bắt đầu từ đáp án tốt nhất đang có.", "Each machine starts at the best so far."], { lines: [2, 3, 4, 5] });
    end([`Nhiều nhất <b>${num(answer)}</b> hợp kim.`, `At most <b>${numE(answer)}</b> alloy${es(answer)}.`], ["k máy × n kim loại × số lần chia đôi: <b>O(k × n × log)</b>.", "k machines × n metals × halvings: <b>O(k × n × log)</b>."], ["\"Nhiều nhất bao nhiêu\" mà <b>dễ kiểm tra một giá trị</b>? Chia đôi trên đáp án.", "\"How many at most\" where <b>one value is easy to check</b>? Halve over the answer."], sm && answer ? { ...tb(bm, answer), lines: [7] } : { lines: [7] });
    return { answer, steps, C, S, P, B, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { C, S, P, B, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const O = { sw: 86, max: 52, h: 26, size: 14 }, on = st.m != null; const T = table("t", C, (v, i) => (on ? (i === st.m ? "g0!" : "-") : "g0"), { ...O, side: C.map((_, i) => [`máy ${i + 1}`, `machine ${i + 1}`]), top: S.map((_, i) => [`loại ${i + 1}`, `metal ${i + 1}`]) }); y += 4; table("s", on ? [st.need, S, st.buy, P, st.pay] : [S, P], (v, i) => (on ? ["g3", "", v ? "g1!" : "g1", "", v ? "g1" : "-"][i] : ""), { ...O, side: on ? [[`cần × ${st.x}`, `need × ${st.x}`], ["kho", "stock"], ["mua", "buy"], ["đơn giá", "unit cost"], ["tiền", "pay"]] : [["kho", "stock"], ["đơn giá", "unit cost"]] }); y += 2; chips("z", [[`ngân sách ${B}`, `budget ${B}`], ...(on ? [[`tốn ${st.pay.reduce((a, b) => a + b, 0)}`, `cost ${st.pay.reduce((a, b) => a + b, 0)}`]] : []), ...(st.on ? [[`còn ${st.lo} … ${st.hi}`, `left ${st.lo} … ${st.hi}`]] : [])], (_, i) => (i === 1 ? (st.on && !st.ok ? "red!" : "g2!") : i === 2 ? "g3" : "soft"), { size: 13 }); }
    if (st.done) ans([`${out} hợp kim`, `${outE} alloy${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
