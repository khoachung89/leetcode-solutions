const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 476, Number Complement. A mask of ones is grown until it is as wide as the number, and XOR with it flips every bit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit mask visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    ten: { name: ["Số 10", "The number 10"], input: [10] },
    ones: { name: ["Toàn bit 1", "All ones"], input: [7] },
  },
  random() { return [1 + Math.floor(Math.random() * 2 ** (2 + Math.floor(Math.random() * 7)))]; },
  code: [
    "mask = 1",
    "while mask < num:",
    "    mask = (mask << 1) | 1",
    "return num ^ mask",
  ],

  record([num]) {
    const bits = num.toString(2), n = bits.length, flipped = [...bits].map((b) => b === "1" ? "0" : "1").join(""), plain = parseInt(flipped, 2), steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`Lật mọi bit của ${num}`, `Flip every bit of ${num}`], ["0 thành 1, 1 thành 0. Chỉ tính <b>từ bit 1 cao nhất trở xuống</b>, không tính các số 0 ở đầu.", "0 becomes 1, 1 becomes 0. Only <b>from the highest 1 down</b>; leading zeros do not count."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`<b>${bits}</b> lật thành <b>${flipped}</b>.`, `<b>${bits}</b> flips to <b>${flipped}</b>.`], { flip: true });
    push(1, ["Dùng phép đảo bit có sẵn?", "Use the built-in NOT?"], [`NOT lật cả <b>32 bit</b>, kể cả các số 0 ở đầu, nên ra <b>−${num + 1}</b>.`, `NOT flips all <b>32 bits</b>, leading zeros included, and gives <b>−${num + 1}</b>.`]);
    push(1, ["XOR với 1 là lật", "XOR with 1 flips"], ["b XOR 1 luôn là bit ngược lại. Vậy cần một <b>mặt nạ toàn số 1</b>, dài <b>vừa đúng</b> bằng số đã cho.", "b XOR 1 is always the opposite bit. So we need a <b>mask of all ones</b>, <b>exactly</b> as wide as the number."]);

    let mask = 1;
    push(2, ["Mặt nạ bắt đầu là 1", "The mask starts as 1"], mask < num ? [`1 &lt; ${num}: chưa đủ dài.`, `1 &lt; ${num}: not wide enough yet.`] : ["Đã đủ dài.", "Already wide enough."], { mask, lines: [0] });
    const every = n > 12;
    while (mask < num) {
      mask = mask * 2 + 1;
      if (every && mask.toString(2).length > 4 && mask < num) continue;
      const w = mask.toString(2).length;
      push(2, [`Mặt nạ dài ${w} bit`, `The mask is ${w} bits wide`], mask < num ? [`Dời trái, thêm 1: được <b>${mask}</b>. Vẫn nhỏ hơn ${num}.`, `Shift left, add 1: <b>${mask}</b>. Still less than ${num}.`] : [`Dời trái, thêm 1: được <b>${mask}</b>. Đã phủ hết ${num}, <b>dừng</b>.`, `Shift left, add 1: <b>${mask}</b>. It covers ${num}, so <b>stop</b>.`], { mask, grew: true, lines: [1, 2] });
    }
    const answer = mask - num;
    if (answer !== plain) throw new Error("recorded run differs from flipping the text");
    push(2, [`${num} XOR ${mask} = ${answer}`, `${num} XOR ${mask} = ${answer}`], ["Mỗi cột đều gặp số 1, nên <b>cột nào cũng lật</b>.", "Every column meets a 1, so <b>every column flips</b>."], { mask, res: true, lines: [3] });

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { mask, res: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bit một vòng: thời gian <b>O(log num)</b>, nhiều nhất 31. Bộ nhớ <b>O(1)</b>.", "One round per bit: <b>O(log num)</b> time, at most 31. <b>O(1)</b> memory."], { mask, res: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Mặt nạ toàn 1</b> chọn đúng những bit ta quan tâm. Vì mặt nạ toàn 1, mask − num cũng ra cùng đáp án.", "A <b>mask of ones</b> picks exactly the bits we care about. With all ones, mask − num gives the same answer."], { mask, res: true });
    return { num, n, bits, flipped, answer, steps };
  },

  draw(st, g, { num, n, bits, flipped, answer }) {
    const { W } = g, lab = W < 500 ? 62 : 90, m = Math.max(n, 4), p = Math.min(54, (W - 12 - lab) / m), c = p - Math.min(6, p * .15), left = (W - lab - p * n) / 2 + lab, bx = (k) => left + p * (k + .5), h = Math.max(24, Math.min(46, c + 6)), size = Math.min(22, c * .62), ys = [30, 30 + h + 16, 30 + 2 * h + 46];
    const lb = (key, y, t, tone) => { const s = String(t[0].length > t[1].length ? t[0] : t[1]).length; g.text(key, left - 10, y, t, { size: Math.min(17, (lab - 12) / s * 1.7), a: "end", bold: true, c: tone }); };
    lb("ln", ys[0], [String(num), String(num)], "g0");
    [...bits].forEach((b, k) => g.box("n" + k, bx(k), ys[0], c, h, { t: b, size, c: b === "1" ? "g0" : "line", fill: b === "1" ? "tint" : "pane" }));
    if (st.mask !== undefined) {
      const w = st.mask.toString(2).length;
      lb("lm", ys[1], ["mặt nạ", "mask"], "g3");
      for (let k = 0; k < n; k++) { const have = k >= n - w; g.box("m" + k, bx(k), ys[1], c, h, { t: have ? "1" : "", size, c: have ? "g3" : "line", fill: have ? "tint" : "none", dash: !have, on: st.grew && k === n - w }); }
    }
    if (st.res || st.flip) {
      lb("lr", ys[2], [String(answer), String(answer)], "g2");
      if (st.res) g.line("rule", left, (ys[1] + ys[2]) / 2, left + p * n, (ys[1] + ys[2]) / 2, { c: "soft", w: 2 });
      [...flipped].forEach((b, k) => g.box("r" + k, bx(k), ys[2], c, h, { t: b, size, c: b === "1" ? "g2" : "line", fill: b === "1" ? "tint" : "pane" }));
    }
    g.text("floor", 0, ys[2] + h / 2 + 10, "");
  },
};
