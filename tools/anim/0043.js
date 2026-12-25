const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 43, Multiply Strings. Two numbers are multiplied digit by digit as on paper, and every small product drops its ones and its carry into two neighbouring slots of one shared row. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["123 × 456", "123 × 456"], input: ["123", "456"] },
    nines: { name: ["99 × 99", "99 × 99"], input: ["99", "99"] },
    zero: { name: ["Có số 0", "With a zero"], input: ["305", "0"] },
  },
  random() {
    const num = () => { const n = 1 + Math.floor(Math.random() * 3); return String(10 ** (n - 1) + Math.floor(Math.random() * 9 * 10 ** (n - 1))); };
    return [num(), num()];
  },
  code: [
    "if num1 == '0' or num2 == '0': return '0'",
    "m, n = len(num1), len(num2)",
    "digits = [0] * (m + n)",
    "for i in range(m - 1, -1, -1):",
    "    for j in range(n - 1, -1, -1):",
    "        total = int(num1[i]) * int(num2[j]) + digits[i + j + 1]",
    "        digits[i + j + 1] = total % 10",
    "        digits[i + j] += total // 10",
    ["# nhiều nhất một số 0 ở đầu", "# at most one leading zero"],
    "start = 1 if digits[0] == 0 else 0",
    "return ''.join(map(str, digits[start:]))",
  ],

  record([a, b]) {
    const m = a.length, n = b.length, steps = [], truth = String(BigInt(a) * BigInt(b)), zero = a === "0" || b === "0", short = (s) => s.length > 14 ? s.slice(0, 12) + "…" : s, A = short(a), B = short(b);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    push(0, ["Nhân hai số viết dưới dạng chuỗi", "Multiply two numbers given as text"], [`Cho hai chuỗi chữ số "${A}" và "${B}". Trả về <b>tích của chúng</b>, cũng dưới dạng chuỗi.`, `Given two strings of digits, "${A}" and "${B}", return <b>their product</b>, also as a string.`]);
    push(0, ["Không được đổi cả chuỗi thành số", "No turning the whole text into a number"], ["Mỗi số có thể dài <b>200 chữ số</b>. Đề cấm đổi thẳng cả chuỗi thành số nguyên và cấm dùng thư viện số lớn.", "Each number may have <b>200 digits</b>. Converting the whole input to an integer or using a big-number library is forbidden."]);
    push(1, ["Bẫy 1: cứ đổi thành số rồi nhân", "Trap 1: convert and multiply anyway"], [`Số thường không chứa nổi. 123456789 × 987654321 trong JavaScript ra ${123456789 * 987654321}, còn đúng phải là <b>${123456789n * 987654321n}</b>.`, `Ordinary numbers run out of room. In JavaScript 123456789 × 987654321 gives ${123456789 * 987654321}, while the true value is <b>${123456789n * 987654321n}</b>.`]);
    // The rows written on paper: one for each digit of num1, shifted to its place.
    const rows = [...a].map((d, i) => ({ v: String(Number(d) ? BigInt(d) * BigInt(b) : 0n), end: n + i, d })).reverse();
    push(1, ["Bẫy 2: viết từng hàng rồi mới cộng", "Trap 2: write every row, then add"], [`Cách trên giấy: mỗi chữ số một hàng, lùi dần, rồi cộng cả cột. Ở đây ${m} hàng. Với hai số 200 chữ số phải giữ <b>200 hàng</b>, khoảng 40.000 chữ số.`, `The paper way: one row per digit, shifted, then add the columns. Here ${m} row${m === 1 ? "" : "s"}. Two 200-digit numbers would keep <b>200 rows</b>, about 40,000 digits.`], { rows: rows.slice(0, 3) });

    const digits = Array(m + n).fill(0);
    let answer = "0";
    if (zero) {
      push(2, ["Có số 0 thì xong ngay", "A zero ends it at once"], [`Số nào nhân với 0 cũng bằng 0. Xét riêng trường hợp này để khỏi trả về một chuỗi như "${"0".repeat(m + n - 1)}".`, `Anything times 0 is 0. Handling this first avoids returning a string such as "${"0".repeat(m + n - 1)}".`], { result: "0", lines: [0] });
    } else {
      push(2, ["Cộng dồn vào một hàng duy nhất", "Add everything into a single row"], [`Số ${m} chữ số nhân số ${n} chữ số có <b>nhiều nhất ${m + n} chữ số</b>. Chuẩn bị ${m + n} ô, tất cả bằng 0, và cộng thẳng vào đó.`, `${m} digit${m === 1 ? "" : "s"} times ${n} digit${n === 1 ? "" : "s"} has <b>at most ${m + n} digits</b>. Prepare ${m + n} slots, all 0, and add straight into them.`], { digits: [...digits], lines: [1, 2] });
      push(2, ["Mỗi tích nhỏ rơi vào hai ô", "Each small product lands in two slots"], [`Chữ số thứ i nhân chữ số thứ j có nhiều nhất hai chữ số: hàng đơn vị vào <b>ô i + j + 1</b>, phần nhớ vào <b>ô i + j</b> bên trái.`, `Digit i times digit j has at most two digits: the ones go to <b>slot i + j + 1</b>, the carry to <b>slot i + j</b> on its left.`], { digits: [...digits], i: m - 1, j: n - 1, aim: true, lines: [3, 4] });
      const each = m * n <= 12;
      for (let i = m - 1; i >= 0; i--) {
        let last;
        for (let j = n - 1; j >= 0; j--) {
          const p = i + j + 1, old = digits[p], x = Number(a[i]), y = Number(b[j]), total = x * y + old, ones = total % 10, carry = (total - ones) / 10, was = digits[p - 1];
          digits[p] = ones; digits[p - 1] += carry;
          last = { i, j, x, y, old, total, ones, carry };
          if (each) push(2, [`${x} × ${y}${old ? ` + ${old}` : ""} = ${total}`, `${x} × ${y}${old ? ` + ${old}` : ""} = ${total}`], [
            `${old ? `Ô ${p} đang có ${old} nên cộng vào. ` : ""}Để lại <b>${ones}</b> ở ô ${p}, ${carry ? `nhớ <b>${carry}</b> sang ô ${p - 1}${was ? `: ${was} + ${carry} = ${digits[p - 1]}` : ""}` : "không có phần nhớ"}.${digits[p - 1] > 9 ? ` Ô ${p - 1} tạm giữ ${digits[p - 1]}, lượt sau sẽ dọn.` : ""}`,
            `${old ? `Slot ${p} already holds ${old}, so add it. ` : ""}Leave <b>${ones}</b> in slot ${p} and ${carry ? `carry <b>${carry}</b> to slot ${p - 1}${was ? `: ${was} + ${carry} = ${digits[p - 1]}` : ""}` : "carry nothing"}.${digits[p - 1] > 9 ? ` Slot ${p - 1} holds ${digits[p - 1]} for now; the next turn tidies it.` : ""}`], { digits: [...digits], ...last, lines: j === n - 1 ? [3, 4, 5, 6, 7] : [4, 5, 6, 7] });
        }
        if (!each) push(2, [`Xong chữ số ${a[i]} ở vị trí ${i}`, `Digit ${a[i]} at position ${i} is done`], [`Nhân <b>${a[i]}</b> với cả ${n} chữ số của số thứ hai, cộng dồn vào hàng ô.`, `Multiply <b>${a[i]}</b> by all ${n} digits of the second number, adding into the row.`], { digits: [...digits], ...last, lines: [3, 4, 5, 6, 7] });
        else if (i && i === m - 1 && n > 1) push(2, ["Sang chữ số tiếp theo, lùi một ô", "Next digit, one slot to the left"], [`Đã xong chữ số ${a[i]}. Chữ số <b>${a[i - 1]}</b> đứng trước nó một hàng, nên mọi tích của nó <b>tự lùi một ô</b> sang trái.`, `Digit ${a[i]} is done. Digit <b>${a[i - 1]}</b> is worth ten times more by place, so all its products <b>shift one slot</b> to the left by themselves.`], { digits: [...digits], i: i - 1, j: n - 1, aim: true, lines: [3] });
      }
      answer = digits.slice(digits[0] ? 0 : 1).join("");
      push(2, digits[0] ? ["Ô đầu tiên có số", "The first slot is used"] : ["Bỏ số 0 ở đầu", "Drop the leading zero"], digits[0] ? [`Tích có đủ ${m + n} chữ số, nên lấy cả hàng.`, `The product has all ${m + n} digits, so take the whole row.`] : [`Lần này tích chỉ có ${m + n - 1} chữ số. Ô đầu tiên bằng 0 thì <b>bỏ đi</b>, và chỉ có thể thừa đúng một số 0.`, `This product has only ${m + n - 1} digit${m + n === 2 ? "" : "s"}. The first slot is 0, so <b>drop it</b>. There can be only one such zero.`], { digits: [...digits], tidy: true, lines: [9, 10] });
    }
    if (answer !== truth) throw new Error("differs from BigInt");
    const end = zero ? { result: "0" } : { digits: [...digits], tidy: true, done: true };
    push(3, ["Đáp án", "Answer"], [`${A} × ${B} = <b>${answer.length > 30 ? answer.slice(0, 28) + "…" : answer}</b>.`, `${A} × ${B} = <b>${answer.length > 30 ? answer.slice(0, 28) + "…" : answer}</b>.`], { ...end, lines: zero ? [0] : [10] });
    push(3, ["Chi phí", "Cost"], [`Mỗi cặp chữ số nhân đúng một lần: <b>O(m × n)</b>, ở đây tối đa ${m} × ${n} = ${m * n} phép nhân nhỏ. Bộ nhớ chỉ là một hàng m + n ô.`, `Each pair of digits is multiplied once: <b>O(m × n)</b>, here at most ${m} × ${n} = ${m * n} small product${m * n === 1 ? "" : "s"}. The memory is one row of m + n slots.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chữ số i và chữ số j luôn gặp nhau ở <b>ô i + j và i + j + 1</b>. Biết chỗ rơi thì không cần viết ra các hàng trung gian.", "Digits i and j always meet in <b>slots i + j and i + j + 1</b>. Knowing where products land, you never write the rows in between."], end);
    return { a, b, answer, steps };
  },

  draw(st, g, { a, b }) {
    const { W } = g, m = a.length, n = b.length, all = m + n, big = W >= 640, p = Math.min(big ? 72 : 58, (W - 4) / all), w = p - 8, X = (k) => W / 2 + (k - (all - 1) / 2) * p, h = 40, y1 = 41, y2 = 111, yr = 142, yc = 174, ys = 266;
    const digit = (key, k, y, t, hot, name) => { g.box(key, X(k), y, w, h, { t, size: 22, bold: true, c: hot ? "red" : name ? "g0" : "g1", fill: hot ? "tint" : "pane", on: hot, edge: 2 }); };
    [...a].forEach((d, i) => { digit("a" + i, n + i, y1, d, st.i === i, true); g.text("ai" + i, X(n + i), y1 - 32, i, { size: 13, c: st.i === i ? "red" : "soft", bold: st.i === i }); });
    [...b].forEach((d, j) => { digit("b" + j, m + j, y2, d, st.j === j, false); g.text("bj" + j, X(m + j), y2 - 32, j, { size: 13, c: st.j === j ? "red" : "soft", bold: st.j === j }); });
    g.text("ni", X(n - 1) + (n > 1 ? 0 : 2), y1 - 32, st.i !== undefined ? `i = ${st.i}` : "i", { size: 14, c: st.i !== undefined ? "red" : "soft", bold: true });
    g.text("nj", X(m - 1), y2 - 32, st.j !== undefined ? `j = ${st.j}` : "j", { size: 14, c: st.j !== undefined ? "red" : "soft", bold: true });
    g.text("x", X(m - 1), y2, "×", { size: 26, c: "ink", bold: true });
    g.line("rule", X(0) - w / 2, yr, X(all - 1) + w / 2, yr, { c: "ink", w: 2 });
    if (st.rows) {
      st.rows.forEach((r, q) => [...r.v].forEach((d, k) => g.box(`r${q}_${k}`, X(r.end - r.v.length + 1 + k), yc - 8 + q * 38, w, 32, { t: d, size: 18, c: "g3", fill: "tint", r: 4 })));
      g.text("rt", W / 2, yc + 24 + (st.rows.length - 1) * 38, [`${m} hàng phải giữ lại rồi cộng`, `${m} row${m === 1 ? "" : "s"} to keep and then add`], { c: "red", bold: true, size: 15 });
    }
    if (st.digits) {
      const lo = st.i === undefined ? -1 : st.i + st.j, hot = (k) => k === lo + 1 || k === lo && (st.aim || st.carry);
      st.digits.forEach((d, k) => {
        const on = lo >= 0 && hot(k), drop = st.tidy && !k && !d, over = d > 9;
        g.box("s" + k, X(k), ys, w, 46, { t: d, size: 22, bold: true, c: drop ? "soft" : on ? "red" : over ? "g3" : d || st.tidy ? "g2" : "line", fill: drop ? "none" : on || st.tidy ? "tint" : "pane", on: on || st.done && !drop, edge: 2, dash: drop, dim: drop && .5 });
        if (drop) g.line("cut", X(k) - 14, ys + 16, X(k) + 14, ys - 16, { c: "red", w: 3, layer: 2 });
        g.text("sn" + k, X(k), ys + 34, k, { size: 13, c: on ? "red" : "soft", bold: on });
      });
      if (!st.aim) g.text("sl", W / 2, ys + 56, st.done ? ["đáp án", "the answer"] : [`một hàng ${all} ô: digits`, `one row of ${all} slots: digits`], { size: 14, c: "ink", bold: true });
      if (lo >= 0) {
        const mid = (X(lo) + X(lo + 1)) / 2, words = st.aim ? "i + j,  i + j + 1" : `${st.x} × ${st.y}${st.old ? ` + ${st.old}` : ""} = ${st.total}`, half = words.length * 4.9 + 14, cx = Math.max(half + 2, Math.min(W - half - 2, mid));
        g.box("chip", cx, yc, half * 2, 36, { t: words, size: 19, bold: true, c: "red", r: 18, layer: 2 });
        g.line("one", mid + p * .2, yc + 19, X(lo + 1), ys - 26, { c: "red", arrow: true, w: 3 });
        if (st.aim || st.carry) g.line("car", mid - p * .2, yc + 19, X(lo), ys - 26, { c: "g3", arrow: true, w: 3 });
        const yl = (yc + ys) / 2 - 4;
        if (st.aim) {
          g.text("ot", X(lo + 1), ys + 56, ["đơn vị", "ones"], { size: 14, c: "red", bold: true });
          g.text("ct", X(lo), ys + 56, ["nhớ", "carry"], { size: 14, c: "g3", bold: true });
        } else {
          g.text("ot", Math.min(W - 8, X(lo + 1) + p * .22 + 4), yl, st.ones, { size: 18, c: "red", bold: true });
          if (st.carry) g.text("ct", Math.max(12, X(lo) - p * .22 - 6), yl, `+${st.carry}`, { size: 18, c: "g3", bold: true });
        }
      }
    } else if (st.result) g.box("res", W / 2, ys - 40, 130, 56, { t: st.result, size: 26, bold: true, c: "g2", fill: "tint", on: true });
    else if (!st.rows) g.text("q", W / 2, ys - 50, "?", { size: 34, c: "red", bold: true });
    g.text("end", 0, ys + 58, "");
  },
};
