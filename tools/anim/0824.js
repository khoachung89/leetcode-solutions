const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 824, Goat Latin. Each word is rebuilt from up to four pieces, and the tail of a's grows by one each time. Viewers play, pause, step or scrub, switch language, change speed and try random sentences. It reads like a string building visualizer.",
  limit: 80,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["I speak Goat Latin"] },
    long: { name: ["Câu dài", "A longer sentence"], input: ["The quick brown fox jumped over the lazy dog"] },
    letters: { name: ["Từ một chữ", "One-letter words"], input: ["U x E"] },
  },
  random() { const pool = ["Apple", "tree", "every", "Goat", "sun", "Ice", "river", "open", "Up", "moon", "I", "cat"].sort(() => Math.random() - .5); return [pool.slice(0, 3 + Math.floor(Math.random() * 4)).join(" ")]; },
  code: [
    "vowels = set(\"aeiouAEIOU\")",
    "out = []",
    "for i, word in enumerate(sentence.split(\" \")):",
    "    if word[0] not in vowels:",
    "        word = word[1:] + word[0]",
    "    out.append(word + \"ma\" + \"a\" * (i + 1))",
    "return \" \".join(out)",
  ],

  record([sentence]) {
    const words = sentence.split(" "), n = words.length, vowel = (c) => "aeiou".includes(c.toLowerCase()), steps = [];
    // Reference answer: one regular expression for each word.
    const plain = words.map((w, i) => w.replace(/^([^aeiou])(.*)$/i, "$2$1") + "ma".padEnd(3 + i, "a")).join(" ");
    const parts = words.map((w, i) => vowel(w[0]) ? [w, "", "ma", "a".repeat(i + 1)] : [w.slice(1), w[0], "ma", "a".repeat(i + 1)]);
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, ...extra });

    push(0, ["Dịch câu sang “tiếng dê”", "Translate into “goat” language"], ["Từ bắt đầu bằng <b>nguyên âm</b>: giữ nguyên. Bằng <b>phụ âm</b>: chuyển chữ đầu xuống cuối. Rồi thêm <b>ma</b>, và thêm <b>một chữ a cho từ 1, hai chữ a cho từ 2</b>…", "A word starting with <b>a vowel</b> stays. With <b>a consonant</b>, its first letter moves to the end. Then add <b>ma</b>, and <b>one a for word 1, two for word 2</b>…"]);
    push(0, ["Kết quả mong muốn", "What we want"], [`“${plain}”`, `“${plain}”`], { done: n });
    push(1, ["Thêm dần vào một chuỗi dài?", "Keep adding to one long string?"], ["Ở nhiều ngôn ngữ, mỗi lần nối là <b>chép lại cả chuỗi</b>: càng về sau càng chậm.", "In many languages each addition <b>copies the whole string</b>: slower and slower."]);
    push(1, ["Mỗi từ ghép từ các mảnh", "Each word is made of pieces"], ["<b>Phần thân</b>, <b>chữ đầu bị chuyển</b> (nếu có), <b>ma</b>, và <b>đuôi a</b>. Gom các từ vào danh sách, cuối cùng nối một lần.", "<b>The body</b>, <b>the moved letter</b> (if any), <b>ma</b>, and <b>the tail of a's</b>. Collect the words in a list and join once."]);

    push(2, [`Tách được ${n} từ`, `${n} word${n === 1 ? "" : "s"}`], ["Danh sách kết quả còn trống.", "The result list is empty."], { lines: [0, 1] });
    words.forEach((w, i) => { const v = vowel(w[0]); done = i + 1; push(2, [`Từ ${i + 1}: ${w}`, `Word ${i + 1}: ${w}`], v ? [`<b>${w[0]}</b> là nguyên âm: giữ nguyên. Đuôi có ${i + 1} chữ a.`, `<b>${w[0]}</b> is a vowel: keep it. The tail has ${i + 1} a${i ? "'s" : ""}.`] : [`<b>${w[0]}</b> là phụ âm: chuyển xuống cuối. Đuôi có ${i + 1} chữ a.`, `<b>${w[0]}</b> is a consonant: move it back. The tail has ${i + 1} a${i ? "'s" : ""}.`], { i, lines: v ? [2, 3, 5] : [2, 3, 4, 5] }); });
    const answer = parts.map((p) => p.join("")).join(" ");
    if (answer !== plain) throw new Error("recorded run differs from the regular expression");

    push(3, ["Xong", "Done"], [`Trả về <b>“${answer}”</b>.`, `Return <b>“${answer}”</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Theo độ dài kết quả. Với k từ, riêng các đuôi a đã dài <b>k(k + 1) / 2</b>: <b>O(n + k²)</b>.", "It follows the result's length. With k words the tails alone take <b>k(k + 1) / 2</b>: <b>O(n + k²)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gom mảnh vào <b>danh sách rồi nối một lần</b>. Nhớ xét cả <b>nguyên âm viết hoa</b>.", "Collect pieces in <b>a list and join once</b>. Remember <b>capital vowels</b> too."]);
    return { words, parts, answer, steps };
  },

  draw(st, g, { words, parts }) {
    const { W } = g, n = words.length, a = Math.max(...words.map((w) => w.length)), b = Math.max(...parts.map((p) => p.join("").length)), extra = 80, cw = Math.min(14, (W - 12 - extra) / (a + b)), full = (a + b) * cw + extra, x0 = W / 2 - full / 2, h = Math.min(46, 400 / n), Y = (i) => 24 + i * h, size = (w, t) => Math.min(20, h * .46, (w - 5) / t.length * 1.7), xr = x0 + a * cw + 40, tones = ["g0", "g1", "g2", "g3"];
    words.forEach((w, i) => {
      const now = st.i === i, dim = st.i !== undefined && !now, ww = w.length * cw + 10, right = xr - 30, shut = parts[i][1] !== "";
      g.box("w" + i, right - ww / 2, Y(i), ww, h - 10, { t: w, size: size(ww, w), c: i < st.done ? shut ? "g1" : "g0" : "soft", fill: "pane", on: now, dim: dim && .6 });
      if (i >= st.done) return;
      g.line("a" + i, right + 5, Y(i), xr - 4, Y(i), { arrow: true, c: "soft", w: 2, dim: dim && .5 });
      let x = xr;
      parts[i].forEach((t, k) => { if (!t) return; const pw = t.length * cw + 9; g.box(`p${i}_${k}`, x + pw / 2, Y(i), pw, h - 10, { t, size: size(pw, t), c: tones[k], fill: "tint", dim: dim && .6, from: k < 2 ? [right - ww / 2, Y(i)] : undefined, r: 5 }); x += pw + 1; });
    });
    g.text("floor", 0, Y(n - 1) + h / 2 + 10, "");
  },
};
