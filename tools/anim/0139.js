const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 139, Word Break. The gaps between letters are marks that light up when the text before them can be cut into dictionary words; each word is a bridge from one lit mark to the next. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["goalspecial", ["go", "goal", "goals", "special"]] },
    none: { name: ["Không cắt được", "Cannot be cut"], input: ["catsandog", ["cats", "dog", "sand", "and", "cat"]] },
    leet: { name: ["Dùng lại từ", "A word used twice"], input: ["penapplepen", ["apple", "pen"]] },
  },
  random() {
    const pick = (a) => a[Math.floor(Math.random() * a.length)], pools = [["car", "cars", "sand", "and", "do", "dog"], ["go", "goal", "all", "also", "so", "pen"], ["a", "ab", "aba", "bb", "bab"], ["is", "island", "land", "and", "this", "his"]];
    for (;;) {
      const words = pick(pools).slice().sort(() => Math.random() - .5).slice(0, 3 + Math.floor(Math.random() * 2));
      let s = "";
      while (s.length < 7) s += pick(words);
      if (Math.random() < .35) { const k = 1 + Math.floor(Math.random() * (s.length - 1)); s = s.slice(0, k) + s.slice(k + 1); }
      if (s.length <= 11) return [s, words];
    }
  },
  code: [
    "words = set(wordDict)",
    "lengths = sorted({len(w) for w in words})",
    ["# ok[i]: i chữ đầu cắt được thành các từ", "# ok[i]: the first i letters can be cut"],
    "ok = [False] * (n + 1)",
    "ok[0] = True",
    "for i in range(1, n + 1):",
    "    for length in lengths:",
    "        if length > i: break",
    "        j = i - length",
    "        if ok[j] and s[j:i] in words:",
    "            ok[i] = True",
    "            break",
    "return ok[n]",
  ],

  record([s, dict]) {
    const n = s.length, words = new Set(dict), lengths = [...new Set(dict.map((w) => w.length))].sort((a, b) => a - b), steps = [], ok = Array(n + 1).fill(null), from = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), q = (t) => `"${t.length > 24 ? t.slice(0, 21) + "..." : t}"`;
    const ways = n <= 31 ? String(2 ** (n - 1)) : "2^" + (n - 1);

    push(0, ["Cắt chuỗi thành các từ", "Cut the string into words"], [`Có thể cắt ${q(s)} thành từng khúc, mà <b>khúc nào cũng là từ</b> trong từ điển không?`, `Can ${q(s)} be cut into pieces so that <b>every piece is a word</b> of the dictionary?`]);
    push(0, ["Từ được dùng lại thoải mái", "Words may be used again"], ["Mỗi từ dùng <b>bao nhiêu lần cũng được</b>, và không bắt buộc dùng hết. Chỉ cần trả lời true hay false.", "Use each word <b>as often as you like</b>, and you need not use them all. The answer is just true or false."]);

    const greedy = [];
    let g = 0;
    while (g < n) { const L = lengths.slice().reverse().find((l) => words.has(s.slice(g, g + l)) && g + l <= n); if (!L) break; greedy.push([g, g + L]); g += L; }
    const took = greedy.slice(0, 4).map(([a, b]) => q(s.slice(a, b))).join(", ") + (greedy.length > 4 ? "..." : "");
    push(1, ["Luôn lấy từ dài nhất?", "Always take the longest word?"], g === n ? [`Ở đây lấy ${took} thì <b>tình cờ</b> vừa hết. Nhưng từ dài có thể ăn mất chữ mà từ sau cần, nên không chắc.`, `Here taking ${took} <b>happens</b> to fit. But a long word may eat a letter the next word needs, so it is not safe.`]
      : greedy.length ? [`Lấy ${took} thì còn ${q(s.slice(g))} và <b>bị kẹt</b>. Nhưng kẹt chưa có nghĩa là không cắt được: có thể nên lấy từ ngắn hơn.`, `Taking ${took} leaves ${q(s.slice(g))} and we are <b>stuck</b>. That proves nothing: a shorter word might have been better.`]
        : ["Ở đây không từ nào khớp ngay từ đầu. Nói chung, từ dài có thể <b>ăn mất chữ</b> mà từ sau cần.", "Here no word fits at the very start. In general, a long word may <b>eat a letter</b> that the next word needs."], { greedy, stuck: g });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], [`Mỗi khe giữa hai chữ có thể cắt hoặc không: ${n - 1} khe là <b>${ways}</b> cách. Thêm một chữ là số cách gấp đôi.`, `Each gap between letters is cut or not: ${n - 1} gap${n === 2 ? "" : "s"} make${n === 2 ? "s" : ""} <b>${ways}</b> way${ways === "1" ? "" : "s"}. One more letter doubles that.`], { gaps: true });

    push(2, ["Ý chính: thắp sáng các mốc", "Key idea: light up the marks"], ["Đặt một mốc ở mỗi khe. Mốc i <b>sáng</b> nếu i chữ đầu cắt được. Cắt kiểu nào không quan trọng, chỉ cần <b>sáng hay tắt</b>.", "Put a mark at every gap. Mark i is <b>on</b> if the first i letters can be cut. How they are cut does not matter, only <b>on or off</b>."], { marks: true });
    ok[0] = true;
    push(2, ["Mốc 0 sáng sẵn", "Mark 0 is on from the start"], ["Chưa có chữ nào thì không cần cắt gì. Mỗi từ là một <b>cây cầu</b>: nó nối một mốc sáng tới mốc ở cuối từ.", "With no letters there is nothing to cut. Each word is a <b>bridge</b>: it leads from a lit mark to the mark at its end."], { ok: ok.slice(), at: 0, lines: [0, 1, 2, 3, 4] });
    const look = (i) => { const tries = []; for (const L of lengths) { if (L > i) break; const j = i - L, w = words.has(s.slice(j, i)); tries.push({ j, w, on: ok[j], hit: ok[j] && w }); if (ok[j] && w) { ok[i] = true; from[i] = j; break; } } if (!ok[i]) ok[i] = false; return tries; };
    const dull = (i) => lengths.every((L) => L > i || !words.has(s.slice(i - L, i)));
    let quiet = 0;
    for (let i = 1; i <= n; i++) {
      // After one mark where no word ends, the ones like it that follow are taken together.
      let first = i;
      if (dull(i) && quiet++) while (i < n && dull(i + 1)) look(i++);
      const tries = look(i), base = { ok: ok.slice(), from: from.slice(), at: i, first, tries, lines: tries.length ? [5, 6, 7, 8, 9, ...(ok[i] ? [10, 11] : [])] : [5, 6, 7] };
      if (!dull(i)) quiet = 0;
      if (first < i) push(2, [`Mốc ${first} tới ${i}: đều tắt`, `Marks ${first} to ${i}: all off`], ["Không từ nào kết thúc ở các mốc này, nên tua nhanh. Hình vẽ các khúc đã thử ở mốc cuối.", "No word ends at any of these marks, so we fast-forward. The picture shows the pieces tried at the last one."], base);
      else if (ok[i]) { const w = s.slice(from[i], i); push(2, [`Mốc ${i}: sáng!`, `Mark ${i}: on!`], [`Từ <b>${w}</b> kết thúc ở đây và bắt đầu ở mốc ${from[i]} <b>đang sáng</b>. Vậy ${i} chữ đầu cắt được.`, `The word <b>${w}</b> ends here and starts at mark ${from[i]}, which is <b>on</b>. So the first ${i === 1 ? "letter" : i + " letters"} can be cut.`], base); }
      else { const near = tries.find((t) => t.w); push(2, [`Mốc ${i}: tắt`, `Mark ${i}: off`], !tries.length ? [`Mới có ${i} chữ, mà từ ngắn nhất dài ${lengths[0]}. Chưa từ nào kết thúc ở đây được.`, `Only ${i} letter${i === 1 ? "" : "s"} so far, and the shortest word has ${lengths[0]}. No word can end here.`]
        : near ? [`Có từ <b>${s.slice(near.j, i)}</b> kết thúc ở đây, nhưng mốc ${near.j} ở đầu từ <b>đang tắt</b>, nên không ai đi tới được cây cầu này.`, `The word <b>${s.slice(near.j, i)}</b> ends here, but mark ${near.j} at its start is <b>off</b>, so nothing can reach this bridge.`]
          : [`Thử từng độ dài có trong từ điển. Không khúc nào kết thúc ở đây <b>là một từ</b>.`, `Try each length found in the dictionary. No piece ending here <b>is a word</b>.`], base); }
    }
    const answer = ok[n], path = [];
    if (answer) for (let i = n; i > 0; i = from[i]) path.unshift([from[i], i]);
    if (path.some(([a, b]) => !words.has(s.slice(a, b)))) throw new Error("bad cut");

    const last = { ok: ok.slice(), from: from.slice(), path, at: n, lines: [12] }, best = ok.lastIndexOf(true), cut = path.slice(0, 6).map(([a, b]) => s.slice(a, b)).join(" + ") + (path.length > 6 ? " + ..." : "");
    push(3, ["Xong", "Done"], answer ? [`Mốc cuối ${n} sáng, đáp án là <b>true</b>. Lần theo các cây cầu: <b>${cut}</b>.`, `The last mark ${n} is on, so the answer is <b>true</b>. Following the bridges: <b>${cut}</b>.`] : [`Mốc cuối ${n} tắt, đáp án là <b>false</b>. Mốc sáng xa nhất là ${best}, từ đó không từ nào nối được tới cuối.`, `The last mark ${n} is off, so the answer is <b>false</b>. The furthest lit mark is ${best}, and no word leads from there to the end.`], last);
    push(3, ["Chi phí", "Cost"], [`${n} mốc, mỗi mốc thử tối đa ${lengths.length} độ dài. Tổng quát là <b>O(n · k · m)</b>: k độ dài khác nhau, từ dài nhất m chữ. Bộ nhớ <b>O(n)</b> cộng từ điển.`, `${n} mark${n === 1 ? "" : "s"}, at most ${lengths.length} length${lengths.length === 1 ? "" : "s"} tried at each. In general <b>O(n · k · m)</b>: k distinct lengths, longest word m. Memory <b>O(n)</b> plus the dictionary.`], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có quá nhiều cách đi, đừng nhớ cách đi. Hãy nhớ <b>những chỗ tới được</b>, và xây chỗ mới từ chỗ cũ.", "When there are too many ways to go, do not store the ways. Store <b>the places you can reach</b> and build new ones from old ones."], last);
    return { s, dict: [...words], lengths, answer, steps };
  },

  draw(st, g, { s, dict, lengths }) {
    const { W } = g, n = s.length, cell = Math.min(62, (W - 28) / n), x0 = (W - cell * n) / 2, X = (i) => x0 + cell * i, chip = (w) => w.length * 9 + 18;
    // The dictionary, wrapped in as many lines as it needs.
    const label = 74, rows = [[]];
    let used = label;
    dict.forEach((w) => { if (used + chip(w) > W && rows.at(-1).length) { rows.push([]); used = label; } rows.at(-1).push(w); used += chip(w) + 6; });
    const wide = Math.max(...rows.map((r) => label + r.reduce((t, w) => t + chip(w) + 6, -6))), left = Math.max(0, (W - wide) / 2);
    const hit = (st.tries || []).find((t) => t.hit), using = hit ? [s.slice(hit.j, st.at)] : (st.path || st.greedy || []).map(([a, b]) => s.slice(a, b));
    g.text("dl", left, 16, ["từ điển", "words"], { a: "start", bold: true, c: "ink" });
    rows.forEach((r, k) => { let x = left + label; r.forEach((w) => { const on = using.includes(w); g.box("d" + w, x + chip(w) / 2, 16 + k * 32, chip(w), 26, { t: w, size: 15, c: on ? "g2" : "line", fill: on ? "tint" : "pane", on }); x += chip(w) + 6; }); });
    const arcs = 16 + (rows.length - 1) * 32 + 20, my = arcs + 72, ly = my + 40, h = Math.min(38, cell);

    const live = st.ok || st.marks, d = Math.min(24, cell - 4);
    [...s].forEach((ch, k) => { const i = k + 1, tail = st.stuck !== undefined && k >= st.stuck, now = st.at && !st.path && k < st.at && hit && k >= hit.j; g.box("c" + k, X(k + .5), ly, cell - 4, h, { t: ch, size: Math.min(20, cell * .58), c: tail ? "red" : now ? "g2" : "line", fill: tail || now ? "tint" : "pane", dim: st.tries && i > st.at ? .5 : false }); });
    if (live) for (let i = 0; i <= n; i++) {
      const v = st.ok ? st.ok[i] : null, now = st.at === i || st.first <= i && i <= st.at;
      g.box("m" + i, X(i), my, d, d, { t: String(i), size: 13, r: d / 2, c: v ? "g2" : now ? "red" : "line", fill: v ? "solid" : "pane", ink: v ? undefined : "ink", dash: v === null, on: now, pop: st.at === i });
      g.line("k" + i, X(i), my + d / 2 + 1, X(i), ly - h / 2 + 2, { c: v ? "g2" : "line", w: v ? 3 : 1 });
    }
    const bridge = (key, a, b, o) => g.line(key, X(a) + 2, (live ? my - d / 2 : ly - h / 2) - 3, X(b) - 2, (live ? my - d / 2 : ly - h / 2) - 3, { bend: Math.min(50, 14 + (b - a) * 5), arrow: true, ...o });
    if (st.from) st.from.forEach((a, b) => { const on = st.path ? st.path.some(([, e]) => e === b) : hit && b === st.at; if (a !== undefined) bridge("a" + b, a, b, { c: "g2", w: on ? 4 : 2, dim: st.path && !on }); });
    if (st.greedy) st.greedy.forEach(([a, b]) => { bridge("a" + b, a, b, { c: "g1", w: 3 }); });
    if (st.gaps) for (let i = 1; i < n; i++) { g.line("k" + i, X(i), ly - h / 2 - 12, X(i), ly + h / 2 + 12, { c: "red", dash: true }); g.text("m?" + i, X(i), ly - h / 2 - 22, "?", { c: "red", bold: true, size: 14 }); }

    // The pieces tried for this mark, each under the letters it covers.
    const base = ly + h / 2 + 20;
    (st.tries || []).forEach((t, k) => {
      const y = base + k * 30, a = X(t.j), b = X(st.at), c = t.hit ? "g2" : t.w ? "g1" : "line", piece = s.slice(t.j, st.at);
      const why = t.hit ? [`là từ, mốc ${t.j} sáng`, `a word, mark ${t.j} on`] : t.w ? [`là từ, mốc ${t.j} tắt`, `a word, mark ${t.j} off`] : t.on ? ["không phải từ", "not a word"] : [`mốc ${t.j} tắt`, `mark ${t.j} is off`];
      // The reason stands beside the piece where there is room, otherwise inside it.
      const need = g.t(why).length * 7.6 + 8, side = b + need < W ? "start" : a - need > 0 ? "end" : "";
      g.box("t" + k, (a + b) / 2, y, b - a - 4, 25, { t: side ? piece : `${piece}: ${g.t([`mốc ${t.j} ${t.on ? "sáng" : "tắt"}`, `mark ${t.j} ${t.on ? "on" : "off"}`])}`, size: side ? 15 : 14, c, fill: t.w ? "tint" : "pane", on: t.w });
      if (side) g.text("w" + k, side === "start" ? b + 6 : a - 6, y, why, { a: side, size: 14, bold: t.w, c: t.hit ? "g2" : t.w ? "g1" : "soft" });
    });
    g.text("floor", 0, base + Math.max(1, lengths.length) * 30 - 14, "");
  },
};
