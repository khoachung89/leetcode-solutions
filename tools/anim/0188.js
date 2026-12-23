const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 188, Best Time to Buy and Sell Stock IV. A price line sits beside a chain of states, buy 1, sell 1, buy 2, sell 2, and each day tries to raise the best cash in every state. Viewers play, pause, step or scrub, switch language, change speed and try random prices. It reads like a state machine dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, [2, 6, 4, 9, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, [3, 2, 6, 5, 0, 3]] },
    free: { name: ["k rất lớn", "A generous k"], input: [3, [1, 5, 2, 8, 6, 7]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4);
    return [1 + Math.floor(Math.random() * 3), Array.from({ length: n }, () => Math.floor(Math.random() * 10))];
  },
  code: [
    "if 2 * k >= n:",
    ["    # đủ lượt: lấy mọi đoạn tăng", "    # enough trades: take every rise"],
    "    return sum(max(0, prices[i] - prices[i-1])",
    "               for i in range(1, n))",
    "buy  = [-prices[0]] * (k + 1)",
    "sell = [0] * (k + 1)",
    "for p in prices[1:]:",
    "    for j in range(1, k + 1):",
    "        buy[j]  = max(buy[j], sell[j-1] - p)",
    "        sell[j] = max(sell[j], buy[j] + p)",
    "return sell[k]",
  ],

  record([k, prices]) {
    const n = prices.length, steps = [], M = (x) => x < 0 ? "−" + -x : String(x);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, p: prices, ...extra });
    // A plan is a list of days: buy, sell, buy, sell... Trades that touch or last no time are joined.
    const trades = (plan) => {
      const out = [];
      for (let i = 0; i + 1 < plan.length; i += 2) {
        if (plan[i] === plan[i + 1]) continue;
        if (out.length && out.at(-1)[1] === plan[i]) out.at(-1)[1] = plan[i + 1]; else out.push([plan[i], plan[i + 1]]);
      }
      return out;
    };
    const buy = Array(k + 1).fill(-prices[0]), sell = Array(k + 1).fill(0), bp = buy.map(() => [0]), sp = sell.map(() => []), log = [];
    const init = { buy: [...buy], sell: [...sell] };
    for (let i = 1; i < n && k < 50; i++) for (let j = 1; j <= k; j++) {
      const p = prices[i], b0 = buy[j], s0 = sell[j], viaB = sell[j - 1] - p;
      if (viaB > b0) { buy[j] = viaB; bp[j] = [...sp[j - 1], i]; }
      const viaS = buy[j] + p;
      if (viaS > s0) { sell[j] = viaS; sp[j] = [...bp[j], i]; }
      log.push({ i, j, p, b0, s0, viaB, viaS, from: sell[j - 1], buy: [...buy], sell: [...sell], bp: [...bp[j]], sp: [...sp[j]], upB: viaB > b0, upS: viaS > s0 });
    }
    const free = 2 * k >= n, rises = [], climbs = [];
    for (let i = 1; i < n; i++) if (prices[i] > prices[i - 1]) {
      rises.push([i - 1, i]);
      if (climbs.length && climbs.at(-1)[1] === i - 1) climbs.at(-1)[1] = i; else climbs.push([i - 1, i]);
    }
    const gain = (p, l) => l.reduce((a, [x, y]) => a + p[y] - p[x], 0), answer = free ? gain(prices, rises) : sell[k], bestPlan = free ? climbs : trades(sp[k]);
    if (gain(prices, bestPlan) !== answer || bestPlan.length > k) throw new Error("the plan does not earn the answer");
    const K = [k === 1 ? "1 lần" : `${k} lần`, k === 1 ? "one trade" : `${k} trades`];

    push(0, [`Mua thấp, bán cao, tối đa ${K[0]}`, `Buy low, sell high, at most ${K[1]}`], n > 1 ? [`Đây là giá cổ phiếu trong ${n} ngày. Một lần giao dịch là <b>mua rồi bán</b>. Muốn mua lần nữa thì phải bán xong đã.`, `These are the share prices over ${n} days. One trade is a <b>buy, then a sell</b>. You must sell before you can buy again.`] : ["Chỉ có một ngày. Phải mua trước rồi mới bán, nên không thể có lãi.", "There is only one day. You must buy before you sell, so no profit is possible."]);
    push(0, [`Lãi lớn nhất ở đây là ${answer}`, `The best profit here is ${answer}`], bestPlan.length ? [`Thanh xanh bên dưới nối ngày mua với ngày bán, kèm tiền lãi. Làm sao tìm ra được cách này?`, `The green bars below run from the buying day to the selling day and show the profit. How can we find this plan?`] : ["Giá không tăng vào ngày nào, nên tốt nhất là không mua gì.", "The price never goes up, so the best plan is to buy nothing."], { trades: bestPlan });

    // The trap: keep the k steepest climbs. Shown on this input if it fails here, otherwise on a small one.
    const greedy = (p, kk) => {
      const c = [];
      for (let i = 1; i < p.length; i++) if (p[i] > p[i - 1]) { if (c.length && c.at(-1)[1] === i - 1) c.at(-1)[1] = i; else c.push([i - 1, i]); }
      return c.sort((x, y) => gain(p, [y]) - gain(p, [x])).slice(0, kk).sort((x, y) => x[0] - y[0]);
    };
    const mine = greedy(prices, k), fails = gain(prices, mine) < answer, T = fails ? { p: prices, k, take: mine, best: bestPlan } : { p: [1, 5, 2, 8], k: 1, take: [[2, 3]], best: [[0, 3]] };
    const tk = T.k === 1 ? ["đoạn tăng lớn nhất", "the largest climb"] : [`${T.k} đoạn tăng lớn nhất`, `the ${T.k} largest climbs`], a = gain(T.p, T.take), b = gain(T.p, T.best);
    push(1, ["Cách dễ nghĩ: chọn đoạn tăng lớn", "The obvious way: take the big climbs"], [`${fails ? "" : `Thử giá ${T.p.join(", ")} với k = ${T.k}. `}Lấy ${tk[0]}: lãi <b>${a}</b>. Nghe hợp lý.`, `${fails ? "" : `Try the prices ${T.p.join(", ")} with k = ${T.k}. `}Take ${tk[1]}: the profit is <b>${a}</b>. That sounds sensible.`], { p: T.p, trades: T.take, toy: !fails });
    push(1, ["Nhưng có cách tốt hơn", "But there is a better plan"], [`Giữ cổ phiếu <b>qua một đợt giảm</b> thì được <b>${b}</b>, hơn ${a}. Đoạn nào nên gộp tùy vào giá của các ngày khác.`, `Holding <b>through a dip</b> earns <b>${b}</b>, more than ${a}. Which climbs to join depends on the other days.`], { p: T.p, trades: T.best, toy: !fails });
    push(1, ["Thử mọi cách thì quá nhiều", "Trying every plan is too much"], ["Với 100 ngày và 2 giao dịch, riêng số cách chọn 4 ngày mua bán đã là <b>3.921.225</b>. Mỗi giao dịch thêm vào lại nhân lên rất nhiều.", "With 100 days and 2 trades, there are already <b>3,921,225</b> ways to choose the 4 days. Every extra trade multiplies that many times over."]);

    if (free) {
      push(2, ["Lượt giao dịch dư dùng", "More trades than we can use"], [`Mỗi giao dịch cần hai ngày khác nhau. Có ${n} ngày và k = ${k}, vì 2 × ${k} ≥ ${n} nên <b>giới hạn không bao giờ chặn ta</b>.`, `Each trade needs two different days. With ${n} day${n === 1 ? "" : "s"} and k = ${k}, 2 × ${k} ≥ ${n}, so <b>the limit never gets in the way</b>.`], { lines: [0] });
      let sum = 0;
      const got = [];
      for (let i = 1; i < n; i++) {
        const d = prices[i] - prices[i - 1];
        if (d > 0) { sum += d; got.push([i - 1, i]); }
        push(2, d > 0 ? [`Tăng ${d}: lấy`, `Up ${d}: take it`] : d ? [`Giảm ${-d}: bỏ qua`, `Down ${-d}: skip it`] : ["Không đổi: bỏ qua", "No change: skip it"], d > 0 ? [`Từ ${prices[i - 1]} lên ${prices[i]}, cộng ${d} vào tổng: <b>${sum}</b>. Các ngày tăng liền nhau vẫn là một lần giữ cổ phiếu.`, `From ${prices[i - 1]} to ${prices[i]}, add ${d} to the total: <b>${sum}</b>. Rises on neighbouring days are still one holding.`] : [`Từ ${prices[i - 1]} ${d ? "xuống" : "sang"} ${prices[i]}: không giữ cổ phiếu trong ngày này. Tổng vẫn là <b>${sum}</b>.`, `From ${prices[i - 1]} to ${prices[i]}: do not hold a share on this day. The total is still <b>${sum}</b>.`], { day: i, trades: [...got], lines: [2, 3], calc: [{ c: "g2", t: [`tổng lãi <strong>${sum}</strong>`, `total profit <strong>${sum}</strong>`] }] });
      }
      push(2, ["Không cần xét gì thêm", "Nothing more to check"], ["Không cách nào có lãi hơn tổng của mọi lần tăng, và số lượt đủ để lấy hết chúng.", "No plan can earn more than all the rises together, and there are enough trades to take them all."], { trades: climbs, lines: [0, 2, 3] });
    } else {
      const chain = (x, extra) => ({ buy: x.buy, sell: x.sell, k, ...extra });
      push(2, ["Kế hoạch là một chuỗi trạng thái", "A plan is a chain of states"], [`Bắt đầu với 0 đồng, rồi mua 1, bán 1${k > 1 ? ", mua 2, bán 2" : ""}${k > 2 ? "..." : "."} Mỗi trạng thái chỉ cần nhớ <b>số tiền nhiều nhất có thể có</b> khi đứng ở đó.`, `Start with 0 cash, then buy 1, sell 1${k > 1 ? ", buy 2, sell 2" : ""}${k > 2 ? "..." : "."} Each state only needs to remember the <b>most cash we can have</b> there.`], chain({ buy: init.buy.map(() => null), sell: init.sell.map((v, i) => i ? null : 0) }, { lines: [4, 5] }));
      push(2, ["Hai cách để có số tiền ở một ô", "Two ways to fill a state"], ["Mỗi ngày, một trạng thái hoặc <b>giữ nguyên</b>, hoặc <b>đi tới từ ô trước</b>: mua thì trừ giá hôm nay, bán thì cộng giá hôm nay. Lấy số lớn hơn.", "Each day a state either <b>stays as it was</b> or is <b>reached from the one before</b>: buying subtracts today's price, selling adds it. Keep the larger."], chain({ buy: init.buy.map(() => null), sell: init.sell.map((v, i) => i ? null : 0) }, { rule: true, lines: [8, 9] }));
      push(2, [`Ngày 1, giá ${prices[0]}`, `Day 1, price ${prices[0]}`], [`Mua ngay thì còn ${M(-prices[0])} đồng, tức là đang nợ. Bán lại trong cùng ngày thì về 0. Đây là điểm xuất phát.`, `Buying now leaves ${M(-prices[0])}: we ${prices[0] ? "are in debt" : "paid nothing"}. Selling on the same day brings us back to 0. This is where we start.`], chain(init, { day: 0, plan: [0], lines: [4, 5] }));
      for (let q = 0; q < log.length; q += k) {
        const day = log.slice(q, q + k), quiet = day.every((e) => !e.upB && !e.upS);
        if (quiet) {
          const e = day.at(-1);
          push(2, [`Ngày ${e.i + 1}, giá ${e.p}: không ai đổi`, `Day ${e.i + 1}, price ${e.p}: no change`], [`Cả ${2 * k} ô đều đã có số tiền bằng hoặc hơn cách đi qua hôm nay. Mọi ô <b>giữ nguyên</b>.`, `All ${2 * k} states already hold at least as much as today could give them. Everything <b>stays</b>.`], chain(e, { day: e.i, lines: [6, 7, 8, 9] }));
          continue;
        }
        for (const e of day) {
          const say = (up, old, from, sign, val, name) => up ? [`${name[0]}: ${M(from)} ${sign} ${e.p} = <b>${M(val)}</b>, hơn ${M(old)}, nên <b>đổi</b>.`, `${name[1]}: ${M(from)} ${sign} ${e.p} = <b>${M(val)}</b> beats ${M(old)}, so <b>replace</b>.`] : [`${name[0]}: ${M(from)} ${sign} ${e.p} = ${M(val)} không hơn ${M(old)}, giữ nguyên.`, `${name[1]}: ${M(from)} ${sign} ${e.p} = ${M(val)} does not beat ${M(old)}, so keep it.`];
          const B = say(e.upB, e.b0, e.from, "−", e.viaB, [`Mua ${e.j}`, `Buy ${e.j}`]), S = say(e.upS, e.s0, e.buy[e.j], "+", e.viaS, [`Bán ${e.j}`, `Sell ${e.j}`]);
          push(2, [`Ngày ${e.i + 1}, giá ${e.p}: giao dịch ${e.j}`, `Day ${e.i + 1}, price ${e.p}: trade ${e.j}`], [`${B[0]} ${S[0]}`, `${B[1]} ${S[1]}`], chain(e, { day: e.i, j: e.j, upB: e.upB, upS: e.upS, trades: e.upS ? trades(e.sp) : undefined, plan: e.upB && !e.upS ? e.bp : undefined, lines: [6, 7, 8, 9] }));
        }
      }
      push(2, ["Hết các ngày", "No days left"], [`Ô bán ${k} giữ số tiền lớn nhất sau <b>tối đa</b> ${K[0]} giao dịch: <b>${answer}</b>. Nếu dùng ít lượt hơn cũng không sao, vì mua bán cùng ngày coi như lãi 0.`, `Sell ${k} holds the most cash after <b>at most</b> ${K[1]}: <b>${answer}</b>. Using fewer trades is covered too, since a buy and sell on one day earns 0.`], chain(log.at(-1), { final: true, lines: [10] }));
    }
    const look = free ? { trades: climbs } : { trades: bestPlan, buy: log.at(-1).buy, sell: log.at(-1).sell, k, final: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], bestPlan.length ? [`Cách làm: ${bestPlan.map(([x, y]) => `mua ${prices[x]} bán ${prices[y]}`).join(", ")}. Lãi ${bestPlan.length > 1 ? bestPlan.map(([x, y]) => prices[y] - prices[x]).join(" + ") + " = " : ""}<b>${answer}</b>.`, `The plan: ${bestPlan.map(([x, y]) => `buy at ${prices[x]}, sell at ${prices[y]}`).join("; ")}. Profit ${bestPlan.length > 1 ? bestPlan.map(([x, y]) => prices[y] - prices[x]).join(" + ") + " = " : ""}<b>${answer}</b>.`] : ["Không có ngày nào giá tăng, nên không giao dịch: <b>0</b>.", "The price never rises, so make no trade: <b>0</b>."], { ...look, lines: free ? [2, 3] : [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ngày cập nhật 2k ô: thời gian <b>O(n·k)</b>, bộ nhớ <b>O(k)</b>. Khi 2k ≥ n chỉ cần cộng các lần tăng: thời gian O(n).", "Each day updates 2k states: <b>O(n·k)</b> time and <b>O(k)</b> memory. When 2k ≥ n, adding the rises is enough: O(n) time."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một kế hoạch gồm nhiều bước, hãy hỏi: <b>đang ở bước nào, và tốt nhất là bao nhiêu?</b> Quá khứ chi tiết không cần nhớ.", "When a plan has several stages, ask: <b>which stage am I in, and what is the best value there?</b> The detailed past can be forgotten."], look);
    return { prices, k, n, free, answer, steps };
  },

  draw(st, g, { k, free }) {
    const { W } = g, p = st.p, n = p.length, side = W >= 700 && !free, area = side && st.k ? W * .5 : W, pitch = Math.min(84, (area - 8) / n), x0 = (area - pitch * n) / 2, X = (i) => x0 + (i + .5) * pitch;
    const hi = Math.max(...p, 1), lo = Math.min(...p), tall = W >= 700 ? 170 : 128, Y = (v) => 20 + (hi === lo ? tall / 2 : (hi - v) / (hi - lo) * tall), long = Math.max(...p.map((v) => String(v).length)), w = Math.min(pitch - 6, Math.max(32, long * 9 + 10)), axis = 20 + tall + 34, bar = axis + 28;
    const list = st.trades || [], from = list.map((x) => x[0]), to = list.map((x) => x[1]), plan = st.plan || [];
    p.forEach((v, i) => {
      if (i) g.line("p" + i, X(i - 1), Y(p[i - 1]), X(i), Y(v), { c: list.some(([a, b]) => a < i && i <= b) ? "g2" : "line", w: list.some(([a, b]) => a < i && i <= b) ? 5 : 2 });
      const today = st.day === i, b = from.includes(i) || plan.length % 2 === 1 && plan.at(-1) === i, s = to.includes(i);
      if (today) g.line("today", X(i), Y(v), X(i), axis - 10, { c: "red", w: 2, dash: true });
      g.box("d" + i, X(i), Y(v), w, 28, { r: 14, t: String(v), size: long > 3 ? 13 : 16, c: today ? "red" : b || s ? "g2" : "soft", fill: today || b || s ? "tint" : "pane", on: today || b || s });
      g.text("n" + i, X(i), axis, [`N${i + 1}`, `D${i + 1}`], { size: 14, c: today ? "red" : "soft", bold: today });
    });
    list.forEach(([a, b], q) => g.box("t" + a, (X(a) + X(b)) / 2, bar, X(b) - X(a) + 14, 24, { t: "+" + (p[b] - p[a]), size: 15, c: "g2", fill: "tint", r: 12, bold: true }));
    if (st.toy) g.text("toy", area / 2, bar + 28, ["ví dụ nhỏ", "a small example"], { size: 14 });
    else if (!st.k) g.text("key", area / 2, bar + 28, ["N1 là ngày 1, số trong vòng là giá", "D1 is day 1, the circles hold prices"], { size: 14 });
    if (free) return;
    // The states: the top row holds no share, the bottom row holds one. Each arrow is today's buy or sell.
    const cx0 = side ? area + 16 : 0, cw = side ? W - cx0 : W, m = 2 * k + 1, cp = Math.min(110, cw / m), c0 = cx0 + (cw - cp * m) / 2, SX = (q) => c0 + (q + .5) * cp, top = side ? 62 : bar + 80, low = top + (side ? 116 : 80), bw = Math.min(64, cp - 11), bh = 34;
    if (!st.k) { g.text("floor", 0, low + 56, ""); return; }
    const day = st.day > 0 ? p[st.day] : null;
    g.text("top", cx0 + cw / 2, top - 50, ["hàng trên: không giữ cổ phiếu", "top row: no share in hand"], { size: 14 });
    g.text("low", cx0 + cw / 2, low + 50, ["hàng dưới: đang giữ một cổ phiếu", "bottom row: one share in hand"], { size: 14 });
    for (let q = 0; q < m; q++) {
      const hold = q % 2, j = Math.ceil(q / 2), v = hold ? st.buy[j] : st.sell[j], y = hold ? low : top, act = st.j === j && q > 0, up = act && (hold ? st.upB : st.upS), end = st.final && q === m - 1;
      if (q) {
        const y1 = hold ? top + bh / 2 : low - bh / 2, y2 = hold ? low - bh / 2 : top + bh / 2, on = st.rule || act;
        g.line("e" + q, SX(q - 1), y1 + (hold ? 2 : -2), SX(q), y2 + (hold ? -3 : 3), { arrow: true, c: on ? hold ? "g1" : "g0" : "line", w: up ? 4 : 2 });
        if (st.rule || act) {
          const words = st.rule ? hold ? ["− giá", "− price"] : ["+ giá", "+ price"] : (hold ? "−" : "+") + day, mx = (SX(q - 1) + SX(q)) / 2;
          if (!st.rule || k < 2 || side) g.box("a" + q, mx, (top + low) / 2, st.rule ? 62 : String(words).length * 9 + 12, 22, { t: words, size: 14, c: hold ? "g1" : "g0", edge: 0, r: 4, layer: 1 });
          else g.box("a" + q, mx, (top + low) / 2, 24, 22, { t: hold ? "−" : "+", size: 16, c: hold ? "g1" : "g0", edge: 0, r: 4 });
        }
      }
      const s = v === null ? "?" : v < 0 ? "−" + -v : String(v);
      g.box("s" + q, SX(q), y, bw, bh, { t: s, size: Math.min(17, bw / Math.max(3, s.length) * 1.5), c: end ? "g2" : up ? "red" : q === 0 ? "soft" : hold ? "g1" : "g0", fill: v === null ? "none" : end ? "solid" : up ? "tint" : "pane", on: up || end, pop: up, bold: up });
      g.text("sn" + q, SX(q), hold ? y + 29 : y - 29, q === 0 ? ["đầu", "start"] : hold ? [`mua ${j}`, `buy ${j}`] : [`bán ${j}`, `sell ${j}`], { size: 14, c: q === 0 ? "soft" : hold ? "g1" : "g0", bold: true });
    }
    g.text("floor", 0, low + 56, "");
  },
};
