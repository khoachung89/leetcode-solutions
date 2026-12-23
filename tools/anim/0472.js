const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 472, Concatenated Words. Words are tested from short to long; dots between the letters turn on wherever a prefix splits into known words, and arcs name the pieces. Viewers play, pause, step or scrub, switch language, change speed and try random word lists. It reads like a word break visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cats", "cat", "catsanddog", "dog", "sand", "catsand"]] },
    leet: { name: ["Đề bài", "From the problem"], input: [["cat", "cats", "catsdogcats", "dog", "dogcatsdog", "hippopotamuses", "rat", "ratcatdogcat"]] },
    a: { name: ["Toàn chữ a", "Only the letter a"], input: [["aaaa", "a", "aaa", "aa"]] },
  },
  random() {
    const mix = (x) => x.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((v) => v[1]), base = mix(["a", "in", "on", "to", "be", "sea", "tea", "pot", "cup", "sun", "day", "set", "ten"]).slice(0, 4), out = new Set(base), pick = () => base[Math.floor(Math.random() * 4)];
    for (let i = 0; i < 2; i++) { const w = pick() + pick() + (Math.random() < .5 ? pick() : ""); if (w.length < 11) out.add(w); }
    out.add((pick() + pick()).slice(0, -1) + "x");
    return [mix([...out])];
  },
  code: [
    "known = set(); result = []",
    ["for word in sorted(words, key=len):        # ngắn trước", "for word in sorted(words, key=len):        # shortest first"],
    "    ok = [True] + [False] * len(word)",
    "    for i in range(1, len(word) + 1):",
    "        for j in range(i):",
    "            if ok[j] and word[j:i] in known:",
    "                ok[i] = True; break",
    "    if ok[-1]: result.append(word)",
    "    known.add(word)",
    "return result",
  ],

  record([words]) {
    const steps = [], list = [...words].sort((a, b) => a.length - b.length), known = new Set(), result = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, known: [...known], result: [...result], ...extra });
    // One splitting run: from[i] is the cut before i, for every prefix that splits.
    const split = (word, dict) => { const from = [0]; for (let i = 1; i <= word.length; i++) for (let j = 0; j < i; j++) if (from[j] !== undefined && dict.has(word.slice(j, i))) { from[i] = j; break; } return from; };
    const cuts = (from, n) => { const out = []; for (let i = n; i > 0; i = from[i]) out.unshift([from[i], i]); return out; };
    const all = new Set(words), brute = words.filter((w) => { const d = new Set(all); d.delete(w); return split(w, d)[w.length] !== undefined; });
    const long = brute.slice().sort((a, b) => b.length - a.length)[0], others = new Set(all); others.delete(long);

    push(0, ["Từ nào ghép được từ các từ khác?", "Which words are made of other words?"], [`Có ${words.length} từ. Tìm mọi từ cắt được thành <b>ít nhất hai mảnh</b>, mà mảnh nào cũng là một từ khác trong danh sách. Một mảnh được dùng lại nhiều lần.`, `There ${words.length === 1 ? "is 1 word" : `are ${words.length} words`}. Find every word that can be cut into <b>two or more pieces</b>, each being another word of the list. A piece may be reused.`], { raw: true });
    if (long) { const c = cuts(split(long, others), long.length); push(0, ["Một ví dụ", "One example"], [`<b>${long}</b> = ${c.map(([a, b]) => long.slice(a, b)).join(" + ")}. Mảnh nào cũng có trong danh sách, nên từ này được tính.`, `<b>${long}</b> = ${c.map(([a, b]) => long.slice(a, b)).join(" + ")}. Every piece is in the list, so this word counts.`], { raw: true, word: long, pieces: c }); }
    else push(0, ["Có thể không có từ nào", "There may be none"], ["Trong danh sách này không từ nào ghép được từ các từ khác, nên đáp án là danh sách rỗng.", "In this list no word is built from the others, so the answer is an empty list."], { raw: true });

    // The trap: always cut off the longest known piece.
    const greedy = (w) => { const d = new Set(all); d.delete(w); const c = []; let i = 0; while (i < w.length) { let e = w.length; while (e > i && !d.has(w.slice(i, e))) e--; if (e === i) break; c.push([i, e]); i = e; } return { c, i }; };
    const bad = brute.map((w) => [w, greedy(w)]).find(([w, r]) => r.i < w.length);
    const toy = bad ? null : ["cat", "cats", "sand", "catsand"], [tw, tr] = bad || ["catsand", { c: [[0, 4]], i: 4 }];
    push(1, ["Luôn cắt mảnh dài nhất?", "Always cut the longest piece?"], [`${toy ? `Thử với ${toy.join(", ")}. ` : ""}Với <b>${tw}</b>: cắt mảnh dài nhất <b>${tr.c.map(([a, b]) => tw.slice(a, b)).join(", ")}</b>, còn “${tw.slice(tr.i)}” thì không khớp gì. Kẹt, dù từ này ghép được.`, `${toy ? `Take ${toy.join(", ")}. ` : ""}For <b>${tw}</b>: the longest piece${tr.c.length > 1 ? "s" : ""} <b>${tr.c.map(([a, b]) => tw.slice(a, b)).join(", ")}</b> leave${tr.c.length > 1 ? "" : "s"} “${tw.slice(tr.i)}”, which matches nothing. Stuck, although the word can be built.`], { raw: true, list: toy, word: tw, pieces: tr.c, stuck: tr.i });
    const top = words.reduce((a, b) => b.length > a.length ? b : a, ""), gaps = top.length - 1;
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], [`Từ dài nhất có ${top.length} chữ, giữa chúng có ${gaps} khe, mỗi khe cắt hoặc không: 2 mũ ${gaps} = <b>${(2 ** gaps).toLocaleString("vi-VN")}</b> cách. Từ 30 chữ có hơn <b>500 triệu</b> cách.`, `The longest word has ${top.length} letter${gaps ? "s" : ""} and ${gaps} gap${gaps === 1 ? "" : "s"}, each cut or not: 2 to the ${gaps} = <b>${(2 ** gaps).toLocaleString("en-US")}</b> way${gaps ? "s" : ""}. A 30-letter word has over <b>500 million</b>.`], { raw: true, word: top, gaps: true });

    push(2, ["Ý chính 1: đi từ ngắn đến dài", "Key idea 1: go from short to long"], ["Mảnh nào cũng <b>ngắn hơn</b> từ được ghép. Vậy xếp theo độ dài, và chỉ tra trong các từ <b>đã xét trước</b>. Từ đang xét chưa có trong đó, nên không thể tự khớp với chính nó.", "Every piece is <b>shorter</b> than the word it builds. So sort by length and look only among words <b>handled before</b>. The current word is not there yet, so it can never match itself."], { lines: [0, 1] });
    push(2, ["Ý chính 2: đánh dấu từng khe", "Key idea 2: mark every gap"], ["Khe i <b>sáng</b> nếu i chữ đầu ghép được từ các từ đã biết. Khe 0 luôn sáng. Từ một khe sáng, nối thêm một từ đã biết thì khe cuối của nó cũng sáng.", "Gap i is <b>on</b> if the first i letters split into known words. Gap 0 is always on. From a gap that is on, one more known word turns on the gap where it ends."], { word: top, ok: [true], lines: [2, 3, 4, 5, 6] });
    list.forEach((word) => {
      const n = word.length, from = split(word, known), ok = [true], base = { word };
      const on = from.map((v, i) => i).filter((i) => i && from[i] !== undefined);
      if (!on.length) push(2, [`${word}: không ghép được`, `${word}: cannot be built`], known.size ? [`Không đoạn đầu nào của “${word}” là từ đã biết, nên không khe nào sáng. Cho nó vào tập từ đã biết.`, `No beginning of “${word}” is a known word, so no gap turns on. Add it to the known words.`] : [`Đây là từ ngắn nhất, chưa có từ nào trước nó. Chỉ cần cho “${word}” vào tập từ đã biết.`, `This is the shortest word, with none before it. Just add “${word}” to the known words.`], { ...base, ok: [true], failed: true, lines: [1, 2, 3, 4, 5, 8] });
      else {
        let prev = 0;
        on.forEach((i, q) => {
          const j = from[i], piece = word.slice(j, i), miss = i - prev - 1;
          ok[i] = true;
          push(2, [`${word}: khe ${i} sáng`, `${word}: gap ${i} turns on`], [`${miss ? `Khe ${prev + 1}${miss > 1 ? ` ${miss > 2 ? "đến" : "và"} ${i - 1}` : ""} không ghép được. ` : ""}Khe ${j} đang sáng và “<b>${piece}</b>” là từ đã biết, nên ${i} chữ đầu ghép được.`, `${miss ? `Gap${miss > 1 ? `s ${prev + 1} ${miss > 2 ? "to" : "and"} ${i - 1}` : ` ${prev + 1}`} cannot be reached. ` : ""}Gap ${j} is on and “<b>${piece}</b>” is a known word, so the first ${i} letter${i === 1 ? "" : "s"} can be built.`], { ...base, ok: [...ok], arc: [j, i], lines: [3, 4, 5, 6] });
          prev = i;
        });
        if (ok[n]) {
          const c = cuts(from, n);
          result.push(word);
          push(2, [`${word}: ghép được!`, `${word}: built!`], [`Khe cuối sáng. Lần ngược lại: <b>${c.map(([a, b]) => word.slice(a, b)).join(" + ")}</b>. Thêm vào đáp án, rồi cũng cho nó vào tập từ đã biết.`, `The last gap is on. Tracing back: <b>${c.map(([a, b]) => word.slice(a, b)).join(" + ")}</b>. Add it to the answer, and to the known words too.`], { ...base, ok: [...ok], pieces: c, lines: [7, 8] });
        } else push(2, [`${word}: khe cuối không sáng`, `${word}: the last gap stays off`], [`Sau khe ${prev}, không từ đã biết nào nối tới cuối từ. “${word}” không được tính, chỉ cho vào tập từ đã biết.`, `After gap ${prev} no known word reaches the end. “${word}” does not count; just add it to the known words.`], { ...base, ok: [...ok], failed: true, lines: [7, 8] });
      }
      known.add(word);
    });
    if (result.slice().sort().join() !== brute.slice().sort().join()) throw new Error("recorded run differs from checking each word against all others");
    push(3, result.length ? [`Kết quả: ${result.length} từ`, `Result: ${result.length} word${result.length === 1 ? "" : "s"}`] : ["Kết quả: không có từ nào", "Result: no words"], result.length ? [`Các từ ghép được: <b>${result.join(", ")}</b>. Thứ tự nào cũng được chấp nhận.`, `The concatenated word${result.length === 1 ? " is" : "s are"}: <b>${result.join(", ")}</b>. Any order is accepted.`] : ["Không từ nào có khe cuối sáng.", "No word had its last gap turned on."], { lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Từ dài L có khoảng L²/2 cặp khe, mỗi lần tra tốn tối đa L: <b>O(L³)</b> một từ, L tối đa 30 nên vẫn nhỏ. Thêm O(n log n) để sắp xếp.", "A word of length L has about L²/2 pairs of gaps, each lookup costs up to L: <b>O(L³)</b> per word, small as L is at most 30. Sorting adds O(n log n)."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Xét theo <b>đúng thứ tự</b> thì điều kiện “dùng từ khác, ít nhất hai mảnh” tự được bảo đảm. Phần còn lại là bài tách từ quen thuộc.", "Handled in the <b>right order</b>, the condition “other words, at least two pieces” takes care of itself. What is left is the classic word break."]);
    return { words, list, answer: result, steps };
  },

  draw(st, g, { words, list }) {
    const { W } = g, phone = W < 500, shown = st.list || (st.raw ? words : list), wide = (w) => w.length * 8.6 + 16;
    // Words as chips, wrapped and centred.
    const lay = (ws, y) => { const rows = [[]]; let x = 0; for (const w of ws) { if (x + wide(w) > W - 4 && rows.at(-1).length) { rows.push([]); x = 0; } rows.at(-1).push(w); x += wide(w) + 6; } const out = new Map(); rows.forEach((r, i) => { let a = (W - r.reduce((s, w) => s + wide(w) + 6, -6)) / 2; r.forEach((w) => { out.set(w, [a + wide(w) / 2, y + i * 34]); a += wide(w) + 6; }); }); return [out, rows.length]; };
    const [at, r1] = lay(shown, 38), rows = Math.max(r1, lay(words, 38)[1]);
    g.text("t1", W / 2, 11, st.raw ? ["danh sách từ", "the list of words"] : ["xếp từ ngắn đến dài, ô xanh là từ đã biết", "sorted by length, tinted ones are known"], { size: 14 });
    shown.forEach((w) => {
      const [x, y] = at.get(w), cur = st.word === w && !st.gaps, known = !st.raw && st.known.includes(w), won = st.result.includes(w);
      g.box("w" + w, x, y, wide(w), 27, { t: w, size: 15, c: cur ? "red" : won ? "g3" : known ? "g2" : "line", on: cur || won, fill: known || cur || won ? "tint" : "pane", dim: !st.raw && st.part === 2 && !known && !cur && .55, r: 13 });
    });
    const top = 38 + rows * 34 + 46, word = st.word;
    if (word && st.part < 3) {
      const n = word.length, c = Math.min(46, (W - 26) / n), x0 = (W - c * n) / 2, X = (k) => x0 + k * c, y = top + 20, h = Math.min(40, c + 6), piece = (k) => st.pieces?.findIndex(([a, b]) => k >= a && k < b) ?? -1, tone = ["g0", "g1", "g4"];
      [...word].forEach((ch, k) => {
        const p = piece(k), arc = st.arc && k >= st.arc[0] && k < st.arc[1], lost = st.stuck !== undefined && k >= st.stuck;
        g.box("l" + k, X(k) + c / 2, y, c - 4, h, { t: ch, size: Math.min(20, c * .62), c: lost ? "red" : p >= 0 ? tone[p % 3] : arc ? "g0" : "line", fill: p >= 0 || arc || lost ? "tint" : "pane", on: p >= 0 || arc, dash: lost, dim: st.failed && .6 });
      });
      const names = st.pieces || (st.arc ? [st.arc] : []);
      names.forEach(([a, b], p) => {
        const col = st.pieces ? tone[p % 3] : "g0";
        g.line("b" + p, X(a) + 4, y - h / 2 - 5, X(b) - 4, y - h / 2 - 5, { c: col, w: 3 });
        g.text("bn" + p, (X(a) + X(b)) / 2, y - h / 2 - 19, word.slice(a, b), { size: 15, bold: true, c: col });
      });
      if (st.stuck !== undefined) g.text("st", Math.min(W - 30, (X(st.stuck) + X(n)) / 2), y - h / 2 - 17, ["kẹt!", "stuck!"], { size: 15, bold: true, c: "red" });
      if (st.gaps) for (let k = 1; k < n; k++) g.text("gp" + k, X(k), y + h / 2 + 14, "?", { size: 16, c: "red", bold: true });
      if (st.ok) for (let k = 0; k <= n; k++) {
        const lit = !!st.ok[k], hot = st.arc?.includes(k), yy = y + h / 2 + 18;
        g.box("d" + k, X(k), yy, hot ? 20 : 14, hot ? 20 : 14, { r: 10, c: lit ? "g2" : "line", fill: lit ? "solid" : "pane" });
        g.text("dn" + k, X(k), yy + 19, String(k), { size: 13, c: hot ? "red" : lit ? "g2" : "soft", bold: lit });
      }
    }
    // What has been found.
    const yr = st.part === 3 ? top + 6 : top + 116;
    if (!st.raw) {
      g.text("rt", W / 2, yr, st.result.length ? ["đáp án", "answer"] : ["đáp án: chưa có từ nào", "answer: nothing yet"], { size: 15, bold: true, c: "g3" });
      const [pos] = lay(st.result, yr + 28);
      st.result.forEach((w) => g.box("r" + w, ...pos.get(w), wide(w), 27, { t: w, size: 15, c: "g3", fill: "solid", r: 13, from: at.get(w) }));
    }
    g.text("floor", 0, top + 158 + (phone && lay(words.filter((w) => w.length > 6), 0)[1] > 1 ? 34 : 0), "");
  },
};
