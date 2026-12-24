const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1510, Stone Game IV. Every pile size is marked as a win or a loss for the player to move, starting from an empty pile. Viewers play, pause, step or scrub, switch language, change speed and try random piles. It reads like a win or lose game table visualizer.",
  samples: {
    main: { name: ["13 viên sỏi", "13 stones"], input: [13] },
    lose: { name: ["12 viên sỏi", "12 stones"], input: [12] },
    few: { name: ["7 viên sỏi", "7 stones"], input: [7] },
  },
  random() { return [6 + Math.floor(Math.random() * 9)]; },
  code: [
    ["win[0] = False        # hết sỏi thì thua", "win[0] = False        # no stones, no move"],
    "for s in 1 .. n:",
    ["    for j = 1, 2, 3 .. khi j*j <= s:", "    for j = 1, 2, 3 .. while j*j <= s:"],
    ["        if not win[s - j*j]:   # đẩy bạn vào thế thua", "        if not win[s - j*j]:   # a losing pile for them"],
    "            win[s] = True; break",
    "return win[n]",
  ],

  record([n]) {
    const small = n <= 16, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), win = [false], tr = [null], st = (x) => `${x} ${x === 1 ? "stone" : "stones"}`;
    for (let s = 1; s <= n; s++) { let hit = 0; const tried = []; for (let j = 1; j * j <= s; j++) { tried.push(j * j); if (!win[s - j * j]) { hit = j * j; break; } } win.push(hit > 0); if (small) tr.push({ hit, tried }); } const ans = win[n];
    if (n <= 400) { const m = new Map(), f = (s) => { if (m.has(s)) return m.get(s); let r = false; for (let j = Math.floor(Math.sqrt(s)); j > 0; j--) if (!f(s - j * j)) r = true; m.set(s, r); return r; }; if (f(n) !== ans) throw new Error(`playing it out says ${f(n)}, not ${ans}`); }
    let g = n, turn = 0; while (g) { const q = Math.floor(Math.sqrt(g)); g -= q * q; turn++; } const gr = turn % 2 === 1; let bigBad = small && ans && !gr;

    push(0, ["Bốc sỏi theo số chính phương", "Take a square number of stones"], [`Có ${n} viên. Hai người thay nhau bốc <b>1, 4, 9, 16…</b> viên. Ai <b>không còn gì để bốc thì thua</b>. Alice đi trước và cả hai chơi hết sức. Alice có thắng không?`, `There ${n === 1 ? "is" : "are"} ${st(n)}. Players take turns removing <b>1, 4, 9, 16…</b>. Whoever <b>cannot move loses</b>. Alice starts and both play perfectly. Does she win?`], { ask: true });
    push(1, ["Cứ bốc nhiều nhất?", "Always take the most?"], bigBad ? [`Cả hai cứ bốc nhiều nhất thì sỏi hết sau <b>${turn} lượt</b> và Alice thua. Nhưng thật ra Alice <b>có cách thắng</b>.`, `If both always take the most, the pile ends after <b>${turn} turns</b> and Alice loses. Yet she <b>can win</b>.`] : ["Bốc nhiều không có nghĩa là thắng. Điều quan trọng là <b>để lại bao nhiêu viên</b> cho đối thủ.", "Taking more does not mean winning. What matters is <b>how many stones the opponent is left with</b>."], { ask: true });
    push(2, ["Thế thắng và thế thua", "Winning and losing piles"], ["Xét người <b>sắp đi</b>. Với 0 viên người đó thua. Còn lại: thắng nếu <b>có một nước để lại thế thua</b> cho đối thủ.", "Look at the player <b>about to move</b>. With 0 stones they lose. Otherwise they win if <b>some move leaves a losing pile</b>."], { s: 0, lines: [0, 1] });
    if (small) for (let s = 1; s <= n; s++) { const { hit, tried } = tr[s]; push(2, hit ? [`${s} viên: thắng`, `${st(s)}: win`] : [`${s} viên: thua`, `${st(s)}: loss`], hit ? [`Bốc ${hit} viên, còn <b>${s - hit}</b>: đối thủ rơi vào <b>thế thua</b>.`, `Take ${hit} and leave <b>${s - hit}</b>: the opponent is on a <b>losing pile</b>.`] : [`Bốc ${tried.join(", ")} viên ${tried.length > 1 ? "đều" : "thì"} để lại <b>thế thắng</b> cho đối thủ. Không còn cách nào khác.`, `Taking ${tried.join(", ")} ${tried.length > 1 ? "always leaves" : "leaves"} the opponent a <b>winning pile</b>. There is no other move.`], { s, hit, tried, lines: hit ? [1, 2, 3, 4] : [1, 2, 3] }); }
    else push(2, ["Xét từ ít tới nhiều", "From small piles to large"], ["Với mỗi số viên, thử bốc 1, 4, 9… và dừng khi gặp một nước để lại thế thua.", "For each pile size, try 1, 4, 9… and stop at the first move leaving a losing pile."], { lines: [1, 2, 3, 4] });
    const E = { s: n, fin: true };
    push(3, ans ? ["Kết quả: Alice thắng", "Result: Alice wins"] : ["Kết quả: Alice thua", "Result: Alice loses"], ans ? [`${n} viên là <b>thế thắng</b> cho người đi trước.`, `${n} is a <b>winning pile</b> for whoever moves first.`] : [`${n} viên là <b>thế thua</b> cho người đi trước.`, `${n} is a <b>losing pile</b> for whoever moves first.`], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số viên thử nhiều nhất √n nước: tổng là <b>n × √n</b>. Với 100 000 viên là khoảng 32 triệu.", "Each pile tries at most √n moves: <b>n × √n</b> in all, about 32 million for 100,000 stones."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai người chơi cùng luật thì chỉ cần hỏi: <b>người sắp đi thắng hay thua?</b> Thế thắng là thế có nước đi tới một thế thua.", "When both follow the same rules, ask only: <b>does the player to move win?</b> A winning pile has a move to a losing one."], E);
    return { answer: ans, steps, n, win, small };
  },

  draw(st, g, { n, win, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} viên sỏi`, `${n} ${n === 1 ? "stone" : "stones"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    if (st.ask) { const per = side ? 16 : 8, u = Math.min(38, (W - 10) / per); for (let i = 0; i < n; i++) { const r = Math.floor(i / per), m = Math.min(per, n - r * per); g.box("p" + i, W / 2 + ((i % per) - (m - 1) / 2) * u, 60 + r * 40, 28, 28, { t: "", c: "g4", fill: "solid", r: 14 }); } g.text("floor", 0, 250, ""); return; }
    const rows = side ? 1 : n + 1 > 8 ? 2 : 1, per = rows === 1 ? n + 1 : 8, u = Math.min(side ? 58 : 43, (W - 8) / per), X = (i) => W / 2 + ((i % per) - (per - 1) / 2) * u, Y = (i) => 74 + Math.floor(i / per) * 112;
    for (let i = 0; i <= n; i++) { const kn = i <= st.s, cur = i === st.s && !st.fin || (st.fin && i === n), tr = st.tried?.some((q) => st.s - q === i), key = tr && st.hit && i === st.s - st.hit, c = kn ? (win[i] ? "g2" : "red") : "soft"; g.box("c" + i, X(i), Y(i), u - 5, 34, { t: kn ? (win[i] ? "✓" : "✗") : "", size: 18, bold: true, c, fill: kn ? "tint" : "pane", on: cur, r: 6, pop: cur && !st.fin }); g.text("i" + i, X(i), Y(i) + 28, String(i), { size: 14, bold: cur || tr, c: cur ? "ink" : "soft" }); }
    (st.tried || []).forEach((q) => { const a = st.s, b = a - q, ok = q === st.hit, c = ok ? "g1" : "soft"; if (Math.floor(a / per) === Math.floor(b / per)) g.line("m" + q, X(a), Y(a) - 19, X(b), Y(b) - 19, { bend: 0 - Math.min(40, 14 + q * 4), c, w: ok ? 3 : 2, arrow: true, dash: !ok }); else g.line("m" + q, X(a), Y(a) - 19, X(b), Y(b) + 38, { c, w: ok ? 3 : 2, arrow: true, dash: !ok }); });
    g.text("k", W / 2, Y(n) + 62, ["✓ người sắp đi thắng, ✗ người sắp đi thua", "✓ player to move wins, ✗ player to move loses"], { size: 14 }); g.text("floor", 0, 250, "");
  },
};
