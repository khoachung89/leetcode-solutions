const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1009, Complement of Base 10 Integer. Grow a mask of ones as wide as the number, then XOR flips every bit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10] },
    seven: { name: ["Toàn bit 1", "All ones"], input: [7] },
    zero: { name: ["Số 0", "Zero"], input: [0] },
  },
  random() { return [Math.floor(Math.random() * 256)]; },
  code: [
    "mask = 1",
    "while mask < n:",
    "    mask = (mask << 1) | 1",
    "return n ^ mask",
  ],

  record([n]) {
    // Reference answer: swap the letters 0 and 1 in the written form.
    const bits = n.toString(2), L = bits.length, plain = parseInt([...bits].map((b) => b === "1" ? "0" : "1").join(""), 2), steps = [], B = (v) => v.toString(2);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, mask: 0, out: 0, ...extra });

    push(0, ["Đổi 0 thành 1, 1 thành 0", "Turn 0 into 1 and 1 into 0"], [`Viết <b>${n}</b> dạng nhị phân là <b>${bits}</b>. Lật mọi bit thì được số nào?`, `In binary <b>${n}</b> is <b>${bits}</b>. Which number do you get by flipping every bit?`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`${bits} lật thành ${B(plain).padStart(L, "0")}.`, `${bits} flips to ${B(plain).padStart(L, "0")}.`], { out: L });
    push(1, ["Dùng phép ~ có sẵn?", "Use the built-in ~ ?"], [`~${n} = −${n + 1}, vì nó lật <b>cả các số 0 vô hình phía trước</b>.`, `~${n} = −${n + 1}, for it also flips <b>the invisible zeros in front</b>.`]);
    push(1, ["XOR với toàn số 1", "XOR with all ones"], [`XOR với 1 thì <b>lật bit</b>, XOR với 0 thì giữ nguyên. Cần một mặt nạ gồm <b>đúng ${L} số 1</b>.`, `XOR with 1 <b>flips a bit</b>, XOR with 0 keeps it. We need a mask of <b>exactly ${L} one${L === 1 ? "" : "s"}</b>.`]);

    let mask = 1, w = 1;
    push(2, ["Mặt nạ bắt đầu bằng 1", "The mask starts as 1"], [mask < n ? `1 &lt; ${n}: chưa đủ rộng.` : `1 ≥ ${n}: đủ rộng rồi.`, mask < n ? `1 &lt; ${n}: not wide enough.` : `1 ≥ ${n}: already wide enough.`], { mask: 1, lines: [0, 1] });
    while (mask < n) { mask = mask * 2 + 1; w++; if (L > 12 && mask < n) continue; push(2, [`Thêm một số 1: mặt nạ = ${mask}`, `One more 1: mask = ${mask}`], [`${mask} ${mask < n ? "&lt;" : "≥"} ${n}: ${mask < n ? "chưa đủ rộng" : "<b>đủ rộng</b>"}.`, `${mask} ${mask < n ? "&lt;" : "≥"} ${n}: ${mask < n ? "not wide enough" : "<b>wide enough</b>"}.`], { mask: w, grew: true, lines: [1, 2] }); }
    const answer = n ^ mask;
    push(2, [`${n} XOR ${mask} = ${answer}`, `${n} XOR ${mask} = ${answer}`], ["Mỗi cột: <b>khác nhau ra 1, giống nhau ra 0</b>.", "In each column: <b>different gives 1, equal gives 0</b>."], { mask: w, out: L, flip: true, lines: [3] });
    if (answer !== plain) throw new Error("recorded run differs from swapping letters");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { mask: w, out: L, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Một bước cho mỗi bit: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "One step per bit: <b>O(log n)</b> time, <b>O(1)</b> memory."], { mask: w, out: L });
    push(3, ["Điều nên nhớ", "What to remember"], ["Số 0 được tính là <b>một chữ số</b>, nên đáp án là 1: bắt đầu mặt nạ từ 1 là xử lý luôn. Giống hệt bài 476.", "Zero counts as <b>one digit</b>, so its answer is 1; starting the mask at 1 covers that. It is the same as 476."], { mask: w, out: L });
    return { n, bits, L, plain, answer, steps };
  },

  draw(st, g, { n, bits, L, plain }) {
    const { W } = g, lab = 64, p = Math.min(54, (W - 2 * lab - 8) / Math.max(L, 3)), c = p - Math.min(7, p * .15), x0 = W / 2 - (L - 1) / 2 * p, X = (i) => x0 + i * p, rh = Math.max(46, c + 16), Y = (r) => 10 + c / 2 + r * rh, res = plain.toString(2).padStart(L, "0"), f = c * .54, lx = X(0) - c / 2 - 34;
    [...bits].forEach((b, i) => g.box("n" + i, X(i), Y(0), c, c, { t: b, size: f, c: "g0", fill: b === "1" ? "tint" : "pane" }));
    g.text("ln", lx, Y(0), "n", { size: 17, bold: true, c: "g0" });
    g.text("vn", X(L - 1) + c / 2 + 32, Y(0), String(n), { size: Math.min(18, 80 / String(n).length), bold: true, c: "g0" });
    if (st.mask) { g.text("lm", lx, Y(1), "mask", { size: 16, bold: true, c: "g3" }); for (let k = 0; k < st.mask; k++) g.box("m" + k, X(L - 1 - k), Y(1), c, c, { t: "1", size: f, c: "g3", fill: "tint", on: st.grew && k === 0, from: [X(L - 1) + 20, Y(1)] }); g.text("vm", X(L - 1) + c / 2 + 32, Y(1), String(2 ** st.mask - 1), { size: Math.min(18, 80 / String(2 ** st.mask - 1).length), bold: true, c: "g3" }); }
    if (st.out) { const r = st.mask ? 2 : 1; [...res].forEach((b, i) => g.box("r" + i, X(i), Y(r), c, c, { t: b, size: f, c: "g2", fill: b === "1" ? "tint" : "pane", on: st.flip && b === "1", from: [X(i), Y(0)] })); g.text("vr", X(L - 1) + c / 2 + 32, Y(r), String(plain), { size: Math.min(18, 80 / String(plain).length), bold: true, c: "g2" }); }
    g.text("floor", 0, Y(2) + c / 2 + 8, "");
  },
};
