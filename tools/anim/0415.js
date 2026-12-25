const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 415, Add Strings. The two numbers are added column by column from the right, with a carry, exactly as on paper. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a long addition visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["456", "77"] },
    carry: { name: ["Nhớ tới tận cùng", "Carry all the way"], input: ["9999", "1"] },
    none: { name: ["Không có nhớ", "No carry"], input: ["11", "123"] },
  },
  random() { const f = () => String(Math.floor(Math.random() * 10 ** (1 + Math.floor(Math.random() * 6)))); return [f(), f()]; },
  code: [
    "i, j, carry = len(num1) - 1, len(num2) - 1, 0",
    "while i >= 0 or j >= 0 or carry:",
    "    total = carry",
    "    if i >= 0: total += digit(num1[i]); i -= 1",
    "    if j >= 0: total += digit(num2[j]); j -= 1",
    "    out.append(str(total % 10))",
    "    carry = total // 10",
    "return \"\".join(reversed(out))",
  ],

  record([a, b]) {
    const plain = (BigInt(a) + BigInt(b)).toString(), steps = [], out = [], carries = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: [...out], carries: [...carries], ...extra });

    push(0, ["Cộng hai số viết dưới dạng chuỗi", "Add two numbers given as strings"], ["Không được đổi cả chuỗi thành số nguyên, vì số có thể dài tới <b>hàng nghìn chữ số</b>.", "Converting the whole string to an integer is not allowed: it may have <b>thousands of digits</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`Chuỗi <b>${plain}</b>.`, `The string <b>${plain}</b>.`], { goal: true });
    push(1, ["Độ dài khác nhau thì sao?", "What about different lengths?"], ["Chèn số 0 vào trước cho bằng nhau cũng được, nhưng không cần.", "Padding with zeros in front would work, but it is not needed."]);
    push(1, ["Cộng từ phải sang như trên giấy", "Add from the right, as on paper"], ["Mỗi cột nhiều nhất là 9 + 9 + 1 = 19. Ghi <b>hàng đơn vị</b>, nhớ <b>hàng chục</b>. Hết chữ số thì coi là 0.", "A column is at most 9 + 9 + 1 = 19. Write <b>the ones</b>, carry <b>the ten</b>. A missing digit counts as 0."]);

    push(2, ["Bắt đầu ở cột cuối", "Start at the last column"], ["Chưa nhớ gì: carry = 0.", "Nothing carried yet: carry = 0."], { lines: [0] });
    let i = a.length - 1, j = b.length - 1, carry = 0;
    for (let col = 0; i >= 0 || j >= 0 || carry; col++) {
      const parts = [], was = carry, hasA = i >= 0, hasB = j >= 0;
      if (hasA) parts.push(Number(a[i--]));
      if (hasB) parts.push(Number(b[j--]));
      if (was) parts.push(was);
      const total = parts.reduce((x, y) => x + y, 0);
      out.unshift(String(total % 10));
      carry = Math.floor(total / 10);
      carries[col + 1] = carry;
      const sum = parts.length > 1 ? `${parts.join(" + ")} = ${total}` : `${total}`, only = !hasA && !hasB;
      push(2, only ? ["Chỉ còn số nhớ", "Only the carry is left"] : [sum, sum], carry ? [`Ghi <b>${total % 10}</b>, nhớ <b>1</b> sang cột bên trái.`, `Write <b>${total % 10}</b>, carry <b>1</b> to the left.`] : only ? ["Hết chữ số nhưng <b>vẫn phải ghi 1</b>. Rất hay bị quên.", "No digits left, but <b>the 1 must still be written</b>. Easy to forget."] : [`Ghi <b>${total % 10}</b>, không nhớ.`, `Write <b>${total % 10}</b>, nothing to carry.`], { col, lines: [1, 2, ...(hasA ? [3] : []), ...(hasB ? [4] : []), 5, 6] });
    }
    const answer = out.join("");
    if (answer !== plain) throw new Error("recorded run differs from big integer addition");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { end: true, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cột một lần: thời gian <b>O(max(n, m))</b>. Ngoài kết quả, bộ nhớ <b>O(1)</b>.", "One visit per column: <b>O(max(n, m))</b> time. Besides the result, <b>O(1)</b> memory."], { end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Điều kiện <b>còn i, hoặc còn j, hoặc còn nhớ</b> gom mọi trường hợp vào một vòng lặp. Bài 2, 67 và 989 cũng vậy.", "The condition <b>i left, or j left, or a carry</b> puts every case in one loop. The same goes for 2, 67 and 989."], { end: true });
    return { a, b, plain, answer, steps };
  },

  draw(st, g, { a, b, plain }) {
    const { W } = g, n = Math.max(a.length, b.length, plain.length), pitch = Math.min(58, (W - 40) / n), c = pitch - Math.min(6, pitch * .15), right = W / 2 + 12 + (n - 1) * pitch / 2, X = (col) => right - col * pitch, h = Math.min(48, Math.max(30, c)), size = Math.min(24, c * .62), rows = [74, 74 + h + 10], low = rows[1] + h + 30;
    [a, b].forEach((s, r) => [...s].forEach((ch, k) => { const col = s.length - 1 - k, now = st.col === col; g.box(`d${r}-${col}`, X(col), rows[r], c, h, { t: ch, size, c: r ? "g1" : "g0", fill: now ? "tint" : "pane", on: now, dim: st.part === 2 && st.col > col && .45 }); }));
    g.text("plus", X(n - 1) - pitch / 2 - 12, rows[1], "+", { size: 24, bold: true, c: "soft" });
    g.line("rule", X(n - 1) - pitch / 2 - 8, rows[1] + h / 2 + 15 - 6, right + pitch / 2, rows[1] + h / 2 + 15 - 6, { w: 3, c: "soft" });
    // The carry sits above the column it will be added to.
    st.carries.forEach((v, col) => { if (v && !st.end) g.box("k" + col, X(col), 24, Math.min(30, c), 28, { t: "1", size: Math.min(17, c * .6), c: "red", fill: "tint", r: 14, on: st.col + 1 === col, dim: st.col > col && .4, from: st.col + 1 === col ? [X(col - 1), low] : undefined }); });
    const digits = st.goal ? [...plain] : st.out;
    digits.forEach((ch, k) => { const col = digits.length - 1 - k; g.box("o" + col, X(col), low, c, h, { t: ch, size, c: "g2", fill: "tint", on: st.col === col }); });
    g.text("floor", 0, low + h / 2 + 10, "");
  },
};
