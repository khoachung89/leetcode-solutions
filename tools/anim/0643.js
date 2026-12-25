const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 643, Maximum Average Subarray I. A window of fixed length slides along, adding one number and dropping one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sliding window visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 12, -5, -6, 50, 3], 4] },
    two: { name: ["Toàn số âm", "All negative"], input: [[-3, -1, -2, -4], 2] },
    all: { name: ["k bằng cả mảng", "k is the whole array"], input: [[4, 0, 4, 3, 3], 5] },
  },
  random() { const n = 5 + Math.floor(Math.random() * 6); return [Array.from({ length: n }, () => Math.floor(Math.random() * 30) - 9), 2 + Math.floor(Math.random() * 3)]; },
  code: [
    "window = best = sum(nums[:k])",
    "for i in range(k, len(nums)):",
    "    window += nums[i] - nums[i - k]",
    "    best = max(best, window)",
    "return best / k",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v), dec = (v) => { const t = show(Math.round(v * 100) / 100); return [t.replace(".", ","), t]; };
    // Reference answer: add up every window from scratch.
    let plain = -Infinity;
    for (let i = 0; i + k <= n; i++) plain = Math.max(plain, nums.slice(i, i + k).reduce((a, b) => a + b, 0) / k);
    const [pv, pe] = dec(plain);
    let sum = nums.slice(0, k).reduce((a, b) => a + b, 0), best = sum, at = 0;
    const first = nums.map((_, i) => i).find((i) => i + k <= n && nums.slice(i, i + k).reduce((a, b) => a + b, 0) / k === plain);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), bar = () => [{ c: "g0", t: [`tổng cửa sổ <strong>${show(sum)}</strong>`, `window sum <strong>${show(sum)}</strong>`] }, { c: "g2", t: [`lớn nhất <strong>${show(best)}</strong>`, `largest <strong>${show(best)}</strong>`] }];

    push(0, [`${k} số liền nhau có trung bình lớn nhất`, `${k} numbers in a row, largest average`], [`Tìm đoạn <b>đúng ${k} số liền nhau</b> có trung bình cộng lớn nhất.`, `Find the stretch of <b>exactly ${k} numbers in a row</b> with the largest average.`]);
    push(0, [`Ở đây là ${pv}`, `Here it is ${pe}`], [`Tổng ${show(nums.slice(first, first + k).reduce((a, b) => a + b, 0))}, chia ${k}.`, `The sum ${show(nums.slice(first, first + k).reduce((a, b) => a + b, 0))}, divided by ${k}.`], { from: first, good: true });
    push(1, ["Cộng lại từ đầu cho mỗi đoạn?", "Add up every stretch afresh?"], [`Có ${n - k + 1} đoạn, mỗi đoạn cộng ${k} số: <b>O(n · k)</b>. Hai đoạn cạnh nhau lại <b>gần như giống hệt</b>.`, `${n - k + 1} stretch${n - k ? "es" : ""} of ${k} numbers each: <b>O(n · k)</b>. Yet neighbours are <b>almost the same</b>.`]);
    push(1, ["Trượt cửa sổ: thêm một, bớt một", "Slide the window: add one, drop one"], ["Sang đoạn kế tiếp chỉ có <b>một số vào, một số ra</b>. Và vì k không đổi, <b>tổng lớn nhất</b> cho trung bình lớn nhất.", "The next stretch has just <b>one number in and one out</b>. And as k is fixed, <b>the largest sum</b> gives the largest average."]);

    push(2, [`Cửa sổ đầu: tổng ${show(sum)}`, `First window: sum ${show(sum)}`], [`${nums.slice(0, k).map((v, i) => i ? par(v) : show(v)).join(" + ")} = <b>${show(sum)}</b>.`, `${nums.slice(0, k).map((v, i) => i ? par(v) : show(v)).join(" + ")} = <b>${show(sum)}</b>.`], { from: 0, good: true, calc: bar(), lines: [0] });
    for (let i = k; i < n; i++) {
      const was = sum;
      sum += nums[i] - nums[i - k];
      const better = sum > best;
      if (better) { best = sum; at = i - k + 1; }
      push(2, [`Thêm ${show(nums[i])}, bớt ${show(nums[i - k])}`, `Add ${show(nums[i])}, drop ${show(nums[i - k])}`], [`${show(was)} + ${par(nums[i])} − ${par(nums[i - k])} = <b>${show(sum)}</b>. ${better ? "<b>Lớn nhất tới giờ</b>." : `Không hơn ${show(best)}.`}`, `${show(was)} + ${par(nums[i])} − ${par(nums[i - k])} = <b>${show(sum)}</b>. ${better ? "<b>The largest so far</b>." : `Not more than ${show(best)}.`}`], { from: i - k + 1, inn: i, out: i - k, good: better, calc: bar(), lines: [1, 2, 3] });
    }
    const answer = best / k;
    if (answer !== plain) throw new Error("recorded run differs from adding every window");

    const end = { from: at, good: true };
    push(3, ["Xong", "Done"], [`${show(best)} ÷ ${k} ${Math.round(answer * 100) / 100 === answer ? "=" : "≈"} <b>${pv}</b>.`, `${show(best)} ÷ ${k} ${Math.round(answer * 100) / 100 === answer ? "=" : "≈"} <b>${pe}</b>.`], { ...end, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào một lần, ra một lần: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each number enters once and leaves once: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đoạn có <b>độ dài cố định</b> thì dùng cửa sổ trượt. Chỉ chia <b>một lần ở cuối</b> để tránh sai số.", "A stretch of <b>fixed length</b> calls for a sliding window. Divide <b>only once, at the end</b>, to avoid rounding."], end);
    return { nums, k, answer, steps };
  },

  draw(st, g, { nums, k }) {
    const { W } = g, n = nums.length, p = Math.min(68, (W - 24) / Math.max(n, 5)), s = p - Math.min(8, p * .18), y = 62, X = (i) => W / 2 + (i - (n - 1) / 2) * p, show = (v) => String(v).replace("-", "−"), on = st.from !== undefined, tone = st.good ? "g2" : "g0";
    if (on) g.box("win", (X(st.from) + X(st.from + k - 1)) / 2, y, k * p + 4, s + 18, { t: "", c: tone, fill: "tint", r: 12, layer: 0 });
    nums.forEach((v, i) => { const t = show(v), inside = on && i >= st.from && i < st.from + k, out = st.out === i; g.box("n" + i, X(i), y, s, s, { t, size: Math.min(22, s * .46, (s - 6) / t.length * 1.7), c: out ? "red" : st.inn === i ? "g1" : inside ? tone : "soft", fill: "pane", on: st.inn === i, dim: on && !inside && !out && .5 }); });
    if (st.inn !== undefined) { g.text("in", X(st.inn), y + s / 2 + 28, ["vào", "in"], { size: 16, bold: true, c: "g1" }); g.text("out", X(st.out), y + s / 2 + 28, ["ra", "out"], { size: 16, bold: true, c: "red" }); }
    g.text("floor", 0, y + s / 2 + 46, "");
  },
};
