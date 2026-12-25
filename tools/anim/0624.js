const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 624, Maximum Distance in Arrays. Each sorted array only offers its first and last number. Pair every array just with the ones before it, by remembering the smallest and the largest number seen so far, and the two ends never come from one array. Viewers play, pause, step or scrub, switch language, change speed and try random up to six short sorted arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 7], [1, 5, 10], [3, 8], [6, 9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [4, 5], [1, 2, 3]]] },
    ex1: { name: ["Hai đầu nằm chung một mảng", "Both ends in one array"], input: [[[1, 5], [3, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => arr(r(1, 4), () => r(-9, 20)).sort((a, b) => a - b))];
  },
  code: [
    ["nhỏ = đầu của mảng thứ nhất,     lớn = cuối của mảng thứ nhất", "low = first of array one,     high = last of array one"],
    ["với mỗi mảng tiếp theo:", "for each following array:"],
    ["    xa nhất = max(xa nhất, cuối − nhỏ, lớn − đầu)", "    best = max(best, last − low, high − first)"],
    ["    nhỏ = min(nhỏ, đầu),     lớn = max(lớn, cuối)", "    low = min(low, first),     high = max(high, last)"],
    ["trả về xa nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, S = []; let lo = A[0][0], hi = A[0].at(-1), answer = 0, bp = null, li = 0, hj = 0; const neg = (v) => num(v).replace(/^−(.*)/, "(−$1)"), nege = (v) => numE(v).replace(/^−(.*)/, "(−$1)"); for (let i = 1; i < m; i++) { const f = A[i][0], l = A[i].at(-1), a = l - lo, b = hi - f, o = answer; if (a > answer) { answer = a; bp = [li, lo, i, l]; } if (b > answer) { answer = b; bp = [i, f, hj, hi]; } if (m <= 8) S.push({ i, f, l, lo, hi, li, hj, a, b, best: answer, nb: answer > o, bp }); if (f < lo) { lo = f; li = i; } if (l > hi) { hi = l; hj = i; } } const sm = m <= 7 && A.every((t) => t.length <= 6), gl = Math.min(...A.slice(0, 5000).map((t) => t[0]), lo), gd = hi - lo, bad = gd !== answer, al = A.reduce((s, t) => s + t.length, 0); if (!bp) bp = [0, A[0][0], 1, A[1][0]];
    push(0, ["Hai số xa nhau nhất, khác mảng", "The two farthest numbers, not from one array"], ["Mỗi mảng đã xếp tăng dần. Lấy hai số ở <b>hai mảng khác nhau</b> sao cho khoảng cách lớn nhất.", "Every array is sorted. Take two numbers from <b>two different arrays</b> with the largest distance."], { k: -1 });
    push(0, [`Xa nhất: ${num(answer)}`, `The farthest: ${numE(answer)}`], [answer ? `Giữa ${num(bp[1])} và ${num(bp[3])}.` : "Mọi số đều bằng nhau.", answer ? `Between ${numE(bp[1])} and ${numE(bp[3])}.` : "All numbers are equal."], { k: -1, bp });
    push(1, bad ? ["Lấy số lớn nhất trừ số nhỏ nhất?", "The largest minus the smallest?"] : ["Thử mọi cặp số?", "Try every pair of numbers?"], bad ? [`Ra <b>${num(gd)}</b>, nhưng ${num(lo)} và ${num(hi)} nằm <b>chung một mảng</b>, không được phép.`, `That gives <b>${numE(gd)}</b>, but ${numE(lo)} and ${numE(hi)} sit <b>in the same array</b>, which is not allowed.`] : [`${num(al)} số thì có <b>${num(al * (al - 1) / 2)}</b> cặp. Lấy lớn nhất trừ nhỏ nhất thì nhanh, nhưng sai khi hai số đó <b>chung một mảng</b>.`, `${numE(al)} numbers make <b>${numE(al * (al - 1) / 2)}</b> pairs. Largest minus smallest is quick but wrong when both sit <b>in one array</b>.`], bad ? { k: -1, bp: [li, lo, hj, hi], bad: 1 } : { k: -1 });
    push(2, ["Chỉ ghép với các mảng đứng trước", "Pair only with earlier arrays"], [`Mỗi mảng chỉ cần <b>số đầu và số cuối</b>. Đi lần lượt, nhớ số <b>nhỏ nhất</b> và <b>lớn nhất</b> của các mảng đã qua: ${num(A[0][0])} và ${num(A[0].at(-1))}. Mảng mới so với hai số đó.`, `Each array only needs its <b>first and last</b> number. Go one by one and remember the <b>smallest</b> and <b>largest</b> so far: ${numE(A[0][0])} and ${numE(A[0].at(-1))}. Compare each new array with these two.`], { k: -1, lo: A[0][0], hi: A[0].at(-1), sn: 0, lines: [0] });
    if (sm) S.forEach((t, k) => push(2, [`Mảng ${t.i + 1}: ${num(t.a)} và ${num(t.b)}`, `Array ${t.i + 1}: ${numE(t.a)} and ${numE(t.b)}`], [`${num(t.l)} − ${neg(t.lo)} = <b>${num(t.a)}</b>, ${num(t.hi)} − ${neg(t.f)} = <b>${num(t.b)}</b>. ${t.nb ? `Xa nhất mới: ${num(t.best)}.` : `Xa nhất vẫn là ${num(t.best)}.`}`, `${numE(t.l)} − ${nege(t.lo)} = <b>${numE(t.a)}</b>, ${numE(t.hi)} − ${nege(t.f)} = <b>${numE(t.b)}</b>. ${t.nb ? `A new best: ${numE(t.best)}.` : `The best stays ${numE(t.best)}.`}`], { k, lo: t.lo, hi: t.hi, sn: t.i, lines: [1, 2, 3] })); else push(2, ["Đi qua từng mảng", "Go through the arrays"], [`${num(m)} mảng, mỗi mảng đọc hai số.`, `${numE(m)} arrays, two numbers read from each.`], { k: -1, lines: [1, 2, 3] });
    end([`Xa nhất: <b>${num(answer)}</b>.`, `The farthest: <b>${numE(answer)}</b>.`], ["Mỗi mảng chỉ đọc hai số: <b>O(số mảng)</b>.", "Only two numbers read per array: <b>O(arrays)</b>."], ["Cần ghép hai thứ <b>khác nhau</b>: so với phần đã qua <b>trước</b>, rồi mới cập nhật.", "To pair two <b>different</b> things: compare with what came before <b>first</b>, update after."], { k: -1, bp });
    return { answer, steps, A: sm ? A : [], S: sm ? S.map((t) => ({ i: t.i, f: t.f, l: t.l, a: t.a, b: t.b, best: t.best })) : [], m, sm, as: num(answer), answer };
  },

  draw(st, g, { A, S, m, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều mảng để vẽ)", "(too many arrays to draw)"]); else { const vs = [...new Set(A.flat())].sort((a, b) => a - b), lo = vs[0], hi = vs.at(-1), big = hi - lo > 40, sw = 64, ww = Math.min(W - sw - 58, 460), x0 = (W + sw - ww) / 2, X = (v) => x0 + (vs.length < 2 ? 0.5 : big ? vs.indexOf(v) / (vs.length - 1) : (v - lo) / (hi - lo)) * ww, dy = 44, t0 = y + 40, Y = (i) => t0 + i * dy, t = S[st.k], sg = (v) => String(v).replace("-", "−"); if (st.lo != null) { for (const [q, v, c, w] of [["lo", st.lo, "g2", ["nhỏ", "low"]], ["hi", st.hi, "g3", ["lớn", "high"]]]) { g.line("v" + q, X(v), t0 - 18, X(v), Y(m - 1) + 16, { c, w: 2, dash: true, layer: 0 }); g.text("w" + q, X(st.hi) - X(st.lo) < 40 ? Math.max(x0, Math.min(W - 40, (X(st.lo) + X(st.hi)) / 2)) + (q === "lo" ? -20 : 20) : X(v), t0 - 28, w, { size: 13, bold: true, c }); } } A.forEach((a, i) => { const cur = t && i === t.i, seen = st.sn == null || i <= st.sn, on = st.bp && (st.bp[0] === i || st.bp[2] === i); g.text("m" + i, x0 - 34, Y(i), [`mảng ${i + 1}`, `array ${i + 1}`], { size: 12.5, a: "end", bold: cur, c: cur ? "g1" : "soft" }); if (a.length > 1 && a[0] !== a.at(-1)) g.line("s" + i, X(a[0]), Y(i), X(a.at(-1)), Y(i), { c: seen ? "soft" : "line", w: 2, layer: 0 }); const done = new Set(); a.forEach((v, j) => { const mid = j > 0 && j < a.length - 1; if (mid || done.has(v)) { if (!done.has(v) && Math.min(X(v) - X(a[0]), X(a.at(-1)) - X(v)) > 16) g.box("d" + i + "_" + j, X(v), Y(i), 9, 9, { t: "", r: 4.5, c: "soft", fill: "tint", layer: 1 }); return; } done.add(v); const bt = on && ((st.bp[0] === i && st.bp[1] === v) || (st.bp[2] === i && st.bp[3] === v)), s = sg(v); const near = j && X(v) - X(a[0]) < 26; g.box("n" + i + "_" + j, X(v) + (near ? 13 : 0) - (a.length > 1 && !j && a[0] !== a.at(-1) && X(a.at(-1)) - X(a[0]) < 26 ? 13 : 0), Y(i), Math.max(24, s.length * 8 + 8), 24, { t: s, size: 13, bold: true, r: 12, c: bt ? (st.bad ? "red" : "g2") : cur ? "g1" : seen ? "g0" : "line", fill: bt || cur ? "solid" : "tint", on: bt, layer: 2 }); }); }); y = Y(m - 1) + 26; note("bs", t ? [`xa nhất: ${t.best}`, `best: ${t.best}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
