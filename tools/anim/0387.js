const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 387, First Unique Character in a String. One pass counts the letters, a second pass finds the first whose count is one. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a letter counting visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["loveleetcode"] },
    none: { name: ["Không có chữ nào", "There is none"], input: ["aabb"] },
    late: { name: ["Ở tận cuối", "At the very end"], input: ["abcabcd"] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 6) }, () => "abcdef"[Math.floor(Math.random() * 6)]).join("")]; },
  code: [
    "count = Counter(s)",
    "for i, ch in enumerate(s):",
    "    if count[ch] == 1:",
    "        return i",
    "return -1",
  ],

  record([s]) {
    const letters = [...new Set(s)], count = Object.fromEntries(letters.map((c) => [c, [...s].filter((x) => x === c).length])), steps = [], plain = [...s].findIndex((c) => s.indexOf(c) === s.lastIndexOf(c)), push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Chữ đầu tiên không bị lặp lại", "The first letter that never repeats"], ["Trả về <b>vị trí</b> của nó, hoặc −1 nếu chữ nào cũng lặp.", "Return its <b>position</b>, or −1 if every letter repeats."]);
    push(0, plain >= 0 ? [`Ở đây là ${s[plain]}, vị trí ${plain}`, `Here it is ${s[plain]}, at ${plain}`] : ["Ở đây không có", "Here there is none"], plain >= 0 ? [plain ? "Mọi chữ đứng trước nó đều <b>xuất hiện từ hai lần</b>." : "Ngay chữ đầu tiên đã là <b>duy nhất</b>.", plain ? "Every letter before it <b>appears at least twice</b>." : "The very first letter is <b>already unique</b>."] : ["Chữ nào cũng <b>xuất hiện từ hai lần</b>.", "Every letter <b>appears at least twice</b>."], { goal: true });
    push(1, ["Với mỗi chữ, tìm lại cả chuỗi?", "Search the whole string per letter?"], ["Mỗi chữ dò hết n chữ còn lại: <b>O(n²)</b>.", "Each letter goes over all n others: <b>O(n²)</b>."]);
    push(1, ["Lần đầu gặp thì chưa biết được", "At first sight we cannot know"], ["Một chữ có thể <b>lặp lại mãi về sau</b>. Nên đếm hết trước, rồi mới đi tìm. Hai lượt.", "A letter may <b>come back much later</b>. So count everything first and only then look. Two passes."]);

    push(2, ["Lượt 1: đếm mỗi chữ", "Pass 1: count each letter"], [letters.map((c) => `${c}: <b>${count[c]}</b>`).join(", ") + ".", letters.map((c) => `${c}: <b>${count[c]}</b>`).join(", ") + "."], { board: true, all: true, lines: [0] });
    let answer = -1;
    for (let i = 0; i < s.length; i++) {
      const c = s[i], one = count[c] === 1;
      push(2, i ? [`${c} có ${count[c]} lần`, `${c}: ${count[c]} time${one ? "" : "s"}`] : [`Lượt 2: ${c} có ${count[c]} lần`, `Pass 2: ${c}: ${count[c]} time${one ? "" : "s"}`], one ? [`Đúng một lần, và là chữ <b>đầu tiên</b> như vậy. Vị trí <b>${i}</b>.`, `Exactly once, and the <b>first</b> such letter. Position <b>${i}</b>.`] : ["Bị lặp. Xem chữ tiếp theo.", "It repeats. Look at the next one."], { board: true, i, one, lines: one ? [1, 2, 3] : [1, 2] });
      if (one) { answer = i; break; }
    }
    if (answer !== plain) throw new Error("recorded run differs from comparing first and last positions");

    const end = { board: true, goal: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer < 0 ? "−1" : answer}</b>.`, `Return <b>${answer < 0 ? "−1" : answer}</b>.`], { ...end, lines: [answer < 0 ? 4 : 3] });
    push(3, ["Chi phí", "Cost"], ["Hai lượt đi qua chuỗi: thời gian <b>O(n)</b>. Nhiều nhất 26 bộ đếm: bộ nhớ <b>O(1)</b>.", "Two passes over the string: <b>O(n)</b> time. At most 26 counters: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Lượt hai phải đi theo <b>thứ tự của chuỗi</b>, không phải thứ tự của bảng đếm. <b>Hai lượt vẫn là O(n)</b>.", "The second pass follows <b>the string</b>, not the count table. And <b>two passes are still O(n)</b>."], end);
    return { s, letters, count, answer, steps };
  },

  draw(st, g, { s, letters, count, answer }) {
    const { W } = g, n = s.length, pitch = Math.min(62, (W - 8) / Math.max(5, n)), c = Math.min(48, pitch - Math.min(4, pitch * .1)), y = 40, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    [...s].forEach((ch, k) => {
      const now = st.i === k, best = st.goal && k === answer, past = st.i !== undefined && k < st.i;
      g.box("s" + k, X(k), y, c, c, { t: ch, size: c * .5, c: best || now && st.one ? "g2" : now ? "red" : st.all ? "g0" : "line", fill: best || now || st.all ? "tint" : "pane", on: best || now, dim: past && .4 });
      g.text("n" + k, X(k), y + c / 2 + 15, String(k), { size: Math.min(13, pitch * .5) });
    });
    const m = letters.length, w = Math.min(60, (W - 6) / Math.max(4, m)), low = y + c / 2 + 74;
    if (st.board) letters.forEach((ch, k) => {
      const x = W / 2 + (k - (m - 1) / 2) * w, v = count[ch], hot = st.i !== undefined && s[st.i] === ch || st.goal && s[answer] === ch;
      g.text("h" + ch, x, low - 8, ch, { size: 17, bold: true, c: hot ? "ink" : "soft" });
      g.box("c" + ch, x, low + 25, w - 5, 38, { t: String(v), size: Math.min(20, w * .45), c: v === 1 ? "g2" : "g1", fill: "tint", on: hot });
      if (hot && st.i !== undefined) g.line("look", X(st.i), y + c / 2 + 26, x, low - 22, { arrow: true, c: st.one ? "g2" : "red", w: 3 });
    });
    g.text("floor", 0, low + 54, "");
  },
};
