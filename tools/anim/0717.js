const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 717, 1-bit and 2-bit Characters. Reading from the left, a 0 moves one place and a 1 moves two, and only the landing place matters. Viewers play, pause, step or scrub, switch language, change speed and try random bits. It reads like a decoding visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 0, 1, 1, 0]] },
    no: { name: ["Số 0 cuối bị nuốt", "The last 0 is swallowed"], input: [[1, 1, 1, 0]] },
    one: { name: ["Chỉ một bit", "A single bit"], input: [[0]] },
  },
  random() { return [[...Array.from({ length: 3 + Math.floor(Math.random() * 7) }, () => Math.random() < .55 ? 1 : 0), 0]]; },
  code: [
    "i, last = 0, len(bits) - 1",
    "while i < last:",
    "    i += bits[i] + 1",
    "return i == last",
  ],

  record([bits]) {
    const n = bits.length, last = n - 1, steps = [], cut = [];
    // Reference answer: count the ones standing right before the final 0.
    let ones = 0;
    while (ones < last && bits[last - 1 - ones] === 1) ones++;
    const plain = ones % 2 === 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cut: cut.map((c) => [...c]), ...extra });

    push(0, ["Số 0 cuối có đứng một mình không?", "Does the last 0 stand alone?"], ["Có hai loại chữ: chữ 1 bit là <b>0</b>, chữ 2 bit là <b>10</b> hoặc <b>11</b>. Khi đọc hết, chữ cuối cùng có phải là chữ 1 bit không?", "There are two kinds of characters: one bit, <b>0</b>, and two bits, <b>10</b> or <b>11</b>. Read to the end: is the last character the one-bit kind?"]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Số 0 cuối tự làm một chữ.", "The final 0 is a character by itself."] : ["Số 0 cuối là nửa sau của chữ 10.", "The final 0 is the second half of a 10."], { mark: true });
    push(1, ["Thấy số 0 ở cuối là đủ?", "Is a 0 at the end enough?"], ["Không. Nó có thể bị <b>số 1 đứng trước lấy mất</b> để thành 10.", "No. A <b>1 before it may take it</b> to make 10."]);
    push(1, ["Đọc từ trái thì chỉ có một cách", "From the left there is one way"], ["Gặp <b>0</b> thì chữ dài 1, gặp <b>1</b> thì chữ dài 2. Không bao giờ phải đoán.", "A <b>0</b> means length 1, a <b>1</b> means length 2. There is never a guess."]);

    push(2, ["Bắt đầu ở vị trí 0", "Start at place 0"], [`Muốn dừng đúng ở vị trí cuối, ${last}.`, `We hope to stop exactly at the last place, ${last}.`], { i: 0, lines: [0] });
    let i = 0;
    while (i < last) {
      const len = bits[i] + 1, from = i;
      cut.push([i, len]); i += len;
      push(2, [`${bits[from]} ở vị trí ${from}: nhảy ${len}`, `${bits[from]} at place ${from}: jump ${len}`], i > last ? ["Chữ này <b>nuốt luôn số 0 cuối</b>. Vượt qua vị trí cuối.", "This one <b>swallows the final 0</b>. We are past the end."] : [`Được chữ <b>${bits.slice(from, i).join("")}</b>. Tới vị trí ${i}.`, `That is the character <b>${bits.slice(from, i).join("")}</b>. Now at place ${i}.`], { i, from, over: i > last, lines: [1, 2] });
    }
    const answer = i === last;
    if (answer !== plain) throw new Error("recorded run differs from counting ones");
    if (answer) cut.push([last, 1]);

    push(3, ["Xong", "Done"], answer ? [`Dừng đúng ở ${last}. Trả về <b>true</b>.`, `We stopped exactly at ${last}. Return <b>true</b>.`] : [`Đã nhảy qua ${last}. Trả về <b>false</b>.`, `We jumped over ${last}. Return <b>false</b>.`], { mark: true, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], { mark: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Mã mà <b>bit đầu cho biết độ dài</b> thì đọc từ trái không bao giờ mơ hồ. UTF-8 (bài 393) cũng thiết kế như vậy.", "When <b>the first bit tells the length</b>, reading from the left is never unclear. UTF-8 (problem 393) works this way."], { mark: true });
    return { bits, answer, steps };
  },

  draw(st, g, { bits, answer }) {
    const { W } = g, n = bits.length, p = Math.min(64, (W - 40) / Math.max(n + 1, 5)), c = p - Math.min(9, p * .2), y = 74, X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    st.cut.forEach(([a, len]) => { const lastOne = a + len === n; g.box("w" + a, X(a) + (len - 1) * p / 2, y, len * p - 2, c + 14, { t: "", c: lastOne && st.mark ? answer ? "g2" : "red" : len === 1 ? "g0" : "g1", fill: "tint", r: 11, layer: 0, on: st.from === a }); });
    bits.forEach((b, i) => g.box("b" + i, X(i), y, c, c, { t: String(b), size: c * .52, c: i === n - 1 && st.mark ? answer ? "g2" : "red" : b ? "g1" : "g0", fill: "pane", on: i === n - 1 && st.mark }));
    if (st.from !== undefined) g.line("j", X(st.from), y - c / 2 - 12, X(st.i), y - c / 2 - 12, { bend: 20, arrow: true, c: st.over ? "red" : "g2", w: 3 });
    if (st.i !== undefined) g.tag("i", X(st.i), y + c / 2 + 8, y + c / 2 + 30, "i", st.over ? "red" : "g2");
    g.text("floor", 0, y + c / 2 + 48, "");
  },
};
