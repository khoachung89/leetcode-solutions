const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 786, K-th Smallest Prime Fraction. Guess a value x and count the fractions not above it, which one staircase walk can do. Too few means x must grow, too many means it must shrink. When the count is exactly k, the largest fraction counted is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random 1 and up to five small primes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 5, 7], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 5], 3] },
    ex1: { name: ["Phân số lớn nhất", "The largest fraction"], input: [[1, 2, 3, 5, 7, 11, 13], 21] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const P = [2, 3, 5, 7, 11, 13, 17, 19, 23].filter(() => r(0, 1)).slice(0, 6), a = [1, ...(P.length ? P : [7])]; return [a, r(1, (a.length * (a.length - 1)) / 2)];
  },
  code: [
    ["thấp = 0,     cao = 1", "low = 0,     high = 1"],
    ["lặp:     x = (thấp + cao) / 2", "repeat:     x = (low + high) / 2"],
    ["    đếm số phân số ≤ x bằng một lượt đi bậc thang,     nhớ phân số lớn nhất", "    count the fractions ≤ x in one staircase walk,     keep the largest"],
    ["    đếm = k:     trả về phân số lớn nhất ấy", "    count = k:     return that largest one"],
    ["    đếm < k:     thấp = x", "    count < k:     low = x"],
    ["    đếm > k:     cao = x", "    count > k:     high = x"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7 && A[n - 1] < 100, S = []; let lo = 0, hi = 1, answer = null; while (!answer) { const x = (lo + hi) / 2; let c = 0, p = 0, q = 1, j = 1; const J = []; for (let i = 0; i < n - 1; i++) { while (j < n && A[i] > x * A[j]) j++; c += n - j; J.push(j); if (j < n && p * A[j] < q * A[i]) { p = A[i]; q = A[j]; } } S.push({ x, lo, hi, c, p, q, J }); if (c === k) answer = [p, q]; else if (c < k) lo = x; else hi = x; } const tot = (n * (n - 1)) / 2, fx = (v) => String(+v.toFixed(4)), fv = (v) => fx(v).replace(".", ","), sh = S.length > 9 ? [...S.slice(0, 6), null, S.at(-1)] : S, fr = answer.join("/");
    push(0, [`Phân số nhỏ thứ ${num(k)}`, `Fraction number ${numE(k)} from the bottom`], [`Lấy hai số trong dãy, số <b>nhỏ chia số lớn</b>. Trong tất cả ${num(tot)} phân số ấy, phân số nào đứng thứ <b>${num(k)}</b> từ nhỏ lên?`, `Take two numbers of the list and divide the <b>smaller by the larger</b>. Of all ${numE(tot)} fraction${es(tot)}, which is number <b>${numE(k)}</b> from the smallest up?`], { i: -1 });
    push(0, [`Đó là ${fr}`, `It is ${fr}`], [`${fr} ≈ ${fv(answer[0] / answer[1])}.`, `${fr} ≈ ${fx(answer[0] / answer[1])}.`], { i: -1, a: 1 });
    push(1, ["Viết hết ra rồi sắp xếp?", "Write them all out and sort?"], ["1.000 số cho ra <b>gần 500.000</b> phân số, phải lưu và sắp hết chỉ để lấy <b>một</b>.", "1,000 numbers give <b>almost 500,000</b> fractions, all stored and sorted just to pick <b>one</b>."], { i: -1 });
    push(2, ["Hỏi ngược: có bao nhiêu phân số ≤ x?", "Ask instead: how many fractions are ≤ x?"], ["Trong bảng, sang phải thì nhỏ dần, xuống dưới thì lớn dần. Nên các ô ≤ x tạo thành <b>bậc thang</b>, đi một lượt là đếm xong. Số đếm <b>tăng theo x</b>, vậy chia đôi để tìm x.", "In the table values shrink to the right and grow downwards. So the cells ≤ x form a <b>staircase</b>, counted in one walk. The count <b>grows with x</b>, so halve the range to find x."], { i: 0, z: 1, lines: [0] });
    sh.forEach((t) => { if (!t) return push(2, [`Thêm ${S.length - 7} lần chia đôi`, `${S.length - 7} more halving${es(S.length - 7)}`], ["Khoảng còn lại ngày càng hẹp.", "The range keeps shrinking."], { i: 5, lines: [1, 2] }); const i = S.indexOf(t); push(2, [`x = ${fv(t.x)}: có ${num(t.c)}`, `x = ${fx(t.x)}: ${numE(t.c)}`], t.c === k ? [`Đúng ${num(k)}! Phân số lớn nhất trong đó, <b>${t.p}/${t.q}</b>, chính là số thứ ${num(k)}.`, `Exactly ${numE(k)}! The largest of them, <b>${t.p}/${t.q}</b>, is number ${numE(k)}.`] : t.c < k ? [`Chưa đủ ${num(k)}: x phải <b>lớn hơn</b>.`, `Fewer than ${numE(k)}: x must be <b>larger</b>.`] : [`Quá ${num(k)}: x phải <b>nhỏ hơn</b>.`, `More than ${numE(k)}: x must be <b>smaller</b>.`], { i, lines: [1, 2, t.c === k ? 3 : t.c < k ? 4 : 5] }); });
    end([`Đáp án: <b>[${answer.join(", ")}]</b>.`, `The answer is <b>[${answer.join(", ")}]</b>.`], ["Mỗi lượt đếm O(n), chia đôi khoảng 2·log(số lớn nhất) lần: <b>O(n log W)</b>.", "Each count is O(n), with about 2·log(largest number) halvings: <b>O(n log W)</b>."], ["Tìm \"thứ k\" khó thì hỏi <b>\"có bao nhiêu cái ≤ x\"</b> rồi chia đôi trên x.", "When \"the k-th\" is hard, ask <b>\"how many are ≤ x\"</b> and halve the range of x."], { i: S.length - 1, a: 1 });
    return { answer, steps, A: sm ? A : [], S: S.map((t) => ({ ...t, vx: fv(t.x), ex: fx(t.x) })), sm, n, k, answer };
  },

  draw(st, g, { A, S, sm, n, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const t = st.i >= 0 ? S[st.i] : null, cn = t && !st.z; if (!sm) note("bb", ["(quá nhiều phân số để vẽ)", "(too many fractions to draw)"]); else { const row = A.slice(0, -1).map((p, i) => A.slice(1).map((q, j) => (j + 1 > i ? `${p}/${q}` : ""))); note("hh", ["cột: mẫu số, hàng: tử số", "columns: below the line, rows: above it"], { size: 12, c: "soft" }); table("t", row, (v, i, j) => { if (!v) return "~-"; const a = A[i] === answer[0] && A[j + 1] === answer[1]; if (st.a && a) return "g2#"; return cn && A[i] <= t.x * A[j + 1] ? (A[i] === t.p && A[j + 1] === t.q ? "g1!" : "g1") : ""; }, { top: A.slice(1).map(String), side: A.slice(0, -1).map(String), sw: 26, max: 50, h: 28, size: 13.5 }); }
    y += 8; const x0 = 24, x1 = W - 24, ly = y + 26, X = (v) => x0 + v * (x1 - x0); g.line("ax", x0, ly, x1, ly, { c: "line", w: 4 }); if (t) g.line("rg", X(t.lo), ly, X(t.hi), ly, { c: "g0", w: 8 }); if (sm) A.forEach((p, i) => A.forEach((q, j) => { if (j > i) g.line("k" + i + "_" + j, X(p / q), ly - 6, X(p / q), ly + 6, { c: st.a && p === answer[0] && q === answer[1] ? "g2" : cn && p <= t.x * q ? "g1" : "soft", w: st.a && p === answer[0] && q === answer[1] ? 5 : 2, layer: 1 }); })); g.text("z0", x0, ly + 19, "0", { size: 12.5, c: "soft" }); g.text("z1", x1, ly + 19, "1", { size: 12.5, c: "soft" }); if (cn) { g.line("mx", X(t.x), ly - 15, X(t.x), ly + 11, { c: "red", w: 3, layer: 2 }); g.text("mt", Math.max(50, Math.min(W - 50, X(t.x))), ly - 23, "x = " + g.t([t.vx, t.ex]), { size: 13, bold: true, c: "red" }); } y = ly + 32; note("ct", cn ? [`≤ x: ${t.c} phân số, cần ${k}`, `≤ x: ${t.c}, wanted: ${k}`] : [" ", " "], { size: 14, bold: true });
    if (st.done) ans(answer.join("/"));
    g.text("floor", 0, y, "");
  },
};
