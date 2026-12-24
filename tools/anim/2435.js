const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2435, Paths in Matrix Whose Sum Is Divisible by K. Each cell keeps one count per remainder, and stepping onto a number shifts those counts around. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a grid dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 2, 4], [3, 0, 5], [0, 7, 2]], 3] },
    ones: { name: ["Toàn số 1", "All ones"], input: [[[1, 1, 1], [1, 1, 1]], 2] },
    row: { name: ["Một cột", "A single column"], input: [[[1], [2], [3]], 2] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), m = R(2, 3), n = 3; return [Array.from({ length: m }, () => Array.from({ length: n }, () => R(0, 9))), R(2, 3)]; },
  code: [
    ["đếm[ô][r] = số đường tới ô có tổng dư r", "count[cell][r] = paths with sum ≡ r (mod k)"],
    ["với mỗi ô mang số v:", "for each cell holding v:"],
    ["    với mỗi số dư r:", "    for each remainder r:"],
    ["        đường = từ trên[r] + từ trái[r]", "        ways = above[r] + left[r]"],
    ["        đếm[ô][(r + v) mod k] += đường", "        count[cell][(r + v) mod k] += ways"],
    ["return đếm[ô cuối][0]", "return count[last cell][0]"],
  ],

  record([G, k]) {
    const M = 1000000007, m = G.length, n = G[0].length, small = m <= 3 && n <= 3 && k <= 3, all = [], log = []; let dp = Array.from({ length: n }, () => Array(k).fill(0)); for (let i = 0; i < m; i++) { const nw = Array.from({ length: n }, () => Array(k).fill(0)); for (let j = 0; j < n; j++) { const v = G[i][j]; if (!i && !j) nw[0][v % k] = 1; else for (let r = 0; r < k; r++) { const w = (i ? dp[j][r] : 0) + (j ? nw[j - 1][r] : 0); if (w) { const q = (r + v) % k; nw[j][q] = (nw[j][q] + w) % M; } } if (small) { all.push([...nw[j]]); log.push({ i, j, v, inn: Array.from({ length: k }, (_, r) => (i ? dp[j][r] : 0) + (j ? nw[j - 1][r] : 0)) }); } } dp = nw; } const ans = dp[n - 1][0];
    if (m + n <= 10) { let z = 0; const go = (i, j, s) => { s += G[i][j]; if (i === m - 1 && j === n - 1) { if (s % k === 0) z++; return; } if (i + 1 < m) go(i + 1, j, s); if (j + 1 < n) go(i, j + 1, s); }; go(0, 0, 0); if (z !== ans) throw new Error("walking every path disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, ["Đường đi có tổng chia hết cho k", "Paths whose sum divides by k"], [`Đi từ góc trên trái tới góc dưới phải, chỉ <b>xuống hoặc sang phải</b>. Có bao nhiêu đường mà tổng các số <b>chia hết cho ${f(k)}</b>?`, `Go from the top-left to the bottom-right, only <b>down or right</b>. How many paths have a sum <b>divisible by ${e(k)}</b>?`], {});
    push(1, ["Đi hết mọi đường?", "Walk every path?"], ["Số đường tăng <b>theo hàm mũ</b>. Nhớ riêng số đường tới mỗi ô cũng chưa đủ, vì còn phải biết <b>tổng của chúng dư mấy</b>.", "The number of paths grows <b>exponentially</b>. Counting paths per cell is not enough either: you must know <b>what remainder</b> their sums leave."], {});
    push(2, ["Mỗi ô nhớ theo số dư", "One count per remainder"], [`Tổng cụ thể không quan trọng, chỉ cần <b>số dư khi chia cho ${f(k)}</b>. Mỗi ô giữ ${f(k)} con số: bao nhiêu đường tới đây với từng số dư.`, `The exact sum does not matter, only its <b>remainder modulo ${e(k)}</b>. Each cell keeps ${e(k)} ${k === 1 ? "number" : "numbers"}: how many paths arrive with each remainder.`], { t: 0, lines: [0] });
    if (small) log.forEach((l, q) => { const nz = l.inn.map((w, r) => [w, r]).filter((x) => x[0]), first = !q, sh = l.v % k; push(2, [`Ô mang số ${l.v}`, `The cell holding ${l.v}`], first ? [`Điểm xuất phát: một đường, tổng ${l.v}, <b>dư ${sh}</b>.`, `The start: one path with sum ${l.v}, <b>remainder ${sh}</b>.`] : [(l.i && l.j ? "Cộng ô trên và ô bên trái. " : `Chỉ có một lối vào, từ ${l.i ? "trên" : "bên trái"}. `) + (sh ? `Thêm ${l.v} thì mọi số dư <b>dời đi ${sh}</b>.` : `Thêm ${l.v} thì số dư <b>không đổi</b>.`), (l.i && l.j ? "Add the cell above and the one on the left. " : `There is just one way in, from ${l.i ? "above" : "the left"}. `) + (sh ? `Adding ${l.v} <b>shifts every remainder by ${sh}</b>.` : `Adding ${l.v} <b>changes no remainder</b>.`)], { t: q + 1, at: [l.i, l.j], calc: first ? undefined : nz.slice(0, 3).map(([w, r]) => ({ t: [`dư ${r} → ${(r + l.v) % k}: ${w}`, `rem ${r} → ${(r + l.v) % k}: ${w}`], c: (r + l.v) % k ? "g3" : "g2" })), lines: first ? [0] : [1, 2, 3, 4] }); });
    else push(2, ["Điền từng hàng", "Fill row by row"], ["Mỗi ô chỉ cần <b>ô trên và ô bên trái</b>, nên giữ một hàng là đủ.", "Each cell needs only <b>the one above and the one on the left</b>, so one row is enough."], { lines: [1, 2, 3, 4] });
    const F = small ? { t: m * n, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small ? [`Ở ô cuối, số đường có <b>dư 0</b> là ${ans}.`, `In the last cell, the paths with <b>remainder 0</b> number ${ans}.`] : ["Lấy số đếm của <b>dư 0</b> ở ô cuối, chia dư 1\u00a0000\u00a0000\u00a0007.", "Take the count for <b>remainder 0</b> in the last cell, modulo 1,000,000,007."], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Số ô nhân với k, <b>nhiều nhất 2,5 triệu</b> phép cộng.", "Cells times k, <b>at most 2.5 million</b> additions."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi về <b>chia hết</b> thì cho <b>số dư</b> vào trạng thái, và quên tổng thật đi.", "For questions of <b>divisibility</b>, put the <b>remainder</b> in the state and forget the real sum."], F);
    return { answer: ans, steps, G, k, m, n, all, small };
  },

  draw(st, g, { G, k, m, n, all, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`lưới ${m} × ${n}, k = ${k}`, `a ${m} × ${n} grid, k = ${k}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(130, (W - 6) / n), h = 76, x = (c) => W / 2 + (c - (n - 1) / 2) * u, y = (r) => 42 + r * h, at = st.at, K = ["g2", "g3", "g1"]; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) { const q = r * n + c, dn = st.t > q, me = at && at[0] === r && at[1] === c, sr = at && ((at[0] === r + 1 && at[1] === c) || (at[0] === r && at[1] === c + 1)), last = st.end && q === m * n - 1; g.box(`c${q}`, x(c), y(r), u - 8, h - 8, { c: me ? "g1" : sr || last ? "g2" : dn ? "g0" : "line", fill: "pane", on: me || last, r: 8, layer: 0 }); const D = st.t === undefined; g.text(`v${q}`, x(c), y(r) - (D ? 0 : 16), String(G[r][c]), { size: D ? 22 : 18, bold: true, c: me ? "g1" : "ink", layer: 1 }); if (!D) for (let z = 0; z < k; z++) { const w = Math.min(38, (u - 16) / k); g.box(`k${q}-${z}`, x(c) + (z - (k - 1) / 2) * w, y(r) + 14, w - 4, 28, { t: dn ? String(all[q][z]) : "", size: 16, bold: true, c: dn && all[q][z] ? K[z] : "line", ink: dn && !all[q][z] ? "soft" : undefined, fill: dn && all[q][z] ? "tint" : "pane", on: last && !z, r: 5, layer: 1 }); } }
    g.text("cap", W / 2, y(m - 1) + h / 2 + 20, st.t === undefined ? `k = ${k}` : [`ba ô nhỏ: số đường dư ${["0", "0, 1", "0, 1, 2"][k - 1]}`.replace("ba", ["một", "hai", "ba"][k - 1]), `small boxes: paths with remainder ${["0", "0, 1", "0, 1, 2"][k - 1]}`], { size: 14 }); g.text("floor", 0, y(m - 1) + h / 2 + 36, "");
  },
};
