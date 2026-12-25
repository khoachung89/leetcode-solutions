const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1664, Ways to Make a Fair Array. Removing one number leaves everything before it alone and flips even and odd for everything after it. So left sums plus swapped right sums give both totals at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 3, 6, 8, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 6, 4]] },
    ex1: { name: ["Xóa số nào cũng được", "Any removal works"], input: [[1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 5))];
  },
  code: [
    ["chẵn, lẻ = tổng ở vị trí chẵn, lẻ     của cả mảng", "even, odd = sums at even and odd places     of the array"],
    ["trái chẵn = trái lẻ = 0,     đếm = 0", "left even = left odd = 0,     count = 0"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    phải chẵn, phải lẻ = phần còn lại     sau khi trừ bên trái và số[i]", "    right even, right odd = what remains     without the left and nums[i]"],
    ["    nếu trái chẵn + phải lẻ     = trái lẻ + phải chẵn:     đếm + 1", "    if left even + right odd     = left odd + right even:     count + 1"],
    ["    cộng số[i] vào bên trái", "    add nums[i] to the left"],
    ["trả về đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, E = [0, 0], L = [0, 0], T = [], ok = []; A.forEach((v, i) => { E[i % 2] += v; }); A.forEach((v, i) => { const R = [E[0] - L[0], E[1] - L[1]]; R[i % 2] -= v; const e = L[0] + R[1], o = L[1] + R[0]; if (e === o) ok.push(i); if (n <= 10) T.push({ i, v, L: L.slice(), R, e, o, c: ok.length }); L[i % 2] += v; }); const answer = ok.length, sm = n <= 10 && Math.max(...A) <= 99, okv = ok.length ? ok.join(", ") : "";
    push(0, ["Xóa một số để hai tổng bằng nhau", "Remove one so both sums match"], ["Xóa đúng <b>một số</b>, các số sau dồn lên. Có mấy cách để tổng ở <b>vị trí chẵn</b> bằng tổng ở <b>vị trí lẻ</b> (đếm từ 0)?", "Remove exactly <b>one number</b>; the rest closes up. In how many ways is the sum at <b>even places</b> equal to that at <b>odd places</b> (from 0)?"], {});
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], answer && n <= 10 ? [`Xóa số ở vị trí ${okv}.`, `Remove at position ${okv}.`] : answer ? ["Có những vị trí xóa được.", "Some positions work."] : ["Xóa số nào cũng vẫn lệch.", "Every removal leaves them uneven."], { ok: true });
    push(1, ["Xóa thử rồi cộng lại từ đầu?", "Remove, then add up again?"], [`Mỗi lần thử cộng lại ${num(n - 1)} số, thử ${num(n)} vị trí. Với 100.000 số là <b>10 tỉ</b> phép cộng.`, `Each try adds ${numE(n - 1)} number${es(n - 1)}, for ${numE(n)} position${es(n)}. With 100,000 numbers, <b>10 billion</b> additions.`], {});
    push(2, ["Bên phải đổi chẵn thành lẻ", "The right side flips"], ["Bên trái số bị xóa: <b>giữ nguyên</b>. Bên phải: lùi một chỗ nên <b>chẵn thành lẻ, lẻ thành chẵn</b>.", "Left of the removed number: <b>unchanged</b>. Right of it: shifted by one, so <b>even becomes odd and odd becomes even</b>."], { lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Xóa ${t.v} ở vị trí ${t.i}: ${t.e === t.o ? "bằng nhau" : "lệch"}`, `Remove ${t.v} at ${t.i}: ${t.e === t.o ? "equal" : "uneven"}`], [`Chẵn: ${t.L[0]} + ${t.R[1]} = <b>${t.e}</b>. Lẻ: ${t.L[1]} + ${t.R[0]} = <b>${t.o}</b>.`, `Even: ${t.L[0]} + ${t.R[1]} = <b>${t.e}</b>. Odd: ${t.L[1]} + ${t.R[0]} = <b>${t.o}</b>.`], { i: t.i, e: t.e, o: t.o, lines: t.e === t.o ? [2, 3, 4, 5] : [2, 3, 5] })); else push(2, ["Một lượt, mang theo hai tổng trái", "One pass with two left sums"], ["Hai tổng bên phải suy ra bằng phép trừ.", "The two right sums follow by subtraction."], { lines: [2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> cách xóa.`, `<b>${numE(answer)}</b> removal${es(answer)} work${answer === 1 ? "s" : ""}.`], ["Mỗi vị trí vài phép tính: <b>O(n)</b>.", "A few operations per position: <b>O(n)</b>."], ["Xóa một phần tử thì hỏi: <b>ai giữ nguyên, ai đổi</b>? Rồi dùng tổng cộng dồn cho mỗi nhóm.", "When one item is removed, ask <b>who stays and who changes</b>, then keep a running sum per group."], { ok: true, lines: [6] });
    return { answer, steps, A: sm ? A : [], mt: Math.max(1, ...T.map((t) => Math.max(t.e, t.o))), okl: sm ? ok : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, mt, okl, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 26, cu = st.i; A.forEach((v, i) => { const p = cu != null && i > cu ? (i + 1) % 2 : i % 2, cut = i === cu; g.box("a" + i, X(i), y0, u - 5, 38, { t: String(v), size: 18, bold: true, r: 7, c: cut ? "line" : p ? "g1" : "g0", fill: cut ? "pane" : "tint", dash: cut, dim: cut, on: st.ok && okl.includes(i) }); g.text("i" + i, X(i), y0 + 32, cut ? "✗" : String(cu != null && i > cu ? i - 1 : i), { size: 13, bold: cu != null && i >= cu, c: cut ? "red" : cu != null && i > cu ? (p ? "g1" : "g0") : "soft" }); }); y = y0 + 52; if (cu != null) { const x0 = 58, w = W - x0 - 50, eq = st.e === st.o; [["chẵn", "even", st.e, "g0"], ["lẻ", "odd", st.o, "g1"]].forEach(([a, b, v, c], q) => { const yy = y + 14 + q * 32, l = Math.max(3, (v / mt) * w); g.text("l" + q, 30, yy, [a, b], { size: 14, bold: true, c }); g.box("z" + q, x0 + l / 2, yy, l, 22, { t: "", r: 4, c, fill: "tint" }); g.text("v" + q, x0 + l + 18, yy, String(v), { size: 16, bold: true, c }); }); y += 68; note("eq", eq ? ["bằng nhau ✓", "equal ✓"] : ["lệch ✗", "uneven ✗"], { size: 15, bold: true, c: eq ? "g2" : "soft" }); } else if (!st.ok) note("lg", ["xanh: vị trí chẵn, cam: vị trí lẻ", "blue: even places, orange: odd"], { size: 14 }); }
    if (st.done) ans([`${out} cách`, `${outE} way` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
