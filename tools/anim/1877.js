const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1877, Minimize Maximum Pair Sum in Array. The largest number must be paired with something, and the smallest one hurts the least. After sorting, pair from both ends towards the middle. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of even length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 5, 1, 4, 3, 6, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 2, 3]] },
    ex1: { name: ["Mọi số bằng nhau", "All equal"], input: [[4, 4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(1, 5), () => r(1, 15))];
  },
  code: [
    ["sắp xếp tăng dần,     i = đầu,     j = cuối", "sort in increasing order,     i = first,     j = last"],
    ["khi i < j:", "while i < j:"],
    ["    lớn nhất = lớn hơn giữa nó và số i + số j", "    best = max(best, number i + number j)"],
    ["    i + 1,     j − 1", "    i + 1,     j − 1"],
    ["trả về lớn nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice().sort((a, b) => a - b), h = n / 2, sm = n <= 10 && S[n - 1] <= 999; let answer = 0; const T = []; for (let i = 0; i < h; i++) { const v = S[i] + S[n - 1 - i], up = v > answer; answer = Math.max(answer, v); if (sm) T.push({ i, v, up, best: answer }); } const N = Array.from({ length: h }, (_, i) => [2 * i, 2 * i + 1]), P = Array.from({ length: h }, (_, i) => [i, n - 1 - i]), nb = n > 1 ? S[n - 1] + S[n - 2] : 0;
    push(0, ["Chia thành cặp cho đều nhất", "Split into pairs as evenly as possible"], ["Mỗi số thuộc đúng một cặp. Muốn <b>tổng cặp lớn nhất</b> càng nhỏ càng tốt.", "Every number belongs to exactly one pair. We want <b>the largest pair sum</b> to be as small as possible."], { a: A, P: [] });
    push(0, [`Nhỏ nhất có thể: ${num(answer)}`, `The smallest possible: ${numE(answer)}`], ["Không cách ghép nào có tổng cặp lớn nhất thấp hơn.", "No pairing has a lower largest sum."], { a: S, P });
    push(1, ["Ghép các số gần nhau?", "Pair numbers that are close?"], nb > answer ? [`Hai số lớn nhất đi cùng nhau: tổng <b>${num(nb)}</b>, trong khi chỉ cần ${num(answer)}.`, `The two largest end up together with sum <b>${numE(nb)}</b>, when ${numE(answer)} is possible.`] : ["Ở đây không khác gì, nhưng thường thì hai số lớn nhất đi cùng nhau sẽ cho <b>tổng rất to</b>.", "No difference here, but usually putting the two largest together gives <b>a huge sum</b>."], { a: S, P: N, bad: nb > answer });
    push(2, ["Lớn nhất đi với nhỏ nhất", "The largest goes with the smallest"], ["Số lớn nhất kiểu gì cũng phải ghép. Đổi cho nó đi với số nhỏ nhất thì <b>không tổng nào tăng quá mức cũ</b>.", "The largest must be paired anyway. Swapping it to the smallest <b>never pushes any sum above the old largest</b>."], { a: S, P: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${S[t.i]} + ${S[n - 1 - t.i]} = ${t.v}`, `${S[t.i]} + ${S[n - 1 - t.i]} = ${t.v}`], t.up ? [`Lớn nhất bây giờ là <b>${t.best}</b>.`, `The largest is now <b>${t.best}</b>.`] : [`Không vượt ${t.best}.`, `It doesn’t exceed ${t.best}.`], { a: S, P: P.slice(0, t.i + 1), now: t.i, best: t.best, lines: [1, 2, 3] })); else push(2, ["Ghép từ hai đầu vào giữa", "Pair from both ends inwards"], ["Giữ tổng lớn nhất.", "Keep the largest sum."], { lines: [1, 2, 3] });
    end([`Tổng cặp lớn nhất, nhỏ nhất có thể: <b>${num(answer)}</b>.`, `The largest pair sum can be as low as <b>${numE(answer)}</b>.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Muốn các nhóm đều nhau? Cho <b>lớn nhất đi với nhỏ nhất</b>, rồi thử đổi chỗ để chứng minh.", "Want balanced groups? Put <b>the largest with the smallest</b>, and prove it by swapping."], { a: S, P, best: answer, lines: [4] });
    return { answer, steps, S: sm ? S : [], n, h, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, n, h, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "g2"], u = Math.min(38, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yc = y + 66, own = {}; st.P.forEach(([a, b], q) => { own[a] = q; own[b] = q; }); st.a.forEach((v, i) => { const q = own[i]; g.box("a" + i, X(i), yc, u - 5, 34, { t: String(v), size: v > 99 ? 12 : 16, bold: true, r: 6, c: q == null ? "g0" : C[q % 5], fill: q == null ? "pane" : "tint", on: st.now === q && q != null }); }); st.P.forEach(([a, b], q) => g.line("p" + q, X(a), yc - 18, X(b), yc - 18, { c: C[q % 5], w: 2.2, bend: Math.min(40, 10 + (b - a) * 4.5) })); y = yc + 32; if (st.P.length) { const all = [...S].slice(-2).reduce((a, b) => a + b, 0), H = 96, ph = (v) => (v / all) * H, w = Math.min(54, (W - 60) / h), B = (q) => W / 2 + (q - (h - 1) / 2) * w, yb = y + 18 + H; let mx = 0; st.P.forEach(([a, b], q) => { const lo = st.a[a], hi = st.a[b], s = lo + hi; mx = Math.max(mx, s); g.box("h" + q, B(q), yb - ph(hi) / 2, w - 16, ph(hi), { t: ph(hi) > 16 ? String(hi) : "", size: 13, bold: true, r: 2, c: C[q % 5], fill: "tint" }); g.box("l" + q, B(q), yb - ph(hi) - ph(lo) / 2, w - 16, ph(lo), { t: ph(lo) > 16 ? String(lo) : "", size: 13, bold: true, r: 2, c: C[q % 5], fill: "pane" }); g.text("s" + q, B(q), yb + 13, String(s), { size: 15, bold: true, c: C[q % 5] }); }); g.line("ax", B(0) - w / 2, yb, B(h - 1) + w / 2, yb, { c: "soft", w: 1.6 }); g.line("mx", B(0) - w / 2 - 6, yb - ph(mx), B(h - 1) + w / 2 + 6, yb - ph(mx), { c: st.bad ? "red" : "g2", w: 2.4, dash: true, layer: 2 }); g.text("mv", B(h - 1) + w / 2 + 6, yb - ph(mx) - 11, String(mx), { size: 15, bold: true, c: st.bad ? "red" : "g2" }); y = yb + 28; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
