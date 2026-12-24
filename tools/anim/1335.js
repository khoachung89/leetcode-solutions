const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1335, Minimum Difficulty of a Job Schedule. The job list is cut into one block per day, each day costs its hardest job, and a table finds the cheapest cut. Viewers play, pause, step or scrub, switch language, change speed and try random jobs. It reads like a partition dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 4, 9, 7, 8, 2], 3] },
    two: { name: ["Hai ngày", "Two days"], input: [[6, 5, 4, 3, 2, 1], 2] },
    few: { name: ["Không đủ việc", "Too few jobs"], input: [[9, 9, 9], 4] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 9)), 2 + Math.floor(Math.random() * 2)]; },
  code: [
    "if n < d: return -1",
    ["# dp[k][i]: chi phí nhỏ nhất để xong i việc đầu trong k ngày", "# dp[k][i]: least cost to finish the first i jobs in k days"],
    ["for mỗi ngày k, mỗi số việc i:", "for each day k, each job count i:"],
    ["    hardest = 0", "    hardest = 0"],
    ["    for p từ i-1 lùi về:           # ngày k làm việc p+1 .. i", "    for p from i-1 downwards:      # day k does jobs p+1 .. i"],
    "        hardest = max(hardest, job[p])",
    "        dp[k][i] = min(dp[k][i], dp[k-1][p] + hardest)",
    "return dp[d][n]",
  ],

  record([job, d]) {
    const n = job.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), I = Infinity;
    const dp = Array.from({ length: d + 1 }, () => Array(n + 1).fill(I)), from = Array.from({ length: d + 1 }, () => Array(n + 1).fill(-1)), ok = n >= d; dp[0][0] = 0;
    if (ok) for (let k = 1; k <= d; k++) for (let i = k; i <= n - (d - k); i++) { let h = 0; for (let p = i - 1; p >= k - 1; p--) { h = Math.max(h, job[p]); if (dp[k - 1][p] + h < dp[k][i]) { dp[k][i] = dp[k - 1][p] + h; from[k][i] = p; } } }
    const ans = ok ? dp[d][n] : -1, cuts = (k, i) => { const z = []; for (; k > 0; k--) { z.unshift([from[k][i], i]); i = from[k][i]; } return z; }, mxOf = (a, b) => Math.max(...job.slice(a, b));
    if (n <= 12) { let b = I; const go = (s, k, t) => { if (k === 1) { b = Math.min(b, t + mxOf(s, n)); return; } for (let e = s + 1; e <= n - k + 1; e++) go(e, k - 1, t + mxOf(s, e)); }; if (ok) go(0, d, 0); if ((ok ? b : -1) !== ans) throw new Error(`trying every cut gives ${b}, not ${ans}`); }
    let ways = 1; if (ok) for (let i = 1; i < d; i++) ways = (ways * (n - i)) / i; const small = n <= 8 && d <= 4, naive = ok ? [...Array.from({ length: d - 1 }, (_, i) => [i, i + 1]), [d - 1, n]] : [], nc = ok ? naive.reduce((t, [a, b]) => t + mxOf(a, b), 0) : 0;

    push(0, ["Chia việc ra các ngày", "Split jobs over days"], [`Làm <b>đúng thứ tự</b>, trong <b>đúng ${d} ngày</b>, ngày nào cũng có việc. Mỗi ngày tốn bằng <b>việc khó nhất</b> hôm đó. Tổng nhỏ nhất là bao nhiêu?`, `Do the jobs <b>in order</b>, over <b>exactly ${d} ${d === 1 ? "day" : "days"}</b>, with work every day. A day costs its <b>hardest job</b>. What is the smallest total?`], {});
    push(1, ["Thử mọi cách chia?", "Try every split?"], ok ? [`Ở đây có <b>${ways} cách</b>${nc > ans ? `, và chia bừa có thể tốn ${nc}` : ""}. Với 300 việc trong 10 ngày thì có <b>hơn 10¹⁶ cách</b>.`, `There ${ways === 1 ? "is" : "are"} <b>${ways} ${ways === 1 ? "way" : "ways"}</b> here${nc > ans ? `, and a careless one can cost ${nc}` : ""}. For 300 jobs over 10 days there are <b>over 10¹⁶</b>.`] : [`Có ${n} việc mà phải chia cho ${d} ngày: <b>luôn có ngày trống</b>, khỏi cần thử.`, `There are ${n} jobs for ${d} days: <b>some day is always empty</b>, so there is nothing to try.`], nc > ans ? { blocks: naive, bad: true } : {});
    push(2, ["Nhìn vào ngày cuối", "Look at the last day"], ok ? ["Ô (k, i): xong <b>i việc đầu trong k ngày</b> tốn ít nhất bao nhiêu. Ngày cuối làm một đoạn, phần trước đó <b>đã có trong hàng trên</b>.", "Cell (k, i): the least cost of <b>the first i jobs in k days</b>. The last day takes one block, and what comes before is <b>in the row above</b>."] : ["Bước đầu tiên là so số việc với số ngày. <b>Ít việc hơn</b> thì trả về −1 ngay.", "The first step compares jobs with days. With <b>fewer jobs</b>, return −1 at once."], { k: 0, i: 0, lines: ok ? [1] : [0] });
    if (ok && small) for (let k = 1; k <= d; k++) { const last = n - (d - k); if (k === 1) { push(2, ["Ngày 1", "Day 1"], ["Chỉ có một ngày thì tốn bằng <b>việc khó nhất từ đầu</b> đến đó.", "With a single day the cost is <b>the hardest job so far</b>."], { k: 1, i: last, row: true, blocks: cuts(1, last), lines: [2, 3, 4, 5, 6] }); continue; }
      for (let i = k; i <= last; i++) { const z = []; let h = 0; for (let p = i - 1; p >= k - 1; p--) { h = Math.max(h, job[p]); z.push([p, dp[k - 1][p], h]); } const b = from[k][i], c = z.find((x) => x[0] === b), done = i === n && k === d;
        push(2, [`Ngày ${k}, xong ${i} việc`, `Day ${k}, ${i} jobs done`], z.length === 1 ? [`Chỉ có một cách: ngày ${k} làm <b>một việc</b>, tốn ${c[2]}, các ngày trước tốn ${c[1]}.`, `Only one way: day ${k} does <b>one job</b> for ${c[2]}, and earlier days cost ${c[1]}.`] : [`Thử ${z.length} chỗ cắt. Tốt nhất: ngày ${k} làm <b>${i - b} việc cuối</b>, khó nhất ${c[2]}, trước đó tốn ${c[1]}.`, `Try ${z.length} cuts. Best: day ${k} does <b>the last ${i - b === 1 ? "job" : `${i - b} jobs`}</b>, hardest ${c[2]}, after ${c[1]} before.`], { k, i, p: b, opts: z.map((x) => x[0]), blocks: cuts(k, i), calc: z.slice(0, 5).map(([p, a, m]) => ({ t: `${a} + ${m} = ${a + m}`, c: p === b ? "g2" : "soft" })), lines: [2, 4, 5, 6] }); } }
    const E = ok ? { k: d, i: n, end: true, blocks: cuts(d, n) } : { k: 0, i: 0 };
    push(3, [`Kết quả: ${ok ? ans : "−1"}`, `Result: ${ok ? ans : "−1"}`], ok ? [`Chia thành ${d} đoạn như hình: <b>${n <= 12 ? `${E.blocks.map(([a, b]) => mxOf(a, b)).join(" + ")} = ` : ""}${ans}</b>.`, `Cut into ${d} ${d === 1 ? "block" : "blocks"} as shown: <b>${n <= 12 ? `${E.blocks.map(([a, b]) => mxOf(a, b)).join(" + ")} = ` : ""}${ans}</b>.`] : [`Chỉ có ${n} việc cho ${d} ngày, <b>không chia được</b>.`, `Only ${n} jobs for ${d} days: <b>it cannot be done</b>.`], { ...E, lines: ok ? [7] : [0] });
    push(3, ["Chi phí", "Cost"], ["Có d × n ô, mỗi ô thử tối đa n chỗ cắt: <b>d × n² bước</b>. Lùi dần từng việc nên việc khó nhất <b>khỏi tính lại</b>.", "There are d × n cells, each trying up to n cuts: <b>d × n² steps</b>. Stepping back one job at a time, the hardest job is <b>never recomputed</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chia một dãy thành <b>k đoạn liền nhau</b>? Thử mọi <b>chỗ cắt cuối cùng</b>, phần trước đó lấy lại từ kết quả của <b>k − 1 đoạn</b>.", "Cutting a list into <b>k consecutive blocks</b>? Try every <b>last cut</b> and reuse the answers for <b>k − 1 blocks</b>."], E);
    return { answer: ans, steps, job, d, n, dp };
  },

  draw(st, g, { job, d, n, dp }) {
    const { W } = g, side = W > 640, N = Math.min(n, 8), D = Math.min(d, 4), w = Math.min(side ? 72 : 48, (W - 72) / N), x0 = W / 2 - (N * w) / 2 + 28, X = (k) => x0 + (k + 0.5) * w, base = 132, mx = Math.max(1, ...job), cs = ["g0", "g1", "g3", "g4"], bk = (k) => (st.blocks || []).findIndex(([a, b]) => k >= a && k < b), hard = (st.blocks || []).map(([a, b]) => job.indexOf(Math.max(...job.slice(a, b)), a));
    for (let k = 0; k < N; k++) { const h = 14 + (job[k] / mx) * 78, b = bk(k); g.box("j" + k, X(k), base - h / 2, w - 8, h, { t: "", c: b >= 0 ? cs[b % 4] : "soft", fill: b >= 0 ? (hard.includes(k) ? "solid" : "tint") : "pane", dim: !!st.blocks && b < 0, r: 4 }); g.text("n" + k, X(k), base - h - 13, String(job[k]), { size: 17, bold: true, c: hard.includes(k) ? cs[b % 4] : undefined, dim: !!st.blocks && b < 0 }); }
    (st.blocks || []).forEach(([a, b], i) => { if (b > N) return; const x = (X(a) + X(b - 1)) / 2; g.line("bl" + i, X(a) - w / 2 + 5, base + 7, X(b - 1) + w / 2 - 5, base + 7, { c: cs[i % 4], w: 3 }); g.text("bt" + i, x, base + 23, b - a > 1 || side ? [`ngày ${i + 1}`, `day ${i + 1}`] : [`ng. ${i + 1}`, `day ${i + 1}`], { size: 15, bold: true, c: cs[i % 4] }); });
    const top = 204, rh = 36; g.text("hl", x0 - 10, top - 16, ["số việc", "jobs"], { size: 14, a: "end" }); for (let k = 0; k < N; k++) g.text("h" + k, X(k), top - 16, String(k + 1), { size: 15, bold: st.i === k + 1 && !st.row });
    for (let r = 1; r <= D; r++) { g.text("r" + r, x0 - 10, top + (r - 0.5) * rh, [`ngày ${r}`, `day ${r}`], { size: 14, a: "end", bold: st.k === r });
      for (let i = 1; i <= N; i++) { const v = dp[r][i], use = v < Infinity, kn = use && st.k !== undefined && (r < st.k || (r === st.k && i <= st.i)), now = kn && r === st.k && i === st.i && !st.row, o = st.opts?.includes(i) && r === st.k - 1, best = o && st.p === i, fin = st.end && st.blocks.some(([, b], q) => q + 1 === r && b === i);
        g.box(`c${r}_${i}`, X(i - 1), top + (r - 0.5) * rh, w - 6, rh - 6, { t: kn ? String(v) : use ? "" : "–", size: 17, bold: true, c: now || best || fin ? "g2" : o ? "g1" : kn ? "g0" : "soft", fill: kn ? "tint" : use ? "pane" : "none", on: !!(now || best || fin || o), dim: !use, r: 4 }); } }
    g.text("floor", 0, top + D * rh + 4, "");
  },
};
