const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 258, Add Digits. Summing digits only ever removes multiples of 9, so the final digit follows from one remainder. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a digital root visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [38] },
    nine: { name: ["Chia hết cho 9", "A multiple of 9"], input: [774] },
    big: { name: ["Số lớn", "A big number"], input: [987654] },
  },
  random() { return [Math.floor(Math.random() * 10 ** (1 + Math.floor(Math.random() * 6)))]; },
  code: [
    "if num == 0:",
    "    return 0",
    "return 1 + (num - 1) % 9",
  ],

  record([num]) {
    const chain = [num], steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), sumOf = (v) => [...String(v)].reduce((a, c) => a + +c, 0);
    while (chain[chain.length - 1] > 9) chain.push(sumOf(chain[chain.length - 1]));
    const plain = chain[chain.length - 1], eq = (v) => `${[...String(v)].join(" + ")} = <b>${sumOf(v)}</b>`, all = chain.length;

    push(0, ["Cộng các chữ số tới khi còn một", "Add the digits until one is left"], [`Bắt đầu từ <b>${num}</b>. Cộng các chữ số của nó, rồi lại cộng tiếp.`, `Start from <b>${num}</b>. Add up its digits, then do it again.`], { upto: 1 });
    push(0, [`Kết quả là ${plain}`, `The result is ${plain}`], [all > 1 ? chain.slice(0, -1).map(eq).join(", rồi ") + "." : "Số này đã chỉ có một chữ số.", all > 1 ? chain.slice(0, -1).map(eq).join(", then ") + "." : "The number already has one digit."], { upto: all, hot: all - 1 });
    push(1, ["Cứ lặp lại cho tới khi xong?", "Just keep looping?"], ["Được, và khá nhanh. Nhưng đề thách thức: <b>không vòng lặp, không đệ quy</b>.", "That works, and is quick. But the challenge is: <b>no loop, no recursion</b>."], { upto: all });
    push(1, ["Mỗi chữ số mất đi bội của 9", "Every digit loses a multiple of 9"], ["Chữ số d ở hàng chục đáng giá 10·d. Cộng vào tổng nó chỉ còn d, tức là <b>mất 9·d</b>. Hàng trăm thì mất 99·d.", "A digit d in the tens place is worth 10·d. In the sum it counts as d, so <b>9·d is lost</b>. In the hundreds, 99·d."], { places: true });
    push(1, ["Phần dư khi chia 9 không đổi", "The remainder by 9 never changes"], ["Vì chỉ mất đi các bội của 9, mọi số trong dãy đều có <b>cùng phần dư</b>.", "Only multiples of 9 go away, so every number in the chain leaves <b>the same remainder</b>."], { upto: all, rest: true });

    let answer;
    if (num === 0) {
      answer = 0;
      push(2, ["Số 0 là trường hợp riêng", "Zero is a case of its own"], ["Chỉ có 0 mới cho ra 0. Trả về luôn.", "Only 0 ends at 0. Return it straight away."], { ring: 0, lines: [0, 1] });
    } else {
      const r = num % 9;
      push(2, [`${num} chia 9 dư ${r}`, `${num} leaves ${r} when divided by 9`], r ? [`Nên kết quả là <b>${r}</b>.`, `So the result is <b>${r}</b>.`] : ["Dư 0, nhưng một số dương không thể có tổng bằng 0. Kết quả phải là <b>9</b>.", "Remainder 0, yet a positive number cannot add up to 0. The result has to be <b>9</b>."], { ring: r, zero: !r, lines: [0, 2] });
      push(2, ["Lùi 1, chia dư, rồi cộng lại 1", "Step back 1, take the rest, add 1"], ["Mẹo này biến các phần dư 0..8 thành <b>1..9</b>, nên không cần xét riêng số chia hết cho 9.", "This turns the remainders 0..8 into <b>1..9</b>, so multiples of 9 need no special case."], { ring: (num - 1) % 9 + 1, nine: true, lines: [2] });
      answer = 1 + (num - 1) % 9;
      push(2, [`1 + (${num} − 1) % 9 = ${answer}`, `1 + (${num} − 1) % 9 = ${answer}`], [`${num - 1} chia 9 dư <b>${(num - 1) % 9}</b>, cộng 1 được <b>${answer}</b>.`, `${num - 1} leaves <b>${(num - 1) % 9}</b>; plus 1 makes <b>${answer}</b>.`], { ring: answer, nine: true, lines: [2] });
    }
    if (answer !== plain) throw new Error("recorded run differs from adding the digits");

    const end = { upto: all, hot: all - 1 };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [num ? 2 : 1] });
    push(3, ["Chi phí", "Cost"], ["Một phép chia lấy dư: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "A single remainder: <b>O(1)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Một số và <b>tổng các chữ số</b> của nó luôn cùng phần dư khi chia cho <b>9</b> (và cho 3).", "A number and its <b>digit sum</b> always leave the same remainder by <b>9</b> (and by 3)."], end);
    return { num, chain, answer, steps };
  },

  draw(st, g, { num, chain }) {
    const { W } = g, m = Math.max(chain.length, 2), low = 210;
    if (st.upto) {
      const w = Math.min(190, (W - 6) / m), bw = w - (W < 500 ? 28 : 46), X = (k) => W / 2 + (k - (chain.length - 1) / 2) * w, y = 78;
      chain.slice(0, st.upto).forEach((v, k) => {
        const t = String(v);
        g.box("c" + k, X(k), y, bw, 64, { t, size: Math.min(30, (bw - 8) / t.length * 1.7), c: st.hot === k ? "g2" : "g0", fill: "tint", on: st.hot === k, from: k ? [X(k - 1), y] : undefined });
        if (k) g.line("a" + k, X(k - 1) + bw / 2 + 3, y, X(k) - bw / 2 - 5, y, { arrow: true, c: "soft", w: 3 });
        if (st.rest) { g.text("r" + k, X(k), y + 56, ["dư " + v % 9, "rest " + v % 9], { size: 17, c: "g1", bold: true }); }
      });
    }
    if (st.places) {
      const ds = String(num), n = ds.length, w = Math.min(110, (W - 4) / Math.max(3, n)), X = (k) => W / 2 + (k - (n - 1) / 2) * w;
      [...ds].forEach((c, k) => {
        const p = 10 ** (n - 1 - k), s = W < 500 && n > 4 ? 12 : 15;
        g.box("d" + k, X(k), 48, Math.min(56, w - 6), 56, { t: c, size: 26, c: "g0", fill: "tint" });
        g.text("p" + k, X(k), 100, `×${p}`, { size: s });
        g.text("q" + k, X(k), 132, p > 1 ? `−${p - 1}×${c}` : ["giữ nguyên", "kept"], { size: p > 1 ? Math.min(s, (w - 6) / (String(p).length + 2) * 1.55) : Math.min(s, w / 6), c: p > 1 ? "red" : "g2", bold: true });
      });
    }
    if (st.ring !== undefined) {
      // The nine remainders on a circle; with nine set, the slot of 0 is relabelled 9.
      const R = 78, cx = W / 2, cy = 108;
      g.text("mid", cx, cy, String(num), { size: Math.min(26, 150 / String(num).length), bold: true, c: "ink" });
      for (let k = 0; k < 9; k++) { const a = (k / 9 - .25) * 2 * Math.PI, on = st.ring % 9 === k; g.box("k" + k, cx + R * Math.cos(a), cy + R * Math.sin(a), 38, 38, { t: k || !st.nine ? String(k) : "9", size: 18, r: 19, c: on ? st.zero ? "red" : "g2" : "line", fill: on ? "tint" : "pane", on }); }
    }
    g.text("floor", 0, low, "");
  },
};
