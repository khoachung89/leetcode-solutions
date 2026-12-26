const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1588, Sum of All Odd Length Subarrays. Ask how many odd-length subarrays contain each number: (i + 1) × (n − i) choices, half of them odd, rounded up. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 2, 5, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 11, 12]] },
    ex1: { name: ["Hai số", "Two numbers"], input: [[1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 9))];
  },
  code: [
    "total = 0",
    "for i, x in enumerate(arr):",
    "    ways = (i + 1) * (n - i)          # start and end choices",
    "    total += x * ((ways + 1) // 2)    # the odd ones",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], toy = n <= 7; let t = 0; A.forEach((x, i) => { const w = (i + 1) * (n - i), o = (w + 1) >> 1; t += x * o; S.push({ i, w, o, t }); }); const answer = t, Q = []; let v = 0; for (let L = 1; L <= n; L += 2) for (let i = 0; i + L <= n; i++) { Q.push([i, i + L - 1]); for (let j = i; j < i + L; j++) v += A[j]; } if (v !== answer) throw new Error("differs from adding every subarray");
    const sum = A.reduce((a, b) => a + b, 0);
    push(0, ["Cộng mọi đoạn con dài lẻ", "Add up every odd-length subarray"], ["Lấy mọi đoạn liền nhau dài <b>1, 3, 5, …</b>, tính tổng từng đoạn, rồi cộng hết lại.", "Take every stretch of length <b>1, 3, 5, …</b>, sum each one, then add all the sums."], {});
    push(0, [`Kết quả: ${num(answer)}`, `The result: ${numE(answer)}`], [`Có ${num(Q.length)} đoạn dài lẻ, mỗi thanh là một đoạn.`, `There are ${numE(Q.length)} odd-length stretches, one bar for each.`], { bars: true });
    push(1, ["Cộng từng đoạn một?", "Sum each stretch?"], [`${num(Q.length)} đoạn cho ${num(n)} số. Các đoạn <b>chồng lên nhau</b>, nên mỗi số bị cộng đi cộng lại. Cộng thẳng như vậy là O(n³).`, `${numE(Q.length)} stretches for ${numE(n)} numbers. They <b>overlap</b>, so each number is added over and over. Done directly this is O(n³).`], { bars: true, red: true });
    push(1, ["Mỗi số được cộng mấy lần?", "How often is each number added?"], ["Đoạn chứa ô i: <b>i + 1</b> cách chọn đầu, <b>n − i</b> cách chọn cuối. Trong đó <b>một nửa</b> dài lẻ, làm tròn lên.", "Stretches holding cell i: <b>i + 1</b> starts, <b>n − i</b> ends. <b>Half</b> of them have odd length, rounded up."], { bars: true });
    if (toy) S.forEach((e) => push(2, [`${num(A[e.i])} nằm trong ${num(e.o)} đoạn`, `${numE(A[e.i])} is in ${numE(e.o)} stretch${e.o === 1 ? "" : "es"}`], [`${num(e.i + 1)} × ${num(n - e.i)} = ${num(e.w)}, một nửa là ${num(e.o)}. Thêm ${num(A[e.i])} × ${num(e.o)} = ${num(A[e.i] * e.o)}, tổng <b>${num(e.t)}</b>.`, `${numE(e.i + 1)} × ${numE(n - e.i)} = ${numE(e.w)}, half is ${numE(e.o)}. Add ${numE(A[e.i])} × ${numE(e.o)} = ${numE(A[e.i] * e.o)}, total <b>${numE(e.t)}</b>.`], { bars: true, i: e.i, upto: e.i, t: e.t, lines: e.i ? [1, 2, 3] : [0, 1, 2, 3] }));
    else push(2, ["Cộng phần đóng góp của từng số", "Add each number's share"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi số một phép tính: <b>O(n)</b>.", "One calculation per number: <b>O(n)</b>."], ["Tổng trên mọi đoạn con? Đổi câu hỏi thành <b>mỗi phần tử đóng góp bao nhiêu lần</b>. Bài 907 cũng vậy.", "A sum over all subarrays? Ask <b>how many times each element contributes</b>. Problem 907 does the same."], { bars: true, upto: n - 1 });
    return { answer, steps, A, n, S, toy, Q };
  },

  draw(st, g, { A, n, S, toy, Q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const R = cells("a", A, (v, i) => (i === st.i ? "g1#" : "g0"), { h: 38, max: 56 }); y += 4;
      const rows = []; Q.forEach(([a, b], q) => { let k = rows.findIndex((e) => e < a); if (k < 0) { k = rows.length; rows.push(0); } rows[k] = b; const Y = y + 8 + k * 15, x0 = R.X(a) - R.c / 2 + 5, x1 = R.X(b) + R.c / 2 - 5, on = st.i !== undefined && a <= st.i && b >= st.i; if (st.bars) g.box("q" + q, (x0 + x1) / 2, Y, x1 - x0, 9, { r: 4, ...look(on ? "g1#" : st.red ? "red" : st.i !== undefined ? "line" : "g3") }); });
      y += rows.length * 15 + 6;
      if (st.upto !== undefined) { note("h", ["được cộng mấy lần", "times added"], { size: 13 }); S.forEach((e, i) => { if (i <= st.upto) g.box("o" + i, R.X(i), y + 16, R.c - 10, 28, { t: "× " + e.o, size: Math.min(15, R.c * .32), bold: true, r: 6, ...look(i === st.i ? "g1#" : "g2") }); }); y += 36; } else y += 40;
      if (st.t !== undefined) note("t", [`tổng: ${st.t}`, `total: ${st.t}`], { size: 16, bold: true, c: "g2" }); else if (!st.done) y += 24;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
