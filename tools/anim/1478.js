const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1478, Allocate Mailboxes. Houses are split into blocks, each served by a box at its middle house. Viewers play, pause, step or scrub, switch language, change speed and try random streets. It reads like a partition dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 21, 11, 8, 15, 23], 3] },
    lc: { name: ["Ba hòm thư", "Three mailboxes"], input: [[1, 4, 8, 10, 20], 3] },
    one: { name: ["Một hòm thư", "One mailbox"], input: [[10, 1, 4, 16], 1] },
  },
  random() { const h = []; let x = 1 + Math.floor(Math.random() * 3), n = 5 + Math.floor(Math.random() * 2); while (h.length < n) { h.push(x); x += 2 + Math.floor(Math.random() * 5); } for (let i = h.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [h[i], h[j]] = [h[j], h[i]]; } return [h, 2 + Math.floor(Math.random() * 2)]; },
  code: [
    "h = sorted(houses)",
    ["cost[i][j] = cost[i+1][j-1] + h[j] - h[i]   # hòm ở giữa", "cost[i][j] = cost[i+1][j-1] + h[j] - h[i]   # box in the middle"],
    ["dp[0][0] = 0       # dp[m][i]: m hòm cho i nhà đầu", "dp[0][0] = 0       # dp[m][i]: m boxes, first i houses"],
    "for m in 1 .. k: for i in 1 .. n:",
    ["    for s < i:     # nhóm cuối là nhà s+1 .. i", "    for s < i:     # last block is houses s+1 .. i"],
    "        dp[m][i] = min(dp[m-1][s] + cost[s][i-1])",
    "return dp[k][n]",
  ],

  record([houses, k]) {
    const h = houses.slice().sort((a, b) => a - b), n = h.length, I = Infinity, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), small = n <= 7 && k <= 4, cost = Array.from({ length: n }, () => Array(n).fill(0)); for (let l = 2; l <= n; l++) for (let i = 0; i + l <= n; i++) { const j = i + l - 1; cost[i][j] = (i + 1 <= j - 1 ? cost[i + 1][j - 1] : 0) + h[j] - h[i]; }
    const dp = Array.from({ length: k + 1 }, () => Array(n + 1).fill(I)), cut = Array.from({ length: k + 1 }, () => Array(n + 1).fill(-1)); dp[0][0] = 0; for (let m = 1; m <= k; m++) for (let i = 1; i <= n; i++) for (let s = m - 1; s < i; s++) if (dp[m - 1][s] + cost[s][i - 1] < dp[m][i]) { dp[m][i] = dp[m - 1][s] + cost[s][i - 1]; cut[m][i] = s; } const ans = dp[k][n];
    if (n <= 12) { let z = I; const go = (i, l) => { if (l.length === k) { z = Math.min(z, h.reduce((t, x) => t + Math.min(...l.map((q) => Math.abs(q - x))), 0)); return; } for (let j = i; j < n; j++) go(j + 1, [...l, h[j]]); }; go(0, []); if (z !== ans) throw new Error(`trying every set of houses gives ${z}, not ${ans}`); }
    const blocks = (m, i) => { const l = []; while (m > 0) { const s = cut[m][i]; l.unshift([s, i - 1]); i = s; m--; } return l; }, arms = (i, j) => { const q = []; for (; i < j; i++, j--) q.push(h[j] - h[i]); return q; }, box = (x) => (x === 1 ? "1 box" : `${x} boxes`), hs = (x) => `${x} ${x === 1 ? "house" : "houses"}`, sum = (l) => l.join(" + ");
    const ev = Array.from({ length: k }, (_, i) => h[0] + ((h[n - 1] - h[0]) * (i + 0.5)) / k), es = h.reduce((t, x) => t + Math.min(...ev.map((q) => Math.abs(q - x))), 0), ds = (x) => String(+x.toFixed(1));

    push(0, [`Đặt ${k} hòm thư`, `Place ${k === 1 ? "one mailbox" : `${k} mailboxes`}`], [`${n} nhà nằm dọc một con phố. Đặt ${k} hòm thư ở đâu cũng được, mỗi nhà đi tới <b>hòm gần nhất</b>. Tổng quãng đường nhỏ nhất là bao nhiêu?`, `${hs(n)} ${n === 1 ? "stands" : "stand"} along a street. Place ${k === 1 ? "a mailbox" : `${k} mailboxes`} anywhere; each house walks to <b>its nearest box</b>. What is the smallest total distance?`], {});
    push(1, ["Rải đều dọc phố?", "Spread them evenly?"], es > ans + 1e-9 ? [`Rải đều thì tổng là <b>${ds(es)}</b>, chưa phải nhỏ nhất. Nhà thường <b>tụ thành cụm</b>, không cách đều.`, `Evenly spread, the total is <b>${ds(es)}</b>, not the smallest. Houses <b>come in clusters</b>, not at even gaps.`] : [`Lần này cũng được ${ds(es)}, nhưng nhà thường <b>tụ thành cụm</b> nên rải đều hay sai.`, `Here that also gives ${ds(es)}, but houses <b>come in clusters</b>, so it usually fails.`], small ? { at: ev } : {});
    push(2, ["Mỗi hòm lo một cụm liền nhau", "Each box serves one block"], ["Với một cụm, đặt hòm ở <b>nhà chính giữa</b> là tốt nhất: hai nhà ngoài cùng luôn đi tổng cộng đúng bằng khoảng cách giữa chúng.", "For one block, <b>the middle house</b> is best: its two outer houses always walk exactly the gap between them in total."], small ? { bl: [[0, n - 1]], calc: n > 1 ? [{ t: `${sum(arms(0, n - 1))}${n > 3 ? ` = ${cost[0][n - 1]}` : ""}`, c: "g2" }] : [], lines: [0, 1] } : { lines: [0, 1] });
    if (small) {
      push(2, ["Một hòm cho i nhà đầu", "One box for the first i houses"], ["Hàng đầu của bảng: chi phí khi <b>một cụm</b> gồm i nhà đầu tiên.", "The first row: the cost when the first i houses form <b>one block</b>."], { m: 1, bl: [[0, n - 1]], tab: true, lines: [2, 3] });
      for (let m = 2; m < k; m++) { const i = n - 1 >= m ? n - 1 : n, s = cut[m][i]; push(2, [`${m} hòm`, box(m)], [`Ví dụ ${i} nhà đầu: cụm cuối là <b>${i - s} nhà</b>, phần trước dùng ${m - 1} hòm.`, `For the first ${hs(i)}: the last block is <b>${hs(i - s)}</b>, and the rest uses ${box(m - 1)}.`], { m, tab: true, hot: [m, i], src: [m - 1, s], bl: blocks(m, i), calc: [{ t: `${dp[m - 1][s]} + ${cost[s][i - 1]} = ${dp[m][i]}`, c: "g2" }], lines: [3, 4, 5] }); }
      if (k > 1) { let b = I; for (let s = k - 1; s < n; s++) { const v = dp[k - 1][s] + cost[s][n - 1], up = v < b; if (up) b = v; push(2, [`Cả phố: cụm cuối ${n - s} nhà`, `Whole street: last block of ${n - s}`], up ? [`${s} nhà đầu dùng ${k - 1} hòm, cụm cuối một hòm: tổng ${v}, <b>tốt nhất tới giờ</b>.`, `The first ${hs(s)} use ${box(k - 1)}, the last block one: ${v} in total, <b>the best so far</b>.`] : [`${s} nhà đầu dùng ${k - 1} hòm, cụm cuối một hòm: tổng ${v}, <b>không hơn ${b}</b>.`, `The first ${hs(s)} use ${box(k - 1)}, the last block one: ${v} in total, <b>no better than ${b}</b>.`], { m: k - 1, tab: true, src: [k - 1, s], bl: [...blocks(k - 1, s), [s, n - 1]], best: b, calc: [{ t: `${dp[k - 1][s]} + ${cost[s][n - 1]} = ${v}`, c: up ? "g2" : "g1" }], lines: [4, 5] }); } } }
    else push(2, ["Thử mọi cụm cuối", "Try every last block"], ["Với mỗi số hòm và mỗi số nhà, thử mọi chỗ bắt đầu của cụm cuối.", "For each number of boxes and houses, try every start of the last block."], { lines: [3, 4, 5] });
    const E = small ? { m: k, tab: true, bl: blocks(k, n), hot: [k, n], win: true } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], [`Tổng quãng đường nhỏ nhất là <b>${ans}</b>.`, `The smallest total distance is <b>${ans}</b>.`], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô thử mọi chỗ cắt: <b>k × n²</b> bước, cộng n² để tính sẵn chi phí từng cụm.", "Each cell tries every cut: <b>k × n²</b> steps, plus n² to price every block first."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chia dãy đã xếp thành k đoạn: xét <b>đoạn cuối</b>. Một điểm gần mọi người nhất trên đường thẳng là <b>điểm chính giữa</b>.", "Splitting a sorted list into k blocks? Look at <b>the last block</b>. On a line, the point closest to all is <b>the middle one</b>."], E);
    return { answer: ans, steps, h, n, k, dp, small };
  },

  draw(st, g, { h, n, k, dp, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} nhà, ${k} hòm thư`, `${n} houses, k = ${k}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const col = ["g0", "g1", "g3", "g4"], Z = Math.min(760, W - 44), lo = h[0], sp = Math.max(1, h[n - 1] - lo), X = (x) => (W - Z) / 2 + (n > 1 ? ((x - lo) / sp) * Z : Z / 2), y = 66, own = Array(n).fill(-1); (st.bl || []).forEach(([a, b], q) => { for (let i = a; i <= b; i++) own[i] = q; });
    g.line("st", X(lo) - 16, y, X(h[n - 1]) + 16, y, { c: "line", w: 3, layer: 0 }); h.forEach((x, i) => { const c = own[i] < 0 ? "soft" : col[own[i] % 4]; g.box("h" + i, X(x), y, 24, 24, { t: String(x), size: 14, bold: true, c, fill: own[i] < 0 ? "pane" : "solid", r: 5 }); });
    (st.bl || []).forEach(([a, b], q) => { const m = (a + b) >> 1, c = col[q % 4]; g.box("m" + q, X(h[m]), 24, 26, 26, { t: "✉", size: 17, c, fill: "tint", r: 5, on: true }); g.line("ml" + q, X(h[m]), 38, X(h[m]), y - 13, { c, w: 2 }); let lv = [0, 0]; for (let i = a; i <= b; i++) if (i !== m) { const s = i < m ? 0 : 1, d = s ? b - i : i - a, yy = y + 24 + d * 13; lv[s]++; g.line(`a${i}`, X(h[i]), yy, X(h[m]), yy, { c, w: 3 }); } });
    (st.at || []).forEach((x, q) => { g.box("m" + q, X(x), 24, 26, 26, { t: "✉", size: 17, c: "red", fill: "tint", r: 5, on: true }); g.line("ml" + q, X(x), 38, X(x), y - 2, { c: "red", w: 2, dash: true }); });
    const y0 = 182; if (st.tab) { const lab = side ? 80 : 58, u = Math.min(side ? 62 : 46, (W - lab - 4) / n), L = (W - lab - u * n) / 2 + lab; g.text("tl", L - 8, y0 - 28, ["số nhà", "houses"], { size: 14, a: "end" }); for (let i = 1; i <= n; i++) g.text("t" + i, L + (i - 0.5) * u, y0 - 28, String(i), { size: 14 }); for (let m = 1; m <= k; m++) { g.text("r" + m, L - 8, y0 + (m - 1) * 34, [`${m} hòm`, m === 1 ? "1 box" : `${m} boxes`], { size: 14, a: "end" }); for (let i = 1; i <= n; i++) { const kn = m <= st.m, hot = st.hot && st.hot[0] === m && st.hot[1] === i, s = st.src && st.src[0] === m && st.src[1] === i, pend = st.best !== undefined && m === k && i === n; g.box(`c${m}-${i}`, L + (i - 0.5) * u, y0 + (m - 1) * 34, u - 5, 29, { t: pend ? String(st.best) : kn && dp[m][i] < Infinity ? String(dp[m][i]) : "", size: 16, bold: hot || s || pend, c: hot || pend ? "g2" : s ? "g0" : "soft", fill: hot || s || pend ? "tint" : "pane", on: hot || pend, dim: kn && dp[m][i] === Infinity, r: 5 }); } } }
    g.text("floor", 0, Math.max(200, y0 + k * 34 - 12), "");
  },
};
