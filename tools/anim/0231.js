const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 231, Power of Two. A power of two has a single 1 bit, and n & (n - 1) removes exactly that one. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [16] },
    no: { name: ["Không phải", "Not a power"], input: [12] },
    minus: { name: ["Số âm", "A negative"], input: [-16] },
  },
  random() { return [Math.random() < .5 ? 2 ** Math.floor(Math.random() * 10) : Math.floor(Math.random() * 300)]; },
  code: [
    "return n > 0 and (n & (n - 1)) == 0",
  ],

  record([n]) {
    const show = String(n).replace("-", "−"), size = Math.max(8, Math.abs(n).toString(2).length), bin = (v) => v.toString(2).padStart(size, "0"), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let p = 1, e = 0;
    while (p < n) { p *= 2; e++; }
    const plain = p === n, ones = n > 0 ? [...bin(n)].filter((b) => b === "1").length : 0;

    push(0, [`${show} có phải lũy thừa của 2?`, `Is ${show} a power of two?`], ["Các lũy thừa của 2 là 1, 2, 4, 8, 16, 32… Mỗi số <b>gấp đôi</b> số trước.", "The powers of two are 1, 2, 4, 8, 16, 32… Each is <b>double</b> the one before."], { list: true });
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [`<b>${show} = 2<sup>${e}</sup></b>.`, `<b>${show} = 2<sup>${e}</sup></b>.`] : n > 0 ? [`${show} nằm giữa <b>${p / 2}</b> và <b>${p}</b>.`, `${show} lies between <b>${p / 2}</b> and <b>${p}</b>.`] : ["Mọi lũy thừa của 2 đều <b>lớn hơn 0</b>.", "Every power of two is <b>above 0</b>."], { list: true, spot: true });
    push(1, ["Cứ chia đôi mãi?", "Keep halving?"], ["Chia cho 2 tới khi ra 1 hoặc ra số lẻ. Đúng, nhưng tốn tới <b>30 bước</b>. Đề thách thức: không dùng vòng lặp.", "Divide by 2 until we reach 1 or an odd number. Correct, but up to <b>30 steps</b>. The challenge: no loop."], { list: true });
    push(1, ["Nhìn ở hệ nhị phân", "Look at it in binary"], ["Lũy thừa của 2 luôn là 1, 10, 100, 1000…: <b>đúng một bit 1</b>.", "Powers of two are always 1, 10, 100, 1000…: <b>exactly one 1 bit</b>."], { table: true });

    let answer;
    if (n <= 0) {
      answer = false;
      push(2, [`${show} không lớn hơn 0`, `${show} is not above 0`], ["Loại ngay. Phải kiểm tra điều này trước, vì 0 cũng cho <b>0 AND −1 = 0</b>.", "Rejected at once. This check has to come first, because 0 also gives <b>0 AND −1 = 0</b>."], { big: true, bad: true, lines: [0] });
    } else {
      const at = bin(n).lastIndexOf("1"), r = (n & (n - 1)) >>> 0;
      answer = r === 0;
      push(2, ["Lớn hơn 0: qua", "Above 0: passed"], [`Viết ${show} ở hệ nhị phân: <b>${n.toString(2)}</b>.`, `In binary, ${show} is <b>${n.toString(2)}</b>.`], { rows: [["n", bin(n), "g0"]], lines: [0] });
      push(2, [`Trừ 1 được ${n - 1}`, `Subtract 1 to get ${n - 1}`], ["Số 1 cuối cùng thành 0, các số 0 sau nó thành 1.", "The last 1 becomes 0 and the 0s after it become 1."], { rows: [["n", bin(n), "g0"], ["n − 1", bin(n - 1), "g1"]], at, lines: [0] });
      push(2, [`${n} AND ${n - 1} = ${r}`, `${n} AND ${n - 1} = ${r}`], r ? [`Vẫn còn bit 1 khác, nên n có <b>nhiều hơn một bit 1</b>.`, "Another 1 is left, so n had <b>more than one 1</b>."] : ["Không còn bit 1 nào, nên n chỉ có <b>đúng một bit 1</b>.", "No 1 is left, so n had <b>exactly one 1</b>."], { rows: [["n", bin(n), "g0"], ["n − 1", bin(n - 1), "g1"], ["AND", bin(r), r ? "red" : "g2"]], at, lines: [0] });
    }
    if (answer !== plain || n > 0 && answer !== (ones === 1)) throw new Error("recorded run differs from doubling");

    const end = { list: true, spot: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [0] });
    push(3, ["Chi phí", "Cost"], ["Một phép so, một phép trừ, một phép AND: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "One comparison, one subtraction, one AND: <b>O(1)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>n AND (n − 1)</b> xóa bit 1 thấp nhất. Đừng quên loại <b>số 0 và số âm</b> trước.", "<b>n AND (n − 1)</b> clears the lowest 1 bit. Do not forget to rule out <b>zero and negatives</b> first."], end);
    return { n, size, answer, steps };
  },

  draw(st, g, { n, size, answer }) {
    const { W } = g, side = W < 500 ? 54 : 80;
    const grid = (rows, step, c, pitch, cols) => rows.forEach(([label, bits, col], r) => {
      const left = (W - side - pitch * cols) / 2 + side, y = c / 2 + 12 + r * step;
      g.text("l" + r, left - 10, y, label, { a: "end", size: W < 500 ? 15 : 17, c: col, bold: true });
      [...bits].forEach((b, k) => { const hit = st.at === k; g.box(`b${r}-${k}`, left + (k + .5) * pitch, y, c, c, { t: b, size: c * .52, c: hit ? "red" : b === "1" ? col : "line", fill: b === "1" || hit ? "tint" : "pane", on: hit }); });
    });
    if (st.rows) { const pitch = Math.min(52, (W - side - 6) / size), c = Math.min(44, pitch - 3); grid(st.rows, c + 20, c, pitch, size); }
    if (st.table) grid([1, 2, 4, 8].map((v) => [String(v), v.toString(2).padStart(5, "0"), "g2"]), 44, 36, 44, 5);
    if (st.big) g.box("big", W / 2, 60, Math.min(220, W - 20), 72, { t: String(n).replace("-", "−"), size: 30, c: "red", fill: "tint", on: true });
    if (st.list) {
      // The line of powers around n; n itself drops onto its power or into the gap between two of them.
      let e = 0;
      while (2 ** e < n) e++;
      const cols = W < 500 ? 5 : 7, from = Math.max(0, e - cols + 2), pitch = Math.min(100, (W - 6) / cols), c = Math.min(64, pitch - 6), y = 96, X = (k) => W / 2 + (k - from - (cols - 1) / 2) * pitch;
      for (let k = from; k < from + cols; k++) { const t = String(2 ** k), on = st.spot && answer && k === e; g.box("p" + k, X(k), y, c, c, { t, size: Math.min(c * .42, (c - 6) / t.length * 1.7), c: on ? "g2" : "line", fill: on ? "tint" : "pane", on }); }
      if (st.spot && !answer && n > 0) g.tag("n", (X(e - 1) + X(e)) / 2, y - c / 2 + 14, y - c / 2 - 34, String(n), "red");
      if (st.spot && n <= 0) g.text("n", W / 2, 24, String(n).replace("-", "−") + " ≤ 0", { size: 20, c: "red", bold: true });
    }
    g.text("floor", 0, 200, "");
  },
};
