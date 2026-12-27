const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2255, Count Prefixes of a Given String. A word counts when it matches the beginning of s letter by letter, so line it up with the start of s and compare; a repeated word counts every time. Viewers play, pause, step or scrub, switch language, change speed and try random words over two or three letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["a", "b", "ab", "bc", "abcd", "abc"], "abc"] },
    ex1: { name: ["Từ lặp lại", "Repeated words"], input: [["a", "a", "aa", "ab"], "aa"] },
    ex2: { name: ["Không từ nào", "No word"], input: [["b", "ba", "aba"], "abb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (n) => arr(n, () => "abc"[Math.min(2, r(0, 3))]).join(""), s = w(r(3, 5)); return [arr(r(4, 6), () => (r(0, 1) ? s.slice(0, r(1, s.length)) : w(r(1, 4)))), s];
  },
  code: [
    "count = 0",
    "for w in words:",
    "    if s.startswith(w):",
    "        count += 1",
    "return count",
  ],

  record([A, s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, Q = A.map((w) => { let j = 0; while (j < w.length && j < s.length && w[j] === s[j]) j++; return { w, j, ok: j === w.length, long: j === s.length && w.length > s.length }; }), answer = Q.filter((q) => q.ok).length, inside = A.filter((w) => s.includes(w)).length;
    if (answer !== A.filter((w) => s.indexOf(w) === 0).length) throw new Error("differs from indexOf");
    const hit = Q.filter((q) => q.ok).map((q) => q.w), odd = Q.find((q) => !q.ok && s.includes(q.w));
    push(0, [`Bao nhiêu từ là phần đầu của “${s}”?`, `How many words are the start of “${s}”?`], ["Từ được tính khi nó khớp với <b>những chữ đầu tiên</b> của chuỗi. Từ lặp lại thì tính từng lần.", "A word counts when it matches <b>the first letters</b> of the string. A repeated word counts every time."], { i: -1, f: 0 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer ? [`Đó là <b>${hit.join(", ")}</b>.`, `${answer === 1 ? "It is" : "They are"} <b>${hit.join(", ")}</b>.`] : ["Không từ nào khớp với phần đầu.", "No word matches the start."], { i: -1, f: n });
    push(1, ["Chỉ cần nằm trong chuỗi là được?", "Is being inside the string enough?"], odd ? [`Đếm kiểu đó ra <b>${inside}</b>, không phải ${answer}. Chẳng hạn “${odd.w}” có trong “${s}” nhưng <b>không nằm ở đầu</b>.`, `Counting that way gives <b>${inside}</b>, not ${answer}. For example, “${odd.w}” is inside “${s}” but <b>not at the start</b>.`] : [`Ở đây tình cờ cũng ra ${answer}. Nhưng một từ có thể nằm <b>giữa</b> chuỗi mà không ở đầu.`, `Here it also happens to give ${answer}. But a word may sit in the <b>middle</b> of the string, not at the start.`], { i: -1, f: 0, inn: 1 });
    push(1, ["Đặt thẳng mép trái rồi so từng chữ", "Line up the left edges and compare"], ["Gặp chữ khác nhau là <b>loại</b>. Từ dài hơn chuỗi cũng bị loại.", "The first letter that differs <b>rules the word out</b>. So does being longer than the string."], { i: -1, f: 0, lines: [0] });
    let c = 0; Q.forEach((q, i) => { if (q.ok) c++; push(2, q.ok ? [`“${q.w}” khớp: đếm được ${c}`, `“${q.w}” matches: count ${c}`] : q.long ? [`“${q.w}” dài hơn chuỗi: loại`, `“${q.w}” is longer than the string: no`] : [`“${q.w}” không khớp: loại`, `“${q.w}” does not match: no`], q.ok ? [q.w.length === 1 ? "Chữ duy nhất của nó trùng với chữ đầu." : `Cả ${q.w.length} chữ đều trùng.`, q.w.length === 1 ? "Its only letter matches the first one." : `All ${q.w.length} letters match.`] : q.long ? [`Chuỗi chỉ có ${s.length} chữ, không còn gì để so với “${q.w[q.j]}”.`, `The string has only ${s.length} letter${es(s.length)}, so nothing is left to compare with “${q.w[q.j]}”.`] : [`Chữ thứ ${q.j + 1}: từ có “${q.w[q.j]}”, chuỗi có “${s[q.j]}”.`, `Letter ${q.j + 1}: the word has “${q.w[q.j]}”, the string has “${s[q.j]}”.`], { i, f: i + 1, c, lines: q.ok ? [1, 2, 3] : [1, 2] }); });
    end([`<b>${answer}</b> từ là phần đầu của “${s}”.`, `<b>${answer}</b> word${es(answer)} ${answer === 1 ? "matches" : "match"} the start of “${s}”.`], ["Mỗi từ so nhiều nhất bằng độ dài chuỗi: <b>O(n · m)</b>, với n từ và chuỗi dài m.", "Each word takes at most as many steps as the string is long: <b>O(n · m)</b> for n words and a string of length m."], ["Tiền tố nghĩa là <b>khớp từ chữ đầu tiên</b>, khác với “có chứa”. Nếu phải hỏi với rất nhiều chuỗi, hãy dựng cây tiền tố (bài 208).", "A prefix must <b>match from the very first letter</b>, unlike “contains”. For very many strings, build a trie (problem 208)."], { i: -1, f: n, c: answer, lines: [4] });
    return { answer, steps, A, s, Q };
  },

  draw(st, g, { A, s, Q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const S = [...s], q = Q[st.i], m = Math.max(s.length, ...A.map((w) => w.length)), c = Math.min(46, (W - 90) / m), x0 = W / 2 - (m * c) / 2 + 28, X = (j) => x0 + (j + .5) * c, bx = (k, j, Y, t, l) => g.box(k, X(j), Y, c - 5, 38, { t, size: 19, bold: true, r: 7, ...look(l) });
    g.text("ls", x0 - 10, y + 20, g.t(["chuỗi", "string"]), { size: 13.5, a: "end" });
    S.forEach((v, j) => bx("s" + j, j, y + 20, v, q && j < q.j ? "g2" : q && j === q.j && !q.ok ? "red" : "g0")); y += 48;
    if (st.i >= 0) { g.text("lw", x0 - 10, y + 20, g.t(["từ", "word"]), { size: 13.5, a: "end" }); [...q.w].forEach((v, j) => bx("w" + st.i + "_" + j, j, y + 20, v, j < q.j ? "g2#" : j === q.j ? "red#" : "line")); }
    if (st.i >= 0 || st.c === undefined) y += st.i >= 0 ? 52 : 4; else y += 4;
    note("h", ["danh sách từ", "the list of words"], { size: 13.5 });
    chips("c", A, (v, i) => (st.inn ? (s.includes(v) ? (Q[i].ok ? "g2" : "red#") : "line") : i === st.i ? (Q[i].ok ? "g2#!" : "red#!") : i < st.f ? (Q[i].ok ? "g2#" : "red") : "line"), { size: 16, min: 40 });
    if (st.inn) note("lg", ["đỏ: có trong chuỗi nhưng không ở đầu", "red: inside the string, but not at the start"], { size: 13 });
    if (st.c !== undefined && !st.done) note("cn", [`đếm được: ${st.c}`, `count: ${st.c}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
