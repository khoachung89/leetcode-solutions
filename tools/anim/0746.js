const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 746, Min Cost Climbing Stairs. The cheapest way to each step comes from one of the two steps below it. Viewers play, pause, step or scrub, switch language, change speed and try random stairs. It reads like a dynamic programming visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]] },
    small: { name: ["Ba bậc", "Three steps"], input: [[10, 15, 20]] },
    greedy: { name: ["Tham lam bị lừa", "Where greed fails"], input: [[0, 1, 2, 2]] },
  },
  random() { return [Array.from({ length: 3 + Math.floor(Math.random() * 6) }, () => Math.floor(Math.random() * 20))]; },
  code: [
    "a, b = 0, 0",
    "for i in range(2, len(cost) + 1):",
    "    a, b = b, min(b + cost[i - 1], a + cost[i - 2])",
    "return b",
  ],

  record([cost]) {
    const n = cost.length, steps = [], dp = [0, 0], from = {};
    // Reference answer: recursion from the start, remembering results.
    const memo = {}, rest = (i) => i >= n ? 0 : memo[i] ??= cost[i] + Math.min(rest(i + 1), rest(i + 2)), plain = Math.min(rest(0), rest(1));
    // Greed: always go to the cheaper of the next two steps.
    let g0 = cost[0] <= cost[1] ? 0 : 1, greed = 0;
    while (g0 < n) { greed += cost[g0]; g0 = g0 + 2 >= n ? n : cost[g0 + 1] <= cost[g0 + 2] ? g0 + 1 : g0 + 2; }
    let upto = -1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, upto, ...extra });
    for (let i = 2; i <= n; i++) { const one = dp[i - 1] + cost[i - 1], two = dp[i - 2] + cost[i - 2]; from[i] = one <= two ? i - 1 : i - 2; dp[i] = Math.min(one, two); }
    const path = [n];
    while (from[path[0]] !== undefined) path.unshift(from[path[0]]);

    push(0, ["Leo tới đỉnh sao cho rẻ nhất", "Reach the top as cheaply as possible"], ["Đứng ở bậc nào thì trả tiền bậc đó để <b>bước 1 hoặc 2 bậc</b>. Được bắt đầu ở bậc 0 hoặc bậc 1. Đỉnh nằm <b>sau bậc cuối</b>.", "Pay a step's price to climb <b>1 or 2 steps</b> from it. Start on step 0 or step 1. The top lies <b>beyond the last step</b>."]);
    push(0, [`Ở đây rẻ nhất là ${plain}`, `Here the cheapest is ${plain}`], [`Trả tiền ở các bậc ${path.slice(0, -1).join(", ")}.`, `Pay on step${path.length === 2 ? "" : "s"} ${path.slice(0, -1).join(", ")}.`], { path });
    push(1, ["Luôn bước sang bậc rẻ hơn?", "Always move to the cheaper step?"], greed > plain ? [`Ở đây tốn ${greed}, <b>đắt hơn</b> ${plain}. Rẻ trước mắt có thể đắt về sau.`, `Here that costs ${greed}, <b>more than</b> ${plain}. Cheap now can be costly later.`] : [`Ở đây tình cờ cũng được ${greed}, nhưng <b>không phải luôn đúng</b>: với [0, 1, 2, 2] nó tốn 3 thay vì 2.`, `Here it happens to give ${greed}, but <b>not always</b>: on [0, 1, 2, 2] it costs 3 instead of 2.`]);
    push(1, ["Chỉ có hai đường tới mỗi bậc", "Each step is reached in two ways"], ["Tới bậc i từ <b>bậc i − 1</b> hoặc <b>bậc i − 2</b>. Biết giá rẻ nhất của hai bậc đó là biết giá của bậc i.", "Step i is reached from <b>step i − 1</b> or <b>step i − 2</b>. Knowing the cheapest cost of those two gives step i."]);

    upto = 1;
    push(2, ["Bậc 0 và bậc 1: tốn 0", "Steps 0 and 1 cost 0"], ["Được đứng sẵn ở đó, chưa trả gì.", "We may start there, nothing paid yet."], { lines: [0] });
    for (let i = 2; i <= n; i++) {
      const one = dp[i - 1] + cost[i - 1], two = dp[i - 2] + cost[i - 2], name = i === n ? ["Đỉnh", "The top"] : [`Bậc ${i}`, `Step ${i}`];
      upto = i;
      push(2, [`${name[0]}: rẻ nhất ${dp[i]}`, `${name[1]}: cheapest ${dp[i]}`], [`Từ bậc ${i - 1}: ${dp[i - 1]} + ${cost[i - 1]} = ${one}. Từ bậc ${i - 2}: ${dp[i - 2]} + ${cost[i - 2]} = ${two}. Lấy <b>${dp[i]}</b>.`, `From step ${i - 1}: ${dp[i - 1]} + ${cost[i - 1]} = ${one}. From step ${i - 2}: ${dp[i - 2]} + ${cost[i - 2]} = ${two}. Take <b>${dp[i]}</b>.`], { i, pick: from[i], lines: [1, 2] });
    }
    if (dp[n] !== plain) throw new Error("recorded run differs from recursion");

    push(3, ["Xong", "Done"], [`Trả về <b>${dp[n]}</b>.`, `Return <b>${dp[n]}</b>.`], { path, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bậc một lần: thời gian <b>O(n)</b>. Chỉ nhớ hai giá gần nhất: bộ nhớ <b>O(1)</b>.", "Each step once: <b>O(n)</b> time. Only the last two costs are kept: <b>O(1)</b> memory."], { path });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hãy định nghĩa rõ: “giá để <b>đứng ở</b> bậc i, chưa trả tiền bậc i”. Đích là <b>n</b>, không phải n − 1. Bài 70 là bản đếm số cách.", "Define it clearly: “the cost to <b>stand on</b> step i, before paying for it”. The goal is <b>n</b>, not n − 1. 70 counts the ways instead."], { path });
    return { cost, dp, answer: dp[n], steps };
  },

  draw(st, g, { cost, dp }) {
    const { W } = g, n = cost.length, p = Math.min(66, (W - 12) / Math.max(n + 1, 4)), w = p - Math.min(5, p * .1), rise = Math.min(16, 130 / n), X = (i) => W / 2 + (i - n / 2) * p, base = 96 + n * rise + 46, top = (i) => base - 40 - i * rise, fit = (t, m) => Math.min(m, (w - 4) / String(t).length * 1.7), used = (i) => st.path?.includes(i);
    for (let i = 0; i <= n; i++) {
      const goal = i === n, now = st.i === i, h = base - top(i), src = st.i !== undefined && (i === st.i - 1 || i === st.i - 2);
      g.box("s" + i, X(i), top(i) + h / 2, w, h, { t: "", c: used(i) ? "g2" : now ? "g2" : src ? "g1" : goal ? "g3" : "g0", fill: used(i) || now || src ? "tint" : "pane", on: now, r: 6, layer: 0 });
      g.text("c" + i, X(i), base - 18, goal ? "★" : String(cost[i]), { size: goal ? Math.min(22, w * .7) : fit(cost[i], 18), bold: true, c: used(i) ? "g2" : goal ? "g3" : "ink", layer: 2 });
      g.text("n" + i, X(i), base + 15, goal ? ["đỉnh", "top"] : String(i), { size: Math.min(14, p * .38), c: "soft" });
      if (i <= st.upto) g.text("d" + i, X(i), top(i) - 14, String(dp[i]), { size: fit(dp[i], 19), bold: true, c: now ? "g2" : "g1", layer: 2 });
    }
    // Two ways in; the chosen one is bold.
    if (st.i !== undefined) [st.i - 1, st.i - 2].forEach((j) => g.line("a" + (st.i - j), X(j), top(j) - 30, X(st.i), top(st.i) - 30, { bend: st.i - j === 2 ? 28 : 10, arrow: true, c: st.pick === j ? "g2" : "soft", w: st.pick === j ? 4 : 2, dash: st.pick !== j }));
    if (st.path) st.path.slice(1).forEach((i, k) => { const j = st.path[k]; g.line(`p${i}`, X(j), top(j) - (st.upto < 0 ? 10 : 30), X(i), top(i) - (st.upto < 0 ? 10 : 30), { bend: i - j === 2 ? 22 : 10, arrow: true, c: "g2", w: 3 }); });
    g.text("floor", 0, base + 30, "");
  },
};
