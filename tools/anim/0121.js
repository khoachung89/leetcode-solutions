const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 121, Best Time to Buy and Sell Stock. Walking through the days, it remembers the cheapest price so far and asks what selling today would earn. Viewers play, pause, step or scrub, switch language, change speed and try random prices. It reads like a one pass greedy algorithm visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 5, 3, 6, 4]] },
    late: { name: ["Đáy mới không giúp gì", "A new low that does not help"], input: [[3, 9, 5, 1, 4, 2]] },
    fall: { name: ["Giá chỉ giảm", "Only falling"], input: [[9, 7, 5, 3, 2]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 12))];
  },
  code: [
    "lowest = prices[0]",
    "best = 0",
    "for price in prices:",
    "    lowest = min(lowest, price)",
    "    best = max(best, price - lowest)",
    "return best",
  ],

  record([prices]) {
    const n = prices.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let top = 0, pair;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (prices[b] - prices[a] > top) { top = prices[b] - prices[a]; pair = [a, b]; }
    const pairs = n * (n - 1) / 2, low = prices.indexOf(Math.min(...prices)), high = prices.lastIndexOf(Math.max(...prices));

    push(0, ["Mua một ngày, bán một ngày sau đó", "Buy one day, sell on a later day"], [`Mỗi cột là giá cổ phiếu của một ngày. Được mua <b>một lần</b> rồi bán <b>một lần</b>, ngày bán phải sau ngày mua. Lãi nhiều nhất là bao nhiêu?`, `Each bar is the stock price on one day. Buy <b>once</b>, then sell <b>once</b> on a later day. What is the most you can earn?`]);
    push(0, pair ? [`Ở đây lãi nhiều nhất là ${top}`, `Here the most is ${top}`] : ["Ở đây không có cách nào có lãi", "Here no trade makes money"], pair ? [`Mua ngày ${pair[0] + 1} giá ${prices[pair[0]]}, bán ngày ${pair[1] + 1} giá ${prices[pair[1]]}: ${prices[pair[1]]} − ${prices[pair[0]]} = <b>${top}</b>.`, `Buy on day ${pair[0] + 1} at ${prices[pair[0]]}, sell on day ${pair[1] + 1} at ${prices[pair[1]]}: ${prices[pair[1]]} − ${prices[pair[0]]} = <b>${top}</b>.`] : ["Không ngày nào có giá cao hơn một ngày trước nó. Khi đó tốt nhất là <b>không mua</b>, lãi 0.", "No day costs more than a day before it. Then it is best <b>not to buy</b>, for a profit of 0."], pair ? { buy: pair[0], sell: pair[1] } : {});

    push(1, ["Lấy giá cao nhất trừ giá thấp nhất?", "Highest price minus lowest price?"], high < low ? [`Giá thấp nhất ở ngày ${low + 1}, nhưng giá cao nhất ở ngày ${high + 1}, tức là <b>trước đó</b>. Không thể bán trước khi mua.`, `The lowest is on day ${low + 1}, but the highest is on day ${high + 1}, which is <b>earlier</b>. You cannot sell before you buy.`] : ["Ở đây ngày rẻ nhất tình cờ không nằm sau ngày đắt nhất. Nhưng nếu ngày đắt nhất <b>đến trước</b> thì cách này sai: không thể bán trước khi mua.", "Here the cheapest day happens not to come after the dearest one. If the dearest day <b>comes first</b>, this fails: you cannot sell before you buy."], { low, high, wrong: high < low });
    push(1, ["Thử mọi cặp ngày mua và bán?", "Try every buy and sell day?"], [`${n} ngày có ${pairs} cặp. Đúng, nhưng tốn <b>O(n²)</b>: 100.000 ngày có gần 5 tỉ cặp.`, `${n} day${n === 1 ? " makes" : "s make"} ${pairs} pair${pairs === 1 ? "" : "s"}. Correct, but <b>O(n²)</b>: 100,000 days make almost 5 billion.`], { arcs: true });
    push(1, ["Đổi câu hỏi", "Turn the question around"], ["Giả sử <b>bán đúng hôm nay</b>. Khi đó nên mua ngày nào? Luôn là ngày <b>rẻ nhất từ đầu tới giờ</b>. Chỉ cần nhớ một con số.", "Suppose we <b>sell today</b>. When should we have bought? Always on the <b>cheapest day so far</b>. One number is all we need to remember."]);

    let lowest = prices[0], from = 0, best = 0, kept;
    const chips = (gain) => [{ c: "g0", t: [`rẻ nhất <strong>${lowest}</strong>`, `lowest <strong>${lowest}</strong>`] }, ...(gain === undefined ? [] : [{ c: "g1", t: [`bán hôm nay lãi <strong>${gain}</strong>`, `selling today earns <strong>${gain}</strong>`] }]), { c: "g2", t: [`lãi tốt nhất <strong>${best}</strong>`, `best <strong>${best}</strong>`] }];
    push(2, ["Nhớ hai con số", "Remember two numbers"], ["<b>lowest</b>: giá rẻ nhất đã gặp. <b>best</b>: lãi tốt nhất đã thấy, ban đầu là 0 vì có thể không mua gì.", "<b>lowest</b>: the cheapest price so far. <b>best</b>: the best profit so far, 0 at first because we may buy nothing."], { buy: 0, calc: chips(), lines: [0, 1] });
    for (let i = 0; i < n; i++) {
      const p = prices[i], newLow = p < lowest;
      if (newLow) { lowest = p; from = i; }
      const gain = p - lowest, better = gain > best;
      if (better) { best = gain; kept = [from, i]; }
      const title = better ? [`Ngày ${i + 1}: kỷ lục mới, lãi ${gain}`, `Day ${i + 1}: a new best, ${gain}`] : newLow ? [`Ngày ${i + 1}: giá ${p}, rẻ nhất từ đầu`, `Day ${i + 1}: ${p} is the lowest so far`] : [`Ngày ${i + 1}: giá ${p}`, `Day ${i + 1}: the price is ${p}`];
      const text = better ? [`${p} − ${lowest} = <b>${gain}</b>, hơn mọi lần trước. Ghi lại.`, `${p} − ${lowest} = <b>${gain}</b> beats everything before. Keep it.`]
        : newLow ? ["Bán hôm nay không có lãi, nhưng từ giờ nên <b>mua ở ngày này</b>.", "Selling today earns nothing, but from now on <b>this is the day to buy</b>."]
        : i === 0 ? ["Ngày đầu tiên: chưa có ngày nào trước đó để mua, nên lãi 0.", "The first day: there is no earlier day to buy on, so the profit is 0."]
        : gain === 0 ? ["Bằng đúng giá rẻ nhất, bán hôm nay <b>không lãi</b>.", "Equal to the lowest price, so selling today <b>earns nothing</b>."]
        : [`${p} − ${lowest} = <b>${gain}</b>, không hơn ${best}. Giữ nguyên.`, `${p} − ${lowest} = <b>${gain}</b> does not beat ${best}. No change.`];
      push(2, title, text, { i, buy: from, sell: i, better, calc: chips(gain), lines: [2, 3, 4] });
    }
    if (best !== top) throw new Error("recorded run differs from trying every pair");

    const end = kept ? { buy: kept[0], sell: kept[1], better: true } : {};
    push(3, ["Xong", "Done"], kept ? [`Lãi nhiều nhất là <b>${best}</b>: mua ngày ${kept[0] + 1}, bán ngày ${kept[1] + 1}.`, `The most we can earn is <b>${best}</b>: buy on day ${kept[0] + 1}, sell on day ${kept[1] + 1}.`] : ["Không lần nào có lãi, nên đáp án là <b>0</b>.", "No day ever made money, so the answer is <b>0</b>."], { ...end, lines: [5] });
    push(3, ["Vì sao không bao giờ bán trước khi mua?", "Why do we never sell before buying?"], ["Vì lowest chỉ gồm những ngày <b>đã đi qua</b>. Đi từ trái sang phải tự bảo đảm đúng thứ tự.", "Because lowest only covers days <b>already passed</b>. Walking left to right keeps the order right by itself."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi ngày xem đúng một lần: thời gian <b>O(n)</b>. Chỉ nhớ hai con số: bộ nhớ <b>O(1)</b>.", "Each day is seen once: <b>O(n)</b> time. Only two numbers are kept: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cố định <b>điểm kết thúc</b> rồi hỏi điểm bắt đầu tốt nhất là gì. Thường chỉ cần nhớ <b>một giá trị tốt nhất tới giờ</b>.", "Fix the <b>end point</b> and ask for the best start. Often it is enough to remember <b>one best value so far</b>."], end);
    return { prices, answer: best, steps };
  },

  draw(st, g, { prices }) {
    const { W } = g, n = prices.length, pitch = Math.min(84, (W - 4) / n), c = Math.min(54, pitch - 7), base = 236, tall = 150, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    const h = (v) => Math.max(3, v / Math.max(1, ...prices) * tall), Y = (v) => base - h(v), { buy, sell, i } = st, trade = sell !== undefined && prices[sell] > prices[buy];
    prices.forEach((v, k) => {
      const isBuy = k === buy || k === st.low, isSell = k === sell && k !== buy || k === st.high && k !== st.low, col = isBuy ? "g0" : isSell ? st.better ? "g2" : st.wrong ? "red" : "g1" : "line";
      g.box("p" + k, X(k), base - h(v) / 2, c, h(v), { c: col, fill: col === "line" ? "pane" : "tint", on: k === i || isBuy || isSell, r: 4, dim: i !== undefined && k > i && .4 });
      g.text("v" + k, X(k), Y(v) - 13, String(v), { size: 17, c: col === "line" ? "ink" : col, bold: isBuy || isSell || k === i, dim: i !== undefined && k > i && .5 });
      g.text("d" + k, X(k), base + 15, W < 500 ? `${k + 1}` : [`ngày ${k + 1}`, `day ${k + 1}`], { size: 14, c: k === i ? "ink" : "soft", bold: k === i });
      if (isBuy) g.text("buy", X(k), base + 38, st.low === undefined ? ["mua", "buy"] : ["thấp", "low"], { size: 15, c: "g0", bold: true });
      else if (isSell) g.text("sell", X(k), base + 38, st.high === undefined ? ["bán", "sell"] : ["cao", "high"], { size: 15, c: col, bold: true });
    });
    g.line("ground", X(0) - pitch / 2, base + 1, X(n - 1) + pitch / 2, base + 1, { c: "line", w: 2 });
    if (buy !== undefined) {
      const far = sell === undefined ? buy : sell, y = Y(prices[buy]);
      if (far !== buy) g.line("low", X(buy) + c / 2, y, X(far) + (trade ? -c / 2 : c / 2), y, { c: "g0", w: 2, dash: true, layer: 2 });
      if (trade) {
        const up = y - Y(prices[sell]), gain = prices[sell] - prices[buy];
        g.box("gain", X(sell), y - up / 2, c - 8, Math.max(2, up - 4), { t: up > 26 ? `+${gain}` : "", size: Math.min(18, c * .4), c: st.better ? "g2" : "g1", fill: "solid", r: 3 });
      }
    }
    if (st.arcs) for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) g.line(`a${a}-${b}`, X(a), 52, X(b), 52, { bend: Math.min(24, 3 + (b - a) * 4), c: a ? "soft" : "red", w: a ? 1 : 2 });
    g.text("floor", 0, base + 42, "");
  },
};
