const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1406, Stone Game III. Working from the last stone back, each position stores how far ahead the player to move can finish. Viewers play, pause, step or scrub, switch language, change speed and try random stones. It reads like a minimax and dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-2, 4, 2, 0, 7, 9]] },
    tie: { name: ["Hòa", "A tie"], input: [[1, 2, 3, 6]] },
    neg: { name: ["Có đá âm", "Negative stones"], input: [[-1, -2, -3, 4]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 2) }, () => Math.floor(Math.random() * 14) - 4)]; },
  code: [
    ["dp[n] = 0        # dp[i]: người đi hơn đối thủ bao nhiêu", "dp[n] = 0        # dp[i]: lead of the player to move"],
    "for i in range(n - 1, -1, -1):",
    "    take = 0;  best = -inf",
    "    for k in 1, 2, 3:",
    "        take += stones[i + k - 1]",
    "        best = max(best, take - dp[i + k])",
    "    dp[i] = best",
    ["return dấu của dp[0]: Alice, Bob hay Tie", "return sign of dp[0]: Alice, Bob or Tie"],
  ],

  record([v]) {
    const n = v.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), m = (x) => (x < 0 ? "−" + -x : String(x)), br = (x) => (x < 0 ? `(${m(x)})` : String(x)), dp = Array(n + 1).fill(0), mv = Array(n).fill(0), opts = Array(n);
    for (let i = n - 1; i >= 0; i--) { let t = 0, b = -Infinity; opts[i] = []; for (let k = 1; k <= 3 && i + k <= n; k++) { t += v[i + k - 1]; const r = t - dp[i + k]; opts[i].push([k, t, dp[i + k], r]); if (r > b) { b = r; mv[i] = k; } } dp[i] = b; }
    if (n <= 12) { const go = (i, a, b, who) => { if (i >= n) return a - b; let t = 0, z = who ? Infinity : -Infinity; for (let k = 1; k <= 3 && i + k <= n; k++) { t += v[i + k - 1]; const r = who ? go(i + k, a, b + t, 0) : go(i + k, a + t, b, 1); z = who ? Math.min(z, r) : Math.max(z, r); } return z; }, z = go(0, 0, 0, 0); if (z !== dp[0]) throw new Error(`playing the whole game out gives ${z}, not ${dp[0]}`); }
    const play = (pick) => { const own = [], sc = [0, 0]; for (let i = 0, w = 0; i < n; w ^= 1) { const k = pick(i); for (let j = 0; j < k; j++) { own.push(w); sc[w] += v[i + j]; } i += k; } return { own, sc }; }, G = play((i) => { let t = 0, b = -Infinity, k = 1; for (let j = 1; j <= 3 && i + j <= n; j++) { t += v[i + j - 1]; if (t > b) { b = t; k = j; } } return k; }), B = play((i) => mv[i]);
    const name = (d) => (d > 0 ? "Alice" : d < 0 ? "Bob" : "Tie"), ans = name(dp[0]), gn = name(G.sc[0] - G.sc[1]), won = (x) => (x === "Tie" ? ["hòa", "it is a tie"] : [`${x} thắng`, `${x} wins`]), small = n <= 10;

    push(0, ["Lấy 1, 2 hoặc 3 viên", "Take 1, 2 or 3 stones"], ["Alice và Bob thay nhau lấy <b>1, 2 hoặc 3 viên đầu hàng</b>, Alice đi trước. Điểm là tổng số trên đá, có thể âm. Cả hai chơi hay nhất thì <b>ai thắng</b>?", "Alice and Bob take turns removing <b>the first 1, 2 or 3 stones</b>, Alice first. Scores add up the numbers, some negative. If both play their best, <b>who wins</b>?"], {});
    push(1, ["Lấy nhiều điểm nhất ngay?", "Grab the most right now?"], small ? (gn !== ans ? [`Nếu ai cũng tham như vậy: Alice ${m(G.sc[0])}, Bob ${m(G.sc[1])}, <b>${won(gn)[0]}</b>. Nhưng đó <b>không phải</b> cách chơi hay nhất.`, `If both are that greedy: Alice ${m(G.sc[0])}, Bob ${m(G.sc[1])}, so <b>${won(gn)[1]}</b>. But that is <b>not</b> the best play.`] : [`Nếu ai cũng tham như vậy: Alice ${m(G.sc[0])}, Bob ${m(G.sc[1])}. Lần này trúng người thắng, nhưng tham ngay có thể <b>mở đường cho đối thủ</b>.`, `If both are that greedy: Alice ${m(G.sc[0])}, Bob ${m(G.sc[1])}. The winner happens to be right, but greed can <b>open the way for the other player</b>.`]) : ["Tham điểm ngay có thể <b>mở đường cho đối thủ</b> lấy viên to phía sau.", "Greed can <b>open the way</b> to a big stone for the other player."], small ? { own: G.own, sc: G.sc } : {});
    push(2, ["Chỉ cần độ chênh", "Only the lead matters"], ["Với mỗi chỗ bắt đầu, ghi <b>người đang đi hơn đối thủ bao nhiêu</b> khi chơi hay nhất. Hết đá thì bằng 0. Tính <b>từ cuối ngược về</b>.", "For each starting point, store <b>how far ahead the player to move</b> ends up with best play. No stones left means 0. Work <b>backwards from the end</b>."], { from: n, lines: [0] });
    if (small) for (let i = n - 1; i >= 0; i--) push(2, [`Còn ${n - i} viên: ${dp[i] > 0 ? "hơn " + dp[i] : dp[i] < 0 ? "kém " + -dp[i] : "ngang nhau"}`, `${n - i} ${n - i === 1 ? "stone" : "stones"} left: ${dp[i] > 0 ? "ahead by " + dp[i] : dp[i] < 0 ? "behind by " + -dp[i] : "even"}`], [`Lấy xong thì tới lượt đối thủ, nên <b>trừ đi phần đối thủ hơn mình</b>. Tốt nhất là lấy <b>${mv[i]} viên</b>.`, `After taking, the other player moves, so <b>subtract their lead</b>. The best is to take <b>${mv[i]} ${mv[i] === 1 ? "stone" : "stones"}</b>.`], { from: i, i, k: mv[i], lines: [1, 2, 3, 4, 5, 6] });
    else push(2, ["Lùi dần về đầu", "Back to the start"], ["Mỗi chỗ thử lấy 1, 2, 3 viên rồi trừ phần đối thủ hơn mình ở chỗ tiếp theo.", "At each point try taking 1, 2 or 3 and subtract the other player's lead at the next point."], { lines: [1, 2, 3, 4, 5, 6] });
    const E = small ? { from: 0, own: B.own, sc: B.sc, win: true } : {};
    push(3, [`Kết quả: ${ans === "Tie" ? "hòa (Tie)" : ans}`, `Result: ${ans}`], [`Số ở đầu hàng là <b>${m(dp[0])}</b>${small ? `: chơi hay nhất thì Alice ${m(B.sc[0])}, Bob ${m(B.sc[1])}` : ""}, <b>${won(ans)[0]}</b>.`, `The first number is <b>${m(dp[0])}</b>${small ? `: with best play Alice gets ${m(B.sc[0])} and Bob ${m(B.sc[1])}` : ""}, so <b>${won(ans)[1]}</b>.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chỗ thử tối đa 3 cách: <b>khoảng 3n bước</b>.", "Each point tries at most 3 moves: <b>about 3n steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trò chơi hai người mà điểm trừ nhau? Lưu <b>độ chênh của người đang đi</b>, mỗi lượt chỉ việc <b>đổi dấu</b>.", "A two-player score game? Store <b>the lead of whoever moves</b>, and each turn just <b>flips the sign</b>."], E);
    return { answer: ans, steps, v, n, dp, opts, m, br, small };
  },

  draw(st, g, { v, n, dp, opts, m, br, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} viên đá`, `${n} stones`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = side ? 110 : 58, u = Math.min(side ? 64 : 46, (W - lab - 4) / (n + 1)), x0 = (W - lab - u * (n + 1)) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, y1 = 26, y2 = 84;
    g.text("ls", x0 - 8, y1, ["đá", "stones"], { size: 14, a: "end" }); if (st.from !== undefined) g.text("ld", x0 - 8, y2, side ? ["hơn đối thủ", "lead"] : ["hơn", "lead"], { size: 14, a: "end" });
    v.forEach((x, i) => { const o = st.own?.[i], tk = st.i !== undefined && i >= st.i && i < st.i + st.k, past = st.i !== undefined && i < st.i, c = o === 0 ? "g0" : o === 1 ? "g1" : tk ? "g2" : "soft"; g.box("s" + i, X(i), y1, u - 6, 40, { t: m(x), size: 18, bold: true, c, fill: c === "soft" ? "pane" : "tint", on: tk, dim: past, r: 18 }); });
    if (st.from !== undefined) for (let i = 0; i <= n; i++) { const kn = i >= st.from, now = i === st.i, src = st.i !== undefined && i === st.i + st.k, fin = st.win && i === 0; g.box("d" + i, X(i), y2, u - 6, 34, { t: kn ? m(dp[i]) : "", size: 16, bold: now || fin, c: now || fin ? "g2" : src ? "g3" : "soft", fill: now || fin || src ? "tint" : "pane", on: now || fin, r: 5 }); }
    if (st.i !== undefined) opts[st.i].forEach(([k, t, d, r], j) => { const y = 144 + j * 38, b = k === st.k, c = b ? "g2" : "soft"; g.box("o" + j, W / 2, y, Math.min(W - 8, 330), 32, { c, fill: b ? "tint" : "pane", on: b, r: 6 }); g.text("ot" + j, W / 2, y, [`lấy ${k}:  ${m(t)} − ${br(d)} = ${m(r)}`, `take ${k}:  ${m(t)} − ${br(d)} = ${m(r)}`], { size: 16, bold: b, c: b ? "g2" : "ink", layer: 2 }); });
    if (st.own) { const y = 150; ["Alice", "Bob"].forEach((w, i) => g.box("w" + i, W / 2 + (i ? 1 : -1) * 78, y, 140, 38, { t: `${w}: ${m(st.sc[i])}`, size: 17, bold: true, c: i ? "g1" : "g0", fill: "tint", r: 8 })); }
    g.text("floor", 0, 246, "");
  },
};
