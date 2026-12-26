const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3432, Count Partitions with Even Sum Difference. Moving the cut across x changes the difference by 2x, so its parity never changes and depends only on the total. An even total makes every cut count. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 10, 3, 7, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2]] },
    ex1: { name: ["Chỉ có một chỗ cắt", "Only one place to cut"], input: [[1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 12))];
  },
  code: [
    "total = sum(nums)",
    "if total % 2 == 0:",
    "    return len(nums) - 1",
    "return 0",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = A.reduce((a, b) => a + b, 0), D = []; let l = 0; for (let i = 0; i + 1 < n; i++) { l += A[i]; D.push({ c: i, l, r: T - l, d: 2 * l - T }); } const answer = T % 2 === 0 ? n - 1 : 0; if (D.filter((q) => Math.abs(A.slice(0, q.c + 1).reduce((a, b) => a + b, 0) - A.slice(q.c + 1).reduce((a, b) => a + b, 0)) % 2 === 0).length !== answer) throw new Error("recorded run differs from trying every cut");
    const even = T % 2 === 0, w = even ? "chẵn" : "lẻ", wE = even ? "even" : "odd", ds = (f) => D.slice(0, 8).map((q) => f(q.d)).join(", ") + (D.length > 8 ? ", …" : ""), z = { c: -1, upto: 0 }, fin = { c: -1, upto: n - 1 };
    push(0, ["Cắt mảng làm hai phần", "Cut the array in two"], ["Hai phần đều phải có số. Đếm số chỗ cắt mà <b>tổng trái trừ tổng phải</b> là số <b>chẵn</b>.", "Both parts must be non-empty. Count the cuts where <b>left sum minus right sum</b> is <b>even</b>."], z);
    push(0, [`Đáp án: ${num(answer)} trên ${num(n - 1)} chỗ cắt`, `The answer: ${numE(answer)} of ${numE(n - 1)} cut${es(n - 1)}`], [`Các hiệu lần lượt: ${ds(num)}. ${n === 2 ? `Hiệu này là số ${w}.` : `Tất cả đều <b>${w}</b>.`}`, `The difference${es(n - 1)}: ${ds(numE)}. ${n === 2 ? `It is ${wE}.` : `All of them are <b>${wE}</b>.`}`], fin);
    push(1, ["Chỗ cắt nào cũng cộng lại từ đầu?", "Add everything again for each cut?"], [`${num(n - 1)} chỗ cắt, mỗi chỗ cộng đủ ${num(n)} số: ${num((n - 1) * n)} số phải cộng, tức <b>O(n²)</b>. Dùng tổng dồn thì còn O(n), nhưng vẫn phải thử từng chỗ.`, `${numE(n - 1)} cut${es(n - 1)}, ${numE(n)} numbers to add each time: ${numE((n - 1) * n)} in all, that is <b>O(n²)</b>. Running sums bring it to O(n), but each cut is still tried.`], z);
    push(1, ["Hiệu đổi, nhưng chẵn lẻ thì không", "The difference changes, its parity does not"], ["Dời một số x từ phải sang trái: trái tăng x, phải giảm x, nên hiệu tăng <b>2x</b>. Mà 2x luôn chẵn.", "Move a number x from right to left: the left gains x and the right loses x, so the difference grows by <b>2x</b>. And 2x is always even."], z);
    D.slice(0, 12).forEach((q, i) => push(2, i ? [`Dời ${num(A[i])} sang trái: hiệu tăng ${num(2 * A[i])}`, `Move ${numE(A[i])} to the left: up by ${numE(2 * A[i])}`] : [`Chỗ cắt đầu tiên: hiệu ${num(q.d)}`, `The first cut: difference ${numE(q.d)}`], i ? [`${num(q.l)} − ${num(q.r)} = <b>${num(q.d)}</b>. Vẫn là số ${w}.`, `${numE(q.l)} − ${numE(q.r)} = <b>${numE(q.d)}</b>. Still ${wE}.`] : [`${num(q.l)} − ${num(q.r)} = <b>${num(q.d)}</b>, là số ${w}.`, `${numE(q.l)} − ${numE(q.r)} = <b>${numE(q.d)}</b>, which is ${wE}.`], { c: q.c, upto: i + 1, mv: i || -1, lines: [] }));
    push(2, [`Chỉ cần tổng cả mảng: ${num(T)}`, `Only the total matters: ${numE(T)}`], [`Hiệu = 2 × trái − tổng, nên hiệu chẵn hay lẻ là theo <b>tổng cả mảng</b>. Ở đây ${num(T)} là số <b>${w}</b>.`, `Difference = 2 × left − total, so its parity is that of the <b>total</b>. Here ${numE(T)} is <b>${wE}</b>.`], { c: -1, upto: n - 1, tot: 1, lines: [0, 1] });
    push(2, even ? [`Tổng chẵn: cả ${num(n - 1)} chỗ cắt đều được`, `Even total: ${n === 2 ? "the only cut counts" : `all ${numE(n - 1)} cuts count`}`] : ["Tổng lẻ: không chỗ cắt nào được", "Odd total: no cut counts"], even ? [`${num(n)} số thì có <b>${num(n - 1)}</b> khe để cắt.`, `${numE(n)} numbers have <b>${numE(n - 1)}</b> gap${es(n - 1)} between them.`] : ["Mọi hiệu đều lẻ, trả về 0.", "Every difference is odd, so return 0."], { c: -1, upto: n - 1, tot: 1, all: 1, lines: even ? [2] : [3] });
    end([`Có <b>${num(answer)}</b> chỗ cắt cho hiệu chẵn.`, `<b>${numE(answer)}</b> cut${es(answer)} give${answer === 1 ? "s" : ""} an even difference.`], ["Chỉ cộng mảng một lần: <b>O(n)</b>, bộ nhớ O(1).", "Just one sum over the array: <b>O(n)</b>, with O(1) memory."], ["Hỏi về chẵn lẻ? Viết biểu thức ra và <b>bỏ đi các phần 2 × …</b>; thường còn lại rất ít.", "A question about parity? Write the formula and <b>drop every 2 × …</b> part; very little is usually left."], { ...fin, tot: 1, all: 1 });
    return { answer, steps, A, n, T, D, even, as: num(answer) };
  },

  draw(st, g, { A, n, T, D, even, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), cut = st.c >= 0; y += 6;
    const R = cells("a", A, (v, i) => (cut ? (i <= st.c ? "g0" : "g3") + (i === st.mv ? "#" : "") : "soft"), { max: 48, idx: false });
    if (st.all) for (let i = 0; i + 1 < n; i++) { const x = (R.X(i) + R.X(i + 1)) / 2; g.line("k" + i, x, R.y - 25, x, R.y + 25, { c: even ? "g2" : "red", w: 3, layer: 2 }); }
    if (cut) { const x = (R.X(st.c) + R.X(st.c + 1)) / 2; g.line("cut", x, R.y - 25, x, R.y + 25, { c: "g1", w: 4, layer: 2 }); }
    y += 6; if (cut) { const q = D[st.c]; chips("s", [[`trái: ${q.l}`, `left: ${q.l}`], [`phải: ${q.r}`, `right: ${q.r}`]], (v, i) => (i ? "g3" : "g0"), { min: 96 }); } else if (st.tot) chips("s", [[`tổng: ${T}, ${even ? "chẵn" : "lẻ"}`, `total: ${T}, ${even ? "even" : "odd"}`]], () => (even ? "g2#" : "red"), { min: 130 }); else y += 40;
    note("h", ["hiệu ở từng chỗ cắt", "difference at each cut"], { size: 13.5, c: "soft" });
    cells("d", D.map((q, i) => (i < st.upto ? m(q.d) : "?")), (v, i) => (i >= st.upto ? "line~" : (even ? "g2" : "red") + (i === st.c ? "!" : "")), { max: 48, w: R.c * (n - 1), idx: false, h: 34 });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
