const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1000, Minimum Cost to Merge Stones. A pyramid of ranges is filled from short to long, each range split into a left part that becomes one pile and the rest. Viewers play, pause, step or scrub, switch language, change speed and try random piles. It reads like an interval dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 1, 2, 2, 1, 4], 3] },
    pairs: { name: ["Gộp từng đôi", "Merge in pairs"], input: [[6, 4, 4, 6], 2] },
    never: { name: ["Không gộp được", "Impossible"], input: [[3, 2, 4, 1], 3] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), k = 2 + R(2), n = R(6) ? 1 + (k - 1) * (k === 2 ? 2 + R(3) : 1 + R(3)) : 2 + R(5);
    return [Array.from({ length: n }, () => 1 + R(9)), k];
  },
  code: [
    "if (n - 1) % (k - 1): return -1",
    "for length in range(k, n + 1):",
    "    for i in range(n - length + 1):",
    "        j = i + length - 1",
    ["        # stones[i..mid] thành 1 đống", "        # stones[i..mid] becomes 1 pile"],
    "        dp[i][j] = min(dp[i][mid] + dp[mid + 1][j]",
    "                       for mid in range(i, j, k - 1))",
    "        if (length - 1) % (k - 1) == 0:",
    "            dp[i][j] += sum(stones[i:j + 1])",
    "return dp[0][n - 1]",
  ],

  record([a, k]) {
    const n = a.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, pre = [0]; a.forEach((v, i) => pre.push(pre[i] + v));
    const sum = (i, j) => pre[j + 1] - pre[i], ok = (n - 1) % (k - 1) === 0, dp = Array.from({ length: n }, () => Array(n).fill(0)), cut = dp.map((r) => [...r]), whole = (L) => (L - 1) % (k - 1) === 0, left = (L) => (L - 1) % (k - 1) + 1;
    const history = (moves) => { const rows = [a.map((v, i) => ({ l: i, r: i, v }))]; for (const [i, j] of moves) rows.push([...rows.at(-1).filter((b) => b.r < i), { l: i, r: j, v: sum(i, j), hot: true }, ...rows.at(-1).filter((b) => b.l > j)].map((b) => b.l === i && b.r === j ? b : { ...b, hot: false })); return rows; };
    if (ok) for (let L = k; L <= n; L++) for (let i = 0; i + L <= n; i++) { const j = i + L - 1; let b = Infinity; for (let m = i; m < j; m += k - 1) if (dp[i][m] + dp[m + 1][j] < b) { b = dp[i][m] + dp[m + 1][j]; cut[i][j] = m; } dp[i][j] = b + (whole(L) ? sum(i, j) : 0); }
    const answer = ok ? dp[0][n - 1] : -1, moves = [], walk = (i, j) => { if (j - i + 1 < k) return; walk(i, cut[i][j]); walk(cut[i][j] + 1, j); if (whole(j - i + 1)) moves.push([i, j]); }; if (ok) walk(0, n - 1);
    const greedy = []; { let b = a.map((v, i) => [i, i]); while (b.length >= k) { let w = 0; for (let t = 1; t + k <= b.length; t++) if (sum(b[t][0], b[t + k - 1][1]) < sum(b[w][0], b[w + k - 1][1])) w = t; const m = [b[w][0], b[w + k - 1][1]]; greedy.push(m); b.splice(w, k, m); } }
    const total = (ms) => ms.reduce((t, [i, j]) => t + sum(i, j), 0), gcost = total(greedy);
    if (n <= 8) { const memo = new Map(), f = (p) => { if (p.length === 1) return 0; const q = p.join(); if (!memo.has(q)) { let b = Infinity; for (let t = 0; t + k <= p.length; t++) { const v = p.slice(t, t + k).reduce((x, y) => x + y, 0); b = Math.min(b, v + f([...p.slice(0, t), v, ...p.slice(t + k)])); } memo.set(q, b); } return memo.get(q); }; const b = f(a); if ((b === Infinity ? -1 : b) !== answer) throw new Error("brute force says " + b); }
    if (ok && total(moves) !== answer) throw new Error("the merge order costs " + total(moves));
    const add = (ms) => ms.length ? `${ms.map(([i, j]) => sum(i, j)).join(" + ")} = ${total(ms)}` : "0", val = (i, j) => a.slice(i, j + 1).join(" "), few = (ms) => ms.length > 6 ? `${total(ms)}` : add(ms);

    push(0, ["Một hàng đống đá", "A row of stone piles"], [`Có <b>${n} đống</b> đứng thành hàng, số trên ô là số viên đá.`, `<b>${s(n, "pile stands", "piles stand")}</b> in a row. The number is how many stones it holds.`], { rows: history([]) });
    push(0, [`Mỗi lần gộp đúng ${k} đống liền nhau`, `Merge exactly ${k} neighbours each time`], ok && moves.length ? [`Gộp tốn bằng <b>tổng số đá</b> của ${k} đống đó. Tìm tổng chi phí nhỏ nhất để còn <b>một đống</b>.`, `A merge costs <b>all the stones</b> in those ${k} piles. Find the least total cost to reach <b>one pile</b>.`] : [`Gộp tốn bằng <b>tổng số đá</b> được gộp. Cần còn <b>một đống</b> với chi phí nhỏ nhất, không được thì trả −1.`, `A merge costs <b>all the stones</b> it joins. Reach <b>one pile</b> at the least cost, or return −1.`], { rows: history(greedy.slice(0, 1)), calc: greedy.length ? [{ t: `${val(...greedy[0]).replaceAll(" ", " + ")} = ${sum(...greedy[0])}`, c: "g1" }] : [] });
    if (!ok) {
      const end = left(n);
      push(1, ["Cứ gộp cho tới khi hết gộp được", "Keep merging until we cannot"], [`Còn <b>${end} đống</b>, không đủ ${k} để gộp tiếp. Đổi thứ tự khác có cứu được không?`, `<b>${end} piles</b> are left, too few to merge ${k} again. Would another order help?`], { rows: history(greedy), bad: true });
      push(2, ["Đếm số đống", "Count the piles"], [`Mỗi lần gộp bớt đúng <b>${s(k - 1, "đống", "đống")}</b>, dù gộp ở đâu. Muốn từ ${n} về 1 phải bớt ${n - 1}, mà ${n - 1} <b>không chia hết</b> cho ${k - 1}.`, `Every merge removes exactly <b>${s(k - 1, "pile", "piles")}</b>, wherever it is. Going from ${n} to 1 removes ${n - 1}, and ${n - 1} is <b>not a multiple</b> of ${k - 1}.`], { rows: history(greedy), bad: true, calc: [{ t: `${n - 1} % ${k - 1} = ${(n - 1) % (k - 1)}`, c: "red" }], lines: [0] });
    } else {
      push(1, ["Luôn gộp nhóm nhẹ nhất?", "Always merge the lightest group?"], !moves.length ? ["Chỉ có một đống nên <b>không phải gộp gì</b>.", "There is a single pile, so there is <b>nothing to merge</b>."] : gcost > answer ? [`Tham lam tốn ${few(greedy)}, nhưng có cách chỉ <b>${answer}</b>. Gộp nhẹ trước có thể làm <b>các lần sau nặng hơn</b>.`, `Greedy pays ${few(greedy)}, yet <b>${answer}</b> is possible. A light merge now can make <b>later ones heavier</b>.`] : [`Ở đây tham lam tốn ${few(greedy)} và may mắn là đúng. Với <b>6 4 4 6</b>, k = 2 thì nó tốn 42 trong khi tốt nhất là 40.`, `Here greedy pays ${few(greedy)} and happens to be right. With <b>6 4 4 6</b> and k = 2 it pays 42 while 40 is possible.`], { rows: history(greedy), bad: gcost > answer, calc: moves.length && greedy.length <= 6 ? [{ t: add(greedy), c: gcost > answer ? "red" : "g1" }] : [] });
      push(2, ["Nghĩ theo đoạn liền nhau", "Think in ranges"], [`Đống nào cũng là <b>một đoạn liền nhau</b> của hàng ban đầu. Mỗi ô dưới đây là chi phí nhỏ nhất để gom một đoạn <b>tới khi không gộp được nữa</b>.`, "Any pile is <b>a contiguous range</b> of the original row. Each cell below is the least cost to squeeze a range <b>as far as it goes</b>."], { table: 0, lines: [1, 2, 3] });
      const KEEP = 14; let shown = 0;
      for (let L = k; L <= n && shown < KEEP; L++) {
        const cells = n - L + 1;
        if (L === k) { push(2, [`Đoạn ${k} đống: gộp một lần`, `Ranges of ${k}: one merge`], [`Chi phí là <b>tổng của đoạn</b>, vì chỉ có đúng một lần gộp.`, `The cost is <b>the sum of the range</b>, since there is just one merge.`], { table: L, upto: n, all: L, lines: [7, 8] }); shown++; continue; }
        if (!whole(L)) { push(2, [`Đoạn ${L} đống: thu về ${left(L)} đống`, `Ranges of ${L}: down to ${left(L)} piles`], [`Gom hết mức vẫn còn <b>${left(L)} đống</b> nên chưa có lần gộp cuối. Chỉ giữ <b>cách chia rẻ nhất</b>, không cộng thêm tổng.`, `At best <b>${left(L)} piles</b> remain, so there is no final merge yet. Keep <b>the cheapest split</b> and add no sum.`], { table: L, upto: n, all: L, lines: [5, 6] }); shown++; continue; }
        for (let i = 0; i < cells && shown < KEEP; i++, shown++) {
          const j = i + L - 1, m = cut[i][j], sp = []; for (let q = i; q < j; q += k - 1) sp.push(q);
          push(2, [`Đoạn ${val(i, j)}`, `Range ${val(i, j)}`], [`Phần trái thành <b>1 đống</b>, phần phải thành <b>${k - 1} đống</b>, rồi gộp lần cuối tốn ${sum(i, j)}. Rẻ nhất: ${dp[i][m]} + ${dp[m + 1][j]} + ${sum(i, j)} = <b>${dp[i][j]}</b>.`, `The left part becomes <b>1 pile</b>, the right part <b>${s(k - 1, "pile", "piles")}</b>, then a last merge costs ${sum(i, j)}. Cheapest: ${dp[i][m]} + ${dp[m + 1][j]} + ${sum(i, j)} = <b>${dp[i][j]}</b>.`], { table: L, upto: i, cur: [i, j, m], calc: sp.slice(0, 6).map((q) => ({ t: `${dp[i][q]} + ${dp[q + 1][j]}`, c: q === m ? "g2" : "soft" })), lines: [4, 5, 6, 8] });
        }
      }
      if (shown >= KEEP) push(2, ["Các đoạn dài hơn", "The longer ranges"], ["Làm <b>y như vậy</b> cho tới đoạn phủ cả hàng.", "Carry on <b>the same way</b> up to the range that covers the whole row."], { table: n, upto: n, lines: [1, 5, 8] });
    }
    push(3, [`Kết quả: ${ok ? answer : "−1"}`, `Result: ${ok ? answer : "−1"}`], ok ? moves.length ? [`Lần theo các cách chia đã chọn ta được thứ tự gộp, tốn ${few(moves)}.`.replace(/(\d+)\.$/, "<b>$1</b>."), `Following the chosen splits gives the merge order, which costs ${few(moves)}.`.replace(/(\d+)\.$/, "<b>$1</b>.")] : ["Đã là <b>một đống</b> sẵn, không tốn gì.", "It is <b>one pile</b> already, at no cost."] : ["<b>Không thứ tự nào</b> đưa hàng này về một đống.", "<b>No order</b> brings this row down to one pile."], { rows: history(ok ? moves : greedy), bad: !ok, done: ok, calc: ok && moves.length && moves.length <= 6 ? [{ t: add(moves), c: "g2" }] : [], lines: ok ? [9] : [0] });
    push(3, ["Chi phí", "Cost"], ["Có O(n²) đoạn, mỗi đoạn thử O(n / k) chỗ chia: thời gian <b>O(n³ / k)</b>, bộ nhớ <b>O(n²)</b>.", "There are O(n²) ranges with O(n / k) splits each: <b>O(n³ / k)</b> time and <b>O(n²)</b> memory."], { rows: history(ok ? moves : greedy), bad: !ok, done: ok });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi gộp các phần <b>liền nhau</b>, hãy tính theo đoạn từ ngắn tới dài. Cố định <b>phần trái thành đúng 1 đống</b> thì mỗi cách chỉ xét một lần.", "When merging <b>neighbours</b>, solve ranges from short to long. Fixing <b>the left part as exactly 1 pile</b> tries every way only once."], { rows: history(ok ? moves : greedy), bad: !ok, done: ok });
    return { answer, steps, a, k, n, dp, whole };
  },

  draw(st, g, { a, k, n, dp, whole }) {
    const { W } = g, side = W > 640, cw = Math.min(side ? 64 : 47, (W - 12) / n), x0 = W / 2 - n * cw / 2, mid = (i, j) => x0 + (i + j + 1) / 2 * cw;
    g.text("floor", 0, 268, "");
    if (st.rows) {
      const h = Math.min(44, 250 / st.rows.length), top = 26 + Math.max(0, 3 - st.rows.length) * 22;
      st.rows.forEach((row, r) => row.forEach((b) => { const last = r === st.rows.length - 1; g.box(`r${r}-${b.l}`, mid(b.l, b.r), top + r * h, (b.r - b.l + 1) * cw - 6, Math.min(34, h - 6), { t: b.v, size: 17, bold: true, c: b.hot ? st.done ? "g2" : st.bad ? "red" : "g1" : "ink", fill: b.hot ? "tint" : "pane", on: b.hot && last, from: r ? [mid(b.l, b.r), top + (r - 1) * h] : undefined }); }));
      return;
    }
    const [ci, cj, cm] = st.cur || [-1, -1, -1], tone = (i) => i < ci || i > cj ? "ink" : i <= cm ? "g0" : "g1", ph = Math.min(38, 228 / Math.max(1, n - k + 1));
    a.forEach((v, i) => g.box("p" + i, mid(i, i), 24, cw - 6, 34, { t: v, size: 17, bold: true, c: tone(i), fill: tone(i) === "ink" ? "pane" : "tint" }));
    for (let L = k; L <= n; L++) {
      const y = 76 + (L - k) * ph; if (side) g.text("len" + L, x0 - 16, y, [`đoạn ${L} đống`, `ranges of ${L}`], { size: 14, a: "end" });
      for (let i = 0; i + L <= n; i++) {
        const j = i + L - 1, on = i === ci && j === cj, known = L < st.table || L === st.table && i <= st.upto, l = ci >= 0 && !on && i === ci && j === cm, r = ci >= 0 && !on && i === cm + 1 && j === cj, hot = on || st.all === L;
        g.box(`d${i}-${j}`, mid(i, j), y, cw - 6, ph - 7, { t: known ? dp[i][j] : "", size: 16, bold: hot || l || r, c: hot ? "g2" : l ? "g0" : r ? "g1" : known ? "ink" : "line", fill: hot || l || r ? "tint" : "pane", on, dash: known && !whole(L), pop: on });
      }
    }
  },
};
