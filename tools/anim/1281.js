const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1281, Subtract the Product and Sum of Digits of an Integer. Peel the last digit off with divmod and feed a product and a sum. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a digit extraction visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [234] },
    four: { name: ["Bốn chữ số", "Four digits"], input: [4421] },
    zero: { name: ["Có số 0", "With a zero"], input: [705] },
  },
  random() { return [1 + Math.floor(Math.random() * 99999)]; },
  code: [
    "product, total = 1, 0",
    "while n > 0:",
    "    n, digit = divmod(n, 10)",
    "    product *= digit",
    "    total += digit",
    "return product - total",
  ],

  record([n]) {
    const D = [...String(n)].map(Number), L = D.length, steps = [], show = (v) => String(v).replace("-", "−");
    // Reference answer: read the digits from the text.
    const P = D.reduce((a, b) => a * b, 1), S = D.reduce((a, b) => a + b, 0), plain = P - S;
    let m = n, prod = 1, total = 0, left = L;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, left, prod, total, ...extra });

    push(0, ["Tích các chữ số trừ tổng các chữ số", "Product of digits minus sum of digits"], [`Cho n = <b>${n}</b>.`, `Take n = <b>${n}</b>.`]);
    push(0, [`Ở đây là ${show(plain)}`, `Here the answer is ${show(plain)}`], [`${D.join(" × ")} = <b>${P}</b>. ${D.join(" + ")} = <b>${S}</b>.`, `${D.join(" × ")} = <b>${P}</b>. ${D.join(" + ")} = <b>${S}</b>.`]);
    push(1, ["Đổi sang chuỗi rồi đọc từng chữ?", "Turn it into text and read the letters?"], ["Được, nhưng tốn thêm bộ nhớ và phải đổi qua đổi lại.", "It works, but takes extra memory and converting back and forth."]);
    push(1, ["Chia cho 10 để bóc chữ số cuối", "Divide by 10 to peel the last digit"], ["<b>Số dư</b> là chữ số cuối, <b>thương</b> là phần còn lại. Tích bắt đầu từ <b>1</b>, tổng bắt đầu từ <b>0</b>.", "<b>The remainder</b> is the last digit, <b>the quotient</b> is what is left. The product starts at <b>1</b>, the sum at <b>0</b>."]);

    push(2, ["Tích = 1, tổng = 0", "Product = 1, sum = 0"], ["Bóc từ phải sang trái.", "Peel from right to left."], { box: true, lines: [0] });
    while (m > 0) { const d = m % 10, was = m, p = prod, t = total; m = Math.floor(m / 10); left--; prod *= d; total += d; push(2, [`${was} chia 10: còn ${m}, dư ${d}`, `${was} over 10: ${m}, remainder ${d}`], [`Tích ${p} × ${d} = <b>${prod}</b>. Tổng ${t} + ${d} = <b>${total}</b>.`, `Product ${p} × ${d} = <b>${prod}</b>. Sum ${t} + ${d} = <b>${total}</b>.`], { box: true, now: left, lines: [1, 2, 3, 4] }); }
    const answer = prod - total;
    if (answer !== plain) throw new Error("recorded run differs from reading the text");
    push(2, [`${prod} − ${total} = ${show(answer)}`, `${prod} − ${total} = ${show(answer)}`], ["n đã về 0 nên vòng lặp dừng.", "n has reached 0, so the loop ends."], { box: true, res: answer, lines: [1, 5] });

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { box: true, res: answer, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ số một bước: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "One step per digit: <b>O(log n)</b> time, <b>O(1)</b> memory."], { box: true, res: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>n % 10</b> lấy chữ số cuối, <b>n // 10</b> bỏ nó đi. Nhớ giá trị đầu: <b>tích là 1</b>, tổng là 0. Bài 258 và 202 cũng bóc chữ số.", "<b>n % 10</b> takes the last digit, <b>n // 10</b> drops it. Start values matter: <b>1 for a product</b>, 0 for a sum. 258 and 202 peel digits too."], { box: true, res: answer });
    return { D, L, show, answer, steps };
  },

  draw(st, g, { D, L, show }) {
    const { W } = g, p = Math.min(64, (W - 12) / Math.max(L, 5)), s = p - 8, y = 14 + s / 2, X = (i) => W / 2 + (i - (L - 1) / 2) * p, q = Math.min(150, (W - 20) / 2), y2 = y + s / 2 + 66;
    D.forEach((d, i) => { const gone = st.part > 1 && i >= st.left, now = st.now === i; g.box("d" + i, X(i), y, s, s, { t: String(d), size: s * .54, c: now ? "g3" : "g0", fill: now ? "tint" : "pane", on: now, dash: gone && !now, dim: gone && !now && .35 }); });
    if (st.box) {
      [["p", -.5, ["tích", "product"], st.prod, "g1"], ["t", .5, ["tổng", "sum"], st.total, "g2"]].forEach(([k, o, w, v, c]) => { const x = W / 2 + o * (q + 14); if (st.now !== undefined) g.line("l" + k, X(st.now), y + s / 2 + 7, x, y2 - 27, { arrow: true, c, w: 3 }); g.box(k, x, y2, q - 8, 46, { t: String(v), size: 24, c, fill: "tint", on: st.now !== undefined }); g.text("n" + k, x, y2 + 38, w, { size: 16, c }); });
      if (st.res !== undefined) { g.text("mi", W / 2, y2, "−", { size: 24, bold: true, c: "ink" }); g.text("res", W / 2, y2 + 72, `= ${show(st.res)}`, { size: 24, bold: true, c: "g3" }); }
    }
    g.text("floor", 0, y2 + 90, "");
  },
};
