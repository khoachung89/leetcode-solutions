const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 594, Longest Harmonious Subsequence. Values are counted, and each count is added to that of the value one larger. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a frequency counting visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 2, 5, 2, 3, 7]] },
    four: { name: ["Bốn số liền nhau", "Four in a row"], input: [[1, 2, 3, 4]] },
    none: { name: ["Không có", "There is none"], input: [[1, 1, 1, 1]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 6) }, () => 1 + Math.floor(Math.random() * 7))]; },
  code: [
    "count = Counter(nums)",
    "best = 0",
    "for x in count:",
    "    if x + 1 in count:",
    "        best = max(best, count[x] + count[x + 1])",
    "return best",
  ],

  record([nums]) {
    const show = (v) => String(v).replace("-", "−"), steps = [];
    // Reference answer: for every number, collect it and those exactly one larger.
    const plain = Math.max(0, ...nums.map((x) => { const pick = nums.filter((y) => y === x || y === x + 1); return pick.includes(x + 1) ? pick.length : 0; }));
    const keys = [], count = {};
    nums.forEach((v) => { if (!(v in count)) { count[v] = 0; keys.push(v); } count[v]++; });
    const sorted = [...keys].sort((a, b) => a - b), n = nums.length;
    let best = 0, top;
    const goal = keys.find((x) => x + 1 in count && count[x] + count[x + 1] === plain);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), bar = () => [{ c: "g2", t: [`dài nhất <strong>${best}</strong>`, `longest <strong>${best}</strong>`] }];

    push(0, ["Dãy con hài hòa dài nhất", "The longest harmonious subsequence"], ["Chọn các số sao cho <b>số lớn nhất hơn số nhỏ nhất đúng 1</b>. Được bỏ bớt số, không cần liền nhau.", "Choose numbers so that <b>the largest exceeds the smallest by exactly 1</b>. Numbers may be skipped."]);
    push(0, [`Ở đây dài ${plain}`, `Here the length is ${plain}`], plain ? [`Mọi số ${show(goal)} và mọi số ${show(goal + 1)}.`, `Every ${show(goal)} and every ${show(goal + 1)}.`] : ["Không có hai giá trị nào hơn kém nhau 1.", "No two values differ by 1."], { pair: plain ? goal : undefined, good: true });
    push(1, ["Thử mọi dãy con?", "Try every subsequence?"], [`${n} số có <b>${2 ** n}</b> dãy con. Mỗi số thêm vào lại gấp đôi.`.replace(/\d{5,}/, (d) => Number(d).toLocaleString("de-DE")), `${n} numbers have <b>${2 ** n}</b> subsequences, doubling with each one more.`.replace(/\d{5,}/, (d) => Number(d).toLocaleString("en-US"))]);
    push(1, ["Chỉ có hai giá trị: x và x + 1", "Only two values: x and x + 1"], ["Và nên lấy <b>tất cả</b> các số bằng x hoặc x + 1. Thứ tự không ảnh hưởng, nên <b>chỉ cần đếm</b>.", "And we should take <b>all</b> copies of both. Order does not matter, so <b>counting is enough</b>."]);

    push(2, ["Đếm mỗi giá trị", "Count each value"], keys.length > 8 ? [`Có ${keys.length} giá trị khác nhau.`, `There are ${keys.length} different values.`] : [sorted.map((v) => `${show(v)}: ${count[v]} lần`).join(", ") + ".", sorted.map((v) => `${show(v)}: ${count[v]}×`).join(", ") + "."], { bars: true, calc: bar(), lines: [0, 1] });
    for (const x of keys) {
      if (!(x + 1 in count)) { push(2, [`x = ${show(x)}: không có ${show(x + 1)}`, `x = ${show(x)}: there is no ${show(x + 1)}`], ["Chỉ một giá trị thì chênh lệch là 0, <b>không tính</b>.", "With one value the gap is 0, which <b>does not count</b>."], { bars: true, pair: x, lone: true, calc: bar(), lines: [2, 3] }); continue; }
      const sum = count[x] + count[x + 1], better = sum > best, was = best;
      if (better) { best = sum; top = x; }
      push(2, [`x = ${show(x)}: ${count[x]} + ${count[x + 1]} = ${sum}`, `x = ${show(x)}: ${count[x]} + ${count[x + 1]} = ${sum}`], better ? ["<b>Dài nhất tới giờ</b>.", "<b>The longest so far</b>."] : [`Không hơn ${was}.`, `Not more than ${was}.`], { bars: true, pair: x, good: better, calc: bar(), lines: [2, 3, 4] });
    }
    if (best !== plain) throw new Error("recorded run differs from collecting by hand");

    const end = { pair: top, good: true, bars: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Đếm một lượt, duyệt bảng một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "One pass to count, one over the table: <b>O(n)</b> time, <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dãy con mà điều kiện <b>chỉ dựa vào giá trị</b> thì thứ tự là thừa. Hãy nghĩ tới <b>bảng đếm</b>.", "When a subsequence rule depends <b>only on values</b>, order is noise. Think of <b>a table of counts</b>."], end);
    return { nums, sorted, count, answer: best, steps };
  },

  draw(st, g, { nums, sorted, count }) {
    const { W } = g, n = nums.length, show = (v) => String(v).replace("-", "−"), hit = (v) => st.pair !== undefined && (v === st.pair || v === st.pair + 1 && !st.lone), tone = st.lone ? "red" : st.good ? "g2" : "g1", cols = Math.min(n, W < 500 ? 10 : 16), p = Math.min(54, (W - 10) / Math.max(cols, 5)), rows = Math.ceil(n / cols), fit = (t, w, m) => Math.min(m, (w - 4) / t.length * 1.7);
    nums.forEach((v, i) => { const t = show(v), on = hit(v); g.box("n" + i, W / 2 + (i % cols - (cols - 1) / 2) * p, 32 + Math.floor(i / cols) * p, p - 6, p - 6, { t, size: fit(t, p - 6, 21), c: on ? tone : "g0", fill: on ? "tint" : "pane", dim: st.pair !== undefined && !on && .4 }); });
    // Bars in rising order, so x and x + 1 stand side by side.
    const top = 32 + rows * p + 24, most = Math.max(...Object.values(count)), u = Math.min(26, 110 / most), base = top + most * u, q = Math.min(62, (W - 10) / Math.max(sorted.length, 4));
    if (st.bars) sorted.forEach((v, k) => { const x = W / 2 + (k - (sorted.length - 1) / 2) * q, on = hit(v), h = count[v] * u, t = show(v); g.box("b" + k, x, base - h / 2, q * .6, h, { t: "", c: on ? tone : "g0", fill: on ? "solid" : "tint", r: 5, dim: st.pair !== undefined && !on && .4 }); g.text("c" + k, x, base - h - 12, String(count[v]), { size: 16, bold: true, c: on ? tone : "soft" }); g.text("v" + k, x, base + 16, t, { size: fit(t, q, 18), bold: true, c: on ? tone : "ink" }); });
    g.text("floor", 0, base + 34, "");
  },
};
