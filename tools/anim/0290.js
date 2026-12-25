const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 290, Word Pattern. Each letter is tied to one word and each word to one letter, and the first broken tie ends the check. Viewers play, pause, step or scrub, switch language, change speed and try random patterns. It reads like a hash map visualizer.",
  limit: 100,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abba", "dog cat cat dog"] },
    letter: { name: ["Một chữ, hai từ", "One letter, two words"], input: ["abba", "dog cat cat fish"] },
    word: { name: ["Một từ, hai chữ", "One word, two letters"], input: ["abba", "dog dog dog dog"] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 3), p = Array.from({ length: n }, () => "abc"[Math.floor(Math.random() * 3)]), pool = ["dog", "cat", "fish", "bird"].sort(() => Math.random() - .5), w = p.map((c) => pool["abc".indexOf(c)]);
    if (Math.random() < .5) w[Math.floor(Math.random() * n)] = pool[Math.floor(Math.random() * 4)];
    return [p.join(""), w.join(" ")];
  },
  code: [
    "words = s.split()",
    "if len(words) != len(pattern): return False",
    "char_to_word, word_to_char = {}, {}",
    "for ch, word in zip(pattern, words):",
    "    if char_to_word.setdefault(ch, word) != word:",
    "        return False",
    "    if word_to_char.setdefault(word, ch) != ch:",
    "        return False",
    "return True",
  ],

  record([pattern, s]) {
    const words = s.split(" ").filter(Boolean), n = pattern.length, m = words.length, steps = [], pairs = [], shape = (x) => x.map((c) => x.indexOf(c)).join(), plain = n === m && shape([...pattern]) === shape(words);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: 0, pairs: pairs.map((p) => [...p]), ...extra });

    push(0, ["Câu có theo đúng khuôn mẫu?", "Does the sentence follow the pattern?"], [`Mỗi chữ trong <b>${pattern}</b> đứng cho <b>một từ</b>, và mỗi từ chỉ ứng với <b>một chữ</b>.`, `Each letter of <b>${pattern}</b> stands for <b>one word</b>, and each word belongs to only <b>one letter</b>.`]);
    push(0, plain ? ["Ở đây là đúng", "Here it does"] : ["Ở đây là không", "Here it does not"], plain ? ["Chữ giống nhau thì từ giống nhau, chữ khác nhau thì từ khác nhau.", "Same letter, same word; different letter, different word."] : n === m ? ["Có một cặp <b>phá vỡ quy tắc</b>.", "One pair <b>breaks the rule</b>."] : [`Có ${n} chữ nhưng ${m} từ.`, `There ${n === 1 ? "is 1 letter" : `are ${n} letters`} but ${m} word${m === 1 ? "" : "s"}.`], { done: plain ? n : 0 });
    push(1, ["Chỉ nhớ chữ → từ là chưa đủ", "Letter → word is not enough"], ["Với <b>ab</b> và <b>dog dog</b>: a → dog, b → dog. Không chữ nào đổi ý, nhưng <b>hai chữ dùng chung một từ</b>.", "Take <b>ab</b> and <b>dog dog</b>: a → dog, b → dog. No letter changed its mind, yet <b>two letters share a word</b>."]);
    push(1, ["Nhớ cả hai chiều", "Remember both directions"], ["Một bảng cho chữ → từ, một bảng cho từ → chữ. Cặp mới phải khớp <b>cả hai</b>.", "One map for letter → word, one for word → letter. A new pair has to agree with <b>both</b>."]);

    let answer, bad, line = 8;
    if (n !== m) {
      answer = false;
      line = 1;
      push(2, ["Số chữ và số từ khác nhau", "The counts differ"], [`${n} khác ${m}, nên <b>không thể khớp</b>.`, `${n} is not ${m}, so it <b>cannot match</b>.`], { lines: [0, 1], short: true });
    } else {
      const go = new Map(), back = new Map();
      answer = true;
      push(2, ["Số lượng khớp, hai bảng còn trống", "The counts match, the maps are empty"], [`Tách câu ra được ${m} từ, bằng số chữ.`, `The sentence splits into ${m} word${m === 1 ? "" : "s"}, as many as there are letters.`], { maps: true, lines: [0, 1, 2] });
      for (let i = 0; i < n; i++) {
        const a = pattern[i], b = words[i], known = go.has(a);
        if (known && go.get(a) !== b) {
          answer = false; bad = i; line = 5;
          push(2, [`${a} đã là ${go.get(a)}`, `${a} is already ${go.get(a)}`], [`Giờ lại gặp <b>${b}</b>. Một chữ không thể đứng cho hai từ. <b>Dừng.</b>`, `Now it meets <b>${b}</b>. A letter cannot stand for two words. <b>Stop.</b>`], { maps: true, done: i, i, bad: ["go", a], lines: [3, 4, 5] });
          break;
        }
        if (back.has(b) && back.get(b) !== a) {
          answer = false; bad = i; line = 7;
          push(2, [`${b} đã thuộc về ${back.get(b)}`, `${b} already belongs to ${back.get(b)}`], [`Giờ <b>${a}</b> cũng muốn lấy từ này. <b>Dừng.</b>`, `Now <b>${a}</b> wants this word too. <b>Stop.</b>`], { maps: true, done: i, i, bad: ["back", b], lines: [3, 6, 7] });
          break;
        }
        go.set(a, b);
        back.set(b, a);
        if (!known) pairs.push([a, b]);
        push(2, [`${a} và ${b}`, `${a} and ${b}`], known ? ["Đúng như đã ghi trong cả hai bảng.", "Just as noted in both maps."] : ["Cặp mới. Ghi vào <b>cả hai bảng</b>.", "A new pair. Note it in <b>both maps</b>."], { maps: true, done: i + 1, i, use: a, lines: [3, 4, 6] });
      }
    }
    if (answer !== plain) throw new Error("recorded run differs from comparing the shapes");

    const end = n === m ? { maps: true, done: answer ? n : bad, i: bad, badEnd: !answer } : { short: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [line] });
    push(3, ["Chi phí", "Cost"], ["Đọc câu một lần: thời gian <b>O(L)</b>, với L là độ dài câu. Hai bảng: bộ nhớ <b>O(L)</b>.", "The sentence is read once: <b>O(L)</b> time, where L is its length. Two maps: <b>O(L)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Giống hệt bài 205, chỉ thay chữ bằng từ: ghép <b>một đối một</b> thì cần <b>hai bảng</b>.", "Just like problem 205 with words instead of letters: a <b>one-to-one</b> match needs <b>two maps</b>."], end);
    return { pattern, words, answer, steps };
  },

  draw(st, g, { pattern, words }) {
    const { W } = g, n = Math.max(pattern.length, words.length), pitch = Math.min(124, (W - 4) / Math.max(3, n)), w = pitch - 6, h = 44, y0 = 32, y1 = y0 + 84, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, fit = (t, room, max) => Math.min(max, (room - 6) / t.length * 1.75);
    for (let k = 0; k < n; k++) {
      const now = st.i === k, wrong = now && (st.bad || st.badEnd), ok = k < st.done, dim = st.i !== undefined && !ok && !now && .6, extra = st.short && k >= Math.min(pattern.length, words.length);
      if (k < pattern.length) g.box("p" + k, X(k), y0, Math.min(h, w), h, { t: pattern[k], size: 21, c: wrong || extra ? "red" : ok ? "g2" : "g0", fill: ok || wrong || extra ? "tint" : "pane", on: now || extra, dim });
      if (k < words.length) g.box("w" + k, X(k), y1, w, h, { t: words[k], size: fit(words[k], w, 19), c: wrong || extra ? "red" : ok ? "g2" : "g1", fill: ok || wrong || extra ? "tint" : "pane", on: now || extra, dim });
      if (k < pattern.length && k < words.length) g.line("l" + k, X(k), y0 + h / 2 + 4, X(k), y1 - h / 2 - 6, { arrow: true, w: now ? 4 : 2, c: wrong ? "red" : ok ? "g2" : "line" });
    }
    const m = y1 + h / 2 + 46, uniq = Math.max(2, new Set(pattern).size), mw = Math.min(150, (W - 4) / Math.max(3, uniq)), left = W / 2 - mw * uniq / 2;
    if (st.maps) [["go", ["chữ → từ", "letter → word"], "g0"], ["back", ["từ → chữ", "word → letter"], "g1"]].forEach(([name, label, col], r) => {
      const y = m + r * 72 + 14;
      g.text("h" + name, left + 3, y - 34, label, { a: "start", size: 15, c: col, bold: true });
      if (!st.pairs.length) g.text("e" + name, left + 3, y, ["trống", "empty"], { a: "start", size: 15 });
      st.pairs.forEach(([a, b], k) => { const t = r ? `${b}→${a}` : `${a}→${b}`, hit = st.bad?.[0] === name && st.bad[1] === (r ? b : a); g.box(name + k, left + (k + .5) * mw, y, mw - 6, 34, { t, size: fit(t, mw - 6, 17), c: hit ? "red" : col, fill: "tint", on: hit || st.use === a }); });
    });
    g.text("floor", 0, m + 72 + 36, "");
  },
};
