const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 500, Keyboard Row. Each letter knows its keyboard row, and a word is kept when all its letters share one row. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a set membership visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Hello", "Alaska", "Dad", "Peace"]] },
    caps: { name: ["Chữ hoa, chữ thường", "Upper and lower case"], input: [["QWERTY", "Zxc", "zA"]] },
    none: { name: ["Không từ nào", "No word fits"], input: [["omk"]] },
  },
  random() { const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"]; return [Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => { const r = Math.floor(Math.random() * 3), mix = Math.random() < .45; return Array.from({ length: 2 + Math.floor(Math.random() * 5) }, () => { const row = rows[mix ? Math.floor(Math.random() * 3) : r]; return row[Math.floor(Math.random() * row.length)]; }).join(""); })]; },
  code: [
    "row_of = {ch: r for r, keys in enumerate(rows) for ch in keys}",
    "result = []",
    "for w in words:",
    "    rows_used = {row_of[ch] for ch in w.lower()}",
    "    if len(rows_used) == 1:",
    "        result.append(w)",
    "return result",
  ],

  record([words]) {
    const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"], fits = (w) => rows.some((r) => [...w.toLowerCase()].every((c) => r.includes(c))), plain = words.filter(fits), steps = [], state = Array(words.length), answer = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: [...state], ...extra }), list = (xs) => xs.map((w) => `<b>${w}</b>`).join(", ");

    push(0, ["Từ nào gõ được trên một hàng phím?", "Which words use one keyboard row?"], ["Chỉ dùng <b>một hàng phím</b> cho cả từ. Không phân biệt chữ hoa, chữ thường.", "The whole word must sit on <b>a single row</b>. Case does not matter."]);
    push(0, plain.length ? [`Ở đây có ${plain.length} từ`, `Here ${plain.length === 1 ? "1 word fits" : `${plain.length} words fit`}`] : ["Ở đây không có từ nào", "Here no word fits"], plain.length ? [`${list(plain)}.`, `${list(plain)}.`] : ["Từ nào cũng cần hơn một hàng.", "Every word needs more than one row."], { goal: true });
    push(1, ["Dò từng hàng cho mỗi chữ?", "Search the rows for every letter?"], ["Mỗi chữ có thể phải dò cả 26 phím. Chạy được, nhưng cứ <b>tìm đi tìm lại</b> cùng một thứ.", "Each letter may mean going over all 26 keys. It works, but <b>looks up the same thing</b> again and again."]);
    push(1, ["Ghi sẵn: chữ nào ở hàng nào", "Note once which row each letter is on"], ["Đổi mỗi chữ thành <b>số hàng</b>. Từ hợp lệ là từ chỉ có <b>đúng một</b> số hàng.", "Turn each letter into its <b>row number</b>. A word fits when it has <b>exactly one</b> row number."]);

    push(2, ["Lập bảng", "Build the table"], ["Hàng 0, 1, 2 từ trên xuống.", "Rows 0, 1, 2 from the top."], { board: true, lines: [0, 1] });
    words.forEach((w, k) => {
      const used = [...new Set([...w.toLowerCase()].map((c) => rows.findIndex((r) => r.includes(c))))], ok = used.length === 1;
      state[k] = ok;
      if (ok) answer.push(w);
      const sorted = [...used].sort();
      push(2, ok ? [`${w}: chỉ hàng ${used[0]}`, `${w}: row ${used[0]} only`] : [`${w}: cần ${used.length} hàng`, `${w}: needs ${used.length} rows`], ok ? ["Mọi chữ cùng một hàng: <b>giữ</b>.", "All letters share a row: <b>keep it</b>."] : [`Các hàng ${sorted.join(", ")}: <b>bỏ</b>.`, `Rows ${sorted.join(", ")}: <b>drop it</b>.`], { board: true, k, lines: ok ? [2, 3, 4, 5] : [2, 3, 4] });
    });
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from checking each row");

    push(3, ["Xong", "Done"], answer.length ? [`Trả về ${list(answer)}.`, `Return ${list(answer)}.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], { goal: true, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ tra một lần: thời gian <b>O(tổng số chữ)</b>. Bảng 26 chữ: bộ nhớ <b>O(1)</b>.", "One lookup per letter: <b>O(total letters)</b> time. A table of 26: <b>O(1)</b> memory."], { goal: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn biết “tất cả có giống nhau không”: đổi sang <b>nhãn</b>, bỏ vào <b>tập hợp</b>, xem kích thước có bằng 1.", "To ask “are they all alike?”, map to <b>labels</b>, put them in a <b>set</b>, and check that its size is 1."], { goal: true });
    return { words, rows, plain, answer, steps };
  },

  draw(st, g, { words, rows, plain }) {
    const { W } = g, p = Math.min(48, (W - 8) / 10), c = p - 4, tones = ["g0", "g1", "g3"], y0 = 28, w = st.k !== undefined ? words[st.k].toLowerCase() : "", shift = [0, .35, 1];
    rows.forEach((r, q) => [...r].forEach((ch, j) => { const hot = w.includes(ch); g.box("k" + ch, W / 2 + (j - 4.5 + (q === 1 ? .5 : q === 2 ? 1.2 : 0)) * p, y0 + q * p, c, c, { t: ch, size: c * .48, c: tones[q], fill: hot ? "tint" : "pane", on: hot, dim: Boolean(w) && !hot && .45 }); }));
    const top = y0 + 3 * p + 14;
    // The word being read, each letter in the colour of its row.
    if (w) { const n = w.length, q = Math.min(38, (W - 8) / n); [...words[st.k]].forEach((ch, j) => { const r = rows.findIndex((x) => x.includes(ch.toLowerCase())); g.box("l" + j, W / 2 + (j - (n - 1) / 2) * q, top + 8, q - 4, Math.min(38, q + 6), { t: ch, size: Math.min(19, q * .55), c: tones[r], fill: "tint" }); }); }
    const low = top + 62, m = words.length, cols = W < 500 ? Math.min(2, m) : Math.min(4, m), cw = Math.min(150, (W - 6) / cols);
    words.forEach((word, k) => { const row = Math.floor(k / cols), inRow = Math.min(cols, m - row * cols), ok = st.goal ? plain.includes(word) : st.state[k], x = W / 2 + (k % cols - (inRow - 1) / 2) * cw; g.box("w" + k, x, low + row * 48, cw - 8, 38, { t: word, size: Math.min(18, (cw - 20) / word.length * 1.7), c: ok ? "g2" : ok === false ? "red" : "line", fill: ok ? "tint" : "pane", on: st.k === k, dim: ok === false && st.k !== k && .5 }); });
    g.text("floor", 0, low + (Math.ceil(m / cols) - 1) * 48 + 30, "");
  },
};
