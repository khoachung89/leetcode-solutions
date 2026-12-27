const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1763, Longest Nice Substring. A letter whose other case is missing from the piece can never be inside a nice substring, so it is a wall. Cut there and solve both sides again, because the letters of a smaller piece may lose their partner. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["YazaAay"] },
    ex1: { name: ["Cả chuỗi đều đẹp", "The whole string is nice"], input: ["abAB"] },
    ex2: { name: ["Không có đoạn nào", "There is none"], input: ["abcdef"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => "aAbBcaAbB"[r(0, 8)]).join("")];
  },
  code: [
    "def longestNiceSubstring(self, s):",
    "    if len(s) < 2: return \"\"",
    "    present = set(s)",
    "    for i, ch in enumerate(s):",
    "        if ch.swapcase() not in present:",
    "            left = self.longestNiceSubstring(s[:i])",
    "            right = self.longestNiceSubstring(s[i + 1:])",
    "            return left if len(left) >= len(right) else right",
    "    return s",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sw = (c) => (c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()), nodes = []; let ord = 0, best = [0, 0];
    const walk = (l, e, d, born) => { if (l >= e) return; const q = { l, e, d, born, ord: born, kind: "short", w: -1 }; nodes.push(q); if (e - l < 2) return; q.ord = ++ord; const p = new Set(s.slice(l, e)); for (let i = l; i < e; i++) if (!p.has(sw(s[i]))) { q.kind = "cut"; q.w = i; break; } if (q.w < 0) { q.kind = "nice"; if (e - l > best[1] - best[0]) best = [l, e]; q.best = [...best]; return; } q.best = [...best]; walk(l, q.w, d + 1, q.ord); walk(q.w + 1, e, d + 1, q.ord); };
    walk(0, n, 0, 0);
    const answer = s.slice(best[0], best[1]);
    let plain = ""; for (let i = 0; i < n; i++) for (let j = i + 1; j <= n; j++) { const t = s.slice(i, j), p = new Set(t); if (t.length > plain.length && [...p].every((c) => p.has(sw(c)))) plain = t; }
    if (plain !== answer) throw new Error("recursion differs from brute force");
    const all = new Set(s), bad = [...s].map((c, i) => (all.has(sw(c)) ? -1 : i)).filter((i) => i >= 0), glue = [...s].filter((c) => all.has(sw(c))).join(""), len = answer.length, steps0 = nodes.filter((q) => q.kind !== "short");
    push(0, ["Đoạn \"đẹp\" dài nhất", "The longest \"nice\" stretch"], ["Đẹp: chữ nào có mặt cũng phải có <b>cả dạng hoa lẫn dạng thường</b> ngay trong đoạn. Đoạn phải liền nhau.", "Nice: every letter in it is there in <b>both upper and lower case</b>. The stretch must be contiguous."], { k: -1 });
    push(0, len ? [`Đáp án: "${answer}"`, `The answer: "${answer}"`] : ["Đáp án: chuỗi rỗng", "The answer: the empty string"], len ? [`Dài ${num(len)}, chữ nào cũng đủ đôi hoa và thường.`, `It is ${numE(len)} long, and every letter has both cases.`] : bad.length === n ? ["Không chữ nào có đủ đôi hoa và thường.", "No letter comes in both cases."] : ["Có chữ đủ đôi, nhưng không đoạn liền nhau nào mà chữ nào cũng đủ đôi.", "Some letters have both cases, but no contiguous stretch has both for every letter."], { k: -1, show: 1 });
    if (bad.length && glue.length > len) push(1, ["Bỏ hết chữ lẻ đôi rồi dán lại?", "Drop the unpaired letters and glue?"], [`Bỏ ${bad.length > 4 ? "các chữ đỏ" : bad.map((i) => s[i]).join(", ")} rồi dán: "<b>${glue}</b>", dài ${num(glue.length)}. Nhưng nó <b>không nằm liền</b> trong chuỗi gốc.`, `Drop ${bad.length > 4 ? "the red letters" : bad.map((i) => s[i]).join(", ")} and glue: "<b>${glue}</b>", ${numE(glue.length)} long. But it is <b>not contiguous</b> in the original.`], { k: -1, bad: 1 });
    else push(1, ["Thử mọi đoạn con?", "Try every substring?"], [`Có <b>${num(n * (n + 1) / 2)}</b> đoạn, mỗi đoạn lại phải kiểm từng chữ: tới <b>O(n³)</b>.`, `There are <b>${numE(n * (n + 1) / 2)}</b> stretch${n === 1 ? "" : "es"}, and each needs its letters checked: up to <b>O(n³)</b>.`], { k: -1 });
    push(1, ["Chữ lẻ đôi là một bức tường", "An unpaired letter is a wall"], ["Mọi đoạn chứa nó đều hỏng, nên đáp án nằm <b>gọn một bên</b>. Cắt tại đó, rồi <b>kiểm lại từng mảnh</b> vì một chữ có thể vừa mất đôi.", "Every stretch holding it fails, so the answer lies <b>wholly on one side</b>. Cut there, then <b>check each piece again</b>: a letter may have just lost its partner."], { k: -1, bad: 1 });
    if (!steps0.length) push(2, ["Chỉ một chữ: không thể đẹp", "One letter cannot be nice"], ["Cần ít nhất hai chữ mới đủ đôi.", "It takes at least two letters to make a pair."], { k: 0, lines: [1] });
    steps0.forEach((q, t) => { const w = s.slice(q.l, q.e), c = s[q.w], had = q.kind === "cut" && all.has(sw(c)), sofar = q.best[1] ? s.slice(...q.best) : ""; push(2, q.kind === "nice" ? [`"${w}": đủ đôi, đẹp`, `"${w}": all paired, nice`] : [`"${w}": ${c} không có ${sw(c)}`, `"${w}": ${c} has no ${sw(c)}`], q.kind === "nice" ? (q.best[0] === q.l ? [`Không có tường nào. Dài nhất tới giờ: <b>${num(w.length)}</b>.`, `There is no wall. The longest so far: <b>${numE(w.length)}</b>.`] : [`Đẹp, nhưng không dài hơn "${sofar}".`, `Nice, but not longer than "${sofar}".`]) : had ? [`Chữ ${sw(c)} nằm ngoài mảnh này nên không tính. <b>Cắt tại ${c}</b>.`, `The ${sw(c)} is outside this piece, so it does not count. <b>Cut at ${c}</b>.`] : [`<b>Cắt tại ${c}</b>. Mảnh dưới hai chữ thì bỏ luôn.`, `<b>Cut at ${c}</b>. Pieces under two letters are dropped at once.`], { k: q.ord, best: q.best, lines: q.kind === "nice" ? [2, 3, 8] : [2, 3, 4, 5, 6] }); });
    end(len ? [`"<b>${answer}</b>", dài ${num(len)}.`, `"<b>${answer}</b>", ${numE(len)} long.`] : ["Không có đoạn đẹp nào: trả về <b>chuỗi rỗng</b>.", "There is no nice stretch: return <b>the empty string</b>."], ["Mỗi tầng đọc tổng cộng không quá n chữ. Tệ nhất, như \"aaaa\", mỗi lần cắt chỉ bớt một chữ nên có n tầng: <b>O(n²)</b>.", "One level reads at most n letters in total. At worst, as in \"aaaa\", each cut takes off a single letter, which makes n levels: <b>O(n²)</b>."], ["Có phần tử <b>không thể nằm trong</b> đáp án? Cắt tại đó và <b>chia để trị</b>. Bài 395 cũng làm vậy.", "Is there an element that <b>cannot be inside</b> the answer? Cut there and <b>divide and conquer</b>. Problem 395 works the same way."], { k: ord, best: [...best], lines: [n < 2 ? 1 : nodes[0].kind === "nice" ? 8 : 7] });
    return { answer, steps, s, n, nodes, best, bad, deep: Math.max(...nodes.map((q) => q.d)) };
  },

  draw(st, g, { s, n, nodes, best, bad, deep, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 3; const c = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, h = Math.min(34, c), rowH = h + 14;
    const letter = (key, i, d, l) => g.box(key, X(i), y + h / 2 + 3 + d * rowH, c - 4, h, { t: s[i], size: Math.min(18, c * .55), bold: true, r: 6, ...look(l) });
    if (st.k < 0) { for (let i = 0; i < n; i++) letter("L0_" + i, i, 0, st.show && i >= best[0] && i < best[1] ? "g2#" : st.bad && bad.includes(i) ? "red#" : "g0"); y += rowH + 4; }
    else {
      for (const q of nodes) { if (q.born > st.k || (q.born === st.k && q.d > 0 && q.ord === st.k && q.kind !== "short")) continue; const open = q.ord > st.k, now = q.ord === st.k && q.kind !== "short" && !st.done; for (let i = q.l; i < q.e; i++) letter("L" + q.d + "_" + i, i, q.d, q.kind === "short" ? "line-" : open ? "g0" : q.kind === "nice" ? (st.done ? (q.l === best[0] ? "g2#" : "g2") : "g2#") : i === q.w ? "red#" : now ? "g1" : "line"); if (now) g.box("nowbox", (X(q.l) + X(q.e - 1)) / 2, y + h / 2 + 3 + q.d * rowH, (q.e - q.l) * c + 2, h + 7, { t: "", fill: "none", c: "g1", on: true, r: 8, layer: 0 }); }
      y += (deep + 1) * rowH + 4;
      note("b", st.best && st.best[1] ? [`dài nhất${st.done ? "" : " tới giờ"}: ${s.slice(...st.best)}`, `longest${st.done ? "" : " so far"}: ${s.slice(...st.best)}`] : ["chưa có đoạn đẹp nào", "no nice stretch yet"].map((x) => (st.done ? " " : x)), { size: 14.5, bold: true, c: "g2" });
    }
    if (st.done) ans(answer || ["\"\" (rỗng)", "\"\" (empty)"]);
    g.text("floor", 0, y, "");
  },
};
