const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 242, Valid Anagram. One counter per letter goes up for the first word and down for the second, and an anagram leaves every counter at zero. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a letter counting visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["listen", "silent"] },
    no: { name: ["Lệch một chữ", "One letter off"], input: ["aab", "abb"] },
    size: { name: ["Khác độ dài", "Different lengths"], input: ["tea", "team"] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 5), s = Array.from({ length: n }, () => "abcde"[Math.floor(Math.random() * 5)]), t = [...s].sort(() => Math.random() - .5);
    if (Math.random() < .4) t[Math.floor(Math.random() * n)] = "abcde"[Math.floor(Math.random() * 5)];
    return [s.join(""), t.join("")];
  },
  code: [
    "if len(s) != len(t):",
    "    return False",
    "count = [0] * 26",
    "for a, b in zip(s, t):",
    "    count[ord(a) - 97] += 1",
    "    count[ord(b) - 97] -= 1",
    "return all(c == 0 for c in count)",
  ],

  record([s, t]) {
    const n = s.length, letters = [...new Set(s + t)].sort(), count = Object.fromEntries(letters.map((c) => [c, 0])), steps = [], sorted = (w) => [...w].sort().join(""), plain = sorted(s) === sorted(t);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: 0, count: { ...count }, ...extra }), sign = (v) => v > 0 ? "+" + v : v < 0 ? "−" + -v : "0";

    push(0, ["Cùng chữ cái, chỉ khác thứ tự?", "Same letters, another order?"], [`Có thể xếp lại <b>${s}</b> thành <b>${t}</b>, dùng mỗi chữ đúng một lần?`, `Can <b>${s}</b> be rearranged into <b>${t}</b>, using every letter exactly once?`]);
    push(0, plain ? ["Ở đây là được", "Here it can"] : ["Ở đây là không", "Here it cannot"], plain ? ["Mỗi chữ xuất hiện <b>số lần như nhau</b> ở hai từ.", "Every letter appears <b>equally often</b> in both words."] : s.length === t.length ? ["Có chữ xuất hiện <b>số lần khác nhau</b>.", "Some letter appears <b>a different number of times</b>."] : ["Hai từ còn <b>không dài bằng nhau</b>.", "The words are <b>not even equally long</b>."]);
    push(1, ["Sắp xếp rồi so?", "Sort both and compare?"], [`${sorted(s)} và ${sorted(t)}. Đúng, nhưng sắp xếp tốn <b>O(n log n)</b>.`, `${sorted(s)} and ${sorted(t)}. Correct, but sorting costs <b>O(n log n)</b>.`], { sorted: [sorted(s), sorted(t)] });
    push(1, ["Thứ tự không quan trọng, chỉ cần đếm", "Order does not matter, counts do"], ["Từ thứ nhất <b>cộng 1</b>, từ thứ hai <b>trừ 1</b>. Nếu là đảo chữ thì mọi bộ đếm <b>về 0</b>.", "The first word <b>adds 1</b>, the second <b>takes 1 away</b>. For an anagram every counter <b>ends at 0</b>."], { board: true });

    let answer;
    if (n !== t.length) {
      answer = false;
      push(2, ["So độ dài trước", "Compare the lengths first"], [`${n} khác ${t.length}. <b>Không cần đếm nữa.</b>`, `${n} is not ${t.length}. <b>No counting needed.</b>`], { lines: [0, 1], short: true });
    } else {
      push(2, ["Độ dài bằng nhau", "The lengths match"], ["Mở một bộ đếm cho mỗi chữ cái, bắt đầu từ 0.", "Open one counter per letter, starting at 0."], { board: true, lines: [0, 2] });
      for (let i = 0; i < n; i++) {
        const a = s[i], b = t[i];
        count[a]++;
        count[b]--;
        push(2, a === b ? [`Cột ${i + 1}: ${a} và ${b}`, `Column ${i + 1}: ${a} and ${b}`] : [`Cột ${i + 1}: ${a} cộng, ${b} trừ`, `Column ${i + 1}: ${a} up, ${b} down`], a === b ? ["Cùng một chữ: cộng rồi trừ, <b>không đổi</b>.", "The same letter: up then down, <b>no change</b>."] : [`Giờ ${a} là <b>${sign(count[a])}</b>, ${b} là <b>${sign(count[b])}</b>.`, `Now ${a} is at <b>${sign(count[a])}</b>, ${b} at <b>${sign(count[b])}</b>.`], { board: true, i, done: i + 1, up: a, down: b, lines: [3, 4, 5] });
      }
      const off = letters.filter((c) => count[c]);
      answer = !off.length;
      push(2, ["Tất cả đều là 0?", "Are they all 0?"], answer ? ["Đúng, <b>mọi bộ đếm đều về 0</b>.", "Yes, <b>every counter is back at 0</b>."] : [`Không: ${off.map((c) => `${c} là <b>${sign(count[c])}</b>`).join(", ")}.`, `No: ${off.map((c) => `${c} is at <b>${sign(count[c])}</b>`).join(", ")}.`], { board: true, done: n, judge: true, lines: [6] });
    }
    if (answer !== plain) throw new Error("recorded run differs from comparing sorted words");

    const end = n === t.length ? { board: true, done: n, judge: true } : { short: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [n === t.length ? 6 : 1] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ xem một lần: thời gian <b>O(n)</b>. Luôn chỉ 26 bộ đếm: bộ nhớ <b>O(1)</b>. Với Unicode, thay mảng bằng bảng băm.", "Each letter is seen once: <b>O(n)</b> time. Always 26 counters: <b>O(1)</b> memory. For Unicode, use a hash map instead."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["So hai nhóm mà <b>không quan tâm thứ tự</b>? Hãy so <b>số lần xuất hiện</b>.", "Comparing two groups <b>regardless of order</b>? Compare <b>how often</b> things appear."], end);
    return { s, t, letters, answer, steps };
  },

  draw(st, g, { s, t, letters }) {
    const { W } = g, n = Math.max(s.length, t.length), pitch = Math.min(66, (W - 6) / Math.max(4, n)), c = Math.min(50, pitch - 5), y0 = c / 2 + 10, y1 = y0 + c + 14, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    [[s, y0, "g0"], [t, y1, "g1"]].forEach(([word, y, col], r) => [...(st.sorted?.[r] ?? word)].forEach((ch, k) => {
      const now = st.i === k, extra = st.short && k >= Math.min(s.length, t.length);
      g.box(`w${r}-${k}`, X(k), y, c, c, { t: ch, size: c * .5, c: extra ? "red" : col, fill: now || extra ? "tint" : "pane", on: now || extra, pop: now, dim: k < st.done && !now && .4 });
    }));
    const m = letters.length, w = Math.min(64, (W - 6) / Math.max(4, m)), y = y1 + c / 2 + 48, sign = (v) => v > 0 ? "+" + v : v < 0 ? "−" + -v : "0";
    if (st.board) letters.forEach((ch, k) => {
      const x = W / 2 + (k - (m - 1) / 2) * w, v = st.count[ch], hot = st.up === ch || st.down === ch, col = st.judge ? v ? "red" : "g2" : v > 0 ? "g0" : v < 0 ? "g1" : "line";
      g.text("h" + ch, x, y - 6, ch, { size: 18, bold: true, c: hot ? "ink" : "soft" });
      g.box("c" + ch, x, y + 28, w - 6, 40, { t: sign(v), size: Math.min(20, w * .42), c: col, fill: v || st.judge ? "tint" : "pane", on: hot || st.judge && v !== 0 });
    });
    g.text("floor", 0, y + 56, "");
  },
};
