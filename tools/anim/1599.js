const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1599, Maximum Profit of Operating a Centennial Wheel. Just play it out turn by turn until nobody is coming and nobody is waiting. Note the running profit after each turn and remember the first turn that reaches the highest value. Viewers play, pause, step or scrub, switch language, change speed and try random visitors and costs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 1, 0, 5], 5, 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 3], 5, 6] },
    ex1: { name: ["Lỗ ngay từ đầu", "A loss from the start"], input: [[4, 2], 2, 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(0, 7)), r(1, 6), r(1, 12)];
  },
  code: [
    ["chờ = lãi = 0,     tốt nhất = 0,     đáp án = −1", "waiting = profit = 0,     best = 0,     answer = −1"],
    ["lặp khi còn khách sắp tới hoặc đang chờ:", "while visitors are coming or waiting:"],
    ["    chờ + khách mới,     lên = min(4, chờ),     chờ − lên", "    waiting + new visitors,     board = min(4, waiting),     waiting − board"],
    ["    lãi + lên × vé − phí quay", "    profit + board × fare − running cost"],
    ["    lãi > tốt nhất:     tốt nhất = lãi,     đáp án = số lượt đã quay", "    profit > best:     best = profit,     answer = turns so far"],
    ["trả về đáp án", "return answer"],
  ],

  record([C, bc, rc]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = [], pr = []; let w = 0, p = 0, best = 0, answer = -1, i = 0, fd = -1; while (i < C.length || w > 0) { const nw = i < C.length ? C[i] : 0, w0 = w + nw; const b = Math.min(4, w0); w = w0 - b; const op = p; p += b * bc - rc; i++; const up = p > best; if (up) { best = p; answer = i; } if (fd < 0 && p < op) fd = i - 1; if (T.length < 13) { T.push({ i, nw, w0, b, w, op, p, up, best, a: answer }); pr.push(p); } } const m = i, sm = m <= 12 && T.every((t) => t.w0 <= 14 && Math.abs(t.p) <= 999), S = (v) => String(v).replace("-", "−"), av = S(answer), ev = fd > 0 ? pr[fd - 1] : 0, bad = sm && fd >= 0 && ev < best;
    push(0, ["Quay bao nhiêu lượt thì lãi nhất?", "How many turns earn the most?"], [`Mỗi lượt chở nhiều nhất 4 người, mỗi người trả <b>${bc}</b>, mỗi lượt quay tốn <b>${rc}</b>. Khách tới từng đợt, thừa thì xếp hàng chờ. Dừng sau mấy lượt?`, `Each turn carries up to 4 people, each paying <b>${bc}</b>, and costs <b>${rc}</b> to run. Visitors arrive in groups and wait in line. After how many turns should you stop?`], { k: 0, wt: sm ? C[0] : 0, bd: 0 });
    push(0, answer < 0 ? ["Không bao giờ có lãi: −1", "Never a profit: −1"] : [`Dừng sau ${num(answer)} lượt`, `Stop after ${numE(answer)} turn${es(answer)}`], answer < 0 ? ["Lượt nào tính tới đó cũng không dương.", "The total is never above zero."] : [`Lãi cao nhất là ${num(best)}.`, `The highest profit is ${numE(best)}.`], { k: m, a: answer });
    push(1, ["Thấy lãi giảm thì dừng?", "Stop when profit first drops?"], bad ? [`Sẽ dừng sau lượt ${fd} với lãi <b>${S(ev)}</b>. Nhưng phía sau còn đoàn khách, lãi lên tới <b>${best}</b>.`, `You would stop after turn ${fd} with <b>${S(ev)}</b>. But more visitors come later and it reaches <b>${best}</b>.`] : ["Giảm một lượt chưa nói lên gì: phía sau có thể còn <b>đoàn khách đông</b>.", "One drop proves nothing: a <b>large group</b> may still be coming."], { k: m, a: bad && fd > 0 ? fd : null, bad: true });
    push(2, ["Diễn lại từng lượt", "Play it out turn by turn"], ["Dừng sau k lượt thì lãi đúng bằng tổng của k lượt đầu. Cứ quay tới khi <b>hết khách</b>, ghi lại lần <b>đầu tiên</b> đạt mức cao nhất.", "Stopping after k turns gives the total of the first k. Play until <b>nobody is left</b>, and note the <b>first</b> time the highest value appears."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Lượt ${t.i}: ${S(t.op)} + ${t.b} × ${bc} − ${rc} = ${S(t.p)}`, `Turn ${t.i}: ${S(t.op)} + ${t.b} × ${bc} − ${rc} = ${S(t.p)}`], [`${t.nw ? `Thêm ${t.nw} khách, có ${t.w0} người chờ. ` : ""}${t.b} người lên, còn ${t.w} người. ${t.up ? `<b>Cao nhất tới giờ</b>.` : t.a > 0 ? `Không hơn ${t.best}.` : "Vẫn chưa có lãi."}`, `${t.nw ? `${t.nw} arrive${t.nw === 1 ? "s" : ""}, ${t.w0} waiting. ` : ""}${t.b} board, ${t.w} left. ${t.up ? `<b>The highest so far</b>.` : t.a > 0 ? `Not above ${t.best}.` : "Still no profit."}`], { k: t.i, now: t.i, wt: t.w, bd: t.b, a: t.a > 0 ? t.a : null, lines: t.up ? [1, 2, 3, 4] : [1, 2, 3] })); else push(2, ["Quay tới khi hết khách", "Run until nobody is left"], [`Tất cả ${num(m)} lượt.`, `${numE(m)} turns in all.`], { k: 0, lines: [1, 2, 3, 4] });
    end(answer < 0 ? ["Không lúc nào có lãi: <b>−1</b>.", "There is never a profit: <b>−1</b>."] : [`Dừng sau <b>${num(answer)}</b> lượt.`, `Stop after <b>${numE(answer)}</b> turn${es(answer)}.`], ["Mỗi lượt vài phép tính: <b>O(số lượt)</b>.", "A few operations per turn: <b>O(turns)</b>."], ["Không có công thức gọn? <b>Mô phỏng</b> và giữ mức tốt nhất. Dùng dấu > để giữ lần sớm nhất.", "No neat formula? <b>Simulate</b> and keep the best. Use > so the earliest one stays."], { k: m, a: answer > 0 ? answer : null, lines: [5] });
    return { answer, steps, pr: sm ? pr : [], m, sm, av, answer };
  },

  draw(st, g, { pr, m, sm, av, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lượt để vẽ)", "(too many turns to draw)"]); else { if (st.bd != null) { const y1 = y + 20; g.text("bl", 40, y1, ["lên khoang", "boarding"], { size: 13 }); for (let i = 0; i < 4; i++) g.box("s" + i, 92 + i * 22, y1, 18, 18, { t: "", r: 9, c: i < st.bd ? "g2" : "line", fill: i < st.bd ? "solid" : "pane", dash: i >= st.bd }); const y2 = y1 + 28; g.text("wl", 40, y2, ["đang chờ", "waiting"], { size: 13 }); for (let i = 0; i < st.wt; i++) g.box("w" + i, 92 + i * 17, y2, 14, 14, { t: "", r: 7, c: "g1", fill: "solid" }); if (!st.wt) g.text("wz", 92, y2, "0", { size: 14 }); y = y2 + 14; } else if (st.part === 2 && !st.done) y += 62; const mx = Math.max(0, ...pr), mn = Math.min(0, ...pr), H = 120, f = H / Math.max(1, mx - mn), u = Math.min(46, (W - 20) / m), X = (i) => W / 2 + (i - (m - 1) / 2) * u, yt = y + 24, yz = yt + mx * f; pr.forEach((v, i) => { const sh = i < st.k, h = Math.max(2, Math.abs(v) * f), be = st.a === i + 1; if (sh) { g.box("b" + i, X(i), v >= 0 ? yz - h / 2 : yz + h / 2, u - 8, h, { t: "", r: 3, c: be ? (st.bad ? "red" : "g2") : v > 0 ? "g0" : "g1", fill: "tint", on: be || st.now === i + 1 }); g.text("v" + i, X(i), v >= 0 ? yz - h - 10 : yz + h + 11, String(v).replace("-", "−"), { size: 14, bold: true, c: be ? (st.bad ? "red" : "g2") : "ink" }); } }); g.line("z", X(0) - u / 2, yz, X(m - 1) + u / 2, yz, { c: "soft", w: 1.6 }); const yl = yz - mn * f + (mn < 0 ? 32 : 14); pr.forEach((v, i) => g.text("i" + i, X(i), yl, String(i + 1), { size: 13, c: st.now === i + 1 ? "g1" : "soft", bold: st.now === i + 1 })); y = yl + 12; }
    if (st.done) ans(answer < 0 ? av : [`${av} lượt`, `${av} turn` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
