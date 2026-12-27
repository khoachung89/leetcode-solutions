const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2578, Split With Minimum Sum. A digit in a higher place weighs ten times more, so the two smallest digits take the two highest places. Sort the digits and deal them out in turn. Viewers play, pause, step or scrub, switch language, change speed and try random numbers with 3 to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [524317] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4325] },
    ex1: { name: ["Có chữ số 0", "With zeros"], input: [1002] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(100, 999999)];
  },
  code: [
    "digits = sorted(str(num))",
    "a = b = 0",
    "for i, ch in enumerate(digits):",
    "    if i % 2 == 0:",
    "        a = a * 10 + int(ch)",
    "    else:",
    "        b = b * 10 + int(ch)",
    "return a + b",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(N)].map(Number), n = D.length, ord = D.map((_, i) => i).sort((x, y) => D[x] - D[y] || x - y), Z = ord.map((i) => D[i]); let a = 0, b = 0; const S = [];
    Z.forEach((d, i) => { if (i % 2) b = b * 10 + d; else a = a * 10 + d; S.push({ i, d, a, b }); }); const answer = a + b;
    let plain = Infinity; for (let m = 1; m < 2 ** n - 1; m++) { let x = 0, z = 0; Z.forEach((d, i) => { if (m >> i & 1) x = x * 10 + d; else z = z * 10 + d; }); plain = Math.min(plain, x + z); } if (plain !== answer) throw new Error("recorded run differs from trying every split");
    const h = n >> 1, c1 = +D.slice(0, h).join(""), c2 = +D.slice(h).join(""), s1 = +Z.slice(0, h).join(""), s2 = +Z.slice(h).join("");
    const PV = ["hàng đơn vị", "hàng chục", "hàng trăm", "hàng nghìn", "hàng chục nghìn"], PE = ["ones", "tens", "hundreds", "thousands", "ten thousands"], La = Math.ceil(n / 2), Lb = n >> 1;
    push(0, [`Chia chữ số của ${num(N)} cho hai số`, `Split the digits of ${numE(N)} into two numbers`], ["Dùng hết mọi chữ số, xếp thứ tự nào cũng được, số 0 đứng đầu cũng được. Tổng hai số phải <b>nhỏ nhất</b>.", "Use every digit, in any order; leading zeros are fine. The sum of the two numbers must be <b>as small as possible</b>."], { k: 0 });
    push(0, [`Tổng nhỏ nhất: ${num(answer)}`, `The smallest sum: ${numE(answer)}`], [`${num(a)} + ${num(b)} = <b>${num(answer)}</b>.`, `${numE(a)} + ${numE(b)} = <b>${numE(answer)}</b>.`], { k: n, sum: 1, so: 1 });
    push(1, ["Cắt đôi số đó ra?", "Cut the number in half?"], [`${num(c1)} + ${num(c2)} = ${num(c1 + c2)}. Sắp xếp rồi mới cắt: ${num(s1)} + ${num(s2)} = ${num(s1 + s2)}. ${s1 + s2 > answer ? `Vẫn lớn hơn <b>${num(answer)}</b>.` : "Lần này đúng, nhưng chỉ là may."}`, `${numE(c1)} + ${numE(c2)} = ${numE(c1 + c2)}. Sort first, then cut: ${numE(s1)} + ${numE(s2)} = ${numE(s1 + s2)}. ${s1 + s2 > answer ? `Still more than <b>${numE(answer)}</b>.` : "Right this time, but only by luck."}`], { k: 0 });
    push(1, ["Hàng càng cao càng nặng", "Higher places weigh more"], ["Một chữ số ở hàng chục nặng gấp 10 lần ở hàng đơn vị. Vậy hai số nên <b>ngắn đều nhau</b>, và chữ số nhỏ nằm ở <b>hàng cao</b>.", "A digit in the tens place weighs 10 times what it does in the ones. So keep both numbers <b>equally short</b> and put small digits in the <b>high places</b>."], { k: 0 });
    push(2, ["Sắp xếp tăng dần", "Sort, smallest first"], ["Giờ chỉ việc chia lần lượt: một cho a, một cho b.", "Now just deal them out in turn: one to a, one to b."], { k: 0, so: 1, lines: [0, 1] });
    S.forEach((q) => { const o = q.i % 2, pl = (o ? Lb : La) - 1 - (q.i >> 1), w = o ? "b" : "a"; push(2, [`${q.d} vào ${PV[pl]} của ${w}`, `${q.d} goes to the ${PE[pl]} of ${w}`], [q.i === 0 && q.d === 0 ? "Số 0 đứng đầu được phép, và nó không làm tổng tăng." : `${w} giờ là <b>${num(o ? q.b : q.a)}</b>.`, q.i === 0 && q.d === 0 ? "A leading zero is allowed, and it adds nothing to the sum." : `${w} is now <b>${numE(o ? q.b : q.a)}</b>.`], { k: q.i + 1, now: q.i, so: 1, lines: o ? [2, 5, 6] : [2, 3, 4] }); });
    push(2, ["Cộng hai số lại", "Add the two numbers"], [`${num(a)} + ${num(b)} = <b>${num(answer)}</b>.`, `${numE(a)} + ${numE(b)} = <b>${numE(answer)}</b>.`], { k: n, so: 1, sum: 1, lines: [7] });
    end([`Tổng nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest sum is <b>${numE(answer)}</b>.`], [`Chỉ phải sắp xếp ${n} chữ số: <b>O(d log d)</b>, với d là số chữ số.`, `Only ${n} digits to sort: <b>O(d log d)</b>, where d is the number of digits.`], ["Muốn tổng nhỏ, đặt phần tử <b>nhỏ</b> vào chỗ <b>nặng</b>. Sắp xếp rồi chia xen kẽ thường là đủ.", "For a small sum, put <b>small</b> items in <b>heavy</b> places. Sorting and dealing in turn is often enough."], { k: n, so: 1, sum: 1, lines: [7] });
    return { answer, steps, D, n, ord, La, Lb, as: num(answer) };
  },

  draw(st, g, { D, n, ord, La, Lb, answer, as }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(48, (W - 12) / n), s = p - 6, X = (i) => W / 2 + (i - (n - 1) / 2) * p, y0 = 8 + s / 2, H = 40, ya = y0 + s / 2 + 38, yb = ya + H + 6, q = Math.min(46, (W - 60) / (La + 1)), PX = (pl) => W / 2 + ((La - 1) / 2 - pl) * q;
    D.forEach((d, i) => {
      const r = ord.indexOf(i), at = st.so ? r : i, put = st.k > r, o = r % 2, pl = (o ? Lb : La) - 1 - (r >> 1);
      g.box("sl" + i, X(i), y0, s, s, { t: "", c: "line", fill: "none", dash: true, dim: true, r: 6, layer: 0 });
      g.box("d" + i, put ? PX(pl) : X(at), put ? (o ? yb : ya) : y0, s, Math.min(s, 38), { t: String(d), size: 20, bold: true, r: 6, c: put ? (o ? "g3" : "g0") : "g1", ink: st.now === r ? undefined : "ink", fill: st.now === r ? "solid" : "tint" });
    });
    g.text("la", PX(La - 1) - q / 2 - 14, ya, "a", { size: 17, bold: true, c: "g0" });
    g.text("lb", PX(La - 1) - q / 2 - 14, yb, "b", { size: 17, bold: true, c: "g3" });
    y = yb + 24;
    g.line("ln", PX(La - 1) - q / 2 - 4, y, PX(0) + q / 2 + 4, y, { c: "soft", w: 2 });
    if (st.sum) { const T = [...String(answer)]; T.forEach((c, i) => g.text("s" + i, PX(T.length - 1 - i), y + 20, c, { size: 22, bold: true, c: "g2" })); }
    y += 42;
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
