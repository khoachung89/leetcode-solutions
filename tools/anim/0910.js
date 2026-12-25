const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 910, Smallest Range II. Sort, then small numbers go up and large ones go down. There is always a best answer of that shape, so only the n − 1 places to switch need trying. Viewers play, pause, step or scrub, switch language, change speed and try random a few numbers and a step k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 1, 11, 3, 8], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 6], 3] },
    ex1: { name: ["Bước quá lớn", "The step is too large"], input: [[4, 5, 7], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(0, 14)), r(0, 8)];
  },
  code: [
    ["xếp a tăng dần,     tốt nhất = a[cuối] − a[đầu]", "sort a ascending,     best = a[last] − a[first]"],
    ["với mỗi chỗ chia i     (a[0…i] cộng k,     phần sau trừ k):", "for each split i     (a[0…i] plus k,     the rest minus k):"],
    ["    lớn = lớn hơn của (a[i] + k, a[cuối] − k)", "    high = max(a[i] + k, a[last] − k)"],
    ["    bé = nhỏ hơn của (a[đầu] + k, a[i + 1] − k)", "    low = min(a[first] + k, a[i + 1] − k)"],
    ["    tốt nhất = nhỏ hơn của (tốt nhất, lớn − bé)", "    best = min(best, high − low)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A0, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...A0].sort((a, b) => a - b), n = A.length, S = []; let b = A[n - 1] - A[0], bi = n - 1; const all = b; for (let i = 0; i < n - 1; i++) { const hi = Math.max(A[i] + k, A[n - 1] - k), lo = Math.min(A[0] + k, A[i + 1] - k), im = hi - lo < b; if (im) { b = hi - lo; bi = i; } if (n <= 9) S.push({ i, hi, lo, d: hi - lo, b, im }); } const answer = b, sm = n <= 8 && A[n - 1] - A[0] + 2 * k <= 60, m = (v) => String(v).replace("-", "−"), tr = Math.abs(all - 2 * k), nv = A.map((v, i) => (i <= bi ? v + k : v - k));
    push(0, [`Cộng hoặc trừ đúng ${num(k)} cho mỗi số`, `Add or subtract exactly ${numE(k)} each`], ["Mỗi số <b>phải</b> chọn một trong hai. Chọn sao cho hiệu giữa số lớn nhất và số nhỏ nhất là <b>nhỏ nhất</b>.", "Each number <b>must</b> take one of the two. Make the gap between the largest and the smallest <b>as small as possible</b>."], { s: null });
    push(0, [`Hiệu nhỏ nhất: ${num(answer)}`, `The smallest gap: ${numE(answer)}`], [sm ? `Các số thành ${nv.map(m).join(", ")}.` : "Xem các bước sau.", sm ? `The numbers become ${nv.map(m).join(", ")}.` : "See the next steps."], { s: bi });
    push(1, ["Chỉ nhìn hai số ngoài cùng?", "Only look at the two outer numbers?"], tr !== answer ? [`Kéo chúng lại gần nhau thì hiệu là ${num(tr)}, nhưng đáp án là <b>${num(answer)}</b>: các số ở giữa cũng phải nhảy và <b>có thể lòi ra ngoài</b>. Còn thử mọi cách chọn thì có 2<sup>${n}</sup> cách.`, `Pull them together and the gap is ${numE(tr)}, but the answer is <b>${numE(answer)}</b>: the middle numbers must jump too and <b>may stick out</b>. Trying all choices means 2<sup>${n}</sup> ways.`] : [`Lần này kéo chúng lại gần nhau là được ${num(tr)}, nhưng các số ở giữa cũng phải nhảy và <b>có thể lòi ra ngoài</b>. Còn thử mọi cách chọn thì có 2<sup>${n}</sup> cách.`, `Here pulling them together does give ${numE(tr)}, but the middle numbers must jump too and <b>may stick out</b>. Trying all choices means 2<sup>${n}</sup> ways.`], { s: null });
    push(2, ["Số nhỏ lên, số lớn xuống", "Small ones up, large ones down"], ["Nếu số nhỏ đi xuống mà số lớn đi lên thì đổi lại <b>không bao giờ tệ hơn</b>. Vậy xếp tăng dần: <b>một đoạn đầu cộng, phần sau trừ</b>. Chỉ cần thử từng chỗ chia.", "If a small one goes down while a larger goes up, swapping them is <b>never worse</b>. So after sorting, <b>a first part goes up, the rest down</b>. Just try each split."], { s: null, lines: [0] });
    if (sm && S.length) S.forEach((t) => push(2, [`${t.i + 1} số lên, ${n - t.i - 1} số xuống: hiệu ${num(t.d)}`, `${t.i + 1} up, ${n - t.i - 1} down: gap ${numE(t.d)}`], [`Lớn nhất ${m(t.hi)}, nhỏ nhất ${m(t.lo)}. ${t.im ? "<b>Tốt nhất tới giờ.</b>" : `Tốt nhất vẫn là ${num(t.b)}.`}`, `Largest ${m(t.hi)}, smallest ${m(t.lo)}. ${t.im ? "<b>The best so far.</b>" : `The best stays ${numE(t.b)}.`}`], { s: t.i, w: 1, lines: [1, 2, 3, 4] })); else push(2, n === 1 ? ["Chỉ có một số", "Only one number"] : ["Thử từng chỗ chia", "Try each split"], [n === 1 ? "Hiệu luôn là 0." : `${num(n - 1)} chỗ chia.`, n === 1 ? "The gap is always 0." : `${numE(n - 1)} split${es(n - 1)}.`], { s: null, lines: n === 1 ? [0] : [1, 2, 3, 4] });
    end([`Hiệu nhỏ nhất: <b>${num(answer)}</b>.${bi === n - 1 && n > 1 ? " Tất cả đi cùng một hướng là tốt nhất." : ""}`, `The smallest gap: <b>${numE(answer)}</b>.${bi === n - 1 && n > 1 ? " Moving all the same way is best." : ""}`], ["Sắp xếp <b>O(n log n)</b>, thử chỗ chia O(n).", "Sorting <b>O(n log n)</b>, trying splits O(n)."], ["Dùng lập luận <b>đổi chỗ</b> để thu hẹp 2ⁿ cách còn n cách.", "An <b>exchange argument</b> cuts 2ⁿ choices down to n."], { s: bi });
    return { answer, steps, A: sm ? A : [], k, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, k, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(các số quá xa nhau để vẽ)", "(numbers too far apart to draw)"]); else { const lo0 = A[0] - k, hi0 = A[n - 1] + k, sc = Math.min(26, (W - 50) / Math.max(1, hi0 - lo0)), X = (v) => W / 2 + (v - (lo0 + hi0) / 2) * sc, h = 29, y0 = y + 18, Y = (i) => y0 + i * h, mv = st.s != null, N = A.map((v, i) => (!mv ? v : i <= st.s ? v + k : v - k)), hi = Math.max(...N), lo = Math.min(...N), yb = Y(n - 1) + 24, c = st.done || !st.w ? "g2" : "g3"; g.box("bd", (X(lo) + X(hi)) / 2, (Y(0) + Y(n - 1)) / 2, (hi - lo) * sc + 28, n * h + 6, { r: 10, c: mv ? c : "line", fill: "pane", dash: true, layer: 0 }); A.forEach((v, i) => { const up = i <= st.s, d = Math.abs(X(N[i]) - X(v)); if (mv && k) { if (d > 22) g.line("a" + i, X(v) + (up ? 5 : -5), Y(i), X(N[i]) + (up ? -13 : 13), Y(i), { c: up ? "g1" : "g0", w: 2.6, arrow: true, layer: 1 }); if (d > 20) g.box("o" + i, X(v), Y(i), 9, 9, { r: 4.5, c: "soft", fill: "tint", layer: 1 }); } const t = String(N[i]).replace("-", "−"); g.box("n" + i, X(N[i]), Y(i), t.length > 2 ? 32 : 24, 24, { t, size: 13.5, bold: true, r: 12, c: !mv ? "soft" : up ? "g1" : "g0", fill: "tint" }); }); g.line("w", X(lo), yb, X(hi), yb, { c: mv ? c : "soft", w: 3 }); g.line("w1", X(lo), yb - 6, X(lo), yb + 6, { c: mv ? c : "soft", w: 3 }); g.line("w2", X(hi), yb - 6, X(hi), yb + 6, { c: mv ? c : "soft", w: 3 }); y = yb + 12; note("gp", [`hiệu ${hi - lo}`, `gap ${hi - lo}`], { size: 15, bold: true, c: mv ? c : "soft" }); }
    if (st.done) ans([`hiệu ${out}`, `gap ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
