const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 228, Summary Ranges. A run grows while the next number is exactly one more, and is written down as soon as it breaks. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like an array scanning visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 2, 4, 5, 7]] },
    single: { name: ["Không số nào liền nhau", "No neighbours"], input: [[1, 3, 5]] },
    whole: { name: ["Một đoạn duy nhất", "One single range"], input: [[-2, -1, 0, 1]] },
  },
  random() {
    let v = Math.floor(Math.random() * 8) - 4;
    return [Array.from({ length: 4 + Math.floor(Math.random() * 5) }, () => v += Math.random() < .6 ? 1 : 2 + Math.floor(Math.random() * 3))];
  },
  code: [
    "result, i, n = [], 0, len(nums)",
    "while i < n:",
    "    start = i",
    "    while i + 1 < n and nums[i + 1] == nums[i] + 1:",
    "        i += 1",
    "    if start == i: result.append(str(nums[i]))",
    "    else: result.append(f\"{nums[start]}->{nums[i]}\")",
    "    i += 1",
    "return result",
  ],

  record([nums]) {
    const n = nums.length, steps = [], done = [], show = (v) => String(v).replace("-", "−"), name = (a, b) => a === b ? show(nums[a]) : `${show(nums[a])}→${show(nums[b])}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done: done.map((x) => [...x]), ...extra });
    // Reference answer: numbers whose value minus index agree belong to one range.
    const groups = [];
    nums.forEach((v, k) => { const g = groups[groups.length - 1]; if (g && nums[g[0]] - g[0] === v - k) g[1] = k; else groups.push([k, k]); });

    push(0, ["Gom các số liền nhau thành đoạn", "Fold neighbours into ranges"], n ? ["Mảng tăng dần, không có số trùng. Các số <b>hơn nhau đúng 1</b> thì gộp chung một đoạn.", "The array is increasing with no repeats. Numbers <b>exactly 1 apart</b> share a range."] : ["Mảng <b>rỗng</b>, không có số nào.", "The array is <b>empty</b>."]);
    push(0, [`Ở đây có ${groups.length} đoạn`, `Here there ${groups.length === 1 ? "is 1 range" : `are ${groups.length} ranges`}`], groups.length ? [`<b>${groups.map(([a, b]) => name(a, b)).join(", ")}</b>. Đoạn một số thì chỉ viết số đó.`, `<b>${groups.map(([a, b]) => name(a, b)).join(", ")}</b>. A range of one is written as the number alone.`] : ["Kết quả là danh sách rỗng.", "The result is an empty list."], { goal: groups });
    push(1, ["Thử từng số từ nhỏ tới lớn?", "Try every value from low to high?"], ["Khoảng giữa số đầu và số cuối có thể tới <b>hàng tỉ</b>. Chỉ nên nhìn những số <b>có trong mảng</b>.", "The gap between the first and last value can be <b>billions</b>. Look only at the numbers <b>in the array</b>."]);
    push(1, ["Đoạn đứt ở đâu?", "Where does a range break?"], ["Chỉ cần so <b>hai số cạnh nhau</b>. Hơn nhau đúng 1 thì nối tiếp, ngược lại thì đứt.", "Comparing <b>two neighbours</b> is enough. One apart means it goes on; anything else is a break."], { gaps: true });

    const raw = [];
    let i = 0;
    if (!n) push(2, ["Không có gì để làm", "Nothing to do"], ["i = 0 không nhỏ hơn n = 0, nên vòng lặp <b>không chạy</b>.", "i = 0 is not below n = 0, so the loop <b>never runs</b>."], { lines: [0, 1] });
    while (i < n) {
      const start = i;
      push(2, [`Mở đoạn mới từ ${show(nums[i])}`, `Open a new range at ${show(nums[i])}`], ["Ghi nhớ <b>điểm đầu</b> của đoạn.", "Remember where the range <b>starts</b>."], { start, i, lines: i ? [1, 2] : [0, 1, 2] });
      while (i + 1 < n && nums[i + 1] === nums[i] + 1) {
        i++;
        push(2, [`${show(nums[i])} = ${show(nums[i - 1])} + 1`, `${show(nums[i])} = ${show(nums[i - 1])} + 1`], ["Liền nhau, nên <b>đoạn dài thêm</b>.", "Right next to it, so <b>the range grows</b>."], { start, i, grow: true, lines: [3, 4] });
      }
      const one = start === i;
      raw.push(one ? String(nums[i]) : `${nums[start]}->${nums[i]}`);
      done.push([start, i]);
      push(2, [`Đóng đoạn: ${name(start, i)}`, `Close the range: ${name(start, i)}`], i + 1 < n ? [`Số tiếp theo là <b>${show(nums[i + 1])}</b>, không phải ${show(nums[i] + 1)}. Đoạn <b>đứt ở đây</b>.`, `The next number is <b>${show(nums[i + 1])}</b>, not ${show(nums[i] + 1)}. The range <b>breaks here</b>.`] : ["Hết mảng, nên đoạn <b>kết thúc</b>.", "The array is over, so the range <b>ends</b>."], { i, cut: i + 1 < n ? i : undefined, fresh: done.length - 1, lines: one ? [3, 5, 7] : [3, 6, 7] });
      i++;
    }
    if (JSON.stringify(done) !== JSON.stringify(groups)) throw new Error("recorded run differs from grouping by value minus index");

    push(3, ["Xong", "Done"], groups.length ? [`Trả về <b>${groups.map(([a, b]) => name(a, b)).join(", ")}</b>.`, `Return <b>${groups.map(([a, b]) => name(a, b)).join(", ")}</b>.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["i chỉ đi tới, mỗi số xem một lần: thời gian <b>O(n)</b>. Ngoài kết quả ra, bộ nhớ thêm <b>O(1)</b>.", "i only moves forward and sees each number once: <b>O(n)</b> time. Besides the result, <b>O(1)</b> extra memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gom nhóm liên tiếp: <b>mở nhóm</b>, kéo dài hết mức, <b>đóng nhóm</b>, rồi bắt đầu nhóm mới. Đừng quên <b>nhóm cuối cùng</b>.", "Grouping runs: <b>open</b> a group, stretch it as far as it goes, <b>close</b> it, start the next. Do not forget <b>the last one</b>."]);
    return { nums, answer: raw, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, pitch = Math.min(78, (W - 4) / Math.max(4, n)), c = Math.min(56, pitch - 8), y = 56, low = y + c / 2 + 66, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−"), tone = ["g2", "g1", "g3", "g0", "g4"];
    if (!n) g.text("none", W / 2, y, ["mảng rỗng", "empty array"], { size: 18 });
    const list = st.goal || st.done, of = (k) => list.findIndex(([a, b]) => a <= k && k <= b);
    nums.forEach((v, k) => {
      const at = of(k), open = st.start !== undefined && k >= st.start && k <= st.i, now = st.i === k;
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: Math.min(c * .46, (c - 5) / show(v).length * 1.7), c: open ? "red" : at >= 0 ? tone[at % 5] : "line", fill: open || at >= 0 ? "tint" : "pane", on: open, pop: now && (open || st.grow) });
      if (st.gaps && k + 1 < n) { const d = nums[k + 1] - v; g.text("d" + k, (X(k) + X(k + 1)) / 2, y - c / 2 - 16, "+" + d, { size: Math.min(16, pitch / (1 + String(d).length) * 1.2), c: d === 1 ? "g2" : "red", bold: true }); }
    });
    if (st.cut !== undefined) g.line("cut", X(st.cut) + pitch / 2, y - c / 2 - 8, X(st.cut) + pitch / 2, y + c / 2 + 8, { c: "red", w: 3, dash: true });
    list.forEach(([a, b], k) => {
      const t = a === b ? show(nums[a]) : `${show(nums[a])}→${show(nums[b])}`, w = (b - a) * pitch + c, fresh = st.fresh === k;
      g.line("u" + k, X(a) - c / 2 + 2, y + c / 2 + 12, X(b) + c / 2 - 2, y + c / 2 + 12, { c: tone[k % 5], w: 4 });
      g.box("r" + k, (X(a) + X(b)) / 2, low, w, 38, { t, size: Math.min(19, (w - 6) / t.length * 1.7), c: tone[k % 5], fill: "tint", on: fresh || st.part === 3, from: [(X(a) + X(b)) / 2, y] });
    });
    g.text("floor", 0, low + 30, "");
  },
};
