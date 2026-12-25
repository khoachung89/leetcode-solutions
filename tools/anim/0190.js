const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 190, Reverse Bits. The lowest bit of n is taken off and pushed onto the end of the result, thirty two times. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [43261596] },
    one: { name: ["Số 1", "The number 1"], input: [1] },
    ends: { name: ["Bit ở đầu", "Bits at the top"], input: [4026531840] },
  },
  random() { return [Math.floor(Math.random() * 2 ** 32)]; },
  code: [
    "result = 0",
    "for _ in range(32):",
    "    result = (result << 1) | (n & 1)",
    "    n >>= 1",
    "return result",
  ],

  record([input]) {
    const bits = input.toString(2).padStart(32, "0"), plain = parseInt([...bits].reverse().join(""), 2), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, taken: 0, ...extra });
    push(0, ["Lật ngược 32 bit", "Turn 32 bits around"], [`Số <b>${input}</b> viết bằng 32 bit, đọc theo bốn hàng. Bit đầu tiên đổi chỗ với bit cuối cùng, và cứ thế.`, `The number <b>${input}</b> written in 32 bits, read over four rows. The first bit swaps with the last one, and so on.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`Đọc các bit theo chiều ngược lại thì được <b>${plain}</b>.`, `Read backwards, the bits make <b>${plain}</b>.`], { taken: 32, end: true });
    push(1, ["Đổi sang chuỗi rồi đảo?", "Turn it into text and reverse?"], ["Được, nhưng rất dễ quên <b>các số 0 ở đầu</b>. Thiếu chúng là kết quả sai hoàn toàn. Luôn phải đủ <b>32 bit</b>.", "It works, but it is easy to forget <b>the zeroes in front</b>. Without them the result is all wrong. There are always <b>32 bits</b>."], { lead: bits.indexOf("1") < 0 ? 32 : bits.indexOf("1") });
    push(1, ["Như chuyển một chồng đĩa", "Like moving a pile of plates"], ["Lấy từng bit ở <b>cuối n</b> và đẩy vào <b>cuối kết quả</b>. Bit lấy ra trước sẽ nằm trước.", "Take bits off <b>the end of n</b> and push them onto <b>the end of the result</b>. The first one taken ends up in front."], { next: true });

    let n = input, result = 0;
    const calc = (d) => [{ c: "g2", t: `result <strong>${result}</strong>` }, { c: "g0", t: `n <strong>${n}</strong>` }];
    push(2, ["Kết quả bắt đầu bằng 0", "The result starts at 0"], ["Sẽ lặp <b>đúng 32 lần</b>, kể cả khi n đã hết bit 1.", "We loop <b>exactly 32 times</b>, even once n has no 1s left."], { next: true, calc: calc(), lines: [0, 1] });
    for (let k = 0; k < 32; k++) {
      const b = n % 2;
      result = result * 2 + b;
      n = Math.floor(n / 2);
      const t = k + 1;
      if (k < 6) push(2, [`Bit cuối là ${b}`, `The last bit is ${b}`], [`Kết quả dịch trái một chỗ rồi nhận bit <b>${b}</b>. n dịch phải, bỏ bit vừa lấy.`, `The result shifts left and takes the bit <b>${b}</b>. n shifts right and drops the bit we took.`], { taken: t, fresh: 1, calc: calc(), lines: [1, 2, 3] });
      else if (t % 8 === 0) push(2, [`Đã chuyển ${t} bit`, `${t} bits moved`], t === 32 ? ["Đủ 32 lần. <b>Dừng.</b>", "That is all 32. <b>Stop.</b>"] : n === 0 ? [`Lặp y như vậy. n đã bằng 0 nhưng <b>vẫn phải làm tiếp</b>, để kết quả được dịch đủ chỗ.`, `The same step repeats. n is already 0, but we <b>must go on</b> so that the result shifts far enough.`] : ["Lặp y như vậy.", "The same step repeats."], { taken: t, fresh: t === 8 ? 2 : 8, calc: calc(), lines: [1, 2, 3] });
    }
    if (result !== plain) throw new Error("recorded run differs from reversing the text");
    const end = { taken: 32, end: true };
    push(3, ["Xong", "Done"], [`Kết quả là <b>${result}</b>.`, `The result is <b>${result}</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Luôn đúng 32 bước: thời gian <b>O(1)</b>. Hai con số: bộ nhớ <b>O(1)</b>.", "Always exactly 32 steps: <b>O(1)</b> time. Two numbers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>n &amp; 1</b> đọc bit cuối, <b>n &gt;&gt; 1</b> bỏ nó, <b>(r &lt;&lt; 1) | b</b> thêm một bit. Giống % 10, // 10 và × 10 + với số thập phân.", "<b>n &amp; 1</b> reads the last bit, <b>n &gt;&gt; 1</b> drops it, <b>(r &lt;&lt; 1) | b</b> adds one. Just like % 10, // 10 and × 10 + in decimal."], end);
    return { bits, answer: result, steps };
  },

  draw(st, g, { bits }) {
    // Both numbers are grids of 8 bits per row. Bit k (from the left) of n leaves in the order 31, 30, ... and lands at slot 31 - k.
    const { W } = g, wide = W >= 620, gap = wide ? 50 : 0, half = wide ? (W - gap) / 2 : W, pitch = Math.min(42, (half - 4) / 8), c = pitch - 5, rows = 4 * pitch, y0 = 46, y1 = wide ? y0 : y0 + rows + 44;
    const cx = [wide ? half / 2 : W / 2, wide ? W - half / 2 : W / 2], X = (side, k) => cx[side] + (k % 8 - 3.5) * pitch, Y = (side, k) => (side ? y1 : y0) + Math.floor(k / 8) * pitch;
    g.text("t0", X(0, 0) - c / 2, y0 - c / 2 - 16, "n", { a: "start", size: 17, c: "g0", bold: true });
    g.text("t1", X(1, 0) - c / 2, y1 - c / 2 - 16, ["kết quả", "result"], { a: "start", size: 17, c: "g2", bold: true });
    for (let k = 0; k < 32; k++) { g.box("p" + k, X(0, k), Y(0, k), c, c, { layer: 0, fill: "none", dash: true }); g.box("q" + k, X(1, k), Y(1, k), c, c, { layer: 0, fill: "none", dash: true }); }
    [...bits].forEach((b, k) => {
      const order = 31 - k, gone = order < st.taken, fresh = gone && order >= st.taken - (st.fresh || 0), next = st.next && k === 31, lead = st.lead !== undefined && k < st.lead, one = b === "1";
      g.box("b" + k, X(gone ? 1 : 0, gone ? order : k), Y(gone ? 1 : 0, gone ? order : k), c, c, { t: b, size: c * .55, c: lead || fresh || next ? "red" : one ? gone ? "g2" : "g0" : "line", fill: one || lead ? "tint" : "pane", on: fresh || next, pop: fresh && st.fresh === 1 });
    });
    g.text("floor", 0, y1 + 3 * pitch + c / 2 + 8, "");
  },
};
