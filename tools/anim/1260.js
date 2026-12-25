const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1260, Shift 2D Grid. Number the cells in reading order and every value jumps k places at once, wrapping at the end. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a matrix rotation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 4] },
    one: { name: ["Dời một lần", "One shift"], input: [[[1, 2, 3], [4, 5, 6]], 1] },
    turn: { name: ["Dời quá một vòng", "More than a full turn"], input: [[[1, 2, 3, 4]], 7] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 2 + f(2), n = 2 + f(3); return [Array.from({ length: m }, () => Array.from({ length: n }, () => 1 + f(20))), f(15)]; },
  code: [
    "total = m * n",
    "k = k % total",
    "for i in range(m):",
    "    for j in range(n):",
    "        dest = (i * n + j + k) % total",
    "        result[dest // n][dest % n] = grid[i][j]",
    "return result",
  ],

  record([G, k0]) {
    const m = G.length, n = G[0].length, N = m * n, steps = [], k = k0 % N, flat = G.flat(), show = (v) => String(v).replace("-", "−");
    // Reference answer: shift one place at a time, the way the task says.
    let sim = [...flat];
    for (let t = 0; t < k0; t++) sim = [sim[N - 1], ...sim.slice(0, N - 1)];
    const res = Array(N).fill(null), push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: 0, two: true, ...extra });

    push(0, [`Dời cả lưới ${k0} lần`, `Shift the grid ${k0} time${k0 === 1 ? "" : "s"}`], ["Mỗi lần, mọi số sang phải một ô. Cuối hàng thì <b>xuống đầu hàng dưới</b>. Ô cuối cùng <b>quay về ô đầu</b>.", "Each time every value moves one cell right. From a row's end it goes <b>to the next row</b>, and the last cell <b>wraps to the first</b>."], { two: false });
    push(0, ["Kết quả mong muốn", "What we want"], ["Trên: lưới ban đầu. Dưới: sau khi dời.", "Above: the grid we start with. Below: after shifting."], { done: N });
    push(1, ["Dời từng lần một?", "Shift one step at a time?"], [`${k0} lần, mỗi lần sửa <b>${N} ô</b>.`, `${k0} round${k0 === 1 ? "" : "s"}, each moving <b>${N} cell${N === 1 ? "" : "s"}</b>.`], { two: false });
    push(1, ["Coi lưới là một hàng dài", "Treat the grid as one long row"], ["Đánh số các ô theo thứ tự đọc: ô (i, j) là số <b>i · n + j</b>. Dời k lần là <b>cộng k</b>, quá cuối thì vòng lại.", "Number the cells in reading order: (i, j) is <b>i · n + j</b>. Shifting k times <b>adds k</b>, wrapping past the end."], { two: false, num: true });

    push(2, k0 >= N ? [`k = ${k0} chia ${N} dư ${k}`, `k = ${k0} mod ${N} = ${k}`] : [`k = ${k}`, `k = ${k}`], k0 >= N ? [`Dời đủ ${N} lần thì lưới trở về như cũ, nên bỏ các vòng trọn.`, `${N} shift${N === 1 ? "" : "s"} bring the grid back, so drop full turns.`] : [`Nhỏ hơn ${N} nên giữ nguyên.`, `Less than ${N}, so it stays.`], { num: true, lines: [0, 1] });
    for (let p = 0; p < N; p++) { const d = (p + k) % N, wrap = p + k >= N; res[d] = flat[p]; push(2, [`Số ${show(flat[p])}: ô ${p} sang ô ${d}`, `${show(flat[p])}: from ${p} to ${d}`], wrap ? [`${p} + ${k} = ${p + k}, vượt quá nên trừ ${N}. Hàng ${Math.floor(d / n)}, cột ${d % n}.`, `${p} + ${k} = ${p + k} is past the end, so minus ${N}. Row ${Math.floor(d / n)}, column ${d % n}.`] : [`${p} + ${k} = ${d}. Hàng ${Math.floor(d / n)}, cột ${d % n}.`, `${p} + ${k} = ${d}. Row ${Math.floor(d / n)}, column ${d % n}.`], { done: p + 1, now: p, num: true, lines: [2, 3, 4, 5] }); }
    if (res.join() !== sim.join()) throw new Error("recorded run differs from shifting one by one");
    const answer = Array.from({ length: m }, (_, i) => res.slice(i * n, i * n + n));

    push(3, ["Xong", "Done"], ["Trả về lưới bên dưới.", "Return the lower grid."], { done: N, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chép một lần, <b>không phụ thuộc k</b>: thời gian và bộ nhớ <b>O(m · n)</b>.", "Each cell is copied once, <b>whatever k is</b>: <b>O(m · n)</b> time and memory."], { done: N });
    push(3, ["Điều nên nhớ", "What to remember"], ["Lưới trải thành một hàng: <b>chia n ra hàng, dư n ra cột</b>. Sau đó đây chính là bài 189, xoay mảng.", "Flatten the grid: <b>divide by n for the row, remainder for the column</b>. Then this is 189, rotate array."], { done: N });
    return { flat, m, n, N, k, show, answer, steps };
  },

  draw(st, g, { flat, m, n, N, k, show }) {
    const { W } = g, p = Math.min(50, (W - 14) / Math.max(n, 4)), s = p - 6, X = (c) => W / 2 + (c - (n - 1) / 2) * p, y1 = 12 + s / 2, y2 = y1 + m * p + 26, at = (i, y) => [X(i % n), y + Math.floor(i / n) * p], C = ["g0", "g1", "g3", "g4"], fit = (t) => Math.min(20, s * .46, (s - 4) / t.length * 1.7);
    flat.forEach((v, i) => { const [x, y] = at(i, y1), t = show(v); g.box("a" + i, x, y, s, s, { t, size: fit(t), c: C[Math.floor(i / n) % 4], fill: st.now === i ? "tint" : "pane", on: st.now === i, dim: st.part === 2 && st.now !== i && i < st.done && .4 }); });
    if (st.two) for (let d = 0; d < N; d++) { const [x, y] = at(d, y2), from = (d - k + N) % N; g.box("e" + d, x, y, s, s, { t: st.num && from >= st.done ? String(d) : "", size: 13, c: "line", dash: true, fill: "none", layer: 0, dim: .8 }); if (from < st.done) { const t = show(flat[from]); g.box("b" + from, x, y, s, s, { t, size: fit(t), c: C[Math.floor(from / n) % 4], fill: "tint", on: st.now === from, from: at(from, y1) }); } }
    g.text("floor", 0, y2 + (m - 1) * p + s / 2 + 12, "");
  },
};
