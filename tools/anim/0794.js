const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 794, Valid Tic-Tac-Toe State. Do not replay games. Ask what every real position must satisfy: X is equal or one ahead, a win of X means one ahead, a win of O means equal. Those three rules are enough. Viewers play, pause, step or scrub, switch language, change speed and try random any 3 × 3 board.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["XXX", "OO ", "O  "]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["O  ", "   ", "   "]] },
    ex1: { name: ["Một thế cờ có thật", "A real position"], input: [["XOX", "OXO", "XOX"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    if (r(0, 1)) return [arr(3, () => arr(3, () => "XO "[r(0, 2)]).join(""))]; const b = arr(9, () => " "); let p = "X"; for (let q = r(0, 9); q--;) { const f = b.map((c, i) => (c === " " ? i : -1)).filter((i) => i >= 0); if (!f.length) break; b[f[r(0, f.length - 1)]] = p; p = p === "X" ? "O" : "X"; } return [[0, 3, 6].map((i) => b.slice(i, i + 3).join(""))];
  },
  code: [
    ["x = số quân X,     o = số quân O", "x = number of X,     o = number of O"],
    ["x khác o và khác o + 1:     trả về sai", "x is neither o nor o + 1:     return false"],
    ["X có hàng ba mà x ≠ o + 1:     trả về sai", "X has three in a row but x ≠ o + 1:     return false"],
    ["O có hàng ba mà x ≠ o:     trả về sai", "O has three in a row but x ≠ o:     return false"],
    ["trả về đúng", "return true"],
  ],

  record([B]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const b = B.join(""), LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], x = [...b].filter((c) => c === "X").length, o = [...b].filter((c) => c === "O").length, wn = (p) => LN.filter((l) => l.every((i) => b[i] === p)), wx = wn("X"), wo = wn("O"), c1 = x === o || x === o + 1, c2 = !wx.length || x === o + 1, c3 = !wo.length || x === o, answer = c1 && c2 && c3; let ord = null; if (answer) { const xs = [], os = []; [...b].forEach((c, i) => { if (c === "X") xs.push(i); if (c === "O") os.push(i); }); const w = [...wx, ...wo]; if (w.length) { const cm = w[0].find((i) => w.every((l) => l.includes(i))); const a = wx.length ? xs : os; a.splice(a.indexOf(cm), 1); a.push(cm); } ord = Array(9).fill(0); xs.forEach((i, k) => { ord[i] = 2 * k + 1; }); os.forEach((i, k) => { ord[i] = 2 * k + 2; }); } const m = x + o, st = [c1, c1 ? c2 : null, c1 && c2 ? c3 : null];
    push(0, ["Thế cờ này có thật không?", "Can this position happen?"], ["X đi trước, hai bên đi luân phiên, ván <b>dừng ngay</b> khi có người được ba quân thẳng hàng. Có ván nào dẫn tới thế cờ này không?", "X moves first, the players alternate, and the game <b>stops at once</b> when someone gets three in a row. Can any game lead to this position?"], { k: 0 });
    push(0, answer ? ["Có thể xảy ra", "It can happen"] : ["Không thể xảy ra", "It cannot happen"], answer ? [m ? "Số nhỏ là một thứ tự đi có thể." : "Đây là bàn cờ lúc chưa ai đi.", m ? "The small numbers give one possible order of moves." : "This is the board before any move."] : ["Có một luật bị vi phạm.", "One of the rules is broken."], { k: 0, od: answer ? 1 : 0 });
    push(1, ["Thử mọi ván cờ?", "Try every game?"], ["Bàn 3 × 3 thì vẫn thử được, nhưng có tới <b>255.168</b> ván khác nhau, và cách đó không cho biết <b>vì sao</b> một thế cờ sai.", "On a 3 × 3 board it can be done, but there are <b>255,168</b> different games, and it does not tell <b>why</b> a position is wrong."], { k: 0 });
    push(2, ["Thế cờ thật thì phải thỏa những gì?", "What must a real position satisfy?"], [`Chỉ có ba điều, và <b>đủ cả ba là được</b>. Trước hết đếm quân: X có <b>${x}</b>, O có <b>${o}</b>.`, `Just three things, and <b>all three together are enough</b>. First count: X has <b>${x}</b>, O has <b>${o}</b>.`], { k: 0, ct: 1, lines: [0] });
    push(2, c1 ? ["Số quân hợp lệ", "The counts are fine"] : ["Số quân sai", "The counts are wrong"], [`X đi trước nên phải bằng O hoặc hơn đúng 1. Ở đây ${x} và ${o}: <b>${c1 ? "được" : "không được"}</b>.`, `X moves first, so X equals O or is one ahead. Here ${x} and ${o}: <b>${c1 ? "fine" : "impossible"}</b>.`], { k: 1, ct: 1, lines: [1] });
    if (c1) push(2, wx.length ? (c2 ? ["X thắng, và nước cuối là của X", "X won, and moved last"] : ["X thắng mà O vẫn đi thêm", "X won, yet O moved again"]) : ["X chưa có hàng ba", "X has no three in a row"], wx.length ? [`X thắng thì ván dừng ngay sau nước của X, nên X phải <b>hơn O đúng 1</b>. ${c2 ? "Đúng vậy." : `Nhưng ${x} = ${o}: không thể.`}`, `When X wins the game stops right after X's move, so X must be <b>exactly one ahead</b>. ${c2 ? "It is." : `But ${x} = ${o}: impossible.`}`] : ["Luật thứ hai không cần xét.", "The second rule has nothing to check."], { k: 2, ct: 1, wl: "x", lines: [2] });
    if (c1 && c2) push(2, wo.length ? (c3 ? ["O thắng, và nước cuối là của O", "O won, and moved last"] : ["O thắng mà X vẫn đi thêm", "O won, yet X moved again"]) : ["O chưa có hàng ba", "O has no three in a row"], wo.length ? [`O thắng thì hai bên đã đi <b>số nước bằng nhau</b>. ${c3 ? "Đúng vậy." : `Nhưng ${x} ≠ ${o}: không thể.`}`, `When O wins both have made <b>equally many moves</b>. ${c3 ? "They have." : `But ${x} ≠ ${o}: impossible.`}`] : ["Luật thứ ba không cần xét.", "The third rule has nothing to check."], { k: 3, ct: 1, wl: "o", lines: c3 ? [3, 4] : [3] });
    end([answer ? "<b>true</b>: thế cờ có thật." : "<b>false</b>: không thể có thế cờ này.", answer ? "<b>true</b>: a real position." : "<b>false</b>: no game leads here."], ["Bàn cờ cố định 3 × 3: <b>O(1)</b>.", "The board is always 3 × 3: <b>O(1)</b>."], ["Hỏi \"có tới được đây không\" thì tìm <b>điều luôn đúng</b> ở mọi trạng thái thật, thay vì dò mọi con đường.", "For \"can we get here\", look for <b>what always holds</b> in real states instead of trying every way."], { k: 3, ct: 1, od: answer ? 1 : 0 });
    return { answer, steps, b, wx, wo, x, o, ok: st, ord, answer };
  },

  draw(st, g, { b, wx, wo, x, o, ok, ord, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = 52, x0 = W / 2 - u, y0 = y + 30, P = (i) => [x0 + (i % 3) * u, y0 + Math.floor(i / 3) * u], wl = st.wl === "x" ? wx : st.wl === "o" ? wo : [], hl = new Set(wl.flat()); [...b].forEach((c, i) => { const [a, d] = P(i); g.box("c" + i, a, d, u - 4, u - 4, { t: c === " " ? "" : c, size: 25, bold: true, r: 8, c: c === "X" ? "g0" : c === "O" ? "g1" : "line", fill: c === " " ? "pane" : "tint", on: hl.has(i) }); if (st.od && ord && ord[i]) g.text("o" + i, a + u / 2 - 11, d - u / 2 + 12, String(ord[i]), { size: 12, bold: true, c: "soft" }); }); wl.forEach((l, k) => { const [a, d] = P(l[0]), [e, f] = P(l[2]); g.line("w" + k, a, d, e, f, { c: "red", w: 4, layer: 2 }); }); y = y0 + 3 * u - 14; note("ct", st.ct ? [`X: ${x} quân, O: ${o} quân`, `X: ${x}, O: ${o}`] : [" ", " "], { size: 14.5, bold: true }); y += 2; const R = [["X bằng O hoặc hơn 1", "X equals O or is one ahead"], ["X thắng thì X hơn 1", "if X won, X is one ahead"], ["O thắng thì hai bên bằng nhau", "if O won, both are equal"]]; R.forEach((t, i) => { const dn = i < st.k && ok[i] !== null, c = dn ? (ok[i] ? "g2" : "red") : "soft", cy = y + 14 + i * 32; g.box("r" + i, W / 2, cy, Math.min(W - 16, 300), 27, { r: 7, c, fill: dn ? "tint" : "pane", on: i === st.k - 1 && !st.done }); g.text("rt" + i, W / 2, cy, g.t(t) + (dn ? (ok[i] ? "  ✓" : "  ✗") : ""), { size: 13.5, bold: dn }); }); y += 3 * 32 + 4;
    if (st.done) ans(answer ? ["true: có thật", "true: possible"] : ["false: không thể có", "false: impossible"]);
    g.text("floor", 0, y, "");
  },
};
