const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 896, Monotonic Array. One rise rules out falling, one fall rules out rising, and a monotonic array keeps one of the two. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a bar chart visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 5, 4, 4]] },
    no: { name: ["Lên rồi xuống", "Up, then down"], input: [[2, 2, 3, 1]] },
    flat: { name: ["Bằng nhau hết", "All equal"], input: [[4, 4, 4]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = Array.from({ length: 5 + f(5) }, () => 1 + f(12)); if (f(3)) { a.sort((x, y) => x - y); if (f(2)) a.reverse(); } return [a]; },
  code: [
    "up = down = True",
    "for i in range(1, len(nums)):",
    "    if nums[i] > nums[i - 1]:",
    "        down = False",
    "    elif nums[i] < nums[i - 1]:",
    "        up = False",
    "return up or down",
  ],

  record([nums]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−");
    // Reference answer: compare with both sorted versions.
    const sorted = [...nums].sort((a, b) => a - b), plain = nums.join() === sorted.join() || nums.join() === sorted.reverse().join();
    let up = true, down = true, seen = 1;
    const flag = (v) => v ? ["còn", "yes"] : ["hết", "no"], calc = () => [{ c: up ? "g2" : "red", t: [`có thể tăng <strong>${flag(up)[0]}</strong>`, `rising <strong>${flag(up)[1]}</strong>`] }, { c: down ? "g2" : "red", t: [`có thể giảm <strong>${flag(down)[0]}</strong>`, `falling <strong>${flag(down)[1]}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: 0, ...extra });

    push(0, ["Mảng chỉ đi một chiều?", "Does the array go one way only?"], ["Hoặc <b>không bao giờ giảm</b>, hoặc <b>không bao giờ tăng</b>. Hai số bằng nhau đứng cạnh nhau thì được.", "Either it <b>never falls</b>, or it <b>never rises</b>. Equal neighbours are fine."]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Chỉ đi một chiều.", "It goes one way only."] : ["Có chỗ lên và có chỗ xuống.", "It both rises and falls."], { seen: n });
    push(1, ["Nhìn hai số đầu để đoán chiều?", "Guess the direction from the first two?"], ["Hai số đầu <b>có thể bằng nhau</b>, khi đó chưa biết chiều nào.", "The first two <b>may be equal</b>, and then the direction is unknown."]);
    push(1, ["Giữ cả hai khả năng", "Keep both possibilities"], ["Gặp một bước <b>lên</b> thì loại “giảm”. Gặp một bước <b>xuống</b> thì loại “tăng”. Còn ít nhất một khả năng là được.", "One step <b>up</b> rules out “falling”. One step <b>down</b> rules out “rising”. If at least one is left, all is well."]);

    push(2, ["Cả hai đều còn có thể", "Both are still possible"], ["Chưa so gì.", "Nothing compared yet."], { seen, calc: calc(), lines: [0] });
    for (let i = 1; i < n; i++) {
      const a = nums[i - 1], b = nums[i], was = b > a ? down : up;
      if (b > a) down = false; else if (b < a) up = false;
      seen = i + 1;
      push(2, a === b ? [`${show(a)} = ${show(b)}: đi ngang`, `${show(a)} = ${show(b)}: flat`] : b > a ? [`${show(a)} &lt; ${show(b)}: lên`, `${show(a)} &lt; ${show(b)}: up`] : [`${show(a)} &gt; ${show(b)}: xuống`, `${show(a)} &gt; ${show(b)}: down`], a === b ? ["Không loại khả năng nào.", "Rules out nothing."] : !was ? ["Khả năng kia đã bị loại từ trước.", "The other option was already out."] : b > a ? ["<b>Loại “giảm”.</b>", "<b>“Falling” is out.</b>"] : ["<b>Loại “tăng”.</b>", "<b>“Rising” is out.</b>"], { i, seen, calc: calc(), lines: a === b ? [1] : b > a ? [1, 2, 3] : [1, 4, 5] });
    }
    const answer = up || down;
    if (answer !== plain) throw new Error("recorded run differs from sorting");

    push(3, ["Xong", "Done"], answer ? [`Còn khả năng. Trả về <b>true</b>.`, `One option is left. Return <b>true</b>.`] : ["Cả hai đều bị loại. Trả về <b>false</b>.", "Both are out. Return <b>false</b>."], { seen: n, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], { seen: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay vì đoán, hãy giữ <b>mọi khả năng còn lại</b> rồi loại dần. Có thể dừng sớm khi cả hai đã bị loại.", "Instead of guessing, keep <b>every remaining option</b> and strike them out. Stop early once both are gone."], { seen: n });
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, show = (v) => String(v).replace("-", "−"), p = Math.min(74, (W - 14) / Math.max(n, 4)), w = p * .56, min = Math.min(...nums), max = Math.max(...nums), H = 130, top = 58, base = top + H, h = (v) => max === min ? 60 : 24 + (v - min) / (max - min) * (H - 24), X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    nums.forEach((v, i) => { const now = st.i === i || st.i === i + 1, t = show(v); g.box("b" + i, X(i), base - h(v) / 2, w, h(v), { t: "", c: now ? "g3" : "g0", fill: now ? "tint" : "pane", on: st.i === i, r: 6, layer: 0, dim: st.part === 2 && i >= st.seen && .5 }); g.text("v" + i, X(i), base + 16, t, { size: Math.min(19, (p - 4) / t.length * 1.7), bold: true, c: now ? "g3" : "ink" }); });
    for (let i = 1; i < st.seen; i++) { const a = nums[i - 1], b = nums[i]; g.line("d" + i, X(i - 1), base - h(a) - 10, X(i), base - h(b) - 10, { arrow: true, c: a === b ? "soft" : b > a ? "g2" : "g1", w: st.i === i ? 5 : 3 }); }
    if (st.seen > 1) [["▲", "g2", nums.slice(0, st.seen).some((v, i) => i && v > nums[i - 1])], ["▼", "g1", nums.slice(0, st.seen).some((v, i) => i && v < nums[i - 1])]].forEach(([t, c, on], k) => g.text("k" + k, W / 2 + (k ? 24 : -24), 16, t, { size: 22, bold: true, c: on ? c : "line", dim: !on && .6 }));
    g.text("floor", 0, base + 32, "");
  },
};
