const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1128, Number of Equivalent Domino Pairs. Turn every domino small side first, then pair it with the equal ones seen before. Viewers play, pause, step or scrub, switch language, change speed and try random dominoes. It reads like a hash map counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [2, 1], [3, 4], [1, 2], [5, 6]]] },
    four: { name: ["Bốn quân như nhau", "Four alike"], input: [[[9, 1], [1, 9], [9, 1], [1, 9]]] },
    none: { name: ["Không có cặp nào", "No pairs"], input: [[[1, 1], [2, 2], [3, 3]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(3) }, () => [1 + f(3), 1 + f(3)])]; },
  code: [
    "count, pairs = {}, 0",
    "for a, b in dominoes:",
    "    key = (min(a, b), max(a, b))",
    "    pairs += count.get(key, 0)",
    "    count[key] = count.get(key, 0) + 1",
    "return pairs",
  ],

  record([D]) {
    const n = D.length, steps = [], count = {}, turned = [], key = ([a, b]) => a <= b ? `${a}|${b}` : `${b}|${a}`;
    // Reference answer: test every pair.
    let plain = 0, pairs = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if ((D[i][0] === D[j][0] && D[i][1] === D[j][1]) || (D[i][0] === D[j][1] && D[i][1] === D[j][0])) plain++;
    const calc = () => [{ c: "g2", t: [`số cặp <strong>${pairs}</strong>`, `pairs <strong>${pairs}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, turned: [...turned], links: [], ...extra });

    push(0, ["Có bao nhiêu cặp domino như nhau?", "How many pairs of equal dominoes?"], ["Quân domino <b>xoay được</b>: [1, 2] và [2, 1] là một. Đếm số cặp giống nhau.", "A domino <b>can be turned</b>: [1, 2] and [2, 1] are the same. Count the equal pairs."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], plain ? ["Mỗi đường nối là một cặp.", "Each arc is one pair."] : ["Không hai quân nào giống nhau.", "No two are alike."], { links: D.flatMap((d, j) => D.slice(0, j).map((e, i) => key(e) === key(d) ? [i, j] : null).filter(Boolean)) });
    push(1, ["So từng cặp?", "Compare every pair?"], [`${n * (n - 1) / 2} cặp, mỗi cặp phải so <b>hai chiều</b>: <b>O(n²)</b>.`, `${n * (n - 1) / 2} pair${n * (n - 1) / 2 === 1 ? "" : "s"}, each compared <b>both ways</b>: <b>O(n²)</b>.`]);
    push(1, ["Xoay cho số nhỏ đứng trước", "Turn the small side first"], ["Khi đó quân giống nhau có <b>cùng một khóa</b>. Quân mới ghép được với <b>mọi quân cùng khóa đã gặp</b>.", "Then equal dominoes share <b>one key</b>. A new one pairs with <b>every earlier one of its key</b>."]);

    push(2, ["Chưa gặp quân nào", "Nothing seen yet"], ["Bảng đếm trống.", "The table is empty."], { calc: calc(), lines: [0] });
    D.forEach(([a, b], j) => {
      const k = key(D[j]), old = count[k] ?? 0, flip = a > b;
      pairs += old; count[k] = old + 1; turned.push(j);
      const vi = flip ? `Xoay [${a}, ${b}] thành [${b}, ${a}]. ` : "", en = flip ? `Turn [${a}, ${b}] into [${b}, ${a}]. ` : "", name = `[${k.replace("|", ", ")}]`;
      push(2, [`${name} đã gặp ${old} lần`, `${name} was seen ${old} time${old === 1 ? "" : "s"}`], old ? [`${vi}Thêm <b>${old} cặp</b>.`, `${en}That adds <b>${old} pair${old === 1 ? "" : "s"}</b>.`] : [`${vi}Quân đầu tiên của loại này.`, `${en}The first of its kind.`], { j, links: D.slice(0, j).map((e, i) => key(e) === k ? [i, j] : null).filter(Boolean), calc: calc(), lines: [1, 2, 3, 4] });
    });
    if (pairs !== plain) throw new Error("recorded run differs from testing every pair");

    push(3, ["Xong", "Done"], [`Trả về <b>${pairs}</b>.`, `Return <b>${pairs}</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi quân một bước: thời gian <b>O(n)</b>. Chỉ có 45 loại domino nên bộ nhớ <b>O(1)</b>.", "One step per domino: <b>O(n)</b> time. With only 45 kinds, memory is <b>O(1)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai bước quen thuộc: <b>đưa về dạng chuẩn</b>, rồi <b>đếm những cái đã gặp</b>. Bài 1512 chỉ cần bước thứ hai.", "Two familiar moves: <b>normalise</b>, then <b>count what came before</b>. 1512 needs just the second."]);
    return { D, answer: pairs, steps };
  },

  draw(st, g, { D }) {
    const { W } = g, n = D.length, p = Math.min(74, (W - 10) / Math.max(n, 4)), w = Math.min(44, p - 6), y = 92, X = (i) => W / 2 + (i - (n - 1) / 2) * p, C = ["g0", "g1", "g3", "g4", "g2"], keys = [...new Set(D.map(([a, b]) => Math.min(a, b) * 10 + Math.max(a, b)))], tone = ([a, b]) => C[keys.indexOf(Math.min(a, b) * 10 + Math.max(a, b)) % 5];
    D.forEach((d, i) => { const t = st.turned.includes(i), flip = t && d[0] > d[1], now = st.j === i, c = tone(d), [ya, yb] = flip ? [y + w / 2, y - w / 2] : [y - w / 2, y + w / 2]; g.box("o" + i, X(i), y, w + 4, w * 2 + 4, { t: "", c, fill: t ? "tint" : "pane", on: now, r: 9, layer: 0, dim: st.part === 2 && !t && .5 }); g.line("m" + i, X(i) - w / 2 + 4, y, X(i) + w / 2 - 4, y, { c, w: 2, layer: 1 }); g.text("a" + i, X(i), ya, String(d[0]), { size: w * .52, bold: true, dim: st.part === 2 && !t && .5 }); g.text("b" + i, X(i), yb, String(d[1]), { size: w * .52, bold: true, dim: st.part === 2 && !t && .5 }); });
    st.links.forEach(([i, j]) => g.line(`l${i}_${j}`, X(i), y - w - 6, X(j), y - w - 6, { bend: Math.min(34, 10 + (j - i) * 6), c: "g2", w: 3 }));
    g.text("floor", 0, y + w + 14, "");
  },
};
