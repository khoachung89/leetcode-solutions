const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 53, Maximum Subarray. A run stretches over the array one number at a time, is dropped and restarted when its sum turns negative, and the best run so far is kept below it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a Kadane's algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]] },
    minus: { name: ["Toàn số âm", "All negative"], input: [[-4, -2, -5, -1, -3]] },
    long: { name: ["Lấy cả mảng", "Take everything"], input: [[5, 4, -1, 7, 8]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 5) }, () => Math.floor(Math.random() * 14) - 7)]; },
  code: [
    "best = current = nums[0]",
    "for x in nums[1:]:",
    ["    # kéo tiếp dãy cũ, hoặc làm lại từ x", "    # extend the run, or start again at x"],
    "    current = max(x, current + x)",
    "    best = max(best, current)",
    "return best",
  ],

  record([nums]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v), num = (v, k) => v.toLocaleString(k ? "en" : "vi"), s = (x) => x === 1 ? "" : "s";
    let brute = -Infinity;
    for (let a = 0; a < n; a++) for (let b = a, t = 0; b < n; b++) { t += nums[b]; brute = Math.max(brute, t); }
    // The run in full, for the first scene: current sums, where each starts, and the best range.
    let current = nums[0], start = 0, best = nums[0], range = [0, 0];
    const cur = [current], starts = [0], bests = [best], ranges = [range];
    for (let i = 1; i < n; i++) {
      if (current < 0) start = i;
      current = Math.max(nums[i], current + nums[i]);
      if (current > best) { best = current; range = [start, i]; }
      cur.push(current); starts.push(start); bests.push(best); ranges.push(range);
    }
    if (best !== brute) throw new Error("differs from trying every run");
    const [a, b] = range, piece = nums.slice(a, b + 1), sum = piece.map((v, k) => k ? par(v) : show(v)).join(" + ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, upto: -1, ...extra });

    push(0, ["Đoạn liền nhau có tổng lớn nhất", "The run with the largest sum"], [`Chọn một đoạn gồm các số <b>đứng cạnh nhau</b>, ít nhất một số, sao cho tổng lớn nhất.`, `Choose a run of <b>neighbouring</b> numbers, at least one of them, with the largest possible sum.`]);
    push(0, [`Ở đây tổng lớn nhất là ${show(best)}`, `Here the largest sum is ${show(best)}`], piece.length > 1 ? [`${piece.length <= 9 ? `${sum} = ` : ""}<b>${show(best)}</b>. ${piece.some((v) => v < 0) ? "Đoạn tốt nhất vẫn có thể chứa số âm." : "Không đoạn nào khác cho tổng lớn hơn."}`, `${piece.length <= 9 ? `${sum} = ` : ""}<b>${show(best)}</b>. ${piece.some((v) => v < 0) ? "The best run may still contain a negative number." : "No other run gives more."}`] : [`Chỉ một số <b>${show(best)}</b> là đã tốt nhất.`, `The single number <b>${show(best)}</b> is already the best.`], { goal: range });

    const runs = n * (n + 1) / 2;
    push(1, ["Thử mọi đoạn?", "Try every run?"], [`Từ mỗi điểm bắt đầu, kéo dần tới cuối mảng: <b>${num(runs, 0)}</b> đoạn. Với 100.000 số là khoảng <b>5 tỉ</b> đoạn.`, `From each start, stretch to the end of the array: <b>${num(runs, 1)}</b> run${s(runs)}. For 100,000 numbers that is about <b>5 billion</b>.`], { fan: true });
    push(1, ["Bẫy: bắt đầu best từ 0", "Trap: starting best at 0"], best < 0 ? [`Mọi số ở đây đều âm. best = 0 sẽ trả về <b>0</b>, nhưng không đoạn nào có tổng 0. Đáp án đúng là <b>${show(best)}</b>.`, `Every number here is negative. With best = 0 we would return <b>0</b>, a sum no run has. The right answer is <b>${show(best)}</b>.`] : ["Ở đây không sao, nhưng nếu mọi số đều âm, code sẽ trả về <b>0</b> dù không đoạn nào có tổng đó. Vì vậy phải bắt đầu từ <b>nums[0]</b>.", "Harmless here, but if all numbers were negative the code would return <b>0</b>, a sum no run has. So start from <b>nums[0]</b>."], { zero: true });

    push(2, ["Hỏi một câu nhỏ hơn", "Ask a smaller question"], ["Đoạn tốt nhất <b>kết thúc đúng tại i</b> là gì? Chỉ có hai khả năng: kéo tiếp đoạn tốt nhất kết thúc tại i − 1, hoặc <b>bắt đầu lại</b> từ nums[i].", "What is the best run that <b>ends exactly at i</b>? Only two options: extend the best run ending at i − 1, or <b>start again</b> at nums[i]."], { lines: [2, 3], ask: n > 1 ? Math.min(5, n - 1) : undefined });
    const chips = (i, more = []) => [...more, { c: "g0", t: `current = <strong>${show(cur[i])}</strong>` }, { c: "g2", t: `best = <strong>${show(bests[i])}</strong>` }];
    push(2, [`Bắt đầu với ${show(nums[0])}`, `Start with ${show(nums[0])}`], ["Đoạn duy nhất kết thúc ở vị trí 0 là chính nó. current và best đều lấy giá trị này.", "The only run ending at position 0 is that number itself. Both current and best take its value."], { upto: 0, calc: chips(0), lines: [0] });
    for (let i = 1; i < n; i++) {
      const x = nums[i], before = cur[i - 1], drop = before < 0, record = bests[i] > bests[i - 1];
      const news = record ? [` Kỷ lục mới: best = <b>${show(bests[i])}</b>.`, ` A new record: best = <b>${show(bests[i])}</b>.`] : ["", ""];
      push(2, drop ? [`${show(x)}: bỏ đoạn cũ, làm lại`, `${show(x)}: drop the old run, start again`] : [`${show(x)}: kéo tiếp`, `${show(x)}: extend`], drop
        ? [`Tổng mang theo là ${show(before)}, <b>số âm chỉ kéo tụt xuống</b>. Bỏ nó, bắt đầu lại từ ${show(x)}.${news[0]}`, `The carried sum is ${show(before)}, and <b>a negative sum only hurts</b>. Drop it and start again at ${show(x)}.${news[1]}`]
        : [before ? `Tổng mang theo là ${show(before)}, dương nên <b>có lợi</b>: ${show(before)} + ${par(x)} = ${show(cur[i])}.${news[0]}` : `Tổng mang theo là 0, giữ hay bỏ đều như nhau: current = ${show(cur[i])}.${news[0]}`, before ? `The carried sum is ${show(before)}, positive, so it <b>helps</b>: ${show(before)} + ${par(x)} = ${show(cur[i])}.${news[1]}` : `The carried sum is 0, so keeping it changes nothing: current = ${show(cur[i])}.${news[1]}`],
        { upto: i, drop: drop ? [starts[i - 1], i - 1] : undefined, record, calc: chips(i), lines: record ? [1, 2, 3, 4] : [1, 2, 3] });
    }
    push(3, [`Xong: ${show(best)}`, `Done: ${show(best)}`], [`Đoạn tốt nhất toàn mảng phải kết thúc ở đâu đó, nên nó là <b>cột cao nhất</b> trong các current: <b>${show(best)}</b>.`, `The best run overall has to end somewhere, so it is the <b>highest bar</b> among the current values: <b>${show(best)}</b>.`], { upto: n - 1, done: true, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số xem đúng một lần: thời gian <b>O(n)</b>. Chỉ nhớ hai số current và best: bộ nhớ thêm <b>O(1)</b>.", "Each number is seen once: <b>O(n)</b> time. Only current and best are kept: <b>O(1)</b> extra memory."], { upto: n - 1, done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thuật toán Kadane là quy hoạch động: đáp án cho “kết thúc tại i” chỉ cần đáp án tại i − 1. <b>Tổng âm thì bỏ, đừng mang theo.</b>", "Kadane's algorithm is dynamic programming: the answer for \"ends at i\" needs only the answer at i − 1. <b>Never carry a negative sum.</b>"], { upto: n - 1, done: true });
    return { nums, cur, starts, bests, ranges, answer: best, steps };
  },

  draw(st, g, { nums, cur, starts, bests, ranges }) {
    const { W } = g, n = nums.length, phone = W < 500, show = (v) => String(v).replace("-", "−"), pitch = Math.min(phone ? 60 : 96, (W - 4) / n), c = Math.min(phone ? 44 : 54, pitch - 5), X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    const y = 32, i = st.upto, last = i >= 0 ? ranges[i] : st.goal, bandY = y + c / 2 + 44, bandH = phone ? 24 : 28, gap = bandH + 8;
    nums.forEach((v, k) => {
      const inRun = i >= 0 && !st.done && k >= starts[i] && k <= i, inBest = (st.done || st.goal) && k >= last[0] && k <= last[1], hot = k === i && !st.done || k === st.ask, gone = st.drop && k >= st.drop[0] && k <= st.drop[1];
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: Math.min(24, c * .5), bold: inRun || inBest, c: hot ? "red" : inBest ? "g2" : inRun ? "g0" : gone ? "red" : "line", fill: inRun || inBest ? "tint" : "pane", dash: gone, on: hot || inBest });
      g.text("ix" + k, X(k), y + c / 2 + 14, `${k}`, { size: 14, c: hot ? "red" : "soft", bold: hot });
    });
    const band = (key, [a, b], yy, o) => g.box(key, (X(a) + X(b)) / 2, yy, X(b) - X(a) + pitch - 6, bandH, { size: 16, bold: true, r: 7, ...o });
    if (st.goal) { band("best", st.goal, bandY, { t: show(st.goal ? nums.slice(st.goal[0], st.goal[1] + 1).reduce((a, b) => a + b) : 0), c: "g2", fill: "tint" }); }
    if (st.fan) nums.forEach((_, k) => {
      const yy = bandY - 8 + k * (phone ? 19 : 22);
      g.line("f" + k, X(k), yy, X(n - 1) + c / 2, yy, { c: "red", w: 2.5, arrow: true });
      g.box("fd" + k, X(k), yy, 9, 9, { c: "red", fill: "solid", r: 5 });
      if (k || !phone) g.text("ft" + k, X(k) - 12, yy, [`${n - k} đoạn`, `${n - k} run${n - k === 1 ? "" : "s"}`], { a: "end", size: 14 });
    });
    if (st.ask !== undefined) {
      const at = st.ask, say = (key, yy, words, color) => g.text(key, Math.max(phone ? 118 : 160, Math.min(W - (phone ? 118 : 160), X(at))), yy, words, { size: phone ? 15 : 17, c: color, bold: true });
      band("a1", [starts[at - 1], at - 1], bandY + 6, { t: show(cur[at - 1]), c: "g0", fill: "tint" });
      band("a2", [at, at], bandY + 6, { t: `+ ${nums[at] < 0 ? `(${show(nums[at])})` : nums[at]}`, c: "red", fill: "tint", on: true, size: phone ? 13 : 16 });
      say("s1", bandY + 36, [`1. kéo tiếp đoạn kết thúc tại ${at - 1}`, `1. extend the run ending at ${at - 1}`], "g0");
      band("a3", [at, at], bandY + 92, { t: show(nums[at]), c: "red", fill: "tint", on: true });
      say("s2", bandY + 122, [`2. bắt đầu lại, chỉ lấy ô ${at}`, `2. start again with cell ${at} only`], "red");
    }
    if (st.zero) {
      const cy = bandY + 40, dx = phone ? 84 : 130;
      [["best = 0", "red", ["✗ sai khi toàn số âm", "✗ wrong if all negative"]], ["best = nums[0]", "g2", ["✓ luôn đúng", "✓ always right"]]].forEach(([words, color, why], q) => {
        const x = W / 2 + (q ? dx : -dx);
        g.box("z" + q, x, cy, phone ? 146 : 200, 48, { t: words, size: phone ? 17 : 20, bold: true, c: color, fill: "tint", dash: !q });
        g.text("zt" + q, x, cy + 42, why, { size: phone ? 14 : 16, c: color, bold: true });
      });
    }
    if (i >= 0) {
      if (st.drop) band("old", st.drop, bandY, { t: phone && st.drop[0] === st.drop[1] ? show(cur[i - 1]) : `${show(cur[i - 1])} ✗`, c: "red", dash: true, fill: "none", ink: "red" });
      if (!st.done) band("cur", [starts[i], i], bandY, { t: show(cur[i]), c: "g0", fill: "tint", on: true });
      band("best", last, bandY + (st.done ? 0 : gap), { t: show(bests[i]), c: "g2", fill: "tint", on: st.record || st.done, pop: false });
      // The current sum at every position, as bars above and below zero.
      const top = bandY + gap + bandH / 2 + 46, H = phone ? 84 : 100, hi = Math.max(0, ...cur), lo = Math.min(0, ...cur), u = H / Math.max(1, hi - lo), zero = top + hi * u;
      g.text("ct", W / 2, top - 30, ["giá trị current ở từng vị trí", "the value of current at each position"], { size: 15 });
      g.line("zero", X(0) - pitch / 2, zero, X(n - 1) + pitch / 2, zero, { c: "soft", w: 1.5 });
      for (let k = 0; k <= i; k++) {
        const h = Math.max(2, Math.abs(cur[k]) * u), up = cur[k] >= 0, win = k === last[1], now = k === i && !st.done;
        g.box("h" + k, X(k), zero + (up ? -h / 2 : h / 2), Math.min(40, pitch - 9), h, { c: win ? "g2" : "g0", fill: win ? "solid" : "tint", r: 2, on: now });
        g.text("hv" + k, X(k), zero + (up ? -h - 11 : h + 11), show(cur[k]), { size: 14, bold: now || win, c: win ? "g2" : "ink" });
      }
      const ly = top + H + 34, lx = Math.max(8, W / 2 - 160);
      [["g0", ["current: đoạn tốt nhất kết thúc tại i", "current: best run that ends at i"]], ["g2", ["best: đoạn tốt nhất tới lúc này", "best: best run so far"]]].forEach(([color, words], q) => {
        g.box("lg" + q, lx, ly + q * 23, 14, 14, { c: color, fill: q ? "solid" : "tint", r: 3 });
        g.text("lt" + q, lx + 14, ly + q * 23, words, { a: "start", size: 15 });
      });
    }
    g.text("floor", 0, bandY + gap + bandH / 2 + 46 + (phone ? 84 : 100) + 57, "");
  },
};
