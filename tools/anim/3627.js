const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3627, Maximum Median Sum of Subsequences of Size 3. Every median needs one larger value above it, which is wasted, and one smaller below. So pair the two largest left and spend the cheapest value as the filler. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of length 3, 6, 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 3, 9, 5, 1, 10, 2, 7, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 2, 1, 3]] },
    ex1: { name: ["Nhiều số bằng nhau", "Many equal values"], input: [[1, 1, 10, 10, 10, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(3 * r(2, 4), () => r(1, 15))];
  },
  code: [
    ["sắp nums tăng dần", "sort nums"],
    ["tổng = 0", "total = 0"],
    ["với i = n − 2,   n − 4,   …   dừng ở n / 3:", "for i = n − 2,   n − 4,   …   down to n / 3:"],
    ["    tổng += nums[i]      (nums[i + 1] đứng trên, một số nhỏ đứng dưới)", "    total += nums[i]      (nums[i + 1] sits above, a small one below)"],
    ["return tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A].sort((a, b) => a - b), k = n / 3, T = []; let s = 0; for (let t = 0; t < k; t++) { const i = n - 2 - 2 * t; s += B[i]; T.push({ t, lo: t, i, s }); } const answer = s; let nv = 0; for (let t = 0; t < k; t++) nv += B[3 * t + 1];
    push(0, ["Chia thành các bộ ba", "Split into triples"], ["Mỗi bộ được điểm bằng số <b>đứng giữa</b> khi sắp thứ tự.", "Each triple scores its <b>middle</b> value."], {});
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `The best total: ${numE(answer)}`], ["Phải dùng hết mọi số.", "Every number must be used."], { t: k });
    push(1, ["Sắp xếp rồi cắt đều từng ba số?", "Sort and cut every three?"], nv === answer ? ["Ở đây ra đúng đáp án, nhưng thường thì <b>phí các số lớn</b>.", "It happens to work here, but it usually <b>wastes large values</b>."] : [`Chỉ được <b>${num(nv)}</b>. Số lớn bị dùng làm số nhỏ nhất của bộ.`, `That gives only <b>${numE(nv)}</b>. Large values end up as the smallest of a triple.`], { cut: true });
    push(1, ["Lấy số lớn nhất làm số giữa?", "Make the largest a middle?"], ["Không được: trên số giữa phải có <b>một số không nhỏ hơn</b>.", "Impossible: above a middle there must be <b>one that is no smaller</b>."], { so: true });
    push(2, ["Mỗi bộ phí hai số", "Each triple wastes two values"], ["Phí số nhỏ nhất thì rẻ. Số đứng trên thì nên là <b>số lớn nhất còn lại</b>, để số giữa là số lớn thứ hai.", "Wasting the smallest is cheap. The one above should be <b>the largest left</b>, so the middle is the second largest."], { so: true, lines: [0] });
    T.slice(0, 12).forEach((q) => push(2, [`Bộ ${q.t + 1}: ${num(B[q.lo])}, ${num(B[q.i])}, ${num(B[q.i + 1])}`, `Triple ${q.t + 1}: ${numE(B[q.lo])}, ${numE(B[q.i])}, ${numE(B[q.i + 1])}`], [`Số giữa là <b>${num(B[q.i])}</b>. Tổng: ${num(q.s)}.`, `The middle is <b>${numE(B[q.i])}</b>. Total: ${numE(q.s)}.`], { t: q.t + 1, cur: q.t, s: num(q.s), lines: [2, 3] }));
    push(2, ["Vì sao không thể hơn?", "Why not better?"], ["Số giữa lớn thứ t cần t số đứng trên và t − 1 số giữa lớn hơn. Nó <b>không vượt được</b> số lớn thứ 2t.", "The t-th largest middle has t values above plus t − 1 larger middles. It <b>cannot beat</b> the 2t-th largest value."], { t: k, lines: [3] });
    end([`Tổng: <b>${num(answer)}</b>.`, `Total: <b>${numE(answer)}</b>.`], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Phải hi sinh vài phần tử? Hi sinh <b>thứ rẻ nhất</b>.", "Must you sacrifice something? Give up <b>the cheapest</b>."], { t: k, lines: [4] });
    return { answer, steps, A, B, n, shown: num(answer) };
  },

  draw(st, g, { A, B, n, shown, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mc = Math.min(52, (W - 10) / n), big = Math.max(...A) > 9999, k = n / 3, L = st.t != null || st.cut || st.so ? B : A, co = ["g0", "g1", "g2", "g3", "g4"], tr = (i) => (st.cut ? Math.floor(i / 3) : i < k ? i : k - 1 - Math.floor((i - k) / 2)), mid = (i) => (st.cut ? i % 3 === 1 : i >= k && (i - k) % 2 === 0), use = (i) => st.cut || (st.t != null && tr(i) < st.t); y += 22;
    const q = bars("b", L, 130, (v, i) => (use(i) ? co[tr(i) % 5] + (st.cur === tr(i) || mid(i) ? "!" : "") : ""), { max: mc, size: big ? 8 : undefined });
    L.forEach((v, i) => { if (use(i) && mid(i)) g.text("m" + i, q.X(i), q.Y(v) - 11, "★", { size: 15, c: co[tr(i) % 5] }); });
    if (st.t != null || st.cut) { for (let t = 0; t < k; t++) { const on = st.cut || t < st.t, I = L.map((_, i) => i).filter((i) => tr(i) === t); if (n <= 12) g.line("j" + t, q.X(I[0]), y + 6 + t * 9, q.X(I[2]), y + 6 + t * 9, { c: on ? co[t % 5] : "line", w: 3, dim: !on }); I.forEach((i) => { if (n <= 12) g.box(`d${t}_${i}`, q.X(i), y + 6 + t * 9, 8, 8, { r: 4, ...look(on ? co[t % 5] + "#" : "-") }); }); } if (n <= 12) y += k * 9 + 8; note("n", ["mỗi màu là một bộ, ★: số giữa", "one color per triple, ★: its middle"], { size: 13 }); } else if (st.so) note("so", ["đã sắp xếp", "sorted"], { size: 13 });
    if (st.s) chips("z", [[`tổng: ${st.s}`, `total: ${st.s}`]], () => "g4"); if (st.done) ans([`tổng ${shown}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
