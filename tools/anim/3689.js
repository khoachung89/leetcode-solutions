const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3689, Maximum Total Subarray Value I. No subarray can beat the spread of the whole array, and the same subarray may be chosen again. So choose the whole array k times. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 5, 9, 6], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2], 2] },
    ex1: { name: ["Mọi số bằng nhau", "All numbers equal"], input: [[3, 3, 3], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, 12)), r(1, 5)];
  },
  code: [
    ["lớn = max(nums),   nhỏ = min(nums)", "hi = max(nums),   lo = min(nums)"],
    ["return k · (lớn − nhỏ)", "return k · (hi − lo)"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, hi = Math.max(...A), lo = Math.min(...A), d = hi - lo, answer = k * d, ih = A.indexOf(hi); let il = A.indexOf(lo); A.forEach((v, i) => { if (v === lo && Math.abs(i - ih) < Math.abs(il - ih)) il = i; }); const a = Math.min(ih, il), z = Math.max(ih, il), E = []; if (n > 1) for (const [p, q] of [[0, Math.min(1, n - 1)], [Math.floor(n / 2), n - 1], [Math.floor(n / 3), Math.min(n - 1, Math.floor(n / 3) + 2)]]) { if (q > p && !E.some((e) => e[0] === p && e[1] === q) && (p || q < n - 1)) { const s = A.slice(p, q + 1), x = Math.max(...s), y2 = Math.min(...s); E.push([p, q, x, y2]); } }
    push(0, ["Giá trị = lớn nhất − nhỏ nhất", "Value = largest − smallest"], [`Chọn đúng <b>${num(k)}</b> đoạn liên tiếp, <b>được chọn trùng</b>, để tổng giá trị lớn nhất.`, `Choose exactly <b>${numE(k)}</b> contiguous part${es(k)}, <b>repeats allowed</b>, with the largest total value.`], { sg: null });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], [`Mỗi đoạn được nhiều nhất <b>${num(d)}</b>.`, `Each part gives at most <b>${numE(d)}</b>.`], { sg: [0, n - 1], hl: true });
    push(1, ["Liệt kê rồi lấy k giá trị lớn nhất?", "List them all and take the top k?"], ["50.000 phần tử có hơn <b>1 tỉ</b> đoạn. Mà cũng không cần, vì được chọn trùng.", "50,000 elements have over <b>1 billion</b> parts. And it is needless, since repeats are allowed."], { sg: null });
    push(1, ["Phải chọn k đoạn khác nhau?", "Must the k parts differ?"], ["Đọc kỹ: <b>được lặp lại</b>. Chữ này làm bài toán dễ hẳn.", "Read closely: <b>repeats are allowed</b>. That makes the task much easier."], { sg: null });
    E.forEach(([p, q, x, y2]) => push(2, [`Đoạn từ ${p} đến ${q}: giá trị ${num(x - y2)}`, `Part ${p} to ${q}: value ${numE(x - y2)}`], [`${num(x)} − ${num(y2)} = <b>${num(x - y2)}</b>.`, `${numE(x)} − ${numE(y2)} = <b>${numE(x - y2)}</b>.`], { sg: [p, q], hl: true, lines: [] }));
    push(2, ["Đoạn nhỏ không thể hơn cả mảng", "No part beats the whole array"], ["Số lớn nhất của nó <b>không vượt</b> số lớn nhất của mảng, số nhỏ nhất của nó <b>không thấp hơn</b>.", "Its largest is <b>no larger</b> than the array's, and its smallest is <b>no smaller</b>."], { sg: [0, n - 1], hl: true, lines: [0] });
    push(2, [`Cả mảng: ${num(hi)} − ${num(lo)} = ${num(d)}`, `Whole array: ${numE(hi)} − ${numE(lo)} = ${numE(d)}`], a === z ? ["Đây là mức cao nhất có thể.", "This is the best possible."] : [`Đoạn từ ${a} đến ${z} cũng đạt được, miễn là chứa <b>cả hai số đó</b>.`, `The part ${a} to ${z} reaches it too; it only has to contain <b>both numbers</b>.`], { sg: [a, z], hl: true, lines: [0] });
    push(2, [`Chọn nó ${num(k)} lần`, `Choose it ${numE(k)} time${es(k)}`], [`${num(k)} · ${num(d)} = <b>${num(answer)}</b>.`, `${numE(k)} · ${numE(d)} = <b>${numE(answer)}</b>.`], { sg: [0, n - 1], hl: true, k: true, lines: [1] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Một lượt tìm lớn nhất và nhỏ nhất: <b>thời gian tuyến tính</b>.", "One pass for the largest and smallest: <b>linear time</b>."], ["Trước khi tìm thuật toán khó, <b>đọc kỹ điều kiện</b> và tìm chặn trên.", "Before reaching for a hard algorithm, <b>read the conditions</b> and look for an upper bound."], { sg: [0, n - 1], hl: true, k: true, lines: [1] });
    return { answer, steps, A, k, n, d, mx: Math.max(1, hi) };
  },

  draw(st, g, { A, k, n, d, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(46, (W - 50) / n), H = 104, X = (i) => W / 2 - 14 + (i - (n - 1) / 2) * c, bs = y + H + 10, h = (v) => 5 + (H - 5) * v / mx, sg = st.sg, S = sg ? A.slice(sg[0], sg[1] + 1) : [], hi = Math.max(...S), lo = Math.min(...S), ih = sg ? sg[0] + S.indexOf(hi) : -1, il = sg ? sg[0] + S.lastIndexOf(lo) : -1;
    A.forEach((v, i) => { const inn = !sg || (i >= sg[0] && i <= sg[1]); g.box("b" + i, X(i), bs - h(v) / 2, c - 8, h(v), { r: 4, ...look(!inn ? "-" : st.hl && i === ih ? "g2!" : st.hl && i === il ? "g1!" : "g0") }); g.text("v" + i, X(i), bs + 14, v, { size: 16, bold: true, c: inn ? "ink" : undefined, a: inn ? 1 : 0.45 }); });
    if (st.hl && sg) { const x1 = X(sg[0]) - c / 2, x2 = X(n - 1) + c / 2 + 8; g.line("hh", x1, bs - h(hi), x2, bs - h(hi), { c: "g2", w: 1.8, dash: true, layer: 2 }); g.line("ll", x1, bs - h(lo), x2, bs - h(lo), { c: "g1", w: 1.8, dash: true, layer: 2 }); if (hi > lo) g.line("dd", x2 - 3, bs - h(lo), x2 - 3, bs - h(hi), { c: "g3", w: 3, layer: 2 }); g.text("dt", x2 + 13, bs - (h(hi) + h(lo)) / 2, hi - lo, { size: 16, bold: true, c: "g3" }); }
    y = bs + 26; note("n", st.hl ? ["xanh lá: lớn nhất; cam: nhỏ nhất; tím: giá trị", "green: largest; orange: smallest; purple: value"] : ["mảng nums", "nums"], { size: 13 }); if (st.k) chips("k", Array.from({ length: Math.min(k, 8) }, () => d).concat(k > 8 ? ["…"] : []), () => "g3", { size: 15, min: 38 }); else chips("kk", [`k = ${k}`], () => "g3", { size: 14 });
    if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
