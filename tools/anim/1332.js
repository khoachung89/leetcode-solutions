const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1332, Remove Palindromic Subsequences. With only two letters the answer never exceeds two; a palindrome test decides. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two pointers palindrome visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["baabb"] },
    pal: { name: ["Là palindrome", "A palindrome"], input: ["ababa"] },
    abb: { name: ["abb", "abb"], input: ["abb"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), h = Array.from({ length: 2 + f(3) }, () => "ab"[f(2)]), s = [...h, ...(f(2) ? ["ab"[f(2)]] : []), ...[...h].reverse()]; if (f(2)) { const i = f(s.length); s[i] = s[i] === "a" ? "b" : "a"; } return [s.join("")]; },
  code: [
    "if not s: return 0",
    "i, j = 0, len(s) - 1",
    "while i < j:",
    "    if s[i] != s[j]:",
    "        return 2",
    "    i += 1;  j -= 1",
    "return 1",
  ],

  record([s]) {
    const n = s.length, steps = [], pal = s === [...s].reverse().join(""), plain = !n ? 0 : pal ? 1 : 2;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ok: [], ...extra });

    push(0, ["Mỗi lần xóa một dãy con đối xứng", "Remove one palindromic subsequence at a time"], ["Chuỗi chỉ có <b>a</b> và <b>b</b>. Dãy con <b>không cần liền nhau</b>. Xóa hết chuỗi cần ít nhất mấy lần?", "The string has only <b>a</b> and <b>b</b>. A subsequence <b>need not be contiguous</b>. What is the fewest removals to empty it?"]);
    push(0, [`Ở đây là ${plain} lần`, `Here it takes ${plain}`], plain === 2 ? ["Một lần xóa hết a, một lần xóa hết b.", "One takes every a, the other every b."] : plain ? ["Cả chuỗi đã đối xứng, xóa một lần.", "The whole string is a palindrome: one removal."] : ["Chuỗi rỗng rồi.", "It is already empty."], { split: plain === 2, ok: plain === 1 ? [...s].map((_, i) => i) : [] });
    push(1, ["Tìm dãy con đối xứng dài nhất?", "Find the longest palindromic subsequence?"], ["Tốn <b>O(n²)</b>, mà đề này không cần tới.", "That costs <b>O(n²)</b>, and this task does not need it."]);
    push(1, ["Không bao giờ quá 2 lần", "Never more than 2"], ["Toàn chữ a là <b>đối xứng</b>, toàn chữ b cũng vậy: 2 lần luôn đủ. Chỉ còn hỏi: <b>1 lần có được không?</b>", "All the a's form <b>a palindrome</b>, and so do all the b's: 2 always suffice. The only question left: <b>is 1 enough?</b>"], { split: true });

    if (!n) push(2, ["Chuỗi rỗng", "The empty string"], ["Không cần xóa gì.", "Nothing to remove."], { lines: [0] });
    else {
      let i = 0, j = n - 1, bad = false; const ok = [];
      push(2, ["Hai con trỏ ở hai đầu", "Two pointers at the ends"], ["So từng cặp, đi dần vào giữa.", "Compare pair by pair towards the middle."], { i, j, lines: [0, 1] });
      while (i < j) { if (s[i] !== s[j]) { bad = true; push(2, [`${s[i]} khác ${s[j]}: không đối xứng`, `${s[i]} is not ${s[j]}: no palindrome`], ["Phải xóa 2 lần.", "So it takes 2 removals."], { i, j, bad, ok: [...ok], lines: [2, 3, 4] }); break; } ok.push(i, j); push(2, [`${s[i]} = ${s[j]}`, `${s[i]} = ${s[j]}`], ["Khớp, đi tiếp vào trong.", "A match, so move inward."], { i, j, ok: [...ok], lines: [2, 3, 5] }); i++; j--; }
      if (!bad) push(2, ["Mọi cặp đều khớp", "Every pair matches"], ["Cả chuỗi là một palindrome: <b>1 lần</b>.", "The whole string is a palindrome: <b>1 removal</b>."], { ok: [...s].map((_, k) => k), lines: [6] });
      if (bad === pal) throw new Error("two pointers differ from reversing");
    }
    const end = { split: plain === 2, ok: plain === 1 ? [...s].map((_, k) => k) : [] };
    push(3, ["Xong", "Done"], [`Trả về <b>${plain}</b>.`, `Return <b>${plain}</b>.`], { ...end, lines: [plain === 2 ? 4 : plain ? 6 : 0] });
    push(3, ["Chi phí", "Cost"], ["Hai con trỏ: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Two pointers: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đọc kỹ đề: <b>dãy con</b> khác <b>chuỗi con</b>, và chỉ có <b>hai chữ cái</b>. Tìm được giới hạn trên thì bài gần như xong.", "Read closely: a <b>subsequence</b> is not a <b>substring</b>, and there are only <b>two letters</b>. Finding the upper bound nearly solves it."], end);
    return { s, answer: plain, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, p = Math.min(58, (W - 12) / Math.max(n, 5)), c = p - Math.min(8, p * .16), y = 40 + c / 2, y2 = y + c + 54, X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    [...s].forEach((ch, i) => { const at = i === st.i || i === st.j, bad = at && st.bad, ok = st.ok.includes(i); g.box("c" + i, X(i), y, c, c, { t: ch, size: c * .56, c: bad ? "red" : ok ? "g2" : ch === "a" ? "g0" : "g1", fill: ok || bad || st.split ? "tint" : "pane", on: at }); if (st.split) g.box("d" + i, X(i), ch === "a" ? y2 : y2 + c + 8, c, c, { t: ch, size: c * .56, c: ch === "a" ? "g0" : "g1", fill: "tint", from: [X(i), y] }); });
    if (st.i !== undefined) { g.line("ar", X(st.i), y - c / 2 - 7, X(st.j), y - c / 2 - 7, { bend: Math.min(24, 8 + (st.j - st.i) * 4), c: st.bad ? "red" : "g2", w: 3 }); if (st.j - st.i > 0) { g.tag("i", X(st.i), y + c / 2 + 6, y + c / 2 + 26, "i", "g3"); g.tag("j", X(st.j), y + c / 2 + 6, y + c / 2 + 26, "j", "g3"); } }
    if (st.split) [["la", "a", y2, "g0"], ["lb", "b", y2 + c + 8, "g1"]].forEach(([k, ch, yy, col]) => { if (s.includes(ch)) g.line(k, X(0) - c / 2, yy + c / 2 + 3, X(n - 1) + c / 2, yy + c / 2 + 3, { c: col, w: 2, layer: 0 }); });
    if (!n) g.text("e", W / 2, y, ["(chuỗi rỗng)", "(empty string)"], { size: 18, c: "soft" });
    g.text("floor", 0, y2 + c * 1.5 + 22, "");
  },
};
