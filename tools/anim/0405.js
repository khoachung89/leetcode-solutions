const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 405, Convert a Number to Hexadecimal. The 32 bits are cut into groups of four from the right, and each group is one hex digit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a number base visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [26] },
    minus: { name: ["Số âm", "A negative"], input: [-1] },
    big: { name: ["Ba chữ số", "Three digits"], input: [2748] },
  },
  random() { return [Math.random() < .3 ? -1 - Math.floor(Math.random() * 300) : Math.floor(Math.random() * 16 ** (1 + Math.floor(Math.random() * 4)))]; },
  code: [
    "if num == 0: return \"0\"",
    "digits = \"0123456789abcdef\"",
    "x = num & 0xFFFFFFFF",
    "out = []",
    "while x:",
    "    out.append(digits[x & 15])",
    "    x >>= 4",
    "return \"\".join(reversed(out))",
  ],

  record([num]) {
    const show = String(num).replace("-", "−"), u = num >>> 0, bits = u.toString(2).padStart(32, "0"), plain = u.toString(16), steps = [], out = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: [...out], ...extra });

    push(0, [`Viết ${show} ở hệ 16`, `Write ${show} in base 16`], ["Hệ 16 có 16 chữ số: 0..9 rồi <b>a, b, c, d, e, f</b> cho 10..15. Không được dùng hàm có sẵn.", "Base 16 has 16 digits: 0..9, then <b>a, b, c, d, e, f</b> for 10..15. No built-in conversion allowed."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${plain}</b>, không có số 0 thừa ở đầu.`, `<b>${plain}</b>, with no extra zeros in front.`], { goal: true });
    push(1, num < 0 ? ["Số âm thì chia kiểu gì?", "How do you divide a negative?"] : ["Chia 16 lấy dư nhiều lần?", "Divide by 16 again and again?"], num < 0 ? ["Chia 16 lấy dư với số âm rất rối. Nhưng máy tính lưu số âm bằng <b>32 bit bù hai</b>, và các bit thì không có dấu.", "Remainders of negatives are messy. But the computer stores them as <b>32-bit two's complement</b>, and bits have no sign."] : ["Với số dương thì được. Với số âm thì rối. Hãy <b>nhìn thẳng vào các bit</b>, số âm hay dương đều như nhau.", "Fine for positive numbers, messy for negative ones. So <b>look at the bits</b>, where the sign makes no difference."], { bits: true });
    push(1, ["Bốn bit là một chữ số", "Four bits make one digit"], ["Bốn bit có 16 khả năng, 0..15: <b>vừa đúng một chữ số hệ 16</b>. 32 bit là 8 nhóm.", "Four bits have 16 possible values, 0..15: <b>exactly one hex digit</b>. 32 bits are 8 groups."], { bits: true, groups: true });

    if (!num) {
      out.push("0");
      push(2, ["Số 0 là trường hợp riêng", "Zero is a case of its own"], ["Vòng lặp sẽ không chạy lần nào, nên trả về <b>0</b> ngay.", "The loop would never run, so return <b>0</b> straight away."], { bits: true, groups: true, at: 0, lines: [0] });
    } else {
      push(2, num < 0 ? ["Lấy đúng 32 bit", "Take exactly 32 bits"] : ["Giữ 32 bit", "Keep 32 bits"], num < 0 ? [`${show} trở thành <b>${u}</b>, cùng các bit đó nhưng <b>không còn dấu</b>.`, `${show} becomes <b>${u}</b>: the same bits, <b>without a sign</b>.`] : ["Số dương thì không thay đổi gì.", "A positive number is unchanged."], { bits: true, groups: true, lines: [1, 2, 3] });
      for (let x = u, k = 0; x; x = Math.floor(x / 16), k++) {
        const v = x % 16, d = v.toString(16), rest = Math.floor(x / 16);
        out.unshift(d);
        push(2, [`Nhóm ${bits.slice(28 - 4 * k, 32 - 4 * k)} = ${v}${v > 9 ? `, là ${d}` : ""}`, `Group ${bits.slice(28 - 4 * k, 32 - 4 * k)} = ${v}${v > 9 ? `, that is ${d}` : ""}`], rest ? ["Ghi chữ số này <b>vào phía trước</b>, rồi dời sang phải 4 bit.", "Write the digit <b>in front</b>, then shift right by 4 bits."] : ["Ghi chữ số này. Phần còn lại toàn 0, nên <b>dừng</b>.", "Write the digit. Only zeros are left, so <b>stop</b>."], { bits: true, groups: true, at: k, lines: [4, 5, 6] });
      }
    }
    const answer = out.join("");
    if (answer !== plain) throw new Error("recorded run differs from the built-in conversion");

    const end = { bits: true, groups: true, end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [num ? 7 : 0] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất 8 nhóm: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "At most 8 groups: <b>O(1)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>x AND 15</b> lấy bốn bit cuối, <b>dời phải 4</b> bỏ chúng đi. Với hệ 8 thì dùng 3 bit.", "<b>x AND 15</b> reads the last four bits, <b>shifting right by 4</b> drops them. For base 8 use 3 bits."], end);
    return { num, bits, plain, answer, steps };
  },

  draw(st, g, { num, bits, plain }) {
    const { W } = g, two = W < 700, per = two ? 4 : 8, gap = 14, b = Math.min(27, (W - 4 - gap * (per - 1)) / (per * 4)), gw = b * 4 + gap, GX = (k) => W / 2 + (per - 1 - k % per - (per - 1) / 2) * gw, y0 = 30, rows = two ? 2 : 1, gy = (k) => y0 + (two ? 1 - Math.floor(k / per) : 0) * 70, shown = st.goal ? [...plain] : st.out;
    // Group k counts from the right end, so group 0 holds the lowest bits.
    if (!st.bits) g.box("num", W / 2, 58, Math.min(260, W - 20), 66, { t: String(num).replace("-", "−"), size: Math.min(32, 380 / String(num).length), c: "g0", fill: "tint" });
    if (st.bits) for (let k = 0; k < 8; k++) {
      const now = st.at === k, used = st.at > k || st.end && k < plain.length, idle = st.end && k >= plain.length;
      for (let j = 0; j < 4; j++) { const t = bits[28 - 4 * k + j]; g.box(`b${k}-${j}`, GX(k) + (j - 1.5) * b, gy(k), b - 2, b + 5, { t, size: b * .58, r: 4, c: t === "1" ? now ? "red" : "g0" : "line", fill: t === "1" ? "tint" : "pane", dim: (used && !st.end || idle) && .4 }); }
      if (st.groups) g.line("g" + k, GX(k) - b * 2 + 2, gy(k) + b / 2 + 10, GX(k) + b * 2 - 2, gy(k) + b / 2 + 10, { c: now ? "red" : "soft", w: now ? 4 : 2 });
    }
    const low = y0 + (rows - 1) * 70 + 112, w = Math.min(50, (W - 6) / 8), len = shown.length;
    shown.forEach((d, k) => { const id = len - 1 - k, now = st.at === id; g.box("d" + id, W / 2 + (k - (len - 1) / 2) * w, low, w - 5, 48, { t: d, size: 24, c: "g2", fill: "tint", on: now, from: now ? [GX(id), gy(id)] : undefined }); });
    g.text("floor", 0, low + 34, "");
  },
};
