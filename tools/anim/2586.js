const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2586, Count the Number of Vowel Strings in Range. Only the first and the last letter of a word matter. Walk from left to right, both ends included, and count the words where both letters are vowels. Viewers play, pause, step or scrub, switch language, change speed and try random lists of short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["axe", "bee", "era", "ibex", "ono", "u"], 1, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["are", "amy", "u"], 0, 2] },
    ex1: { name: ["Đoạn chỉ có một từ", "A range of one word"], input: [["ae", "bob", "eye", "ia"], 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const W = ["axe", "bee", "era", "ibex", "ono", "u", "a", "arm", "idea", "oboe", "tea", "cat", "echo", "zoo", "ink", "use", "sky", "aqua"]; const w = arr(r(3, 6), () => W.splice(r(0, W.length - 1), 1)[0]), a = r(0, w.length - 1); return [w, a, r(a, w.length - 1)];
  },
  code: [
    "vowels = set(\"aeiou\")",
    "count = 0",
    "for w in words[left:right + 1]:",
    "    if w[0] in vowels and w[-1] in vowels:",
    "        count += 1",
    "return count",
  ],

  record([w, lo, hi]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const v = (c) => "aeiou".includes(c), S = [], good = []; let answer = 0; for (let i = lo; i <= hi; i++) { const a = v(w[i][0]), b = v(w[i].at(-1)); if (a && b) { answer++; good.push(i); } S.push({ i, a, b, c: answer, g: [...good] }); }
    if (w.filter((x, i) => i >= lo && i <= hi && /^[aeiou](.*[aeiou])?$/.test(x)).length !== answer) throw new Error("recorded run differs");
    const f1 = S.filter((q) => q.a).length, ex = S.find((q) => q.a && !q.b), out = w.filter((x, i) => (i < lo || i > hi) && v(x[0]) && v(x.at(-1))).length, wd = (x) => `${x} word${es(x)}`;
    push(0, lo === hi ? [`Chỉ xét từ số ${lo}`, `Look at word ${lo} only`] : [`Đếm trong các từ số ${lo} đến ${hi}`, `Count among words ${lo} to ${hi}`], [`Từ nào <b>bắt đầu và kết thúc</b> đều bằng nguyên âm a, e, i, o, u thì được đếm. ${lo === hi ? `Đoạn này chỉ có từ số ${lo}.` : `Tính cả từ số ${lo} và từ số ${hi}.`}`, `A word counts if it both <b>starts and ends</b> with a vowel: a, e, i, o or u. ${lo === hi ? `The range holds just word ${lo}.` : `Word ${lo} and word ${hi} are both included.`}`], {});
    push(0, answer ? [`Có ${answer} từ`, `There ${answer === 1 ? "is" : "are"} ${wd(answer)}`] : ["Không có từ nào: 0", "There are none: 0"], out ? [`Ngoài đoạn cũng có ${out} từ như vậy, nhưng không được tính.`, `Outside the range there ${out === 1 ? "is" : "are"} ${out} more like that, but ${out === 1 ? "it does" : "they do"} not count.`] : answer ? ["Các từ được đếm tô màu xanh ngọc.", "The words that count are shown in teal."] : ["Không từ nào trong đoạn có cả hai đầu là nguyên âm.", "No word in the range has a vowel at both ends."], { fin: 1, g: good });
    push(1, ["Chỉ nhìn chữ đầu?", "Look at the first letter only?"], ex ? [`Như vậy đếm được ${f1}, thừa: "${w[ex.i]}" bắt đầu bằng nguyên âm nhưng kết thúc bằng <b>${w[ex.i].at(-1)}</b>. Đáp án là ${answer}.`, `That counts ${f1}, too many: "${w[ex.i]}" starts with a vowel but ends with <b>${w[ex.i].at(-1)}</b>. The answer is ${answer}.`] : ["Một từ như \"ibex\" bắt đầu bằng nguyên âm nhưng kết thúc bằng x, nên không được đếm.", "A word like \"ibex\" starts with a vowel but ends with x, so it must not count."], ex ? { bad: ex.i } : {});
    push(1, ["Hai chữ là đủ quyết định", "Two letters decide it"], ["Phần giữa của từ không quan trọng. Từ chỉ có một chữ thì chữ đầu cũng <b>chính là</b> chữ cuối.", "The middle of the word does not matter. In a one-letter word the first letter <b>is</b> the last one."], { ends: 1 });
    push(2, [`Bắt đầu từ từ số ${lo}`, `Start at word ${lo}`], [lo > 0 || hi < w.length - 1 ? "Các từ ngoài đoạn không cần xem." : "Đoạn này gồm cả danh sách.", lo > 0 || hi < w.length - 1 ? "Words outside the range are never looked at." : "The range covers the whole list."], { c: 0, i: -1, g: [], lines: [0, 1] });
    S.forEach((q) => { const x = w[q.i], p = x[0], e = x.at(-1), one = x.length === 1; push(2, q.a && q.b ? [`"${x}": được đếm`, `"${x}" counts`] : [`"${x}": không đếm`, `"${x}" does not count`], one ? [`Từ một chữ, ${p} ${q.a ? "là" : "không phải"} nguyên âm.`, `One letter, and ${p} is ${q.a ? "" : "not "}a vowel.`] : q.a && q.b ? [`Đầu là <b>${p}</b>, cuối là <b>${e}</b>, đều là nguyên âm.`, `It starts with <b>${p}</b> and ends with <b>${e}</b>, both vowels.`] : q.a ? [`Đầu là ${p}, được. Nhưng cuối là <b>${e}</b>, không phải nguyên âm.`, `It starts with ${p}, fine. But it ends with <b>${e}</b>, not a vowel.`] : [`Đầu là <b>${p}</b>, không phải nguyên âm. Khỏi xem chữ cuối.`, `It starts with <b>${p}</b>, not a vowel. No need to check the end.`], { i: q.i, a: q.a, b: q.b, c: q.c, g: q.g, lines: q.a && q.b ? [2, 3, 4] : [2, 3] }); });
    end([`Đếm được <b>${answer}</b> từ.`, `The count is <b>${answer}</b>.`], ["Mỗi từ trong đoạn chỉ xem hai chữ: <b>O(right − left + 1)</b>.", "Only two letters per word in the range: <b>O(right − left + 1)</b>."], ["Hỏi <b>nhiều đoạn</b> trên cùng một danh sách? Đánh dấu 1 hoặc 0 rồi dùng <b>tổng dồn</b>, như bài 2559.", "Asked about <b>many ranges</b> of the same list? Mark words 1 or 0 and use <b>prefix sums</b>, as in problem 2559."], { fin: 1, g: good, lines: [5] });
    return { answer, steps, w, lo, hi };
  },

  draw(st, g, { w, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const T = table("t", w.map((x) => [...x]), (v, i, j) => {
      const L = w[i].length, end = j === 0 || j === L - 1;
      if (i < lo || i > hi) return "line-";
      if (st.i === i) return !end ? "line" : j === 0 ? (st.a ? "g2#" : "red#") : !st.a ? "line" : st.b ? "g2#" : "red#";
      if (st.bad === i) return j === L - 1 ? "red#" : j === 0 ? "g2" : "line";
      if (st.g && st.g.includes(i)) return end ? "g2" : "line";
      if (st.ends) return end ? "g1" : "line";
      return st.fin || (st.i !== undefined && i < st.i) ? "line-" : "g0";
    }, { side: w.map((_, i) => String(i)), sw: 30, h: 36, max: 40, x: W / 2 - 14 });
    w.forEach((x, i) => { if (st.g && st.g.includes(i)) g.text("p" + i, T.X(x.length) - 4, T.Y(i), "+1", { size: 15, bold: true, c: "g2" }); });
    note("rg", [`đoạn cần đếm: ${lo} đến ${hi}`, `range to count: ${lo} to ${hi}`], { size: 13.5 });
    if (st.c !== undefined) note("ct", [`đếm được: ${st.c}`, `count: ${st.c}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
