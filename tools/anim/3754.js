const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3754, Concatenate Non-Zero Digits and Multiply by Sum I. Read the digits left to right. For every non-zero digit do x = 10x + d and add d to the sum, then multiply the two. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 3 to 6 digits with some zeros.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10203] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10203004] },
    ex1: { name: ["Chỉ còn một chữ số", "One digit survives"], input: [1000] },
    ex2: { name: ["Toàn số 0", "Only zero"], input: [0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [Number(r(1, 9) + arr(r(2, 5), () => (Math.random() < .4 ? 0 : r(1, 9))).join(""))];
  },
  code: [
    "x = digit_sum = 0",
    "for c in str(n):",
    "    d = int(c)",
    "    if d != 0:",
    "        x = x * 10 + d",
    "        digit_sum += d",
    "return x * digit_sum",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(n)].map(Number), kept = String(n).replace(/0/g, ""), X0 = Number(kept || 0), S0 = D.reduce((a, b) => a + b, 0), answer = X0 * S0, bad = n * S0, nz = D.filter((d) => d);
    push(0, ["Bỏ số 0, rồi nhân với tổng chữ số", "Drop the zeros, multiply by the digit sum"], ["Bỏ mọi chữ số 0 của n, ghép phần còn lại thành <b>x</b>. Trả về x nhân với <b>tổng các chữ số</b> của nó.", "Remove every 0 from n and join the rest into <b>x</b>. Return x times the <b>sum of its digits</b>."], {});
    push(0, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], nz.length ? [`x = ${num(X0)}, tổng = ${nz.length > 1 ? nz.join(" + ") + " = " : ""}${S0}: ${num(X0)} × ${S0} = <b>${num(answer)}</b>.`, `x = ${numE(X0)}, sum = ${nz.length > 1 ? nz.join(" + ") + " = " : ""}${S0}: ${numE(X0)} × ${S0} = <b>${numE(answer)}</b>.`] : ["Bỏ hết số 0 thì không còn gì, nên x = 0.", "Nothing is left once the zero is gone, so x = 0."], { all: 1 });
    push(1, bad !== answer ? ["Nhân thẳng n với tổng? Sai", "Multiply n itself by the sum? Wrong"] : ["Khi nào số 0 gây hại?", "When does a zero matter?"], bad !== answer ? [`${num(n)} × ${S0} = <b>${num(bad)}</b>, không phải ${num(answer)}. Số 0 không đổi tổng, nhưng nó <b>đẩy các chữ số khác sang hàng lớn hơn</b>.`, `${numE(n)} × ${S0} = <b>${numE(bad)}</b>, not ${numE(answer)}. A zero adds nothing to the sum, but it <b>pushes other digits to higher places</b>.`] : ["Ở đây giữ hay bỏ cũng như nhau. Nhưng 105 phải thành <b>15</b>, chứ không để nguyên.", "Here keeping or dropping makes no difference. But 105 must become <b>15</b>, not stay as it is."], { wrong: bad !== answer });
    push(1, ["Ghép một chữ số: nhân 10 rồi cộng", "Attach a digit: times 10, then add"], ["Đọc từ trái sang phải: <b>x = 10x + d</b>. Gặp số 0 thì <b>không làm gì</b>, thế là nó biến mất.", "Read left to right: <b>x = 10x + d</b>. On a 0, <b>do nothing</b>, and it disappears."], {});
    push(2, ["x = 0, tổng = 0", "x = 0, sum = 0"], ["Tính cả hai trong cùng một lượt đọc.", "Both are built in the same pass."], { i: -1, x: 0, s: 0, lines: [0] });
    let x = 0, s = 0;
    D.forEach((d, i) => { const o = x; if (d) { x = x * 10 + d; s += d; } push(2, d ? [`Gặp ${d}: x = ${num(x)}, tổng = ${s}`, `Digit ${d}: x = ${numE(x)}, sum = ${s}`] : ["Gặp 0: bỏ qua", "Digit 0: skip it"], d ? [`${num(o)} × 10 + ${d} = <b>${num(x)}</b>.`, `${numE(o)} × 10 + ${d} = <b>${numE(x)}</b>.`] : [`x vẫn là ${num(x)}. Nhân 10 ở đây là <b>sai</b>.`, `x stays ${numE(x)}. Multiplying by 10 here would be <b>wrong</b>.`], { i, x, s, lines: d ? [2, 3, 4, 5] : [2, 3] }); });
    if (x !== X0 || s !== S0) throw new Error("x or sum differs");
    push(2, [`${num(x)} × ${s} = ${num(answer)}`, `${numE(x)} × ${s} = ${numE(answer)}`], ["Nhân một lần ở cuối. Tích có thể vượt 2³¹, nên cần số nguyên 64 bit.", "Multiply once at the end. The product can pass 2³¹, so use a 64-bit integer."], { i: D.length, x, s, lines: [6] });
    end([`<b>${num(answer)}</b>`, `<b>${numE(answer)}</b>`], ["Mỗi chữ số xem một lần: <b>O(số chữ số)</b> thời gian, O(1) bộ nhớ.", "Each digit is read once: <b>O(number of digits)</b> time, O(1) memory."], ["Xây số từ trái sang phải bằng <b>x = 10x + d</b>, bỏ chữ số nào thì chỉ cần không ghép nó.", "Build a number left to right with <b>x = 10x + d</b>. To drop a digit, just do not attach it."], { i: D.length, x, s });
    return { answer, steps, D: D.map(String), X0, S0, an: [num(answer), numE(answer)], bd: [num(bad), numE(bad)], ns: String(n) };
  },

  draw(st, g, { D, X0, S0, an, bd, ns }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const all = st.all, on = st.i !== undefined;
    note("h1", ["các chữ số của n", "the digits of n"], { size: 13 });
    cells("d", D, (v, i) => (all ? (v === "0" ? "red~-" : "g0") : st.wrong ? (v === "0" ? "red" : "g0") : !on ? "g0" : i === st.i ? (v === "0" ? "red#" : "g1#") : i < st.i ? (v === "0" ? "red~-" : "g0") : "g0"), { h: 42, max: 54, idx: false });
    if (all || on) { const x = String(all ? X0 : st.x), s = all ? S0 : st.s; note("h2", ["x, đã bỏ số 0", "x, without the zeros"], { size: 13 }); cells("x", [...x], (v, i) => (x === "0" ? "line" : on && i === x.length - 1 && D[st.i] && D[st.i] !== "0" ? "g1#" : "g3"), { h: 42, max: 54, idx: false }); note("s", [`tổng chữ số = ${s}`, `digit sum = ${s}`], { size: 15, bold: true, c: "g4" }); }
    if (st.wrong) { note("b", [`giữ số 0: ${bd[0]}`, `zeros kept: ${bd[1]}`], { size: 15, bold: true, c: "red" }); note("b2", [`bỏ số 0: ${an[0]}`, `zeros dropped: ${an[1]}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(an);
    g.text("floor", 0, y, "");
  },
};
