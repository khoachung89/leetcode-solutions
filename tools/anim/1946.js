const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1946, Largest Number After Mutating Substring. Earlier digits matter more, so start at the first digit that the table improves. Keep going while a digit does not get worse, and stop for good at the first one that does. Viewers play, pause, step or scrub, switch language, change speed and try random numbers and digit tables.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["7253146", [3, 0, 6, 8, 9, 5, 6, 4, 8, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["132", [9, 8, 5, 0, 3, 6, 4, 2, 6, 8]] },
    ex1: { name: ["Không nên đổi", "Better to change nothing"], input: ["5", [1, 4, 7, 5, 3, 2, 5, 6, 9, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 9)).join(""), arr(10, () => r(0, 9))];
  },
  code: [
    "i = 0",
    ["khi đổi[số i] ≤ số i:     i + 1          (chưa có lợi, bỏ qua)", "while change[digit i] ≤ digit i:     i + 1          (no gain yet, skip)"],
    ["khi đổi[số i] ≥ số i:", "while change[digit i] ≥ digit i:"],
    ["    thay số i bằng đổi[số i],     i + 1", "    replace digit i by change[digit i],     i + 1"],
    ["trả về các chữ số", "return the digits"],
  ],

  record([s, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...s].map(Number), n = D.length, o = D.slice(), T = []; let i = 0; const sm = n <= 10; while (i < n && C[D[i]] <= D[i]) { if (sm) T.push({ i, k: 0, o: o.slice() }); i++; } const a = i; while (i < n && C[D[i]] >= D[i]) { o[i] = C[D[i]]; if (sm) T.push({ i, k: C[D[i]] > D[i] ? 1 : 2, o: o.slice() }); i++; } const b = i; if (sm && b < n && a < n) T.push({ i: b, k: 3, o: o.slice() }); const answer = o.join(""), all = D.map((d) => C[d]), aw = all.join("") < answer;
    push(0, ["Đổi một đoạn để được số lớn nhất", "Change one stretch for the largest number"], ["Bảng cho biết mỗi chữ số đổi thành gì. Được chọn <b>một đoạn liền</b> (hoặc không chọn) rồi đổi mọi chữ số trong đoạn.", "The table says what each digit turns into. Choose <b>one contiguous stretch</b> (or none) and change every digit in it."], { o: D });
    push(0, sm ? [`Lớn nhất: ${answer}`, `The largest: ${answer}`] : ["Số lớn nhất", "The largest number"], a < n ? [`Đổi ${num(b - a)} chữ số, từ vị trí ${num(a)}.`, `Change ${numE(b - a)} digit${es(b - a)}, starting at index ${numE(a)}.`] : ["Không đổi gì là tốt nhất.", "Changing nothing is best."], { o, a, b });
    push(1, ["Đổi hết cả số?", "Change the whole number?"], aw ? [sm ? `Được <b>${all.join("")}</b>, nhỏ hơn. Vài chữ số <b>bị đổi thành nhỏ hơn</b>.` : "Vài chữ số <b>bị đổi thành nhỏ hơn</b>.", sm ? `That gives <b>${all.join("")}</b>, which is smaller. Some digits <b>get worse</b>.` : "Some digits <b>get worse</b>."] : ["Ở đây thì được, nhưng nói chung vài chữ số <b>bị đổi thành nhỏ hơn</b>.", "Fine here, but in general some digits <b>get worse</b>."], { o: all, a: 0, b: n, bad: aw });
    push(2, ["Chữ số đứng trước quan trọng hơn", "Earlier digits matter more"], ["Nên bắt đầu ở <b>chữ số đầu tiên tăng lên</b> khi đổi: lợi ở đó hơn mọi lợi ích phía sau.", "So start at <b>the first digit that goes up</b>: a gain there beats anything later."], { o: D, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.k === 3 ? [`${D[t.i]} thành ${C[D[t.i]]}: dừng hẳn`, `${D[t.i]} to ${C[D[t.i]]}: stop for good`] : [`${D[t.i]} thành ${C[D[t.i]]}`, `${D[t.i]} to ${C[D[t.i]]}`], [["Chưa có lợi, bỏ qua.", "No gain yet, skip it."], ["Lớn hơn, <b>đổi</b>.", "Larger, <b>change it</b>."], ["Bằng nhau: không thiệt gì, <b>giữ đoạn mở</b> để còn đi tiếp.", "Equal: no harm, and it <b>keeps the stretch open</b>."], ["Nhỏ đi. Đoạn phải liền nhau nên <b>không nhảy qua được</b>.", "It gets smaller. The stretch must be contiguous, so <b>no jumping over</b>."]][t.k], { o: t.o, i: t.i, a: t.k ? a : null, b: t.k ? Math.min(t.i + 1, b) : null, stop: t.k === 3, lines: t.k === 0 ? [1] : t.k === 3 ? [2] : [2, 3] })); else push(2, ["Bỏ qua, rồi đổi", "Skip, then change"], [`Bỏ qua ${num(a)} chữ số, rồi đổi ${num(b - a)} chữ số.`, `Skip ${numE(a)}, then change ${numE(b - a)}.`], { o, a, b, lines: [1, 2, 3] });
    end([sm ? `Số lớn nhất là <b>${answer}</b>.` : "Đã được số lớn nhất.", sm ? `The largest number is <b>${answer}</b>.` : "That is the largest number."], ["Mỗi chữ số xét một lần: <b>O(n)</b>.", "Each digit is looked at once: <b>O(n)</b>."], ["So hai số cùng độ dài là so <b>chỗ khác nhau đầu tiên</b>, nên tham lam từ trái sang là đúng.", "Equal-length numbers differ at <b>the first difference</b>, so greedy from the left is right."], { o, a: a < n ? a : null, b, lines: [4] });
    return { answer, steps, D: sm ? D : [], C, sm, out: sm ? answer : "✓", n, answer };
  },

  draw(st, g, { D, C, sm, out, n }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (sm) { const u = Math.min(30, (W - 24) / 10), X = (d) => W / 2 + (d - 4.5) * u, hot = st.i != null ? D[st.i] : -1; y += 4; g.text("tt", W / 2, y + 8, ["bảng đổi", "change table"], { size: 13, c: "soft" }); C.forEach((v, d) => { const c = v > d ? "g2" : v < d ? "red" : "g0", on = hot === d; g.text("f" + d, X(d), y + 30, String(d), { size: 15, bold: true }); g.text("r" + d, X(d), y + 46, "↓", { size: 12, c }); g.box("c" + d, X(d), y + 65, u - 4, 24, { t: String(v), size: 14, bold: true, r: 5, c, fill: "tint", on }); }); y += 92; const s = Math.min(40, (W - 14) / n), Q = (i) => W / 2 + (i - (n - 1) / 2) * s; if (st.a != null && st.b > st.a) g.box("seg", (Q(st.a) + Q(st.b - 1)) / 2, y + 48, (st.b - st.a) * s, 90, { t: "", r: 8, c: st.bad ? "red" : "g1", fill: "none", dash: true, layer: 0 }); D.forEach((d, i) => { const inn = st.a != null && i >= st.a && i < st.b, nw = st.o[i], c = inn ? (nw > d ? "g2" : nw < d ? "red" : "g0") : st.stop && st.i === i ? "red" : "ink"; g.box("d" + i, Q(i), y + 24, s - 8, 32, { t: String(d), size: 17, bold: true, r: 5, c: st.i === i ? (st.stop ? "red" : "g1") : "line", fill: st.i === i ? "tint" : "pane", on: st.i === i }); g.box("o" + i, Q(i), y + 70, s - 8, 32, { t: String(nw), size: 17, bold: true, r: 5, c: inn ? c : "line", fill: inn ? "tint" : "pane" }); }); y += 102; } else note("b", ["(số quá dài để vẽ)", "(number too long to draw)"]);
    if (st.done) ans(out);
    g.text("floor", 0, y, "");
  },
};
