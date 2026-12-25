const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 383, Ransom Note. The letters of the magazine are counted into a stock, and the note takes them out one at a time until one runs short. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a letter counting visualizer.",
  limit: 80,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["hello", "ohellxyzl"] },
    short: { name: ["Thiếu một chữ", "One letter short"], input: ["aab", "abcd"] },
    size: { name: ["Báo quá ngắn", "Magazine too short"], input: ["zzz", "zz"] },
  },
  random() {
    const pick = (n) => Array.from({ length: n }, () => "abcd"[Math.floor(Math.random() * 4)]).join("");
    return [pick(2 + Math.floor(Math.random() * 3)), pick(4 + Math.floor(Math.random() * 5))];
  },
  code: [
    "if len(ransomNote) > len(magazine):",
    "    return False",
    "count = [0] * 26",
    "for ch in magazine:",
    "    count[ord(ch) - 97] += 1",
    "for ch in ransomNote:",
    "    count[ord(ch) - 97] -= 1",
    "    if count[ord(ch) - 97] < 0:",
    "        return False",
    "return True",
  ],

  record([note, mag]) {
    const letters = [...new Set(mag + note)].sort(), count = Object.fromEntries(letters.map((c) => [c, 0])), steps = [], times = (w, c) => w.split(c).length - 1, lack = letters.filter((c) => times(note, c) > times(mag, c)), plain = !lack.length;
    // used[k]: which letter of the magazine went to which letter of the note.
    const used = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, count: { ...count }, used: [...used], ...extra });

    push(0, ["Cắt chữ từ tạp chí để ghép lá thư", "Cut letters from a magazine for a note"], [`Có ghép được <b>${note}</b> từ các chữ của <b>${mag}</b> không? Mỗi chữ cắt ra <b>chỉ dùng một lần</b>.`, `Can <b>${note}</b> be put together from the letters of <b>${mag}</b>? Each letter is <b>used only once</b>.`]);
    push(0, plain ? ["Ở đây là được", "Here it can"] : ["Ở đây là không", "Here it cannot"], plain ? ["Chữ nào cũng <b>đủ số lượng</b>.", "There are <b>enough of every letter</b>."] : [`Chữ <b>${lack[0]}</b> cần ${times(note, lack[0])} mà chỉ có ${times(mag, lack[0])}.`, `The note needs ${times(note, lack[0])} <b>${lack[0]}</b> but only ${times(mag, lack[0])} ${times(mag, lack[0]) === 1 ? "is" : "are"} there.`]);
    push(1, ["Tìm từng chữ trong tạp chí?", "Search the magazine for each letter?"], ["Mỗi chữ của lá thư lại lục cả cuốn tạp chí: <b>O(n·m)</b>.", "Every letter of the note goes through the whole magazine: <b>O(n·m)</b>."]);
    push(1, ["Đếm kho chữ trước", "Take stock first"], ["Đếm mỗi chữ có bao nhiêu. Rồi mỗi chữ cần dùng thì <b>trừ đi một</b>. Âm là thiếu.", "Count how many there are of each letter. Then every letter used <b>takes one away</b>. Below zero means short."]);

    let answer = true, line = 9;
    if (note.length > mag.length) {
      answer = false;
      line = 1;
      push(2, ["Lá thư dài hơn tạp chí", "The note is longer than the magazine"], [`Cần ${note.length} chữ mà chỉ có ${mag.length}. <b>Chắc chắn thiếu.</b>`, `It needs ${note.length} letters and only ${mag.length} ${mag.length === 1 ? "is" : "are"} there. <b>Bound to fail.</b>`], { lines: [0, 1], over: true });
    } else {
      for (const c of mag) count[c]++;
      push(2, ["Đếm chữ trong tạp chí", "Count the magazine"], ["Đây là <b>kho chữ</b> ta có.", "This is <b>the stock</b> we have."], { stock: true, fill: true, lines: [0, 2, 3, 4] });
      for (let i = 0; i < note.length; i++) {
        const c = note[i];
        count[c]--;
        if (count[c] < 0) {
          answer = false;
          line = 8;
          push(2, [`Cần chữ ${c}: đã hết!`, `Need ${c}: none left!`], ["Kho tụt xuống dưới 0. <b>Không ghép được.</b>", "The stock drops below 0. <b>It cannot be done.</b>"], { stock: true, i, c, bad: true, lines: [5, 6, 7, 8] });
          break;
        }
        used.push([...mag].findIndex((x, k) => x === c && !used.includes(k)));
        push(2, [`Cần chữ ${c}: lấy một`, `Need ${c}: take one`], [`Còn <b>${count[c]}</b> chữ ${c} trong kho.`, `<b>${count[c]}</b> of ${c} left in stock.`], { stock: true, i, c, lines: [5, 6, 7] });
      }
    }
    if (answer !== plain) throw new Error("recorded run differs from comparing the counts");

    const end = { stock: note.length <= mag.length, end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [line] });
    push(3, ["Chi phí", "Cost"], ["Đọc mỗi chuỗi một lần: thời gian <b>O(n + m)</b>. Luôn chỉ 26 bộ đếm: bộ nhớ <b>O(1)</b>.", "Each string is read once: <b>O(n + m)</b> time. Always 26 counters: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khác bài đảo chữ (242): ở đây <b>thừa chữ thì không sao</b>, chỉ sợ thiếu. Nên chỉ cần canh chỗ xuống dưới 0.", "Unlike an anagram (242), <b>leftovers are fine</b> here; only shortage matters. So just watch for going below 0."], end);
    return { note, mag, letters, answer, steps };
  },

  draw(st, g, { note, mag, letters }) {
    const { W } = g, n = Math.max(note.length, mag.length, 4), pitch = Math.min(60, (W - 8) / n), c = Math.min(46, pitch - 4), row = (len) => (k) => W / 2 + (k - (len - 1) / 2) * pitch, N = row(note.length), M = row(mag.length), y0 = 22 + c / 2, y1 = y0 + c + 44;
    g.text("ln", W / 2, 10, ["lá thư", "the note"], { size: 14, c: "g0", bold: true });
    g.text("lm", W / 2, y1 - c / 2 - 12, ["tạp chí", "the magazine"], { size: 14, c: "g1", bold: true });
    [...note].forEach((ch, k) => { const now = st.i === k, ok = k < st.used.length; g.box("n" + k, N(k), y0, c, c, { t: ch, size: c * .5, c: now && st.bad ? "red" : ok ? "g2" : "g0", fill: ok || now ? "tint" : "pane", on: now }); });
    [...mag].forEach((ch, k) => { const at = st.used.indexOf(k), now = at >= 0 && at === st.i; g.box("m" + k, M(k), y1, c, c, { t: ch, size: c * .5, c: at >= 0 ? "g2" : "g1", fill: at >= 0 || st.fill ? "tint" : "pane", on: now, dim: at >= 0 && !now && .4 }); if (now) g.line("cut", M(k), y1 - c / 2 - 4, N(st.i), y0 + c / 2 + 6, { arrow: true, c: "g2", w: 3 }); });
    const m = letters.length, w = Math.min(58, (W - 6) / Math.max(4, m)), y = y1 + c / 2 + 40;
    if (st.stock) letters.forEach((ch, k) => {
      const x = W / 2 + (k - (m - 1) / 2) * w, v = st.count[ch], hot = st.c === ch;
      g.text("h" + ch, x, y - 6, ch, { size: 17, bold: true, c: hot ? "ink" : "soft" });
      g.box("c" + ch, x, y + 26, w - 5, 38, { t: String(v).replace("-", "−"), size: Math.min(20, w * .42), c: v < 0 ? "red" : v ? "g1" : "line", fill: v ? "tint" : "pane", on: hot || v < 0 });
    });
    g.text("floor", 0, y + 54, "");
  },
};
