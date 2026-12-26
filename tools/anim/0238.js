const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 238, Product of Array Except Self. Everything except cell i is the part to its left and the part to its right. One pass from the left multiplies up the first, one pass from the right the second, and zeros need no special care. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 0, 4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[-1, 2, -3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(-3, 6))];
  },
  code: [
    ["trái = 1;     với i từ trái sang phải:", "left = 1;     for i from left to right:"],
    ["    kết_quả[i] = trái,     rồi     trái ×= nums[i]", "    answer[i] = left,     then     left ×= nums[i]"],
    ["phải = 1;     với i từ phải sang trái:", "right = 1;     for i from right to left:"],
    ["    kết_quả[i] ×= phải,     rồi     phải ×= nums[i]", "    answer[i] ×= right,     then     right ×= nums[i]"],
    ["trả về kết_quả", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, z0 = (v) => (v === 0 ? 0 : v), L = [], R = new Array(n); let p = 1; for (let i = 0; i < n; i++) { L.push(z0(p)); p = z0(p * A[i]); } let q = 1; for (let i = n - 1; i >= 0; i--) { R[i] = z0(q); q = z0(q * A[i]); } const answer = L.map((v, i) => z0(v * R[i])), sm = n <= 7 && [...L, ...R, ...answer].every((v) => Math.abs(v) < 1e5), zs = A.filter((v) => !v).length, ls = (l, f) => l.slice(0, 10).map(f).join(", ") + (l.length > 10 ? ", …" : ""), pm = (l, f) => l.map((v) => (v < 0 ? `(${f(v)})` : f(v))).join(" × ");
    push(0, ["Tích của mọi số, trừ chính nó", "The product of all the others"], ["Ô thứ i của kết quả là tích của <b>mọi số khác</b>. Đi tuyến tính và <b>không dùng phép chia</b>.", "Cell i of the result is the product of <b>all the other numbers</b>. Linear time and <b>no division</b>."], { a: 0, b: n });
    push(0, [`Kết quả: ${ls(answer, num)}`, `Result: ${ls(answer, numE)}`], n <= 6 ? [`Ví dụ ô 0: ${pm(A.slice(1), num)} = <b>${num(answer[0])}</b>.`, `For example cell 0: ${pm(A.slice(1), numE)} = <b>${numE(answer[0])}</b>.`] : ["Mỗi ô là tích của các ô còn lại.", "Each cell is the product of the rest."], { a: 0, b: n, fi: 1 });
    push(1, ["Nhân tất cả rồi chia cho từng số?", "Multiply all, then divide by each?"], zs ? [`Tích cả mảng là <b>0</b>, rồi phải tính <b>0 : 0</b>: hỏng. Đề cũng cấm phép chia.`, `The full product is <b>0</b>, and then we need <b>0 : 0</b>: broken. Division is forbidden anyway.`] : ["Đề cấm phép chia, và chỉ cần có <b>một số 0</b> là cách này hỏng. Còn nhân lại từ đầu cho từng ô thì tốn O(n²).", "Division is forbidden, and <b>a single 0</b> breaks it. Multiplying afresh for every cell costs O(n²)."], { a: 0, b: n, zr: 1 });
    push(2, ["Trừ ô i ra thì còn bên trái và bên phải", "Without cell i there is a left and a right part"], ["Tích bên trái của ô sau = tích bên trái của ô trước <b>nhân thêm một số</b>. Bên phải cũng vậy, đi ngược lại. Không có gì ở bên trái thì tích là 1.", "The left product of the next cell is the previous one <b>times one more number</b>. The right side works the same way backwards. With nothing on the left the product is 1."], { a: 0, b: n, rw: 1 });
    if (sm) { for (let i = 0; i < n; i++) push(2, [`Bên trái ô ${i}: ${num(L[i])}`, `Left of cell ${i}: ${numE(L[i])}`], i ? [`${num(L[i - 1])} × ${A[i - 1] < 0 ? `(${num(A[i - 1])})` : num(A[i - 1])} = <b>${num(L[i])}</b>.`, `${numE(L[i - 1])} × ${A[i - 1] < 0 ? `(${numE(A[i - 1])})` : numE(A[i - 1])} = <b>${numE(L[i])}</b>.`] : ["Bên trái không có số nào.", "There is nothing on the left."], { a: i + 1, b: n, rw: 1, at: i, sd: 0, lines: [0, 1] }); for (let i = n - 1; i >= 0; i--) push(2, [`Ô ${i}: ${num(L[i])} × ${R[i] < 0 ? `(${num(R[i])})` : num(R[i])} = ${num(answer[i])}`, `Cell ${i}: ${numE(L[i])} × ${R[i] < 0 ? `(${numE(R[i])})` : numE(R[i])} = ${numE(answer[i])}`], i < n - 1 ? [`Bên phải: ${num(R[i + 1])} × ${A[i + 1] < 0 ? `(${num(A[i + 1])})` : num(A[i + 1])} = <b>${num(R[i])}</b>. Nhân với bên trái là xong ô này.`, `On the right: ${numE(R[i + 1])} × ${A[i + 1] < 0 ? `(${numE(A[i + 1])})` : numE(A[i + 1])} = <b>${numE(R[i])}</b>. Times the left part and the cell is done.`] : ["Bên phải không có số nào, nên là 1.", "There is nothing on the right, so 1."], { a: n, b: i, rw: 1, at: i, sd: 1, lines: [2, 3] }); } else push(2, ["Hai lượt đi qua mảng", "Two passes over the array"], [`${num(n)} số, mỗi lượt ${num(n)} phép nhân.`, `${numE(n)} numbers, ${numE(n)} multiplications a pass.`], { a: 0, b: n, lines: [0, 1, 2, 3] });
    end([`<b>${ls(answer, num)}</b>.`, `<b>${ls(answer, numE)}</b>.`], ["Hai lượt: <b>O(n)</b>. Chỉ cần một biến ngoài mảng kết quả.", "Two passes: <b>O(n)</b>. Only one variable besides the result."], ["“Mọi thứ trừ i” = <b>phần trước i</b> ghép với <b>phần sau i</b>. Cả hai đều dồn được trong một lượt.", "“All but i” = <b>what comes before i</b> joined with <b>what comes after</b>. Each builds up in one pass."], { a: n, b: 0, rw: 1, fi: 1, lines: [4] });
    return { answer, steps, A, L: sm ? L : [], R: sm ? R : [], n, sm, as: ls(answer, num), answer };
  },

  draw(st, g, { A, L, R, n, sm, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else { const sw = 72, u = Math.min(58, (W - sw - 4) / n), x0 = (W - sw - n * u) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, rh = 44, y1 = y + 34, mi = (v) => String(v).replace("-", "−"), rows = [[["mảng", "array"], A], [["bên trái", "left"], L], [["bên phải", "right"], R], [["kết quả", "result"], answer]]; A.forEach((_, i) => g.text("i" + i, X(i), y1 - 26, String(i), { size: 12, c: st.at === i ? "ink" : "soft", bold: st.at === i })); rows.forEach(([t, l], q) => { if (q && q < 3 && !st.rw) return; if (q === 3 && !st.rw && !st.fi) return; const yy = y1 + q * rh + (q === 3 ? 6 : 0); g.text("l" + q, x0 - 6, yy, g.t(t), { size: 13, c: q === 1 ? "g0" : q === 2 ? "g3" : q === 3 ? "g2" : "soft", bold: q > 0, a: "end" }); l.forEach((v, i) => { const on = q === 0 || (q === 1 ? i < st.a : q === 2 ? i >= st.b : st.fi || i >= st.b), me = st.at === i && (q === 0 || (st.sd ? q > 1 : q === 1)), s = on ? mi(v) : "", lf = q === 0 && st.at != null && i < st.at && st.sd === 0, rf = q === 0 && st.at != null && i > st.at && st.sd === 1, c = !on ? "line" : q === 0 ? (me ? "g1" : lf ? "g0" : rf ? "g3" : st.zr && !v ? "red" : "ink") : ["", "g0", "g3", "g2"][q]; g.box("c" + q + "_" + i, X(i), yy, u - 5, 34, { t: s, size: Math.max(11, Math.min(17, ((u - 8) / Math.max(1, s.length)) * 1.5)), bold: true, r: 6, c, fill: !on ? "none" : me && q ? "solid" : "tint", on: me && !q }); }); }); y = y1 + 3 * rh + 30; }
    if (st.done) ans(["[" + as + "]", "[" + as.replace(/\./g, ",") + "]"]);
    g.text("floor", 0, y, "");
  },
};
