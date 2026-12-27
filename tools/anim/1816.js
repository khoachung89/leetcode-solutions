const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1816, Truncate Sentence. Words are separated by exactly one space, so the first k words end right before the k-th space; count spaces and cut there. Viewers play, pause, step or scrub, switch language, change speed and try random sentences of 2 to 6 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["We like to eat hot noodles at night", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["Hello how are you Contestant", 4] },
    ex1: { name: ["Lấy hết mọi từ", "Keep every word"], input: ["not a tanuki", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["cat", "Red", "sun", "a", "blue", "to", "River", "go", "tea", "Moon", "is", "we"], n = r(2, 6), L = arr(n, () => w[r(0, w.length - 1)]); return [L.join(" "), r(1, n)];
  },
  code: [
    "for i, ch in enumerate(s):",
    "    if ch == \" \":",
    "        k -= 1",
    "        if k == 0:",
    "            return s[:i]",
    "return s",
  ],

  record([s, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const words = s.split(" "), n = s.length, m = words.length, S = []; let left = k, cut = n, from = 0;
    for (let i = 0; i < n; i++) if (s[i] === " ") { left--; S.push({ i, from, left, w: s.slice(from, i), c: k - left }); from = i + 1; if (left === 0) { cut = i; break; } }
    const whole = cut === n, answer = s.slice(0, cut), plain = words.slice(0, k).join(" "); if (answer !== plain) throw new Error("recorded run differs from split and join");
    const ord = (x) => x + (x % 100 > 10 && x % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][x % 10] || "th"), gap = m - 1;
    push(0, [k === 1 ? "Giữ lại từ đầu tiên" : `Giữ lại ${k} từ đầu tiên`, k === 1 ? "Keep the first word" : `Keep the first ${k} words`], ["Các từ cách nhau <b>đúng một</b> dấu cách, đầu và cuối câu không có dấu cách thừa. Dấu cách được vẽ là một chấm.", "Words are separated by <b>exactly one</b> space, with none at either end. A space is drawn as a dot."]);
    push(0, [`Kết quả: “${answer}”`, `The result: “${answer}”`], whole ? [`Câu có đúng ${m} từ nên giữ <b>nguyên cả câu</b>.`, `The sentence has exactly ${m} word${es(m)}, so <b>all of it</b> stays.`] : ["Đó luôn là một <b>đoạn đầu</b> của câu, và không kèm dấu cách ở cuối.", "It is always a <b>beginning part</b> of the sentence, with no space at its end."], { cut, show: 1 });
    push(1, ["Tách hết ra thành từng từ?", "Split it all into words?"], [`Tách ra <b>${m}</b> từ, lấy ${k} từ rồi ghép lại. ` + (m > k ? `${m - k} từ còn lại được đọc và chép ra <b>vô ích</b>. Câu dài 500 ký tự có thể có tới 250 từ.` : "Ở đây dùng hết các từ, nhưng vẫn phải chép ra rồi ghép lại đúng như cũ."), `That makes <b>${m}</b> word${es(m)}; take ${k} and join ${k === 1 ? "it" : "them"} again. ` + (m > k ? `The other ${m - k} ${m - k === 1 ? "is" : "are"} read and copied <b>for nothing</b>. A sentence of 500 characters can hold 250 words.` : "Every word is used here, yet all are copied out only to be joined back as before.")], { split: 1 });
    push(1, [`Từ thứ ${k} hết ở dấu cách thứ ${k}`, `Word ${k} ends at space number ${k}`], [`Sau mỗi từ là một dấu cách. Vậy chỉ cần <b>đếm dấu cách</b>, gặp cái thứ ${k} thì cắt ngay trước nó. ` + (whole ? `Câu này chỉ có ${gap} dấu cách, nên không phải cắt.` : "Phần sau khỏi đọc."), `Each word is followed by a space. So just <b>count spaces</b> and cut right before the ${ord(k)} one. ` + (whole ? `This sentence has only ${gap} space${es(gap)}, so there is no cut.` : "The rest is never read.")], { dots: 1 });
    push(2, [`Cần đếm ${k} dấu cách`, `${k} space${es(k)} to count`], ["Đọc từ trái sang phải, bắt đầu ở ký tự đầu tiên.", "Read from left to right, starting at the first character."], { upto: 0, left: k, lines: [0] });
    S.forEach((q) => push(2, [`Qua “${q.w}”: dấu cách thứ ${q.c}`, `Past “${q.w}”: space number ${q.c}`], q.left ? [`Còn phải đếm <b>${q.left}</b> dấu cách nữa, đọc tiếp.`, `<b>${q.left}</b> more to count, keep reading.`] : [`Đủ rồi. Cắt ngay <b>trước</b> dấu cách ở vị trí ${q.i}, dấu cách này không lấy.`, `That is all of them. Cut right <b>before</b> the space at index ${q.i}; this space is not kept.`], { from: q.from, upto: q.i + 1, i: q.i, left: q.left, lines: q.left ? [0, 1, 2] : [1, 2, 3, 4] }));
    if (whole) push(2, [`Qua “${s.slice(from)}”: hết câu`, `Past “${s.slice(from)}”: end of the sentence`], [`Chưa đủ ${k} dấu cách mà câu đã hết, tức là mọi từ đều được giữ.`, `The sentence ended before ${k} space${es(k)} came up, so every word is kept.`], { from, upto: n, left, lines: [0, 5] });
    end([`Trả về <b>“${answer}”</b>.`, `Return <b>“${answer}”</b>.`], [whole ? `Đọc hết ${n} ký tự: <b>O(n)</b>. Chỉ cần thêm một biến đếm.` : `Chỉ đọc ${cut + 1} trong ${n} ký tự; nhiều nhất là <b>O(n)</b>. Chỉ cần thêm một biến đếm.`, whole ? `All ${n} characters are read: <b>O(n)</b>. One counter is the only extra.` : `Only ${cut + 1} of ${n} characters are read; at most <b>O(n)</b>. One counter is the only extra.`], ["Kết quả là <b>đoạn đầu</b> của chuỗi thì chỉ cần tìm <b>chỗ cắt</b>. Đừng tách ra rồi ghép lại.", "When the result is a <b>beginning part</b> of the string, only the <b>cutting point</b> is needed. No need to split and join."], { cut, lines: [whole ? 5 : 4] });
    return { answer, steps, s, k };
  },

  draw(st, g, { s, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = [...s], per = 12, rows = []; for (let i = 0; i < C.length; i += per) rows.push(C.slice(i, i + per).map((c) => (c === " " ? "•" : c)));
    const word = []; let w = 0; C.forEach((c, i) => { if (c === " ") w++; word[i] = w; });
    table("s", rows, (v, i, j) => { const at = i * per + j, sp = C[at] === " "; if (st.cut !== undefined) return at < st.cut ? "g2" : "line-"; if (st.split) return sp ? "line-" : word[at] < k ? "g0" : "red"; if (st.dots) return sp ? "g1#" : "g0"; if (st.upto === undefined) return sp ? "line" : "g0"; if (at === st.i) return st.left ? "g1#" : "red#"; if (at >= st.upto) return "line"; return at >= st.from ? "g1" : "g0"; }, { max: 36, h: 34 });
    if (st.split) note("n", ["đỏ: từ tách ra rồi bỏ đi", "red: split off, then thrown away"], { size: 13, c: "red" });
    if (st.dots) note("n", ["cam: các dấu cách", "orange: the spaces"], { size: 13, c: "g1" });
    if (st.left !== undefined) { y += 4; note("l", [`dấu cách còn phải đếm: ${st.left}`, `spaces left to count: ${st.left}`], { size: 16, bold: true, c: "g2" }); if (st.left === 0) note("l2", ["đỏ: chỗ cắt", "red: the cut"], { size: 13, c: "red" }); }
    if (st.done || st.show) ans(answer);
    g.text("floor", 0, y, "");
  },
};
