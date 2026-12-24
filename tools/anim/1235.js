const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1235, Maximum Profit in Job Scheduling. Jobs lie on a time line, sorted by end, and each is either taken or skipped. Viewers play, pause, step or scrub, switch language, change speed and try random jobs. It reads like an interval scheduling visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 6], [3, 5, 10, 6, 9], [20, 20, 100, 70, 60]] },
    big: { name: ["Một việc lớn", "One big job"], input: [[1, 1, 5], [10, 5, 10], [100, 30, 30]] },
    chain: { name: ["Nối đuôi nhau", "Back to back"], input: [[1, 2, 3, 3], [3, 4, 5, 6], [50, 10, 40, 70]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 4 + R(2), a = [], b = [], p = []; for (let i = 0; i < n; i++) { const x = 1 + R(7), l = 2 + R(3); a.push(x); b.push(Math.min(10, x + l)); p.push(10 * (1 + R(9))); } return [a, b, p]; },
  code: [
    ["jobs.sort(theo giờ xong)", "jobs.sort(by end time)"],
    ["best = [0]     # chưa có việc nào", "best = [0]     # no jobs yet"],
    "for i, (end, start, gain) in enumerate(jobs):",
    "    j = bisect_right(ends, start, 0, i)",
    "    take = best[j] + gain",
    "    skip = best[i]",
    "    best.append(max(take, skip))",
    "return best[-1]",
  ],

  record([S, E, P]) {
    const n = S.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, N = (i) => (i < 26 ? String.fromCharCode(65 + i) : `J${i + 1}`);
    const jobs = S.map((a, i) => ({ s: a, e: E[i], p: P[i] })).sort((x, y) => x.e - y.e || x.s - y.s || x.p - y.p), best = [0], J = [], took = [];
    jobs.forEach((o, i) => { let lo = 0, hi = i; while (lo < hi) { const m = (lo + hi) >> 1; if (jobs[m].e <= o.s) lo = m + 1; else hi = m; } J.push(lo); const t = best[lo] + o.p; took.push(t > best[i]); best.push(Math.max(t, best[i])); });
    const answer = best[n], pick = []; for (let i = n; i > 0;) if (took[i - 1]) { pick.unshift(i - 1); i = J[i - 1]; } else i--;
    const fits = (z) => z.every((a, k) => z.every((b, q) => k >= q || jobs[a].e <= jobs[b].s || jobs[b].e <= jobs[a].s));
    if (n <= 10) { let m = 0; for (let q = 0; q < 1 << n; q++) { const z = jobs.map((_, i) => i).filter((i) => q >> i & 1); if (fits(z)) m = Math.max(m, z.reduce((t, i) => t + jobs[i].p, 0)); } if (m !== answer) throw new Error(`all subsets give ${m}, not ${answer}`); }
    if (!fits(pick) || pick.reduce((t, i) => t + jobs[i].p, 0) !== answer) throw new Error("the chosen jobs do not add up");
    const gre = []; jobs.map((_, i) => i).sort((a, b) => jobs[b].p - jobs[a].p).forEach((i) => { if (fits([...gre, i])) gre.push(i); }); const gv = gre.reduce((t, i) => t + jobs[i].p, 0), big = gre[0], names = (z) => z.slice().sort((a, b) => a - b).map(N).join(", ");

    push(0, ["Chọn việc không trùng giờ", "Pick jobs that do not overlap"], ["Mỗi thanh là một việc với <b>tiền lãi</b>. Chọn các việc <b>không trùng giờ</b> để tổng lãi lớn nhất. Xong lúc 3 thì bắt đầu việc lúc 3 được.", "Each bar is a job with its <b>profit</b>. Choose jobs that <b>do not overlap</b> for the largest total. A job may start exactly when another ends."], {});
    push(1, ["Lấy việc lãi nhất trước?", "Take the best-paid job first?"], gv < answer ? [`Lấy ${N(big)} (${jobs[big].p}) trước thì chỉ còn chọn được ${names(gre)}: <b>${gv}</b>. Cách tốt nhất được <b>${answer}</b>.`, `Taking ${N(big)} (${jobs[big].p}) first leads to ${names(gre)}: <b>${gv}</b>. The best is <b>${answer}</b>.`] : [`Ở đây cũng ra ${gv}, nhưng <b>không phải lúc nào cũng đúng</b>: một việc to có thể chặn nhiều việc vừa cộng lại lãi hơn.`, `Here it also gives ${gv}, but it is <b>not always right</b>: one big job may block several that pay more together.`], { mark: gre, bad: gv < answer });
    push(2, ["Xếp theo giờ xong", "Sort by end time"], ["Xét từng việc theo giờ xong, mỗi việc chỉ có <b>lấy</b> hoặc <b>bỏ</b>. Hàng dưới ghi <b>lãi tốt nhất</b> tính tới việc đó.", "Go through the jobs by end time; each is <b>taken</b> or <b>skipped</b>. The bottom row keeps the <b>best profit</b> so far."], { k: 0, lines: [0, 1] });
    const cap = Math.min(n, 7); jobs.slice(0, cap).forEach((o, i) => { const j = J[i], t = best[j] + o.p, b = best[i];
      push(2, [`Việc ${N(i)}: ${o.s} đến ${o.e}, lãi ${o.p}`, `Job ${N(i)}: ${o.s} to ${o.e}, profit ${o.p}`], j ? [`Muốn lấy ${N(i)}, các việc khác phải xong <b>trước hoặc đúng lúc ${o.s}</b>: tới <b>${N(j - 1)}</b>, lãi tốt nhất ${best[j]}.`, `To take ${N(i)}, the others must end <b>by time ${o.s}</b>: up to <b>${N(j - 1)}</b>, best profit ${best[j]}.`] : [`Không việc nào xong trước hoặc đúng lúc ${o.s}, nên lấy ${N(i)} thì <b>chỉ có mình nó</b>.`, `No job ends by time ${o.s}, so taking ${N(i)} means <b>${N(i)} alone</b>.`], { k: i, i, j, look: true, lines: [2, 3] });
      push(2, [`Lấy hay bỏ ${N(i)}?`, `Take or skip ${N(i)}?`], [`Lấy: ${best[j]} + ${o.p} = <b>${t}</b>. Bỏ: <b>${b}</b>. ${t > b ? "Nên <b>lấy</b>." : t === b ? "Bằng nhau, <b>bỏ</b> cũng được." : "Nên <b>bỏ</b>."}`, `Take: ${best[j]} + ${o.p} = <b>${t}</b>. Skip: <b>${b}</b>. ${t > b ? "So <b>take</b> it." : t === b ? "A tie, so <b>skipping</b> is fine." : "So <b>skip</b> it."}`], { k: i + 1, i, j, take: t > b, lines: [4, 5, 6] }); });
    if (n > cap) push(2, ["Làm tiếp các việc còn lại", "Do the remaining jobs"], ["Mỗi việc lặp lại <b>đúng câu hỏi đó</b>.", "Each job repeats <b>the same question</b>."], { k: n, lines: [2, 3, 4, 5, 6] });
    const fin = { k: n, mark: pick, end: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Lấy ${names(pick)}: ${pick.length > 1 ? `${pick.map((i) => jobs[i].p).join(" + ")} = ` : ""}<b>${answer}</b>.`, `Take ${names(pick)}: ${pick.length > 1 ? `${pick.map((i) => jobs[i].p).join(" + ")} = ` : ""}<b>${answer}</b>.`], { ...fin, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp, rồi mỗi việc <b>tìm nhị phân</b> một lần: <b>O(n log n)</b>. Bộ nhớ O(n).", "Sort, then one <b>binary search</b> per job: <b>O(n log n)</b>. Memory is O(n)."], fin);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chọn các đoạn không trùng nhau có trọng số: <b>xếp theo điểm kết thúc</b>, rồi hỏi <b>lấy hay bỏ</b> từng đoạn.", "For weighted intervals that must not overlap: <b>sort by end</b>, then ask <b>take or skip</b> for each."], fin);
    return { answer, steps, jobs, best, N };
  },

  draw(st, g, { jobs, best, N }) {
    const { W } = g, side = W > 640, cx = W / 2, n = jobs.length, lo = Math.min(...jobs.map((o) => o.s)), hi = Math.max(...jobs.map((o) => o.e)), u = Math.min(64, (W - 34) / (hi - lo)), x0 = cx - ((hi - lo) * u) / 2, X = (t) => x0 + (t - lo) * u, rh = Math.min(36, 190 / n), Y = (i) => 34 + (i + 0.5) * rh, bot = 34 + n * rh, yb = bot + 46;
    g.text("floor", 0, yb + 44, "");
    for (let t = lo; t <= hi; t++) { g.text("t" + t, X(t), 12, String(t), { size: 14 }); g.line("v" + t, X(t), 24, X(t), bot + 2, { c: "line", w: 1, layer: 0 }); }
    jobs.forEach((o, i) => { const cur = st.i === i, done = st.k !== undefined && i < st.k, mk = st.mark?.includes(i), ok = st.look && i < st.j, off = st.mark ? !mk : st.look ? !cur && !ok : st.k !== undefined && !cur && !done;
      g.box("j" + i, (X(o.s) + X(o.e)) / 2, Y(i), (o.e - o.s) * u - 4, rh - 6, { t: `${N(i)}: ${o.p}`, size: 15, bold: true, c: mk ? (st.bad ? "red" : "g2") : cur ? (st.take === false ? "soft" : "g1") : ok ? "g2" : "g0", fill: "tint", on: cur || mk || ok, dim: off }); });
    if (st.look) { const o = jobs[st.i]; g.line("cut", X(o.s), 24, X(o.s), bot + 4, { c: "red", w: 3, dash: true, layer: 2 }); }
    if (st.k !== undefined) {
      const w = Math.min(side ? 84 : 56, (W - 8) / (n + 1)), bx = (i) => cx + (i - n / 2) * w;
      g.text("bl", cx, bot + 16, ["lãi tốt nhất tính tới việc", "best profit up to job"], { size: 14 });
      for (let i = 0; i <= n; i++) { const has = i <= st.k, from = st.i !== undefined && !st.end && i === st.j, skip = st.take !== undefined && i === st.i, nw = st.take !== undefined && i === st.k; g.box("b" + i, bx(i), yb, w - 6, 32, { t: has ? String(best[i]) : "", size: 16, bold: true, c: nw ? "g1" : from && (st.look || st.take) ? "g2" : skip && st.take === false ? "g2" : has ? "g0" : "soft", fill: has ? "tint" : "pane", on: nw || (from && (st.look || st.take)) || (skip && st.take === false) || (st.end && i === n) }); g.text("bn" + i, bx(i), yb + 27, i ? N(i - 1) : ["chưa có", "none"], { size: 14 }); }
    }
  },
};
