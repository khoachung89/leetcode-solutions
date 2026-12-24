const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4027, Elevator Requests III. Time runs right and floors run up, so the elevator draws a path that waits for late requests; a table over served sets and the last request keeps only the earliest time. Viewers play, pause, step or scrub, switch language, change speed and try random requests. It reads like a bitmask DP travelling salesman visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 1, [[0, 4], [4, 0], [8, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9, 0, [[0, 8], [6, 5]]] },
    third: { name: ["Đi xuống rồi quay lên", "Down, then back up"], input: [7, 3, [[0, 5], [0, 1], [6, 3]]] },
  },
  random() {
    const f = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - .5);
    return [9, Math.floor(Math.random() * 9), Array.from({ length: Math.random() < .2 ? 2 : 3 }, (_, i) => [Math.floor(Math.random() * 9), f[i]])];
  },
  code: [
    ["# dp[mask][i]: sớm nhất xong nhóm mask, cuối là i", "# dp[mask][i]: earliest time to serve mask, ending at i"],
    "for i in range(k):",
    "    dp[1 << i][i] = max(abs(start - floor[i]), arrive[i])",
    "for mask in range(1, 1 << k):",
    "    for i in mask:",
    "        for j not in mask:",
    ["            t = dp[mask][i] + abs(floor[i] - floor[j])", "            t = dp[mask][i] + abs(floor[i] - floor[j])"],
    ["            t = max(t, arrive[j])          # tới sớm thì chờ", "            t = max(t, arrive[j])          # early means wait"],
    "            keep the smaller in dp[mask | 1 << j][j]",
    "return min(dp[full])",
  ],

  record([n, start, requests]) {
    const k = requests.length, steps = [], R = requests, full = (1 << k) - 1, L = (i) => String.fromCharCode(65 + i), es = (x) => (x === 1 ? "" : "s"), abs = Math.abs, bits = (m) => R.map((_, i) => i).filter((i) => m >> i & 1);
    const dp = Array.from({ length: full + 1 }, () => Array(k).fill(Infinity)), from = Array.from({ length: full + 1 }, () => Array(k).fill(-1));
    R.forEach(([a, f], i) => { dp[1 << i][i] = Math.max(abs(start - f), a); });
    for (let m = 1; m <= full; m++) for (let i = 0; i < k; i++) if (dp[m][i] < Infinity) for (let j = 0; j < k; j++) if (!(m >> j & 1)) { const t = Math.max(dp[m][i] + abs(R[i][1] - R[j][1]), R[j][0]), q = m | 1 << j; if (t < dp[q][j]) { dp[q][j] = t; from[q][j] = i; } }
    const answer = Math.min(...dp[full]), order = (m, i) => { const o = []; while (i >= 0) { o.unshift(i); const p = from[m][i]; m ^= 1 << i; i = p; } return o; }, endOf = (m) => dp[m].indexOf(Math.min(...dp[m]));
    const walk = (o) => { const seg = []; let t = 0, f = start; for (const i of o) { const a = t + abs(R[i][1] - f); if (a > t) seg.push([t, f, a, R[i][1]]); t = Math.max(a, R[i][0]); f = R[i][1]; if (t > a) seg.push([a, f, t, f]); } return { seg, o, t }; };
    if (k <= 5) { let best = Infinity; const go = (o) => { if (o.length === k) best = Math.min(best, walk(o).t); else for (let i = 0; i < k; i++) if (!o.includes(i)) go([...o, i]); }; go([]); if (best !== answer) throw new Error("the table differs from trying every order"); }
    const greedy = (() => { const o = [], left = new Set(R.map((_, i) => i)); let t = 0, f = start; while (left.size) { const here = [...left].filter((i) => R[i][0] <= t); if (!here.length) { t = Math.min(...[...left].map((i) => R[i][0])); continue; } const i = here.reduce((a, b) => abs(R[b][1] - f) < abs(R[a][1] - f) ? b : a); o.push([t, i]); t += abs(R[i][1] - f); f = R[i][1]; left.delete(i); }
      const seg = []; let c = 0, g = start; for (const [s, i] of o) { if (s > c) seg.push([c, g, s, g]); const e = s + abs(R[i][1] - g); if (e > s) seg.push([s, g, e, R[i][1]]); c = e; g = R[i][1]; } return { seg, o: o.map((x) => x[1]), t: c }; })();
    const best = walk(order(full, endOf(full))), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 40) steps.push({ part, title, text, ...extra }); }, names = (o) => o.map(L).join(", "), waits = best.seg.filter((s) => s[1] === s[3]).reduce((s, x) => s + x[2] - x[0], 0), snap = (list) => k <= 4 ? list : null;

    push(0, ["Thang máy và các yêu cầu có giờ", "An elevator and timed requests"], [`Trục ngang là thời gian, trục dọc là tầng. Mỗi yêu cầu hiện ra vào một lúc rồi <b>nằm chờ</b> ở tầng đó. Mỗi giây thang máy đi một tầng hoặc đứng yên. Tới tầng <b>trước khi yêu cầu hiện ra</b> thì chưa tính.`, "Time runs right, floors run up. Each request shows up at some moment and then <b>waits</b> on its floor. Each second the elevator moves one floor or stands still. Being there <b>before the request appears</b> does not count."]);
    push(0, ["Xong tất cả sớm nhất có thể", "Finish everything as early as possible"], [`Đường tốt nhất phục vụ theo thứ tự ${names(best.o)}${waits ? `, đứng chờ ${waits} giây` : ""}, xong lúc <b>${answer}</b>.`, `The best path serves ${names(best.o)} in this order${waits ? `, standing still for ${waits} second${es(waits)}` : ""}, and finishes at <b>${answer}</b>.`], { path: best });
    push(1, ["Luôn tới yêu cầu gần nhất?", "Always go to the nearest one?"], greedy.t > answer ? [`Cứ tới yêu cầu gần nhất đang chờ thì đi theo ${names(greedy.o)} và xong lúc <b>${greedy.t}</b>, muộn hơn <b>${answer}</b>. Nó không biết yêu cầu nào sắp hiện ra.`, `Going to the nearest waiting request gives ${names(greedy.o)} and finishes at <b>${greedy.t}</b>, later than <b>${answer}</b>. It cannot see what is about to appear.`] : [`Cứ tới yêu cầu gần nhất đang chờ, ở đây tình cờ cũng xong lúc ${greedy.t}. Nhưng cách này không biết yêu cầu nào sắp hiện ra, nên có lúc phải chạy đi chạy lại.`, `Going to the nearest waiting request happens to finish at ${greedy.t} here too. But it cannot see what is about to appear, so at times it runs back and forth.`], { path: greedy, bad: greedy.t > answer });
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["16 yêu cầu có 16! ≈ <b>21 nghìn tỉ</b> thứ tự. Quá nhiều.", "16 requests have 16! ≈ <b>21 trillion</b> orders. Too many."]);
    push(2, ["Quên thứ tự, nhớ hai điều", "Forget the order, keep two things"], ["Để đi tiếp chỉ cần biết <b>đã xong những ai</b> và <b>vừa xong ai</b> (tức là đang ở tầng nào). Với mỗi cặp như vậy, chỉ giữ giờ <b>sớm nhất</b>: đến sớm không bao giờ thiệt, vì có thể đứng chờ.", "To go on we only need <b>who is served</b> and <b>who was last</b> (so which floor we are on). For each such pair keep only the <b>earliest</b> time: being early never hurts, since we can wait."], { table: snap([]), lines: [0] });
    const one = (m, j) => { const i = from[m][j], [a, f] = R[j], t0 = i < 0 ? 0 : dp[m ^ 1 << j][i], d = abs((i < 0 ? start : R[i][1]) - f), w = a > t0 + d; return [`<b>${L(j)}</b>: ${i < 0 ? "" : `sau ${L(i)} `}${t0} + ${d} = ${t0 + d}${w ? `, chờ tới <b>${a}</b>` : ""}.`, `<b>${L(j)}</b>: ${i < 0 ? "" : `after ${L(i)} `}${t0} + ${d} = ${t0 + d}${w ? `, wait until <b>${a}</b>` : ""}.`]; }, join = (m, list) => [0, 1].map((l) => list.map((j) => one(m, j)[l]).join(" ")), cells = [];
    if (k > 1) { R.forEach((_, i) => cells.push([1 << i, i])); const t = join(1, []), s = [0, 1].map((l) => R.map((_, i) => one(1 << i, i)[l]).join(" ")); push(2, ["Đi thẳng tới yêu cầu đầu tiên", "Go straight to a first request"], [`Từ tầng ${start}, tính giờ xong nếu bắt đầu bằng từng người. ${s[0]}`, `From floor ${start}, the finish time for each possible first one. ${s[1]}`], { table: snap([...cells]), now: snap([...cells]), lines: [1, 2] }); }
    const masks = []; for (let m = 1; m < full; m++) if (bits(m).length > 1) masks.push(m); masks.sort((a, b) => bits(a).length - bits(b).length || a - b);
    for (const m of k <= 4 ? masks : []) { const b = bits(m), add = b.map((j) => [m, j]); cells.push(...add); const t = join(m, b); push(2, [`Xong ${names(b)}`, `${names(b)} served`], [`Tính theo người cuối cùng. ${t[0]}`, `By who comes last. ${t[1]}`], { table: snap([...cells]), now: add, path: walk(order(m, endOf(m))), lines: [3, 4, 5, 6, 7, 8] }); }
    if (k <= 4) { const b = bits(full), add = b.map((j) => [full, j]); cells.push(...add); const t = join(full, b); push(2, ["Xong tất cả", "All served"], [`Tính theo người cuối cùng. ${t[0]}`, `By who comes last. ${t[1]}`], { table: [...cells], now: add, path: best, lines: k > 1 ? [3, 4, 5, 6, 7, 8] : [1, 2] }); }
    push(3, [`Xong lúc ${answer}`, `Finished at ${answer}`], [`Lấy số nhỏ nhất trong các cách xong tất cả: <b>${answer}</b>, theo thứ tự ${names(best.o)}.`, `Take the smallest among the ways to serve all: <b>${answer}</b>, in the order ${names(best.o)}.`], { path: best, table: snap([...cells]), calc: [{ c: "g2", t: [`Xong lúc: <strong>${answer}</strong>`, `Done at: <strong>${answer}</strong>`] }], lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Có 2ᵏ nhóm, mỗi nhóm k người cuối, mỗi ô thử k người tiếp theo: <b>O(2ᵏ · k²)</b>, khoảng 16 triệu bước với k = 16. Bộ nhớ O(2ᵏ · k).", "There are 2ᵏ sets, k last ones each, and k next ones to try: <b>O(2ᵏ · k²)</b>, about 16 million steps for k = 16. Memory is O(2ᵏ · k)."], { path: best });
    push(3, ["Điều nên nhớ", "What to remember"], ["Số lượng nhỏ (16) mà phải chọn thứ tự: hãy nhớ <b>nhóm đã xong và phần tử cuối</b>. Khi được phép chờ, chỉ cần giữ thời điểm sớm nhất.", "A small count (16) and an order to choose: remember <b>the set done and the last one</b>. When waiting is allowed, the earliest time is all you need."], { path: best });
    return { n, start, R, k, dp, answer, steps, T: Math.max(greedy.t, answer, 1) };
  },

  draw(st, g, { start, R, k, dp, T }) {
    const { W } = g, side = W >= 640, fl = [start, ...R.map((r) => r[1])], lo = Math.min(...fl), hi = Math.max(...fl), left = Math.max(26, (W - 620) / 2), wide = Math.min(W - left - 16, 580), X = (t) => left + 12 + t / T * (wide - 12), PH = 176, Y = (f) => 18 + (hi - f) / Math.max(1, hi - lo) * (PH - 18), L = (i) => String.fromCharCode(65 + i), axis = PH + 24, hours = T <= 20;
    [...new Set(fl)].forEach((f) => { g.line("f" + f, X(0), Y(f), X(T) + 8, Y(f), { c: "line", w: 1, layer: 0 }); g.text("t" + f, X(0) - 14, Y(f), f, { a: "end", size: 13, c: "soft" }); });
    g.line("axis", X(0), axis - 8, X(T) + 8, axis - 8, { c: "soft", w: 1.5, layer: 0 });
    const step = [1, 2, 5, 10, 20, 50].find((s) => T / s <= 10); if (step) for (let t = 0; t <= T; t += step) g.text("h" + t, X(t), axis + 6, t, { size: 12, c: "soft" });
    const o = st.path?.o || [];
    R.forEach(([a, f], i) => { const ok = o.includes(i), c = ok ? st.bad ? "red" : "g2" : "g1"; g.line("r" + i, X(a), Y(f), X(T) + 8, Y(f), { c, w: 6, dim: .3, layer: 0 }); g.box("q" + i, X(a), Y(f), 22, 22, { t: L(i), size: 13, bold: true, r: 5, c, fill: ok ? "solid" : "pane", layer: 2 }); });
    g.box("s", X(0), Y(start), 12, 12, { t: "", r: 6, c: "g0", fill: "solid", layer: 2 });
    st.path?.seg.forEach(([a, f, b, h], i) => g.line("p" + i, X(a), Y(f), X(b), Y(h), { c: st.bad ? "red" : "g0", w: 3.5, dash: f === h, layer: 1 }));
    if (st.path && X(st.path.t) - X(R[o[o.length - 1]][0]) > 18) g.box("end", X(st.path.t), Y(R[o[o.length - 1]][1]), 14, 14, { t: "", r: 7, c: st.bad ? "red" : "g0", fill: "solid", layer: 2 });
    const y0 = axis + 34;
    if (st.table) {
      const sets = Array.from({ length: (1 << k) - 1 }, (_, i) => i + 1), size = (m) => m.toString(2).split("1").length - 1; sets.sort((a, b) => size(a) - size(b) || a - b);
      const lab = side ? 84 : 52, w = Math.min(side ? 62 : 44, (W - lab - 4) / sets.length), tx = W / 2 - (lab + w * sets.length) / 2 + lab, h = 25;
      sets.forEach((m, c) => {
        g.text("m" + m, tx + (c + .5) * w, y0, R.map((_, i) => i).filter((i) => m >> i & 1).map(L).join(""), { size: Math.min(13, w * .42), bold: true, c: "ink" });
        R.forEach((_, i) => { if (!(m >> i & 1)) return; const have = st.table.some((e) => e[0] === m && e[1] === i), now = st.now?.some((e) => e[0] === m && e[1] === i), t = have ? dp[m][i] : ""; g.box(`d${m}-${i}`, tx + (c + .5) * w, y0 + 14 + (i + .5) * h, w - 4, h - 4, { t, size: Math.min(14, (w - 6) * 1.7 / Math.max(2, String(t).length)), bold: now, r: 4, c: now ? "g1" : have ? "g0" : "line", fill: now ? "solid" : "pane" }); });
      });
      R.forEach((_, i) => g.text("w" + i, tx - 6, y0 + 14 + (i + .5) * h, [`cuối ${L(i)}`, `last ${L(i)}`], { a: "end", size: 12.5, c: "soft" }));
    } else g.text("cap", W / 2, y0, st.path?.seg.some((s) => s[1] === s[3]) ? ["nét đứt: đứng chờ", "dashed: standing still"] : ["ô chữ: lúc yêu cầu hiện ra", "lettered box: when a request appears"], { size: side ? 14 : 13, c: "soft" });
    g.text("floor", 0, y0 + 14 + (k <= 4 ? k : 0) * 25 + 4, "");
  },
};
