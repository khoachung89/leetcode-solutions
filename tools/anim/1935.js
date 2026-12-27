const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1935, Maximum Number of Words You Can Type. A word can be typed exactly when none of its letters is broken; keep the broken letters in a set and stop at the first broken letter of each word. Viewers play, pause, step or scrub, switch language, change speed and try random sentences of 3 or 4 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["we like red cake", "ak"] },
    ex1: { name: ["Không từ nào gõ được", "No word can be typed"], input: ["leet code", "e"] },
    ex2: { name: ["Không phím nào hỏng", "No broken key"], input: ["good day", ""] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = ["cat", "blue", "sun", "tree", "go", "milk", "road", "fish", "map", "hello"], B = "aeioustrmk"; const S = new Set(); for (let i = r(1, 3); i > 0; i--) S.add(B[r(0, 9)]); return [arr(r(3, 4), () => L[r(0, 9)]).join(" "), [...S].join("")];
  },
  code: [
    "broken = set(brokenLetters)",
    "count = 0",
    "for word in text.split(\" \"):",
    "    if broken.isdisjoint(word):",
    "        count += 1",
    "return count",
  ],

  record([s, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Q = s.split(" "), n = Q.length, set = new Set(B), S = []; let c = 0; for (const w of Q) { let k = 0; while (k < w.length && !set.has(w[k])) k++; const ok = k === w.length; if (ok) c++; S.push({ w, k, ok, c }); }
    const answer = c, bad = n - c; if (Q.filter((w) => ![...B].some((b) => w.includes(b))).length !== answer) throw new Error("recorded run differs from checking every broken letter");
    const hits = [...B].map((b) => Q.filter((w) => w.includes(b)).length), H = hits.reduce((a, x) => a + x, 0), twice = Q.find((w) => [...B].filter((b) => w.includes(b)).length > 1), K = S.map((q) => q.ok), E = S.map((q) => q.k), goods = Q.filter((_, i) => K[i]).slice(0, 6).join(", ");
    push(0, ["Gõ được bao nhiêu từ?", "How many words can be typed?"], [B ? `Các phím <b>${[...B].join(", ")}</b> bị hỏng. Từ nào có chữ hỏng thì không gõ trọn được.` : "Lần này không phím nào hỏng. Từ nào có chữ hỏng thì mới không gõ được.", B ? `The key${es(B.length)} <b>${[...B].join(", ")}</b> ${B.length === 1 ? "is" : "are"} broken. A word with a broken letter cannot be typed in full.` : "This time no key is broken. Only a word with a broken letter cannot be typed."], { k: 0, i: -1 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer ? [`Gõ được: <b>${goods}</b>.`, `These can be typed: <b>${goods}</b>.`] : ["Từ nào cũng dính chữ hỏng.", "Every word contains a broken letter."], { k: n, i: -1 });
    push(1, H > bad ? [`Mỗi phím trừ một lượt: ${num(n)} − ${num(H)} = ${num(n - H)}, sai`, `Subtract per key: ${numE(n)} − ${numE(H)} = ${numE(n - H)}, wrong`] : ["Với mỗi chữ, dò lại cả danh sách hỏng?", "Scan the broken list for every letter?"], H > bad ? [`"${twice}" chứa <b>nhiều phím hỏng</b> nên bị trừ nhiều lần. Phải xét theo từng <b>từ</b>, không theo từng phím.`, `"${twice}" contains <b>several broken keys</b>, so it is subtracted more than once. Go word by <b>word</b>, not key by key.`] : ["Danh sách hỏng dài tới 26 chữ, nên mỗi chữ trong câu có thể tốn <b>26 lần so</b>.", "The broken list can hold 26 letters, so each letter of the sentence may cost <b>26 comparisons</b>."], { k: 0, i: -1, tw: H > bad ? 1 : 0 });
    push(1, ["Hỏi từng chữ: có trong tập hỏng không?", "Ask each letter: is it in the broken set?"], ["Bỏ các phím hỏng vào một <b>tập hợp</b> để trả lời ngay. Gặp chữ hỏng đầu tiên là bỏ cả từ, <b>khỏi đọc tiếp</b>.", "Put the broken keys in a <b>set</b> for an instant answer. At the first broken letter, drop the word and <b>read no further</b>."], { k: 0, i: -1 });
    push(2, ["Lập tập phím hỏng", "Build the set of broken keys"], [B ? `Có ${num(B.length)} phím trong tập. Số từ gõ được: 0.` : "Tập rỗng. Số từ gõ được: 0.", B ? `The set holds ${numE(B.length)} key${es(B.length)}. Words typed: 0.` : "The set is empty. Words typed: 0."], { k: 0, i: -1, cnt: 0, lines: [0, 1] });
    S.forEach((q, i) => push(2, q.ok ? [`"${q.w}": gõ được`, `"${q.w}": can be typed`] : [`"${q.w}": hỏng ở chữ ${q.w[q.k]}`, `"${q.w}": stuck at ${q.w[q.k]}`], q.ok ? [`Không chữ nào nằm trong tập hỏng. Đếm được <b>${num(q.c)}</b>.`, `No letter is in the broken set. The count is <b>${numE(q.c)}</b>.`] : [`Bỏ từ này${q.k + 1 < q.w.length ? ", không cần đọc các chữ còn lại" : ""}. Vẫn là ${num(q.c)}.`, `Drop the word${q.k + 1 < q.w.length ? " without reading the rest" : ""}. The count stays ${numE(q.c)}.`], { k: i + 1, i, cnt: q.c, lines: q.ok ? [2, 3, 4] : [2, 3] }));
    end([`Gõ được <b>${num(answer)}</b> trong ${num(n)} từ.`, `<b>${numE(answer)}</b> of the ${numE(n)} word${es(n)} can be typed.`], ["Mỗi chữ hỏi tập hợp một lần: <b>O(độ dài câu)</b>. Tập có tối đa 26 chữ.", "Each letter asks the set once: <b>O(length of the text)</b>. The set holds at most 26 letters."], ["Câu hỏi <b>\"có thuộc nhóm này không?\"</b> lặp đi lặp lại thì dùng <b>tập hợp</b>.", "When you keep asking <b>\"is it in this group?\"</b>, use a <b>set</b>."], { k: n, i: -1, lines: [5] });
    return { answer, steps, Q, B, K, E, as: num(answer) };
  },

  draw(st, g, { Q, B, K, E, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("l1", B ? ["phím hỏng", "broken keys"] : ["không phím nào hỏng", "no broken keys"], { size: 13.5 }); if (B) chips("b", [...B], (v) => "red#", { min: 34 }); else y += 6;
    y += 4; note("l2", ["các từ trong câu", "words of the text"], { size: 13.5 }); const c = 27, rows = [[]]; let x = 0; Q.forEach((w, i) => { const l = w.length * c; if (x && x + l > W - 12) { rows.push([]); x = 0; } rows.at(-1).push(i); x += l + 20; });
    rows.forEach((o) => { let a = W / 2 - o.reduce((t, i) => t + Q[i].length * c + 20, -20) / 2; const yy = y + 20; for (const i of o) { [...Q[i]].forEach((v, j) => { const dead = B.includes(v), full = i < st.k; g.box("w" + i + "_" + j, a + (j + .5) * c, yy, c - 3, 34, { t: v, size: 17, bold: true, r: 5, ...look(st.tw ? (dead ? "red#" : "g0") : full ? (K[i] ? "g2#" : j === E[i] ? "red#" : j < E[i] ? "g0" : "line-") : "g0") }); }); if (i === st.i) g.line("u", a + 2, yy + 24, a + Q[i].length * c - 2, yy + 24, { c: K[i] ? "g2" : "red", w: 3.5 }); a += Q[i].length * c + 20; } y += 50; });
    note("cn", st.cnt === undefined ? [" ", " "] : [`gõ được: ${st.cnt}`, `typed: ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
