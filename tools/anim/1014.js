const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1014, Best Sightseeing Pair. Split the score into two parts, one for the left place and one for the right. Then sweep once and remember only the best left part met so far. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of places.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 3, 6, 5, 1, 2, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 1, 5, 2, 6]] },
    ex1: { name: ["Giảm dần", "Going down"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(1, 12))];
  },
  code: [
    ["điểm = (giá trị[i] + i)     + (giá trị[j] − j)", "score = (value[i] + i)     + (value[j] − j)"],
    ["trái tốt nhất = giá trị[0] + 0", "best left = value[0] + 0"],
    ["với j = 1, 2, …:", "for j = 1, 2, …:"],
    ["    đáp án = lớn hơn của (đáp án,     trái tốt nhất + giá trị[j] − j)", "    answer = max(answer,     best left + value[j] − j)"],
    ["    trái tốt nhất = lớn hơn của (nó,     giá trị[j] + j)", "    best left = max(itself,     value[j] + j)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let li = 0, answer = -1e9, p = null; for (let j = 1; j < n; j++) { const v = A[li] + li + A[j] - j, im = v > answer; if (im) { answer = v; p = [li, j]; } const o = li; if (A[j] + j > A[li] + li) li = j; if (n <= 10) S.push({ j, l: o, v, im, b: answer, nl: li, up: li !== o }); } const bi = A.map((_, i) => i).sort((a, b) => A[b] - A[a] || a - b).slice(0, 2).sort((a, b) => a - b), bv = A[bi[0]] + A[bi[1]] + bi[0] - bi[1], sm = n <= 9 && Math.max(...A) < 1000;
    push(0, ["Cặp điểm tham quan tốt nhất", "The best pair of places"], ["Điểm của một cặp là <b>hai giá trị cộng lại, trừ khoảng cách</b> giữa chúng. Tìm điểm lớn nhất.", "A pair scores <b>both values added, minus the distance</b> between them. Find the largest score."], {});
    push(0, [`Điểm lớn nhất: ${num(answer)}`, `The largest score: ${numE(answer)}`], [`${num(A[p[0]])} + ${num(A[p[1]])} − ${num(p[1] - p[0])}.`, `${numE(A[p[0]])} + ${numE(A[p[1]])} − ${numE(p[1] - p[0])}.`], { p });
    push(1, ["Chọn hai giá trị lớn nhất?", "Take the two largest values?"], bv < answer ? [`${num(A[bi[0]])} + ${num(A[bi[1]])} − ${num(bi[1] - bi[0])} = <b>${num(bv)}</b>: chưa tốt nhất, vì chúng đứng quá xa nhau.`, `${numE(A[bi[0]])} + ${numE(A[bi[1]])} − ${numE(bi[1] - bi[0])} = <b>${numE(bv)}</b>: not the best, they are too far apart.`] : [`Lần này đúng là ${num(bv)}, nhưng nếu chúng đứng xa nhau thì khoảng cách ăn hết điểm. Còn thử mọi cặp thì quá chậm.`, `This time ${numE(bv)} is right, but far apart they lose too much to distance. And trying all pairs is too slow.`], { p: bi, bad: bv < answer });
    push(2, ["Tách điểm thành hai phần", "Split the score in two"], ["Phần bên trái chỉ phụ thuộc i: <b>giá trị + i</b>. Phần bên phải chỉ phụ thuộc j: <b>giá trị − j</b>. Với mỗi j, chỉ cần phần trái <b>lớn nhất</b> đứng trước nó.", "The left part depends only on i: <b>value + i</b>. The right part only on j: <b>value − j</b>. For each j we need just the <b>largest</b> left part before it."], { t: 1, l: 0, lines: [0, 1] });
    if (sm) S.forEach((s) => push(2, [`j = ${s.j}: ${A[s.l] + s.l} ${A[s.j] < s.j ? "−" : "+"} ${Math.abs(A[s.j] - s.j)} = ${num(s.v)}`, `j = ${s.j}: ${A[s.l] + s.l} ${A[s.j] < s.j ? "−" : "+"} ${Math.abs(A[s.j] - s.j)} = ${numE(s.v)}`], [`${s.im ? "<b>Tốt nhất tới giờ.</b> " : ""}${s.up ? `Phần trái mới ${A[s.j]} + ${s.j} = ${A[s.j] + s.j} lớn hơn, nhớ nó.` : "Phần trái cũ vẫn lớn nhất."}`, `${s.im ? "<b>The best so far.</b> " : ""}${s.up ? `The new left part ${A[s.j]} + ${s.j} = ${A[s.j] + s.j} is larger, remember it.` : "The old left part is still the largest."}`], { t: 1, p: [s.l, s.j], l: s.nl, b: s.b, bl: A[s.nl] + s.nl, u: 1, lines: s.up ? [2, 3, 4] : [2, 3] })); else push(2, ["Quét một lượt", "One sweep"], [`${num(n)} điểm.`, `${numE(n)} places.`], { lines: [2, 3, 4] });
    end([`Điểm lớn nhất: <b>${num(answer)}</b>.`, `The largest score: <b>${numE(answer)}</b>.`], ["Một lượt, một số cần nhớ: <b>O(n)</b>.", "One pass, one number to remember: <b>O(n)</b>."], ["Biểu thức có cả i lẫn j? Thử <b>tách phần của i và phần của j</b> ra.", "A formula with both i and j? Try to <b>pull the two parts apart</b>."], { p });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều điểm để vẽ)", "(too many places to draw)"]); else { const mn = (v) => String(v).replace("-", "−"), sw = 66, u = Math.min(46, (W - sw - 8) / n), x0 = W / 2 - (n * u + sw) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, cy = y + 66, c = st.bad ? "red" : "g2", fs = (v) => Math.max(11, Math.min(16, ((u - 9) / v.length) * 1.6)); if (st.p) { const [a, b] = st.p; g.line("ar", X(a), cy - 18, X(b), cy - 18, { c, w: 3, bend: Math.min(38, 12 + (b - a) * 5) }); } g.text("l0", x0 - 6, cy, ["giá trị", "value"], { size: 12.5, c: "soft", a: "end" }); A.forEach((v, i) => { const on = st.p && st.p.includes(i); g.box("v" + i, X(i), cy, u - 6, 34, { t: String(v), size: fs(String(v)), bold: true, r: 7, c: on ? c : "g0", fill: "tint", on }); g.text("x" + i, X(i), cy + 27, String(i), { size: 12.5, c: "soft" }); }); y = cy + 42; if (st.t) { [[["giá trị + i", "value + i"], 1, "g1"], [["giá trị − j", "value − j"], -1, "g3"]].forEach(([t, s, k], q) => { const y2 = y + 15; g.text("t" + q, x0 - 6, y2, t, { size: 12.5, bold: true, c: k, a: "end" }); A.forEach((v, i) => { const z = mn(v + s * i), on = st.u && st.p[q] === i, keep = q === 0 && st.l === i; g.box("r" + q + "." + i, X(i), y2, u - 6, 27, { t: z, size: fs(z), bold: true, r: 6, c: on || keep ? k : "line", ink: on || keep ? undefined : "soft", fill: on || keep ? "tint" : "pane", on: on || keep }); }); y += 33; }); y += 4; if (st.b != null) chips("ch", [g.t(["trái tốt nhất: ", "best left: "]) + st.bl, g.t(["đáp án: ", "answer: "]) + mn(st.b)], (v, i) => ["g1", "g2"][i], { size: 14, h: 27 }); } }
    if (st.done) ans([`điểm ${out}`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
