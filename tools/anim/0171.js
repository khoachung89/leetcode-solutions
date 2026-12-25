const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 171, Excel Sheet Column Number. Reading left to right, the total is multiplied by 26 and the value of the next letter is added. Viewers play, pause, step or scrub, switch language, change speed and try random titles. It reads like a base conversion visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ZY"] },
    three: { name: ["Ba chữ", "Three letters"], input: ["XFD"] },
    one: { name: ["Một chữ", "One letter"], input: ["C"] },
  },
  random() { return [Array.from({ length: 1 + Math.floor(Math.random() * 4) }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join("")]; },
  code: [
    "result = 0",
    "for ch in columnTitle:",
    "    result = result * 26 + (ord(ch) - ord(\"A\") + 1)",
    "return result",
  ],

  record([s]) {
    const chars = [...s], n = chars.length, vals = chars.map((c) => c.charCodeAt(0) - 64), parts = vals.map((v, k) => v * 26 ** (n - 1 - k)), plain = parts.reduce((a, b) => a + b, 0), steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`Cột ${s} là cột thứ mấy?`, `Which column is ${s}?`], ["Trong bảng tính: A là 1, B là 2, …, Z là 26, rồi AA là 27, AB là 28…", "In a spreadsheet: A is 1, B is 2, …, Z is 26, then AA is 27, AB is 28…"]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`<b>${s}</b> là cột thứ <b>${plain}</b>.`, `<b>${s}</b> is column number <b>${plain}</b>.`], { vals: true });
    push(1, ["Cộng giá trị các chữ?", "Add up the letter values?"], n > 1 ? [`${vals.join(" + ")} = ${vals.reduce((a, b) => a + b, 0)}, <b>sai</b>. Chữ càng ở bên trái thì càng đáng giá, giống hàng chục, hàng trăm.`, `${vals.join(" + ")} = ${vals.reduce((a, b) => a + b, 0)}, which is <b>wrong</b>. Letters further left are worth more, like tens and hundreds.`] : ["Với một chữ thì đúng. Nhưng <b>AA</b> sẽ ra 2 thay vì 27: chữ bên trái phải đáng giá hơn.", "Fine for one letter. But <b>AA</b> would give 2 instead of 27: letters on the left must be worth more."], { vals: true, wrong: n > 1 });
    push(1, ["Mỗi vị trí gấp 26 lần", "Each place is worth 26 times more"], [`Giống số thập phân, nhưng mỗi bước sang trái là <b>× 26</b> thay vì × 10.`, "Like decimal numbers, but each step to the left means <b>× 26</b> instead of × 10."], { vals: true, weights: true });
    push(1, ["Không cần tính lũy thừa", "No powers needed"], ["Đọc từ trái sang. Thêm một chữ vào cuối nghĩa là mọi thứ trước đó <b>nhân 26</b>, rồi cộng chữ mới.", "Read from left to right. One more letter means everything before it is <b>multiplied by 26</b>, then the new letter is added."], { vals: true });

    let result = 0;
    const chip = () => [{ c: "g2", t: `result <strong>${result}</strong>` }];
    push(2, ["Bắt đầu từ 0", "Start from 0"], ["Chưa đọc chữ nào.", "No letter has been read yet."], { vals: true, read: 0, calc: chip(), lines: [0] });
    vals.forEach((v, k) => {
      const old = result;
      result = result * 26 + v;
      push(2, [`Đọc ${chars[k]} = ${v}`, `Read ${chars[k]} = ${v}`], [`${old} × 26 + ${v} = <b>${result}</b>. Vậy <b>${s.slice(0, k + 1)}</b> là cột ${result}.`, `${old} × 26 + ${v} = <b>${result}</b>. So <b>${s.slice(0, k + 1)}</b> is column ${result}.`], { vals: true, read: k + 1, i: k, sum: [old, v, result], calc: chip(), lines: [1, 2] });
    });
    if (result !== plain) throw new Error("recorded run differs from the sum of powers");

    const end = { vals: true, read: n, end: true };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${result}</b>.`, `The answer is <b>${result}</b>.`], { ...end, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ một phép nhân và một phép cộng: thời gian <b>O(n)</b>. Bộ nhớ <b>O(1)</b>.", "One multiplication and one addition per letter: <b>O(n)</b> time. <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đọc một số từ trái sang ở hệ bất kỳ: <b>kết quả × cơ số + chữ số mới</b>. Đây là quy tắc Horner.", "Reading a number left to right in any base: <b>result × base + new digit</b>. This is Horner's rule."], end);
    return { chars, vals, answer: result, steps };
  },

  draw(st, g, { chars, vals }) {
    const { W } = g, n = chars.length, pitch = Math.min(96, (W - 4) / Math.max(3, n)), c = Math.min(66, pitch - 8), y = 48, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, low = y + c / 2 + 92;
    chars.forEach((ch, k) => {
      const now = st.i === k, done = st.read > k;
      g.box("c" + k, X(k), y, c, c, { t: ch, size: c * .5, c: st.wrong ? "red" : now || done ? "g2" : "line", fill: done || st.wrong ? "tint" : "pane", on: now || st.end, pop: now });
      if (st.vals) g.text("v" + k, X(k), y + c / 2 + 18, String(vals[k]), { size: 18, c: now ? "g1" : "soft", bold: now });
      if (st.weights) g.text("w" + k, X(k), y + c / 2 + 48, "× " + 26 ** (n - 1 - k), { size: Math.min(18, pitch / (3 + String(26 ** (n - 1 - k)).length) * 1.8), c: "g0", bold: true });
    });
    if (st.sum) {
      const [old, v, now] = st.sum, w = Math.min(118, (W - 60) / 4), at = [W / 2 - 1.5 * (w + 20), W / 2 - .5 * (w + 20), W / 2 + .5 * (w + 20), W / 2 + 1.5 * (w + 20)], h = 44, fit = (t) => Math.min(20, (w - 8) / t.length * 1.75);
      [[String(old), "g2"], ["26", "g0"], [String(v), "g1"], [String(now), "g2"]].forEach(([t, col], k) => g.box("b" + k, at[k], low, w, h, { t, size: fit(t), c: col, fill: "tint", on: k === 3, from: k === 2 ? [X(st.i), y + c / 2 + 18] : undefined }));
      ["×", "+", "="].forEach((t, k) => g.text("o" + k, (at[k] + at[k + 1]) / 2, low, t, { size: 20, bold: true, c: "ink" }));
    }
    g.text("floor", 0, low + 30, "");
  },
};
