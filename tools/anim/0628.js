const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 628, Maximum Product of Three Numbers. Two very negative numbers multiply into a large positive one, so only the three largest and two smallest matter. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a running maximum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-10, -10, 1, 3, 2]] },
    plus: { name: ["Toàn số dương", "All positive"], input: [[1, 2, 3, 4]] },
    minus: { name: ["Toàn số âm", "All negative"], input: [[-5, -4, -3, -2, -1]] },
  },
  random() { return [Array.from({ length: 4 + Math.floor(Math.random() * 5) }, () => Math.floor(Math.random() * 21) - 10)]; },
  code: [
    "max1 = max2 = max3 = -inf",
    "min1 = min2 = inf",
    "for x in nums:",
    "    if x > max1: max1, max2, max3 = x, max1, max2",
    "    elif x > max2: max2, max3 = x, max2",
    "    elif x > max3: max3 = x",
    "    if x < min1: min1, min2 = x, min1",
    "    elif x < min2: min2 = x",
    "return max(max1 * max2 * max3, max1 * min1 * min2)",
  ],

  record([nums]) {
    const n = nums.length, steps = [], num = (v) => ["de-DE", "en-US"].map((l) => (v + 0).toLocaleString(l).replace("-", "−")), show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v), times = (l) => l.map((i, k) => k ? par(nums[i]) : show(nums[i])).join(" × ");
    // Reference answer: try every three places.
    let plain = -Infinity, trio;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if (nums[i] * nums[j] * nums[k] > plain) { plain = nums[i] * nums[j] * nums[k]; trio = [i, j, k]; }
    plain += 0;
    const [pv, pe] = num(plain), count = n * (n - 1) * (n - 2) / 6, neg = trio.filter((i) => nums[i] < 0).length;
    let big = [], low = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, big: [...big], low: [...low], ...extra });

    push(0, ["Ba số nào nhân ra lớn nhất?", "Which three multiply to the most?"], ["Chọn đúng <b>ba số</b> trong mảng, có thể có số âm.", "Choose exactly <b>three numbers</b>; some may be negative."]);
    push(0, [`Ở đây là ${pv}`, `Here it is ${pe}`], [`${times(trio)} = <b>${pv}</b>.`, `${times(trio)} = <b>${pe}</b>.`], { pick: trio });
    push(1, ["Lấy ba số lớn nhất là xong?", "Just take the three largest?"], neg === 2 ? ["Sai ở đây! Hai số âm nhân nhau thành <b>số dương</b>, có thể rất lớn.", "Wrong here! Two negatives multiply into <b>a positive</b>, maybe a very large one."] : ["Đúng ở ví dụ này, nhưng không phải luôn đúng: hai số <b>rất âm</b> nhân nhau thành số dương rất lớn.", "Right in this example, but not always: two <b>very negative</b> numbers make a large positive."]);
    push(1, ["Chỉ có hai ứng viên", "There are only two candidates"], ["<b>Ba số lớn nhất</b>, hoặc <b>số lớn nhất với hai số nhỏ nhất</b>. Vậy chỉ cần nhớ 5 số.", "<b>The three largest</b>, or <b>the largest with the two smallest</b>. So five numbers are enough."]);

    push(2, ["Năm chỗ còn trống", "Five empty places"], ["Ba chỗ cho số lớn nhất, hai chỗ cho số nhỏ nhất.", "Three for the largest, two for the smallest."], { slots: true, lines: [0, 1] });
    nums.forEach((x, i) => {
      const at = big.findIndex((k) => x > nums[k]), a = at < 0 ? big.length : at, bt = low.findIndex((k) => x < nums[k]), b = bt < 0 ? low.length : bt, inBig = a < 3, inLow = b < 2;
      if (inBig) { big.splice(a, 0, i); big = big.slice(0, 3); }
      if (inLow) { low.splice(b, 0, i); low = low.slice(0, 2); }
      const vi = [inBig && `lớn thứ ${["nhất", "nhì", "ba"][a]}`, inLow && `nhỏ thứ ${["nhất", "nhì"][b]}`].filter(Boolean), en = [inBig && ["largest", "second largest", "third largest"][a], inLow && ["smallest", "second smallest"][b]].filter(Boolean);
      push(2, [`Số ${show(x)}`, `Number ${show(x)}`], vi.length ? [`Tới giờ là số <b>${vi.join(" và ")}</b>.`, `So far <b>the ${en.join(" and the ")}</b>.`] : ["Không vào chỗ nào.", "It takes no place."], { i, slots: true, inBig, inLow, lines: [2, ...(inBig ? [3 + a] : []), ...(inLow ? [6 + b] : [])] });
    });
    const p1 = big.reduce((q, k) => q * nums[k], 1) + 0, two = [big[0], ...low], p2 = two.reduce((q, k) => q * nums[k], 1) + 0, answer = Math.max(p1, p2), [av, ae] = num(p1), [bv, be] = num(p2);
    push(2, ["Ứng viên 1: ba số lớn nhất", "Candidate 1: the three largest"], [`${times(big)} = <b>${av}</b>.`, `${times(big)} = <b>${ae}</b>.`], { slots: true, use: "big", lines: [8] });
    push(2, ["Ứng viên 2: lớn nhất và hai số nhỏ nhất", "Candidate 2: the largest and the two smallest"], [`${times(two)} = <b>${bv}</b>. ${p2 > p1 ? "Lớn hơn!" : p2 === p1 ? "Bằng nhau." : "Không bằng ứng viên 1."}`, `${times(two)} = <b>${be}</b>. ${p2 > p1 ? "Larger!" : p2 === p1 ? "The same." : "Less than candidate 1."}`], { slots: true, use: "low", lines: [8] });
    if (answer !== plain) throw new Error("recorded run differs from trying every three");

    const end = { slots: true, use: p2 > p1 ? "low" : "big", win: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${pv}</b>.`, `Return <b>${pe}</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], [`Một lượt: thời gian <b>O(n)</b>, năm biến: bộ nhớ <b>O(1)</b>. Thử hết ở đây là ${count} bộ ba.`, `One pass: <b>O(n)</b> time, five variables: <b>O(1)</b> memory. Trying all here takes ${count} trio${count === 1 ? "" : "s"}.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp tích thì luôn nghĩ tới <b>số âm nhân số âm</b>: số nhỏ nhất cũng có thể tạo ra số lớn nhất.", "With products, always think of <b>negative times negative</b>: the smallest numbers can make the largest result."], end);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, show = (v) => String(v).replace("-", "−"), p = Math.min(62, (W - 10) / Math.max(n, 5)), s = p - Math.min(6, p * .14), X = (i) => W / 2 + (i - (n - 1) / 2) * p, fit = (t, w) => Math.min(21, w * .46, (w - 6) / t.length * 1.7);
    nums.forEach((v, i) => { const now = st.i === i, pick = st.pick?.includes(i), t = show(v); g.box("n" + i, X(i), 34, s, s, { t, size: fit(t, s), c: pick ? "g2" : v < 0 ? "g1" : "g0", fill: pick || now ? "tint" : "pane", on: now || pick, dim: (st.slots && st.i === undefined && st.part > 1 && st.use || st.i < i) && .5 }); });
    // The five remembered numbers.
    const w = Math.min(66, (W - 40) / 5), gap = 24, x0 = W / 2 - (5 * w + gap) / 2 + w / 2, S = (k) => x0 + k * w + (k > 2 ? gap : 0), y = 138, using = (k) => st.use === "big" ? k < 3 : k === 0 || k > 2;
    if (st.slots) {
      g.text("lb", S(1), y - w / 2 - 14, W < 500 ? ["3 số lớn nhất", "3 largest"] : ["ba số lớn nhất", "three largest"], { size: 15, c: "g2" });
      g.text("ls", (S(3) + S(4)) / 2, y - w / 2 - 14, W < 500 ? ["2 số nhỏ nhất", "2 smallest"] : ["hai số nhỏ nhất", "two smallest"], { size: 15, c: "g3" });
      for (let k = 0; k < 5; k++) {
        const col = k < 3 ? "g2" : "g3", i = k < 3 ? st.big[k] : st.low[k - 3];
        g.box("h" + k, S(k), y, w - 6, w - 6, { t: "", c: "line", fill: "none", dash: true, layer: 0 });
        if (i === undefined) continue;
        const t = show(nums[i]);
        g.box((k < 3 ? "b" : "s") + i, S(k), y, w - 6, w - 6, { t, size: fit(t, w - 6), c: col, fill: "tint", layer: 2, from: [X(i), 34], on: st.i === i || st.use && using(k), dim: st.use && !using(k) && .4 });
      }
    }
    g.text("floor", 0, y + 46, "");
  },
};
