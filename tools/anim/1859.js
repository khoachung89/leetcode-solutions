const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1859, Sorting the Sentence. Each word already carries its own place in its last digit, so drop it straight into that slot, with no comparing. Viewers play, pause, step or scrub, switch language, change speed and try random sentences of 2 to 5 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["is2 sentence4 This1 a3"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["Myself2 Me1 I4 and3"] },
    ex1: { name: ["Chỉ có một từ", "Only one word"], input: ["hello1"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const D = ["we", "go", "to", "the", "big", "old", "red", "Sun", "sea", "now", "I", "see", "a", "cat", "home"], k = r(2, 5), w = arr(k, (i) => D[r(0, 14)] + (i + 1)); for (let i = k - 1; i > 0; i--) { const j = r(0, i); [w[i], w[j]] = [w[j], w[i]]; } return [w.join(" ")];
  },
  code: [
    "words = s.split()",
    "result = [\"\"] * len(words)",
    "for w in words:",
    "    result[int(w[-1]) - 1] = w[:-1]",
    "return \" \".join(result)",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = s.split(" "), k = w.length, pos = w.map((t) => +t.at(-1) - 1), bare = w.map((t) => t.slice(0, -1)), plain = [...w].sort((a, b) => a.at(-1) - b.at(-1)).map((t) => t.slice(0, -1)).join(" "), alpha = [...w].sort((a, b) => (a < b ? -1 : 1)).map((t) => t.slice(0, -1)).join(" ");
    const res = Array(k).fill(""), o = { m: 0, i: -1 }; w.forEach((_, i) => { res[pos[i]] = bare[i]; }); const answer = res.join(" "); if (answer !== plain) throw new Error("recorded run differs from sorting");
    push(0, ["Câu bị xáo trộn", "A shuffled sentence"], ["Chữ số ở cuối mỗi từ cho biết từ đó <b>đứng thứ mấy</b> trong câu gốc, đếm từ 1.", "The digit at the end of each word tells its <b>place in the original sentence</b>, counted from 1."], o);
    push(0, ["Câu gốc", "The original sentence"], [`<b>${answer}</b>`, `<b>${answer}</b>`], { ...o, m: k });
    push(1, ["Sắp xếp các từ như bình thường?", "Just sort the words?"], alpha === plain ? ["Ở đây xếp theo chữ cái may mà đúng, nhưng thường thì sai: phải xếp theo <b>chữ số cuối</b>, không phải chữ đầu.", "Alphabetical order happens to be right here, but usually it is not: the <b>last digit</b> decides, not the first letter."] : [`Xếp theo chữ cái ra “<b>${alpha}</b>”, sai câu. Thứ quyết định là <b>chữ số cuối</b>, không phải chữ đầu.`, `Alphabetical order gives “<b>${alpha}</b>”, the wrong sentence. The <b>last digit</b> decides, not the first letter.`], o);
    push(1, ["Từ nào cũng tự khai chỗ của mình", "Every word names its own place"], ["Không cần so các từ với nhau. Có sẵn số chỗ thì <b>đặt thẳng vào ô đó</b>.", "There is no need to compare words. With the place already known, <b>put the word straight into that slot</b>."], o);
    push(2, [`Chuẩn bị ${k} ô trống`, `Prepare ${k} empty slot${es(k)}`], ["Có bao nhiêu từ thì có bấy nhiêu ô.", "There are as many slots as words."], { ...o, sl: 1, lines: [0, 1] });
    w.forEach((t, i) => push(2, [`${t}: vào ô ${pos[i] + 1}`, `${t}: goes to slot ${pos[i] + 1}`], [`Chữ số cuối là ${pos[i] + 1}. Bỏ chữ số đi, còn <b>${bare[i]}</b>.`, `The last digit is ${pos[i] + 1}. Drop it, leaving <b>${bare[i]}</b>.`], { m: i + 1, i, sl: 1, lines: [2, 3] }));
    end([`<b>${answer}</b>`, `<b>${answer}</b>`], ["Mỗi từ đặt một lần: <b>O(độ dài câu)</b>. Sắp xếp theo chữ số cũng đúng, chỉ là làm thừa việc.", "Each word is placed once: <b>O(sentence length)</b>. Sorting by the digit is also correct, just more work."], ["Khóa sắp xếp là các số <b>1 đến k, không trùng</b>? Khỏi cần sắp xếp: khóa chính là <b>chỉ số của ô</b>.", "Are the sort keys <b>1 to k with no repeats</b>? Skip the sort: the key itself is the <b>slot index</b>."], { ...o, m: k, sl: 1, lines: [4] });
    return { answer, steps, w, k, pos, bare };
  },

  draw(st, g, { w, k, pos, bare, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(110, (W - 8) / k), X = (i) => W / 2 + (i - (k - 1) / 2) * c, ya = y + 24, yb = y + 104, slots = st.sl || st.m, fit = (t) => Math.min(17, (c - 12) / t.length * 1.75);
    if (slots) for (let j = 0; j < k; j++) { g.box("s" + j, X(j), yb, c - 5, 40, { t: "", c: "line", dash: true, fill: "none", layer: 0 }); g.text("n" + j, X(j), yb + 32, String(j + 1), { size: 14, bold: true }); }
    w.forEach((t, i) => { const put = i < st.m, now = i === st.i; if (put) g.box("e" + i, X(i), ya, c - 5, 38, { t: "", c: "line", dash: true, fill: "none", layer: 0 }); g.box("w" + i, X(put ? pos[i] : i), put ? yb : ya, c - 7, 38, { t: put ? bare[i] : t, size: fit(put ? bare[i] : t), bold: true, c: now ? "g1" : put ? "g2" : "g0", fill: now ? "solid" : "tint", ink: now ? undefined : "ink" }); });
    y += slots ? 148 : 52;
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
