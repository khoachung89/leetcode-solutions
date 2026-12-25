const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 342, Power of Four. A power of four has a single 1 bit, and that bit sits at an even position. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit mask visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [16] },
    two: { name: ["Lũy thừa của 2, không phải của 4", "A power of 2, not of 4"], input: [8] },
    no: { name: ["Có hai bit 1", "Two 1 bits"], input: [20] },
  },
  random() { return [Math.random() < .7 ? 2 ** Math.floor(Math.random() * 10) : 1 + Math.floor(Math.random() * 400)]; },
  code: [
    "return (n > 0",
    "        and n & (n - 1) == 0",
    "        and n & 0x55555555 != 0)",
  ],

  record([n]) {
    const show = String(n).replace("-", "−"), size = Math.max(8, Math.abs(n).toString(2).length), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let p = 1, e = 0;
    while (p < n) { p *= 4; e++; }
    const plain = p === n;

    push(0, [`${show} có phải lũy thừa của 4?`, `Is ${show} a power of four?`], ["Các lũy thừa của 4 là 1, 4, 16, 64, 256… Mỗi số <b>gấp bốn</b> số trước.", "The powers of four are 1, 4, 16, 64, 256… Each is <b>four times</b> the one before."], { list: true });
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [`<b>${show} = 4<sup>${e}</sup></b>.`, `<b>${show} = 4<sup>${e}</sup></b>.`] : n > 0 ? [`${show} nằm giữa <b>${p / 4}</b> và <b>${p}</b>.`, `${show} lies between <b>${p / 4}</b> and <b>${p}</b>.`] : ["Mọi lũy thừa của 4 đều <b>lớn hơn 0</b>.", "Every power of four is <b>above 0</b>."], { list: true, spot: true });
    push(1, ["Cứ chia 4 mãi?", "Keep dividing by 4?"], ["Đúng, nhưng đề thách thức: <b>không vòng lặp, không đệ quy</b>.", "Correct, but the challenge is: <b>no loop, no recursion</b>."], { list: true });
    push(1, ["Lũy thừa của 4 cũng là của 2", "A power of 4 is a power of 2"], ["Nên nó có <b>đúng một bit 1</b>. Nhưng 2, 8, 32 cũng vậy. Khác nhau ở <b>vị trí</b> của bit đó.", "So it has <b>exactly one 1 bit</b>. But so do 2, 8 and 32. The difference is <b>where</b> that bit sits."], { table: true });
    push(1, ["Bit 1 phải ở vị trí chẵn", "The 1 must be at an even position"], ["1, 4, 16 có bit ở vị trí <b>0, 2, 4</b>. Còn 2, 8, 32 ở vị trí <b>1, 3, 5</b>.", "1, 4 and 16 have it at positions <b>0, 2, 4</b>. 2, 8 and 32 at <b>1, 3, 5</b>."], { table: true, tint: true });

    const row = { bits: true };
    let answer;
    if (n <= 0) {
      answer = false;
      push(2, [`${show} không lớn hơn 0`, `${show} is not above 0`], ["<b>Loại ngay.</b>", "<b>Rejected at once.</b>"], { big: true, lines: [0] });
    } else {
      push(2, ["Lớn hơn 0: qua", "Above 0: passed"], [`Viết ${show} ở hệ nhị phân: <b>${n.toString(2)}</b>.`, `In binary, ${show} is <b>${n.toString(2)}</b>.`], { ...row, lines: [0] });
      const one = (n & (n - 1)) === 0;
      push(2, one ? ["Đúng một bit 1: qua", "Exactly one 1 bit: passed"] : ["Nhiều hơn một bit 1", "More than one 1 bit"], [`n AND (n − 1) = <b>${n & (n - 1)}</b>${one ? "" : ", khác 0. <b>Không phải</b> lũy thừa của 2, nên cũng không phải của 4"}.`, `n AND (n − 1) = <b>${n & (n - 1)}</b>${one ? "" : ", not 0. It is <b>no</b> power of 2, so no power of 4 either"}.`], { ...row, ones: one ? "g2" : "red", lines: [1] });
      if (!one) answer = false; else {
        const pos = n.toString(2).length - 1;
        answer = (n & 0x55555555) !== 0;
        push(2, ["Mặt nạ 0x55555555", "The mask 0x55555555"], ["Ở hệ nhị phân nó là …0101 0101: bit 1 ở <b>mọi vị trí chẵn</b>.", "In binary it is …0101 0101: a 1 at <b>every even position</b>."], { ...row, mask: true, lines: [2] });
        push(2, answer ? [`Bit ở vị trí ${pos}: chẵn`, `The bit is at ${pos}: even`] : [`Bit ở vị trí ${pos}: lẻ`, `The bit is at ${pos}: odd`], answer ? ["Mặt nạ <b>giữ lại</b> bit đó: kết quả khác 0.", "The mask <b>keeps</b> that bit: the result is not 0."] : ["Mặt nạ <b>xóa mất</b> bit đó: kết quả là 0. Đây chỉ là lũy thừa của 2.", "The mask <b>wipes out</b> that bit: the result is 0. This is only a power of 2."], { ...row, mask: true, at: pos, ok: answer, lines: [2] });
      }
    }
    if (answer !== plain) throw new Error("recorded run differs from multiplying by four");

    const end = { list: true, spot: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [0, 1, 2] });
    push(3, ["Chi phí", "Cost"], ["Vài phép tính trên bit: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "A few bit operations: <b>O(1)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Mặt nạ bit</b> kiểm tra nhiều vị trí cùng lúc. Cách khác: lũy thừa của 2 mà chia 3 dư 1 thì là lũy thừa của 4.", "A <b>bit mask</b> tests many positions at once. Another way: a power of 2 that leaves 1 when divided by 3 is a power of 4."], end);
    return { n, size, answer, steps };
  },

  draw(st, g, { n, size, answer }) {
    const { W } = g, side = W < 500 ? 46 : 70;
    if (st.bits || st.table) {
      const rows = st.table ? [1, 2, 4, 8, 16, 32].map((v) => [String(v), v.toString(2).padStart(6, "0"), Math.log2(v) % 2 ? "g1" : "g2"]) : [["n", n.toString(2).padStart(size, "0"), "g0"], ...(st.mask ? [["mask", Array.from({ length: size }, (_, k) => (size - 1 - k) % 2 ? "0" : "1").join(""), "g3"]] : []), ...(st.at !== undefined ? [["AND", (n & 0x55555555).toString(2).padStart(size, "0"), "g2"]] : [])];
      const cols = rows[0][1].length, pitch = Math.min(st.table ? 40 : 52, (W - side - 6) / cols), c = Math.min(st.table ? 27 : 44, pitch - 2), step = c + (st.table ? 4 : 16), left = (W - side - pitch * cols) / 2 + side, y0 = 44;
      for (let k = 0; k < cols; k++) g.text("p" + k, left + (k + .5) * pitch, 14, String(cols - 1 - k), { size: Math.min(14, pitch * .6), c: (cols - 1 - k) % 2 ? "soft" : "g3", bold: (cols - 1 - k) % 2 === 0 });
      rows.forEach(([label, bits, col], r) => {
        const y = y0 + r * step;
        g.text("l" + r, left - 8, y, label, { a: "end", size: W < 500 ? 14 : 16, c: st.table && !st.tint ? "soft" : col, bold: true });
        [...bits].forEach((b, k) => { const pos = cols - 1 - k, hit = st.at === pos, tone = hit ? st.ok ? "g2" : "red" : st.ones && !r && b === "1" ? st.ones : st.table && !st.tint ? "g0" : col; g.box(`b${r}-${k}`, left + (k + .5) * pitch, y, c, c, { t: b, size: c * .54, r: 6, c: b === "1" || hit ? tone : "line", fill: b === "1" || hit ? "tint" : "pane", on: hit || st.ones && !r && b === "1" }); });
      });
    }
    if (st.big) g.box("big", W / 2, 70, Math.min(220, W - 20), 72, { t: String(n).replace("-", "−"), size: 30, c: "red", fill: "tint", on: true });
    if (st.list) {
      let e = 0;
      while (4 ** e < n) e++;
      const cols = W < 500 ? 5 : 7, from = Math.max(0, e - cols + 2), pitch = Math.min(100, (W - 6) / cols), c = Math.min(64, pitch - 6), y = 96, X = (k) => W / 2 + (k - from - (cols - 1) / 2) * pitch;
      for (let k = from; k < from + cols; k++) { const t = String(4 ** k), on = st.spot && answer && k === e; g.box("q" + k, X(k), y, c, c, { t, size: Math.min(c * .42, (c - 6) / t.length * 1.7), c: on ? "g2" : "line", fill: on ? "tint" : "pane", on }); }
      if (st.spot && !answer && n > 0) g.tag("n", (X(e - 1) + X(e)) / 2, y - c / 2 + 14, y - c / 2 - 34, String(n), "red");
      if (st.spot && n <= 0) g.text("n", W / 2, 24, String(n).replace("-", "−") + " ≤ 0", { size: 20, c: "red", bold: true });
    }
    g.text("floor", 0, 220, "");
  },
};
