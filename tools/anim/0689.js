const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 689, Maximum Sum of 3 Non-Overlapping Subarrays. A middle window slides over the numbers while two small tables tell the best window on its left and on its right. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a sliding window and dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 2, 6, 7, 5, 1], 2] },
    ties: { name: ["Nhiều bộ bằng nhau", "Many ties"], input: [[1, 2, 1, 2, 1, 2, 1, 2, 1], 2] },
    one: { name: ["Cửa sổ dài 1", "Windows of length 1"], input: [[9, 1, 1, 1, 9, 1, 1, 9], 1] },
  },
  random() {
    const n = 7 + Math.floor(Math.random() * 3), k = 1 + Math.floor(Math.random() * Math.floor(n / 3));
    return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 9)), k];
  },
  code: [
    ["w = window_sums(nums, k)         # w[i]: tổng k số bắt đầu ở i", "w = window_sums(nums, k)         # w[i]: sum of the k numbers from i"],
    "left[0] = 0",
    "for i in range(1, m):",
    "    left[i] = i if w[i] > w[left[i-1]] else left[i-1]",
    "right[m-1] = m - 1",
    "for i in range(m - 2, -1, -1):",
    "    right[i] = i if w[i] >= w[right[i+1]] else right[i+1]",
    ["for j in range(k, m - k):        # cửa sổ giữa", "for j in range(k, m - k):        # the middle window"],
    "    a, c = left[j - k], right[j + k]",
    "    total = w[a] + w[j] + w[c]",
    "    if total > best_sum:",
    "        best_sum, best = total, [a, j, c]",
    "return best",
  ],

  record([nums, k]) {
    const n = nums.length, m = n - k + 1, steps = [], w = [], left = [], right = Array(m).fill(null);
    for (let i = 0; i < m; i++) w[i] = i ? w[i - 1] + nums[i + k - 1] - nums[i - 1] : nums.slice(0, k).reduce((a, b) => a + b, 0);
    const now = { w: false }, push = (part, title, text, extra = {}) => steps.push({ part, title, text, showW: now.w, left: [...left], right: [...right], bands: [], ...extra });
    const trio = (a, b, c) => ({ bands: [[a, 0, "g0", ["trái", "left"]], [b, 0, "g1", ["giữa", "mid"]], [c, 0, "g2", ["phải", "right"]]] });
    const sum3 = (t) => `${t.map((i) => w[i]).join(" + ")} = <b>${w[t[0]] + w[t[1]] + w[t[2]]}</b>`;

    // Plain answer first: suffix/prefix maxima by definition.
    let answer = null, top = -1;
    for (let j = k; j < m - k; j++) {
      let a = 0, c = j + k;
      for (let i = 1; i <= j - k; i++) if (w[i] > w[a]) a = i;
      for (let i = j + k; i < m; i++) if (w[i] > w[c]) c = i;
      if (w[a] + w[j] + w[c] > top) { top = w[a] + w[j] + w[c]; answer = [a, j, c]; }
    }
    const x = n - 3 * k + 3, ways = x * (x - 1) * (x - 2) / 6, nm = (v) => v === 1 ? "" : "s";

    push(0, ["Chọn ba đoạn không đè lên nhau", "Pick three pieces that do not overlap"], [`Có ${n} số. Hãy chọn <b>3 đoạn</b>, mỗi đoạn gồm <b>${k} số liền nhau</b>, không dùng chung số nào, sao cho tổng lớn nhất.`, `Here are ${n} numbers. Pick <b>3 pieces</b> of <b>${k} neighbouring number${nm(k)}</b> each, sharing nothing, with the largest total.`]);
    push(0, ["Thử một cách chọn", "One possible choice"], [`Ba đoạn đầu tiên: ${sum3([0, k, 2 * k])}. ${top > w[0] + w[k] + w[2 * k] ? "Vẫn còn cách tốt hơn." : "Không có cách nào hơn được."}`, `The first three pieces: ${sum3([0, k, 2 * k])}. ${top > w[0] + w[k] + w[2 * k] ? "There is something better." : "Nothing beats it."}`], trio(0, k, 2 * k));
    push(0, [`Đáp án: [${answer.join(", ")}]`, `The answer: [${answer.join(", ")}]`], [`Tổng lớn nhất là ${sum3(answer)}. Ta trả về <b>vị trí bắt đầu</b> của ba đoạn. Nếu nhiều cách cùng tổng, chọn bộ vị trí nhỏ nhất theo thứ tự từ điển.`, `The largest total is ${sum3(answer)}. We return where the three pieces <b>start</b>. On a tie, we take the lexicographically smallest list.`], trio(...answer));

    {
      // Greedy: the best window still free, three times.
      const got = [], free = (i) => got.every((g) => Math.abs(g - i) >= k);
      for (let r = 0; r < 3; r++) { let b = -1; for (let i = 0; i < m; i++) if (free(i) && (b < 0 || w[i] > w[b])) b = i; if (b >= 0) got.push(b); }
      const total = got.reduce((a, i) => a + w[i], 0), bands = got.map((i, r) => [i, 0, "red", [["thứ 1", "1st"], ["thứ 2", "2nd"], ["thứ 3", "3rd"]][r]]);
      push(1, ["Tham lam: lấy đoạn lớn nhất trước?", "Greedy: grab the biggest piece first?"], got.length < 3
        ? [`Lấy đoạn lớn nhất (${w[got[0]]}) rồi lấy tiếp thì <b>không còn chỗ</b> cho đủ 3 đoạn. Chọn tham lam là hỏng.`, `Take the biggest piece (${w[got[0]]}) and go on: there is <b>no room left</b> for three pieces. Greedy fails.`]
        : total < top ? [`Lần nào cũng lấy đoạn lớn nhất còn trống: ${got.map((i) => w[i]).join(" + ")} = <b>${total}</b>, kém đáp án ${top}. Đoạn lớn nhất đã <b>chiếm mất chỗ</b> của hai đoạn khác.`, `Always take the biggest free piece: ${got.map((i) => w[i]).join(" + ")} = <b>${total}</b>, less than ${top}. The biggest piece <b>blocked the room</b> of two others.`]
        : [`Lấy đoạn lớn nhất còn trống ba lần: ${total}. Lần này trúng, nhưng với 1 2 1 2 6 7 5 1 và k = 2 thì chỉ được 22, trong khi có thể đạt 23.`, `Take the biggest free piece three times: ${total}. Lucky here, but on 1 2 1 2 6 7 5 1 with k = 2 it gets only 22 where 23 is possible.`], { bands });
      push(1, ["Thử hết mọi bộ ba?", "Try every triple?"], [`Ở đây có <b>${ways}</b> bộ ba. Nhưng số bộ ba tăng cỡ <b>n³</b>: 1000 số với k = 1 đã là 166 167 000 bộ.`, `Here there ${ways === 1 ? "is" : "are"} <b>${ways}</b> triple${nm(ways)}. But the count grows like <b>n³</b>: 1000 numbers with k = 1 already give 166,167,000.`]);
    }

    const j0 = answer[1];
    push(2, ["Mẹo: cố định đoạn giữa", "The trick: fix the middle piece"], ["Khi đoạn giữa đứng yên, bên trái và bên phải <b>không còn dính dáng gì nhau</b>. Mỗi bên chỉ cần đoạn tốt nhất của riêng nó.", "Once the middle piece stands still, the left and right sides <b>no longer affect each other</b>. Each side just needs its own best piece."], { bands: [[j0, 0, "g1", ["giữa", "mid"]]], zones: [[0, j0, "g0", ["tốt nhất bên trái?", "best on the left?"]], [j0 + k, n, "g2", ["tốt nhất bên phải?", "best on the right?"]]] });
    now.w = true;
    push(2, ["Hàng w: tổng của từng cửa sổ", "Row w: the sum of each window"], [k === 1 ? "w[i] là tổng của cửa sổ bắt đầu ở i. Với k = 1 thì w chính là dãy số." : `w[i] là tổng ${k} số bắt đầu ở i. Trượt sang phải một ô chỉ cần <b>cộng số mới, trừ số cũ</b>, nên cả hàng tốn O(n).`, k === 1 ? "w[i] is the sum of the window that starts at i. With k = 1, w is just the numbers." : `w[i] is the sum of ${k} numbers from i. Sliding one step right just <b>adds the new number and drops the old</b>, so the whole row takes O(n).`], { bands: [[0, 0, "red"]], hot: [["w", 0]], lines: [0] });

    for (let i = 0; i < m; i++) {
      const old = left[i - 1], better = !i || w[i] > w[old];
      left[i] = better ? i : old;
      if (!i) push(2, ["Hàng left: tốt nhất từ đầu tới i", "Row left: the best from the start up to i"], ["left[i] ghi <b>vị trí của cửa sổ tốt nhất</b> trong các cửa sổ 0 đến i. Lúc đầu chỉ có cửa sổ 0.", "left[i] holds <b>where the best window starts</b> among windows 0 to i. At first there is only window 0."], { bands: [[0, 1, "g0"]], keep: true, hot: [["left", 0]], lines: [1] });
      else push(2, better ? [`left[${i}]: ${w[i]} > ${w[old]}, đổi sang ${i}`, `left[${i}]: ${w[i]} > ${w[old]}, switch to ${i}`] : [`left[${i}]: ${w[i]} ≤ ${w[old]}, giữ ${old}`, `left[${i}]: ${w[i]} ≤ ${w[old]}, keep ${old}`], better
        ? [`Cửa sổ ${i} lớn hơn cửa sổ đang giữ, nên từ đây trở đi giữ <b>${i}</b>.`, `Window ${i} beats the one we keep, so from now on keep <b>${i}</b>.`]
        : w[i] === w[old] ? [`Hai tổng bằng nhau: giữ <b>${old}</b> vì nó đứng trước, để vị trí nhỏ hơn.`, `The sums are equal: keep <b>${old}</b>, which comes earlier, for a smaller start.`] : [`Cửa sổ ${i} không hơn được, nên vẫn giữ <b>${old}</b>.`, `Window ${i} is no better, so still keep <b>${old}</b>.`], { bands: [[i, 0, "red"], [left[i], 1, "g0"]], keep: true, hot: [["w", i], ["left", i]], lines: [2, 3] });
    }
    for (let i = m - 1; i >= 0; i--) {
      const old = right[i + 1], better = i === m - 1 || w[i] >= w[old];
      right[i] = better ? i : old;
      if (i === m - 1) push(2, ["Hàng right: làm ngược từ phải", "Row right: the same from the right"], [`right[i] ghi cửa sổ tốt nhất trong các cửa sổ i đến ${m - 1}. Ta đi <b>từ phải sang trái</b>.`, `right[i] holds the best window among windows i to ${m - 1}. We walk <b>from right to left</b>.`], { bands: [[i, 1, "g2"]], keep: true, hot: [["right", i]], lines: [4] });
      else push(2, better ? [`right[${i}]: ${w[i]} ≥ ${w[old]}, đổi sang ${i}`, `right[${i}]: ${w[i]} ≥ ${w[old]}, switch to ${i}`] : [`right[${i}]: ${w[i]} < ${w[old]}, giữ ${old}`, `right[${i}]: ${w[i]} < ${w[old]}, keep ${old}`], better
        ? w[i] === w[old] ? [`Bằng nhau thì vẫn <b>đổi</b>, vì ${i} đứng trước ${old}. Đó là lý do dùng ≥.`, `On a tie we <b>do switch</b>, because ${i} comes before ${old}. That is why the test is ≥.`] : [`Cửa sổ ${i} lớn hơn, nên giữ <b>${i}</b>.`, `Window ${i} is larger, so keep <b>${i}</b>.`]
        : [`Cửa sổ ${i} nhỏ hơn, nên vẫn giữ <b>${old}</b>.`, `Window ${i} is smaller, so still keep <b>${old}</b>.`], { bands: [[i, 0, "red"], [right[i], 1, "g2"]], keep: true, hot: [["w", i], ["right", i]], lines: [5, 6] });
    }

    let best = null, bestSum = -1;
    for (let j = k; j < m - k; j++) {
      const a = left[j - k], c = right[j + k], total = w[a] + w[j] + w[c], old = bestSum, win = total > bestSum;
      if (win) { bestSum = total; best = [a, j, c]; }
      push(2, [`Đoạn giữa ở ${j}: tổng ${total}`, `Middle piece at ${j}: total ${total}`], [`Tra bảng: trái là left[${j - k}] = ${a}, phải là right[${j + k}] = ${c}. ${old < 0 ? "Đây là kết quả đầu tiên." : win ? `${total} > ${old} nên <b>ghi lại bộ này</b>.` : total === old ? `Bằng kết quả cũ thì <b>giữ bộ cũ</b>, vì nó nhỏ hơn theo thứ tự từ điển.` : `${total} &lt; ${old} nên bỏ qua.`}`, `Look it up: the left is left[${j - k}] = ${a}, the right is right[${j + k}] = ${c}. ${old < 0 ? "This is the first result." : win ? `${total} > ${old}, so <b>save this triple</b>.` : total === old ? "It ties the old result, so <b>keep the old one</b>: it is lexicographically smaller." : `${total} &lt; ${old}, so skip it.`}`],
        { ...trio(a, j, c), hot: [["left", j - k, "g0"], ["w", j, "g1"], ["right", j + k, "g2"]], lines: win ? [7, 8, 9, 10, 11] : [7, 8, 9, 10], calc: [{ c: "g1", t: [`tổng = ${w[a]} + ${w[j]} + ${w[c]} = <strong>${total}</strong>`, `total = ${w[a]} + ${w[j]} + ${w[c]} = <strong>${total}</strong>`] }, { c: "red", t: [`tốt nhất: <strong>${bestSum}</strong> ở [${best.join(", ")}]`, `best: <strong>${bestSum}</strong> at [${best.join(", ")}]`] }] });
    }
    if (JSON.stringify(best) !== JSON.stringify(answer)) throw new Error("recorded run differs from the plain search");
    push(3, ["Xong", "Done"], [`Ba đoạn bắt đầu ở <b>[${best.join(", ")}]</b>, tổng ${sum3(best)}.`, `The three pieces start at <b>[${best.join(", ")}]</b>, total ${sum3(best)}.`], { ...trio(...best), lines: [12] });
    push(3, ["Chi phí", "Cost"], ["Một lượt cho w, một cho left, một cho right, một cho đoạn giữa: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "One pass each for w, left, right and the middle piece: <b>O(n)</b> time, <b>O(n)</b> memory."], trio(...best));
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi phải chọn ba thứ theo thứ tự, hãy thử <b>cố định cái ở giữa</b>. Hai bên tách rời nhau, và mỗi bên có thể tính sẵn.", "When you must choose three things in order, try <b>fixing the middle one</b>. The two sides come apart, and each can be computed ahead."], trio(...best));
    return { nums, k, n, m, w, answer: best, steps };
  },

  draw(st, g, { nums, k, n, m, w }) {
    const { W } = g, gut = W < 500 ? 46 : 66, cw = Math.min(82, (W - gut - 2) / n), side = cw > 50, x0 = (W - cw * n - gut) / 2 + gut, X = (i) => x0 + (i + .5) * cw, lab = x0 - 8, c = side ? 46 : 34, size = side ? 21 : 17;
    const y1 = 44, b0 = y1 + c / 2 + 20, b1 = b0 + 30, yw = b1 + 44, row = side ? 46 : 40;
    const tint = {};
    st.bands.forEach(([i, lv, col]) => { if (!lv || !st.bands.some((b) => !b[1])) for (let t = i; t < i + k; t++) tint[t] = col; });
    nums.forEach((v, i) => {
      g.text("i" + i, X(i), 10, String(i), { size: 13 });
      g.box("n" + i, X(i), y1, cw - 5, c, { t: String(v), size, c: tint[i] || "line", fill: tint[i] ? "tint" : "pane" });
    });
    g.text("ln", lab, y1, ["số", "num"], { size: 14, a: "end" });
    if (st.keep) { g.text("lt", lab, b0, ["xét", "try"], { size: 14, a: "end", c: "red" }); g.text("lk", lab, b1, ["giữ", "keep"], { size: 14, a: "end", c: st.bands[st.bands.length - 1][2] }); }
    st.bands.forEach(([i, lv, col, name], t) => {
      const x = x0 + (i + k / 2) * cw, y = lv ? b1 : b0;
      g.box("b" + (st.keep ? "k" + lv : t), x, y, k * cw - 7, 24, { t: String(w[i]), size: 16, c: col, fill: "solid", r: 5 });
      if (name) g.text("bn" + t, x, b1 - 3, name, { size: 14, c: col, bold: true });
    });
    (st.zones || []).forEach(([a, z, col, words], t) => {
      const x = x0 + (a + z) / 2 * cw;
      g.box("z" + t, x, b0, (z - a) * cw - 7, 24, { c: col, fill: "none", dash: true, edge: 2, t: "?", size: 16 });
      const half = g.t(words).length * 3.7, half0 = W / 2;
      g.text("zn" + t, t ? Math.min(W - half, Math.max(half0 + half + 6, x)) : Math.max(half, Math.min(half0 - half - 6, x)), b1 + 14, words, { size: 14, c: col, bold: true });
    });
    const hot = (r, i) => (st.hot || []).find((h) => h[0] === r && h[1] === i);
    [["w", (i) => w[i], "soft"], ["left", (i) => st.left[i], "g0"], ["right", (i) => st.right[i], "g2"]].forEach(([r, f, col], q) => {
      const y = yw + q * row, any = r === "w" ? st.showW : (r === "left" ? st.left[0] !== undefined : st.right[m - 1] !== null);
      if (!any) return;
      g.text("l" + r, lab, y, r, { size: 15, a: "end", c: col === "soft" ? "ink" : col, bold: true });
      for (let i = 0; i < m; i++) {
        const v = f(i), h = hot(r, i), empty = v === undefined || v === null;
        g.box(r + i, X(i), y, cw - 5, row - 10, { t: empty ? "" : String(v), size: side ? 18 : 16, c: h ? h[2] || "red" : "line", fill: h ? "tint" : empty ? "none" : "pane", on: !!h, dash: empty });
      }
    });
    if (st.showW) g.text("note", x0 + cw * n / 2, yw + 3 * row - 12, st.part === 2 && st.left[0] !== undefined ? ["left, right ghi vị trí bắt đầu, không phải tổng", "left and right hold start positions, not sums"] : "", { size: 14 });
    g.text("floor", 0, yw + 3 * row - 12, "");
  },
};
