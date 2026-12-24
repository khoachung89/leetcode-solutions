const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1434, Number of Ways to Wear Different Hats to Each Other. Hats are handed out one by one while a table counts the ways for every group of people already served. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a bitmask dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3], [2, 3], [1, 3, 4]]] },
    single: { name: ["Chỉ một cách", "Only one way"], input: [[[3, 4], [4, 5], [5]]] },
    none: { name: ["Không đủ mũ", "Not enough hats"], input: [[[1, 2], [1, 2], [2]]] },
  },
  random() { const h = 4 + Math.floor(Math.random() * 2); return [Array.from({ length: 3 }, () => { const l = []; while (!l.length) for (let x = 1; x <= h; x++) if (Math.random() < 0.55) l.push(x); return l; })]; },
  code: [
    ["dp[nhóm rỗng] = 1      # dp[mask]: số cách cho nhóm mask", "dp[nobody] = 1         # dp[mask]: ways to serve group mask"],
    ["for h in 1 .. 40:      # phát từng loại mũ", "for h in 1 .. 40:      # one hat after another"],
    ["    for mask từ lớn về nhỏ:", "    for mask from large to small:"],
    ["        for p in những người thích h:", "        for p in people who like h:"],
    ["            if p chưa có trong mask:", "            if p is not in mask:"],
    "                dp[mask | p] += dp[mask]",
    ["return dp[tất cả mọi người]", "return dp[everyone]"],
  ],

  record([hats]) {
    const n = hats.length, M = 1000000007, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), kinds = [...new Set(hats.flat())].sort((a, b) => a - b), full = (1 << n) - 1, N = (p) => "ABCDEFGHIJ"[p], small = n <= 4 && kinds.length <= 7, has = hats.map((l) => new Set(l)), who = (l, a) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} ${a} ${l.at(-1)}`);
    const dp = Array(1 << n).fill(0); dp[0] = 1; const log = []; for (const h of kinds) { const old = dp.slice(), fans = hats.map((_, p) => p).filter((p) => has[p].has(h)); for (let b = full; b >= 0; b--) if (dp[b]) for (const p of fans) if (!((b >> p) & 1)) dp[b | (1 << p)] = (dp[b | (1 << p)] + dp[b]) % M; if (small) log.push({ h, fans, old, now: dp.slice() }); }
    const ans = dp[full], prod = hats.reduce((a, l) => a * l.length, 1); if (prod <= 20000) { let z = 0; const go = (p, used) => { if (p === n) { z++; return; } for (const h of hats[p]) if (!used.includes(h)) go(p + 1, [...used, h]); }; go(0, []); if (z !== ans) throw new Error(`trying every choice gives ${z}, not ${ans}`); }

    push(0, ["Mỗi người một mũ khác nhau", "A different hat for everyone"], [`Có ${n} người và 40 loại mũ, mỗi người chỉ đội những mũ mình thích. Có bao nhiêu cách để <b>ai cũng có mũ và không ai trùng ai</b>?`, `There ${n === 1 ? "is 1 person" : `are ${n} people`} and 40 kinds of hats; each person wears only hats they like. In how many ways can <b>everyone wear a hat, all different</b>?`], small ? { grid: true } : {});
    push(1, ["Chọn cho từng người?", "Choose person by person?"], [`Phải nhớ <b>mũ nào đã dùng</b>. Có 40 loại mũ nên có 2<sup>40</sup> tình huống, hơn <b>một nghìn tỉ</b>.`, `You would have to remember <b>which hats are used</b>. With 40 kinds that is 2<sup>40</sup> cases, over <b>one trillion</b>.`], small ? { grid: true } : {});
    push(2, ["Lật lại: phát từng chiếc mũ", "Flip it: hand out the hats"], [`Tối đa chỉ có 10 người, nên hãy nhớ <b>ai đã có mũ</b>: nhiều nhất 1024 nhóm. Ban đầu chưa ai có mũ: <b>1 cách</b>.`, `There are at most 10 people, so remember <b>who already has a hat</b>: 1024 groups at most. At first nobody has one: <b>1 way</b>.`], small ? { grid: true, dp: [1, ...Array(full).fill(0)], up: [0], lines: [0] } : { lines: [0] });
    if (small) for (const { h, fans, old, now } of log) { const up = now.map((_, b) => b).filter((b) => now[b] !== old[b]), t = up.at(-1), src = up.length ? fans.filter((p) => (t >> p) & 1 && old[t ^ (1 << p)]).map((p) => t ^ (1 << p)) : [], f = fans.map(N); push(2, [`Mũ ${h}`, `Hat ${h}`], up.length ? [`<b>${who(f, "và")}</b> thích mũ này. Bỏ qua nó, hoặc đưa cho <b>một người chưa có mũ</b>, rồi cộng số cách <b>cũ</b> vào nhóm mới.`, `<b>${who(f, "and")}</b> ${f.length === 1 ? "likes" : "like"} this hat. Skip it, or give it to <b>someone without a hat</b> and add the <b>old</b> count to the new group.`] : [`<b>${who(f, "và")}</b> thích mũ này, nhưng không nhóm nào thay đổi.`, `<b>${who(f, "and")}</b> ${f.length === 1 ? "likes" : "like"} this hat, but no group changes.`], { grid: true, h, old, dp: now, up, src, hot: t, calc: up.length ? [{ t: `${[old[t], ...src.map((b) => old[b])].join(" + ")} = ${now[t]}`, c: "g1" }] : [], lines: [1, 2, 3, 4, 5] }); }
    else push(2, ["Phát lần lượt từng mũ", "One hat after another"], ["Mỗi mũ: bỏ qua, hoặc đưa cho một người thích nó mà chưa có mũ.", "For each hat: skip it, or give it to one person who likes it and has none."], { lines: [1, 2, 3, 4, 5] });
    const E = small ? { grid: true, dp: dp.slice(), win: true } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], ans ? [`Nhóm có đủ mọi người: <b>${ans} cách</b>.`, `The group with everyone in it: <b>${ans} ${ans === 1 ? "way" : "ways"}</b>.`] : ["Nhóm đủ mọi người vẫn là 0: <b>không cách nào</b>.", "The group with everyone stays at 0: <b>no way</b>."], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["40 mũ × 2<sup>n</sup> nhóm × n người: với 10 người chỉ khoảng <b>400 000 bước</b>.", "40 hats × 2<sup>n</sup> groups × n people: for 10 people about <b>400,000 steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Ghép hai phía với nhau? Hãy nhớ trạng thái của <b>phía ít hơn</b>, và duyệt lần lượt phía nhiều hơn.", "Matching two sides? Remember the state of <b>the smaller side</b> and walk through the larger one."], E);
    return { answer: ans, steps, n, hats, kinds, has, N, full };
  },

  draw(st, g, { n, hats, kinds, has, N, full }) {
    const { W } = g, side = W > 640; if (!st.grid) { g.text("big", W / 2, 60, [`${n} người, ${kinds.length} loại mũ được thích`, `${n} people, ${kinds.length} kinds of hats liked`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 56, u = Math.min(46, (W - lab - 8) / kinds.length), x0 = (W - lab - u * kinds.length) / 2 + lab, h = 32, y0 = 46; g.text("hl", x0 - 10, 14, ["mũ", "hat"], { size: 14, a: "end" });
    kinds.forEach((k, j) => { const on = k === st.h, past = st.h !== undefined && k < st.h; g.text("k" + j, x0 + (j + 0.5) * u, 14, String(k), { size: 17, bold: true, c: on ? "g1" : "ink", dim: past }); hats.forEach((_, p) => { const y = has[p].has(k); g.box(`g${p}-${j}`, x0 + (j + 0.5) * u, y0 + p * h, u - 5, h - 5, { t: y ? "✓" : "", size: 16, bold: true, c: y ? (on ? "g1" : "g0") : "soft", fill: y ? "tint" : "none", on: y && on, dim: past, r: 5 }); }); }); hats.forEach((_, p) => g.text("p" + p, x0 - 10, y0 + p * h, N(p), { size: 17, bold: true, a: "end" }));
    const top = y0 + n * h + 34, cols = n > 3 && side ? 8 : Math.min(4, full + 1), rowsN = Math.ceil((full + 1) / cols), cw = Math.min(side ? 120 : 92, (W - 6) / cols), ch = 50, ord = Array.from({ length: full + 1 }, (_, b) => b);
    if (st.dp) { ord.forEach((b, i) => { const x = W / 2 + ((i % cols) - (cols - 1) / 2) * cw, y = top + Math.floor(i / cols) * ch, up = st.up?.includes(b), src = st.src?.includes(b), fin = st.win && b === full, c = fin ? "g2" : b === st.hot ? "g1" : src ? "g2" : up ? "g1" : "soft", nm = Array.from({ length: n }, (_, p) => ((b >> p) & 1 ? N(p) : "")).join(""); g.box("m" + b, x, y, cw - 8, ch - 8, { c, fill: c === "soft" ? "pane" : "tint", on: fin || b === st.hot, dim: !st.dp[b], r: 7 }); g.text("mn" + b, x, y - 10, nm || ["chưa ai", "nobody"], { size: 14, layer: 2, c: c === "soft" ? "soft" : c, dim: !st.dp[b] }); g.text("mv" + b, x, y + 9, st.old && up ? `${st.old[b]} → ${st.dp[b]}` : String(st.dp[b]), { size: 17, bold: true, layer: 2, c: c === "soft" ? "ink" : c, dim: !st.dp[b] }); }); }
    g.text("floor", 0, top + (rowsN - 1) * ch + 32, "");
  },
};
