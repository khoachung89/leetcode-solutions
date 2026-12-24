const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1178, Number of Valid Words for Each Puzzle. Words shrink to their set of letters, and each puzzle looks up only its 64 possible sets. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a bitmask subset visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["tea", "ate", "eat", "teen", "tan", "note", "tone", "coffee", "strawberry"], ["tonearb", "eatsdil", "anrtbcd"]] },
    same: { name: ["Trùng bộ chữ", "Same letters"], input: [["mama", "am", "ma", "gamma"], ["mabcdeg", "gmaxyzh"]] },
    none: { name: ["Không từ nào hợp", "No word fits"], input: [["zoo", "quiz"], ["abcdefg"]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), pickN = (src, k) => { const p = [...src], o = []; while (o.length < k) o.push(p.splice(R(p.length), 1)[0]); return o.join(""); }; return [Array.from({ length: 6 + R(3) }, () => Array.from({ length: 2 + R(4) }, () => "aabeost"[R(7)]).join("")), Array.from({ length: 2 }, () => pickN("aabeostrn".slice(1), 7))]; },
  code: [
    "for w in words:",
    "    m = mask_of(w)",
    "    if m.bit_count() <= 7: count[m] += 1",
    "for p in puzzles:",
    "    first = bit(p[0]); rest = mask_of(p[1:])",
    "    total = 0; sub = rest",
    "    while True:",
    "        total += count.get(sub | first, 0)",
    "        if sub == 0: break",
    "        sub = (sub - 1) & rest",
    "    res.append(total)",
  ],

  record([words, puzzles]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, setOf = (w) => [...new Set(w)].sort().join("");
    const count = new Map(); let gone = 0; for (const w of words) { const k = setOf(w); if (k.length <= 7) count.set(k, (count.get(k) || 0) + 1); else gone++; }
    const runs = puzzles.map((p) => { const cells = []; let total = 0; for (let sub = 63; sub >= 0; sub--) { const key = [p[0], ...[...p.slice(1)].filter((_, i) => sub >> (5 - i) & 1)].sort().join(""), c = count.get(key) || 0; if (c) { cells.push({ sub, key, c }); total += c; } } const plain = words.filter((w) => w.includes(p[0]) && [...w].every((ch) => p.includes(ch))).length; if (plain !== total) throw new Error(`checking every word gives ${plain} for ${p}`); return { p, cells, total }; });
    const answer = runs.map((r) => r.total), sets = [...count], p0 = puzzles[0], r0 = runs[0], fits = (p) => (w) => w.includes(p[0]) && [...w].every((ch) => p.includes(ch)), good = words.filter(fits(p0)), dup = sets.find(([, c]) => c > 1), dups = dup ? words.filter((w) => setOf(w) === dup[0]).slice(0, 3) : [];

    push(0, ["Từ nào hợp với câu đố?", "Which words fit the puzzle?"], [`Từ phải chứa <b>chữ đầu ${p0[0]}</b> và chỉ dùng các chữ có trong <b>${p0}</b>. Một chữ được dùng nhiều lần.`, `A word must contain the <b>first letter ${p0[0]}</b> and use only letters of <b>${p0}</b>. A letter may repeat.`], { p: p0, words: 1 });
    push(0, [`Câu đố ${p0}: ${s(r0.total, "từ", "từ")}`, `Puzzle ${p0}: ${s(r0.total, "word", "words")}`], [good.length ? `Các từ xanh là hợp. Phải trả lời cho <b>${puzzles.length} câu đố</b>.` : `Không từ nào hợp. Phải trả lời cho <b>${puzzles.length} câu đố</b>.`, good.length ? `The green words fit. We must answer <b>${s(puzzles.length, "puzzle", "puzzles")}</b>.` : `No word fits. We must answer <b>${s(puzzles.length, "puzzle", "puzzles")}</b>.`], { p: p0, words: 2 });
    push(1, ["So từng từ với từng câu đố?", "Every word against every puzzle?"], ["Có tới 100 000 từ và 10 000 câu đố, tức <b>1 tỷ lần so</b>.", "With 100,000 words and 10,000 puzzles that is <b>1 billion checks</b>."], { p: p0, words: 1 });
    push(2, ["Chỉ cần biết từ dùng chữ nào", "Only the letters used matter"], [dup ? `<b>${dups.join(", ")}</b> đều chỉ còn là bộ <b>${dup[0]}</b>. Đếm số từ của mỗi bộ.` : "Mỗi từ rút lại thành <b>bộ chữ</b> của nó. Đếm số từ của mỗi bộ.", dup ? `<b>${dups.join(", ")}</b> all become the set <b>${dup[0]}</b>. Count the words of each set.` : "Each word shrinks to its <b>set of letters</b>. Count the words of each set."].map((x, i) => gone ? x + [` Bỏ ${gone} từ có hơn 7 chữ khác nhau.`, ` ${s(gone, "word", "words")} with over 7 different letters ${gone === 1 ? "is" : "are"} dropped.`][i] : x), { lines: [0, 1, 2] });
    runs.slice(0, 3).forEach((r, k) => { const p = r.p;
      push(2, [`${p}: chỉ có 64 bộ có thể hợp`, `${p}: only 64 sets can fit`], k ? [`Chữ <b>${p[0]}</b> bắt buộc, 6 chữ kia tùy ý. Lại <b>64 bộ</b>.`, `<b>${p[0]}</b> is required, the other 6 are free. Again <b>64 sets</b>.`] : [`Chữ <b>${p[0]}</b> luôn phải có. Mỗi chữ trong 6 chữ kia có hoặc không: 2⁶ = <b>64 bộ</b>. Mỗi ô là một bộ.`, `<b>${p[0]}</b> is always there. Each of the other 6 is in or out: 2⁶ = <b>64 sets</b>. Each cell is one set.`], { p, grid: k, lines: [3, 4, 5] });
      const sum = r.cells.slice(0, 5).map((c) => `${c.key} ${c.c}`).join(" + ") + (r.cells.length > 5 ? " + …" : "");
      push(2, [`${p}: ${s(r.total, "từ", "từ")}`, `${p}: ${s(r.total, "word", "words")}`], r.total ? [`Tra bảng đếm cho cả 64 ô rồi cộng: ${sum} = <b>${r.total}</b>.`, `Look up all 64 cells and add: ${sum} = <b>${r.total}</b>.`] : ["Tra cả 64 ô, <b>không ô nào có từ</b>.", "Of all 64 cells, <b>none has a word</b>."], { p, grid: k, hit: true, lines: [6, 7, 8, 9, 10] }); });
    const shown = answer.slice(0, 10).join(", ") + (answer.length > 10 ? ", …" : ""), end = { p: runs[0].p, grid: 0, hit: true };
    push(3, [`Kết quả: [${shown}]`, `Result: [${shown}]`], [`Mỗi số ứng với một câu đố: <b>${puzzles.slice(0, 4).join(", ")}${puzzles.length > 4 ? ", …" : ""}</b>.`, `One number per puzzle: <b>${puzzles.slice(0, 4).join(", ")}${puzzles.length > 4 ? ", …" : ""}</b>.`], end);
    push(3, ["Chi phí", "Cost"], ["Đọc mọi từ một lần, rồi <b>64 lần tra</b> cho mỗi câu đố. 10 000 câu đố chỉ là 640 000 lần tra.", "Read every word once, then <b>64 lookups</b> per puzzle. 10,000 puzzles need only 640,000 lookups."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một bên rất nhiều còn bên kia <b>rất nhỏ</b>, hãy liệt kê tập con của bên nhỏ rồi <b>tra bảng đếm</b>.", "When one side is huge and the other <b>tiny</b>, list the subsets of the tiny side and <b>look them up in a count table</b>."], end);
    return { answer, steps, words, sets, runs };
  },

  draw(st, g, { words, sets, runs }) {
    const { W } = g, side = W > 640, cx = W / 2, p = st.p, tw = side ? 50 : 44, cols = side ? 5 : 3, cw = Math.min(150, (W - 8) / cols), r = st.grid === undefined ? null : runs[st.grid], keys = r && st.hit ? new Set(r.cells.map((c) => c.key)) : new Set();
    g.text("floor", 0, 366, "");
    if (p) [...p].forEach((ch, i) => g.box("t" + i, cx + (i - 3) * tw, 26, tw - 6, 38, { t: ch, size: 20, bold: true, c: i ? "g0" : "g1", fill: "tint", on: !i }));
    const place = (list, key, fn) => list.slice(0, 9).forEach((x, i) => { const row = Math.floor(i / cols), len = Math.min(cols, Math.min(9, list.length) - row * cols); fn(key + i, cx + (i % cols - (len - 1) / 2) * cw, 80 + row * 40, x); });
    if (st.words) place(words, "w", (k, x, y, w) => { const ok = st.words === 2 && w.includes(p[0]) && [...w].every((c) => p.includes(c)); g.box(k, x, y, cw - 8, 32, { t: w, size: 15, c: ok ? "g2" : "ink", fill: ok ? "tint" : "pane", bold: ok, dim: st.words === 2 && !ok }); });
    else place(sets, "s", (k, x, y, [key, c]) => { const ok = keys.has(key); g.box(k, x, y, cw - 8, 32, { t: `${key} ×${c}`, size: 15, bold: true, c: ok ? "g2" : "g3", fill: "tint", dim: !!st.hit && !ok }); });
    if (r) { const lab = side ? 56 : 44, gw = Math.min(64, (W - lab - 6) / 8), x0 = cx - (gw * 8) / 2 + lab / 2 + gw / 2, y0 = 196, o = r.p.slice(1), sub = (str, m) => [...str].filter((_, i) => m >> (2 - i) & 1).join("") || "–", at = new Map(r.cells.map((c) => [c.sub, c.c]));
      g.text("co", x0 - gw / 2 - 10, y0 - 20, `${r.p[0]} +`, { size: 14, bold: true, c: "g1", a: "end" });
      for (let i = 0; i < 8; i++) { g.text("ch" + i, x0 + i * gw, y0 - 20, sub(o.slice(3), i), { size: 13, c: "g0" }); g.text("rh" + i, x0 - gw / 2 - 10, y0 + i * 21, sub(o.slice(0, 3), i), { size: 13, c: "g0", a: "end" }); }
      for (let m = 0; m < 64; m++) { const c = st.hit ? at.get(m) : 0; g.box("g" + m, x0 + (m % 8) * gw, y0 + (m >> 3) * 21, gw - 4, 18, { t: c ? String(c) : "", size: 14, bold: true, c: c ? "g2" : "line", fill: c ? "tint" : "pane", on: !!c }); } }
  },
};
