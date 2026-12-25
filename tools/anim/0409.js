const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 409, Longest Palindrome. Letters are used in pairs on both sides, and one odd letter may stand in the middle. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a greedy counting visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abccccdd"] },
    odd: { name: ["Nhiều chữ có số lẻ", "Several odd counts"], input: ["aaabbbccc"] },
    even: { name: ["Không có chữ ở giữa", "Nothing in the middle"], input: ["zzZZzz"] },
  },
  random() { return [Array.from({ length: 4 + Math.floor(Math.random() * 7) }, () => "abcdE"[Math.floor(Math.random() * 5)]).join("")]; },
  code: [
    "length, has_odd = 0, False",
    "for count in Counter(s).values():",
    "    length += count // 2 * 2",
    "    if count % 2:",
    "        has_odd = True",
    "return length + (1 if has_odd else 0)",
  ],

  record([s]) {
    const letters = [...new Set(s)], count = Object.fromEntries(letters.map((c) => [c, s.split(c).length - 1])), odds = letters.filter((c) => count[c] % 2).length, plain = s.length - Math.max(0, odds - 1), steps = [], half = [];
    let mid, answer = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, half: [...half], ...extra }), calc = () => [{ c: "g2", t: [`độ dài <strong>${half.length * 2}</strong>`, `length <strong>${half.length * 2}</strong>`] }];

    push(0, ["Ghép được chuỗi đối xứng dài nhất?", "How long a palindrome can we build?"], [`Dùng các chữ của <b>${s}</b>, xếp theo thứ tự tùy ý. Chữ hoa và chữ thường là <b>khác nhau</b>.`, `Use the letters of <b>${s}</b> in any order. Upper and lower case are <b>different</b>.`]);
    push(0, [`Ở đây dài nhất là ${plain}`, `Here the longest is ${plain}`], plain === s.length ? ["Dùng được <b>tất cả</b> các chữ.", "<b>All</b> the letters can be used."] : [`Phải bỏ lại <b>${s.length - plain}</b> chữ.`, `<b>${s.length - plain}</b> letter${s.length - plain === 1 ? " is" : "s are"} left out.`]);
    push(1, ["Thử mọi cách xếp?", "Try every arrangement?"], ["Số cách xếp tăng theo <b>giai thừa</b>. Nhưng đề chỉ hỏi <b>độ dài</b>, không cần chuỗi cụ thể.", "The number of arrangements grows like a <b>factorial</b>. But only the <b>length</b> is asked for, not the string."]);
    push(1, ["Mỗi chữ dùng theo cặp", "Letters are used in pairs"], ["Chữ bên trái phải có bạn <b>giống hệt bên phải</b>. Chỉ có <b>một chỗ ở chính giữa</b> là không cần cặp.", "A letter on the left needs <b>its twin on the right</b>. Only <b>the one place in the middle</b> needs no partner."]);

    push(2, ["Đếm mỗi chữ", "Count each letter"], [letters.map((c) => `${c}: <b>${count[c]}</b>`).join(", ") + ".", letters.map((c) => `${c}: <b>${count[c]}</b>`).join(", ") + "."], { board: true, calc: calc(), lines: [0] });
    for (const c of letters) {
      const p = Math.floor(count[c] / 2), odd = count[c] % 2;
      for (let k = 0; k < p; k++) half.push(c);
      if (odd && mid === undefined) mid = c;
      push(2, p ? [`${c}: ${p} cặp${odd ? ", dư 1" : ""}`, `${c}: ${p} pair${p === 1 ? "" : "s"}${odd ? ", 1 left over" : ""}`] : [`${c}: không có cặp, dư 1`, `${c}: no pair, 1 left over`], p ? [`Thêm <b>${p * 2}</b> chữ, chia đều hai bên.${odd ? " Chữ dư có thể đứng giữa." : ""}`, `Add <b>${p * 2}</b> letters, half on each side.${odd ? " The spare one may go in the middle." : ""}`] : ["Chưa dùng được, nhưng nó <b>có thể đứng giữa</b>.", "Not usable yet, but it <b>may go in the middle</b>."], { board: true, c, calc: calc(), lines: odd ? [1, 2, 3, 4] : [1, 2, 3] });
    }
    answer = half.length * 2 + (mid === undefined ? 0 : 1);
    push(2, mid === undefined ? ["Không có chữ dư", "Nothing is left over"] : [`Đặt một chữ dư vào giữa`, "Put one spare letter in the middle"], mid === undefined ? ["Ở giữa để trống, độ dài là số chẵn.", "The middle stays empty; the length is even."] : [`Cộng thêm <b>1</b>.${odds > 1 ? ` Còn ${odds - 1} chữ dư khác phải bỏ.` : ""}`, `Add <b>1</b> more.${odds > 1 ? ` The other ${odds - 1} spare one${odds === 2 ? "" : "s"} must go.` : ""}`], { board: true, mid, calc: [{ c: "g2", t: [`độ dài <strong>${answer}</strong>`, `length <strong>${answer}</strong>`] }], lines: [5] });
    if (answer !== plain) throw new Error("recorded run differs from the count of odd letters");

    const end = { board: true, mid, end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Đếm một lượt: thời gian <b>O(n)</b>. Nhiều nhất 52 chữ khác nhau: bộ nhớ <b>O(1)</b>.", "One counting pass: <b>O(n)</b> time. At most 52 different letters: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chuỗi đối xứng có <b>nhiều nhất một</b> chữ xuất hiện số lần lẻ. Mọi bài ghép chuỗi đối xứng đều bắt đầu từ đó.", "In a palindrome <b>at most one</b> letter appears an odd number of times. Every build-a-palindrome problem starts there."], end);
    return { s, letters, count, answer, steps };
  },

  draw(st, g, { s, letters, count, answer }) {
    const { W } = g, n = Math.max(s.length + 1, 4), pitch = Math.min(56, (W - 8) / n), c = Math.min(46, pitch - 3), m = letters.length, w = Math.min(62, (W - 6) / Math.max(4, m)), y = 28;
    if (!st.board) [...s].forEach((ch, k) => g.box("s" + k, W / 2 + (k - (s.length - 1) / 2) * pitch, y + 14, c, c, { t: ch, size: c * .5, c: "g0" }));
    if (st.board) letters.forEach((ch, k) => {
      const x = W / 2 + (k - (m - 1) / 2) * w, hot = st.c === ch;
      g.text("h" + ch, x, y - 14, ch, { size: 18, bold: true, c: hot ? "ink" : "soft" });
      g.box("c" + ch, x, y + 20, w - 5, 38, { t: String(count[ch]), size: 19, c: count[ch] % 2 ? "g1" : "g0", fill: "tint", on: hot });
    });
    if (!st.board) { g.text("floor", 0, 212, ""); return; }
    // The palindrome: the pairs stand mirrored around the middle slot.
    const low = 140, H = st.half.length, hasMid = st.mid !== undefined, Lx = (k) => W / 2 - (H - k) * pitch, fresh = (ch) => st.c === ch;
    st.half.forEach((ch, k) => ["L", "R"].forEach((side) => g.box(side + k, side === "L" ? Lx(k) : 2 * W / 2 - Lx(k), low, c, c, { t: ch, size: c * .5, c: "g2", fill: "tint", on: fresh(ch), from: [W / 2 + (letters.indexOf(ch) - (m - 1) / 2) * w, y + 20] })));
    g.box("mid", W / 2, low, c, c, { t: hasMid ? st.mid : "", size: c * .5, c: hasMid ? "g1" : "line", fill: hasMid ? "tint" : "none", dash: !hasMid, on: hasMid });
    if (st.mid === undefined && !st.end) g.text("lm", W / 2, low + c / 2 + 18, ["giữa", "middle"], { size: 14 });
    g.text("len", W / 2, low + c / 2 + 30, st.end ? [`độ dài ${answer}`, `length ${answer}`] : "", { size: 18, bold: true, c: "g2" });
    g.text("floor", 0, 212, "");
  },
};
