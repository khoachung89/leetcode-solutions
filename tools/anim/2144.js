const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2144, Minimum Cost of Buying Candies With Discount. Sort the prices from high to low and cut them into threes. The third candy of each group is the most expensive one that can be free. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 9 prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 5, 7, 9, 2, 2, 3]] },
    ex1: { name: ["Chưa đủ ba cái", "Not enough for a gift"], input: [[5, 5]] },
    ex2: { name: ["Một nhóm tròn", "One full group"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 20))];
  },
  code: [
    "prices = sorted(cost, reverse=True)",
    "total = 0",
    "for i, p in enumerate(prices):",
    "    if i % 3 != 2:     # the third one is free",
    "        total += p",
    "return total",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, o = A.map((_, i) => i).sort((a, b) => A[b] - A[a] || a - b), pay = (L) => L.reduce((s, e, i) => s + (i % 3 === 2 ? 0 : A[e]), 0), sum = A.reduce((s, v) => s + v, 0);
    let naive = 0; const gift = []; for (let i = 0; i < n; i += 3) { const g3 = [0, 1, 2].map((t) => i + t).filter((t) => t < n), f = g3.length === 3 ? g3.reduce((a, b) => (A[b] < A[a] ? b : a)) : -1; if (f >= 0) gift.push(f); g3.forEach((t) => { if (t !== f) naive += A[t]; }); }
    if (n <= 9) { const P = o.map((e) => A[e]), memo = new Map(), go = (m) => { if (m === (1 << n) - 1) return 0; if (memo.has(m)) return memo.get(m); let i = 0; while (m >> i & 1) i++; let b = P[i] + go(m | 1 << i); for (let j = i + 1; j < n; j++) if (!(m >> j & 1)) for (let k = j + 1; k < n; k++) if (!(m >> k & 1)) b = Math.min(b, P[i] + P[j] + go(m | 1 << i | 1 << j | 1 << k)); memo.set(m, b); return b; }; if (go(0) !== pay(o)) throw new Error("recorded run differs from trying every grouping"); }
    const id = A.map((_, i) => i), srt = Array(n), full = Math.floor(n / 3), free = o.filter((_, i) => i % 3 === 2), saved = free.reduce((s, e) => s + A[e], 0), total = pay(o), FR = free.map((e) => A[e]);
    o.forEach((e, j) => { srt[e] = j; });
    push(0, ["Mua hai cái, tặng một cái", "Buy two candies, get one free"], ["Cái được tặng <b>không được đắt hơn</b> cái rẻ hơn trong hai cái đã mua. Lấy hết số kẹo thì ít nhất tốn bao nhiêu?", "The free one <b>may not cost more</b> than the cheaper of the two you bought. What is the least you pay for all of them?"], { at: id });
    push(0, [`Ít nhất: ${total}`, `The least: ${total}`], FR.length ? [`Cả đống giá ${sum}, được tặng ${saved}, nên trả ${sum} − ${saved} = <b>${total}</b>.`, `Everything costs ${sum}, gifts are worth ${saved}, so we pay ${sum} − ${saved} = <b>${total}</b>.`] : [`Chưa đủ ba cái nên không được tặng, phải trả cả <b>${total}</b>.`, `With fewer than three there is no gift, so we pay the full <b>${total}</b>.`], { at: srt, grp: true, fr: free, m: n });
    push(1, ["Gom ba cái một theo thứ tự có sẵn?", "Group by three in the given order?"], naive > total ? [`Trong mỗi nhóm tặng cái rẻ nhất thì phải trả <b>${naive}</b>, nhiều hơn ${total}. Kẹo đắt đi chung với kẹo rẻ thì <b>quà bị nhỏ đi</b>.`, `With the cheapest of each group free we pay <b>${naive}</b>, more than ${total}. Mixing cheap candies with expensive ones <b>makes the gifts smaller</b>.`] : [`Ở đây tình cờ cũng ra ${naive}. Nói chung kẹo rẻ lẫn vào nhóm đắt thì quà bị nhỏ đi.`, `Here it happens to give ${naive} too. In general a cheap candy in an expensive group makes the gift smaller.`], { at: id, grp: true, fr: gift, bad: naive > total, m: n });
    push(1, ["Muốn trả ít thì quà phải thật đắt", "Pay less by making the gifts expensive"], ["Cái đắt nhất và đắt nhì <b>không bao giờ</b> được tặng, vì trước đó phải mua hai cái không rẻ hơn nó. Cái đắt <b>thứ ba</b> thì được.", "The two most expensive are <b>never</b> free: a gift needs two bought candies at least as dear. The <b>third</b> most expensive can be."], { at: id });
    push(2, ["Xếp giá từ cao xuống thấp", "Sort the prices from high to low"], [full ? "Rồi cắt thành từng nhóm ba: hai cái đầu mua, cái thứ ba được tặng." : "Không đủ ba cái để thành một nhóm.", full ? "Then cut into groups of three: buy the first two, the third is free." : "There are not enough candies for a group of three."], { at: srt, grp: true, fr: [], m: 0, tot: 0, lines: [0, 1] });
    let answer = 0;
    o.forEach((e, i) => { const f = i % 3 === 2, p = A[e]; if (!f) answer += p; push(2, f ? [`Cái giá ${p} được tặng`, `The ${p} is free`] : [`Mua cái giá ${p}`, `Buy the ${p}`], f ? [`Hai cái vừa mua giá ${A[o[i - 2]]} và ${A[o[i - 1]]}, đều không rẻ hơn. Vẫn là <b>${answer}</b>.`, `The two just bought cost ${A[o[i - 2]]} and ${A[o[i - 1]]}, neither is cheaper. Still <b>${answer}</b>.`] : [`Đã trả <b>${answer}</b>.` + (i >= full * 3 ? " Nhóm này không đủ ba cái nên không có quà." : ""), `Paid so far: <b>${answer}</b>.` + (i >= full * 3 ? " This group has fewer than three, so no gift." : "")], { at: srt, grp: true, fr: free.filter((q) => srt[q] <= i), m: i + 1, now: e, tot: answer, lines: f ? [2, 3] : [2, 3, 4] }); });
    end([`Trả ít nhất <b>${answer}</b>` + (FR.length ? `, được tặng ${saved}.` : ", không có quà."), `The least is <b>${answer}</b>` + (FR.length ? `, with ${saved} for free.` : ", with no gift.")], ["Tốn nhất là sắp xếp: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Muốn trả ít nhất, hãy làm cho phần <b>được miễn lớn nhất</b>. Sắp xếp rồi lấy đều mỗi nhóm một cái.", "To pay the least, make <b>the free part as large as possible</b>. Sort, then take one from every group."], { at: srt, grp: true, fr: free, m: n, lines: [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, gap = st.grp ? 10 : 0, ng = Math.ceil(n / 3), c = Math.min(50, (W - 8 - 10 * (ng - 1)) / n), wd = n * c + (ng - 1) * gap, X = (i) => (W - wd) / 2 + (i + .5) * c + Math.floor(i / 3) * gap, yy = 40;
    if (st.grp) for (let q = 0; q < ng; q++) { const a = q * 3, b = Math.min(n, a + 3) - 1; g.box("g" + q, (X(a) + X(b)) / 2, yy, (b - a + 1) * c + 4, 56, { t: "", c: "line", fill: "pane", r: 9, layer: 0 }); }
    A.forEach((v, e) => { const p = st.at[e], f = st.fr && st.fr.includes(e), seen = st.grp && p < st.m; g.box("e" + e, X(p), yy, c - 6, 42, { t: v, size: Math.min(19, c * .46), bold: true, r: 7, ...look(f ? (st.bad ? "red#" : "g2#") : st.now === e ? "g1#" : seen ? "g1" : "g0") }); if (seen) g.text("w" + e, X(p), yy + 41, f ? g.t(["tặng", "free"]) : g.t(["mua", "buy"]), { size: Math.min(14, c * .4), bold: f, c: f ? (st.bad ? "red" : "g2") : "g1" }); });
    y = yy + 58;
    if (st.tot !== undefined) note("t", [`đã trả: ${st.tot}`, `paid so far: ${st.tot}`], { size: 16, bold: true, c: "g1" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
