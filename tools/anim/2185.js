const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2185, Counting Words With a Given Prefix. Line the prefix up with the first letters of each word and compare letter by letter. The first difference, or a word that is too short, settles it. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 6 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["attend", "pattern", "at", "a", "attic"], "at"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["pay", "attention", "practice", "attend"], "at"] },
    ex1: { name: ["Không từ nào", "No word fits"], input: [["win", "loop", "lowly"], "lot"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const pick = (s) => s[r(0, s.length - 1)], p = arr(r(1, 3), () => pick("abc")).join(""); return [arr(r(3, 6), () => (r(0, 1) ? p : "") + arr(r(1, 4), () => pick("abc")).join("")), p];
  },
  code: [
    "count = 0",
    "for w in words:",
    "    if w.startswith(pref):",
    "        count += 1",
    "return count",
  ],

  record([A, p]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = p.length, R = A.map((w) => { let k = 0; while (k < m && k < w.length && w[k] === p[k]) k++; return k; }), good = R.map((k) => k === m), answer = good.filter(Boolean).length, inside = A.filter((w) => w.includes(p)).length, trick = A.find((w) => w.includes(p) && !w.startsWith(p));
    if (answer !== A.filter((w) => w.slice(0, m) === p).length) throw new Error("recorded run differs from slicing");
    push(0, [`Bao nhiêu từ bắt đầu bằng “${p}”?`, `How many words start with “${p}”?`], [`Phần đầu của từ phải <b>trùng hoàn toàn</b> với “${p}”.`, `The beginning of the word must match “${p}” <b>exactly</b>.`], { upto: 0 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer ? [`Có ${answer} từ: ${A.filter((_, i) => good[i]).join(", ")}.`, `${answer} word${es(answer)}: ${A.filter((_, i) => good[i]).join(", ")}.`] : [`Không từ nào bắt đầu bằng “${p}”.`, `No word starts with “${p}”.`], { upto: A.length });
    push(1, [`Chỉ cần từ có chứa “${p}”?`, `Is containing “${p}” enough?`], trick ? [`“${trick}” có chứa “${p}” nhưng <b>không ở đầu</b>. Đếm kiểu này ra ${inside}, <b>sai</b>.`, `“${trick}” contains “${p}”, but <b>not at the start</b>. Counting this way gives ${inside}, which is <b>wrong</b>.`] : [`Ở đây kết quả tình cờ vẫn đúng. Nhưng một từ như “x${p}” có chứa “${p}” mà <b>không bắt đầu</b> bằng nó.`, `Here the count happens to be right. But a word like “x${p}” contains “${p}” and does <b>not start</b> with it.`], { upto: 0, find: true });
    push(1, ["Đặt tiền tố thẳng với đầu từ", "Line the prefix up with the start"], [`Chỉ so <b>${m}</b> chữ đầu, từng cột một. Gặp chữ khác, hoặc từ hết chữ trước, là <b>loại ngay</b>.`, `Compare only the first <b>${m}</b> letter${es(m)}, column by column. A different letter, or a word that runs out, <b>rejects it at once</b>.`], { upto: 0, frame: true });
    push(2, ["Bộ đếm bằng 0", "The count starts at 0"], ["Các từ không liên quan tới nhau, nên xét lần lượt từng từ.", "The words are independent, so we check them one by one."], { upto: 0, frame: true, cnt: 0, lines: [0] });
    let c = 0;
    A.forEach((w, i) => { const k = R[i]; if (good[i]) c++; push(2, good[i] ? [`“${w}”: khớp, đếm ${c}`, `“${w}”: a match, count ${c}`] : [`“${w}”: không khớp`, `“${w}”: no match`], good[i] ? [m === 1 ? "Chữ đầu tiên trùng." : `Cả ${m} chữ đầu đều trùng.`, m === 1 ? "The first letter agrees." : `The first ${m} letters all agree.`] : k === w.length ? [`Từ chỉ có ${w.length} chữ, <b>ngắn hơn</b> tiền tố.`, `The word has only ${w.length} letter${es(w.length)}, <b>shorter</b> than the prefix.`] : [`Chữ thứ ${k + 1} là <b>${w[k]}</b>, không phải <b>${p[k]}</b>.`, `Letter ${k + 1} is <b>${w[k]}</b>, not <b>${p[k]}</b>.`], { upto: i + 1, now: i, frame: true, cnt: c, lines: good[i] ? [1, 2, 3] : [1, 2] }); });
    end([`<b>${answer}</b> từ bắt đầu bằng “${p}”.`, `<b>${answer}</b> word${es(answer)} start${answer === 1 ? "s" : ""} with “${p}”.`], ["Mỗi từ so nhiều nhất bằng độ dài tiền tố: <b>O(số từ × độ dài tiền tố)</b>.", "Each word costs at most the length of the prefix: <b>O(words × prefix length)</b>."], ["Hỏi một tiền tố thì so thẳng. Phải trả lời <b>rất nhiều tiền tố</b> trên cùng danh sách thì dựng cây tiền tố, như bài 0208.", "For one prefix, compare directly. For <b>many prefixes</b> over the same list, build a trie, as in problem 0208."], { upto: A.length, lines: [4] });
    return { answer, steps, A, p, R, good };
  },

  draw(st, g, { A, p, R, good, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = p.length, L = Math.max(m, ...A.map((w) => w.length)), c = Math.min(40, (W - 40) / L), x0 = (W - L * c - 30) / 2 + c / 2, h = 34, X = (j) => x0 + j * c, fs = Math.min(18, c * .6);
    [...p].forEach((ch, j) => g.box("p" + j, X(j), 20, c - 4, 30, { t: ch, size: fs, bold: true, r: 5, ...look("g0#") }));
    const pw = g.t(["tiền tố", "prefix"]); g.text("pl", X(m - 1) + c / 2 + 8, 20, pw, { size: 14, bold: true, a: "start", c: "g0" });
    const top = 50, Y = (i) => top + 16 + i * h;
    if (st.frame) g.box("fr", (X(0) + X(m - 1)) / 2, top + A.length * h / 2 - 1, m * c + 4, A.length * h + 2, { t: "", c: "g0", fill: "none", dash: true, r: 8, layer: 0 });
    A.forEach((w, i) => { const seen = i < st.upto, at = st.find ? w.indexOf(p) : -1; [...w].forEach((ch, j) => { let s = "line"; if (st.find) s = at >= 0 && j >= at && j < at + m ? (at ? "red#" : "g2#") : "line"; else if (seen && j < m) s = j < R[i] ? "g2" + (good[i] ? "#" : "") : j === R[i] ? "red#" : "line"; g.box("w" + i + "_" + j, X(j), Y(i), c - 4, h - 6, { t: ch, size: fs, bold: true, r: 5, ...look(s + (st.now === i && j < m ? "!" : "")) }); }); if (seen && !st.find) for (let j = w.length; j < m; j++) g.box("z" + i + "_" + j, X(j), Y(i), c - 4, h - 6, { t: j === w.length ? "?" : "", size: fs, bold: true, r: 5, ...look(j === w.length ? "red~" : "line~") }); if (seen && !st.find) g.text("m" + i, X(Math.max(w.length, m)) - c / 2 + 14, Y(i), good[i] ? "✓" : "✗", { size: 18, bold: true, c: good[i] ? "g2" : "red" }); });
    y = top + A.length * h + 8;
    if (st.cnt !== undefined) note("cn", [`đếm được: ${st.cnt}`, `count: ${st.cnt}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
