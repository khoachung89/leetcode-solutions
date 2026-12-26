const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 324, Wiggle Sort II. Sort, give the small half to the valleys and the large half to the peaks. Pour both halves in backwards, so that copies of the middle value end up at opposite ends of the array. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 9 numbers that have a solution.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 6, 5, 4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 1, 1, 6, 4]] },
    ex1: { name: ["Độ dài lẻ", "An odd length"], input: [[2, 1, 2, 1, 1]] },
  },
  raw: (x) => x,
  expected: (c) => (c.accept ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let A, ok; do { A = arr(r(3, 9), () => r(1, 9)); const s = [...A].sort((a, b) => a - b), h = Math.ceil(A.length / 2), L = s.slice(0, h).reverse(), U = s.slice(h).reverse(), o = A.map((_, i) => (i % 2 ? U[(i - 1) / 2] : L[i / 2])); ok = o.every((v, i) => !i || (i % 2 ? v > o[i - 1] : v < o[i - 1])); } while (!ok); return [A];
  },
  code: [
    ["s = mảng đã xếp tăng dần", "s = the array, sorted"],
    ["nửa nhỏ = nửa đầu của s     (dài hơn 1 nếu lẻ)", "small = first half of s     (one longer if odd)"],
    ["nửa lớn = phần còn lại", "large = the rest"],
    ["các ô chẵn 0, 2, 4…  ←  nửa nhỏ, từ lớn về nhỏ", "even slots 0, 2, 4…  ←  small half, backwards"],
    ["các ô lẻ 1, 3, 5…  ←  nửa lớn, từ lớn về nhỏ", "odd slots 1, 3, 5…  ←  large half, backwards"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, id = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), h = Math.ceil(n / 2), lo = id.slice(0, h), up = id.slice(h), mk = (L, U) => A.map((_, i) => (i % 2 ? U[(i - 1) / 2] : L[i / 2])), rv = mk([...lo].reverse(), [...up].reverse()), fw = mk(lo, up), bads = (o) => o.map((_, i) => i).filter((i) => i && !(i % 2 ? A[o[i]] > A[o[i - 1]] : A[o[i]] < A[o[i - 1]])), answer = rv.map((i) => A[i]), fb = bads(fw), rb = bads(rv), sm = n <= 9 && n > 1 && Math.max(...A) <= 99, ls = (o, f) => o.slice(0, 12).map((i) => f(A[i])).join(", ") + (o.length > 12 ? ", …" : ""), E = [...lo].reverse().map((x, k) => [x, 2 * k]), O = [...up].reverse().map((x, k) => [x, 2 * k + 1]), md = A[lo.at(-1)];
    if (rb.length) throw new Error("not wiggly");
    push(0, ["Xếp mảng thành đáy, đỉnh, đáy, đỉnh…", "Arrange as valley, peak, valley, peak…"], ["Ô chẵn phải <b>nhỏ hơn hẳn</b> các ô bên cạnh, ô lẻ <b>lớn hơn hẳn</b>. Hai số bằng nhau không được đứng cạnh nhau.", "Even slots must be <b>strictly smaller</b> than their neighbours, odd slots <b>strictly larger</b>. Equal numbers may not touch."], { P: A.map((_, i) => i), b: 0 });
    push(0, [`Một cách xếp: ${ls(rv, num)}`, `One arrangement: ${ls(rv, numE)}`], ["Cách nào đúng cũng được chấp nhận.", "Any valid arrangement is accepted."], { P: rv, b: 0, z: 1, col: 1 });
    push(1, ["Nửa nhỏ làm đáy, nửa lớn làm đỉnh?", "Small half as valleys, large half as peaks?"], fb.length ? [`Đổ theo chiều xuôi: ${ls(fw, num)}. Hai số <b>${num(A[fw[fb[0]]])}</b> đứng cạnh nhau: <b>hỏng</b>.`, `Poured in forwards: ${ls(fw, numE)}. Two <b>${numE(A[fw[fb[0]]])}</b>s touch: <b>broken</b>.`] : ["Đổ theo chiều xuôi thì ở đây ổn, nhưng [4, 5, 5, 6] sẽ ra 4, <b>5, 5</b>, 6: hai số 5 đứng cạnh nhau.", "Pouring in forwards works here, but [4, 5, 5, 6] would give 4, <b>5, 5</b>, 6: two 5s touch."], { P: fw, b: 0, z: 1, col: 1, bad: fb });
    push(2, ["Sắp xếp rồi chia đôi", "Sort, then halve"], [`Nửa nhỏ: ${ls(lo, num)}. Nửa lớn: ${ls(up, num)}. Chỉ có số ở giữa mới có thể nằm ở <b>cả hai nửa</b>.`, `Small half: ${ls(lo, numE)}. Large half: ${ls(up, numE)}. Only the middle value can be in <b>both halves</b>.`], { P: id, b: 0, col: 1, sp: 1, lines: [0, 1, 2] });
    push(2, ["Đổ ngược cả hai nửa", "Pour both halves in backwards"], ["Số ở giữa đứng <b>cuối</b> nửa nhỏ và <b>đầu</b> nửa lớn. Đổ ngược thì các bản sao của nó dồn về <b>hai đầu mảng</b>, xa nhau nhất.", "The middle value ends the small half and starts the large one. Backwards, its copies go to <b>opposite ends</b> of the array, as far apart as can be."], { P: id, b: 0, col: 1, sp: 1, ot: 1, lines: [3, 4] });
    if (sm) { const k = {}; [...E, ...O].forEach(([x, j], q) => { k[x] = j; const ev = q < E.length; push(2, [`${num(A[x])} vào ô ${j}`, `${numE(A[x])} goes to slot ${j}`], ev ? ["Lấy từ <b>cuối nửa nhỏ</b>, đặt vào ô chẵn: một đáy.", "From the <b>end of the small half</b> to an even slot: a valley."] : ["Lấy từ <b>cuối nửa lớn</b>, đặt vào ô lẻ: một đỉnh.", "From the <b>end of the large half</b> to an odd slot: a peak."], { P: id, b: 0, col: 1, sp: 1, ot: 1, k: { ...k }, at: x, lines: [ev ? 3 : 4] }); }); } else push(2, ["Đổ hết vào các ô", "Fill all the slots"], [`${num(n)} số.`, `${numE(n)} number${es(n)}.`], { P: rv, b: 0, lines: [3, 4] });
    end([`<b>${ls(rv, num)}</b>`, `<b>${ls(rv, numE)}</b>`], ["Tốn nhất là sắp xếp: <b>O(n log n)</b>. Bộ nhớ <b>O(n)</b>.", "Sorting costs the most: <b>O(n log n)</b>. Memory <b>O(n)</b>."], ["Khi các giá trị <b>bằng nhau</b> gây rắc rối, hãy tìm cách đẩy chúng ra xa nhau nhất.", "When <b>equal values</b> cause trouble, look for an order that pushes them as far apart as possible."], { P: rv, b: 1, z: 1, col: 1 });
    return { answer, steps, A: sm ? A : [], lo, n, sm, answer };
  },

  draw(st, g, { A, lo, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", n < 2 ? ["(chỉ có một số)", "(a single number)"] : ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(46, (W - 10) / n), H = 78, mx = Math.max(...A), h = (v) => 8 + (v / mx) * (H - 8), X = (k) => W / 2 + (k - (n - 1) / 2) * u, y1 = y + H + 24, y2 = y1 + H + 46, L = new Set(lo), k = st.k || {}, pos = A.map((_, i) => 0); st.P.forEach((i, q) => { pos[i] = q; }); const mid = st.ot ? y1 : st.b ? y2 : y1, one = !st.ot, yb = one ? (y1 + y2) / 2 : y1, bad = new Set(st.bad || []), at = (i) => (k[i] != null ? [X(k[i]), y2] : [X(pos[i]), yb]), Bd = new Set([...bad].flatMap((q) => [st.P[q], st.P[q - 1]])); A.forEach((v, i) => { const [x, b] = at(i), c = Bd.has(i) ? "red" : st.col ? (L.has(i) ? "g0" : "g1") : "soft"; g.box("b" + i, x, b - h(v) / 2, u * 0.62, h(v), { t: "", r: 4, c, fill: st.at === i || Bd.has(i) ? "solid" : "tint" }); g.text("t" + i, x, b - h(v) - 11, String(v), { size: 14, bold: true, c: c === "soft" ? "ink" : c }); }); if (st.ot || !st.sp) A.forEach((_, j) => g.text("i" + j, X(j), (one ? yb : y2) + 13, String(j), { size: 12, c: "soft" })); if (st.ot) g.line("bs", X(0) - u / 2, y2, X(n - 1) + u / 2, y2, { c: "line", w: 1.6 }); if (st.sp) { const m = X(lo.length - 1) + u / 2; g.line("sp", m, yb - H - 16, m, yb + 6, { c: "ink", w: 1.6, dash: true }); } if (st.z) st.P.forEach((i, q) => { if (!q) return; const a = st.P[q - 1], bd = bad.has(q); g.line("z" + q, X(q - 1), yb - h(A[a]) - 23, X(q), yb - h(A[i]) - 23, { c: bd ? "red" : "g2", w: bd ? 3 : 2.2, layer: 2 }); }); y = y2 + 28; }
    if (st.done) ans(n <= 10 ? "[" + answer.join(", ") + "]" : [`${n} số`, `${n} numbers`]);
    g.text("floor", 0, y, "");
  },
};
