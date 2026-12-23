const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 123, Best Time to Buy and Sell Stock III. Prices rise and fall on a chart while four cash balances (first buy, first sell, second buy, second sell) are updated day by day, and the best two trades so far are drawn under the chart. Viewers play, pause, step or scrub, switch language, change speed and try random prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 2, 6, 3, 8]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[3, 3, 5, 0, 0, 3, 1, 4]] },
    fall: { name: ["Giá chỉ giảm", "Falling prices"], input: [[7, 6, 4, 3, 1]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 10))];
  },
  code: [
    "buy1 = buy2 = -prices[0]",
    "sell1 = sell2 = 0",
    "for p in prices[1:]:",
    ["    # mua lần 1 ở giá rẻ nhất", "    # first purchase, as cheap as possible"],
    "    buy1 = max(buy1, -p)",
    "    sell1 = max(sell1, buy1 + p)",
    ["    # mua lần 2 bằng cả tiền lãi lần 1", "    # second purchase, first profit included"],
    "    buy2 = max(buy2, sell1 - p)",
    "    sell2 = max(sell2, buy2 + p)",
    "return sell2",
  ],

  record([prices]) {
    const n = prices.length, steps = [], M = (x) => x < 0 ? "−" + -x : String(x);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, P: prices, trades: [], ...extra });
    // Best single trade inside days a..b, by one scan.
    const one = (P, a, b) => {
      let low = a, best = [a, a];
      for (let i = a; i <= b; i++) { if (P[i] < P[low]) low = i; if (P[i] - P[low] > P[best[1]] - P[best[0]]) best = [low, i]; }
      return best;
    };
    const gain = (P, t) => P[t[1]] - P[t[0]], sum = (P, ts) => ts.reduce((a, t) => a + gain(P, t), 0);
    const greedy = (P) => {
      const g = one(P, 0, P.length - 1), parts = [];
      if (g[0] > 0) parts.push(one(P, 0, g[0] - 1));
      if (g[1] < P.length - 1) parts.push(one(P, g[1] + 1, P.length - 1));
      const more = parts.filter((t) => gain(P, t) > 0).sort((a, b) => gain(P, b) - gain(P, a))[0];
      return [g, ...more ? [more] : []].filter((t) => gain(P, t) > 0).sort((a, b) => a[0] - b[0]);
    };
    // Every split day: the best trade on each side. Used to verify the run and to draw the answer early.
    let split = [];
    if (n <= 60) for (let d = 0; d < n; d++) {
      const two = [one(prices, 0, d), one(prices, d, n - 1)].filter((t) => gain(prices, t) > 0);
      if (sum(prices, two) > sum(prices, split)) split = two;
    }
    const best = sum(prices, split);

    push(0, ["Mua rồi bán, nhiều nhất hai lần", "Buy then sell, at most twice"], [`Mỗi cột là giá cổ phiếu của một ngày, có ${n} ngày. Mỗi lúc chỉ giữ <b>một</b> cổ phiếu, phải bán xong mới được mua tiếp.`, `Each column is the stock price on one day, for ${n} day${n > 1 ? "s" : ""}. Hold only <b>one</b> share at a time: sell it before buying again.`]);
    push(0, best ? [`Ở đây lãi nhiều nhất là ${M(best)}`, `The best profit here is ${M(best)}`] : ["Ở đây không nên mua", "Here it is best not to buy"], best
      ? [split.length > 1 ? `Hai lần mua bán: ${split.map((t) => `mua ${prices[t[0]]}, bán ${prices[t[1]]}`).join("; rồi ")}. Làm sao tìm ra mà không phải mò?` : `Chỉ cần một lần: mua ${prices[split[0][0]]}, bán ${prices[split[0][1]]}. “Nhiều nhất hai lần” nên một lần cũng được.`,
        split.length > 1 ? `Two trades: ${split.map((t) => `buy at ${prices[t[0]]}, sell at ${prices[t[1]]}`).join("; then ")}. How do we find them without guessing?` : `One trade is enough: buy at ${prices[split[0][0]]}, sell at ${prices[split[0][1]]}. “At most two” allows that.`]
      : ["Không có ngày nào bán được giá cao hơn ngày mua trước đó. Không giao dịch thì lãi <b>0</b>, vẫn hơn là lỗ.", "No day offers a higher price than an earlier one. Doing nothing earns <b>0</b>, which beats a loss."], { trades: split, plan: ["cách tốt nhất", "the best plan"] });

    const mine = greedy(prices), fails = sum(prices, mine) < best, T = fails ? prices : [1, 5, 2, 8], G = greedy(T);
    const tBest = fails ? split : [[0, 1], [2, 3]], big = one(T, 0, T.length - 1);
    push(1, ["Tham: lấy lần lãi nhất trước", "Greedy: take the biggest trade first"], [`${fails ? "" : "Thử với giá 1, 5, 2, 8. "}Lần lãi nhất là mua ${T[big[0]]}, bán ${T[big[1]]}: <b>+${gain(T, big)}</b>. ${G.length > 1 ? `Phần còn lại chỉ thêm được ${sum(T, G) - gain(T, big)}, tổng ${sum(T, G)}.` : "Nhưng nó chiếm hết những ngày đẹp, không còn gì cho lần hai."}`, `${fails ? "" : "Try the prices 1, 5, 2, 8. "}The biggest single trade buys at ${T[big[0]]} and sells at ${T[big[1]]}: <b>+${gain(T, big)}</b>. ${G.length > 1 ? `The days left add only ${sum(T, G) - gain(T, big)}, ${sum(T, G)} in total.` : "But it swallows the good days and leaves nothing for a second trade."}`], { P: T, trades: G, big: G.findIndex((t) => t[0] === big[0]), plan: ["cách tham", "the greedy plan"] });
    push(1, [`Tách ra thì được ${sum(T, tBest)}`, `Splitting it earns ${sum(T, tBest)}`], [`Hai lần nhỏ hơn: ${tBest.map((t) => gain(T, t)).join(" + ")} = <b>${sum(T, tBest)}</b>, hơn ${sum(T, G)}. Lần lãi nhất <b>không chắc</b> nằm trong đáp án.`, `Two smaller trades: ${tBest.map((t) => gain(T, t)).join(" + ")} = <b>${sum(T, tBest)}</b>, more than ${sum(T, G)}. The biggest trade is <b>not always</b> part of the answer.`], { P: T, trades: tBest, plan: ["cách tốt hơn", "a better plan"] });
    push(1, ["Thử mọi ngày chia đôi thì chậm", "Trying every split day is slow"], [`Chia ở từng ngày rồi quét lại cả hai bên: khoảng ${n} × ${n} = ${n * n} lượt xem giá. Với 100.000 ngày là 10 tỉ lượt: <b>O(n²)</b>.`, `Split at each day and rescan both sides: about ${n} × ${n} = ${n * n} price checks. For 100,000 days that is 10 billion: <b>O(n²)</b>.`]);

    // Each state: cash v and the trades that lead to it; open = day of the purchase still held.
    const names = ["buy1", "sell1", "buy2", "sell2"], signs = [-1, 1, -1, 1];
    let S = [{ v: -prices[0], ts: [], open: 0 }, { v: 0, ts: [] }, { v: -prices[0], ts: [], open: 0 }, { v: 0, ts: [] }];
    const now = (extra) => ({ states: S.map((s) => s.v), trades: S[3].ts, plan: ["tốt nhất đến nay (sell2)", "best so far (sell2)"], ...extra });
    push(2, ["Kế hoạch nào cũng đi qua 4 chặng", "Every plan has the same 4 stages"], ["Mua 1, bán 1, mua 2, bán 2, <b>luôn theo thứ tự này</b>. Mỗi chặng chỉ cần nhớ một số: trong túi còn nhiều nhất bao nhiêu tiền. Mua thì trừ giá, bán thì cộng giá.", "Buy 1, sell 1, buy 2, sell 2, <b>always in this order</b>. Each stage keeps one number: the most cash we can have by then. Buying subtracts the price, selling adds it."], { states: ["?", "?", "?", "?"], flow: true });
    push(2, [`Ngày 0, giá ${prices[0]}`, `Day 0, price ${prices[0]}`], [`Mua ngay thì túi còn <b>${M(-prices[0])}</b>. Mua rồi bán trong cùng ngày thì hòa: <b>0</b>. Nhờ vậy, chỉ mua bán một lần hoặc không lần nào cũng được tính.`, `Buying now leaves <b>${M(-prices[0])}</b>. Buying and selling on the same day breaks even: <b>0</b>. That is how one trade, or none, is covered too.`], now({ day: 0, lines: [0, 1] }));

    const say = { buy1: ["mua rẻ hơn", "a cheaper buy"], sell1: ["bán lần 1 lời hơn", "a better first sale"], buy2: ["mua lần 2 lợi hơn", "a better second buy"], sell2: ["tổng lãi mới", "a new best total"] };
    let shown = false;
    for (let i = 1; i < n; i++) {
      const p = prices[i], old = S.map((s) => s.v), cand = [], won = [];
      const detail = !shown && (S[0].v + p > S[1].v || i === n - 1);
      if (detail) shown = true;
      for (let k = 0; k < 4; k++) {
        const from = k ? S[k - 1] : { v: 0, ts: [] }, c = from.v + signs[k] * p, was = S[k].v;
        cand[k] = `${M(from.v)} ${k % 2 ? "+" : "−"} ${p} = ${M(c)}`;
        won[k] = c > was;
        if (won[k]) {
          const ts = k % 2 && from.open !== i ? [...from.ts, [from.open, i]] : from.ts;
          S = S.map((s, x) => x === k ? { v: c, ts, open: k % 2 ? undefined : i } : s);
        }
        if (detail) {
          const why = [
            ["Mua lần 1 hôm nay có rẻ hơn không?", "Is buying today cheaper?"],
            ["Đang giữ cổ phiếu mua ở buy1, bán hôm nay thì được bao nhiêu?", "Holding the share from buy1, what does selling today give?"],
            ["Lấy tiền có sau lần bán 1 để mua lại hôm nay.", "Use the cash after sale 1 to buy again today."],
            ["Bán hôm nay cổ phiếu đã mua ở buy2.", "Sell today the share bought at buy2."]][k];
          push(2, [`Ngày ${i}, giá ${p}: tính ${names[k]}`, `Day ${i}, price ${p}: ${names[k]}`], [`${why[0]} ${cand[k]}, ${won[k] ? `<b>hơn</b> ${M(was)}: đổi.` : `không hơn ${M(was)}: giữ nguyên.`}`, `${why[1]} ${cand[k]}, ${won[k] ? `<b>more than</b> ${M(was)}: replace it.` : `not more than ${M(was)}: keep it.`}`], now({ day: i, at: k, cand: [...cand], won: [...won], lines: [[2, 3, 4], [5], [6, 7], [8]][k] }));
        }
      }
      if (!detail) {
        const list = names.map((x, k) => won[k] ? [`${x} ${M(old[k])} → <b>${M(S[k].v)}</b> (${say[x][0]})`, `${x} ${M(old[k])} → <b>${M(S[k].v)}</b> (${say[x][1]})`] : null).filter(Boolean);
        push(2, won.some(Boolean) ? [`Ngày ${i}, giá ${p}`, `Day ${i}, price ${p}`] : [`Ngày ${i}, giá ${p}: giữ nguyên`, `Day ${i}, price ${p}: no change`], list.length ? [`Tính cả bốn chặng, từ trái sang phải: ${list.map((x) => x[0]).join(", ")}.`, `Work out all four stages, left to right: ${list.map((x) => x[1]).join(", ")}.`] : ["Không chặng nào khá hơn nhờ giá hôm nay. Cả bốn số giữ nguyên.", "No stage improves at today's price. All four numbers stay."], now({ day: i, cand, won, lines: [2, 4, 5, 7, 8] }));
      }
    }
    const answer = S[3].v;
    if (n <= 60 && answer !== best || sum(prices, S[3].ts) !== answer) throw new Error("recorded run differs from trying every split day");
    const look = { trades: S[3].ts, plan: ["cách tốt nhất", "the best plan"], states: S.map((s) => s.v), end: true };
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], answer ? [`Đọc ở sell2. Tiền lãi: ${S[3].ts.map((t) => `(${prices[t[1]]} − ${prices[t[0]]})`).join(" + ")} = <b>${answer}</b>.`, `Read it from sell2. The profit: ${S[3].ts.map((t) => `(${prices[t[1]]} − ${prices[t[0]]})`).join(" + ")} = <b>${answer}</b>.`] : ["sell2 vẫn là <b>0</b>: không có lần mua bán nào có lãi.", "sell2 is still <b>0</b>: no trade makes a profit."], { ...look, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Đi qua các ngày <b>một lần</b>, mỗi ngày làm 4 phép so sánh: thời gian <b>O(n)</b>. Chỉ nhớ 4 số: bộ nhớ <b>O(1)</b>.", "One pass over the days with 4 comparisons a day: <b>O(n)</b> time. Only 4 numbers are kept: <b>O(1)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi công việc đi qua <b>vài chặng theo thứ tự</b>, hãy giữ kết quả tốt nhất của từng chặng. Cho phép k lần mua bán thì chỉ cần 2k số.", "When a job goes through <b>a few stages in order</b>, keep the best result for each stage. For k trades, 2k numbers are enough."], look);
    return { n, answer, steps };
  },

  draw(st, g) {
    const { W } = g, P = st.P, len = P.length, M = (x) => x < 0 ? "−" + -x : String(x);
    const lead = 44, cw = Math.min(96, (W - lead - 4) / len), x0 = (W - lead - cw * len) / 2 + lead, X = (i) => x0 + (i + .5) * cw;
    const top = 14, tall = 112, high = Math.max(...P), low = Math.min(...P), Y = (v) => top + tall * (1 - (v - low) / Math.max(high - low, 1)), cell = top + tall + 32, row = cell + 60;
    const color = ["g1", "g2"], later = (i) => st.day !== undefined && i > st.day;
    if (st.day !== undefined) g.box("today", X(st.day), (cell + 40) / 2, cw - 2, cell + 36, { c: "red", fill: "tint", edge: 0, layer: 0, dim: .55 });
    for (let i = 1; i < len; i++) g.line("p" + i, X(i - 1), Y(P[i - 1]), X(i), Y(P[i]), { c: "soft", w: 2, dim: later(i) });
    st.trades.forEach(([a, b], k) => {
      g.line("t" + k, X(a), Y(P[a]), X(b), Y(P[b]), { c: color[k], w: 4, dash: b - a > 1 });
      const w = X(b) - X(a);
      g.box("gain" + k, (X(a) + X(b)) / 2, row, Math.max(w, 38) - 4, 26, { c: color[k], fill: "tint", edge: 2, size: 15, bold: true, t: w > 92 ? [`lần ${k + 1}: +${P[b] - P[a]}`, `trade ${k + 1}: +${P[b] - P[a]}`] : `+${P[b] - P[a]}` });
    });
    P.forEach((v, i) => {
      const k = st.trades.findIndex((t) => t.includes(i)), today = i === st.day;
      g.box("d" + i, X(i), Y(v), 11, 11, { r: 6, c: k >= 0 ? color[k] : today ? "red" : "soft", fill: "solid", dim: later(i) });
      g.box("c" + i, X(i), cell, Math.min(cw - 4, 58), 30, { t: v, size: 17, c: today ? "red" : k >= 0 ? color[k] : "line", on: today || k >= 0, bold: today, dim: later(i) && .5 });
      g.text("i" + i, X(i), cell + 27, i, { size: 13, c: today ? "red" : "soft", bold: today });
    });
    g.text("lp", x0 - 6, cell, ["giá", "price"], { a: "end", size: 14 });
    g.text("ld", x0 - 6, cell + 27, ["ngày", "day"], { a: "end", size: 14 });
    if (st.plan) g.text("plan", W / 2, row + (st.trades.length ? 27 : 8), st.trades.length ? st.plan : [`${st.plan[0]}: chưa mua bán`, `${st.plan[1]}: no trade`], { size: 14 });
    const y = row + 92;
    if (st.states) {
      const bw = Math.min(210, W / 4), S = (k) => W / 2 + (k - 1.5) * bw, wide = bw * .66, c = ["g1", "g1", "g2", "g2"];
      ["buy1", "sell1", "buy2", "sell2"].forEach((name, k) => {
        const hot = st.at === k || st.at === undefined && st.won?.[k] || st.end && k === 3;
        g.text("sn" + k, S(k), y - 31, name, { size: 15, c: c[k], bold: true });
        g.box("sb" + k, S(k), y, wide, 34, { t: typeof st.states[k] === "number" ? M(st.states[k]) : st.states[k], size: 18, c: hot ? "red" : c[k], on: hot, fill: hot ? "tint" : "pane", bold: true });
        if (k) g.line("sa" + k, S(k - 1) + wide / 2 + 3, y, S(k) - wide / 2 - 4, y, { arrow: true, c: "soft" });
        if (st.flow) g.text("sf" + k, S(k), y + 30, k % 2 ? ["+ giá", "+ price"] : ["− giá", "− price"], { size: 14, c: c[k] });
        if (st.cand?.[k]) {
          g.text("sc" + k, S(k), y + 30, st.cand[k], { size: W < 500 ? 13 : 15, c: st.won[k] ? "red" : "soft", bold: st.won[k] });
          g.text("sk" + k, S(k), y + 48, st.won[k] ? ["đổi", "replace"] : ["giữ", "keep"], { size: 14, c: st.won[k] ? "red" : "soft" });
        }
      });
    }
    g.text("floor", 0, y + 48, "");
  },
};
