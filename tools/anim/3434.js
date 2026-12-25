const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3434, Maximum Frequency After Subarray Operation. Adding one number to a piece turns a single value v into k and spoils the k's already there. Score +1 for v and −1 for k, and the best piece is a maximum subarray. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 2, 2, 4, 2, 3, 4, 1], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6], 1] },
    ex1: { name: ["Đã đủ sẵn", "Already perfect"], input: [[5, 5, 5], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = [r(1, 3), r(4, 6), r(7, 9)]; return [arr(r(6, 9), () => w[r(0, 2)]), w[r(0, 2)]];
  },
  code: [
    ["gốc = số phần tử bằng k,   lời nhất = 0", "base = how many equal k,   best gain = 0"],
    ["với mỗi giá trị v khác k có trong mảng:   đang = 0", "for each value v ≠ k in the array:   run = 0"],
    ["    với mỗi x từ trái sang:", "    for each x from the left:"],
    ["        x = v:   đang += 1,     x = k:   đang −= 1", "        x = v:   run += 1,     x = k:   run −= 1"],
    ["        đang < 0:   đang = 0", "        run < 0:   run = 0"],
    ["        lời nhất = max(lời nhất, đang)", "        best gain = max(best gain, run)"],
    ["trả về gốc + lời nhất", "return base + best gain"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, bs = A.filter((x) => x === k).length, V = [...new Set(A)].filter((v) => v !== k), T = [], sm = n <= 11 && V.length <= 6; let g0 = 0, B = null; for (const v of V) { let c = 0, st = 0, b = 0, sg = null; const R = [], P = []; A.forEach((x, i) => { const p = x === v ? 1 : x === k ? -1 : 0; if (c === 0) st = i; c += p; if (c < 0) c = 0; if (sm) { P.push(p); R.push(c); } if (c > b) { b = c; sg = [st, i]; } }); if (sg) while (sg[0] < sg[1] && A[sg[0]] !== v) sg[0]++; const o = g0; if (b > g0) { g0 = b; B = { v, sg }; } if (sm) T.push({ v, P, R, b, sg, o, g: g0 }); } const answer = bs + g0, af = B && sm ? A.map((x, i) => (i >= B.sg[0] && i <= B.sg[1] ? x + k - B.v : x)) : [...A], nn = (x) => (x < 0 ? "− " + num(-x) : "+ " + num(x)), ne = (x) => (x < 0 ? "− " + numE(-x) : "+ " + numE(x));
    push(0, ["Cộng một số vào một đoạn, đúng một lần", "Add one number to one piece, once"], [`Muốn có <b>nhiều số ${num(k)} nhất</b> sau đó. Ban đầu có ${num(bs)}.`, `Afterwards we want <b>as many ${numE(k)}s as possible</b>. There ${bs === 1 ? "is" : "are"} ${numE(bs)} now.`], {});
    push(0, [`Được nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], B ? [`Cộng ${num(k - B.v)} vào đoạn từ ${B.sg[0]} tới ${B.sg[1]}.`, `Add ${numE(k - B.v)} to the piece from ${B.sg[0]} to ${B.sg[1]}.`] : ["Không cần đổi gì.", "Nothing needs to change."], { af: true, sg: B && B.sg });
    push(1, ["Thử mọi đoạn và mọi số cộng?", "Try every piece and every number?"], ["Riêng số đoạn đã là <b>5 tỉ</b> với n = 100.000.", "The pieces alone number <b>5 billion</b> for n = 100,000."], {});
    push(1, ["Chỉ đếm giá trị nhiều nhất?", "Just count the most common value?"], [`Không đủ: đoạn đó có thể <b>làm hỏng</b> những số ${num(k)} nằm giữa.`, `Not enough: the piece may <b>spoil</b> the ${numE(k)}s inside.`], {});
    push(2, ["Chỉ một giá trị v thành k", "Only one value v becomes k"], [`Cộng k − v: mỗi v trong đoạn <b>lời 1</b>, mỗi ${num(k)} trong đoạn <b>mất 1</b>, số khác kệ.`, `Adding k − v: each v inside <b>gains 1</b>, each ${numE(k)} inside <b>loses 1</b>, others do not matter.`], { lines: [0, 1] });
    T.forEach((t) => { push(2, [`Thử v = ${num(t.v)}: chấm điểm`, `Try v = ${numE(t.v)}: give scores`], [`+1 cho mỗi ${num(t.v)}, −1 cho mỗi ${num(k)}. Cần <b>đoạn có tổng lớn nhất</b>.`, `+1 for each ${numE(t.v)}, −1 for each ${numE(k)}. We need <b>the piece with the largest sum</b>.`], { v: t.v, P: t.P, g: t.o, lines: [1, 3] }); push(2, [`v = ${num(t.v)}: lời nhất ${num(t.b)}`, `v = ${numE(t.v)}: best gain ${numE(t.b)}`], t.b > t.o ? [`Cộng dồn, âm thì về 0. Cao nhất là <b>${num(t.b)}</b>, kỷ lục mới.`, `Add up, resetting below 0. The peak is <b>${numE(t.b)}</b>, a new record.`] : [`Cao nhất là ${num(t.b)}, không hơn ${num(t.o)}.`, `The peak is ${numE(t.b)}, not above ${numE(t.o)}.`], { v: t.v, P: t.P, R: t.R, pk: t.b, sg: t.sg, g: t.g, lines: [2, 3, 4, 5] }); }); if (!V.length) push(2, ["Mọi số đã bằng k", "Everything already equals k"], ["Không có v nào để thử.", "There is no v to try."], { lines: [1] });
    end([`${num(bs)} + ${num(g0)} = <b>${num(answer)}</b>.`, `${numE(bs)} + ${numE(g0)} = <b>${numE(answer)}</b>.`], ["Nhiều nhất 50 giá trị, mỗi giá trị một lượt: <b>O(50 · n)</b>.", "At most 50 values, one pass each: <b>O(50 · n)</b>."], ["Mỗi phần tử <b>lời hoặc lỗ</b> khi vào đoạn? Đó là đoạn con tổng lớn nhất.", "Each element <b>gains or costs</b> when included? That is maximum subarray."], { af: true, sg: B && B.sg, lines: [6] });
    return { answer, steps, A, k, sm, af, bs };
  },

  draw(st, g, { A, k, sm, af, bs, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const inS = (i) => st.sg && i >= st.sg[0] && i <= st.sg[1], o = { side: ["nums", ["điểm", "score"], ["cộng dồn", "running"], ["sau đó", "after"]], sw: 62, max: 42, h: 33, size: 16 }, E = A.map(() => ""); table("t", [A, st.P ? st.P.map((p) => (p > 0 ? "+1" : p < 0 ? "−1" : "0")) : E, st.R || E, st.af ? af : E], (v, i, j) => { if (i === 0) return A[j] === k ? (inS(j) && st.sg ? "red!" : "g3") : A[j] === st.v ? "g1" + (inS(j) ? "!" : "") : inS(j) ? "!" : st.v ? "-" : ""; if (v === "") return "~"; if (i === 1) return v === "+1" ? "g1" : v === "−1" ? "red" : "-"; if (i === 2) return st.pk && v === st.pk && inS(j) && j === st.sg[1] ? "g2!" : v ? "g2" : "-"; return v === k ? "g2!" : "-"; }, o); note("n", [`tím: số ${k} có sẵn; viền đậm: đoạn được cộng`, `purple: ${k}s already there; thick: the piece`], { size: 13 });
    if (st.g != null && !st.done) chips("z", [[`có sẵn: ${bs}`, `base: ${bs}`], [`lời nhất: ${st.g}`, `best gain: ${st.g}`]], (_, i) => (i ? "g4" : "g3"), { size: 14 }); }
    if (st.done) ans([`${answer} số ${k}`, `${answer} time${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
