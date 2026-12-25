const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1509, Minimum Difference Between Largest and Smallest Value in Three Moves. Changing a number is as good as removing it, and only the two ends matter. Sort, then try the four ways to drop three numbers from the ends. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[14, 1, 9, 7, 20, 8, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 0, 10, 14]] },
    ex1: { name: ["Chỉ có bốn số", "Only four numbers"], input: [[5, 3, 2, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 30))];
  },
  code: [
    ["có không quá 4 số:   trả về 0          (đổi hết cho bằng một số)", "at most 4 numbers:   return 0          (make them all equal)"],
    ["sắp xếp tăng dần", "sort in increasing order"],
    ["với i = 0, 1, 2, 3:", "for i = 0, 1, 2, 3:"],
    ["    bỏ i số nhỏ nhất và 3 − i số lớn nhất", "    drop the i smallest and the 3 − i largest"],
    ["    nhỏ nhất = min(nhỏ nhất, lớn nhất còn lại − nhỏ nhất còn lại)", "    best = min(best, largest left − smallest left)"],
    ["trả về nhỏ nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, o = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), V = o.map((i) => A[i]), T = []; let answer = 0; if (n > 4) { answer = Infinity; for (let i = 0; i < 4; i++) { const lo = i, hi = n - 4 + i, d = V[hi] - V[lo]; answer = Math.min(answer, d); T.push({ i, lo, hi, d, b: answer }); } } const sm = n <= 9 && A.every((v) => Math.abs(v) <= 999), S = (v) => String(v).replace("-", "−"), id = A.map((_, i) => i), bi = T.findIndex((t) => t.d === answer), W0 = T[bi], sub = (t) => (V[t.lo] < 0 ? `${S(V[t.hi])} − (${S(V[t.lo])})` : `${S(V[t.hi])} − ${V[t.lo]}`);
    push(0, ["Đổi tối đa ba số", "Change up to three numbers"], ["Đổi tối đa <b>3 số</b> thành bất kỳ giá trị nào, để <b>lớn nhất − nhỏ nhất</b> càng nhỏ càng tốt.", "Change up to <b>3 numbers</b> to anything you like, making <b>largest − smallest</b> as small as possible."], { o: id });
    push(0, [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], n <= 4 ? ["Đổi mọi số cho bằng một số còn lại.", "Make every number equal to one of them."] : W0 && sm ? [`Đổi ba số bị gạch, các số còn lại từ ${S(V[W0.lo])} tới ${S(V[W0.hi])}.`, `Change the three crossed out; the rest run from ${S(V[W0.lo])} to ${S(V[W0.hi])}.`] : ["Sau khi đổi ba số thích hợp.", "After changing the right three numbers."], { o, ...(W0 ? { lo: W0.lo, hi: W0.hi, ok: 1 } : {}) });
    push(1, ["Đổi ba số lớn nhất?", "Change the three largest?"], T.length && T[0].d > answer ? [`Chỉ được <b>${num(T[0].d)}</b>, chưa phải nhỏ nhất. Có khi số <b>nhỏ nhất</b> mới là số lạc loài.`, `That gives <b>${numE(T[0].d)}</b>, not the best. Sometimes the <b>smallest</b> number is the odd one out.`] : ["Không phải lúc nào cũng đúng: có khi số <b>nhỏ nhất</b> mới là số lạc loài.", "Not always right: sometimes the <b>smallest</b> number is the odd one out."], { o, ...(T.length ? { lo: 0, hi: n - 4, bad: 1 } : {}) });
    push(2, ["Đổi một số cũng như xoá nó", "Changing a number is like removing it"], ["Số đã đổi có thể đặt <b>trùng một số còn lại</b>, nên không ảnh hưởng gì. Và chỉ xoá ở <b>hai đầu</b> mới thu hẹp được khoảng.", "A changed number can <b>copy one that stays</b>, so it no longer matters. And only removing at the <b>two ends</b> narrows the range."], { o, lines: [0, 1] });
    if (T.length && sm) T.forEach((t) => push(2, [`Bỏ ${t.i} số nhỏ, ${3 - t.i} số lớn`, `Drop ${t.i} smallest, ${3 - t.i} largest`], [`Còn lại: ${sub(t)} = <b>${t.d}</b>.${t.i && t.b === t.d && t.d < T[t.i - 1].b ? " Tốt hơn trước." : ""}`, `What stays: ${sub(t)} = <b>${t.d}</b>.${t.i && t.b === t.d && t.d < T[t.i - 1].b ? " Better than before." : ""}`], { o, lo: t.lo, hi: t.hi, k: t.i + 1, i: t.i, lines: [2, 3, 4] })); else if (n <= 4) push(2, ["Không quá 4 số: luôn được 0", "At most 4 numbers: always 0"], [n > 1 ? `Đổi ${n - 1} số còn lại cho bằng số đầu.` : "Một số thì lớn nhất cũng là nhỏ nhất.", n > 1 ? `Change the other ${n - 1} to match the first.` : "With one number, largest and smallest are the same."], { o, lines: [0] }); else push(2, ["Chỉ có bốn cách", "Only four ways"], ["Bỏ 0, 1, 2 hoặc 3 số ở đầu nhỏ, phần còn lại ở đầu lớn.", "Drop 0, 1, 2 or 3 at the small end, the rest at the large end."], { o, lines: [2, 3, 4] });
    end([`<b>${num(answer)}</b>`, `<b>${numE(answer)}</b>`], ["Sắp xếp: <b>O(n log n)</b>. Sau đó chỉ bốn phép trừ.", "Sorting: <b>O(n log n)</b>. After that, only four subtractions."], ["Được đổi vài phần tử thành gì cũng được? Hãy nghĩ như <b>được xoá</b> chúng.", "Allowed to change a few items to anything? Think of it as <b>removing</b> them."], { o, k: 4, i: bi, ...(W0 ? { lo: W0.lo, hi: W0.hi, ok: 1 } : {}), lines: [n <= 4 ? 0 : 5] });
    return { answer, steps, A: sm ? A : [], T: sm ? T : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, T, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const S = (v) => String(v).replace("-", "−"), u = Math.min(46, (W - 24) / n), x0 = W / 2 - (n * u) / 2, X = (p) => x0 + (p + 0.5) * u, y0 = y + 24, w = st.lo != null, c = st.bad ? "red" : st.ok ? "g2" : "g1"; st.o.forEach((i, p) => { const inn = w && p >= st.lo && p <= st.hi, ed = w && (p === st.lo || p === st.hi); g.box("a" + i, X(p), y0, u - 6, 38, { t: S(A[i]), size: A.some((v) => Math.abs(v) > 99) ? 13 : 17, bold: true, r: 7, c: w ? (inn ? c : "line") : "g0", fill: w && !inn ? "pane" : "tint", on: ed }); if (w && !inn) g.line("x" + i, X(p) - u / 2 + 7, y0 + 13, X(p) + u / 2 - 7, y0 - 13, { c: "red", w: 2.5, layer: 2 }); }); y = y0 + 26; if (w) { const a = X(st.lo) - u / 2 + 4, b = X(st.hi) + u / 2 - 4, yb = y + 8; g.line("wb", a, yb, b, yb, { c, w: 3 }); g.line("w1", a, yb - 6, a, yb + 6, { c, w: 3 }); g.line("w2", b, yb - 6, b, yb + 6, { c, w: 3 }); const d = A[st.o[st.hi]] - A[st.o[st.lo]]; g.text("wt", (a + b) / 2, yb + 18, [`chênh ${d}`, `range ${d}`], { size: 14.5, bold: true, c }); } y += 42; if (st.k && T.length) { chips("ct", T.map((t, i) => (i < st.k ? String(t.d) : "?")), (v, i) => (i === st.i ? (st.ok ? "g2!" : "g1!") : i < st.k ? "soft" : "line~"), { size: 16, h: 32, min: 46 }); note("lg", ["bỏ 0, 1, 2, 3 số ở đầu nhỏ", "0, 1, 2, 3 dropped at the small end"], { size: 13 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
