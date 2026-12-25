const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 646, Maximum Length of Pair Chain. Each pair is a stretch on the number line, and a chain is a set of stretches that never touch. Taking the one that ends first leaves the most room for the rest. Viewers play, pause, step or scrub, switch language, change speed and try random up to eight pairs between 1 and 15.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 10], [4, 8], [2, 3], [7, 9], [5, 6], [11, 12]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 3], [3, 4]]] },
    ex1: { name: ["Có số âm", "With negative numbers"], input: [[[-10, -8], [8, 9], [-5, 0], [6, 10], [-6, -4], [1, 7], [9, 10], [-4, 7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => { const a = r(1, 14); return [a, r(a + 1, Math.min(15, a + 6))]; })];
  },
  code: [
    ["sắp các cặp theo đầu phải tăng dần", "sort the pairs by their right end"],
    ["cuối = −∞,     số = 0", "last = −∞,     count = 0"],
    ["với từng cặp [trái, phải]:", "for each pair [left, right]:"],
    ["    trái > cuối:     nhận,     số += 1,     cuối = phải", "    left > last:     take it,     count += 1,     last = right"],
    ["    không thì bỏ qua", "    otherwise skip it"],
    ["trả về số", "return count"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, run = (o) => { let e = -Infinity; const t = []; for (const i of o) if (P[i][0] > e) { t.push(i); e = P[i][1]; } return t; }, id = P.map((_, i) => i), O = [...id].sort((a, b) => P[a][1] - P[b][1]), Lf = [...id].sort((a, b) => P[a][0] - P[b][0]), T = run(O), TL = run(Lf), answer = T.length, sm = n <= 10, f = (i) => `[${P[i].map((v) => num(v)).join(", ")}]`, fe = (i) => `[${P[i].map((v) => numE(v)).join(", ")}]`, S = []; { let e = null; for (const i of O) { const ok = e === null || P[i][0] > e; const o = e; if (ok) e = P[i][1]; S.push({ i, ok, o, e }); } } const lose = TL.length < answer;
    push(0, ["Nối được nhiều nhất mấy cặp?", "How many pairs can be chained?"], ["Cặp sau nối được khi đầu trái của nó <b>lớn hơn hẳn</b> đầu phải của cặp trước. Được tùy ý chọn và sắp thứ tự.", "A pair can follow another if its left end is <b>strictly greater</b> than the other's right end. Pick and order them as you like."], { o: id });
    push(0, [`Nhiều nhất ${num(answer)} cặp`, `At most ${numE(answer)}`], [sm ? T.map(f).join(" → ") + "." : `Trong ${num(n)} cặp.`, sm ? T.map(fe).join(" → ") + "." : `Out of ${numE(n)} pairs.`], { o: id, tk: T });
    push(1, lose ? ["Lấy cặp bắt đầu sớm nhất?", "Take the one that starts first?"] : ["Thử mọi cách chọn?", "Try every selection?"], lose ? [`Chỉ được <b>${num(TL.length)}</b> cặp${sm ? `: ${f(TL[0])} dài quá, <b>chiếm chỗ</b> của nhiều cặp ngắn` : ""}.`, `That gives only <b>${numE(TL.length)}</b>${sm ? `: ${fe(TL[0])} is long and <b>takes the room</b> of several short ones` : ""}.`] : [`Có <b>2<sup>${num(n)}</sup></b> cách chọn. Còn cứ lấy cặp bắt đầu sớm nhất thì có khi dính cặp rất dài, <b>chiếm chỗ</b> cặp khác.`, `There are <b>2<sup>${numE(n)}</sup></b> selections. And always taking the earliest start may catch a very long pair that <b>takes the room</b> of others.`], lose ? { o: Lf, tk: TL, bad: 1 } : { o: id });
    push(2, ["Lấy cặp kết thúc sớm nhất", "Take the one that ends first"], ["Mỗi cặp là một đoạn trên trục số, cần chọn nhiều đoạn <b>rời nhau</b> nhất. Đoạn kết thúc sớm nhất <b>chừa lại nhiều chỗ nhất</b>, nên thay nó vào đầu chuỗi nào cũng không thiệt.", "Each pair is a stretch on the number line, and we want the most stretches that <b>do not touch</b>. The one that ends first <b>leaves the most room</b>, so putting it first never hurts."], { o: O, lines: [0, 1] });
    if (sm) S.forEach((t, k) => push(2, [t.ok ? `${f(t.i)}: nhận` : `${f(t.i)}: bỏ qua`, t.ok ? `${fe(t.i)}: take it` : `${fe(t.i)}: skip it`], t.ok ? [t.o === null ? `Cặp đầu tiên. Mốc cuối là <b>${num(t.e)}</b>.` : `${num(P[t.i][0])} > ${num(t.o)}. Mốc cuối dời tới <b>${num(t.e)}</b>.`, t.o === null ? `The first one. The last end is <b>${numE(t.e)}</b>.` : `${numE(P[t.i][0])} > ${numE(t.o)}. The last end moves to <b>${numE(t.e)}</b>.`] : [`${num(P[t.i][0])} không lớn hơn ${num(t.o)}.`, `${numE(P[t.i][0])} is not greater than ${numE(t.o)}.`], { o: O, k, tk: S.slice(0, k + 1).filter((z) => z.ok).map((z) => z.i), e: t.e, lines: t.ok ? [2, 3] : [2, 4] })); else push(2, ["Đi qua các cặp đã sắp", "Go through the sorted pairs"], [`${num(n)} cặp.`, `${numE(n)} pairs.`], { o: O, lines: [2, 3, 4] });
    end([`Chuỗi dài nhất có <b>${num(answer)}</b> cặp.`, `The longest chain has <b>${numE(answer)}</b> pair${es(answer)}.`], ["Sắp xếp rồi đi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Chọn nhiều đoạn rời nhau nhất: sắp theo <b>đầu kết thúc</b>, không phải đầu bắt đầu.", "To pick the most separate stretches, sort by <b>where they end</b>, not where they start."], { o: O, tk: T });
    return { answer, steps, P: sm ? P : [], nm: sm ? P.map((p) => p.map((v) => num(v)).join(" – ")) : [], n, sm, as: num(answer), answer };
  },

  draw(st, g, { P, nm, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều cặp để vẽ)", "(too many pairs to draw)"]); else { const lo = Math.min(...P.map((p) => p[0])), hi = Math.max(...P.map((p) => p[1])), all = [...new Set(P.flat())].sort((a, b) => a - b), rnk = hi - lo > 30, f = (v) => (rnk ? all.indexOf(v) / (all.length - 1) : (v - lo) / (hi - lo)), sw = Math.max(...nm.map((s) => s.length)) * 7.4 + 14, ww = Math.min(W - sw - 22, 420), x0 = (W + sw - ww) / 2, X = (v) => x0 + f(v) * ww, t0 = y + 18, dy = 31, tk = new Set(st.tk || []); st.o.forEach((i, q) => { const [a, b] = P[i], yy = t0 + q * dy, cur = st.k === q && !st.done, on = tk.has(i), seen = st.k != null && q <= st.k, c = on ? (st.bad ? "red" : "g2") : cur ? "g1" : seen || st.tk && st.k == null ? "soft" : "g0"; g.text("t" + i, x0 - 12, yy, nm[i], { size: 13, bold: on || cur, a: "end", c: c === "soft" ? "soft" : c }); g.box("b" + i, (X(a) + X(b)) / 2, yy, X(b) - X(a), 18, { t: "", r: 6, c, fill: cur || on ? "solid" : "tint", on: cur }); }); const yb = t0 + (n - 1) * dy + 18; if (st.e != null) { g.line("en", X(st.e), t0 - 16, X(st.e), yb, { c: "g1", w: 2.4, dash: true, layer: 2 }); } y = yb + 6; note("lg", st.e != null ? ["nét đứt: đầu phải của cặp vừa nhận", "dashed: right end of the last pair taken"] : [" ", " "], { size: 12.5, c: "g1" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
