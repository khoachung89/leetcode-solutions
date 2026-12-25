const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 122, Best Time to Buy and Sell Stock II. The prices are drawn as a line; one long trade is broken into its daily changes, and then every rising day is collected while every falling day is skipped. Viewers play, pause, step or scrub, switch language, change speed and try random prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 5, 3, 6, 4]] },
    up: { name: ["Tăng liên tục", "Rising every day"], input: [[1, 2, 3, 5, 8]] },
    down: { name: ["Giảm liên tục", "Falling every day"], input: [[7, 6, 4, 3, 1]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 15))]; },
  code: [
    "profit = 0",
    "for i in range(1, len(prices)):",
    ["    # chỉ nhặt những ngày giá tăng", "    # collect only the days that rise"],
    "    if prices[i] > prices[i - 1]:",
    "        profit += prices[i] - prices[i - 1]",
    "return profit",
  ],

  record([P]) {
    const n = P.length, steps = [], D = P.slice(1).map((v, i) => v - P[i]), sign = (v) => v > 0 ? "+" + v : String(v).replace("-", "−");
    let profit = 0, seen = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen, ...extra });
    // Runs of rising days are the trades; the total is checked against the two-state DP.
    const trades = [];
    for (let i = 1; i < n; i++) if (P[i] > P[i - 1]) { if (trades.length && trades[trades.length - 1][1] === i - 1) trades[trades.length - 1][1] = i; else trades.push([i - 1, i]); }
    const total = trades.reduce((a, [b, s]) => a + P[s] - P[b], 0), list = (w) => trades.map(([b, s]) => w ? `buy at ${P[b]}, sell at ${P[s]}` : `mua ${P[b]} bán ${P[s]}`).join("; ");
    let one = [0, 0];
    for (let a = 0; a < n; a++) for (let b = a; b < n; b++) if (P[b] - P[a] > P[one[1]] - P[one[0]]) one = [a, b];
    const single = P[one[1]] - P[one[0]], inside = D.slice(one[0], one[1]), drops = inside.filter((x) => x < 0).length;

    push(0, ["Mua bán bao nhiêu lần cũng được", "Trade as often as you like"], ["Đường gấp khúc là giá từng ngày. Lúc nào cũng chỉ giữ <b>nhiều nhất một</b> cổ phiếu, bán xong được mua lại.", "The line shows the price of each day. Hold <b>at most one</b> share at a time; after selling you may buy again."]);
    push(0, ["Lãi lớn nhất là bao nhiêu?", "What is the largest profit?"], trades.length ? [`Ở đây là <b>${total}</b>. Đoạn xanh là lúc đang giữ cổ phiếu.`, `Here it is <b>${total}</b>. The green parts are the days when we hold a share.`] : ["Ở đây là <b>0</b>: giá không tăng ngày nào, tốt nhất là không mua.", "Here it is <b>0</b>: the price never rises, so it is best not to buy."], { all: true, trades: true });
    push(1, ["Mua đáy, bán đỉnh, một lần?", "One trade, lowest to highest?"], single <= 0 ? ["Không có lần mua bán nào có lãi. Nhưng thường thì <b>một lần là chưa đủ</b>.", "No trade makes a profit here. But in general <b>one trade is not enough</b>."] : total > single ? [`Lần mua bán tốt nhất: mua ${P[one[0]]}, bán ${P[one[1]]}, lãi <b>${single}</b>. Vẫn kém <b>${total}</b>.`, `The best single trade: buy at ${P[one[0]]}, sell at ${P[one[1]]}, profit <b>${single}</b>. Still less than <b>${total}</b>.`] : [`Mua ${P[one[0]]}, bán ${P[one[1]]}, lãi <b>${single}</b>. Lần này vừa đủ, nhưng chỉ cần giữa chừng có ngày giảm là <b>thiệt</b>.`, `Buy at ${P[one[0]]}, sell at ${P[one[1]]}, profit <b>${single}</b>. Enough this time, but one falling day in between would <b>cost us</b>.`], single > 0 ? { one } : {});
    push(1, ["Thử mọi cách chia lần mua bán?", "Try every set of trades?"], [`Mỗi ngày có hai lựa chọn: giữ hay không giữ. ${n} ngày là tới <b>2^${n}${n <= 12 ? ` = ${2 ** n}` : ""}</b> cách, quá nhiều khi dãy dài.`, `Each day has two choices: hold or not. ${n} day${n > 1 ? "s" : ""} give up to <b>2^${n}${n <= 12 ? ` = ${2 ** n}` : ""}</b> ways, far too many for a long list.`]);

    const eq = inside.map((x, i) => i ? (x < 0 ? `− ${-x}` : `+ ${x}`) : sign(x)).join(" ");
    push(2, ["Lãi dài = tổng các thay đổi mỗi ngày", "A long trade is a sum of daily changes"], single > 0 ? [`Giữ từ ${P[one[0]]} tới ${P[one[1]]}: ${inside.length > 1 ? `${eq} = ` : ""}<b>${single}</b>. ${drops ? "Ngày âm chỉ kéo lãi xuống, <b>bỏ đi</b> thì lãi hơn." : "Không có ngày nào âm nên giữ suốt là đúng."}`, `Holding from ${P[one[0]]} to ${P[one[1]]}: ${inside.length > 1 ? `${eq} = ` : ""}<b>${single}</b>. ${drops ? `${drops > 1 ? "The negative days only pull it down: <b>leave them out</b>" : "The negative day only pulls it down: <b>leave it out</b>"} and earn more.` : "No day is negative, so holding all the way is right."}`] : ["Giữ qua nhiều ngày thì lãi bằng <b>tổng các thay đổi</b> từng ngày. Nên chỉ nhặt những ngày tăng.", "Holding over several days earns the <b>sum of the daily changes</b>. So collect only the days that rise."], single > 0 ? { one, sums: true, lines: [2] } : { sums: true, lines: [2] });
    push(2, ["Xét từng ngày", "Go day by day"], n > 1 ? ["Mỗi ô dưới biểu đồ là <b>giá hôm nay trừ hôm qua</b>. Dương thì nhặt, còn lại thì bỏ.", "Each box under the chart is <b>today's price minus yesterday's</b>. Collect it if positive, otherwise skip it."] : ["Chỉ có một ngày nên không có thay đổi nào: vòng lặp <b>không chạy</b>.", "There is only one day, so there is no change: the loop <b>never runs</b>."], { calc: [{ c: "g2", t: ["lãi <strong>0</strong>", "profit <strong>0</strong>"] }], lines: [0, 1] });
    for (let i = 1; i < n; i++) {
      const d = D[i - 1], was = profit;
      if (d > 0) profit += d;
      seen = i;
      push(2, d > 0 ? [`${P[i - 1]} lên ${P[i]}: nhặt ${sign(d)}`, `${P[i - 1]} up to ${P[i]}: collect ${sign(d)}`] : d < 0 ? [`${P[i - 1]} xuống ${P[i]}: bỏ qua`, `${P[i - 1]} down to ${P[i]}: skip`] : [`${P[i]} đứng yên: bỏ qua`, `${P[i]} stays the same: skip`], d > 0 ? [`Giữ cổ phiếu qua ngày này. Lãi ${was} + ${d} = <b>${profit}</b>.${i > 1 && D[i - 2] > 0 ? " Hôm trước cũng tăng nên chỉ là <b>giữ tiếp</b>, không cần bán." : ""}`, `Hold the share over this day. Profit ${was} + ${d} = <b>${profit}</b>.${i > 1 && D[i - 2] > 0 ? " The day before rose too, so we just <b>keep holding</b>." : ""}`] : d < 0 ? [`Không giữ cổ phiếu thì <b>không mất ${-d}</b>. Lãi vẫn là <b>${profit}</b>.`, `With no share in hand we <b>do not lose ${-d}</b>. Profit stays <b>${profit}</b>.`] : [`Không lãi cũng không lỗ. Lãi vẫn là <b>${profit}</b>.`, `Nothing gained, nothing lost. Profit stays <b>${profit}</b>.`], { now: i, calc: [{ c: "g2", t: [`lãi <strong>${profit}</strong>`, `profit <strong>${profit}</strong>`] }], lines: d > 0 ? [1, 3, 4] : [1, 3] });
    }
    let hold = -Infinity, free = 0;
    for (const p of P) [hold, free] = [Math.max(hold, free - p), Math.max(free, hold + p)];
    if (profit !== total || profit !== free) throw new Error("profit differs from the two-state DP");
    const end = { all: true, trades: true };
    push(3, ["Gộp lại thành các lần mua bán", "Read it back as trades"], trades.length ? [trades.length > 4 ? `<b>${trades.length}</b> lần mua bán. Tổng lãi <b>${profit}</b>.` : `${list(0).replace(/^m/, "M")}. Tổng lãi <b>${profit}</b>.`, trades.length > 4 ? `<b>${trades.length}</b> trades. Total profit <b>${profit}</b>.` : `${list(1).replace(/^b/, "B")}. Total profit <b>${profit}</b>.`] : ["Không mua lần nào. Trả về <b>0</b>.", "Never buy. Return <b>0</b>."], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Đi qua dãy giá một lượt: thời gian <b>O(n)</b>. Chỉ nhớ một con số: bộ nhớ <b>O(1)</b>.", "One pass over the prices: <b>O(n)</b> time. Only one number is kept: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chia một quyết định dài thành <b>từng bước nhỏ độc lập</b>. Khi đó chỉ việc giữ các bước có lợi.", "Break a long decision into <b>small independent steps</b>. Then simply keep the steps that pay."], end);
    return { P, D, answer: profit, steps };
  },

  draw(st, g, { P, D }) {
    const { W } = g, n = P.length, pitch = Math.min(130, (W - 40) / Math.max(4, n - 1)), top = 34, H = 190, lo = Math.min(...P), hi = Math.max(...P), X = (i) => W / 2 + (i - (n - 1) / 2) * pitch, Y = (v) => hi === lo ? top + H / 2 : top + (hi - v) / (hi - lo) * H;
    const buys = [], sells = [];
    if (st.trades) D.forEach((d, i) => { if (d > 0) { if (!(D[i - 1] > 0)) buys.push(i); if (!(D[i + 1] > 0)) sells.push(i + 1); } });
    const inOne = (i) => st.one && i >= st.one[0] && i < st.one[1], base = top + H + 46, row = base + 40, bw = Math.min(56, pitch - 5);
    D.forEach((d, i) => {
      const past = st.all || i < st.seen, now = st.now === i + 1, got = past && d > 0;
      g.line("s" + i, X(i), Y(P[i]), X(i + 1), Y(P[i + 1]), { c: got ? "g2" : now ? "red" : inOne(i) && st.sums ? d > 0 ? "g2" : "red" : "soft", w: got || now || (inOne(i) && st.sums) ? 5 : 2, dash: past && !got && !now });
      if (st.part === 2) g.box("d" + i, (X(i) + X(i + 1)) / 2, row, bw, 30, { t: d > 0 ? "+" + d : String(d).replace("-", "−"), size: Math.min(17, bw / String(d).length * 1.1), c: now ? d > 0 ? "g2" : "red" : got || (inOne(i) && d > 0) ? "g2" : inOne(i) ? "red" : "soft", fill: got || inOne(i) ? "tint" : "pane", on: now, dim: past && !got && !now ? .5 : undefined });
    });
    if (st.one && !st.sums) g.line("one", X(st.one[0]), Y(P[st.one[0]]), X(st.one[1]), Y(P[st.one[1]]), { layer: 1, c: "red", w: 3, dash: true, arrow: true });
    P.forEach((v, i) => {
      const buy = buys.includes(i), sell = sells.includes(i), end = st.one && (i === st.one[0] || i === st.one[1]), up = (i === 0 || P[i - 1] <= v) && (i === n - 1 || P[i + 1] <= v), low = (i === 0 || P[i - 1] >= v) && (i === n - 1 || P[i + 1] >= v), side = !up && !low;
      g.box("p" + i, X(i), Y(v), 13, 13, { layer: 1, r: 7, c: buy ? "g0" : sell ? "g1" : end || st.now === i ? "red" : "soft", fill: "solid" });
      // On a slope the price sits beside the dot, clear of the line: above right going down, above left going up.
      g.text("v" + i, X(i) + (side ? P[i + 1] < v ? 12 : -12 : 0), Y(v) + (low && !up ? 19 : -18), String(v), { c: "ink", bold: true, size: 15 });
      const word = buy ? ["mua", "buy"] : sell ? ["bán", "sell"] : String(i);
      g.text("t" + i, X(i), base, word, { size: 14, c: buy ? "g0" : sell ? "g1" : "soft", bold: buy || sell });
    });
    g.text("cap", W / 2, st.part === 2 ? row + 30 : base + 28, st.part === 2 ? ["thay đổi so với hôm trước", "change from the day before"] : ["trục ngang: ngày 0, 1, 2, ...", "along the bottom: day 0, 1, 2, ..."], { size: 14 });
    g.text("floor", 0, row + 30, "", { size: 14 });
  },
};
