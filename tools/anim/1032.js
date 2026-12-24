const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1032, Stream of Characters. Words are stored backwards in a trie and every new letter walks it from newest to oldest. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a trie visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["an", "ten", "to"], "anintento"] },
    overlap: { name: ["Từ lồng nhau", "Nested words"], input: [["b", "ab", "cca"], "accab"] },
    none: { name: ["Không khớp", "No match"], input: [["dog", "cat"], "cadog"] },
  },
  input: ([, args]) => [args[0][0], args.slice(1).map((x) => x[0]).join("")],
  expected: (c) => c.output.slice(1),
  random() {
    const R = (a) => Math.floor(Math.random() * a), L = () => "abc"[R(3)], words = new Set(); while (words.size < 3) words.add(Array.from({ length: 2 + R(2) }, L).join(""));
    return [[...words], Array.from({ length: 6 + R(3) }, L).join("")];
  },
  code: [
    "for w in words:",
    "    node = root",
    ["    for ch in reversed(w):          # viết ngược", "    for ch in reversed(w):          # backwards"],
    "        node = node.setdefault(ch, {})",
    "    node['$'] = True",
    "def query(letter):",
    "    recent.appendleft(letter); node = root",
    ["    for ch in recent:               # mới nhất trước", "    for ch in recent:               # newest first"],
    "        node = node.get(ch)",
    "        if node is None: return False",
    "        if '$' in node: return True",
    "    return False",
  ],

  record([words, stream]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, rev = (w) => [...w].reverse().join("");
    const nodes = [{ ch: "", d: 0, kids: new Map(), par: -1 }], add = (w) => { let u = 0; for (const c of [...w].reverse()) { if (!nodes[u].kids.has(c)) { nodes[u].kids.set(c, nodes.length); nodes.push({ ch: c, d: nodes[u].d + 1, kids: new Map(), par: u }); } u = nodes[u].kids.get(c); } nodes[u].end = w; return nodes.length; }, sizes = words.map(add), n = stream.length, long = Math.max(...words.map((w) => w.length));
    const res = [...stream].map((c, i) => { let u = 0; const path = []; for (let k = i; k >= 0 && k > i - long; k--) { const v = nodes[u].kids.get(stream[k]); if (v === undefined) return { ok: false, path, miss: k }; path.push(v); u = v; if (nodes[u].end) return { ok: true, path, word: nodes[u].end }; } return { ok: false, path }; });
    const answer = res.map((r) => r.ok); answer.forEach((v, i) => { if (v !== words.some((w) => stream.slice(0, i + 1).endsWith(w))) throw new Error("a plain check disagrees at " + i); });
    let leaf = 0; (function place(u) { const k = [...nodes[u].kids.values()]; if (!k.length) { nodes[u].x = leaf++; return; } k.forEach(place); nodes[u].x = (nodes[k[0]].x + nodes[k.at(-1)].x) / 2; })(0);
    const hit = res.findIndex((r) => r.ok), h = hit < 0 ? n - 1 : hit, yes = answer.filter(Boolean).length, w0 = words[0];

    push(0, ["Danh sách từ và dòng chữ", "Words and a stream"], [`Có <b>${s(words.length, "từ", "từ")}</b> cho trước. Các chữ cái <b>đến lần lượt từng chữ</b>.`, `<b>${s(words.length, "word is", "words are")}</b> given. Letters then <b>arrive one at a time</b>.`], { list: true, upto: -1 });
    push(0, ["Có từ nào vừa kết thúc?", "Did a word just end?"], hit < 0 ? ["Sau mỗi chữ phải trả lời ngay: <b>phần cuối</b> của dòng chữ có là một từ trong danh sách không?", "After each letter, answer at once: does the stream <b>end with</b> one of the words?"] : [`Sau mỗi chữ phải trả lời ngay: dòng chữ có <b>kết thúc bằng một từ</b> không? Ở đây có, đó là <b>${res[h].word}</b>.`, `After each letter, answer at once: does the stream <b>end with a word</b>? Here it does, with <b>${res[h].word}</b>.`], { list: true, upto: h, tail: hit < 0 ? 0 : res[h].word.length, hot: res[h].word });
    push(1, ["So với từng từ một?", "Compare with every word?"], ["Mỗi chữ mới lại so phần cuối với <b>mọi từ</b>. Danh sách tới 2000 từ dài 200 chữ và 40 000 lần hỏi thì quá chậm.", "Each new letter would check the ending against <b>every word</b>. With 2000 words of 200 letters and 40,000 queries that is too slow."], { list: true, upto: h, all: true });
    push(2, ["Từ phải kết thúc ở chữ mới nhất", "A match ends at the newest letter"], [`Vậy hãy đọc <b>ngược từ chữ mới nhất</b>. Ta viết ngược mọi từ, ví dụ ${w0} thành <b>${rev(w0)}</b>.`, `So read <b>backwards from the newest letter</b>. Write every word in reverse, so ${w0} becomes <b>${rev(w0)}</b>.`], { list: true, upto: -1, back: true, lines: [2] });
    const show = Math.min(words.length, 4);
    for (let i = 0; i < show; i++) { const from = i ? sizes[i - 1] : 1, reuse = words[i].length - (sizes[i] - from); push(2, [`Thêm ${words[i]} vào cây chữ`, `Add ${words[i]} to the trie`], [`Đi từ gốc theo <b>${[...rev(words[i])].join(" → ")}</b> rồi đánh dấu chỗ hết từ.${reuse > 0 ? ` Phần đầu <b>dùng chung ${reuse} nút</b> đã có.` : ""}`, `Go from the root along <b>${[...rev(words[i])].join(" → ")}</b> and mark where the word ends.${reuse > 0 ? ` The first <b>${s(reuse, "node is", "nodes are")} shared</b>.` : ""}`], { trie: sizes[i], fresh: from, ends: i + 1, upto: -1, lines: [0, 2, 3, 4] }); }
    if (words.length > show) push(2, [`Thêm ${words.length - show} từ còn lại`, `Add the other ${words.length - show}`], ["Làm <b>y như vậy</b> với các từ sau.", "Insert the rest <b>the same way</b>."], { trie: nodes.length, fresh: sizes[show - 1], ends: words.length, upto: -1, lines: [0, 3, 4] });
    const KEEP = 12, full = { trie: nodes.length, ends: words.length };
    res.slice(0, KEEP).forEach((r, i) => {
      const c = stream[i], read = r.path.map((v) => nodes[v].ch).join(" → "), m = r.miss;
      push(2, [`Chữ ${c}: ${r.ok ? "có" : "không"}`, `Letter ${c}: ${r.ok ? "yes" : "no"}`], r.ok ? [`Đọc ngược <b>${read}</b> thì gặp dấu hết từ. Dòng chữ vừa kết thúc bằng <b>${r.word}</b>.`, `Reading back <b>${read}</b> reaches a word end. The stream now ends with <b>${r.word}</b>.`] : m === i ? [`Từ gốc <b>không có nhánh ${c}</b>, tức không từ nào kết thúc bằng ${c}.`, `The root <b>has no branch ${c}</b>, so no word ends with ${c}.`] : m !== undefined ? [`Đọc ngược được ${read}, rồi tới ${stream[m]} thì <b>không có nhánh</b>.`, `Reading back gives ${read}, but then ${stream[m]} <b>has no branch</b>.`] : [`Đọc ngược được ${read} nhưng <b>hết chữ</b> mà chưa gặp dấu hết từ.`, `Reading back gives ${read}, but we <b>run out of letters</b> before a word end.`], { ...full, upto: i, tail: r.path.length, miss: m, path: r.path, ok: r.ok, ans: i, lines: r.ok ? [5, 6, 7, 8, 10] : m !== undefined ? [5, 6, 7, 8, 9] : [6, 7, 8, 11] });
    });
    if (n > KEEP) push(2, [`Còn ${n - KEEP} chữ nữa`, `${s(n - KEEP, "letter", "letters")} to go`], ["Mỗi chữ lại đi <b>một lượt từ gốc</b> như vậy.", "Each one does <b>the same walk from the root</b>."], { ...full, upto: n - 1, ans: n - 1, lines: [5, 7, 8] });
    const end = { ...full, upto: n - 1, ans: n - 1, final: true };
    push(3, ["Kết quả", "Result"], [yes ? `Có <b>${yes} lần</b> dòng chữ kết thúc bằng một từ, trong ${n} lần hỏi.` : `Trong ${n} lần hỏi, <b>không lần nào</b> khớp.`, yes ? `The stream ended with a word <b>${s(yes, "time", "times")}</b> in ${s(n, "query", "queries")}.` : `<b>None</b> of the ${s(n, "query", "queries")} matched.`], { ...end, lines: [10, 11] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần hỏi đi tối đa bằng <b>độ dài từ dài nhất</b>: O(W), dù danh sách có bao nhiêu từ. Cây chữ tốn bằng <b>tổng số chữ</b> của các từ.", "A query walks at most <b>the longest word</b>: O(W), however many words there are. The trie takes <b>the total number of letters</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần khớp <b>phần cuối</b> thì lưu từ viết ngược. Khi đó khớp phần cuối trở thành <b>khớp phần đầu</b>, đúng việc cây chữ làm tốt.", "To match <b>endings</b>, store the words reversed. Ending checks turn into <b>prefix checks</b>, which is what a trie does well."], end);
    return { answer, steps, words, stream, nodes, res, leaves: leaf };
  },

  draw(st, g, { words, stream, nodes, res, leaves }) {
    const { W } = g, side = W > 640, cx = W / 2, n = stream.length, w = Math.min(side ? 56 : 46, (W - 6) / n), X = (i) => cx + (i - (n - 1) / 2) * w, deep = Math.max(...nodes.map((v) => v.d));
    g.text("floor", 0, 0, ""); g.text("floor2", 0, Math.max(250, 112 + deep * 54 + 26), "");
    for (let i = 0; i < n; i++) { const seen = i <= st.upto, t = seen && i > st.upto - (st.tail || 0), miss = st.miss === i; g.box("c" + i, X(i), 22, w - 6, 34, { t: seen ? stream[i] : "", size: 19, bold: true, c: miss ? "red" : t ? st.ok === false ? "g1" : "g2" : seen ? "ink" : "line", fill: miss || t ? "tint" : "pane", on: miss || t && i === st.upto }); if (st.ans >= i) g.text("a" + i, X(i), 54, res[i].ok ? ["có", "yes"] : ["–", "–"], { size: 15, bold: res[i].ok, c: res[i].ok ? "g2" : undefined }); }
    if (st.list) {
      const top = 92;
      words.slice(0, 4).forEach((v, r) => { const t = st.back ? [...v].reverse() : [...v], hot = st.hot === v; t.forEach((c, i) => g.box(`w${r}-${st.back ? v.length - 1 - i : i}`, cx + (i - (v.length - 1) / 2) * 38, top + r * 46, 34, 34, { t: c, size: 18, bold: true, c: hot ? "g2" : st.all ? "g1" : st.back ? "g0" : "ink", fill: hot || st.all || st.back ? "tint" : "pane" })); });
      return;
    }
    const u = Math.min(side ? 150 : 96, (W - 60) / Math.max(1, leaves - 1 || 1)), z = 36, NX = (v) => cx - 14 + (v.x - (leaves - 1) / 2) * u, NY = (v) => 98 + v.d * 54, inserted = new Set(words.slice(0, st.ends));
    nodes.slice(0, st.trie).forEach((v, i) => {
      const k = (st.path || []).indexOf(i), on = k >= 0, last = on && k === st.path.length - 1, fresh = st.fresh && i >= st.fresh, isEnd = v.end && inserted.has(v.end), c = on ? st.ok ? "g2" : "g1" : fresh ? "g0" : isEnd ? "g4" : i ? "ink" : "soft";
      if (i) g.line("e" + i, NX(nodes[v.par]), NY(nodes[v.par]), NX(v), NY(v), { c: on ? c : fresh ? "g0" : "soft", w: on || fresh ? 3.5 : 2, layer: 0 });
      g.box("n" + i, NX(v), NY(v), i ? z : 46, i ? z : 30, { t: i ? v.ch : ["gốc", "root"], size: i ? 18 : 15, bold: !!i, r: i ? z / 2 : 8, c, fill: on || fresh || isEnd ? "tint" : "pane", on: last, layer: 1 });
      if (isEnd) g.text("w" + i + "e", NX(v) + z / 2 + 5, NY(v) + 11, v.end, { size: 14, a: "start", bold: true, c: on ? "g2" : "g4", layer: 2 });
    });
  },
};
