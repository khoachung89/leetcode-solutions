const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 504, Base 7. Dividing by 7 again and again gives the digits from last to first, with the minus sign put back at the end. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a base conversion visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [100] },
    minus: { name: ["Số âm", "A negative"], input: [-59] },
    zero: { name: ["Số 0", "Zero"], input: [0] },
  },
  random() { return [Math.floor(Math.random() * 3000) - 900]; },
  code: [
    "if num == 0: return \"0\"",
    "n, digits = abs(num), []",
    "while n:",
    "    digits.append(str(n % 7))",
    "    n //= 7",
    "if num < 0: digits.append(\"-\")",
    "return \"\".join(reversed(digits))",
  ],

  record([num]) {
    const show = (v) => String(v).replace("-", "−"), plain = num.toString(7), size = Math.abs(num), steps = [], rows = [], big = plain.replace("-", "");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: rows.map((r) => ({ ...r })), ...extra }), places = [...big].map((d, k) => `${d} × ${7 ** (big.length - 1 - k)}`).join(" + ");

    push(0, [`Viết ${show(num)} ở hệ 7`, `Write ${show(num)} in base 7`], ["Hệ 7 chỉ có các chữ số <b>0..6</b>. Mỗi hàng đáng giá gấp 7 hàng bên phải: 1, 7, 49, 343…", "Base 7 only has digits <b>0..6</b>. Each place is worth 7 times the one to its right: 1, 7, 49, 343…"]);
    push(0, [`Ở đây là ${show(plain)}`, `Here it is ${show(plain)}`], num ? [`${places} = <b>${size}</b>.${num < 0 ? " Thêm dấu trừ ở đầu." : ""}`, `${places} = <b>${size}</b>.${num < 0 ? " Plus the minus sign in front." : ""}`] : ["Số 0 ở hệ nào cũng là 0.", "Zero is 0 in every base."], { goal: true });
    push(1, ["Tìm lũy thừa lớn nhất của 7 trước?", "Find the largest power of 7 first?"], ["Được, nhưng phải dò lũy thừa rồi mới trừ dần.", "It works, but we have to search for the power before subtracting."]);
    push(1, ["Số dư là chữ số cuối", "The remainder is the last digit"], ["Chia cho 7: <b>số dư</b> là chữ số hàng cuối, <b>thương</b> là phần còn lại. Lặp tới khi hết.", "Divide by 7: the <b>remainder</b> is the last digit, the <b>quotient</b> is what remains. Repeat until nothing is left."]);

    let answer;
    if (!num) {
      answer = "0";
      push(2, ["Số 0 là trường hợp riêng", "Zero is a case of its own"], ["Vòng lặp sẽ không chạy và cho <b>chuỗi rỗng</b>. Nên trả về “0” ngay.", "The loop would not run and leave <b>an empty string</b>. So return “0” straight away."], { goal: true, lines: [0] });
    } else {
      push(2, num < 0 ? [`Bỏ dấu, làm với ${size}`, `Drop the sign, work with ${size}`] : [`Bắt đầu với ${size}`, `Start with ${size}`], num < 0 ? ["Nhớ là số âm, thêm dấu <b>vào cuối cùng</b>.", "Remember it is negative and add the sign <b>at the very end</b>."] : ["Chưa có chữ số nào.", "No digits yet."], { n: size, lines: [1] });
      for (let n = size; n; n = Math.floor(n / 7)) {
        const q = Math.floor(n / 7), r = n % 7;
        rows.push({ n, q, r });
        push(2, [`${n} = 7 × ${q} + ${r}`, `${n} = 7 × ${q} + ${r}`], q ? [`Chữ số <b>${r}</b>. Còn lại ${q}.`, `Digit <b>${r}</b>. ${q} remains.`] : [`Chữ số <b>${r}</b>. Hết, <b>dừng</b>.`, `Digit <b>${r}</b>. Nothing remains, <b>stop</b>.`], { n: q, now: rows.length - 1, lines: [2, 3, 4] });
      }
      answer = (num < 0 ? "-" : "") + rows.map((x) => x.r).reverse().join("");
      push(2, ["Đọc từ dưới lên", "Read from the bottom up"], [`Chữ số cuối ra trước, nên phải <b>đảo ngược</b>.${num < 0 ? " Rồi thêm dấu trừ." : ""}`, `The last digit came first, so <b>reverse</b> them.${num < 0 ? " Then add the minus sign." : ""}`], { read: true, goal: true, lines: num < 0 ? [5, 6] : [6] });
    }
    if (answer !== plain) throw new Error("recorded run differs from the built-in conversion");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { goal: true, lines: [num ? 6 : 0] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vòng số nhỏ đi 7 lần: thời gian <b>O(log n)</b>, bộ nhớ <b>O(log n)</b> cho các chữ số.", "Each round makes it 7 times smaller: <b>O(log n)</b> time, <b>O(log n)</b> memory for the digits."], { goal: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Chia lấy dư, rồi đảo ngược</b> dùng được cho mọi hệ: 2, 7, 16, 26. Đừng quên số 0 và dấu trừ.", "<b>Take remainders, then reverse</b> works for any base: 2, 7, 16, 26. Do not forget zero and the sign."], { goal: true });
    return { num, plain, answer, steps, depth: big.length };
  },

  draw(st, g, { num, plain, depth }) {
    const { W } = g, rh = Math.min(42, 230 / depth), w = Math.min(420, W - 10), x0 = W / 2, col = [x0 - w * .32, x0 + w * .02, x0 + w * .36], fs = Math.min(20, rh * .52), y0 = 62;
    g.box("num", x0, 24, Math.min(200, W - 20), 40, { t: String(num).replace("-", "−"), size: 23, c: "g0", fill: "tint" });
    st.rows.forEach(({ n, q, r }, k) => {
      const y = y0 + k * rh + rh / 2, now = st.now === k, s = Math.min(fs, w * .3 / String(n).length * 1.5);
      g.text("n" + k, col[0], y, String(n), { size: s, bold: now, c: now ? "ink" : "soft" });
      g.text("q" + k, col[1], y, `÷ 7 = ${q}`, { size: Math.min(s, w * .34 / (6 + String(q).length) * 1.7), c: now ? "ink" : "soft" });
      g.box("r" + k, col[2], y, rh + 6, rh - 6, { t: String(r), size: fs, c: "g2", fill: "tint", on: now });
    });
    if (st.read) g.line("up", col[2] + rh / 2 + 18, y0 + depth * rh - 4, col[2] + rh / 2 + 18, y0 + 6, { arrow: true, c: "g1", w: 3 });
    const low = y0 + depth * rh + 34, p = Math.min(50, (W - 10) / plain.length);
    if (st.goal) [...plain].forEach((ch, k) => { const id = plain.length - 1 - k; g.box("d" + id, x0 + (k - (plain.length - 1) / 2) * p, low, p - 5, 44, { t: ch === "-" ? "−" : ch, size: Math.min(23, p * .55), c: ch === "-" ? "red" : "g2", fill: "tint", from: st.read && ch !== "-" ? [col[2], y0 + id * rh + rh / 2] : undefined }); });
    g.text("floor", 0, low + 30, "");
  },
};
