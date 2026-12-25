const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1351, Count Negative Numbers in a Sorted Matrix. A staircase walk from the bottom-left corner counts whole row tails at once. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a sorted matrix staircase visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]] },
    none: { name: ["Không có số âm", "No negatives"], input: [[[3, 2], [1, 0]]] },
    all: { name: ["Âm hết", "All negative"], input: [[[-1, -2], [-3, -4], [-5, -6]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 3 + f(2), n = 3 + f(3), a = Array.from({ length: m }, () => Array(n)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) a[i][j] = Math.min(i ? a[i - 1][j] : 5, j ? a[i][j - 1] : 5) - f(3); return [a]; },
  code: [
    "r, c, count = m - 1, 0, 0",
    "while r >= 0 and c < n:",
    "    if grid[r][c] < 0:",
    "        count += n - c",
    "        r -= 1",
    "    else:",
    "        c += 1",
    "return count",
  ],

  record([G]) {
    const m = G.length, n = G[0].length, steps = [], plain = G.flat().filter((v) => v < 0).length, show = (v) => String(v).replace("-", "−"), path = [], tails = {};
    let r = m - 1, c = 0, count = 0;
    const calc = () => [{ c: "g1", t: [`số âm <strong>${count}</strong>`, `negatives <strong>${count}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: path.map((p) => [...p]), tails: { ...tails }, ...extra });

    push(0, ["Đếm số âm trong ma trận đã sắp xếp", "Count negatives in a sorted matrix"], ["Mỗi hàng <b>giảm dần từ trái sang</b>, mỗi cột <b>giảm dần từ trên xuống</b>.", "Every row <b>falls from left to right</b>, every column <b>from top to bottom</b>."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Các số âm dồn về góc dưới bên phải.", "The negatives gather in the lower right."], { all: true });
    push(1, ["Xem hết mọi ô?", "Look at every cell?"], [`${m} × ${n} = <b>${m * n} ô</b>, không dùng gì tới thứ tự.`, `${m} × ${n} = <b>${m * n} cell${m * n === 1 ? "" : "s"}</b>, making no use of the order.`]);
    push(1, ["Đi bậc thang từ góc dưới trái", "Walk a staircase from the bottom left"], ["Gặp số âm: <b>cả phần bên phải của hàng cũng âm</b>, đếm một lượt rồi lên hàng trên. Gặp số không âm: các ô phía trên nó cũng không âm, <b>sang phải</b>.", "On a negative, <b>the rest of the row is negative too</b>: count it at once and go up. On a non-negative, everything above it is as well, so <b>go right</b>."]);

    path.push([r, c]);
    push(2, ["Đứng ở góc dưới bên trái", "Stand at the bottom left"], [`Ô (${r}, ${c}).`, `Cell (${r}, ${c}).`], { at: [r, c], calc: calc(), lines: [0] });
    while (r >= 0 && c < n) { const v = G[r][c], neg = v < 0, at = [r, c]; if (neg) { count += n - c; tails[r] = c; push(2, [`${show(v)} âm: đếm ${n - c} ô`, `${show(v)} is negative: count ${n - c}`], [r ? "Cả đuôi hàng này đều âm. Lên hàng trên." : "Cả đuôi hàng này đều âm. Hết hàng.", r ? "The whole tail of this row is. Go up." : "The whole tail of this row is. No rows are left."], { at, calc: calc(), lines: [1, 2, 3, 4] }); r--; } else { push(2, [`${show(v)} không âm: sang phải`, `${show(v)} is not negative: go right`], [c + 1 < n ? "Các ô phía trên trong cột này cũng không âm." : "Hết cột, dừng lại.", c + 1 < n ? "Neither is anything above it in this column." : "No columns are left, so stop."], { at, calc: calc(), lines: [1, 2, 5, 6] }); c++; } if (r >= 0 && c < n) path.push([r, c]); }
    if (count !== plain) throw new Error("recorded run differs from counting every cell");

    push(3, ["Xong", "Done"], [`Trả về <b>${count}</b>.`, `Return <b>${count}</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], [`Mỗi bước bỏ đi một hàng hoặc một cột: thời gian <b>O(m + n)</b>. Ở đây chỉ xem <b>${path.length}</b> ô.`, `Each step drops a row or a column: <b>O(m + n)</b> time. Only <b>${path.length}</b> cell${path.length === 1 ? " was" : "s were"} read here.`]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Ma trận sắp xếp cả hai chiều: bắt đầu ở <b>góc mà hai hướng đi trái ngược nhau</b>. Bài 240 tìm số cũng đi như vậy.", "In a matrix sorted both ways, start at <b>a corner where the two moves pull apart</b>. 240 searches the same way."]);
    return { G, m, n, show, answer: count, steps };
  },

  draw(st, g, { G, m, n, show }) {
    const { W } = g, p = Math.min(62, (W - 14) / Math.max(n, 4)), s = p - 7, X = (j) => W / 2 + (j - (n - 1) / 2) * p, Y = (i) => 12 + s / 2 + i * p;
    G.forEach((row, i) => row.forEach((v, j) => { const hot = st.all ? v < 0 : st.tails[i] !== undefined && j >= st.tails[i], now = st.at && st.at[0] === i && st.at[1] === j, t = show(v); g.box(`c${i}_${j}`, X(j), Y(i), s, s, { t, size: Math.min(24, s * .48, (s - 4) / t.length * 1.7), c: hot ? "g1" : now ? "g2" : "g0", fill: hot || now ? "tint" : "pane", on: now }); }));
    st.path.forEach(([r, c], k) => { if (k) { const [a, b] = st.path[k - 1]; g.line("p" + k, X(b), Y(a), X(c), Y(r), { c: "g3", w: 4, layer: 0 }); } });
    g.text("floor", 0, Y(m - 1) + s / 2 + 12, "");
  },
};
