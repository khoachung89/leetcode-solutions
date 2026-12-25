const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1749, Maximum Absolute Sum of Any Subarray. Every subarray sum is the gap between two running totals. So the largest absolute sum is the distance from the highest total to the lowest, whichever comes first. Viewers play, pause, step or scrub, switch language, change speed and try random arrays with negatives.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -5, 2, -6, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -3, 2, 3, -4]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-1, -2, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(-7, 7))];
  },
  code: [
    ["cộng dồn = 0,     cao = 0,     thấp = 0          (tính cả lúc chưa có số nào)", "total = 0,     high = 0,     low = 0          (the empty start counts)"],
    ["với mỗi số x:", "for each number x:"],
    ["    cộng dồn + x", "    total + x"],
    ["    cao = max(cao, cộng dồn),     thấp = min(thấp, cộng dồn)", "    high = max(high, total),     low = min(low, total)"],
    ["trả về cao − thấp", "return high − low"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [0], T = []; let c = 0, hi = 0, lo = 0, ih = 0, il = 0; let kd = 0, bk = 0; A.forEach((v, i) => { c += v; S.push(c); kd = Math.max(0, kd + v); bk = Math.max(bk, kd); const uh = c > hi, ul = c < lo; if (uh) { hi = c; ih = i + 1; } if (ul) { lo = c; il = i + 1; } T.push({ i, c, hi, lo, ih, il, uh, ul }); }); const answer = hi - lo, sm = n <= 10 && hi - lo <= 99, a = Math.min(ih, il), b = Math.max(ih, il), sg = S[b] - S[a], sub = A.slice(a, b);
    push(0, ["Đoạn có tổng xa số 0 nhất", "The stretch whose sum is farthest from 0"], ["Trong mọi đoạn liền nhau (kể cả rỗng), tìm <b>giá trị tuyệt đối lớn nhất của tổng</b>. Tổng âm nhiều cũng được tính.", "Over all contiguous stretches (even empty), find <b>the largest absolute sum</b>. Very negative sums count too."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], sm && b > a ? [`Đoạn ${sub.map((v) => (v < 0 ? `(${num(v)})` : v)).join(" + ")} = ${num(sg)}.`, `The stretch ${sub.map((v) => (v < 0 ? `(${numE(v)})` : v)).join(" + ")} = ${numE(sg)}.`] : [b > a ? `Đoạn dài ${num(b - a)} số.` : "Mọi tổng đều bằng 0.", b > a ? `A stretch of ${numE(b - a)} number${es(b - a)}.` : "Every sum is 0."], { rg: [a, b] });
    push(1, ["Chỉ tìm tổng lớn nhất?", "Look only for the largest sum?"], bk < answer ? [`Tổng lớn nhất mới là <b>${num(bk)}</b>. Đoạn âm sâu nhất cho ${num(answer)}, còn xa số 0 hơn.`, `The largest sum is just <b>${numE(bk)}</b>. The most negative stretch gives ${numE(answer)}, farther from 0.`] : ["Ở đây thì đúng, nhưng một đoạn <b>âm sâu</b> có thể còn xa số 0 hơn.", "Right here, but a <b>very negative</b> stretch may be farther from 0."], {});
    push(2, ["Vẽ tổng cộng dồn", "Plot the running total"], ["Tổng của một đoạn = <b>chênh lệch giữa hai điểm</b> trên đường này. Xa nhau nhất là điểm cao nhất và điểm thấp nhất, <b>điểm nào trước cũng được</b>.", "A stretch's sum = <b>the gap between two points</b> of this line. The farthest pair is the highest and the lowest, <b>in either order</b>."], { k: 0, hi: 0, lo: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Cộng ${num(A[t.i])}: tới ${num(t.c)}`, `Add ${numE(A[t.i])}: at ${numE(t.c)}`], [t.uh ? `Cao nhất mới: <b>${num(t.hi)}</b>.` : t.ul ? `Thấp nhất mới: <b>${num(t.lo)}</b>.` : "Vẫn nằm giữa cao và thấp.", t.uh ? `A new high: <b>${numE(t.hi)}</b>.` : t.ul ? `A new low: <b>${numE(t.lo)}</b>.` : "Still between high and low."], { k: t.i + 1, hi: t.hi, lo: t.lo, up: t.uh ? 1 : t.ul ? 2 : 0, lines: [1, 2, 3] })); else push(2, ["Một lượt, giữ cao và thấp", "One pass, keep high and low"], [`Cao ${num(hi)}, thấp ${num(lo)}.`, `High ${numE(hi)}, low ${numE(lo)}.`], { k: n, hi, lo, lines: [1, 2, 3] });
    end([`${num(hi)} − ${lo < 0 ? `(${num(lo)})` : num(lo)} = <b>${num(answer)}</b>.`, `${numE(hi)} − ${lo < 0 ? `(${numE(lo)})` : numE(lo)} = <b>${numE(answer)}</b>.`], ["Một lượt: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b>, memory <b>O(1)</b>."], ["Tổng một đoạn là <b>hiệu hai tổng cộng dồn</b>. Vẽ đường đó ra thì nhiều bài thành hiển nhiên.", "A stretch's sum is <b>a difference of two running totals</b>. Plot them and many problems become obvious."], { k: n, hi, lo, rg: [a, b], lines: [4] });
    return { answer, steps, A: sm ? A : [], S: sm ? S : [], n, sm, H1: hi, L1: lo, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, n, sm, H1, L1, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const neg = (v) => String(v).replace("-", "−"), u = Math.min(46, (W - 60) / n), x0 = W / 2 - (u * n) / 2 + 8, P = (k) => x0 + k * u, H = 130, ya = y + 20, rg = st.rg; A.forEach((v, i) => { const inn = rg && i >= rg[0] && i < rg[1]; g.box("a" + i, P(i + 0.5), ya, u - 5, 30, { t: neg(v), size: 16, bold: true, r: 6, c: inn ? "g2" : st.k === i + 1 && !st.done ? "g1" : v < 0 ? "g3" : "g0", fill: "tint", on: inn || (st.k === i + 1 && !st.done) }); }); y = ya + 30; if (st.k != null) { const y0 = y + 6, k = H / Math.max(1, H1 - L1), Y = (v) => y0 + (H1 - v) * k; g.line("z", P(0) - 10, Y(0), P(n) + 10, Y(0), { c: "line", w: 1.6 }); if (st.k) { if (st.hi !== st.lo) g.box("bd", (P(0) + P(n)) / 2, (Y(st.hi) + Y(st.lo)) / 2, P(n) - P(0) + 16, Y(st.lo) - Y(st.hi), { t: "", r: 0, c: "g4", fill: "tint", edge: 0, layer: 0 }); g.line("hi", P(0) - 8, Y(st.hi), P(n) + 8, Y(st.hi), { c: "g1", w: st.up === 1 ? 3 : 1.8, dash: true }); g.line("lo", P(0) - 8, Y(st.lo), P(n) + 8, Y(st.lo), { c: "g3", w: st.up === 2 ? 3 : 1.8, dash: true }); g.text("ht", P(0) - 26, Y(st.hi), neg(st.hi), { size: 14, bold: true, c: "g1" }); if (Y(st.lo) - Y(st.hi) > 15) g.text("lt", P(0) - 26, Y(st.lo), neg(st.lo), { size: 14, bold: true, c: "g3" }); } for (let i = 0; i < st.k; i++) g.line("s" + i, P(i), Y(S[i]), P(i + 1), Y(S[i + 1]), { c: "ink", w: 2.4 }); for (let i = 0; i <= st.k; i++) { const e = rg && (i === rg[0] || i === rg[1]) && rg[0] !== rg[1], now = i === st.k && !st.done; g.box("p" + i, P(i), Y(S[i]), now || e ? 13 : 9, now || e ? 13 : 9, { t: "", r: now || e ? 6.5 : 4.5, c: e ? "g2" : now ? "g1" : "ink", fill: "solid", layer: 2 }); } y = y0 + H + 18; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
