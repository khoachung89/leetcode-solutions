const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1720, Decode XORed Array. XOR undoes itself. If e = a ^ b then a ^ e = b, so from the first number each code gives the next one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 codes below 16.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 6, 1], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 1] },
    ex1: { name: ["Mã toàn số 0", "All codes are 0"], input: [[0, 0, 0], 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(0, 15)), r(0, 15)];
  },
  code: [
    "arr = [first]",
    "for e in encoded:",
    "    arr.append(arr[-1] ^ e)",
    "return arr",
  ],

  record([E, first]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length, answer = [first]; for (const e of E) answer.push(answer.at(-1) ^ e);
    if (answer.length !== n + 1 || answer[0] !== first || E.some((e, i) => (answer[i] ^ answer[i + 1]) !== e)) throw new Error("decoded array does not encode back");
    const d = E[0] - first, lucky = d >= 0 && (first ^ d) === E[0], nb = Math.max(3, ...[...answer, ...E].map((v) => v.toString(2).length)), bits = (v) => [...v.toString(2).padStart(nb, "0")], short = (f) => answer.slice(0, 8).map(f).join(", ") + (n > 7 ? ", …" : "");
    push(0, ["Tìm lại dãy đã bị mã hóa", "Recover the encoded array"], [`Mỗi mã ở hàng dưới là <b>XOR của hai số</b> nằm hai bên nó ở hàng trên. Chỉ biết số đầu là <b>${num(first)}</b>.`, `Each code in the lower row is the <b>XOR of the two numbers</b> on either side above it. Only the first number, <b>${numE(first)}</b>, is known.`], { k: 0 });
    push(0, [`Đáp án: ${short(num)}`, `The answer: ${short(numE)}`], [`Thử lại: ${num(first)} ^ ${num(answer[1])} = ${num(E[0])}, đúng mã đầu tiên.`, `Check: ${numE(first)} ^ ${numE(answer[1])} = ${numE(E[0])}, the first code.`], { k: n, show: 1 });
    push(1, ["Lấy mã trừ đi số đã biết?", "Subtract the known number?"], lucky ? [`${num(E[0])} − ${num(first)} = ${num(d)} thì tình cờ đúng. Nhưng XOR <b>không phải phép cộng</b>: 3 ^ 6 = 5, mà 5 − 3 = 2.`, `${numE(E[0])} − ${numE(first)} = ${numE(d)} happens to work. But XOR <b>is not addition</b>: 3 ^ 6 = 5, while 5 − 3 = 2.`] : d < 0 ? [`${num(E[0])} − ${num(first)} = ${num(d)}, là <b>số âm</b>. XOR không phải phép cộng nên trừ không gỡ được.`, `${numE(E[0])} − ${numE(first)} = ${numE(d)}, a <b>negative number</b>. XOR is not addition, so subtracting does not undo it.`] : [`${num(E[0])} − ${num(first)} = ${num(d)}, nhưng ${num(first)} ^ ${num(d)} = <b>${num(first ^ d)}</b>, không phải ${num(E[0])}. XOR không phải phép cộng.`, `${numE(E[0])} − ${numE(first)} = ${numE(d)}, but ${numE(first)} ^ ${numE(d)} = <b>${numE(first ^ d)}</b>, not ${numE(E[0])}. XOR is not addition.`], { k: 0, trap: lucky ? 0 : 1 });
    push(1, ["XOR tự gỡ chính nó", "XOR undoes itself"], ["Hai bit giống nhau thì ra 0, khác nhau thì ra 1. XOR hai lần với cùng một số là <b>trở về như cũ</b>. Nên e = a ^ b thì <b>a ^ e = b</b>.", "Equal bits give 0, different bits give 1. XOR twice with the same number <b>changes nothing</b>. So if e = a ^ b, then <b>a ^ e = b</b>."], { k: 0 });
    push(2, [`Bắt đầu với ${num(first)}`, `Start with ${numE(first)}`], ["Số đầu tiên đề đã cho.", "The first number is given."], { k: 0, lines: [0] });
    E.forEach((e, i) => push(2, [`${num(answer[i])} ^ ${num(e)} = ${num(answer[i + 1])}`, `${numE(answer[i])} ^ ${numE(e)} = ${numE(answer[i + 1])}`], e ? ["Chỗ nào mã có <b>bit 1</b> thì lật bit đó, còn lại giữ nguyên.", "Where the code has a <b>1</b>, flip that bit; the rest stay the same."] : ["Mã là 0: không lật bit nào, số sau <b>y hệt</b> số trước.", "The code is 0: nothing flips, so the next number is <b>the same</b>."], { k: i + 1, i, B: [bits(answer[i]), bits(e), bits(answer[i + 1])], v: [answer[i], e, answer[i + 1]], lines: [1, 2] }));
    end([`<b>${short(num)}</b>.`, `<b>${short(numE)}</b>.`], ["Mỗi mã một phép XOR: <b>O(n)</b>.", "One XOR per code: <b>O(n)</b>."], ["Muốn gỡ một phép XOR thì <b>XOR lại lần nữa</b>. Bài 136 cũng dựa vào a ^ a = 0.", "To undo an XOR, <b>XOR again</b>. Problem 136 also relies on a ^ a = 0."], { k: n, show: 1, lines: [3] });
    return { answer, steps, E, n, nb };
  },

  draw(st, g, { E, n, nb, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(62, (W - 12) / (n + 1)), X = (i) => W / 2 + (i - n / 2) * c, s = Math.min(40, c - 8), y1 = y + 6 + s / 2, y2 = y1 + 62, fs = (v) => Math.min(19, (s - 6) / String(v).length * 1.7);
    answer.forEach((v, i) => { const on = i <= st.k; g.box("a" + i, X(i), y1, s, s, { t: on ? String(v) : "?", size: fs(v), bold: true, r: 7, ...look(!on ? "line~" : st.show ? "g2#" : st.i !== undefined && i === st.i + 1 ? "g2#" : st.i === i ? "g1!" : st.i === undefined && i === 0 ? "g2" : "g0") }); });
    E.forEach((v, i) => { const x = (X(i) + X(i + 1)) / 2, now = st.i === i; for (const q of [i, i + 1]) g.line("l" + i + "_" + q, X(q), y1 + s / 2 + 1, x, y2 - s / 2 - 1, { c: now ? "g1" : "line", w: now ? 2.8 : 1.6 }); g.box("c" + i, x, y2, s, s, { t: String(v), size: fs(v), bold: true, r: 7, ...look(now ? "g3#" : st.trap && i === 0 ? "red" : "g3") }); });
    y = y2 + s / 2 + 12;
    note("lg", ["trên: dãy gốc, dưới: mã", "above: the array, below: the codes"], { size: 13.5 });
    if (st.B) { y += 4; table("b", st.B, (v, i, j) => (st.B[1][j] === "1" ? (i === 1 ? "g3#" : i === 2 ? "g2#" : "g1") : i === 1 ? "g3" : i === 2 ? "g2" : "line"), { side: [String(st.v[0]), "^ " + st.v[1], "= " + st.v[2]], sw: 52, max: 36, h: 31 }); }
    if (st.done) ans(answer.slice(0, 9).join(", "));
    g.text("floor", 0, y, "");
  },
};
