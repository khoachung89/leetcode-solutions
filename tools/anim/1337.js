const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1337, The K Weakest Rows in a Matrix. Binary search finds where the soldiers end in each row, then rows are ordered by strength. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a binary search and sorting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 0, 0, 0], [1, 1, 1, 1, 0], [1, 0, 0, 0, 0], [1, 1, 0, 0, 0], [1, 1, 1, 1, 1]], 3] },
    tie: { name: ["Nhiều hàng bằng nhau", "Many ties"], input: [[[1, 0, 0, 0], [1, 1, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]], 2] },
    rev: { name: ["Ngược thứ tự", "In reverse"], input: [[[1, 1, 1], [1, 1, 0], [1, 0, 0], [0, 0, 0]], 4] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 3 + f(3), n = 3 + f(4); return [Array.from({ length: m }, () => { const c = f(n + 1); return Array.from({ length: n }, (_, j) => j < c ? 1 : 0); }), 1 + f(m)]; },
  code: [
    "for each row:",
    "    lo, hi = 0, len(row)",
    "    while lo < hi:",
    "        mid = (lo + hi) // 2",
    "        if row[mid] == 1: lo = mid + 1",
    "        else: hi = mid",
    "    soldiers[i] = lo",
    "sort the row numbers by (soldiers, index)",
    "return the first k",
  ],

  record([M, k]) {
    const m = M.length, n = M[0].length, steps = [], cnt = [];
    // Reference answer: add up the rows and pick the weakest k times.
    const sum = M.map((r) => r.reduce((a, b) => a + b, 0)), left = sum.map((_, i) => i), plain = [];
    while (plain.length < k) { let b = 0; left.forEach((r, i) => { if (sum[r] < sum[left[b]]) b = i; }); plain.push(left.splice(b, 1)[0]); }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cnt: [...cnt], look: [], ...extra }), id = M.map((_, i) => i);

    push(0, [`${k} hàng yếu nhất`, `The ${k} weakest row${k === 1 ? "" : "s"}`], ["Số 1 là lính, <b>luôn đứng bên trái</b>. Hàng ít lính hơn thì yếu hơn. Bằng nhau thì hàng <b>có số thứ tự nhỏ</b> yếu hơn.", "A 1 is a soldier, <b>always to the left</b>. Fewer soldiers means weaker. On a tie the <b>smaller row number</b> is weaker."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>`, `<b>[${plain.join(", ")}]</b>`], { cnt: sum, pick: plain });
    push(1, ["Đếm từng số 1?", "Count the ones one by one?"], [`${m} × ${n} = <b>${m * n} ô</b>. Đúng, nhưng bỏ phí việc lính đứng dồn bên trái.`, `${m} × ${n} = <b>${m * n} cell${m * n === 1 ? "" : "s"}</b>. Right, but it ignores that soldiers stand together.`]);
    push(1, ["Tìm chỗ lính kết thúc", "Find where the soldiers end"], ["Mỗi hàng là 1…1 0…0. <b>Tìm nhị phân số 0 đầu tiên</b>: vị trí của nó chính là số lính.", "Every row is 1…1 0…0. <b>Binary search the first 0</b>: its position is the number of soldiers."]);

    M.forEach((row, i) => { let lo = 0, hi = n; const look = []; while (lo < hi) { const mid = (lo + hi) >> 1; look.push(mid); if (row[mid] === 1) lo = mid + 1; else hi = mid; } cnt.push(lo); push(2, [`Hàng ${i}: ${lo} lính`, `Row ${i}: ${lo} soldier${lo === 1 ? "" : "s"}`], [`Nhị phân chỉ xem cột <b>${look.join(", ")}</b>.`, `Binary search looks only at column${look.length === 1 ? "" : "s"} <b>${look.join(", ")}</b>.`], { i, look, lines: [0, 1, 2, 3, 4, 5, 6] }); });
    if (cnt.join() !== sum.join()) throw new Error("binary search differs from adding up");
    const order = [...id].sort((a, b) => cnt[a] - cnt[b] || a - b), answer = order.slice(0, k);
    push(2, ["Sắp theo số lính", "Sort by soldiers"], [`Thứ tự hàng: <b>${order.join(", ")}</b>.`, `Row order: <b>${order.join(", ")}</b>.`], { order, lines: [7] });
    push(2, [`Lấy ${k} hàng đầu`, `Take the first ${k}`], [`<b>${answer.join(", ")}</b>.`, `<b>${answer.join(", ")}</b>.`], { order, pick: answer, lines: [8] });
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from picking the weakest");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { order, pick: answer, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["m hàng, n cột: <b>O(m log n + m log m)</b>. Dùng heap cỡ k thì còn O(m log n + m log k).", "For m rows and n columns: <b>O(m log n + m log m)</b>. A heap of size k gives O(m log n + m log k)."], { order, pick: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Dãy <b>1…1 0…0</b> là dãy đã sắp xếp, nên đếm bằng tìm nhị phân được. Bài 1351 cũng tận dụng thứ tự như vậy.", "A run <b>1…1 0…0</b> is sorted, so binary search can count it. 1351 exploits order in the same way."], { order, pick: answer });
    return { M, m, n, answer, steps };
  },

  draw(st, g, { M, m, n }) {
    const { W } = g, p = Math.min(46, (W - 112) / n), s = p - 5, h = Math.min(46, s + 7), x0 = W / 2 - (n - 1) / 2 * p, y0 = 12 + s / 2, Y = (i) => y0 + (st.order ? st.order.indexOf(i) : i) * h;
    M.forEach((row, i) => { const y = Y(i), pick = st.pick?.includes(i), now = st.i === i; row.forEach((v, j) => { const look = now && st.look.includes(j); g.box(`c${i}_${j}`, x0 + j * p, y, s, s, { t: String(v), size: s * .5, c: look ? "g3" : v ? pick ? "g2" : "g0" : "line", fill: v ? "tint" : "pane", on: look, dim: st.i !== undefined && !now && .5 }); }); g.text("r" + i, x0 - s / 2 - 20, y, [`h${i}`, `r${i}`], { size: 17, bold: true, c: pick ? "g2" : "soft" }); if (i < st.cnt.length) g.box("n" + i, x0 + (n - 1) * p + s / 2 + 28, y, 34, 30, { t: String(st.cnt[i]), size: 17, r: 15, c: pick ? "g2" : "g1", fill: "tint", on: now }); });
    g.text("floor", 0, y0 + (m - 1) * h + s / 2 + 12, "");
  },
};
