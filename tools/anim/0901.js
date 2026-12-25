const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 901, Online Stock Span. A day beaten by a later, higher day can never stop anyone again. So swallow it and keep only its count; the days that remain go down like stairs. Viewers play, pause, step or scrub, switch language, change speed and try random a few prices, day by day.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["StockSpanner", "next", "next", "next", "next", "next", "next", "next"], [[], [60], [50], [30], [45], [20], [55], [62]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["StockSpanner", "next", "next", "next", "next", "next", "next", "next"], [[], [100], [80], [60], [70], [60], [75], [85]]] },
    ex1: { name: ["Giá giảm dần", "Falling prices"], input: [["StockSpanner", "next", "next", "next"], [[], [9], [6], [2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), o = ["StockSpanner"], a = [[]]; for (let i = 0; i < n; i++) { o.push("next"); a.push([r(1, 30)]); } return [o, a];
  },
  code: [
    ["chồng rỗng,     mỗi mục là (giá, nhịp)", "empty stack,     each entry is (price, span)"],
    ["next(p):     nhịp = 1", "next(p):     span = 1"],
    ["    chừng nào giá ở đỉnh chồng ≤ p:", "    while the price on top ≤ p:"],
    ["        lấy đỉnh ra,     nhịp += nhịp của nó", "        take it out,     span += its span"],
    ["    đặt (p, nhịp) lên chồng,     trả về nhịp", "    put (p, span) on top,     return span"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = args.slice(1).map((a) => a[0]), n = A.length, st = [], S = [], answer = [null]; A.forEach((p, i) => { let s = 1; const o = []; while (st.length && st.at(-1)[0] <= p) { const t = st.pop(); o.push(t); s += t[1]; } st.push([p, s, i]); answer.push(s); if (n <= 12) S.push({ i, p, s, o, st: st.map((x) => [...x]) }); }); const sm = n <= 11 && Math.max(...A) < 100000, sp = answer.slice(1);
    push(0, ["Hôm nay cao hơn mấy ngày liền?", "How many days in a row was it no higher?"], ["Mỗi ngày có một giá mới. <b>Nhịp</b> là số ngày liền nhau, tính lùi từ hôm nay và kể cả hôm nay, có giá <b>không quá giá hôm nay</b>.", "A new price comes each day. The <b>span</b> is the number of days in a row, going back from today and including it, with a price <b>not above today's</b>."], { k: 0 });
    push(0, sm ? [`Các nhịp: ${sp.join(", ")}`, `The spans: ${sp.join(", ")}`] : [`${num(n)} ngày`, `${numE(n)} days`], [`Mỗi giá mới phải trả lời ngay.`, "Every new price must be answered at once."], { k: n });
    push(1, ["Lùi từng ngày để đếm?", "Walk back day by day?"], ["Giá tăng liên tục thì ngày nào cũng phải lùi về tận đầu. 10.000 ngày là <b>50 triệu</b> bước.", "With rising prices every day walks back to the very start. 10,000 days make <b>50 million</b> steps."], { k: n });
    push(2, ["Ngày thấp hơn thì nuốt luôn", "Swallow the lower days"], ["Ngày sau muốn lùi tới một ngày thấp hơn hôm nay thì <b>phải vượt qua hôm nay trước</b>. Vậy ngày đó không chặn được ai nữa: nuốt nó, chỉ nhớ <b>đã nuốt mấy ngày</b>.", "To get back to a day lower than today, a later day <b>must first pass today</b>. So that day can stop nobody any more: swallow it, remember only <b>how many days it held</b>."], { k: 0, st: [], lines: [0] });
    if (sm) S.forEach((t) => push(2, [`next(${num(t.p)}) → ${t.s}`, `next(${numE(t.p)}) → ${t.s}`], t.o.length ? [`Nuốt ${t.o.map((x) => `${num(x[0])} (nhịp ${x[1]})`).join(", ")}: 1 + ${t.o.map((x) => x[1]).join(" + ")} = <b>${t.s}</b>.`, `Swallow ${t.o.map((x) => `${numE(x[0])} (span ${x[1]})`).join(", ")}: 1 + ${t.o.map((x) => x[1]).join(" + ")} = <b>${t.s}</b>.`] : t.st.length > 1 ? [`Hôm trước giá ${num(t.st.at(-2)[0])} cao hơn, chặn ngay.`, `The day before was higher at ${numE(t.st.at(-2)[0])}, so it stops at once.`] : ["Ngày đầu tiên.", "The first day."], { k: t.i + 1, u: t.i, s: t.s, st: t.st, lines: t.o.length ? [1, 2, 3, 4] : [1, 4] })); else push(2, ["Mỗi ngày vào và ra chồng một lần", "Each day enters and leaves once"], [`${num(n)} ngày.`, `${numE(n)} days.`], { k: 0, st: [], lines: [1, 2, 3, 4] });
    end([sm ? `Các nhịp: <b>${sp.join(", ")}</b>` : `Đã trả lời <b>${num(n)}</b> ngày.`, sm ? `The spans: <b>${sp.join(", ")}</b>` : `All <b>${numE(n)}</b> days answered.`], ["Mỗi ngày vào chồng một lần, ra tối đa một lần: trung bình <b>O(1)</b> mỗi ngày.", "Each day goes in once and out at most once: <b>O(1)</b> per day on average."], ["Hỏi: ai trong quá khứ <b>còn có thể có ích</b>? Người thua hẳn thì gộp lại rồi quên đi.", "Ask: who in the past <b>can still matter</b>? Merge the ones that cannot, and forget them."], { k: n });
    return { answer, steps, A: sm ? A : [], sp, n, sm, answer };
  },

  draw(st, g, { A, sp, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const u = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, H = 96, base = y + H + 6, mx = Math.max(...A), hh = (v) => Math.max(5, (v / mx) * H), ins = new Set((st.st || []).map((x) => x[2])), i = st.u; if (i != null) g.box("sp", (X(i - st.s + 1) + X(i)) / 2, base - H / 2, st.s * u, H + 10, { r: 6, c: "g2", fill: "pane", dash: true, layer: 0 }); A.forEach((v, j) => { const seen = j < st.k; g.box("b" + j, X(j), base - hh(v) / 2, u - 8, hh(v), { r: 3, c: !seen ? "line" : j === i ? "g1" : !st.st || ins.has(j) ? "g0" : "soft", fill: seen ? "tint" : "pane", on: j === i, dash: seen && !!st.st && !ins.has(j) }); g.text("v" + j, X(j), base + 13, String(v), { size: Math.max(11, Math.min(15, (u / String(v).length) * 1.4)), bold: true, c: seen ? "ink" : "soft" }); g.text("s" + j, X(j), base + 32, seen ? String(sp[j]) : "·", { size: 14, bold: true, c: seen ? "g2" : "line" }); }); y = base + 44; if (st.st) { chips("st", st.st.length ? st.st.map(([p, s]) => p + g.t([" (nhịp ", " (span "]) + s + ")") : [g.t(["chồng rỗng", "stack is empty"])], (v, j) => (!st.st.length ? "" : j === st.st.length - 1 ? "g1!" : "g0"), { size: 13, h: 25 }); } note("lg", ["số xanh: nhịp của từng ngày", "green numbers: the spans"], { size: 12.5, c: "g2" }); }
    if (st.done) ans(sm ? [sp.join(", "), sp.join(", ")] : ["✓", "✓"]);
    g.text("floor", 0, y, "");
  },
};
