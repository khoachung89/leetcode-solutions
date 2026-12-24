const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1383, Maximum Performance of a Team. Engineers join from the most efficient to the least while a heap drops the slowest one. Viewers play, pause, step or scrub, switch language, change speed and try random teams. It reads like a sorting and min-heap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [2, 10, 3, 1, 5, 8], [5, 4, 3, 9, 7, 2], 2] },
    three: { name: ["Chọn tối đa 3 người", "Up to 3 people"], input: [6, [2, 10, 3, 1, 5, 8], [5, 4, 3, 9, 7, 2], 3] },
    one: { name: ["Một người là đủ", "One person is enough"], input: [5, [3, 9, 2, 4, 1], [2, 9, 3, 1, 5], 3] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 3), R = () => Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 10)); return [n, R(), R(), 2 + Math.floor(Math.random() * 2)]; },
  code: [
    ["people = sort theo efficiency giảm dần", "people = sorted by efficiency, high to low"],
    ["heap = []; total = best = 0      # heap: chậm nhất ở trên", "heap = []; total = best = 0      # slowest on top"],
    "for e, s in people:",
    "    push(heap, s); total += s",
    "    if len(heap) > k:",
    ["        total -= pop(heap)       # bỏ người chậm nhất", "        total -= pop(heap)       # drop the slowest"],
    ["    best = max(best, total * e)  # e đang là nhỏ nhất", "    best = max(best, total * e)  # e is the smallest"],
    "return best % (10**9 + 7)",
  ],

  record([n, speed, eff, k]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), ppl = speed.map((s, i) => ({ s, e: eff[i], i })).sort((a, b) => b.e - a.e || a.i - b.i);
    const heap = [], up = (i) => { while (i && heap[(i - 1) >> 1].s > heap[i].s) { const p = (i - 1) >> 1; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } }, pop = () => { const top = heap[0], x = heap.pop(); if (heap.length) { heap[0] = x; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].s < heap[c].s) c++; if (heap[i].s <= heap[c].s) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return top; };
    let total = 0, best = 0n, bt = [], be = 0; const log = []; ppl.forEach((p, at) => { heap.push(p); up(heap.length - 1); total += p.s; const out = heap.length > k ? pop() : null; if (out) total -= out.s; const perf = BigInt(total) * BigInt(p.e), better = perf > best; if (better) { best = perf; bt = heap.map((x) => x.i); be = p.e; } if (n <= 14) log.push({ at, p, out, total, team: heap.map((x) => x.i), perf: Number(perf), better, best: Number(best), bt }); });
    if (n <= 11) { let z = 0; for (let m = 1; m < 1 << n; m++) { let c = 0, s = 0, e = 1e18; for (let i = 0; i < n; i++) if ((m >> i) & 1) { c++; s += speed[i]; e = Math.min(e, eff[i]); } if (c <= k) z = Math.max(z, s * e); } if (z !== Number(best)) throw new Error(`trying every team gives ${z}, not ${best}`); }
    const answer = Number(best % 1000000007n), A = String(best), who = (n_) => [`${n_} người`, n_ === 1 ? "1 person" : `${n_} people`], fast = speed.map((s, i) => i).sort((a, b) => speed[b] - speed[a]).slice(0, k), fs = fast.reduce((a, i) => a + speed[i], 0), fe = Math.min(...fast.map((i) => eff[i])), sum = bt.reduce((a, i) => a + speed[i], 0);

    push(0, ["Chọn đội mạnh nhất", "Pick the strongest team"], [`Chọn <b>tối đa ${k} người</b>. Sức mạnh của đội là <b>tổng tốc độ × hiệu suất thấp nhất</b> trong đội. Lớn nhất là bao nhiêu?`, `Pick <b>at most ${k} ${k === 1 ? "person" : "people"}</b>. A team's performance is <b>total speed × the lowest efficiency</b> in it. What is the most it can be?`], {});
    push(1, [`Lấy ${k} người nhanh nhất?`, `Take the ${k === 1 ? "fastest one" : `${k} fastest`}?`], BigInt(fs) * BigInt(fe) < best ? [`Tổng tốc độ cao nhất là ${fs}, nhưng người yếu nhất kéo hiệu suất xuống ${fe}: chỉ được <b>${fs * fe}</b>. Có đội <b>tốt hơn</b>.`, `The top total speed is ${fs}, but the weakest member pulls efficiency down to ${fe}: only <b>${fs * fe}</b>. There is <b>a better team</b>.`] : [`Lần này được ${fs} × ${fe} và <b>may là đúng</b>. Nhưng một người hiệu suất thấp có thể <b>kéo cả đội xuống</b>, nên không tin được.`, `Here it gives ${fs} × ${fe}, <b>luckily right</b>. But one person with low efficiency can <b>drag the team down</b>, so it is not safe.`], { team: fast, e: fe, calc: [{ t: `${fs} × ${fe} = ${fs * fe}`, c: "red" }], bad: true });
    push(2, ["Xếp theo hiệu suất", "Sort by efficiency"], ["Xếp hiệu suất <b>từ cao xuống thấp</b> rồi xét từng người. Người vừa vào luôn là <b>người thấp nhất</b>, nên chỉ còn lo tốc độ.", "Order people by efficiency, <b>high to low</b>, and take them in turn. The newest one always has <b>the lowest efficiency</b>, so only speed is left to choose."], { sorted: true, at: -1, team: [], best: 0, lines: [0, 1] });
    log.forEach(({ at, p, out, total: tt, team, perf, better, best: bb }) => { const self = out === p; push(2, better ? [`Kỷ lục mới: ${perf}`, `New best: ${perf}`] : [`Hiệu suất ${p.e}`, `Efficiency ${p.e}`], [`${out ? (self ? `Người này tốc độ ${p.s}, <b>chậm nhất</b> nên bị loại ngay.` : `Nhận người tốc độ ${p.s}. Quá ${k} người nên <b>bỏ người chậm nhất</b>, tốc độ ${out.s}.`) : `Nhận người tốc độ <b>${p.s}</b>, đội có ${who(team.length)[0]}.`} ${better ? "Đây là đội <b>tốt nhất</b> tới giờ." : `Không hơn ${bb}.`}`, `${out ? (self ? `This one has speed ${p.s}, <b>the slowest</b>, so they are out at once.` : `Add speed ${p.s}. That is more than ${k}, so <b>drop the slowest</b>, speed ${out.s}.`) : `Add speed <b>${p.s}</b>. The team has ${who(team.length)[1]}.`} ${better ? "This is <b>the best</b> team so far." : `Not above ${bb}.`}`], { sorted: true, at, team, out: out ? out.i : -1, e: p.e, best: bb, better, calc: [{ t: `${tt} × ${p.e} = ${perf}`, c: better ? "g2" : "g0" }], lines: out ? [2, 3, 4, 5, 6] : [2, 3, 4, 6] }); });
    if (n > 14) push(2, ["Cứ thế tới hết", "And so on"], [`Lặp lại cho cả ${n} người.`, `Repeat for all ${n} people.`], { sorted: true, at: -1, team: [], lines: [2, 3, 4, 5, 6] });
    const E = { sorted: true, at: n, team: bt, e: be, best: Number(best), win: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Đội tốt nhất có ${who(bt.length)[0]}: tổng tốc độ ${sum}, hiệu suất thấp nhất ${be}, được <b>${A}</b>.`, `The best team has ${who(bt.length)[1]}: total speed ${sum}, lowest efficiency ${be}, giving <b>${A}</b>.`], { ...E, calc: [{ t: `${sum} × ${be} = ${A}`, c: "g2" }], lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp một lần, mỗi người vào và ra heap tối đa một lần: <b>n log n</b>.", "Sort once, and each person enters and leaves the heap at most once: <b>n log n</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Điểm là <b>tổng × nhỏ nhất</b>? Sắp theo phần nhỏ nhất để <b>cố định nó</b>, rồi dùng heap giữ tổng lớn nhất.", "A score of <b>sum × minimum</b>? Sort by the minimum part to <b>fix it</b>, then let a heap keep the largest sum."], E);
    return { answer, steps, n, k, speed, eff, ppl };
  },

  draw(st, g, { n, k, speed, eff, ppl }) {
    const { W } = g, side = W > 640; if (n > 14) { g.text("big", W / 2, 60, [`${n} người, chọn tối đa ${k}`, `${n} people, pick up to ${k}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 90 : 78, u = Math.min(side ? 74 : 60, (W - lab - 6) / n), x0 = (W - lab - u * n) / 2 + lab, pos = Array(n); (st.sorted ? ppl.map((p) => p.i) : [...Array(n).keys()]).forEach((i, x) => { pos[i] = x; }); const X = (i) => x0 + (pos[i] + 0.5) * u, T = new Set(st.team || []), mx = Math.max(...speed), H = 116, base = 144, col = st.bad ? "red" : st.win || st.better ? "g2" : "g1";
    g.text("ls", x0 - 10, base - 14, ["tốc độ", "speed"], { size: 14, a: "end" }); g.text("le", x0 - 10, base + 30, ["hiệu suất", "efficiency"], { size: 14, a: "end" });
    for (let i = 0; i < n; i++) { const h = 24 + (speed[i] / mx) * (H - 24), t = T.has(i), seen = st.sorted && pos[i] <= st.at, now = st.sorted && pos[i] === st.at, out = i === st.out; g.box("s" + i, X(i), base - h / 2, u - 8, h, { c: t ? col : out ? "red" : "soft", fill: t ? "tint" : out ? "none" : "pane", dash: out, on: t, r: 6, dim: seen && !t && !out }); g.text("st" + i, X(i), base - h - 11, String(speed[i]), { size: 15, bold: t, c: t ? col : out ? "red" : "ink", dim: seen && !t && !out });
      const low = t && eff[i] === st.e; g.box("e" + i, X(i), base + 30, u - 8, 30, { t: String(eff[i]), size: 16, bold: low || now, c: low ? col : now ? "g0" : "soft", fill: low ? "tint" : "pane", on: low || now, r: 6, dim: seen && !t && !out && !now }); }
    if (st.sorted && st.at >= 0 && st.at < n) g.text("cur", Math.min(W - 32, x0 + (st.at + 0.5) * u), base + 60, ["đang xét", "now"], { size: 14, c: "g0" });
    if (st.team?.length) { const s = st.team.reduce((a, i) => a + speed[i], 0); g.text("tm", W / 2, base + 92, [`đội: tổng tốc độ ${s} × hiệu suất ${st.e}`, `team: total speed ${s} × efficiency ${st.e}`], { size: 15, bold: true, c: col }); }
    if (st.best) g.text("bs", W / 2, base + 118, [`lớn nhất tới giờ: ${st.best}`, `best so far: ${st.best}`], { size: 15 }); g.text("floor", 0, base + 132, "");
  },
};
