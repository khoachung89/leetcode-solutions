const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2208, Minimum Operations to Halve Array Sum. Halving x lowers the sum by half of x, so always halve the current largest number, even one that was halved before. A max heap hands it over quickly. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 22, 3, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 19, 8, 1]] },
    ex1: { name: ["Các số bằng nhau", "All numbers equal"], input: [[10, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 24))];
  },
  code: [
    ["heap = mọi số (số lớn nhất ở đỉnh),     cần giảm = tổng / 2,     đã giảm = 0", "heap = all numbers (largest on top),     need = sum / 2,     removed = 0"],
    ["khi đã giảm < cần giảm:", "while removed < need:"],
    ["    x = lấy số lớn nhất khỏi heap", "    x = pop the largest from the heap"],
    ["    đã giảm += x / 2,     đẩy x / 2 vào heap,     lần += 1", "    removed += x / 2,     push x / 2 on the heap,     ops += 1"],
    ["trả về lần", "return ops"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sum = A.reduce((a, b) => a + b, 0), tg = sum / 2, H = [...A], sm = n <= 8 && Math.max(...A) <= 200, T = []; let rm = 0, answer = 0; if (sm) while (rm < tg) { const i = H.indexOf(Math.max(...H)), x = H[i]; H[i] = x / 2; rm += x / 2; answer++; T.push({ i, x, H: [...H], rm, k: answer, re: x < A[i] }); } else { const h = [...A].sort((a, b) => a - b), q = []; let qi = 0; while (rm < tg) { const x = qi < q.length && (!h.length || q[qi] > h[h.length - 1]) ? q[qi++] : h.pop(); rm += x / 2; q.push(x / 2); answer++; } } const F = (q) => [q.map((v) => num(Math.round(v * 100) / 100)), q.map((v) => numE(Math.round(v * 100) / 100))], nm = (v) => num(Math.round(v * 100) / 100), ne = (v) => numE(Math.round(v * 100) / 100), P = (q) => ({ h: q, w: F(q) }), pr = (v) => ({ rm: v, rs: [`${nm(v)} / ${nm(tg)}`, `${ne(v)} / ${ne(tg)}`] });
    const e0 = sm ? P([...A]) : {};
    push(0, ["Giảm tổng đi ít nhất một nửa", "Cut the sum by at least half"], [`Mỗi lần thay một số bằng <b>một nửa</b> của nó. Tổng là ${num(sum)}, cần giảm ít nhất ${nm(tg)}. Ít nhất mấy lần?`, `Each operation replaces a number by <b>half</b> of it. The sum is ${numE(sum)}, so remove at least ${ne(tg)}. How few operations?`], e0);
    push(0, [`Cần ${num(answer)} lần`, `${numE(answer)} operation${es(answer)}`], ["Phần viền đứt là phần đã giảm.", "The dashed part is what was removed."], sm ? { ...P(T[T.length - 1].H), ...pr(rm) } : {});
    push(1, ["Chia đôi mỗi số một lần?", "Halve every number once?"], answer < n ? [`Chắc chắn đủ, nhưng tốn <b>${num(n)}</b> lần, trong khi chỉ cần ${num(answer)}. Số nhỏ giảm chẳng được bao nhiêu.`, `Surely enough, but it takes <b>${numE(n)}</b>, and ${numE(answer)} will do. Small numbers remove very little.`] : ["Chắc chắn đủ, và lần này cũng là ít nhất. Thường thì <b>số lớn</b> đáng chia hơn.", "Surely enough, and the minimum here. Usually <b>large numbers</b> are worth more."], sm ? { ...P(A.map((v) => v / 2)), ...pr(tg), bad: answer < n } : {});
    push(2, ["Luôn chia số lớn nhất", "Always halve the largest"], ["Chia x thì tổng giảm x / 2, nên số <b>lớn nhất lúc này</b> cho mức giảm nhiều nhất. Max-heap đưa nó ra ngay.", "Halving x removes x / 2, so the <b>current largest</b> removes most. A max heap hands it over."], { ...e0, ...(sm ? pr(0) : {}), lines: [0] });
    if (sm) T.slice(0, 10).forEach((t) => push(2, [`Lần ${t.k}: ${nm(t.x)} còn ${nm(t.x / 2)}`, `Operation ${t.k}: ${ne(t.x)} becomes ${ne(t.x / 2)}`], [`${t.re ? "Số này đã bị chia mà vẫn <b>lớn nhất</b>. " : ""}Đã giảm <b>${nm(t.rm)}</b>${t.rm >= tg ? ", đủ rồi" : `, còn thiếu ${nm(tg - t.rm)}`}.`, `${t.re ? "Already halved, yet still <b>the largest</b>. " : ""}Removed <b>${ne(t.rm)}</b>${t.rm >= tg ? ", enough" : `, ${ne(tg - t.rm)} to go`}.`], { ...P(t.H), ...pr(t.rm), i: t.i, lines: [1, 2, 3] })); else push(2, ["Lặp tới khi đủ", "Repeat until enough"], [`Sau ${num(answer)} lần.`, `After ${numE(answer)} operations.`], { lines: [1, 2, 3] });
    end([`Cần <b>${num(answer)}</b> lần.`, `<b>${numE(answer)}</b> operation${es(answer)}.`], ["Tối đa n lần, mỗi lần một thao tác heap: <b>O(n log n)</b>.", "At most n operations, one heap step each: <b>O(n log n)</b>."], ["Liên tục cần số lớn nhất? <b>Max-heap</b>.", "Need the largest again and again? <b>Max heap</b>."], sm ? { ...P(T[T.length - 1].H), ...pr(rm), lines: [4] } : { lines: [4] });
    return { answer, steps, A: sm ? A : [], tg, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, tg, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const n = A.length, mx = Math.max(...A), bw = Math.min(56, (W - 30) / n), H = 130, u = H / mx, yb = y + 20 + H, X = (i) => W / 2 + (i - (n - 1) / 2) * bw, w = g.t(["v", "e"]) === "v" ? st.w[0] : st.w[1]; g.line("ax", X(0) - bw / 2 - 4, yb, X(n - 1) + bw / 2 + 4, yb, { c: "soft", w: 1.6 }); A.forEach((v, i) => { const h = st.h[i] * u, c = st.i === i ? "g1" : st.bad ? "red" : "g0"; if (st.h[i] < v) g.box("o" + i, X(i), yb - (v * u) / 2, bw - 12, v * u, { t: "", r: 3, c: "soft", fill: "none", dash: true, layer: 0 }); g.box("a" + i, X(i), yb - h / 2, bw - 12, Math.max(h, 2), { t: "", r: 3, c, fill: "solid" }); g.text("t" + i, X(i), yb + 14, w[i], { size: 13.5, bold: true, c: st.i === i ? "g1" : "ink" }); }); y = yb + 34; if (st.rs) { const L = Math.min(240, W - 60), x0 = W / 2 - L / 2, p = Math.min(1.25, st.rm / tg) / 1.25; g.text("pl", W / 2, y, [`đã giảm ${st.rs[0]}`, `removed ${st.rs[1]}`], { size: 13, bold: true, c: st.rm >= tg ? "g2" : "g1" }); y += 20; g.box("pb", W / 2, y, L, 14, { t: "", r: 7, c: "soft", fill: "pane", layer: 0 }); if (p > 0) g.box("pf", x0 + (L * p) / 2, y, L * p, 14, { t: "", r: 7, c: st.rm >= tg ? "g2" : "g1", fill: "solid" }); g.line("pt", x0 + L / 1.25, y - 11, x0 + L / 1.25, y + 11, { c: "red", w: 2.6, layer: 2 }); y += 20; } }
    if (st.done) ans([`${out} lần`, `${outE} op${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
