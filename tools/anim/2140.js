const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2140, Solving Questions With Brainpower. For every question there are two futures, skip it or solve it and jump ahead. Going from right to left both futures are already known, so each question needs one comparison. Viewers play, pause, step or scrub, switch language, change speed and try random short exams.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 2], [3, 0], [6, 3], [4, 1], [1, 1], [7, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 2], [4, 3], [4, 4], [2, 5]]] },
    ex1: { name: ["Câu đầu tốn sức quá", "A first question that costs too much"], input: [[[1, 1], [2, 2], [3, 3], [4, 4], [5, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => [r(1, 9), r(0, 4)])];
  },
  code: [
    ["tốt[n] = 0          (hết câu hỏi)", "best[n] = 0          (no questions left)"],
    ["với i từ n − 1 lùi về 0:", "for i from n − 1 down to 0:"],
    ["    kế = i + sức + 1          (câu đầu tiên được làm sau câu i)", "    next = i + power + 1          (the first question allowed after i)"],
    ["    tốt[i] = max(tốt[i + 1],     điểm + tốt[kế])          (bỏ hoặc làm)", "    best[i] = max(best[i + 1],     points + best[next])          (skip or solve)"],
    ["trả về tốt[0]", "return best[0]"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = Q.length, dp = Array(n + 1).fill(0), sm = n <= 9 && Math.max(...Q.map((q) => q[0])) <= 99, T = []; for (let i = n - 1; i >= 0; i--) { const [p, w] = Q[i], nx = Math.min(n, i + w + 1), tk = p + dp[nx], sk = dp[i + 1]; dp[i] = Math.max(sk, tk); if (sm) T.push({ i, p, w, nx, tk, sk, v: dp[i] }); } const answer = dp[0], S = []; for (let i = 0; i < n;) { const [p, w] = Q[i], nx = Math.min(n, i + w + 1); if (dp[i] > dp[i + 1]) { S.push(i); i = nx; } else i++; } let gr = 0; const GS = []; for (let i = 0; i < n; i += Q[i][1] + 1) { gr += Q[i][0]; GS.push(i); } const sS = sm ? S : [], ex = S.slice(0, 6).join(", ");
    push(0, ["Chọn câu nào để nhiều điểm nhất?", "Which questions give the most points?"], ["Làm câu i được <b>điểm</b> của nó, nhưng phải bỏ qua <b>đúng ngần ấy câu</b> kế tiếp (dòng sức).", "Solving question i gives its <b>points</b>, but the next <b>power</b> questions must be skipped."], { k: n + 1 });
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)} points`], sm ? [`Làm các câu ${ex}.`, `Solve questions ${ex}.`] : ["Chọn khéo các câu nhiều điểm.", "By choosing the right ones."], { S: sS, k: n + 1 });
    push(1, ["Được làm câu nào thì làm luôn?", "Solve whatever is allowed?"], gr < answer ? [`Chỉ được <b>${num(gr)}</b> điểm, kém ${num(answer)}. Một câu ít điểm có thể <b>chặn mất</b> các câu hay phía sau.`, `Only <b>${numE(gr)}</b>, below ${numE(answer)}. A cheap question may <b>block</b> better ones behind it.`] : ["Lần này đủ tốt, nhưng một câu ít điểm có thể <b>chặn mất</b> các câu hay phía sau.", "Good enough here, but a cheap question may <b>block</b> better ones behind it."], { S: sm ? GS : [], bad: gr < answer, k: n + 1 });
    push(2, ["Đi từ cuối về đầu", "Work from the end"], ["Gọi tốt[i] là điểm cao nhất nếu <b>chỉ còn các câu từ i trở đi</b>. Khi tính câu i, mọi câu sau đã biết.", "Let best[i] be the most points when <b>only questions from i on remain</b>. At question i, everything later is known."], { k: n, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Câu ${t.i}: ${t.tk > t.sk ? "làm" : "bỏ"}, tốt = ${t.v}`, `Question ${t.i}: ${t.tk > t.sk ? "solve" : "skip"}, best = ${t.v}`], [`Bỏ: <b>${t.sk}</b>. Làm: ${t.p} + tốt[${t.nx}] = ${t.p} + ${t.tk - t.p} = <b>${t.tk}</b>.`, `Skip: <b>${t.sk}</b>. Solve: ${t.p} + best[${t.nx}] = ${t.p} + ${t.tk - t.p} = <b>${t.tk}</b>.`], { i: t.i, nx: t.nx, sol: t.tk > t.sk, k: t.i, lines: [1, 2, 3] })); else push(2, ["Mỗi câu một phép so sánh", "One comparison per question"], ["Bỏ thì dùng tốt[i + 1], làm thì nhảy xa hơn.", "Skipping uses best[i + 1], solving jumps further."], { lines: [1, 2, 3] });
    end([`Nhiều nhất <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> points.`], ["Mỗi câu xét một lần: <b>O(n)</b>.", "Each question once: <b>O(n)</b>."], ["Lấy thì phải nhảy qua vài phần tử? <b>Quy hoạch động từ cuối</b>.", "Taking one means jumping over some? <b>Dynamic programming from the end</b>."], { S: sS, k: 0, lines: [4] });
    return { answer, steps, Q: sm ? Q : [], dp: sm ? dp : [], sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { Q, dp, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều câu để vẽ)", "(too many questions to draw)"]); else { const n = Q.length, sw = 42, cw = Math.min(44, (W - sw - 6) / (n + 1)), x0 = W / 2 - (sw + cw * (n + 1)) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, S = st.S || [], y1 = y + 34, rows = [["điểm", "points"], ["sức", "power"], ["tốt", "best"]], Y = [y1, y1 + 38, y1 + 82 + (st.i != null ? 36 : 0)]; rows.forEach((t, r0) => (r0 < 2 || st.k <= n) && g.text("l" + r0, x0 - sw / 2 - 2, Y[r0], t, { size: 12.5, c: "soft" })); const blk = new Set(); (st.i != null && st.sol ? [st.i] : S).forEach((i) => { for (let j = i + 1; j <= Math.min(n - 1, i + Q[i][1]); j++) blk.add(j); }); Q.forEach(([p, w], i) => { const cur = st.i === i, ch = S.includes(i), bl = blk.has(i), c = ch ? (st.bad ? "red" : "g2") : cur ? "g1" : bl ? "soft" : "g0"; g.text("x" + i, X(i), y1 - 26, String(i), { size: 12, bold: cur || ch, c: cur || ch ? "ink" : "soft" }); g.box("p" + i, X(i), y1, cw - 5, 34, { t: String(p), size: 17, bold: true, r: 6, c, ink: bl ? "soft" : undefined, fill: ch ? "solid" : bl ? "none" : "tint", dash: bl, on: cur || ch }); g.box("w" + i, X(i), Y[1], cw - 5, 28, { t: String(w), size: 14, bold: true, r: 5, c: bl ? "line" : "g3", ink: bl ? "soft" : undefined, fill: bl ? "none" : "pane", dash: bl }); }); if (st.k <= n) for (let i = 0; i <= n; i++) { const on = i >= st.k, cur = st.i === i, us = st.i != null && (i === (st.sol ? st.nx : st.i + 1)), alt = st.i != null && (i === st.nx || i === st.i + 1); g.box("d" + i, X(i), Y[2], cw - 5, 32, { t: on ? String(dp[i]) : "", size: 15, bold: true, r: 6, c: !on ? "line" : cur ? "g2" : alt ? (us ? "g1" : "soft") : "g0", fill: !on ? "none" : cur ? "solid" : "tint", dash: !on, on: alt }); g.text("e" + i, X(i), Y[2] + 25, String(i), { size: 12, c: "soft" }); } if (st.i != null) { const a = X(st.i); if (st.nx !== st.i + 1) g.line("sk", X(st.i + 1), Y[2] - 17, a, Y[2] - 17, { c: st.sol ? "soft" : "g1", w: st.sol ? 1.8 : 3, bend: -12, arrow: true }); g.line("tk", X(st.nx), Y[2] - 17, a, Y[2] - 17, { c: st.sol ? "g1" : "soft", w: st.sol ? 3 : 1.8, bend: -Math.min(34, 10 + (st.nx - st.i) * 8), arrow: true }); } y = (st.k <= n ? Y[2] + 38 : Y[1] + 22); }
    if (st.done) ans([`${out} điểm`, `${outE} points`]);
    g.text("floor", 0, y, "");
  },
};
