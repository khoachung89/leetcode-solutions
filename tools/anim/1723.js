const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1723, Find Minimum Time to Finish All Jobs. A time limit is guessed by halving, and jobs are handed out from the longest while equal workers are tried only once. Viewers play, pause, step or scrub, switch language, change speed and try random jobs. It reads like a workload balancing visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 4, 7, 8], 2] },
    lc: { name: ["Mỗi người một việc", "One job each"], input: [[3, 2, 3], 3] },
    three: { name: ["Ba người", "Three workers"], input: [[5, 5, 4, 4, 3, 3], 3] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 4 + R(3); return [Array.from({ length: n }, () => 1 + R(9)), 2 + R(2)]; },
  code: [
    ["xếp việc từ dài tới ngắn", "sort the jobs from longest to shortest"],
    ["thấp = việc dài nhất, cao = tổng", "low = the longest job, high = the total"],
    ["while thấp < cao:", "while low < high:"],
    ["    T = giữa; chia(việc 0) có vừa T không?", "    T = middle; does share(job 0) fit in T?"],
    ["    vừa: cao = T; không: thấp = T + 1", "    fits: high = T; else: low = T + 1"],
    ["chia(i): thử từng người còn đủ giờ", "share(i): try each worker with room"],
    ["    bỏ người có tải trùng; rảnh mà hỏng thì dừng", "    skip equal loads; stop if an idle one fails"],
    ["return thấp", "return low"],
  ],

  record([A, k]) {
    const J = [...A].sort((a, b) => b - a), n = J.length, tot = J.reduce((a, b) => a + b, 0), small = n <= 7 && k <= 4 && J[0] <= 99, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const fits = (T) => { const L = Array(k).fill(0), who = []; let best = [], tries = 0; const go = (i) => { if (i > best.length) best = who.slice(); if (i === n) return true; const seen = new Set(); for (let w = 0; w < k; w++) { if (seen.has(L[w]) || L[w] + J[i] > T) continue; seen.add(L[w]); tries++; L[w] += J[i]; who.push(w); if (go(i + 1)) return true; who.pop(); L[w] -= J[i]; if (!L[w]) break; } return false; }; const ok = go(0); return { ok, best, tries }; };
    let lo = J[0], hi = tot; const log = []; while (lo < hi) { const T = Math.floor((lo + hi) / 2), f = fits(T); log.push({ lo, hi, T, ...f }); if (f.ok) hi = T; else lo = T + 1; } const fin = fits(lo); if (!fin.ok) throw new Error("the last limit does not fit");
    if (k ** n <= 1e5) { let z = Infinity; const L = Array(k).fill(0), go = (i) => { if (i === n) { z = Math.min(z, Math.max(...L)); return; } for (let w = 0; w < k; w++) { L[w] += J[i]; go(i + 1); L[w] -= J[i]; } }; go(0); if (z !== lo) throw new Error(`trying every way gives ${z}, not ${lo}`); }
    const S = small ? { on: true } : {}, ppl = (x) => `${x} ${x === 1 ? "worker" : "workers"}`;
    push(0, ["Chia việc cho đều", "Share the jobs evenly"], [`Chia ${n} việc cho <b>${k} người</b>, mỗi việc một người làm trọn. Người <b>bận nhất</b> làm ít nhất là bao lâu?`, `Give ${n} ${n === 1 ? "job" : "jobs"} to <b>${ppl(k)}</b>, each job whole to one person. How short can the <b>busiest</b> worker's time be?`], S);
    push(1, ["Thử mọi cách chia?", "Try every way?"], ["12 việc cho 12 người có <b>12¹² cách</b>, gần chín nghìn tỉ. Cứ giao cho người rảnh nhất thì nhanh, nhưng <b>có lúc sai</b>.", "Twelve jobs for twelve people can go <b>12¹² ways</b>, nearly nine trillion. Always giving to the least busy is quick but <b>sometimes wrong</b>."], S);
    push(2, ["Đoán trước giới hạn", "Guess the limit first"], ["Đoán T: có cách chia để <b>không ai quá T</b> không? T lớn hơn chỉ dễ hơn, nên tìm nhị phân được.", "Guess T: can the jobs be shared so that <b>nobody goes over T</b>? A larger T is only easier, so we can search by halving."], { ...S, lines: [0, 1] });
    push(2, ["Thử mà không phí công", "Try without waste"], ["Giao <b>việc dài trước</b> để hỏng sớm. Hai người <b>đang bận bằng nhau</b> thì thử một người là đủ. Giao cho người rảnh mà hỏng thì <b>thôi luôn</b>.", "Hand out <b>long jobs first</b> so failures come early. Of two <b>equally busy</b> workers, try only one. If an idle worker fails, <b>stop right there</b>."], { ...S, lines: [5, 6] });
    if (small) log.forEach((e) => { const j = J[e.best.length]; push(2, [`T = ${e.T}`, `T = ${e.T}`], e.ok ? [`<b>Chia được</b>, sau ${e.tries} lần giao việc. Thử T nhỏ hơn.`, `<b>It fits</b>, after ${e.tries} ${e.tries === 1 ? "handout" : "handouts"}. Try a smaller T.`] : [`<b>Không chia được</b>. Cách tốt nhất vẫn kẹt ở việc dài ${j}. Phải tăng T.`, `<b>It does not fit</b>. The best try is still stuck at the job of ${j}. T must grow.`], { on: true, T: e.T, who: e.best, ok: e.ok, lo: e.lo, hi: e.hi, calc: [{ t: e.ok ? [`cao = ${e.T}`, `high = ${e.T}`] : [`thấp = ${e.T + 1}`, `low = ${e.T + 1}`], c: e.ok ? "g2" : "red" }], lines: [2, 3, 4] }); });
    else push(2, ["Tìm nhị phân", "Search by halving"], [`Thử <b>${log.length} giới hạn</b>, mỗi lần chỉ cần rất ít lượt giao việc.`, `<b>${log.length} ${log.length === 1 ? "limit" : "limits"}</b> tried, each with very few handouts.`], { lines: [2, 3, 4] });
    const E = small ? { on: true, T: lo, who: fin.best, ok: true, end: true } : {}; push(3, [`Kết quả: ${lo}`, `Result: ${lo}`], [`Người bận nhất làm <b>${lo}</b> đơn vị thời gian, không thể ít hơn.`, `The busiest worker needs <b>${lo} ${lo === 1 ? "unit" : "units"}</b> of time, and it cannot be less.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Số lần đoán chỉ bằng log của tổng. Xấu nhất mỗi lần vẫn là kⁿ, nhưng <b>cắt nhánh</b> làm nó rất nhỏ với 12 việc.", "The guesses number only the log of the total. The worst case per guess is still kⁿ, but <b>pruning</b> makes it tiny for 12 jobs."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>số lớn nhất phải nhỏ hết mức</b>? Đoán đáp án rồi hỏi có hay không. Khi thử, <b>bỏ những nhánh giống nhau</b>.", "Asked for the <b>smallest maximum</b>? Guess the answer and ask yes or no. While trying, <b>skip branches that look the same</b>."], E);
    return { answer: lo, steps, J, k, n, tot, small, top: Math.max(lo, ...log.map((e) => e.T)) };
  },

  draw(st, g, { J, k, n, tot, small, top }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} việc, ${k} người`, `${n} ${n === 1 ? "job" : "jobs"}, ${k} ${k === 1 ? "worker" : "workers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(50, (W - 4) / n), left = st.who ? st.who.length : 0; J.forEach((v, i) => { const stuck = st.who && !st.ok && i === left; g.box("j" + i, W / 2 + (i - (n - 1) / 2) * u, 20, u - 8, 32, { t: String(v), size: 17, bold: true, c: stuck ? "red" : "g0", fill: stuck || !st.who ? "tint" : "pane", on: stuck, dim: !!st.who && !stuck, r: 5 }); });
    const lab = 78, full = Math.min(W - lab - 14, 560), x0 = side ? W / 2 - (full - lab) / 2 : lab, s = full / Math.max(top, 1), y = (w) => 104 + w * 46; for (let w = 0; w < k; w++) g.text("w" + w, x0 - 10, y(w), [`người ${w + 1}`, `worker ${w + 1}`], { size: 14, a: "end" });
    if (st.T) { const c = st.ok ? "g2" : "red", x = x0 + st.T * s; g.line("T", x, 78, x, y(k - 1) + 24, { c, w: 2.5, dash: true, layer: 0 }); g.text("Tl", Math.min(x, W - 26), 64, `T = ${st.T}`, { size: 15, bold: true, c }); if (st.hi) g.text("rg", side ? x0 : 4, 64, [`từ ${st.lo} tới ${st.hi}`, `from ${st.lo} to ${st.hi}`], { size: 14, a: "start" }); }
    if (st.who) { const L = Array(k).fill(0); st.who.forEach((w, i) => { const a = L[w]; L[w] += J[i]; g.box("b" + i, x0 + (a + J[i] / 2) * s, y(w), Math.max(4, J[i] * s - 3), 34, { t: J[i] * s >= 16 ? String(J[i]) : "", size: 16, bold: true, c: st.end ? "g2" : "g0", fill: "tint", r: 4, from: [W / 2 + (i - (n - 1) / 2) * u, 20], layer: 1 }); }); } else for (let w = 0; w < k; w++) g.box("z" + w, x0 + full / 2, y(w), full, 34, { c: "line", fill: "none", dash: true, r: 4 });
    g.text("floor", 0, y(k - 1) + 28, "");
  },
};
