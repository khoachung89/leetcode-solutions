const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 168, Excel Sheet Column Title. One is subtracted before each division by 26, and every remainder gives a letter from right to left. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a base conversion visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [701] },
    z: { name: ["Đúng 26", "Exactly 26"], input: [26] },
    three: { name: ["Ba chữ", "Three letters"], input: [16384] },
  },
  random() { return [1 + Math.floor(Math.random() * [26, 702, 18278, 400000][Math.floor(Math.random() * 4)])]; },
  code: [
    "letters, n = [], columnNumber",
    "while n > 0:",
    "    n -= 1",
    "    letters.append(chr(ord(\"A\") + n % 26))",
    "    n //= 26",
    "return \"\".join(reversed(letters))",
  ],

  record([input]) {
    // Reference answer: how many titles are shorter, then plain base 26 inside that length.
    let size = 1, first = 1, count = 26;
    while (input >= first + count) { first += count; count *= 26; size++; }
    let left = input - first, plain = "";
    for (let k = 0; k < size; k++) { plain = String.fromCharCode(65 + left % 26) + plain; left = Math.floor(left / 26); }

    const steps = [], got = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, got: got.map((x) => ({ ...x })), ...extra });
    push(0, [`Cột thứ ${input} tên là gì?`, `What is column ${input} called?`], ["Trong bảng tính: A, B, …, Z, rồi AA, AB, …, AZ, BA… Cột 1 là <b>A</b>, cột 26 là <b>Z</b>, cột 27 là <b>AA</b>.", "In a spreadsheet: A, B, …, Z, then AA, AB, …, AZ, BA… Column 1 is <b>A</b>, column 26 is <b>Z</b>, column 27 is <b>AA</b>."], { strip: 1 });
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`Tên có <b>${size} chữ</b>.`, `The title has <b>${size} letter${size === 1 ? "" : "s"}</b>.`], { goal: plain, strip: 1 });
    push(1, ["Đổi sang hệ 26 như bình thường?", "Plain base 26?"], ["Hệ 26 có các chữ số từ <b>0 đến 25</b>. Nhưng ở đây A là 1, Z là 26, và <b>không có chữ nào là 0</b>.", "Base 26 has digits from <b>0 to 25</b>. But here A is 1, Z is 26, and <b>no letter means 0</b>."], { strip: 1 });
    push(1, ["Cột 26 sẽ bị hỏng", "Column 26 goes wrong"], ["26 % 26 = 0: không có chữ nào ứng với 0. Lẽ ra phải là <b>Z</b>.", "26 % 26 = 0, and no letter stands for 0. It should be <b>Z</b>."], { strip: 1, zero: true });
    push(1, ["Trừ 1 trước khi chia", "Subtract 1 before dividing"], ["Trừ 1 thì A thành 0 và Z thành 25, khớp với <b>số dư khi chia cho 26</b>.", "After subtracting 1, A is 0 and Z is 25, which fits <b>a remainder of dividing by 26</b>."], { strip: 0 });

    let n = input;
    const chip = () => [{ c: "g0", t: `n <strong>${n}</strong>` }];
    push(2, [`Bắt đầu với n = ${n}`, `Start with n = ${n}`], ["Các chữ sẽ hiện ra <b>từ phải sang trái</b>.", "The letters will appear <b>from right to left</b>."], { calc: chip(), row: true, lines: [0] });
    while (n > 0) {
      const old = n, m = n - 1, r = m % 26, ch = String.fromCharCode(65 + r), q = Math.floor(m / 26);
      push(2, [`Trừ 1: ${old} → ${m}`, `Subtract 1: ${old} → ${m}`], [`Giờ chia cho 26: ${m} = ${q} × 26 + <b>${r}</b>.`, `Now divide by 26: ${m} = ${q} × 26 + <b>${r}</b>.`], { row: true, r, strip: 0, calc: [{ c: "g0", t: `n <strong>${m}</strong>` }, { c: "red", t: [`dư <strong>${r}</strong>`, `remainder <strong>${r}</strong>`] }], lines: [1, 2] });
      n = q;
      got.unshift({ ch, id: got.length });
      push(2, [`Số dư ${r} là chữ ${ch}`, `Remainder ${r} is the letter ${ch}`], [`Đặt <b>${ch}</b> vào bên trái. n còn <b>${n}</b>${n ? ", làm tiếp." : ", dừng lại."}`, `Put <b>${ch}</b> on the left. n is now <b>${n}</b>${n ? ", so go on." : ", so stop."}`], { row: true, r, strip: 0, fresh: got.length - 1, calc: chip(), lines: n ? [3, 4] : [3, 4, 1] });
    }
    const answer = got.map((x) => x.ch).join("");
    if (answer !== plain) throw new Error("recorded run differs from counting the shorter titles");
    push(3, ["Xong", "Done"], [`Cột ${input} là <b>${answer}</b>.`, `Column ${input} is <b>${answer}</b>.`], { goal: answer, strip: 1, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vòng chia n cho 26: thời gian <b>O(log n)</b>, nhiều nhất 7 chữ. Bộ nhớ chỉ là các chữ của đáp án.", "Each round divides n by 26: <b>O(log n)</b> time, at most 7 letters. Memory is just the letters of the answer."], { goal: answer, strip: 1 });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hệ đếm <b>không có số 0</b>? Hãy trừ 1 trước mỗi lần chia.", "A number system <b>without a zero</b>? Subtract 1 before every division."], { goal: answer, strip: 1 });
    return { size, answer, steps };
  },

  draw(st, g, { size }) {
    // The strip shows letters A to Z in two rows of 13 with the number each one stands for.
    const { W } = g, pitch = Math.min(56, (W - 4) / 13), c = pitch - 3, top = 28, step = c + 24, low = top + 2 * step + 44, C = 58, P = Math.min(70, (W - 4) / Math.max(4, size)), w = Math.min(C, P - 6);
    if (st.strip !== undefined) for (let k = 0; k < 26; k++) {
      const x = W / 2 + (k % 13 - 6) * pitch, y = top + Math.floor(k / 13) * step, on = st.r === k, bad = st.zero && k === 25;
      g.box("s" + k, x, y, c, c, { t: String.fromCharCode(65 + k), size: c * .52, c: on || bad ? "red" : "line", fill: on || bad ? "tint" : "pane", on: on || bad });
      g.text("n" + k, x, y + c / 2 + 10, String(k + st.strip), { size: Math.min(14, c * .5), c: on || bad ? "red" : "soft", bold: on || bad });
    }
    if (st.row) for (let k = 0; k < size; k++) g.box("slot" + k, W / 2 + (k - (size - 1) / 2) * P, low, w, w, { layer: 0, fill: "none", dash: true });
    const letters = st.goal ? [...st.goal].map((ch, k) => ({ ch, id: size - 1 - k })) : st.got;
    letters.forEach(({ ch, id }) => g.box("g" + id, W / 2 + (size - 1 - id - (size - 1) / 2) * P, low, w, w, { t: ch, size: w * .5, c: "g2", fill: "tint", on: st.goal || st.fresh === id, pop: st.fresh === id }));
    g.text("floor", 0, low + w / 2 + 10, "");
  },
};
