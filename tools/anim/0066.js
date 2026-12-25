const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 66, Plus One. Adding one turns trailing nines into zeroes and stops at the first digit below nine. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a math algorithm visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 9, 9]] },
    easy: { name: ["Không có nhớ", "No carry"], input: [[1, 2, 3]] },
    nines: { name: ["Toàn số 9", "All nines"], input: [[9, 9, 9]] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 5), tail = Math.floor(Math.random() * (n + 1));
    return [Array.from({ length: n }, (_, k) => k >= n - tail ? 9 : k ? Math.floor(Math.random() * 10) : 1 + Math.floor(Math.random() * 9))];
  },
  code: [
    "for i in range(len(digits) - 1, -1, -1):",
    "    if digits[i] < 9:",
    "        digits[i] += 1",
    "        return digits",
    "    digits[i] = 0",
    "return [1] + digits",
  ],

  record([input]) {
    const digits = [...input], n = digits.length, steps = [], done = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, digits: [...digits], done: [...done], ...extra });
    const plain = String(BigInt(input.join("")) + 1n), was = input.join("");
    let nines = 0;
    while (nines < n && input[n - 1 - nines] === 9) nines++;

    push(0, ["Cộng thêm 1", "Add one"], ["Một số lớn được viết thành mảng, <b>mỗi ô một chữ số</b>. Hãy cộng 1 vào số đó.", "A big number is stored as an array, <b>one digit per cell</b>. Add 1 to it."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`${was} + 1 = <b>${plain}</b>.`, `${was} + 1 = <b>${plain}</b>.`]);
    push(1, ["Ghép thành số rồi cộng?", "Turn it into a number first?"], ["Mảng có thể dài tới 100 chữ số. Kiểu số thường <b>không chứa nổi</b>.", "The array can hold 100 digits. An ordinary number type <b>cannot hold that</b>."]);
    push(1, ["Chỉ số 9 mới gây chuyện", "Only a 9 causes trouble"], nines ? [`9 + 1 = 10: viết 0, <b>nhớ 1</b> sang trái. Ở đây có ${nines} số 9 ở cuối. Gặp chữ số nhỏ hơn 9 là <b>hết nhớ</b>.`, `9 + 1 = 10: write 0 and <b>carry 1</b> to the left. Here ${nines} nine${nines === 1 ? "" : "s"} end the number. At a digit below 9 the <b>carry ends</b>.`] : ["9 + 1 = 10 thì phải nhớ sang trái. Ở đây chữ số cuối <b>nhỏ hơn 9</b>, nên không có nhớ.", "9 + 1 = 10 would carry to the left. Here the last digit is <b>below 9</b>, so nothing carries."], { nines });

    push(2, ["Bắt đầu từ chữ số cuối", "Start at the last digit"], ["Số 1 được cộng vào <b>hàng đơn vị</b>, ở bên phải cùng.", "The 1 is added to the <b>ones place</b>, at the far right."], { i: n - 1, plus: true, lines: [0] });
    let i = n - 1;
    for (; i >= 0; i--) {
      if (digits[i] < 9) {
        const old = digits[i]++;
        done.push(i);
        push(2, [`${old} + 1 = ${old + 1}`, `${old} + 1 = ${old + 1}`], i ? ["Nhỏ hơn 9 nên không phải nhớ. <b>Dừng ngay</b>, các chữ số bên trái giữ nguyên.", "It was below 9, so nothing carries. <b>Stop right here</b>; the digits to the left stay as they are."] : ["Nhỏ hơn 9 nên không phải nhớ. <b>Xong.</b>", "It was below 9, so nothing carries. <b>Finished.</b>"], { i, hit: true, lines: [1, 2, 3] });
        break;
      }
      digits[i] = 0;
      done.push(i);
      push(2, ["9 + 1 = 10", "9 + 1 = 10"], ["Viết <b>0</b>, nhớ <b>1</b> sang bên trái.", "Write <b>0</b> and carry <b>1</b> to the left."], { i, carry: true, lines: [0, 1, 4] });
    }
    const grown = i < 0;
    if (grown) push(2, ["Vẫn còn nhớ 1", "A carry is left over"], ["Mọi chữ số đều là 9. Thêm một <b>số 1 vào đầu</b>, các ô còn lại đều là 0.", "Every digit was 9. Put a <b>1 in front</b>; all the others are 0."], { grown, hit: true, lines: [5] });
    const answer = grown ? [1, ...digits] : digits;
    if (answer.join("") !== plain) throw new Error("recorded run differs from big number addition");

    const end = { grown, end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer.join(", ")}</b>.`, `Return <b>${answer.join(", ")}</b>.`], end);
    push(3, ["Chi phí", "Cost"], ["Xấu nhất là toàn số 9: thời gian <b>O(n)</b>. Thường thì dừng ngay ở vài chữ số cuối. Sửa tại chỗ nên bộ nhớ thêm <b>O(1)</b>, trừ khi phải dài thêm một ô.", "At worst all nines: <b>O(n)</b> time. Usually it stops within a few digits. Edited in place, so <b>O(1)</b> extra memory unless the number grows by a cell."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cộng số lớn như cộng tay: <b>từ phải sang trái</b>, và nhớ xem <b>số nhớ còn lại ở cuối</b>.", "Add big numbers as on paper: <b>right to left</b>, and never forget <b>the carry left at the end</b>."], end);
    return { n, answer: [...answer], steps };
  },

  draw(st, g, { n, answer }) {
    const { W } = g, all = answer.length, pitch = Math.min(78, (W - 6) / Math.max(4, all)), c = Math.min(60, pitch - 5), y = 98, X = (k) => W / 2 + (k + (all - n) - (all - 1) / 2) * pitch;
    st.digits.forEach((v, k) => {
      const now = st.i === k, fixed = st.done.includes(k), nine = st.nines && k >= n - st.nines;
      g.box("d" + k, X(k), y, c, c, { t: String(v), size: c * .5, c: now && st.carry || nine ? "red" : fixed ? "g2" : now ? "g0" : "line", fill: fixed || nine ? "tint" : "pane", on: now || nine || st.end && fixed, pop: now && fixed });
    });
    if (st.grown) g.box("lead", X(-1), y, c, c, { t: "1", size: c * .5, c: "g2", fill: "tint", on: true, pop: !st.end });
    const at = st.plus ? st.i : st.carry ? st.i - 1 : undefined;
    if (at !== undefined && (at >= 0 || all > n)) g.text("one", X(at) - (st.carry ? 8 : 0), y - c / 2 - 34, "+1", { size: 22, c: "g1", bold: true });
    if (st.carry && (at >= 0 || all > n)) g.line("carry", X(st.i), y - c / 2 - 6, X(at) + 8, y - c / 2 - 8, { bend: -12, arrow: true, c: "g1", w: 3 });
    g.text("floor", 0, y + c / 2 + 14, "");
  },
};
