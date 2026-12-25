const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 945, Minimum Increment to Make Array Unique. Think of values as seats that can only be left to the right. Seat the numbers from small to large, each on the first free seat not below its own value. Viewers play, pause, step or scrub, switch language, change speed and try random short rows with repeats.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 2, 6, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 1, 2, 1, 7]] },
    ex1: { name: ["Đã khác nhau", "Already different"], input: [[5, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 9))];
  },
  code: [
    ["xếp tăng dần,     chỗ trống = 0,     số bước = 0", "sort ascending,     free = 0,     moves = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    chỗ trống < x:     chỗ trống = x", "    free < x:     free = x"],
    ["    số bước += chỗ trống − x", "    moves += free − x"],
    ["    chỗ trống += 1", "    free += 1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A].sort((a, b) => a - b), S = []; let nd = 0, answer = 0; const to = []; B.forEach((x, i) => { if (nd < x) nd = x; const d = nd - x; answer += d; to.push(nd); if (n <= 12) S.push({ i, x, t: nd, d, s: answer }); nd++; }); const lo = B[0], hi = to[n - 1], sm = n <= 12 && hi - lo <= 13, dup = n - new Set(A).size, mx = B.reduce((m, x) => Math.max(m, B.filter((v) => v === x).length), 1) || 1;
    push(0, ["Tăng để mọi số khác nhau", "Raise until all numbers differ"], ["Mỗi bước tăng <b>một số lên 1</b>. Không được giảm. Cần ít nhất mấy bước để không còn hai số nào bằng nhau?", "One move raises <b>one number by 1</b>. No lowering. How few moves until no two are equal?"], { k: 0 });
    push(0, [`Ít nhất: ${num(answer)} bước`, `At least: ${numE(answer)} move${es(answer)}`], [sm ? `Thành ${to.map(num).join(", ")}.` : "Xem các bước sau.", sm ? `They become ${to.map(numE).join(", ")}.` : "See the next steps."], { k: 0 });
    push(1, ["Mỗi số trùng thì tăng 1?", "Raise each repeat by 1?"], dup === answer ? [`Có ${num(dup)} số trùng, và lần này đúng là ${num(answer)} bước. Nhưng thường chỗ kế bên cũng có người, phải đẩy đi xa hơn.`, `There ${dup === 1 ? "is 1 repeat" : `are ${numE(dup)} repeats`}, and here it is indeed ${numE(answer)}. But often the next seat is taken too, so they move farther.`] : [`Có ${num(dup)} số trùng, nhưng cần <b>${num(answer)}</b> bước: chỗ kế bên cũng có người nên phải đẩy đi xa hơn. Mỗi số tự dò từng chỗ thì lâu.`, `There ${dup === 1 ? "is 1 repeat" : `are ${numE(dup)} repeats`}, but it takes <b>${numE(answer)}</b> moves: the next seat is taken too. Letting each one probe seat by seat is slow.`], { k: 0 });
    push(2, ["Xếp chỗ từ số nhỏ tới số lớn", "Seat them from small to large"], ["Coi giá trị là ghế. Mỗi số ngồi vào <b>ghế trống đầu tiên không thấp hơn nó</b>. Đi từ nhỏ tới lớn thì ghế đó luôn ngay sau ghế vừa ngồi, hoặc chính là ghế của nó.", "Values are seats. Each number takes the <b>first free seat not below itself</b>. Going from small to large, that is right after the last taken seat, or its own."], { k: 0, lines: [0], s: 0 });
    if (sm) S.forEach((t) => push(2, t.d ? [`Số ${num(t.x)} lên ghế ${num(t.t)}: ${t.d} bước`, `${numE(t.x)} goes to seat ${numE(t.t)}: ${t.d} move${es(t.d)}`] : [`Số ${num(t.x)} ngồi đúng ghế của nó`, `${numE(t.x)} takes its own seat`], t.d ? [`Các ghế từ ${num(t.x)} tới ${num(t.t - 1)} đều có người. Tổng: <b>${num(t.s)}</b>.`, `Seats ${numE(t.x)} to ${numE(t.t - 1)} are taken. Total: <b>${numE(t.s)}</b>.`] : [`Ghế còn trống. Tổng vẫn là <b>${num(t.s)}</b>.`, `It is still free. The total stays <b>${numE(t.s)}</b>.`], { k: t.i + 1, u: t.i, s: t.s, lines: t.d ? [1, 3, 4] : [1, 2, 3, 4] })); else push(2, ["Đi qua dãy đã xếp", "Walk the sorted row"], [`${num(n)} số.`, `${numE(n)} number${es(n)}.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> move${es(answer)}.`], ["Sắp xếp <b>O(n log n)</b>, xếp chỗ O(n).", "Sorting <b>O(n log n)</b>, seating O(n)."], ["Sắp xếp xong, <b>chỉ cần nhớ ghế trống kế tiếp</b>, khỏi nhớ mọi ghế đã ngồi.", "Once sorted, <b>remember just the next free seat</b>, not all that are taken."], { k: n });
    return { answer, steps, B: sm ? B : [], to: sm ? to : [], lo, hi, mx, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { B, to, lo, hi, mx, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(các số quá xa nhau để vẽ)", "(numbers too far apart to draw)"]); else { const m = hi - lo + 1, u = Math.min(42, (W - 12) / m), X = (v) => W / 2 + (v - lo - (m - 1) / 2) * u, h = 24, yb = y + 12 + mx * h, ys = yb + 30, r = Math.min(15, u / 2 - 1); for (let v = lo; v <= hi; v++) { g.box("s" + v, X(v), ys, u - 4, 32, { r: 6, c: "line", fill: "pane", layer: 0 }); g.text("n" + v, X(v), ys + 26, String(v), { size: 12.5, c: "soft" }); } const cn = {}; B.forEach((x, i) => { const dn = i < st.k, q = cn[x] = (cn[x] ?? -1) + (dn ? 0 : 1); g.box("b" + i, X(dn ? to[i] : x), dn ? ys : yb - (q + 0.5) * h, Math.min(u - 6, 30), dn ? 27 : h - 3, { t: String(x), size: Math.max(11, Math.min(15, ((u - 8) / String(x).length) * 1.4)), bold: true, r: 7, c: dn ? (to[i] > x ? "g1" : "g2") : "g0", fill: "tint", on: st.u === i }); }); if (st.u != null && to[st.u] > B[st.u]) g.line("mv", X(B[st.u]), yb + 6, X(to[st.u]) - 2, yb + 6, { c: "g1", w: 3, arrow: true }); y = ys + 38; if (st.s != null && !st.done) note("t", [`số bước: ${st.s}`, `moves: ${st.s}`], { size: 15, bold: true, c: "g2" }); else note("lg", ["hàng ghế ghi giá trị cuối cùng", "seats show the final value"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} bước`, `${outE} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
