const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 115, Distinct Subsequences. Every way to pick the letters of t out of s is drawn first, then a table counts them row by row, one letter of s at a time, with arrows showing which two numbers are added. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a dynamic programming table visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["rabbbit", "rabbit"] },
    bag: { name: ["Năm cách", "Five ways"], input: ["babgbag", "bag"] },
    none: { name: ["Không có cách nào", "No way"], input: ["gabba", "bag"] },
  },
  random() {
    const pick = (n) => Array.from({ length: n }, () => "abc"[Math.floor(Math.random() * 3)]).join(""), s = pick(5 + Math.floor(Math.random() * 3)), n = 2 + Math.floor(Math.random() * 2);
    return [s, Math.random() < .75 ? [...s].map((_, i) => i).sort(() => Math.random() - .5).slice(0, n).sort((a, b) => a - b).map((i) => s[i]).join("") : pick(n)];
  },
  code: [
    ["# dp[j]: số cách ghép j chữ đầu của t", "# dp[j]: ways to build the first j letters of t"],
    "dp = [0] * (n + 1)",
    "dp[0] = 1",
    "for c in s:",
    ["    # phải sang trái: mỗi chữ dùng một lần", "    # right to left: use each letter once"],
    "    for j in range(n, 0, -1):",
    "        if t[j - 1] == c:",
    "            dp[j] += dp[j - 1]",
    "return dp[n]",
  ],

  record([s, t]) {
    const m = s.length, n = t.length, steps = [], num = (x, k) => x.toLocaleString(k ? "en" : "vi"), wayEn = (x) => x === 1 ? "way" : "ways";
    // The real run on one row; every row is kept so that it can be shown.
    const dp = Array(n + 1).fill(0), rows = [];
    dp[0] = 1;
    rows.push([...dp]);
    for (const c of s) {
      for (let j = n; j > 0; j--) if (t[j - 1] === c) dp[j] += dp[j - 1];
      rows.push([...dp]);
    }
    const answer = dp[n];
    // Independent check and the ways themselves, for short strings.
    const ways = [];
    if (m <= 14) {
      const go = (i, got) => {
        if (got.length === n) { ways.push(got); return; }
        for (let k = i; k < m; k++) if (s[k] === t[got.length]) go(k + 1, [...got, k]);
      };
      go(0, []);
      if (ways.length !== answer) throw new Error("recorded run differs from listing every way");
    }
    // Same update from left to right: wrong when neighbours in t are equal.
    const wrong = rows.slice(0, m).map((row, r) => { const x = [...row]; for (let j = 1; j <= n; j++) if (t[j - 1] === s[r]) x[j] += x[j - 1]; return x; });
    let demo = wrong.findIndex((x, r) => x.some((v, j) => v !== rows[r + 1][j]));
    const differs = demo >= 0;
    if (!differs) { demo = m - 1; for (let r = 0; r < m; r++) if (rows[r + 1].some((v, j) => v !== rows[r][j])) demo = r; }

    let choose = 1;
    for (let k = 1; k <= n; k++) choose = choose * (m - n + k) / k;
    choose = n > m ? 0 : Math.round(choose);
    const counts = [...t].map((c) => [...s].filter((x) => x === c).length), product = counts.reduce((a, b) => a * b, 1), twin = new Set(t).size < n;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Xóa bớt chữ để còn lại t", "Delete letters to leave t"], [`Xóa một số chữ của <b>${s}</b>, giữ nguyên thứ tự, sao cho còn đúng <b>${t}</b>. Có bao nhiêu <b>cách chọn vị trí</b> khác nhau?`, `Delete some letters of <b>${s}</b>, keeping the order, so that exactly <b>${t}</b> is left. How many <b>choices of positions</b> are there?`], { pair: ways[0] || [] });
    push(0, answer ? [`Ở đây có ${num(answer, 0)} cách`, `Here there ${answer === 1 ? "is" : "are"} ${num(answer, 1)} ${wayEn(answer)}`] : ["Ở đây không có cách nào", "Here there is no way"], answer ? ["Mỗi hàng là một cách, chữ được giữ thì tô màu. Hai cách khác nhau khi <b>vị trí</b> khác nhau, dù chữ giống hệt.", "Each row is one way, with the kept letters coloured. Two ways differ when the <b>positions</b> differ, even if the letters look the same."] : [`Không chọn được “${t}” theo đúng thứ tự từ “${s}”, nên đáp án là 0.`, `The letters of “${t}” cannot be picked in this order from “${s}”, so the answer is 0.`], { ways: true });

    push(1, ["Thử mọi cách chọn thì quá nhiều", "Trying every choice is too much"], choose ? [`Chọn ${n} trong ${m} vị trí: <b>${num(choose, 0)}</b> cách phải thử. Nếu s dài 1000 và t dài 500 thì số cách có tới <b>300 chữ số</b>.`, `Choosing ${n} of ${m} positions: <b>${num(choose, 1)}</b> ${choose === 1 ? "choice" : "choices"} to try. With s of length 1000 and t of length 500, that number has <b>300 digits</b>.`] : [`Ở đây t dài hơn s nên không chọn được. Nhưng nếu s dài 1000 và t dài 500 thì số cách chọn có tới <b>300 chữ số</b>.`, `Here t is longer than s, so nothing can be chosen. But with s of length 1000 and t of length 500, the number of choices has <b>300 digits</b>.`], { pair: [], choose: [num(choose, 0), num(choose, 1)] });
    push(1, ["Nhân số lần xuất hiện? Cũng sai", "Multiply the letter counts? Wrong too"], [`${counts.join(" × ")} = <b>${num(product, 0)}</b>, đáp án đúng là <b>${num(answer, 0)}</b>. ${product === answer ? "Lần này trùng nhau chỉ là may." : `Phép nhân đếm cả những lần chọn <b>sai thứ tự</b>${twin ? " hoặc dùng một chữ hai lần" : ""}.`}`, `${counts.join(" × ")} = <b>${num(product, 1)}</b>, but the right answer is <b>${num(answer, 1)}</b>. ${product === answer ? "They agree here only by luck." : `Multiplying also counts picks in the <b>wrong order</b>${twin ? " or using one letter twice" : ""}.`}`], { pair: [], counts });

    push(2, ["Mỗi chữ của s: bỏ hoặc dùng", "Each letter of s: skip it or use it"], ["Ô là số cách ghép <b>phần đầu của t</b> (cột) từ các chữ của s đã đọc (tới hàng đó). Đọc một chữ, ta <b>bỏ qua</b> nó hoặc dùng nó làm <b>chữ cuối</b>.", "A cell counts the ways to build a <b>beginning of t</b> (column) from the letters of s read so far (down to that row). A new letter is <b>skipped</b> or used as the <b>last letter</b>."], { upto: -1, lines: [0] });
    push(2, ["Bắt đầu: chưa đọc chữ nào", "Start: nothing read yet"], ["Ghép chuỗi rỗng ∅ luôn có <b>đúng 1 cách</b>: không chọn gì. Các phần đầu khác chưa ghép được nên là 0.", "The empty string ∅ can always be built in <b>exactly 1 way</b>: pick nothing. The other beginnings cannot be built yet, so they are 0."], { upto: 0, lines: [1, 2] });
    for (let r = 1; r <= m; r++) {
      const c = s[r - 1], old = rows[r - 1], now = rows[r], fit = [...t].map((x, k) => x === c ? k + 1 : 0).filter(Boolean), grew = fit.filter((j) => old[j - 1]);
      const show = grew.at(-1), pre = show && t.slice(0, show);
      if (!fit.length) push(2, [`Đọc “${c}” (chữ ${r}): không có trong t`, `Read “${c}” (letter ${r}): not in t`], ["Không dùng được chữ này, chỉ có thể bỏ qua. Cả hàng <b>chép xuống</b> y nguyên.", "This letter is of no use, it can only be skipped. The whole row is <b>copied down</b>."], { upto: r, fit, lines: [3, 5, 6] });
      else if (!grew.length) push(2, [`Đọc “${c}” (chữ ${r}): chưa dùng được`, `Read “${c}” (letter ${r}): no use yet`], ["t có chữ này, nhưng phần <b>đứng trước nó</b> chưa ghép được: ô chéo bằng 0. Cộng 0 thì không đổi gì.", "t has this letter, but the part <b>before it</b> cannot be built yet: the diagonal cell is 0. Adding 0 changes nothing."], { upto: r, fit, lines: [3, 5, 6, 7] });
      else push(2, [`Đọc “${c}” (chữ ${r}): ${num(old[show], 0)} + ${num(old[show - 1], 0)} = ${num(now[show], 0)}`, `Read “${c}” (letter ${r}): ${num(old[show], 1)} + ${num(old[show - 1], 1)} = ${num(now[show], 1)}`], [`Để ghép “${pre}”: <b>bỏ qua</b> “${c}” có ${num(old[show], 0)} cách, <b>dùng</b> nó sau ${show > 1 ? `“${t.slice(0, show - 1)}”` : "∅"} có ${num(old[show - 1], 0)} cách. ${fit.length > 1 ? "Mọi cột kết thúc bằng chữ này đều làm vậy." : "Các cột khác chép xuống."}`, `To build “${pre}”: <b>skip</b> “${c}”, ${num(old[show], 1)} ${wayEn(old[show])}, or <b>use</b> it after ${show > 1 ? `“${t.slice(0, show - 1)}”` : "∅"}, ${num(old[show - 1], 1)} ${wayEn(old[show - 1])}. ${fit.length > 1 ? "Every column ending in this letter does the same." : "Other columns are copied down."}`], { upto: r, fit, show, lines: [3, 5, 6, 7] });
    }
    push(2, ["Chỉ cần giữ một hàng", "One row is enough"], differs ? [`Ghi đè lên một hàng thì phải đi <b>từ phải sang trái</b>. Đi ngược lại, ô bên trái đã đổi, nên một chữ “${s[demo]}” bị <b>dùng hai lần</b>.`, `When one row is overwritten, go <b>from right to left</b>. The other way, the left cell has already changed, so one “${s[demo]}” gets <b>used twice</b>.`]
      : ["Ghi đè lên một hàng thì phải đi <b>từ phải sang trái</b>. Ở đây hai chiều ra như nhau, nhưng nếu t có hai chữ giống nhau liền kề, đi ngược lại sẽ <b>dùng một chữ hai lần</b>.", "When one row is overwritten, go <b>from right to left</b>. Both orders agree here, but if t has two equal letters side by side, the other order can <b>use one letter twice</b>."], { order: { r: demo, old: rows[demo], good: rows[demo + 1], bad: wrong[demo] }, lines: [4, 5, 6, 7] });

    push(3, [`Kết quả: ${num(answer, 0)}`, `Result: ${num(answer, 1)}`], [`Ô cuối của hàng cuối: số cách ghép cả “${t}” từ cả “${s}” là <b>${num(answer, 0)}</b>.`, `The last cell of the last row: the number of ways to build all of “${t}” from all of “${s}” is <b>${num(answer, 1)}</b>.`], { upto: m, final: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], [`Mỗi chữ của s đi qua cả hàng: <b>O(m × n)</b>, ở đây ${m} × ${n} = ${num(m * n, 0)} ô. Giữ một hàng nên bộ nhớ chỉ <b>O(n)</b>.`, `Each letter of s walks the whole row: <b>O(m × n)</b>, here ${m} × ${n} = ${num(m * n, 1)} cell${m * n === 1 ? "" : "s"}. One row is kept, so memory is <b>O(n)</b>.`], { upto: m, final: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn đếm số cách chọn, hãy xét <b>từng phần tử: bỏ hay dùng</b>. Hai nhóm không trùng nhau nên chỉ việc cộng lại.", "To count choices, take the items <b>one by one: skip or use</b>. The two groups never overlap, so just add them."], { ways: true });
    return { s, t, m, n, rows, ways, answer, steps };
  },

  draw(st, g, { s, t, m, n, rows, ways, answer }) {
    const { W } = g, side = W >= 640, rh = side ? Math.min(46, 340 / (m + 1)) : Math.min(39, 310 / (m + 1)), floor = 30 + rh * (m + 1);
    if (st.pair) {
      const c = Math.min(side ? 60 : 46, (W - 30) / Math.max(m, n)), h = 42, y1 = 34, y2 = 164, X = (i, k) => W / 2 + 12 + (i + .5 - k / 2) * c;
      g.text("ls", X(0, m) - c / 2 - 12, y1, "s", { size: 17, c: "ink", bold: true });
      g.text("lt", X(0, n) - c / 2 - 12, y2, "t", { size: 17, c: "ink", bold: true });
      [...s].forEach((ch, i) => { const on = st.pair.includes(i); g.box("s" + i, X(i, m), y1, c - 4, h, { t: ch, size: 21, c: on ? "g2" : "soft", fill: on ? "tint" : "pane", dim: st.pair.length && !on }); });
      [...t].forEach((ch, j) => g.box("t" + j, X(j, n), y2, c - 4, h, { t: ch, size: 21, c: "g2", fill: "tint" }));
      st.pair.forEach((i, j) => g.line("p" + j, X(i, m), y1 + 23, X(j, n), y2 - 23, { c: "g2", w: 3 }));
      if (st.counts) {
        st.counts.forEach((v, j) => g.text("n" + j, X(j, n), y2 + 40, v + "×", { size: 18, c: v ? "red" : "soft", bold: true }));
        g.text("nn", W / 2, y2 + 72, ["số lần mỗi chữ có mặt trong s", "times each letter appears in s"], { size: 15 });
      }
      if (st.choose) g.text("ch", W / 2, y2 + 66, [`chọn ${n} trong ${m} vị trí: ${st.choose[0]}`, `choose ${n} of ${m} positions: ${st.choose[1]}`], { size: 19, c: "red", bold: true });
    }
    if (st.ways) {
      // All the ways, one row each.
      const list = ways.slice(0, 7), c = Math.min(side ? 50 : 40, (W - 40) / m), h = side ? 38 : 34, X = (i) => W / 2 + 12 + (i + .5 - m / 2) * c;
      if (!list.length) list.push([]);
      list.forEach((w, k) => {
        const y = 24 + k * (h + 8);
        if (w.length) g.text("wn" + k, X(0) - c / 2 - 14, y, String(k + 1), { size: 16, c: "g2", bold: true });
        [...s].forEach((ch, i) => { const on = w.includes(i); g.box(`w${k}-${i}`, X(i), y, c - 4, h - 4, { t: ch, size: 18, c: on ? "g2" : answer ? "line" : "soft", fill: on ? "tint" : "none", dim: answer > 0 && !on, ink: on ? "ink" : "soft" }); });
      });
      const y = 24 + list.length * (h + 8) + 2;
      g.text("wt", W / 2, y, !answer ? [`✗ không ghép được “${t}”`, `✗ “${t}” cannot be built`] : answer > list.length ? [`và ${answer - list.length} cách nữa`, `and ${answer - list.length} more`] : [`✓ mỗi hàng còn lại “${t}”`, `✓ each row leaves “${t}”`], { size: 16, c: answer ? "g2" : "red", bold: true });
    }
    const gut = side ? 120 : 34, cw = Math.min(side ? 92 : 56, (W - gut - 4) / (n + 1)), x0 = (W - cw * (n + 1) - gut) / 2 + gut, X = (j) => x0 + (j + .5) * cw, bw = cw - (side ? 30 : 12);
    const head = (fit) => { for (let j = 0; j <= n; j++) g.text("h" + j, X(j), 12, j ? t.slice(0, j) : "∅", { size: Math.min(15, (cw - 2) / Math.max(1, j) * 1.9), c: fit?.includes(j) ? "g0" : "ink", bold: !!fit?.includes(j) }); };
    if (st.upto !== undefined) {
      head(st.fit);
      const Y = (r) => 30 + (r + .5) * rh, bh = rh - 13;
      for (let r = 0; r <= m; r++) {
        const cur = r === st.upto && !st.final, words = r ? s[r - 1] : side ? ["chưa đọc", "nothing read"] : "∅";
        g.text("r" + r, x0 - (side ? 16 : 14), Y(r), words, { size: r ? 18 : 15, c: cur && r ? "g0" : r <= st.upto ? "ink" : "soft", bold: cur, a: side ? "end" : "middle" });
        for (let j = 0; j <= n; j++) {
          const known = r <= st.upto, v = rows[r][j], hit = cur && st.fit?.includes(j), src = st.fit && r === st.upto - 1 && st.fit.includes(j + 1), end = st.final && r === m && j === n;
          g.box(`c${r}-${j}`, X(j), Y(r), bw, bh, { t: known ? String(v) : "", size: Math.min(18, bh * .72, bw / String(v).length * 1.5), r: 4, c: end ? "g2" : hit || src ? "g0" : known && v ? "soft" : "line", fill: end ? "solid" : hit ? "tint" : known ? "pane" : "none", on: hit && j === st.show || end, dash: !known, ink: v ? "ink" : "soft", dim: known && !end && (st.final || r < st.upto - 1) && .55 });
        }
      }
      if (st.fit) for (let j = 0; j <= n; j++) {
        const r = st.upto, hit = st.fit.includes(j);
        g.line("k" + j, X(j), Y(r - 1) + bh / 2 + 1, X(j), Y(r) - bh / 2 - 1, { c: hit ? "g1" : "line", w: hit ? 3 : 2 });
        if (hit) g.line("d" + j, X(j - 1) + bw / 2 - 5, Y(r - 1) + bh / 2 + 1, X(j) - bw / 2 + 5, Y(r) - bh / 2 - 1, { c: "g0", w: 3, arrow: side });
      }
      if (st.fit?.length || st.upto === -1) {
        const y = floor + 16;
        g.line("k1", W / 2 - 128, y - 8, W / 2 - 128, y + 8, { c: "g1", w: 3 });
        g.text("k1t", W / 2 - 118, y, ["bỏ qua chữ này", "skip this letter"], { a: "start", size: 14 });
        g.line("k2", W / 2 + 14, y - 8, W / 2 + 32, y + 8, { c: "g0", w: 3 });
        g.text("k2t", W / 2 + 40, y, ["dùng chữ này", "use this letter"], { a: "start", size: 14 });
      }
    }
    if (st.order) {
      const { r, old, good, bad } = st.order, bh = 34;
      head([...t].map((x, k) => x === s[r] ? k + 1 : 0).filter(Boolean));
      [[old, ["trước khi đọc", "before reading"], "soft", 74], [good, ["phải sang trái ✓", "right to left ✓"], "g2", 176], [bad, ["trái sang phải", "left to right"], "red", 278]].forEach(([row, words, col, y], k) => {
        g.text("ot" + k, x0 + 2, y - 32, k ? words : [`${words[0]} “${s[r]}”`, `${words[1]} “${s[r]}”`], { a: "start", size: 15, c: col === "soft" ? "ink" : col, bold: true });
        row.forEach((v, j) => { const off = k === 2 && v !== good[j]; g.box(`o${k}-${j}`, X(j), y, bw, bh, { t: String(v), size: Math.min(18, bw / String(v).length * 1.5), r: 4, c: off ? "red" : k && v !== old[j] ? "g2" : "soft", fill: off || k && v !== old[j] ? "tint" : "pane", on: off }); });
        if (k) { const a = X(k === 1 ? n : 0), b = X(k === 1 ? 0 : n); g.line("oa" + k, a, y + 30, b, y + 30, { c: col, w: 3, arrow: true }); }
      });
      const twice = bad.some((v, j) => v !== good[j]);
      g.text("ox", W / 2, 332, twice ? ["✗ ô viền đỏ bị cộng dư", "✗ red means counted too much"] : ["lần này hai chiều ra như nhau", "this time both orders agree"], { size: 15, c: twice ? "red" : "soft", bold: true });
    }
    g.text("floor", 0, floor + 24, "");
  },
};
