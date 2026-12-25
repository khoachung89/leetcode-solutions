const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1295, Find Numbers with Even Number of Digits. Divide by ten until nothing is left to learn how long each number is. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a digit counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 345, 2, 6, 7896]] },
    grow: { name: ["Dài dần", "Growing lengths"], input: [[9, 99, 999, 9999, 99999]] },
    all: { name: ["Chẵn hết", "All even"], input: [[10, 1000, 100000, 11, 22]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(3) }, () => { const d = 1 + f(5); return 10 ** (d - 1) + f(9 * 10 ** (d - 1)); })]; },
  code: [
    "count = 0",
    "for x in nums:",
    "    digits = 0",
    "    while x > 0:",
    "        x, digits = x // 10, digits + 1",
    "    if digits % 2 == 0:",
    "        count += 1",
    "return count",
  ],

  record([A]) {
    const n = A.length, steps = [], len = A.map((v) => String(v).length), plain = len.filter((d) => d % 2 === 0).length, state = A.map(() => 0);
    let count = 0;
    const calc = () => [{ c: "g2", t: [`đếm được <strong>${count}</strong>`, `count <strong>${count}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: [...state], ...extra });

    push(0, ["Bao nhiêu số có số chữ số chẵn?", "How many numbers have an even number of digits?"], ["Chú ý: <b>số lượng chữ số</b> chẵn, không phải bản thân số đó chẵn.", "Mind: the <b>number of digits</b> is even, not the number itself."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], plain ? [`<b>${A.filter((_, i) => len[i] % 2 === 0).join(", ")}</b>.`, `<b>${A.filter((_, i) => len[i] % 2 === 0).join(", ")}</b>.`] : ["Không có số nào.", "There are none."], { state: len });
    push(1, ["Xem số đó có chia hết cho 2?", "Test whether it divides by 2?"], ["Hiểu nhầm đề hay gặp: <b>2</b> là số chẵn nhưng chỉ có <b>1 chữ số</b>.", "A common misreading: <b>2</b> is even but has just <b>1 digit</b>."]);
    push(1, ["Chia 10 tới khi hết", "Divide by 10 until nothing is left"], ["Mỗi lần chia cho 10 là <b>bỏ đi một chữ số</b>. Số lần chia chính là số chữ số.", "Each division by 10 <b>drops one digit</b>. The number of divisions is the number of digits."]);

    push(2, ["Bắt đầu đếm từ 0", "Start the count at 0"], ["Xét từng số.", "Look at each number."], { calc: calc(), lines: [0] });
    A.forEach((v, i) => { const chain = [v]; let x = v, d = 0; while (x > 0) { x = Math.floor(x / 10); chain.push(x); d++; } state[i] = d; const ok = d % 2 === 0; if (ok) count++; push(2, [`${v} có ${d} chữ số`, `${v} has ${d} digit${d === 1 ? "" : "s"}`], [`${chain.join(" → ")}. ${ok ? "<b>Chẵn: đếm</b>." : "Lẻ: bỏ qua."}`, `${chain.join(" → ")}. ${ok ? "<b>Even: count it</b>." : "Odd: skip it."}`], { i, calc: calc(), lines: ok ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5] }); });
    if (count !== plain) throw new Error("recorded run differs from text lengths");

    push(3, ["Xong", "Done"], [`Trả về <b>${count}</b>.`, `Return <b>${count}</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số nhiều nhất 6 lần chia: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "At most 6 divisions per number: <b>O(n)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm chữ số: <b>chia 10 tới khi về 0</b>, hoặc len(str(x)). Vì x ≤ 100.000 nên còn có thể so khoảng: 10–99, 1000–9999, 100000.", "To count digits, <b>divide by 10 down to 0</b>, or use len(str(x)). As x ≤ 100,000, ranges work too: 10–99, 1000–9999, 100000."]);
    return { A, answer: count, steps };
  },

  draw(st, g, { A }) {
    const { W } = g, n = A.length, L = Math.max(4, ...A.map((v) => String(v).length)), c = Math.min(38, (W - 90) / L), h = Math.min(44, c + 8), y0 = 12 + c / 2, x0 = W / 2 - (L * c + 60) / 2 + c / 2;
    A.forEach((v, i) => { const t = String(v), d = st.state[i], ok = d && d % 2 === 0, now = st.i === i, col = ok ? "g2" : d ? "soft" : "g0"; [...t].forEach((ch, k) => g.box(`d${i}_${k}`, x0 + (L - t.length + k) * c, y0 + i * h, c - 4, c - 4, { t: ch, size: c * .52, r: 6, c: col, fill: ok ? "tint" : "pane", on: now, dim: d && !ok && !now && .5 })); if (d) g.box("n" + i, x0 + L * c + 26, y0 + i * h, 38, 30, { t: String(d), size: 17, r: 15, c: ok ? "g2" : "red", fill: "tint", on: now }); });
    g.text("floor", 0, y0 + (n - 1) * h + c / 2 + 12, "");
  },
};
