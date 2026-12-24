const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1340, Jump Game V. Jumps only go down, so the lowest bars are settled first and higher bars build on them. Viewers play, pause, step or scrub, switch language, change speed and try random bars. It reads like a bar chart and dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 5, 8, 12, 5, 3, 9, 10], 2] },
    stairs: { name: ["Bậc thang", "A staircase"], input: [[7, 6, 5, 4, 3, 2, 1], 1] },
    flat: { name: ["Bằng nhau hết", "All equal"], input: [[3, 3, 3, 3, 3], 3] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 12)), 1 + Math.floor(Math.random() * 3)]; },
  code: [
    "dp = [1] * n",
    ["for i theo thứ tự cột thấp trước:", "for i, lowest bars first:"],
    ["    for mỗi hướng trái, phải:", "    for each side, left and right:"],
    ["        for j cách i từ 1 đến d:", "        for j at distance 1 to d from i:"],
    ["            if j ra ngoài or arr[j] >= arr[i]: break", "            if j is outside or arr[j] >= arr[i]: break"],
    "            dp[i] = max(dp[i], dp[j] + 1)",
    "return max(dp)",
  ],

  record([arr, d]) {
    const n = arr.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), num = (x) => { const t = String(x).replace(/\B(?=(\d{3})+$)/g, "_"); return [t.replace(/_/g, "\u00a0"), t.replace(/_/g, ",")]; };
    const ord = [...arr.keys()].sort((a, b) => arr[a] - arr[b] || a - b), dp = Array(n).fill(1), nx = Array(n).fill(-1), can = [], wall = [], calls = Array(n).fill(1);
    ord.forEach((i) => { can[i] = []; wall[i] = []; for (const s of [-1, 1]) for (let j = i + s; j >= 0 && j < n && Math.abs(j - i) <= d; j += s) { if (arr[j] >= arr[i]) { wall[i].push(j); break; } can[i].push(j); } can[i].sort((a, b) => a - b).forEach((j) => { calls[i] += calls[j]; if (dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; nx[i] = j; } }); });
    const ans = Math.max(...dp), st0 = dp.indexOf(ans), path = [st0]; while (nx[path.at(-1)] >= 0) path.push(nx[path.at(-1)]); const total = calls.reduce((a, b) => a + b, 0);
    if (n <= 12) { const go = (i) => { let b = 1; for (let j = 0; j < n; j++) { if (j === i || Math.abs(j - i) > d) continue; const z = arr.slice(Math.min(i, j), Math.max(i, j) + 1); if (z.filter((x) => x >= arr[i]).length === 1) b = Math.max(b, 1 + go(j)); } return b; }; const b = Math.max(...arr.map((_, i) => go(i))); if (b !== ans) throw new Error(`trying every path gives ${b}, not ${ans}`); }

    push(0, ["Nhảy xuống các cột", "Jump down the bars"], [`Đứng ở cột nào cũng được. Nhảy xa <b>tối đa ${d}</b>, và mọi cột từ đó tới chỗ đáp phải <b>thấp hơn cột đang đứng</b>. Thăm nhiều nhất mấy cột?`, `Start on any bar. Jump <b>at most ${d}</b> away, and every bar up to the landing one must be <b>lower than yours</b>. How many bars can you visit?`], {});
    push(1, ["Thử mọi đường nhảy?", "Try every path?"], [`Thử lại từ đầu cho mỗi cột thì ghé <b>${num(total)[0]} lượt</b> cho ${n} cột. Cột thấp bị <b>tính đi tính lại</b>, số cột tăng thì phình rất nhanh.`, `Starting afresh from each bar makes <b>${num(total)[1]} visits</b> for ${n} ${n === 1 ? "bar" : "bars"}. Low bars are <b>worked out again and again</b>, and it grows fast.`], {});
    push(2, ["Cột thấp tính trước", "Lowest bars first"], ["Chỉ nhảy <b>xuống</b>, nên kết quả của một cột chỉ dựa vào <b>các cột thấp hơn</b>. Cứ tính từ thấp lên cao, mỗi cột một lần.", "You only jump <b>down</b>, so a bar depends only on <b>lower bars</b>. Go from low to high and work out each bar once."], { done: [], lines: [0, 1] });
    if (n <= 11) { const done = []; ord.forEach((i) => { done.push(i); const c = can[i], w = wall[i].filter((j) => Math.abs(j - i) < d), b = nx[i]; push(2, [`Vị trí ${i}, cao ${arr[i]}`, `Position ${i}, height ${arr[i]}`], !c.length ? ["Hai bên <b>không có chỗ thấp hơn</b> để nhảy. Chỉ thăm được chính nó: <b>1</b>.", "Neither side offers <b>a lower bar</b>. It visits only itself: <b>1</b>."] : [`Nhảy được tới vị trí ${c.join(", ")}${w.length ? ` (vị trí ${w.join(", ")} <b>chắn lại</b>)` : ""}. Tốt nhất là <b>vị trí ${b}</b>, đã có ${dp[b]}.`, `It can reach position${c.length > 1 ? "s" : ""} ${c.join(", ")}${w.length ? ` (position${w.length > 1 ? "s" : ""} ${w.join(", ")} <b>${w.length > 1 ? "block" : "blocks"} the way</b>)` : ""}. The best is <b>position ${b}</b>, with ${dp[b]}.`], { done: done.slice(), now: i, can: c, wall: w, to: b, calc: [{ t: c.length ? `${dp[b]} + 1 = ${dp[i]}` : "1", c: "g1" }], lines: c.length ? [2, 3, 4, 5] : [2, 3, 4] }); }); }
    const E = { done: [...arr.keys()], path };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], ans > 1 ? [`Bắt đầu ở vị trí ${st0}, đi ${path.join(" → ")}: thăm <b>${ans} cột</b>.`, `Start at position ${st0} and go ${path.join(" → ")}: <b>${ans} bars</b> visited.`] : ["Không cột nào nhảy đi đâu được, nên chỉ thăm <b>1 cột</b>.", "No bar can jump anywhere, so only <b>1 bar</b> is visited."], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp các cột rồi mỗi cột nhìn tối đa 2d chỗ: <b>n log n + n × d bước</b>.", "Sort the bars, then look at most 2d places from each: <b>n log n + n × d steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi mọi bước đều <b>đi xuống</b> thì không thể quay vòng. <b>Sắp theo độ cao</b> là có ngay thứ tự tính.", "When every move goes <b>down</b>, you can never loop. <b>Sorting by height</b> gives the order to compute in."], E);
    return { answer: ans, steps, arr, n, dp };
  },

  draw(st, g, { arr, n, dp }) {
    const { W } = g, N = Math.min(n, 11), w = Math.min(W > 640 ? 76 : 48, (W - 4) / N), X = (k) => W / 2 + (k - (N - 1) / 2) * w, base = 196, mx = Math.max(...arr), H = (k) => 8 + (arr[k] / mx) * 146, onp = (k) => st.path?.includes(k);
    for (let k = 0; k < N; k++) { const now = st.now === k, c = st.can?.includes(k), wl = st.wall?.includes(k), dn = st.done?.includes(k), h = H(k); g.box("b" + k, X(k), base - h / 2, w - 8, h, { t: "", c: now || onp(k) ? "g1" : wl ? "red" : c ? "g2" : dn ? "g0" : "soft", fill: now || c || wl || dn ? "tint" : "pane", on: now || k === st.to || onp(k), r: 4 }); g.text("h" + k, X(k), base - h - 13, String(arr[k]), { size: 16, bold: now || onp(k), c: now || c || wl || onp(k) ? "ink" : undefined }); g.text("i" + k, X(k), base + 14, String(k), { size: 14 });
      if (st.done) g.box("d" + k, X(k), base + 42, Math.min(34, w - 8), 28, { t: dn ? String(dp[k]) : "", size: 17, bold: true, c: now || onp(k) ? "g1" : k === st.to ? "g2" : dn ? "g0" : "soft", fill: dn ? "tint" : "pane", on: now || k === st.to, r: 4 }); }
    const arc = (key, a, b, o) => { const s = Math.sign(b - a); g.line(key, X(a) + s * 6, base + 60, X(b), base + 62, { arrow: true, bend: -s * (16 + Math.abs(b - a) * 8), ...o }); };
    if (st.can) st.can.forEach((j) => { if (st.now < N && j < N) arc(`a${j}`, st.now, j, j === st.to ? { c: "g2", w: 3 } : { c: "soft", w: 2, dash: true }); }); if (st.path) st.path.slice(1).forEach((j, k) => { if (j < N && st.path[k] < N) arc(`p${j}`, st.path[k], j, { c: "g1", w: 3 }); });
    g.text("floor", 0, base + 102, "");
  },
};
