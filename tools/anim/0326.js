const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 326, Power of Three. The largest 32-bit power of three is divided by n, and it only divides evenly by other powers of three. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a number theory visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [27] },
    no: { name: ["Chia hết cho 3 vẫn chưa đủ", "Divisible by 3, yet not a power"], input: [45] },
    minus: { name: ["Số 0", "Zero"], input: [0] },
  },
  random() { return [Math.random() < .5 ? 3 ** Math.floor(Math.random() * 10) : 1 + Math.floor(Math.random() * 300)]; },
  code: [
    "return n > 0 and 1162261467 % n == 0",
  ],

  record([n]) {
    const MAX = 3 ** 19, show = String(n).replace("-", "−"), steps = [], chain = [n], num = (v) => [String(v).replace(/\B(?=(\d{3})+$)/g, "."), String(v).replace(/\B(?=(\d{3})+$)/g, ",")], [M, Me] = num(MAX), push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    if (n > 0) while (chain[chain.length - 1] % 3 === 0) chain.push(chain[chain.length - 1] / 3);
    const last = chain[chain.length - 1], plain = last === 1, e = chain.length - 1;

    push(0, [`${show} có phải lũy thừa của 3?`, `Is ${show} a power of three?`], ["Các lũy thừa của 3 là 1, 3, 9, 27, 81, 243… Mỗi số <b>gấp ba</b> số trước.", "The powers of three are 1, 3, 9, 27, 81, 243… Each is <b>three times</b> the one before."], { list: true });
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [`<b>${show} = 3<sup>${e}</sup></b>.`, `<b>${show} = 3<sup>${e}</sup></b>.`] : n > 0 ? ["Nó <b>không có trong dãy</b> này.", "It is <b>not in this list</b>."] : ["Mọi lũy thừa của 3 đều <b>lớn hơn 0</b>.", "Every power of three is <b>above 0</b>."], { list: true, spot: true });
    push(1, ["Cứ chia 3 mãi?", "Keep dividing by 3?"], n > 0 ? [`${chain.map((v) => num(v)[0]).join(" → ")}. ${plain ? "Về được 1." : `Kẹt ở ${num(last)[0]}.`} Đúng, nhưng đề thách thức: <b>không vòng lặp</b>.`, `${chain.map((v) => num(v)[1]).join(" → ")}. ${plain ? "It reaches 1." : `Stuck at ${num(last)[1]}.`} Correct, but the challenge is: <b>no loop</b>.`] : ["Đúng với số dương. Với 0 thì nó <b>chia mãi không dừng</b>. Đề còn thách thức: không vòng lặp.", "Correct for positive numbers. With 0 it <b>never stops</b>. And the challenge is: no loop."], { chain: n > 0 });
    push(1, ["Lấy lũy thừa lớn nhất của 3", "Take the largest power of three"], [`Trong số nguyên 32 bit, đó là 3<sup>19</sup> = <b>${M}</b>: tích của <b>19 số 3</b> và không có gì khác.`, `Among 32-bit integers it is 3<sup>19</sup> = <b>${Me}</b>: a product of <b>nineteen 3s</b> and nothing else.`], { threes: 0 });
    push(1, ["Ước của nó chỉ toàn số 3", "Its divisors are made of 3s only"], ["3 là <b>số nguyên tố</b>, nên mọi ước của 3<sup>19</sup> đều là một nhóm các số 3: 1, 3, 9, 27…", "3 is <b>prime</b>, so every divisor of 3<sup>19</sup> is a group of those 3s: 1, 3, 9, 27…"], { threes: 3 });

    let answer;
    if (n <= 0) {
      answer = false;
      push(2, [`${show} không lớn hơn 0`, `${show} is not above 0`], ["Loại ngay, <b>không được chia</b>: chia cho 0 sẽ báo lỗi.", "Rejected at once, <b>without dividing</b>: dividing by 0 would crash."], { big: true, lines: [0] });
    } else {
      const rest = MAX % n;
      answer = rest === 0;
      push(2, ["Lớn hơn 0: qua", "Above 0: passed"], [`Giờ chia 3<sup>19</sup> cho <b>${num(n)[0]}</b>.`, `Now divide 3<sup>19</sup> by <b>${num(n)[1]}</b>.`], { threes: 0, lines: [0] });
      push(2, answer ? ["Chia hết", "It divides evenly"] : [`Dư ${num(rest)[0]}`, `${num(rest)[1]} is left over`], answer ? [e ? `${num(n)[0]} gồm đúng <b>${e} số 3</b> lấy ra từ 19 số đó.` : "1 là 3<sup>0</sup>: <b>không cần số 3 nào</b>.", e ? `${num(n)[1]} is exactly <b>${e} of those 3s</b>.` : "1 is 3<sup>0</sup>: <b>no 3 needed at all</b>."] : [last > 1 && e ? `${num(n)[0]} chứa thừa số <b>${num(last)[0]}</b>, mà 3<sup>19</sup> thì không có.` : `${num(n)[0]} <b>không phải nhóm các số 3</b>.`, last > 1 && e ? `${num(n)[1]} contains the factor <b>${num(last)[1]}</b>, which 3<sup>19</sup> does not have.` : `${num(n)[1]} <b>is not a group of 3s</b>.`], { threes: e, odd: answer ? undefined : last, lines: [0] });
    }
    if (answer !== plain) throw new Error("recorded run differs from dividing by three");

    const end = { list: true, spot: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [0] });
    push(3, ["Chi phí", "Cost"], ["Một phép so và một phép chia: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "One comparison and one division: <b>O(1)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Mẹo này chỉ đúng với <b>số nguyên tố</b>. Với 4 thì sai: 2 cũng là ước của 4<sup>15</sup>.", "The trick only works for <b>primes</b>. For 4 it fails: 2 also divides 4<sup>15</sup>."], end);
    return { n, e, chain, answer, steps };
  },

  draw(st, g, { n, chain, answer }) {
    const { W } = g, show = (v) => String(v).replace("-", "−"), fit = (t, w, max) => Math.min(max, (w - 6) / t.length * 1.7);
    if (st.list) {
      let e = 0;
      while (3 ** e < n) e++;
      const cols = W < 500 ? 5 : 7, from = Math.max(0, e - cols + 2), pitch = Math.min(100, (W - 6) / cols), c = Math.min(64, pitch - 6), y = 96, X = (k) => W / 2 + (k - from - (cols - 1) / 2) * pitch;
      for (let k = from; k < from + cols; k++) { const t = String(3 ** k), on = st.spot && answer && k === e; g.box("p" + k, X(k), y, c, c, { t, size: fit(t, c, c * .42), c: on ? "g2" : "line", fill: on ? "tint" : "pane", on }); }
      if (st.spot && !answer) g.text("n", W / 2, 32, n > 0 ? [`${n} không có ở đây`, `${n} is not here`] : `${show(n)} ≤ 0`, { size: 19, c: "red", bold: true });
    }
    if (st.chain) {
      const cols = W < 500 ? 5 : 10, w = Math.min(104, (W - 6) / cols), rows = Math.ceil(chain.length / cols);
      chain.forEach((v, k) => { const row = Math.floor(k / cols), inRow = Math.min(cols, chain.length - row * cols), end = k === chain.length - 1; g.box("c" + k, W / 2 + (k % cols - (inRow - 1) / 2) * w, 96 + (row - (rows - 1) / 2) * 50, w - 8, 42, { t: String(v), size: fit(String(v), w - 8, 20), c: end ? v === 1 ? "g2" : "red" : "g0", fill: "tint", on: end }); });
    }
    if (st.threes !== undefined) {
      const cols = W < 500 ? 7 : 10, s = 38, gap = 8;
      g.text("t", W / 2, 14, "3¹⁹ = 3 × 3 × … × 3", { size: 17, bold: true, c: "ink" });
      for (let k = 0; k < 19; k++) { const row = Math.floor(k / cols), inRow = Math.min(cols, 19 - row * cols), on = k < st.threes; g.box("x" + k, W / 2 + (k % cols - (inRow - 1) / 2) * (s + gap), 56 + row * (s + gap), s, s, { t: "3", size: 19, r: s / 2, c: on ? "g2" : "line", fill: on ? "tint" : "pane", on }); }
      if (st.odd !== undefined) g.box("odd", W / 2, 60 + Math.ceil(19 / cols) * (s + gap), Math.max(64, String(st.odd).length * 13 + 20), 42, { t: String(st.odd), size: 20, c: "red", fill: "tint", on: true });
    }
    if (st.big) g.box("big", W / 2, 90, Math.min(220, W - 20), 72, { t: show(n), size: 30, c: "red", fill: "tint", on: true });
    g.text("floor", 0, 226, "");
  },
};
