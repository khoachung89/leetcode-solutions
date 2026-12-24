const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1420, Build Array Where You Can Find The Maximum Exactly K Comparisons. A table counts arrays by their maximum and by how often it was beaten. Viewers play, pause, step or scrub, switch language, change speed and try random sizes. It reads like a counting dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 4, 2] },
    three: { name: ["Kỷ lục 3 lần", "Three records"], input: [5, 4, 3] },
    none: { name: ["Không thể", "Impossible"], input: [5, 2, 3] },
  },
  random() { const m = 3 + Math.floor(Math.random() * 3); return [3 + Math.floor(Math.random() * 3), m, 1 + Math.floor(Math.random() * 3)]; },
  code: [
    ["dp[j][1] = 1 với mọi j       # mảng có một số", "dp[j][1] = 1 for every j     # arrays of one number"],
    ["for _ in range(n - 1):       # thêm một số", "for _ in range(n - 1):       # one more number"],
    "    for c in range(1, k + 1):",
    "        prefix = 0",
    "        for j in range(1, m + 1):",
    "            new[j][c] = dp[j][c] * j + prefix",
    "            prefix += dp[j][c - 1]",
    ["return tổng dp[j][k]", "return sum of dp[j][k]"],
  ],

  record([n, m, k]) {
    const M = 1000000007n, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), num = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), dead = k === 0 || k > m, small = n <= 6 && m <= 6 && k <= 4 && !dead, T = () => Array.from({ length: m + 1 }, () => Array(k + 1).fill(0n));
    let dp = T(); if (k) for (let j = 1; j <= m; j++) dp[j][1] = 1n; const log = [dp]; if (k) for (let i = 2; i <= n; i++) { const nw = T(); for (let c = 1; c <= k; c++) { let p = 0n; for (let j = 1; j <= m; j++) { nw[j][c] = (dp[j][c] * BigInt(j) + p) % M; p = (p + dp[j][c - 1]) % M; } } dp = nw; if (small) log.push(dp); } let ans = 0n; if (k) for (let j = 1; j <= m; j++) ans = (ans + dp[j][k]) % M; const answer = Number(ans);
    let ex = null; if (m ** n <= 8000) { let z = 0; for (let v = 0; v < m ** n; v++) { let x = v, mx = 0, c = 0; const a = []; for (let i = 0; i < n; i++) { const d = (x % m) + 1; x = Math.floor(x / m); a.push(d); if (d > mx) { mx = d; c++; } } if (c === k) { z++; if (!ex || (z * 7919) % 13 === 5) ex = a; } } if (z !== answer) throw new Error(`building every array gives ${z}, not ${answer}`); } if (!ex && n <= 10) ex = Array.from({ length: n }, (_, i) => Math.min(m, i + 1)); const rec = (ex || []).map((x, i) => ex.slice(0, i).every((y) => y < x)), times = [`${k} lần`, k === 1 ? "once" : `${k} times`];

    push(0, ["Đếm mảng theo số kỷ lục", "Count arrays by records"], [`Mảng có ${n} số, mỗi số từ 1 tới ${m}. Đọc từ trái sang, số nào <b>lớn hơn mọi số trước nó</b> là một kỷ lục. Có bao nhiêu mảng lập kỷ lục <b>đúng ${times[0]}</b>?`, `An array has ${n} ${n === 1 ? "number" : "numbers"} from 1 to ${m}. Reading from the left, a number <b>larger than all before it</b> is a record. How many arrays have a record <b>exactly ${times[1]}</b>?`], { ex, rec });
    push(1, ["Viết ra hết?", "Write them all out?"], [`Có ${m}<sup>${n}</sup>${n <= 6 ? ` = <b>${num(m ** n)}</b>` : ""} mảng. Với 50 số từ 1 tới 100 thì con số này dài <b>101 chữ số</b>.`, `There are ${m}<sup>${n}</sup>${n <= 6 ? ` = <b>${num(m ** n)}</b>` : ""} arrays. With 50 numbers up to 100, that count has <b>101 digits</b>.`], { ex, rec });
    if (dead) push(2, ["Đủ chỗ cho kỷ lục không?", "Is there room for the records?"], k ? [`Mỗi kỷ lục phải lớn hơn cái trước, mà chỉ có ${m} giá trị. <b>${k} kỷ lục là không thể</b>.`, `Each record must beat the one before, and there ${m === 1 ? "is only 1 value" : `are only ${m} values`}. <b>${k} records are impossible</b>.`] : ["Số đầu tiên <b>luôn là một kỷ lục</b>, nên 0 lần là không thể.", "The first number is <b>always a record</b>, so zero is impossible."], { ex, rec, lines: [0] });
    else {
      push(2, ["Chỉ nhớ hai điều", "Remember two things only"], ["Muốn biết số tiếp theo có phá kỷ lục không, chỉ cần <b>số lớn nhất hiện tại</b> và <b>đã lập kỷ lục mấy lần</b>. Đếm mảng theo hai điều đó.", "To know whether the next number is a record, you only need <b>the current maximum</b> and <b>how many records so far</b>. Count arrays by those two."], small ? { at: 0, lines: [0] } : { lines: [0] });
      if (small) for (let i = 1; i < n; i++) { const o = log[i - 1], w = log[i]; let hot = [m, Math.min(k, i + 1)]; const [j, c] = hot, pre = Array.from({ length: j - 1 }, (_, x) => o[x + 1][c - 1]), ps = pre.reduce((a, b) => a + b, 0n); push(2, [`Thêm số thứ ${i + 1}`, `Add number ${i + 1}`], [`Xét ô lớn nhất ${j}, ${c} kỷ lục. Thêm một số <b>không quá ${j}</b> thì giữ nguyên (${j} cách)${c > 1 ? `, hoặc số ${j} <b>phá kỷ lục</b> của các mảng nhỏ hơn` : ""}.`, `Take the cell with maximum ${j} and ${c} ${c === 1 ? "record" : "records"}. Adding a number <b>up to ${j}</b> changes nothing (${j} ${j === 1 ? "way" : "ways"})${c > 1 ? `, or ${j} <b>beats the record</b> of smaller arrays` : ""}.`], { at: i, hot, calc: [{ t: `${num(o[j][c])} × ${j}${c > 1 ? ` + ${num(ps)}` : ""} = ${num(w[j][c])}`, c: "g2" }], lines: [1, 2, 3, 4, 5, 6] }); }
      else push(2, ["Thêm từng số một", "Add numbers one by one"], ["Mỗi số thêm vào: hoặc giữ nguyên số lớn nhất, hoặc <b>phá kỷ lục</b>. Tổng các ô nhỏ hơn được cộng dồn nên mỗi ô tính rất nhanh.", "Each new number either keeps the maximum or <b>beats it</b>. A running sum over smaller maxima makes each cell quick."], { lines: [1, 2, 3, 4, 5, 6] }); }
    const E = small ? { at: n - 1, win: true } : { ex, rec };
    push(3, [`Kết quả: ${num(answer)}`, `Result: ${num(answer)}`], dead ? ["Không có mảng nào thỏa: <b>0</b>.", "No array fits: <b>0</b>."] : [`Cộng cả cột ${k} kỷ lục: <b>${num(answer)}</b> mảng.`, `Add up the column for ${k} ${k === 1 ? "record" : "records"}: <b>${num(answer)}</b> ${answer === 1 ? "array" : "arrays"}.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số thêm vào đi qua bảng một lần: <b>n × m × k</b> bước.", "Each added number walks the table once: <b>n × m × k</b> steps."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm mảng theo cách <b>thêm dần từng số</b>: chỉ giữ những gì ảnh hưởng tới số tiếp theo.", "Count arrays by <b>adding one number at a time</b>, keeping only what affects the next one."], E);
    return { answer, steps, n, m, k, log, num };
  },

  draw(st, g, { m, k, log, num }) {
    const { W } = g, side = W > 640; if (st.at === undefined) { if (!st.ex) { g.text("floor", 0, 200, ""); return; } const u = Math.min(56, (W - 8) / st.ex.length); st.ex.forEach((x, i) => { const X = W / 2 + (i - (st.ex.length - 1) / 2) * u, r = st.rec[i]; g.box("x" + i, X, 70, u - 6, 48, { t: String(x), size: 20, bold: true, c: r ? "g1" : "soft", fill: r ? "tint" : "pane", on: r, r: 7 }); }); g.text("xl", W / 2, 120, [`ví dụ: ${st.rec.filter(Boolean).length} kỷ lục (tô cam)`, `example: ${st.rec.filter(Boolean).length} ${st.rec.filter(Boolean).length === 1 ? "record" : "records"} (orange)`], { size: 15 }); g.text("floor", 0, 200, ""); return; }
    const two = st.at > 0 && !st.win, cw = Math.min(side ? 90 : 58, ((two ? W / 2 : W) - 50) / k), lab = 40, wT = lab + cw * k, y0 = 67, h = 37, tabs = two ? [["o", st.at - 1, W / 2 - (side ? 40 : 4) - wT, [`${st.at} số`, `${st.at} ${st.at === 1 ? "number" : "numbers"}`]], ["w", st.at, W / 2 + (side ? 40 : 4), [`${st.at + 1} số`, `${st.at + 1} numbers`]]] : [["w", st.at, (W - wT) / 2, [`${st.at + 1} số`, `${st.at + 1} ${st.at ? "numbers" : "number"}`]]];
    tabs.forEach(([p, t, L, ti]) => { g.text("t" + p, L + lab + (cw * k) / 2, 14, ti, { size: 15, bold: true }); for (let c = 1; c <= k; c++) g.text(`h${p}${c}`, L + lab + (c - 0.5) * cw, 38, `${c}×`, { size: 14 });
      for (let j = 1; j <= m; j++) { const y = y0 + (j - 1) * h; g.text(`r${p}${j}`, L + lab - 8, y, String(j), { size: 15, a: "end", bold: true }); for (let c = 1; c <= k; c++) { const v = log[t][j][c], H = st.hot, hot = p === "w" && H && H[0] === j && H[1] === c, same = p === "o" && H && H[0] === j && H[1] === c, less = p === "o" && H && c === H[1] - 1 && j < H[0], fin = st.win && c === k, cc = hot || fin ? "g2" : same ? "g0" : less ? "g1" : "soft"; g.box(`c${p}${j}-${c}`, L + lab + (c - 0.5) * cw, y, cw - 5, h - 6, { t: num(v), size: 15, bold: cc !== "soft", c: cc, fill: cc !== "soft" ? "tint" : "pane", on: hot || fin, dim: !v && cc === "soft", r: 5 }); } } });
    g.text("ft", W / 2, y0 + m * h + 6, ["hàng: số lớn nhất, cột: số kỷ lục", "row: maximum, column: records"], { size: 14 }); g.text("floor", 0, y0 + m * h + 22, "");
  },
};
