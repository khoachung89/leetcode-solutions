const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 804, Unique Morse Code Words. Each word becomes one run of dots and dashes, and a set keeps the different runs. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a Morse code visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["gin", "zen", "gig", "msg"]] },
    tiny: { name: ["Ba từ ngắn", "Three short words"], input: [["ee", "i", "a"]] },
    same: { name: ["Từ lặp lại", "Repeated words"], input: [["a", "a", "a"]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(3) }, () => Array.from({ length: 1 + f(3) }, () => "eitanms"[f(7)]).join(""))]; },
  code: [
    "codes = set()",
    "for w in words:",
    "    code = \"\".join(MORSE[ord(ch) - ord(\"a\")] for ch in w)",
    "    codes.add(code)",
    "return len(codes)",
  ],

  record([words]) {
    const M = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."], steps = [], show = (c) => `<b>${c.replace(/\./g, "•").replace(/-/g, "–").split("").join(" ")}</b>`;
    const codes = words.map((w) => [...w].map((c) => M[c.charCodeAt(0) - 97]).join(""));
    // Reference answer: count codes that did not occur earlier in the list.
    const plain = codes.filter((c, i) => codes.indexOf(c) === i).length, seen = [];
    const group = codes.map((c) => [...new Set(codes)].indexOf(c)), twin = codes.findIndex((c, i) => words.some((w, j) => codes[j] === c && w !== words[i]));
    let done = 0;
    const calc = () => [{ c: "g2", t: [`mã khác nhau <strong>${seen.length}</strong>`, `different codes <strong>${seen.length}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, ...extra });

    push(0, ["Có bao nhiêu mã Morse khác nhau?", "How many different Morse codes?"], ["Mỗi chữ cái có mã riêng gồm chấm và gạch. Mã của một từ là <b>các mã chữ viết liền nhau</b>.", "Each letter has its own dots and dashes. A word's code is <b>its letters' codes joined together</b>."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`${words.length} từ cho ra ${plain} mã.`, `${words.length} word${words.length === 1 ? " gives" : "s give"} ${plain} code${plain === 1 ? "" : "s"}.`], { done: words.length });
    push(1, ["Đếm số từ khác nhau?", "Count the different words?"], twin < 0 ? ["Không chắc đúng: hai từ khác nhau <b>vẫn có thể trùng mã</b>, như “gin” và “zen”.", "Not safe: two different words <b>may share a code</b>, like “gin” and “zen”."] : [`Sai: “${words[twin]}” và “${words[codes.findIndex((c, j) => c === codes[twin] && words[j] !== words[twin])]}” khác nhau mà <b>trùng mã</b>.`, `Wrong: “${words[twin]}” and “${words[codes.findIndex((c, j) => c === codes[twin] && words[j] !== words[twin])]}” differ but <b>share a code</b>.`], { done: words.length });
    push(1, ["Bỏ từng mã vào tập hợp", "Put every code in a set"], ["Tập hợp <b>tự bỏ qua</b> những mã đã có. Cuối cùng chỉ cần đếm xem nó có mấy phần tử.", "A set <b>ignores</b> what it already holds. At the end, count its members."]);

    push(2, ["Tập hợp còn trống", "The set is empty"], ["Dịch từng từ.", "Translate the words one by one."], { calc: calc(), lines: [0] });
    words.forEach((w, i) => { const old = seen.includes(codes[i]), twinAt = codes.indexOf(codes[i]); if (!old) seen.push(codes[i]); done = i + 1; push(2, old ? [`“${w}”: đã có mã này`, `“${w}”: code already there`] : [`“${w}”: mã mới`, `“${w}”: a new code`], old ? [`${show(codes[i])}, giống hệt “${words[twinAt]}”. Tập hợp không đổi.`, `${show(codes[i])}, the same as “${words[twinAt]}”. The set stays the same.`] : [`${show(codes[i])}. Cho vào tập hợp.`, `${show(codes[i])}. Put it in the set.`], { i, twin: old ? twinAt : undefined, calc: calc(), lines: [1, 2, 3] }); });
    if (seen.length !== plain) throw new Error("recorded run differs from counting first occurrences");

    push(3, ["Xong", "Done"], [`Trả về <b>${plain}</b>.`, `Return <b>${plain}</b>.`], { lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ dịch một lần: thời gian và bộ nhớ đều <b>O(tổng số chữ)</b>.", "Each letter is translated once: time and memory are both <b>O(total letters)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đổi mỗi thứ sang <b>một dạng chung</b> rồi bỏ vào tập hợp: hai thứ “giống nhau” sẽ trùng dạng. Bài 49 cũng dùng cách này.", "Turn each thing into <b>one common form</b> and use a set: things that are “the same” get the same form. 49 does this too."]);
    return { words, codes, group, answer: plain, steps };
  },

  draw(st, g, { words, codes, group }) {
    const { W } = g, m = words.length, tones = ["g0", "g1", "g2", "g3", "g4"], len = Math.max(...words.map((w) => w.length)), ww = Math.max(56, Math.min(130, len * 11 + 18)), units = (c) => [...c].reduce((t, x) => t + (x === "-" ? 4 : 2), 0), most = Math.max(...codes.map(units)), u = Math.min(9, (W - ww - 66) / most), full = ww + 16 + most * u + 44, x0 = Math.max(6, W / 2 - full / 2), h = Math.min(46, 400 / m), Y = (i) => 28 + i * h;
    words.forEach((w, i) => {
      const seen = i < st.done, c = seen ? tones[group[i] % 5] : "soft", now = st.i === i || st.twin === i, dim = st.i !== undefined && !now;
      g.box("w" + i, x0 + ww / 2, Y(i), ww, h - 10, { t: w, size: Math.min(19, h * .45, (ww - 10) / w.length * 1.7), c, fill: seen ? "tint" : "pane", on: now, dim: dim && .6 });
      if (!seen) return;
      let x = x0 + ww + 16;
      [...codes[i]].forEach((k, j) => { const wide = k === "-" ? 3 : 1; g.box(`m${i}_${j}`, x + wide * u / 2, Y(i), wide * u, Math.min(9, Math.max(5, u)), { t: "", c, fill: "solid", r: 5, dim: dim && .5 }); x += (wide + 1) * u; });
      g.text("g" + i, x0 + ww + 16 + most * u + 20, Y(i), `#${group[i] + 1}`, { size: 16, bold: true, c, dim: dim && .6 });
    });
    g.text("floor", 0, Y(m - 1) + h / 2 + 10, "");
  },
};
