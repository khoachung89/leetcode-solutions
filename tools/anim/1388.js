const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1388, Pizza With 3n Slices. The circle is cut into two lines and a table picks slices that never touch. Viewers play, pause, step or scrub, switch language, change speed and try random pizzas. It reads like a circular house robber and dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 1, 3, 7, 4, 8, 5, 7]] },
    six: { name: ["6 miếng", "6 slices"], input: [[8, 9, 8, 6, 1, 1]] },
    up: { name: ["Tăng dần", "Growing slices"], input: [[1, 2, 3, 4, 5, 6]] },
  },
  random() { return [Array.from({ length: Math.random() < 0.3 ? 6 : 9 }, () => 1 + Math.floor(Math.random() * 9))]; },
  code: [
    "def best(arr):",
    "    for i in range(1, m + 1):",
    "        for j in range(1, n + 1):",
    ["            skip = dp[i-1][j]               # bỏ miếng i", "            skip = dp[i-1][j]               # leave slice i"],
    ["            take = dp[i-2][j-1] + arr[i-1]  # lấy, né miếng kề", "            take = dp[i-2][j-1] + arr[i-1]  # take, skip its neighbour"],
    "            dp[i][j] = max(skip, take)",
    "    return dp[m][n]",
    ["# miếng đầu và miếng cuối kề nhau", "# the first and last slices touch"],
    "return max(best(slices[1:]), best(slices[:-1]))",
  ],

  record([s]) {
    const L = s.length, n = L / 3, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const run = (off) => { const a = s.slice(off, off + L - 1), m = L - 1, dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)); for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = Math.max(dp[i - 1][j], (i > 1 ? dp[i - 2][j - 1] : 0) + a[i - 1]); const pick = []; for (let i = m, j = n; i > 0 && j > 0;) { if (dp[i][j] === dp[i - 1][j]) i--; else { pick.push(i - 1 + off); i -= 2; j--; } } return { a, dp, best: dp[m][n], pick: pick.reverse(), off }; };
    const A = run(1), B = run(0), win = A.best >= B.best ? A : B, ans = win.best;
    if (L <= 9) { const play = (z) => (z.length ? Math.max(...z.map((x, i) => { const k = z.length, l = (i + k - 1) % k, r = (i + 1) % k; return x + play(z.filter((_, q) => q !== i && q !== l && q !== r)); })) : 0), z = play(s); if (z !== ans) throw new Error(`playing every round order gives ${z}, not ${ans}`); }
    let left = s.map((v, i) => i); const got = []; while (left.length) { let b = 0; left.forEach((i, x) => { if (s[i] > s[left[b]]) b = x; }); const k = left.length, l = (b + k - 1) % k, r = (b + 1) % k; got.push(left[b]); left = left.filter((_, x) => x !== b && x !== l && x !== r); } const gs = got.reduce((x, i) => x + s[i], 0);
    const N = [`${n} miếng`, n === 1 ? "1 slice" : `${n} slices`];

    push(0, ["Chia pizza với hai bạn", "Sharing with two friends"], [`Pizza có ${L} miếng xếp vòng tròn. Mỗi lượt bạn lấy một miếng, rồi hai bạn kia lấy <b>hai miếng kề nó</b>. Tổng của bạn lớn nhất là bao nhiêu?`, `A round pizza has ${L} slices. Each turn you take one, then two friends take <b>the two next to it</b>. What is the largest total you can get?`], {});
    push(1, ["Cứ lấy miếng to nhất?", "Always take the biggest?"], gs < ans ? [`Lấy ${got.map((i) => s[i]).join(", ")} được <b>${gs}</b>. Miếng to lấy trước làm mất luôn hai miếng ngon bên cạnh, nên <b>chưa phải tốt nhất</b>.`, `Taking ${got.map((i) => s[i]).join(", ")} gives <b>${gs}</b>. A big slice taken first loses two good ones beside it, so this is <b>not the best</b>.`] : [`Lần này được <b>${gs}</b> và may là đúng. Nhưng miếng to có thể làm mất <b>hai miếng ngon bên cạnh</b>.`, `Here it gives <b>${gs}</b> and happens to be right. But a big slice can lose <b>two good ones beside it</b>.`], { pick: got, bad: true });
    push(2, ["Nói lại cho gọn", "Say it more simply"], [`Các miếng của bạn <b>không bao giờ kề nhau</b>, và bộ nào không kề nhau cũng lấy được. Vậy chỉ cần chọn <b>${N[0]} không kề nhau</b>.`, `Your slices <b>never touch</b>, and any set that never touches can be taken. So just pick <b>${N[1]} that do not touch</b>.`], { pick: win.pick });
    push(2, ["Cắt vòng tròn", "Cut the circle"], ["Miếng đầu và miếng cuối kề nhau nên <b>không thể lấy cả hai</b>. Bỏ thử từng miếng một, vòng tròn thành <b>hai bài toán trên hàng thẳng</b>.", "The first and last slices touch, so <b>both cannot be taken</b>. Leave out one, then the other: the circle becomes <b>two problems on a line</b>."], { ends: true, lines: [7, 8] });
    if (L <= 12) { for (let j = 1; j <= n; j++) { const m = L - 1; let i = m; while (i > 1 && A.dp[i][j] === A.dp[i - 1][j]) i--; const skip = A.dp[i - 1][j], sub = i > 1 ? A.dp[i - 2][j - 1] : 0, v = A.a[i - 1]; push(2, [`Lấy tối đa ${j} miếng`, `At most ${j} ${j === 1 ? "slice" : "slices"}`], [`Bỏ miếng đầu. Mỗi ô chọn cái lớn hơn: <b>bỏ</b> miếng này (ô bên trái), hoặc <b>lấy</b> nó cộng với ô hàng trên, lùi hai cột.`, `Without the first slice. Each cell keeps the larger: <b>leave</b> this slice (the cell to the left), or <b>take</b> it plus the cell one row up, two columns back.`], { run: A, rows: j, hot: [i, j], calc: [{ t: `max(${skip}, ${sub} + ${v}) = ${A.dp[i][j]}`, c: "g1" }], lines: [1, 2, 3, 4, 5] }); }
      push(2, [`Bỏ miếng đầu: ${A.best}`, `Without the first: ${A.best}`], [`Ô cuối cùng là đáp án của hàng này: <b>${A.best}</b>.`, `The last cell answers this line: <b>${A.best}</b>.`], { run: A, rows: n, end: true, pick: A.pick, lines: [6] });
      push(2, [`Bỏ miếng cuối: ${B.best}`, `Without the last: ${B.best}`], [`Làm lại y như vậy cho hàng kia, được <b>${B.best}</b>.`, `Do the same for the other line and get <b>${B.best}</b>.`], { run: B, rows: n, end: true, pick: B.pick, lines: [6] }); }
    const E = { pick: win.pick, win: true, calc: [] };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], [`Lấy ${win.pick.map((i) => s[i]).join(" + ")} = <b>${ans}</b>.`, `Take ${win.pick.map((i) => s[i]).join(" + ")} = <b>${ans}</b>.`], { ...E, calc: [{ t: `max(${A.best}, ${B.best}) = ${ans}`, c: "g2" }], lines: [8] });
    push(3, ["Chi phí", "Cost"], [`Hai bảng, mỗi bảng ${L - 1} cột và ${n} hàng: <b>cỡ n²</b>.`, `Two tables of ${L - 1} columns and ${n} ${n === 1 ? "row" : "rows"}: <b>about n²</b>.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp <b>vòng tròn</b> mà đầu cuối vướng nhau, <b>bỏ thử từng đầu</b> để được hai bài toán trên hàng thẳng.", "When a <b>circle</b> ties its two ends together, <b>leave out each end in turn</b> and solve two straight lines."], E);
    return { answer: ans, steps, s, n };
  },

  draw(st, g, { s, n }) {
    const { W } = g, side = W > 640, L = s.length; if (L > 24) { g.text("big", W / 2, 60, [`pizza ${L} miếng`, `a pizza of ${L} slices`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const tab = !!st.run, H = side ? 330 : 352, R = tab ? (side ? 96 : 66) : side ? 118 : 116, tl = side ? 84 : 62, tu = Math.min(side ? 52 : 40, (W - (side ? 250 : 0) - tl - 4) / (L - 1)), cx = tab && side ? (W - 250 - tl - tu * (L - 1)) / 2 + 118 : W / 2, cy = tab ? (side ? 160 : 88) : 160, bw = tab && !side ? 30 : 40, P = new Set(st.pick || []), gone = tab ? (st.run.off ? 0 : L - 1) : -1, col = st.bad ? "red" : "g2";
    const at = (i) => { const a = -Math.PI / 2 + ((i + 0.5) / L) * 2 * Math.PI; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
    for (let i = 0; i < L; i++) { const [x, y] = at(i), [x2, y2] = at((i + 1) % L); g.line("r" + i, x, y, x2, y2, { c: "line", w: 2, layer: 0, dash: tab && i === L - 1 }); }
    for (let i = 0; i < L; i++) { const [x, y] = at(i), p = P.has(i), e = st.ends && (i === 0 || i === L - 1), cur = tab && st.hot && i === st.hot[0] - 1 + st.run.off; g.box("p" + i, x, y, bw, bw - 6, { t: String(s[i]), size: tab && !side ? 15 : 18, bold: true, c: p ? col : e || cur ? "g1" : "soft", fill: i === gone ? "none" : p || e || cur ? "tint" : "pane", on: p || e || cur, dash: i === gone, dim: i === gone, r: 8 }); }
    if (st.ends) { const [x, y] = at(0), [x3] = at(L - 1); g.text("e0", x + 8, y - 34, ["đầu", "first"], { size: 14, c: "g1" }); g.text("e1", x3 - 8, y - 34, ["cuối", "last"], { size: 14, c: "g1" }); }
    if (st.pick && !tab) g.text("sum", cx, cy, String(st.pick.reduce((a, i) => a + s[i], 0)), { size: 26, bold: true, c: col });
    if (tab) { const { a, dp } = st.run, m = a.length, lab = tl, u = tu, x0 = side ? cx + 132 + lab : (W - lab - u * m) / 2 + lab, y0 = side ? 160 - (n * 34) / 2 : 200, X = (i) => x0 + (i - 0.5) * u, Y = (j) => y0 + j * 34;
      for (let i = 1; i <= m; i++) g.text("h" + i, X(i), y0, String(a[i - 1]), { size: 16, bold: true, c: "ink" }); g.text("hl", x0 - 8, y0, ["miếng", "slice"], { size: 14, a: "end" });
      for (let j = 1; j <= n; j++) { g.text("l" + j, x0 - 8, Y(j), side ? [`≤ ${j} miếng`, `≤ ${j}`] : `≤ ${j}`, { size: 14, a: "end", c: j === st.rows && st.hot ? "g1" : "soft" }); for (let i = 1; i <= m; i++) { const hot = st.hot && st.hot[0] === i && st.hot[1] === j, src = st.hot && ((i === st.hot[0] - 1 && j === st.hot[1]) || (i === st.hot[0] - 2 && j === st.hot[1] - 1)), fin = st.end && i === m && j === n, show = j <= st.rows; g.box(`c${i}-${j}`, X(i), Y(j), u - 4, 30, { t: show ? String(dp[i][j]) : "", size: 15, bold: hot || fin, c: hot ? "g1" : fin ? "g2" : src ? "g0" : "soft", fill: hot || src || fin ? "tint" : "pane", on: hot || fin, r: 5 }); } } }
    g.text("floor", 0, H - 16, "");
  },
};
