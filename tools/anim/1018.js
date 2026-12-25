const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1018, Binary Prefix Divisible By 5. Only the remainder travels on, hopping between five states as each bit arrives. Viewers play, pause, step or scrub, switch language, change speed and try random bits. It reads like a remainder state machine visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 1, 0]] },
    ten: { name: ["Hai lần chia hết", "Two hits"], input: [[1, 0, 1, 0, 1, 1]] },
    zero: { name: ["Bắt đầu bằng 0", "Starts with 0"], input: [[0, 1, 1]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(5) }, () => f(2))]; },
  code: [
    "result = []",
    "remainder = 0",
    "for bit in nums:",
    "    remainder = (remainder * 2 + bit) % 5",
    "    result.append(remainder == 0)",
    "return result",
  ],

  record([nums]) {
    const n = nums.length, steps = [], res = [];
    // Reference answer: build the whole number with big integers.
    let big = 0n;
    const values = nums.map((b) => (big = big * 2n + BigInt(b))), plain = values.map((v) => v % 5n === 0n);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: [...res], ...extra }), say = (a) => a.map((v) => v ? "✓" : "✕").join(" ");
    let r = 0;

    push(0, ["Đoạn đầu nào chia hết cho 5?", "Which prefixes divide by 5?"], ["Đọc các bit từ trái sang. Mỗi lần thêm một bit thì được một số nhị phân mới. Số đó có <b>chia hết cho 5</b> không?", "Read the bits from the left. Each new bit makes a new binary number. Is it <b>divisible by 5</b>?"]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${say(plain)}</b>`, `<b>${say(plain)}</b>`], { res: plain });
    push(1, ["Tính cả con số rồi chia?", "Build the number, then divide?"], ["Có tới <b>100.000 bit</b>: con số lớn khủng khiếp, tràn mọi kiểu số nguyên thường.", "There may be <b>100,000 bits</b>: a monstrous number that overflows ordinary integers."]);
    push(1, ["Chỉ cần giữ số dư", "The remainder is enough"], ["Thêm một bit là <b>nhân đôi rồi cộng bit</b>. Số dư mới tính được từ số dư cũ, nên chỉ có <b>5 trạng thái: 0 đến 4</b>.", "Adding a bit means <b>double, then add it</b>. The new remainder follows from the old one, so there are just <b>5 states: 0 to 4</b>."], { ring: true });

    push(2, ["Bắt đầu với số dư 0", "Start with remainder 0"], ["Chưa đọc bit nào.", "No bit read yet."], { ring: true, r, lines: [0, 1] });
    nums.forEach((b, i) => {
      const old = r, raw = old * 2 + b;
      r = raw % 5;
      res.push(r === 0);
      push(2, [`Thêm bit ${b}: dư ${r}`, `Add bit ${b}: remainder ${r}`], [`2 × ${old} + ${b} = ${raw}${raw > 4 ? `, chia 5 dư <b>${r}</b>` : ""}. ${i < 10 ? `Số này là ${values[i]}. ` : ""}${r ? "" : "<b>Chia hết!</b>"}`, `2 × ${old} + ${b} = ${raw}${raw > 4 ? `, which leaves <b>${r}</b>` : ""}. ${i < 10 ? `The number is ${values[i]}. ` : ""}${r ? "" : "<b>Divisible!</b>"}`], { ring: true, i, old, r, lines: [2, 3, 4] });
    });
    if (res.join() !== plain.join()) throw new Error("recorded run differs from big integers");

    push(3, ["Xong", "Done"], [`Trả về <b>${say(res)}</b>.`, `Return <b>${say(res)}</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bit một bước: thời gian <b>O(n)</b>, ngoài kết quả chỉ cần <b>O(1)</b> bộ nhớ.", "One step per bit: <b>O(n)</b> time and <b>O(1)</b> memory besides the result."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về chia hết thì <b>chỉ giữ số dư</b>, lấy dư ở mỗi bước. Bài 1015 và 974 cũng dùng ý này.", "For divisibility, <b>keep only the remainder</b> and reduce at every step. 1015 and 974 use the same idea."]);
    return { nums, answer: [...res], steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, p = Math.min(56, (W - 12) / Math.max(n, 4)), s = p - Math.min(8, p * .16), y = 10 + s / 2, X = (i) => W / 2 + (i - (n - 1) / 2) * p, R = 72, cy = y + s / 2 + 62 + R, P = (k, rad = R) => [W / 2 + rad * Math.sin(k / 5 * 2 * Math.PI), cy - rad * Math.cos(k / 5 * 2 * Math.PI)];
    nums.forEach((b, i) => { const now = st.i === i, known = i < st.res.length, ok = st.res[i]; g.box("b" + i, X(i), y, s, s, { t: String(b), size: s * .54, c: now ? "g1" : known && ok ? "g2" : "g0", fill: b ? "tint" : "pane", on: now, dim: st.ring && st.part === 2 && !known && .55 }); if (known) g.text("r" + i, X(i), y + s / 2 + 15, ok ? "✓" : "✕", { size: 17, bold: true, c: ok ? "g2" : "red" }); });
    if (st.ring) {
      for (let k = 0; k < 5; k++) { const [x, yy] = P(k), now = st.r === k; g.box("s" + k, x, yy, 40, 40, { t: String(k), size: 20, r: 20, c: k === 0 ? "g2" : now ? "g1" : "g0", fill: now ? "tint" : "pane", on: now }); }
      if (st.old !== undefined && st.old !== st.r) { const [x1, y1] = P(st.old), [x2, y2] = P(st.r), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; g.line("hop", x1 + ux * 23, y1 + uy * 23, x2 - ux * 27, y2 - uy * 27, { arrow: true, c: "g1", w: 4 }); }
    }
    g.text("floor", 0, cy + R + 28, "");
  },
};
