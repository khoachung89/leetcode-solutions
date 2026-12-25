const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 14, Longest Common Prefix. The words are stacked in rows and compared one column at a time until a column disagrees. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a string algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["flower", "flow", "flight"]] },
    short: { name: ["Một từ hết sớm", "A word runs out"], input: [["internet", "inter", "interval"]] },
    none: { name: ["Không có gì chung", "Nothing in common"], input: [["dog", "racecar", "car"]] },
  },
  random() {
    const pick = () => "abc"[Math.floor(Math.random() * 3)], word = (k) => Array.from({ length: k }, pick).join(""), head = word(Math.floor(Math.random() * 5));
    return [Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => head + word(1 + Math.floor(Math.random() * 3)))];
  },
  code: [
    "first = strs[0]",
    "for i, ch in enumerate(first):",
    "    for word in strs[1:]:",
    "        if i == len(word) or word[i] != ch:",
    "            return first[:i]",
    "return first",
  ],

  record([words]) {
    const steps = [], n = words.length, first = words[0], push = (part, title, text, extra = {}) => steps.push({ part, title, text, good: 0, ...extra }), quote = (s) => s ? `“${s}”` : "\"\"";
    let plain = Math.min(...words.map((w) => w.length));
    while (!words.every((w) => w.slice(0, plain) === first.slice(0, plain))) plain--;
    const P = first.slice(0, plain), letters = words.reduce((a, w) => a + w.length, 0);

    push(0, ["Phần đầu chung dài nhất", "The longest shared beginning"], [`Có ${n} từ. Tìm <b>đoạn đầu dài nhất</b> mà từ nào cũng có.`, `There ${n === 1 ? "is 1 word" : `are ${n} words`}. Find the <b>longest beginning</b> that every word shares.`]);
    push(0, P ? [`Ở đây là ${quote(P)}`, `Here it is ${quote(P)}`] : ["Ở đây không có", "Here there is none"], P ? [`${n === 1 ? "Chỉ có một từ nên cả từ là đáp án" : `Mọi từ đều bắt đầu bằng <b>${P}</b>`}.`, `${n === 1 ? "With a single word, the whole word is the answer" : `Every word starts with <b>${P}</b>`}.`] : ["Các từ khác nhau ngay từ chữ đầu, nên đáp án là <b>chuỗi rỗng</b>.", "The words differ from the very first letter, so the answer is <b>an empty string</b>."], { good: plain });
    push(1, ["Thử từng độ dài rồi so lại từ đầu?", "Try each length and compare again?"], ["Đoạn đầu dài 1, rồi 2, rồi 3… Mỗi lần lại <b>so lại những chữ đã so</b>. Lãng phí.", "Length 1, then 2, then 3… Each time <b>the same letters are compared again</b>. Wasteful."]);
    push(1, ["Xếp các từ thành hàng, đọc theo cột", "Stack the words and read down"], ["Một cột <b>giống hệt nhau</b> thì đoạn chung dài thêm 1. Gặp cột đầu tiên có chỗ khác thì <b>dừng luôn</b>.", "If a column is <b>all the same</b>, the prefix grows by 1. At the first column that differs, <b>stop</b>."], { column: 0 });

    let answer = first;
    push(2, ["Lấy từ đầu tiên làm mẫu", "Use the first word as the model"], first ? [`Đáp án không thể dài hơn <b>${first}</b>, nên chỉ cần xét các cột của nó.`, `The answer cannot be longer than <b>${first}</b>, so only its columns matter.`] : ["Từ đầu tiên rỗng nên không có cột nào để xét.", "The first word is empty, so there is no column to check."], { model: true, lines: [0] });
    for (let i = 0; i < first.length; i++) {
      const bad = words.findIndex((w) => i >= w.length || w[i] !== first[i]);
      if (bad < 0) {
        push(2, [`Cột ${i + 1}: toàn chữ ${first[i]}`, `Column ${i + 1}: all ${first[i]}`], [`Mọi từ đều có <b>${first[i]}</b> ở đây. Đoạn chung giờ là <b>${first.slice(0, i + 1)}</b>.`, `Every word has <b>${first[i]}</b> here. The prefix is now <b>${first.slice(0, i + 1)}</b>.`], { good: i + 1, column: i, lines: [1, 2, 3] });
        continue;
      }
      answer = first.slice(0, i);
      push(2, i >= words[bad].length ? [`Cột ${i + 1}: từ ${bad + 1} đã hết`, `Column ${i + 1}: word ${bad + 1} has ended`] : [`Cột ${i + 1}: ${first[i]} khác ${words[bad][i]}`, `Column ${i + 1}: ${first[i]} is not ${words[bad][i]}`], i >= words[bad].length ? [`<b>${words[bad] || '""'}</b> không còn chữ nào ở cột này. <b>Dừng.</b>`, `<b>${words[bad] || '""'}</b> has no letter in this column. <b>Stop.</b>`] : [`Từ ${bad + 1} lệch với mẫu. <b>Dừng</b>, không cần xem các cột sau.`, `Word ${bad + 1} breaks from the model. <b>Stop</b>; later columns do not matter.`], { good: i, column: i, bad, lines: [1, 2, 3, 4] });
      break;
    }
    if (answer !== P) throw new Error("recorded run differs from trying every length");

    const end = { good: plain, end: true };
    push(3, ["Xong", "Done"], P ? [`Đáp án là <b>${P}</b>, dài ${plain} chữ.`, `The answer is <b>${P}</b>, ${plain} letter${plain === 1 ? "" : "s"} long.`] : ["Đáp án là <b>chuỗi rỗng</b>.", "The answer is <b>an empty string</b>."], { ...end, lines: answer === first ? [5] : [4] });
    push(3, ["Chi phí", "Cost"], [`Xấu nhất phải xem mọi chữ một lần: thời gian <b>O(tổng số chữ)</b>, ở đây tối đa ${letters}. Bộ nhớ thêm <b>O(1)</b>.`, `At worst every letter is seen once: <b>O(total letters)</b> time, at most ${letters} here. Extra memory is <b>O(1)</b>.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["So sánh nhiều dãy cùng lúc? Hãy <b>xếp thẳng hàng và đi theo cột</b>. Chỗ lệch đầu tiên cho ta đáp án ngay.", "Comparing several sequences? <b>Line them up and go column by column</b>. The first mismatch gives the answer right away."], end);
    return { words, answer, steps };
  },

  draw(st, g, { words }) {
    const { W } = g, long = Math.max(1, ...words.map((w) => w.length)), pitch = Math.min(58, (W - 8) / long), c = Math.min(48, pitch - 5), row = Math.min(58, c + 12), top = 44, X = (k) => W / 2 + (k - (long - 1) / 2) * pitch, Y = (r) => top + r * row;
    words.forEach((w, r) => {
      if (!w) g.text("none" + r, X(0), Y(r), ["(rỗng)", "(empty)"], { a: "start", size: 15 });
      [...w].forEach((ch, k) => {
        const good = k < st.good, now = st.column === k, wrong = now && st.bad === r, col = wrong ? "red" : good ? "g2" : now || st.model && r === 0 ? "g0" : "line";
        g.box(`c${r}-${k}`, X(k), Y(r), c, c, { t: ch, size: c * .52, c: col, fill: good || wrong || now ? "tint" : "pane", on: now || st.model && r === 0, pop: wrong, dim: (st.end || st.bad !== undefined) && k >= st.good && !now && .4 });
      });
      if (st.bad === r && st.column >= w.length) g.box("gap", X(st.column), Y(r), c, c, { t: "?", size: c * .5, c: "red", dash: true, on: true, fill: "none" });
    });
    if (st.column !== undefined) g.box("col", X(st.column), Y((words.length - 1) / 2), pitch + 2, words.length * row + 6, { layer: 0, fill: "none", c: st.bad === undefined ? "g0" : "red", on: true, r: 10 });
    g.text("floor", 0, Y(words.length - 1) + c / 2 + 10, "");
  },
};
