const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 389, Find the Difference. All letters of both strings go into one XOR, pairs cancel out and the added letter is left. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like an XOR visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcd", "dbeac"] },
    twin: { name: ["Thêm một chữ đã có", "The added letter was there already"], input: ["aab", "abaa"] },
    empty: { name: ["Chuỗi ban đầu rỗng", "An empty start"], input: ["", "y"] },
  },
  random() {
    const s = Array.from({ length: 2 + Math.floor(Math.random() * 4) }, () => "abcdefg"[Math.floor(Math.random() * 7)]);
    return [s.join(""), [...s, "abcdefg"[Math.floor(Math.random() * 7)]].sort(() => Math.random() - .5).join("")];
  },
  code: [
    "x = 0",
    "for ch in s:",
    "    x ^= ord(ch)",
    "for ch in t:",
    "    x ^= ord(ch)",
    "return chr(x)",
  ],

  record([s, t]) {
    // mates: pairs of cells, one from s and one from t (or two from t), that have cancelled.
    const steps = [], open = [], mates = [], bin = (v) => v.toString(2).padStart(7, "0"), left = [...t];
    for (const c of s) left.splice(left.indexOf(c), 1);
    const plain = left[0];
    let x = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, x, mates: mates.map((m) => [...m]), seen: open.length + mates.length, open: [...open], ...extra });

    push(0, ["Chữ nào được thêm vào?", "Which letter was added?"], ["t là s bị <b>xáo trộn</b> rồi <b>chèn thêm một chữ</b>. Tìm chữ đó.", "t is s <b>shuffled</b> with <b>one letter added</b>. Find that letter."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`t có nhiều hơn s đúng một chữ <b>${plain}</b>.`, `t has exactly one more <b>${plain}</b> than s.`]);
    push(1, ["Sắp xếp hoặc đếm chữ?", "Sort, or count letters?"], ["Cả hai đều đúng. Đếm tốn 26 ô, sắp xếp tốn O(n log n). Có cách chỉ cần <b>một con số</b>.", "Both work. Counting takes 26 cells, sorting O(n log n). There is a way with <b>a single number</b>."]);
    push(1, ["XOR: chữ giống nhau tự triệt tiêu", "XOR: equal letters cancel"], ["Mỗi chữ là một con số. a XOR a = 0, thứ tự không quan trọng. Chữ nào <b>có đủ cặp</b> thì biến mất.", "Each letter is a number. a XOR a = 0, and order does not matter. A letter <b>with a partner</b> vanishes."]);

    push(2, ["Bắt đầu với x = 0", "Start with x = 0"], ["Gộp lần lượt mọi chữ của s, rồi của t.", "Mix in every letter of s, then every letter of t."], { run: true, lines: [0] });
    [["s", s], ["t", t]].forEach(([row, word], r) => [...word].forEach((c, k) => {
      const code = c.charCodeAt(0), at = open.findIndex(([, ch]) => ch === c), key = row + k;
      x ^= code;
      const partner = at >= 0 ? open.splice(at, 1)[0][0] : undefined;
      if (partner) mates.push([partner, key]); else open.push([key, c]);
      push(2, [`Gộp ${c} (${code})`, `Mix in ${c} (${code})`], partner ? [`Đã có một chữ ${c} trước đó: <b>cặp này triệt tiêu</b>.`, `There was a ${c} before: <b>the pair cancels</b>.`] : [`${bin(code)} được gộp vào x.`, `${bin(code)} goes into x.`], { run: true, now: key, code, partner, lines: r ? [3, 4] : [1, 2] });
    }));
    const answer = String.fromCharCode(x);
    push(2, [`Còn lại ${x}`, `${x} is left`], [`Đó là mã của chữ <b>${answer}</b>. Mọi chữ khác đã có cặp.`, `That is the code of <b>${answer}</b>. All others found a partner.`], { run: true, found: true, lines: [5] });
    if (answer !== plain) throw new Error("recorded run differs from removing letters one by one");

    const end = { found: true, run: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Đọc mỗi chuỗi một lần: thời gian <b>O(n)</b>. Một con số: bộ nhớ <b>O(1)</b>.", "Each string is read once: <b>O(n)</b> time. A single number: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Mọi thứ đi theo cặp trừ <b>một</b>? XOR tất cả lại. Cùng ý với bài 136 và 268.", "Everything comes in pairs but <b>one</b>? XOR it all. The same idea as problems 136 and 268."], end);
    return { s, t, answer, steps };
  },

  draw(st, g, { s, t }) {
    const { W } = g, side = W < 500 ? 26 : 40, n = Math.max(t.length, 4), pitch = Math.min(64, (W - side * 2) / n), c = Math.min(48, pitch - 5), Y = { s: c / 2 + 10, t: c / 2 + 10 + c + 22 }, paired = st.mates.flat(), openKeys = st.open.map(([k]) => k), left = W / 2 - pitch * t.length / 2;
    [["s", s, "g0"], ["t", t, "g1"]].forEach(([row, word, col]) => {
      g.text("l" + row, left - 10, Y[row], row, { a: "end", size: 17, bold: true, c: col });
      if (!word) g.text("none", left + 4, Y[row], ["rỗng", "empty"], { a: "start", size: 15 });
      [...word].forEach((ch, k) => {
        const key = row + k, now = st.now === key || st.partner === key, lone = st.found && openKeys.includes(key);
        g.box(key, left + (k + .5) * pitch, Y[row], c, c, { t: ch, size: c * .5, c: lone ? "red" : now && st.partner ? "g2" : col, fill: lone || now || openKeys.includes(key) ? "tint" : "pane", on: lone || now, dim: paired.includes(key) && !now && .3 });
      });
    });
    if (st.partner) {
      const xy = (key) => [left + (+key.slice(1) + .5) * pitch, Y[key[0]]], [x1, y1] = xy(st.partner), [x2, y2] = xy(st.now);
      if (y1 === y2) g.line("mate", x1, y1 + c / 2 + 5, x2, y2 + c / 2 + 5, { bend: -14, c: "g2", w: 3 }); else g.line("mate", x1, y1 + c / 2 + 3, x2, y2 - c / 2 - 3, { c: "g2", w: 3 });
    }
    // The bits of the letter being mixed in, and x after it.
    const low = Y.t + c / 2 + 54, p = Math.min(42, (W - 100) / 7), b = p - 4, bx = W / 2 - p * 3.5 + 34, rows = [["code", st.code, "g3", low], ["x", st.x, st.found ? "red" : "g2", low + b + 12]];
    if (st.run) rows.forEach(([key, v, col, y]) => {
      if (v === undefined) return;
      g.text("t" + key, bx - 8, y, key === "x" ? `x = ${v}` : String(v), { a: "end", size: 16, bold: true, c: col });
      [...v.toString(2).padStart(7, "0")].forEach((d, k) => g.box(key + k, bx + (k + .5) * p, y, b, b, { t: d, size: b * .55, r: 6, c: d === "1" ? col : "line", fill: d === "1" ? "tint" : "pane" }));
    });
    g.text("floor", 0, low + b * 1.5 + 20, "");
  },
};
