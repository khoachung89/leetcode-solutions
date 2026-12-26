const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1518, Water Bottles. Each round trades groups of empties for full bottles, which become empties again. Leftover empties stay in the game. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 20 bottles, 2 to 6 empties per trade.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [15, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9, 3] },
    ex1: { name: ["Không đủ để đổi", "Too few to trade"], input: [5, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(3, 20), r(2, 6)];
  },
  code: [
    "drunk = empty = numBottles",
    "while empty >= numExchange:",
    "    new = empty // numExchange",
    "    drunk += new",
    "    empty = empty % numExchange + new",
    "return drunk",
  ],

  record([N, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let d = N, e = N; const S = []; while (e >= E) { const w = Math.floor(e / E), l = e % E; S.push({ e, w, l, d }); d += w; e = l + w; } const answer = d, last = e, toy = N <= 24;
    if (N + Math.floor((N - 1) / (E - 1)) !== answer) throw new Error("differs from the formula");
    let wd = N; for (let q = N; q >= E; ) { q = Math.floor(q / E); wd += q; } const bad = wd !== answer, L = S[0] && S.find((x) => x.l);
    push(0, ["Uống được tất cả bao nhiêu chai?", "How many bottles can you drink?"], [`Có ${num(N)} chai đầy. Cứ <b>${num(E)} vỏ</b> đổi được 1 chai đầy.`, `There are ${numE(N)} full bottles. Every <b>${numE(E)} empties</b> buy 1 full bottle.`], { f: N });
    push(0, [`Uống được ${num(answer)} chai`, `${numE(answer)} bottles`], [answer > N ? `${num(N)} chai ban đầu và ${num(answer - N)} chai đổi được.` : "Không đủ vỏ để đổi thêm chai nào.", answer > N ? `The first ${numE(N)} plus ${numE(answer - N)} from trades.` : "There are never enough empties to trade."], { f: N, d: answer });
    push(1, ["Quên những vỏ còn thừa?", "Forget the leftover empties?"], bad ? [`${num(L.e)} vỏ đổi được ${num(L.w)} chai và <b>thừa ${num(L.l)}</b>. Bỏ chúng đi thì chỉ được ${num(wd)} chai, thiếu ${num(answer - wd)}.`, `${numE(L.e)} empties buy ${numE(L.w)} and <b>leave ${numE(L.l)}</b>. Throw those away and you get only ${numE(wd)}, which is ${numE(answer - wd)} short.`] : ["Ở đây không sao. Nhưng 15 chai, 4 vỏ đổi 1: lần đầu <b>thừa 3 vỏ</b>, bỏ đi là mất một chai.", "It does no harm here. But with 15 bottles and 4 per trade, the first trade <b>leaves 3</b>, and dropping them costs a bottle."], bad ? { e: L.e, grp: true, bad: true } : { f: N });
    push(1, ["Vỏ thừa để dành cho lượt sau", "Keep leftovers for the next round"], ["Số vỏ mới = <b>vỏ thừa + chai vừa đổi</b>, vì uống xong chai mới lại thành vỏ.", "New empties = <b>leftovers + bottles just bought</b>, because each new bottle becomes an empty."], { f: N });
    if (toy) { push(2, [`Uống hết ${num(N)} chai`, `Drink all ${numE(N)} bottles`], [`Giờ có ${num(N)} vỏ.`, `Now there are ${numE(N)} empties.`], { e: N, d: N, lines: [0] });
      S.forEach((x) => { push(2, [`${num(x.e)} vỏ đổi được ${num(x.w)} chai, thừa ${num(x.l)}`, `${numE(x.e)} empties buy ${numE(x.w)}, leaving ${numE(x.l)}`], [`${num(x.w)} × ${num(E)} = ${num(x.w * E)} vỏ được đem đổi.`, `${numE(x.w)} × ${numE(E)} = ${numE(x.w * E)} empties are traded.`], { e: x.e, grp: true, w: x.w, d: x.d, lines: [1, 2] }); push(2, [`Uống thêm ${num(x.w)}: tổng ${num(x.d + x.w)}`, `Drink ${numE(x.w)} more: ${numE(x.d + x.w)} in all`], [`Vỏ: ${num(x.l)} thừa + ${num(x.w)} mới = <b>${num(x.l + x.w)}</b>.`, `Empties: ${numE(x.l)} left + ${numE(x.w)} new = <b>${numE(x.l + x.w)}</b>.`], { e: x.l + x.w, nw: x.w, d: x.d + x.w, up: true, lines: [3, 4] }); });
      push(2, [`Còn ${num(last)} vỏ, không đủ ${num(E)}`, `${numE(last)} left, fewer than ${numE(E)}`], ["Hết lượt đổi.", "No more trades."], { e: last, d: answer, lines: [1, 5] }); }
    else push(2, ["Đổi vỏ cho tới khi không đủ", "Trade until too few are left"], [`${num(S.length)} lượt đổi.`, `${numE(S.length)} rounds.`], { d: answer, lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b> chai.`, `<b>${numE(answer)}</b> bottles.`], ["Mỗi lượt số vỏ giảm nhiều lần: <b>O(log n)</b> lượt.", "The empties shrink by a factor each round: <b>O(log n)</b> rounds."], ["Mô phỏng đổi chác: viết rõ <b>cái còn thừa</b> sau mỗi lượt. Phép chia cho hai kết quả, thương và <b>số dư</b>.", "When simulating trades, write down <b>what is left over</b>. A division gives two results: the quotient and the <b>remainder</b>."], { e: last, d: answer });
    return { answer, steps, N, E, toy };
  },

  draw(st, g, { N, E, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều chai quá, không vẽ)", "(too many bottles to draw)"]); else {
      const per = Math.max(E, Math.floor(8 / E) * E), c = Math.min(38, (W - 20) / per), full = st.f !== undefined, m = full ? st.f : st.e || 0, used = st.grp ? Math.floor(st.e / E) * E : 0, rows = Math.ceil(N / per), X = (i) => W / 2 + ((i % per) - (per - 1) / 2) * c;
      note("h", full ? ["chai đầy", "full bottles"] : ["vỏ chai", "empties"], { size: 13.5 });
      for (let i = 0; i < m; i++) { const Y = y + 17 + Math.floor(i / per) * 36, g0 = i < used; g.box("b" + i, X(i), Y, c - 8, 30, { r: 8, ...look(full ? "g0#" : st.grp ? (g0 ? "g3" : st.bad ? "red#" : "g4#") : st.nw && i >= m - st.nw ? "g1" : "g0~") }); }
      y += rows * 36 + 4;
      if (st.grp) note("k", st.bad ? [`tím: đem đổi    đỏ: bị bỏ quên`, "purple: traded    red: forgotten"] : ["tím: đem đổi    ô liu: thừa", "purple: traded    olive: left over"], { size: 13 }); else if (st.nw) note("k", ["cam: vỏ từ chai vừa đổi", "orange: from the new bottles"], { size: 13 }); else y += 22;
      if (st.w) { note("hw", ["chai mới", "new bottles"], { size: 13.5 }); const u = Math.min(34, (W - 20) / st.w); for (let i = 0; i < st.w; i++) g.box("w" + i, W / 2 + (i - (st.w - 1) / 2) * u, y + 17, u - 6, 30, { r: 8, ...look("g0#") }); y += 38; } else if (!st.done) y += 60;
    }
    if (st.d !== undefined && !st.done) note("d", [`đã uống: ${st.d}`, `drunk: ${st.d}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
