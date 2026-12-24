const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1425, Constrained Subsequence Sum. A sliding window looks back for the best earlier sum, and a short queue hands it over at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a monotonic deque visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-4, -8, 3, 5, -2, -9, 8], 2] },
    neg: { name: ["Toàn số âm", "All negative"], input: [[-5, -1, -8, -3], 2] },
    five: { name: ["Bước tối đa 2", "Steps of at most 2"], input: [[10, 2, -10, 5, 20], 2] },
  },
  random() { return [Array.from({ length: 6 + Math.floor(Math.random() * 2) }, () => Math.floor(Math.random() * 20) - 10), 2 + Math.floor(Math.random() * 2)]; },
  code: [
    ["dq = deque()      # chỉ số, dp giảm dần", "dq = deque()      # indices, dp going down"],
    "for i in range(n):",
    ["    if dq and dq[0] < i - k: dq.popleft()   # quá xa", "    if dq and dq[0] < i - k: dq.popleft()   # too far"],
    "    dp[i] = nums[i] + max(0, dp[dq[0]])",
    "    best = max(best, dp[i])",
    ["    while dq and dp[dq[-1]] <= dp[i]: dq.pop()   # thua i", "    while dq and dp[dq[-1]] <= dp[i]: dq.pop()   # beaten"],
    "    dq.append(i)",
    "return best",
  ],

  record([a, k]) {
    const n = a.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), m = (x) => (x < 0 ? "−" + -x : String(x)), small = n <= 10, dp = Array(n), prev = Array(n).fill(-1), log = []; let dq = [], best = -Infinity, bi = 0;
    for (let i = 0; i < n; i++) { let far = -1; if (dq.length && dq[0] < i - k) far = dq.shift(); const from = dq.length && dp[dq[0]] > 0 ? dq[0] : -1, front = dq.length ? dq[0] : -1; dp[i] = a[i] + (from >= 0 ? dp[from] : 0); prev[i] = from; const up = dp[i] > best; if (up) { best = dp[i]; bi = i; } const pops = []; while (dq.length && dp[dq.at(-1)] <= dp[i]) pops.unshift(dq.pop()); const stay = small ? dq.slice() : null; dq.push(i); if (small) log.push({ i, far, from, front, up, pops, stay, best }); }
    if (n <= 10) { let z = -Infinity; for (let b = 1; b < 1 << n; b++) { let s = 0, l = -1, ok = true; for (let i = 0; i < n; i++) if ((b >> i) & 1) { if (l >= 0 && i - l > k) ok = false; s += a[i]; l = i; } if (ok) z = Math.max(z, s); } if (z !== best) throw new Error(`trying every subsequence gives ${z}, not ${best}`); }
    const path = []; for (let i = bi; i >= 0; i = prev[i]) path.unshift(i); const pos = a.map((x, i) => i).filter((i) => a[i] > 0), gap = pos.findIndex((x, i) => i && x - pos[i - 1] > k), ps = pos.reduce((s, i) => s + a[i], 0);

    push(0, ["Dãy con có tổng lớn nhất", "The largest subsequence sum"], [`Chọn vài số, giữ thứ tự, sao cho <b>hai số liền nhau được chọn cách nhau tối đa ${k} chỗ</b>. Tổng lớn nhất là bao nhiêu?`, `Pick some numbers in order so that <b>neighbouring picks are at most ${k} ${k === 1 ? "place" : "places"} apart</b>. What is the largest sum?`], {});
    push(1, ["Lấy hết số dương?", "Take every positive?"], !small || !pos.length ? ["Lấy hết số dương thì có thể <b>nhảy quá xa</b>. Còn ở mỗi chỗ dò lại k số trước thì <b>n × k bước</b>, quá chậm.", "Taking every positive number may <b>jump too far</b>. Looking back over k numbers each time takes <b>n × k steps</b>, too slow."] : gap > 0 ? [`Được ${ps}, nhưng từ ${a[pos[gap - 1]]} tới ${a[pos[gap]]} cách ${pos[gap] - pos[gap - 1]} chỗ: <b>quá xa</b>. Có khi phải <b>chịu lấy số âm</b> làm bậc đi qua.`, `That is ${ps}, but ${a[pos[gap - 1]]} and ${a[pos[gap]]} are ${pos[gap] - pos[gap - 1]} places apart: <b>too far</b>. Sometimes a <b>negative number must be taken</b> as a stepping stone.`] : [`Lần này được ${ps} và đúng luật. Nhưng khi hai số dương ở quá xa, phải <b>chịu lấy số âm</b> để đi qua.`, `Here that gives ${ps} and follows the rule. But when positives are too far apart, a <b>negative number must be taken</b> to cross.`], small ? { pick: pos, bad: gap > 0 ? [pos[gap - 1], pos[gap]] : [] } : {});
    push(2, ["Tổng tốt nhất kết thúc ở đây", "The best sum ending here"], [`Với mỗi số, lấy nó cộng với <b>tổng tốt nhất trong ${k} chỗ ngay trước</b>, nếu tổng đó dương. Một hàng chờ giữ sẵn tổng tốt nhất ở <b>đầu hàng</b>.`, `For each number, add <b>the best sum in the ${k === 1 ? "place" : `${k} places`} just before</b>, if it is positive. A queue keeps that best sum at <b>its front</b>.`], { upto: -1, q: [], lines: [0] });
    if (small) log.forEach(({ i, far, from, front, up, pops, stay, best: b }) => { const vi = [], en = []; if (far >= 0) { vi.push(`Tổng ${m(dp[far])} đã quá xa, bỏ khỏi đầu hàng.`); en.push(`The sum ${m(dp[far])} is too far back, so it leaves the front.`); } if (from >= 0) { vi.push(`Cộng với tổng đầu hàng <b>${m(dp[from])}</b>.`); en.push(`Add the front sum <b>${m(dp[from])}</b>.`); } else if (front >= 0) { vi.push(`Đầu hàng là ${m(dp[front])}, không dương nên <b>bắt đầu lại</b> từ số này.`); en.push(`The front is ${m(dp[front])}, not positive, so <b>start again</b> from this number.`); } else { vi.push("Chưa có gì phía trước nên <b>bắt đầu</b> từ số này."); en.push("Nothing useful comes before, so <b>start</b> from this number."); } if (pops.length) { vi.push(`Tổng ${pops.map((x) => m(dp[x])).join(", ")} vừa nhỏ hơn vừa cũ hơn, <b>bỏ luôn</b>.`); en.push(`${pops.length === 1 ? "The sum" : "The sums"} ${pops.map((x) => m(dp[x])).join(", ")} ${pops.length === 1 ? "is" : "are"} older and no better, so <b>${pops.length === 1 ? "it goes" : "they go"}</b>.`); }
      push(2, [`Số ${m(a[i])}: tổng ${m(dp[i])}`, `Number ${m(a[i])}: sum ${m(dp[i])}`], [vi.join(" "), en.join(" ")], { upto: i, i, from, win: [Math.max(0, i - k), i - 1], best: b, q: [...(far >= 0 ? [[far, "x"]] : []), ...stay.map((x) => [x, x === from ? "f" : ""]), ...pops.map((x) => [x, "x"]), [i, "n"]], calc: [{ t: from >= 0 ? `${m(dp[from])} ${a[i] < 0 ? "−" : "+"} ${Math.abs(a[i])} = ${m(dp[i])}` : "", c: up ? "g2" : "g1" }].slice(from >= 0 ? 0 : 1), lines: [1, ...(far >= 0 ? [2] : []), 3, 4, ...(pops.length ? [5] : []), 6] }); });
    else push(2, ["Trượt dần sang phải", "Slide to the right"], ["Mỗi số vào hàng chờ một lần và ra tối đa một lần.", "Each number enters the queue once and leaves at most once."], { lines: [1, 2, 3, 4, 5, 6] });
    const E = small ? { upto: n - 1, pick: path, win_: true, best } : {};
    push(3, [`Kết quả: ${m(best)}`, `Result: ${m(best)}`], small ? [`Chọn ${path.map((i) => m(a[i])).join(", ")}: tổng <b>${m(best)}</b>.`, `Pick ${path.map((i) => m(a[i])).join(", ")}: the sum is <b>${m(best)}</b>.`] : [`Tổng lớn nhất là <b>${m(best)}</b>.`, `The largest sum is <b>${m(best)}</b>.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào hàng một lần, ra tối đa một lần: <b>n bước</b>, dù k lớn tới đâu.", "Each number enters once and leaves at most once: <b>n steps</b>, however large k is."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>số lớn nhất trong một cửa sổ trượt</b>? Giữ hàng chờ giảm dần: ai vừa cũ hơn vừa nhỏ hơn thì loại.", "Need <b>the largest in a sliding window</b>? Keep a decreasing queue: anything older and smaller can go."], E);
    return { answer: best, steps, a, n, k, dp, m, small };
  },

  draw(st, g, { a, n, dp, m, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 110 : 70, u = Math.min(side ? 66 : 44, (W - lab - 4) / n), x0 = (W - lab - u * n) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, y1 = 26, y2 = 92, y3 = 164; g.text("l1", x0 - 8, y1, ["số", "number"], { size: 14, a: "end" }); if (st.upto !== undefined) g.text("l2", x0 - 8, y2, side ? ["tổng tốt nhất", "best sum"] : ["tổng", "sum"], { size: 14, a: "end" });
    if (st.win && st.win[1] >= st.win[0]) { const [l, r] = st.win; g.box("win", (X(l) + X(r)) / 2, y2, (r - l + 1) * u + 2, 48, { c: "g0", fill: "none", dash: true, r: 8, layer: 0 }); }
    for (let i = 0; i < n; i++) { const p = st.pick?.includes(i), bad = st.bad?.includes(i), now = i === st.i, c = bad ? "red" : p ? "g2" : now ? "g1" : "soft"; g.box("a" + i, X(i), y1, u - 6, 38, { t: m(a[i]), size: 17, bold: true, c, fill: c === "soft" ? "pane" : "tint", on: bad || now || (p && !!st.win_), r: 7 }); if (st.upto !== undefined) { const kn = i <= st.upto, f = i === st.from, bst = kn && st.win_ && dp[i] === st.best && i === st.pick.at(-1); g.box("d" + i, X(i), y2, u - 8, 34, { t: kn ? m(dp[i]) : "", size: 16, bold: now || f || bst, c: now ? "g1" : f || bst ? "g2" : "soft", fill: now || f || bst ? "tint" : "pane", on: now || bst, r: 5 }); } }
    if (st.q && st.upto >= 0) { g.text("l3", x0 - 8, y3, ["hàng chờ", "queue"], { size: 14, a: "end" }); st.q.forEach(([i, w], j) => g.box("q" + i, X(j), y3, u - 8, 34, { t: m(dp[i]), size: 16, bold: true, c: w === "x" ? "red" : w === "f" ? "g2" : w === "n" ? "g1" : "g0", fill: w === "x" ? "none" : "tint", dash: w === "x", r: 16 })); }
    if (st.best !== undefined && st.upto >= 0) g.text("b", W / 2, 212, [`lớn nhất tới giờ: ${m(st.best)}`, `best so far: ${m(st.best)}`], { size: 15, bold: true, c: st.win_ ? "g2" : "ink" }); g.text("floor", 0, 230, "");
  },
};
