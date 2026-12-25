const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 674, Longest Continuous Increasing Subsequence. A run grows while the numbers rise and starts again when they do not. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a streak counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 5, 4, 7]] },
    flat: { name: ["Có số bằng nhau", "With equal numbers"], input: [[1, 2, 2, 3, 4, 5, 1]] },
    down: { name: ["Giảm dần", "Falling"], input: [[5, 4, 3, 2, 1]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 6) }, () => 1 + Math.floor(Math.random() * 12))]; },
  code: [
    "best = run = 0",
    "for i, x in enumerate(nums):",
    "    if i > 0 and nums[i - 1] < x: run += 1",
    "    else: run = 1",
    "    best = max(best, run)",
    "return best",
  ],

  record([nums]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−");
    // Reference answer: test every stretch.
    let plain = 0, spot = 0;
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) if (nums.slice(i, j + 1).every((v, k, a) => !k || a[k - 1] < v) && j - i + 1 > plain) { plain = j - i + 1; spot = i; }
    let run = 0, best = 0, at = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), bar = () => [{ c: "g0", t: [`chuỗi đang tăng <strong>${run}</strong>`, `current run <strong>${run}</strong>`] }, { c: "g2", t: [`dài nhất <strong>${best}</strong>`, `longest <strong>${best}</strong>`] }];

    push(0, ["Đoạn tăng dài nhất", "The longest rising stretch"], ["Các số phải <b>đứng liền nhau</b> và <b>tăng thật sự</b>: bằng nhau không tính.", "The numbers must <b>stand side by side</b> and <b>truly rise</b>: equal does not count."]);
    push(0, [`Ở đây dài ${plain}`, `Here the length is ${plain}`], [`Đoạn <b>${nums.slice(spot, spot + plain).map(show).join(", ")}</b>.`, `The stretch <b>${nums.slice(spot, spot + plain).map(show).join(", ")}</b>.`], { from: spot, to: spot + plain - 1, good: true });
    push(1, ["Từ mỗi vị trí, đi tới khi hết tăng?", "From each place, walk while it rises?"], ["Mảng tăng dần thì các đoạn bị đi lại nhiều lần: <b>O(n²)</b>.", "On a rising array the same ground is covered again and again: <b>O(n²)</b>."]);
    push(1, ["Mỗi số chỉ có hai khả năng", "Each number has two options"], ["Lớn hơn số ngay trước: <b>nối dài</b> đoạn đang có. Không lớn hơn: <b>bắt đầu đoạn mới</b> từ nó.", "Larger than the one before: <b>extend</b> the run. Otherwise: <b>start a new run</b> here."]);

    push(2, ["Chưa đọc số nào", "Nothing read yet"], ["Hai bộ đếm đều bằng 0.", "Both counters are 0."], { calc: bar(), lines: [0] });
    nums.forEach((x, i) => {
      const up = i > 0 && nums[i - 1] < x, was = run;
      run = up ? run + 1 : 1;
      const better = run > best;
      if (better) { best = run; at = i - run + 1; }
      const [vi, en] = !i ? ["Số đầu tiên mở đoạn mới.", "The first number opens a run."] : up ? [`${show(nums[i - 1])} &lt; ${show(x)}: nối dài.`, `${show(nums[i - 1])} &lt; ${show(x)}: extend.`] : [`${show(nums[i - 1])} ${nums[i - 1] === x ? "=" : "&gt;"} ${show(x)}: đứt. Đoạn cũ dài ${was}, bắt đầu lại từ 1.`, `${show(nums[i - 1])} ${nums[i - 1] === x ? "=" : "&gt;"} ${show(x)}: broken. The old run was ${was}; start again at 1.`];
      push(2, [`Số ${show(x)}: đoạn dài ${run}`, `Number ${show(x)}: run of ${run}`], [`${vi}${better && i ? " <b>Dài nhất tới giờ</b>." : ""}`, `${en}${better && i ? " <b>The longest so far</b>." : ""}`], { i, from: i - run + 1, to: i, good: better, cut: i > 0 && !up, calc: bar(), lines: up ? [1, 2, 4] : [1, 3, 4] });
    });
    if (best !== plain) throw new Error("recorded run differs from testing every stretch");

    const end = { from: at, to: at + best - 1, good: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Hai biến: bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. Two variables: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cập nhật <b>dài nhất</b> ở mọi bước, đừng đợi tới khi đoạn đứt: đoạn cuối có thể <b>không bao giờ đứt</b>.", "Update the <b>longest</b> at every step, not only when a run breaks: the last one may <b>never break</b>."], end);
    return { nums, answer: best, steps };
  },

  draw(st, g, { nums }) {
    // Bars by rank, so huge gaps between values still look tidy.
    const { W } = g, n = nums.length, ranks = [...new Set(nums)].sort((a, b) => a - b), p = Math.min(66, (W - 10) / Math.max(n, 5)), w = p - Math.min(10, p * .2), u = Math.min(26, 130 / ranks.length), base = 30 + 26 + ranks.length * u, X = (i) => W / 2 + (i - (n - 1) / 2) * p, show = (v) => String(v).replace("-", "−"), tone = st.good ? "g2" : "g0", on = (i) => st.from !== undefined && i >= st.from && i <= st.to;
    nums.forEach((v, i) => {
      const h = 26 + ranks.indexOf(v) * u, t = show(v), now = st.i === i;
      g.box("b" + i, X(i), base - h / 2, w, h, { t: "", c: on(i) ? tone : "soft", fill: on(i) ? "tint" : "pane", on: now, r: 6, dim: (st.i < i || st.from !== undefined && !on(i)) && .5 });
      g.text("v" + i, X(i), base + 18, t, { size: Math.min(20, (p - 4) / t.length * 1.7), bold: true, c: on(i) ? tone : "ink", dim: st.i < i && .5 });
    });
    if (st.cut) g.line("cut", X(st.i) - p / 2, 14, X(st.i) - p / 2, base + 26, { c: "red", w: 3, dash: true, layer: 2 });
    if (st.from !== undefined) g.line("run", X(st.from) - w / 2, base + 38, X(st.to) + w / 2, base + 38, { c: tone, w: 5 });
    g.text("floor", 0, base + 52, "");
  },
};
