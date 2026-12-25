const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 191, Number of 1 Bits. The trick n & (n - 1) removes the lowest 1 each time, so the loop runs once per 1 bit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [44] },
    one: { name: ["Một bit duy nhất", "A single bit"], input: [128] },
    full: { name: ["Toàn bit 1", "All ones"], input: [63] },
  },
  random() { return [Math.floor(Math.random() * [64, 256, 1024][Math.floor(Math.random() * 3)])]; },
  code: [
    "count = 0",
    "while n:",
    "    n &= n - 1",
    "    count += 1",
    "return count",
  ],

  record([input]) {
    const size = Math.max(8, input.toString(2).length), bin = (v) => v.toString(2).padStart(size, "0"), plain = [...bin(input)].filter((b) => b === "1").length, steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, n: bin(input), ...extra });

    push(0, [`Số ${input} có mấy bit 1?`, `How many 1 bits does ${input} have?`], [`Viết ở hệ nhị phân: <b>${input.toString(2)}</b>. Hãy đếm các số 1.`, `In binary it is <b>${input.toString(2)}</b>. Count the 1s.`]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`Có <b>${plain}</b> bit 1.`, plain === 1 ? "There is <b>1</b> bit set." : `There are <b>${plain}</b> bits set.`], { lit: true });
    push(1, ["Xem từng bit một?", "Look at every bit?"], ["Được, nhưng phải đi qua cả <b>các số 0</b>: có thể tới 32 bước dù chỉ có một bit 1.", "It works, but also walks over <b>every 0</b>: up to 32 steps even for a single 1."]);
    const low = bin(input).lastIndexOf("1");
    push(1, ["Trừ 1 thì chuyện gì xảy ra?", "What does subtracting 1 do?"], input ? ["Số 1 <b>cuối cùng</b> thành 0, các số 0 sau nó thành 1. Phần bên trái <b>giữ nguyên</b>.", "The <b>last</b> 1 becomes 0 and the 0s after it become 1. Everything to its left <b>stays the same</b>."] : ["Số 1 <b>cuối cùng</b> thành 0, các số 0 sau nó thành 1. Ở đây n = 0 nên không có gì để trừ.", "The <b>last</b> 1 becomes 0 and the 0s after it become 1. Here n = 0, so there is nothing to subtract."], input ? { m: bin(input - 1), at: low } : {});
    push(1, ["Vậy n AND (n − 1) xóa đúng một bit 1", "So n AND (n − 1) removes exactly one 1"], ["Phép AND chỉ giữ chỗ nào <b>cả hai đều là 1</b>. Số 1 cuối cùng biến mất, còn lại y nguyên.", "AND keeps a 1 only where <b>both have a 1</b>. The last 1 disappears and the rest is untouched."], input ? { m: bin(input - 1), r: bin((input & (input - 1)) >>> 0), at: low } : {});

    let n = input, count = 0;
    const calc = () => [{ c: "g0", t: `n <strong>${n}</strong>` }, { c: "g2", t: `count <strong>${count}</strong>` }];
    push(2, ["count bắt đầu bằng 0", "count starts at 0"], n ? ["Lặp cho tới khi n không còn bit 1 nào.", "Loop until n has no 1 bits left."] : ["n đã bằng 0, nên vòng lặp <b>không chạy</b>.", "n is already 0, so the loop <b>never runs</b>."], { calc: calc(), lines: [0, 1] });
    while (n) {
      const old = n, next = (n & (n - 1)) >>> 0, at = bin(old).lastIndexOf("1");
      n = next;
      count++;
      push(2, [`${old} AND ${old - 1} = ${n}`, `${old} AND ${old - 1} = ${n}`], n ? [`Bỏ được một bit 1. Đã đếm <b>${count}</b>.`, `One 1 bit is gone. Counted <b>${count}</b> so far.`] : [`Bỏ bit 1 cuối cùng, n = 0. Đã đếm <b>${count}</b>. <b>Dừng.</b>`, `The last 1 is gone and n = 0. Counted <b>${count}</b>. <b>Stop.</b>`], { n: bin(old), m: bin(old - 1), r: bin(n), at, calc: calc(), lines: [1, 2, 3] });
    }
    if (count !== plain) throw new Error("recorded run differs from counting the text");
    const end = { lit: true, end: true };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${count}</b>.`, `The answer is <b>${count}</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], [`Số vòng lặp bằng số bit 1, ở đây là ${count}, nhiều nhất 32: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.`, `One round per 1 bit, here ${count}, at most 32: <b>O(1)</b> time and <b>O(1)</b> memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>n AND (n − 1)</b> xóa bit 1 thấp nhất. Nếu kết quả là 0 ngay lần đầu thì n là <b>lũy thừa của 2</b>.", "<b>n AND (n − 1)</b> clears the lowest 1 bit. If that gives 0 the first time, n is a <b>power of two</b>."], end);
    return { size, answer: count, steps };
  },

  draw(st, g, { size }) {
    const { W } = g, side = W < 500 ? 54 : 80, pitch = Math.min(52, (W - side - 6) / size), c = Math.min(44, pitch - 3), left = (W - side - pitch * size) / 2 + side, top = c / 2 + 14, step = c + 20, X = (k) => left + (k + .5) * pitch;
    const row = (name, bits, r, col, label) => {
      const y = top + r * step;
      g.text("l" + name, left - 10, y, label, { a: "end", size: W < 500 ? 15 : 17, c: col, bold: true });
      [...bits].forEach((b, k) => {
        const one = b === "1", hit = st.at === k, after = st.at !== undefined && k > st.at;
        g.box(name + k, X(k), y, c, c, { t: b, size: c * .52, c: hit ? "red" : one ? col : "line", fill: one || hit ? "tint" : "pane", on: hit || st.lit && one, dim: name !== "n" && after && .7 });
      });
    };
    row("n", st.n, 0, st.lit ? "g2" : "g0", "n");
    if (st.m) row("m", st.m, 1, "g1", "n − 1");
    if (st.r) { row("r", st.r, 2, "g2", "AND"); g.line("rule", left, top + 1.5 * step, left + pitch * size, top + 1.5 * step, { c: "soft", w: 2 }); }
    g.text("floor", 0, top + 2 * step + c / 2 + 8, "");
  },
};
