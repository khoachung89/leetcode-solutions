const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2389, Longest Subsequence With Limited Sum. Only the sum matters, so sort the numbers and take the smallest first. The running sums increase, and the answer to a query is how many of them are at most q, found by binary search. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers with 2 or 3 queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 5, 2, 1], [3, 10, 21]] },
    ex1: { name: ["Không lấy được số nào", "Nothing fits"], input: [[2, 3, 4, 5], [1]] },
    ex2: { name: ["Các số bằng nhau", "Equal numbers"], input: [[3, 3, 3], [2, 6, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 9)), arr(r(2, 3), () => r(1, 30))];
  },
  code: [
    "prefix = []",
    "total = 0",
    "for x in sorted(nums):",
    "    total += x",
    "    prefix.append(total)",
    "return [bisect_right(prefix, q) for q in queries]",
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ord = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), B = ord.map((i) => A[i]), big = n > 12 || Q.length > 8;
    const plain = Q.map((q) => { if (n > 12) { let k = 0, s = 0; while (k < n && s + B[k] <= q) s += B[k++]; return k; } let best = 0; for (let m = 0; m < 1 << n; m++) { let s = 0, k = 0; for (let i = 0; i < n; i++) if (m >> i & 1) { s += A[i]; k++; } if (s <= q) best = Math.max(best, k); } return best; });
    const inOrder = (q) => { let k = 0, s = 0; while (k < n && s + A[k] <= q) s += A[k++]; return k; }, bi = Q.findIndex((q, i) => inOrder(q) < plain[i]), id = A.map((_, i) => i), w = (k) => `${numE(k)} number${es(k)}`;
    push(0, ["Lấy được nhiều nhất mấy số mà tổng ≤ q?", "How many numbers fit with a sum ≤ q?"], ["Mỗi truy vấn q là một ngân sách riêng. Được chọn những số nào tùy ý trong mảng, miễn là tổng <b>không vượt quá q</b>.", "Each query q is a separate budget. Choose any numbers of the array, as long as the sum does <b>not exceed q</b>."], { ord: id });
    push(0, [`Đáp án: ${plain.slice(0, 8).join(", ")}`, `The answer: ${plain.slice(0, 8).join(", ")}`], plain[0] ? [`Với q = ${num(Q[0])}, lấy được nhiều nhất <b>${num(plain[0])}</b> số: ${B.slice(0, Math.min(8, plain[0])).map(num).join(" + ")} = ${num(B.slice(0, plain[0]).reduce((a, v) => a + v, 0))}.`, `For q = ${numE(Q[0])}, at most <b>${w(plain[0])}</b> fit${plain[0] === 1 ? "s" : ""}: ${B.slice(0, Math.min(8, plain[0])).map(numE).join(" + ")} = ${numE(B.slice(0, plain[0]).reduce((a, v) => a + v, 0))}.`] : [`Với q = ${num(Q[0])}, số nhỏ nhất là ${num(B[0])} đã quá ngân sách, nên lấy được 0 số.`, `For q = ${numE(Q[0])}, even the smallest number, ${numE(B[0])}, is over the budget, so 0 numbers fit.`], { ord: id, a: plain.slice() });
    push(1, ["Lấy lần lượt từ trái sang?", "Take them from left to right?"], bi >= 0 ? [`Với q = ${num(Q[bi])}, lấy theo thứ tự có sẵn chỉ được <b>${num(inOrder(Q[bi]))}</b> số${inOrder(Q[bi]) < n ? `, vì ${num(A[inOrder(Q[bi])])} làm quá ngân sách` : ""}. Đúng ra phải được ${num(plain[bi])}.`, `For q = ${numE(Q[bi])}, going in the given order fits only <b>${w(inOrder(Q[bi]))}</b>, because ${numE(A[inOrder(Q[bi])])} breaks the budget. The right count is ${numE(plain[bi])}.`] : ["Ở ví dụ này thì không sao, nhưng gặp <b>số lớn đứng trước</b> là hết ngân sách sớm: với 9, 1, 1 và q = 2 thì chẳng lấy được số nào.", "It does no harm here, but a <b>large number at the front</b> uses up the budget: with 9, 1, 1 and q = 2 nothing would fit."], { ord: id, bad: bi >= 0 ? inOrder(Q[bi]) : -1, qi: bi });
    push(1, ["Chỉ tổng là quan trọng: lấy số nhỏ trước", "Only the sum matters: smallest first"], ["Tổng không phụ thuộc thứ tự, nên được phép sắp xếp. Đổi một số lớn lấy một số nhỏ hơn thì <b>không bao giờ thiệt</b>.", "The sum does not depend on order, so sorting is allowed. Swapping a large number for a smaller one <b>never hurts</b>."], { ord: id });
    push(2, ["Sắp xếp tăng dần", "Sort from small to large"], ["Lấy k số thì luôn là k số <b>đứng đầu</b>.", "Taking k numbers now always means the <b>first k</b>."], { ord, lines: [2] });
    const P = []; let t = 0; B.forEach((x, i) => { const o = t; t += x; P.push(t); if (!big) push(2, i ? [`${num(o)} + ${num(x)} = ${num(t)}`, `${numE(o)} + ${numE(x)} = ${numE(t)}`] : [`Lấy 1 số: tốn ${num(t)}`, `Taking 1 number costs ${numE(t)}`], [`Muốn lấy ${i + 1} số thì tốn ít nhất <b>${num(t)}</b>.`, `Taking ${i + 1} number${es(i + 1)} costs at least <b>${numE(t)}</b>.`], { ord, P: [...P], p: i, lines: [3, 4] }); });
    if (big) push(2, ["Cộng dồn từ trái sang", "Add up from the left"], ["Các tổng tăng dần vì mọi số đều dương.", "The sums increase because all numbers are positive."], { ord, P: [...P], lines: [2, 3, 4] });
    const answer = []; Q.forEach((q, i) => { let lo = 0, hi = n; while (lo < hi) { const m = lo + hi >> 1; if (P[m] <= q) lo = m + 1; else hi = m; } answer.push(lo); if (!big) push(2, [`q = ${num(q)}: có ${num(lo)} tổng không vượt quá`, `q = ${numE(q)}: ${numE(lo)} sum${es(lo)} within budget`], lo === 0 ? [`Ngay tổng đầu ${num(P[0])} đã lớn hơn ${num(q)}. Đáp án <b>0</b>.`, `Even the first sum, ${numE(P[0])}, is larger than ${numE(q)}. The answer is <b>0</b>.`] : lo === n ? [`Tổng của cả mảng là ${num(P[n - 1])}, vẫn vừa. Lấy hết <b>${num(n)}</b> số.`, `The whole array sums to ${numE(P[n - 1])}, and that still fits. Take all <b>${numE(n)}</b>.`] : [`${num(P[lo - 1])} ≤ ${num(q)} < ${num(P[lo])}. Các tổng tăng dần nên tìm chỗ này bằng <b>tìm nhị phân</b>.`, `${numE(P[lo - 1])} ≤ ${numE(q)} < ${numE(P[lo])}. The sums increase, so <b>binary search</b> finds this spot.`], { ord, P: [...P], qi: i, k: lo, a: [...answer], lines: [5] }); });
    if (big) push(2, ["Tra từng truy vấn bằng tìm nhị phân", "Look up each query by binary search"], ["Đếm số tổng không vượt quá q.", "Count the sums that are at most q."], { ord, P: [...P], a: [...answer], lines: [5] });
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from trying every subset");
    end([`Các đáp án: <b>${answer.slice(0, 8).join(", ")}</b>.`, `The answers: <b>${answer.slice(0, 8).join(", ")}</b>.`], ["Sắp xếp <b>O(n log n)</b>, mỗi truy vấn chỉ tốn <b>O(log n)</b>. Bộ nhớ O(n).", "Sorting takes <b>O(n log n)</b>, each query only <b>O(log n)</b>. Memory O(n)."], ["Muốn lấy được <b>nhiều món nhất</b> thì lấy món rẻ trước. Nhiều câu hỏi trên cùng dữ liệu thì tính sẵn tổng dồn rồi tìm nhị phân.", "To take <b>as many items as possible</b>, take the cheapest first. For many questions on the same data, prepare running sums and binary search them."], { ord, P: [...P], a: [...answer] });
    return { answer, steps, A, Q, n };
  },

  draw(st, g, { A, Q, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(54, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, sorted = st.P || st.lines, fit = (t, m) => Math.min(m, (c - 9) / t.length * 1.7);
    note("nl", sorted ? ["nums đã sắp xếp", "nums, sorted"] : ["nums", "nums"], { size: 13.5 });
    const yn = y + 20; st.ord.forEach((o, i) => { const v = String(A[o]), bad = st.bad >= 0 ? (i < st.bad ? "g0" : i === st.bad ? "red" : "line") : null; g.box("n" + o, X(i), yn, c - 5, 36, { t: v, size: fit(v, 18), bold: true, r: 7, c: bad || (st.k !== undefined && i < st.k ? "g2" : st.p !== undefined && i <= st.p ? "g1" : "g0"), fill: bad === "line" ? "pane" : "tint", ink: "ink", on: bad === "red" }); });
    y = yn + 28; note("pl", st.P ? ["tổng dồn", "running sums"] : [" ", " "], { size: 13.5 });
    const yp = y + 18; (st.P || []).forEach((v, i) => g.box("p" + i, X(i), yp, c - 5, 34, { t: String(v), size: fit(String(v), 17), bold: true, r: 7, c: st.k !== undefined ? (i < st.k ? "g2" : "red") : i === st.p ? "g1" : "g0", fill: st.k !== undefined && i < st.k ? "solid" : "tint", ink: st.k !== undefined && i < st.k ? undefined : "ink", dim: st.k !== undefined && i >= st.k ? .55 : false, from: [X(i), yn] }));
    y = yp + 30; const a = st.a || [];
    table("q", [Q.map(String), Q.map((_, i) => (a[i] === undefined ? "" : String(a[i])))], (v, i, j) => (i === 0 ? (j === st.qi ? "g1!" : "g3") : a[j] === undefined ? "line" : "g2#"), { side: ["q", g.t(["đáp án", "answer"])], sw: 60, max: 60, h: 34 });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
