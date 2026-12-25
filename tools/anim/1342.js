const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1342, Number of Steps to Reduce a Number to Zero. In binary, halving drops the last bit and subtracting one clears it. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [14] },
    eight: { name: ["Lũy thừa của 2", "A power of 2"], input: [8] },
    more: { name: ["Số lớn hơn", "A larger one"], input: [123] },
  },
  random() { return [1 + Math.floor(Math.random() * 60)]; },
  code: [
    "steps = 0",
    "while num > 0:",
    "    if num % 2 == 0: num //= 2",
    "    else: num -= 1",
    "    steps += 1",
    "return steps",
    "# or: num.bit_length() + popcount(num) - 1",
  ],

  record([num]) {
    const steps = [], B = num.toString(2), L = B.length, ones = [...B].filter((c) => c === "1").length;
    // Reference answer: the closed formula on the bits.
    const plain = num ? L + ones - 1 : 0;
    let v = num, count = 0;
    const calc = () => [{ c: "g2", t: [`số bước <strong>${count}</strong>`, `steps <strong>${count}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, v, ...extra });

    push(0, ["Mấy bước thì về 0?", "How many steps to reach 0?"], ["Số <b>chẵn thì chia 2</b>, số <b>lẻ thì trừ 1</b>. Lặp lại tới khi bằng 0.", "If it is <b>even, halve it</b>; if <b>odd, subtract 1</b>. Repeat until it is 0."]);
    push(0, [`Ở đây là ${plain} bước`, `Here it takes ${plain}`], [`${num} viết theo nhị phân là <b>${B}</b>.`, `${num} in binary is <b>${B}</b>.`]);
    push(1, ["Làm đúng như đề có chậm không?", "Is acting it out slow?"], ["Không: cứ hai bước là số <b>giảm còn ít nhất một nửa</b>.", "No: within two steps the number <b>at least halves</b>."]);
    push(1, ["Nhìn theo bit thì rất rõ", "In bits it is plain to see"], ["Chia 2 là <b>bỏ bit cuối</b>. Trừ 1 ở số lẻ là <b>đổi bit cuối từ 1 thành 0</b>. Mỗi bit 1 tốn thêm một bước.", "Halving <b>drops the last bit</b>. Subtracting 1 from an odd number <b>turns its last 1 into 0</b>. Each 1 costs one more step."]);

    push(2, [`Bắt đầu: ${num}`, `Start: ${num}`], [num ? "Xem bit cuối." : "Đã là 0 rồi.", num ? "Look at the last bit." : "It is 0 already."], { calc: calc(), lines: [0] });
    while (v > 0) { const old = v, odd = v % 2; v = odd ? v - 1 : v / 2; count++; push(2, odd ? [`${old} lẻ: trừ 1 còn ${v}`, `${old} is odd: minus 1 is ${v}`] : [`${old} chẵn: chia 2 còn ${v}`, `${old} is even: half is ${v}`], odd ? ["Bit cuối từ 1 thành 0.", "The last bit turns from 1 to 0."] : ["Bit cuối rơi ra.", "The last bit falls off."], { odd, act: true, old, calc: calc(), lines: odd ? [1, 3, 4] : [1, 2, 4] }); }
    if (count !== plain) throw new Error("recorded run differs from the bit formula");

    push(3, ["Xong", "Done"], [`Trả về <b>${count}</b>.`, `Return <b>${count}</b>.`], { v: num, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất hai bước cho mỗi bit: <b>O(log num)</b>, bộ nhớ <b>O(1)</b>.", "At most two steps per bit: <b>O(log num)</b>, <b>O(1)</b> memory."], { v: num });
    push(3, ["Điều nên nhớ", "What to remember"], num ? [`Tính thẳng được: <b>số bit + số bit 1 − 1</b> = ${L} + ${ones} − 1 = ${plain}. Bit cao nhất trừ xong là hết, không cần bỏ.`, `There is a formula: <b>bits + ones − 1</b> = ${L} + ${ones} − 1 = ${plain}. The top bit is cleared and needs no drop.`] : ["Số 0 là trường hợp riêng: không cần bước nào.", "Zero is a special case: no steps at all."], { v: num, lines: [6] });
    return { num, L, answer: count, steps };
  },

  draw(st, g, { L }) {
    const { W } = g, m = Math.max(L, 5), p = Math.min(58, (W - 12) / m), s = p - 7, y = 80 + s / 2, X = (i) => W / 2 + (i - (L - 1) / 2) * p, b = st.v.toString(2), off = L - b.length;
    g.text("v", W / 2, 28, String(st.v), { size: 34, bold: true, c: st.v ? "ink" : "g2" });
    // Bits are drawn right-aligned; a halving makes every bit glide one place to the right.
    for (let i = 0; i < L; i++) { g.box("e" + i, X(i), y, s, s, { t: "", c: "line", dash: true, fill: "none", layer: 0 }); if (i >= off) { const ch = b[i - off], last = i === L - 1, flip = st.act && st.odd && last; g.box("b" + (i - off), X(i), y, s, s, { t: ch, size: s * .52, bold: true, c: flip ? "g1" : ch === "1" ? "g2" : "g0", fill: ch === "1" || flip ? "tint" : "pane", on: flip }); } }
    if (st.act && !st.odd) { const x = Math.min(X(L - 1), W - 40); g.box("out", x, y + s + 14, s * .8, s * .8, { t: "0", size: s * .44, c: "red", dash: true, fill: "pane", from: [X(L - 1), y] }); }
    if (st.act) g.text("a", W / 2 - (st.odd ? 0 : Math.min(60, p)), y + s + 14, st.odd ? "− 1" : "÷ 2", { size: 22, bold: true, c: st.odd ? "g1" : "red" });
    g.text("floor", 0, y + s * 1.5 + 16, "");
  },
};
