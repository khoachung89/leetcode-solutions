const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1455, Check If a Word Occurs As a Prefix of Any Word in a Sentence. A prefix must match from the first letter of a word, so only the starts of words are tested, left to right, and the first match is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random sentences of 3 to 5 words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["the cab is absent today", "ab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["i love eating burger", "burg"] },
    ex1: { name: ["Không có từ nào", "No such word"], input: ["i am tired", "you"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const V = ["cat", "act", "tac", "cab", "back", "abc", "bat", "tab", "at", "ta"]; return [arr(r(3, 5), () => V[r(0, 9)]).join(" "), ["ca", "ab", "ba", "ta", "a", "cat"][r(0, 5)]];
  },
  code: [
    "for i, word in enumerate(sentence.split(\" \"), 1):",
    "    if word.startswith(searchWord):",
    "        return i",
    "return -1",
  ],

  record([s, q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = s.split(" "), n = w.length, k = w.findIndex((x) => x.startsWith(q)), answer = k < 0 ? -1 : k + 1, toy = n <= 8 && s.length <= 48;
    { const p = (" " + s).indexOf(" " + q), a = p < 0 ? -1 : (" " + s).slice(0, p + 1).split(" ").length - 1; if (a !== answer) throw new Error("differs from searching for a space and the word"); }
    const f = w.findIndex((x) => x.includes(q)), bad = f >= 0 && f !== k, same = (a, b) => { let i = 0; while (i < b.length && a[i] === b[i]) i++; return i; };
    push(0, [`Từ nào bắt đầu bằng “${q}”?`, `Which word starts with “${q}”?`], ["Trả về <b>số thứ tự</b> của từ đầu tiên như vậy, đếm từ 1. Không có thì trả về −1.", "Return the <b>position</b> of the first such word, counting from 1. If there is none, return −1."]);
    push(0, k < 0 ? ["Không có từ nào: −1", "There is none: −1"] : [`Từ thứ ${num(answer)}: “${w[k]}”`, `Word ${numE(answer)}: “${w[k]}”`], k < 0 ? ["Không từ nào mở đầu như vậy.", "No word begins that way."] : ["Khớp ngay từ <b>chữ đầu tiên</b> của từ.", "It matches from the <b>very first letter</b>."], k < 0 ? {} : { now: k, m: q.length });
    push(1, [`Tìm “${q}” ở bất kỳ đâu trong câu?`, `Look for “${q}” anywhere in the sentence?`], bad ? [`Gặp ngay trong “${w[f]}”, từ thứ <b>${num(f + 1)}</b>. Nhưng nó nằm <b>giữa từ</b>, không phải ở đầu. Sai.`, `It turns up in “${w[f]}”, word <b>${numE(f + 1)}</b>. But it sits <b>inside the word</b>, not at the start. Wrong.`] : ["Ở đây không sao, nhưng “ab” cũng nằm trong “cab”, mà “cab” <b>không bắt đầu</b> bằng “ab”.", "It does no harm here, but “ab” is also inside “cab”, and “cab” does <b>not start</b> with “ab”."], bad ? { now: f, bad: w[f].indexOf(q) } : {});
    push(1, ["Chỉ so ở đầu mỗi từ", "Compare only at the start of a word"], ["Tách câu theo dấu cách, hỏi từng từ từ trái sang. Từ đầu tiên khớp là đáp án.", "Split at the spaces and ask each word from the left. The first match is the answer."]);
    if (toy) w.slice(0, k < 0 ? n : k + 1).forEach((x, i) => { const m = same(x, q), ok = m === q.length; push(2, ok ? [`“${x}” bắt đầu bằng “${q}”`, `“${x}” starts with “${q}”`] : [`“${x}” không khớp`, `“${x}” does not match`], ok ? [`Dừng ở đây, trả về <b>${num(i + 1)}</b>.`, `Stop here and return <b>${numE(i + 1)}</b>.`] : m === x.length ? [`Từ này ngắn hơn “${q}”, nên không thể bắt đầu bằng nó.`, `The word is shorter than “${q}”, so it cannot start with it.`] : [`Chữ thứ ${num(m + 1)}: “${x[m]}” khác “${q[m]}”.`, `Letter ${numE(m + 1)}: “${x[m]}” is not “${q[m]}”.`], { now: i, m, off: ok ? undefined : m, lines: ok ? [0, 1, 2] : [0, 1] }); });
    else push(2, ["Hỏi từng từ", "Ask each word"], [`${num(n)} từ.`, `${numE(n)} words.`], { lines: [0, 1, 2] });
    if (toy && k < 0) push(2, ["Hết từ mà không khớp", "No word is left"], ["Trả về −1.", "Return −1."], { lines: [3] });
    end(k < 0 ? ["Không có từ nào: <b>−1</b>.", "There is none: <b>−1</b>."] : [`Từ thứ <b>${num(answer)}</b>.`, `Word <b>${numE(answer)}</b>.`], ["Mỗi chữ trong câu xem tối đa một lần: <b>O(n)</b>.", "Each letter is looked at once at most: <b>O(n)</b>."], ["Phân biệt <b>nằm trong</b> với <b>nằm ở đầu</b>. Có rất nhiều từ khóa để hỏi thì dùng cây tiền tố như bài 208.", "Tell <b>inside</b> from <b>at the start</b>. With very many words to ask about, use a trie as in problem 208."], k < 0 ? {} : { now: k, m: q.length });
    return { answer, steps, w, q, toy };
  },

  draw(st, g, { w, q, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(câu dài, không vẽ)", "(sentence too long to draw)"]); else {
      chips("w", w.map((x, i) => i + 1 + ". " + x), (v, i) => (st.now === undefined ? "g0" : i === st.now ? (st.bad !== undefined || st.off !== undefined ? "g1#" : "g2#") : i < st.now ? "line" : "g0"), { size: 14, h: 28 });
      y += 14;
      const x = st.now === undefined ? null : w[st.now], L = Math.max(...w.map((v) => v.length), q.length), c = Math.min(38, (W - 20) / L), sh = st.bad || 0, X = (i) => W / 2 + (i - (L - 1) / 2) * c;
      if (x) { [...x].forEach((ch, i) => g.box("l" + i, X(i), y + 18, c - 5, 34, { t: ch, size: 17, bold: true, r: 6, ...look(st.bad !== undefined ? (i >= sh && i < sh + q.length ? "red" : "g0") : i < st.m ? "g2" : i === st.off ? "red" : "g0") })); }
      [...q].forEach((ch, i) => g.box("q" + i, X(i + sh), y + 60, c - 5, 34, { t: ch, size: 17, bold: true, r: 6, ...look("g3") }));
      y += 82; note("k", ["tím: từ cần tìm", "purple: the word to find"], { size: 13 });
    }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
