const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 977, Squares of a Sorted Array. The largest square is always at one of the two ends, so the result fills from the back. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointers visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-7, -3, 2, 3, 11]] },
    zero: { name: ["Có số 0", "With a zero"], input: [[-4, -1, 0, 3, 10]] },
    neg: { name: ["Toàn số âm", "All negative"], input: [[-5, -3, -1]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(3) }, () => f(25) - 12).sort((a, b) => a - b)]; },
  code: [
    "res = [0] * n",
    "lo, hi = 0, n - 1",
    "for pos in range(n - 1, -1, -1):",
    "    if abs(nums[lo]) > abs(nums[hi]):",
    "        res[pos] = nums[lo] ** 2",
    "        lo += 1",
    "    else:",
    "        res[pos] = nums[hi] ** 2",
    "        hi -= 1",
    "return res",
  ],

  record([nums]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), src = Array(n).fill(null), abs = Math.abs;
    // Reference answer: square, then sort.
    const plain = nums.map((v) => v * v).sort((a, b) => a - b);
    let lo = 0, hi = n - 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, src: [...src], ...extra });

    push(0, ["Bình phương mà vẫn phải tăng dần", "Squares, still in rising order"], ["Mảng đã sắp tăng dần. Trả về bình phương của các số, cũng <b>sắp tăng dần</b>.", "The array is sorted. Return the squares of its numbers, <b>sorted as well</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>`, `<b>[${plain.join(", ")}]</b>`]);
    push(1, ["Bình phương rồi sắp xếp lại?", "Square, then sort again?"], ["Đúng, nhưng tốn <b>O(n log n)</b> và bỏ phí việc mảng <b>đã sắp sẵn</b>.", "Right, but it costs <b>O(n log n)</b> and ignores that the array <b>is sorted</b>."]);
    push(1, ["Số lớn nhất luôn ở hai đầu", "The largest is always at an end"], ["Số âm lớn về độ lớn nằm bên trái, số dương lớn nằm bên phải. So <b>hai đầu</b>, rồi điền kết quả <b>từ cuối về đầu</b>.", "Big negatives sit on the left, big positives on the right. Compare <b>the two ends</b> and fill the result <b>from the back</b>."]);

    push(2, ["Đặt hai con trỏ ở hai đầu", "Put pointers at both ends"], ["Ô cuối của kết quả được điền trước.", "The last cell of the result is filled first."], { lo, hi, lines: [0, 1] });
    for (let pos = n - 1; pos >= 0; pos--) {
      const a = nums[lo], b = nums[hi], left = abs(a) > abs(b), v = left ? a : b, L = lo, H = hi;
      src[pos] = left ? lo : hi;
      if (left) lo++; else hi--;
      push(2, L === H ? [`Còn lại ${show(a)}`, `${show(a)} is the last`] : left ? [`${abs(a)} &gt; ${abs(b)}: lấy bên trái`, `${abs(a)} &gt; ${abs(b)}: take the left`] : [`${abs(b)} ≥ ${abs(a)}: lấy bên phải`, `${abs(b)} ≥ ${abs(a)}: take the right`], [`${v < 0 ? `(${show(v)})` : v}² = <b>${v * v}</b>, vào ô ${pos}.`, `${v < 0 ? `(${show(v)})` : v}² = <b>${v * v}</b> goes to place ${pos}.`], { lo: L, hi: H, pos, lines: left ? [2, 3, 4, 5] : [2, 6, 7, 8] });
    }
    const answer = src.map((k) => nums[k] ** 2);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from sorting");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số một bước: thời gian <b>O(n)</b>. Mảng kết quả tốn <b>O(n)</b>.", "One step per number: <b>O(n)</b> time. The result takes <b>O(n)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Biết chắc <b>số lớn nhất</b> ở đâu thì điền từ cuối. Bài 88 (trộn hai mảng) cũng đi ngược như vậy.", "When you know where <b>the largest</b> is, fill from the back. 88 (Merge Sorted Array) runs backwards too."]);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, p = Math.min(78, (W - 12) / Math.max(n, 4)), s = p - Math.min(9, p * .16), y = 16 + s / 2, y2 = y + s + 112, X = (i) => W / 2 + (i - (n - 1) / 2) * p, show = (v) => String(v).replace("-", "−"), fit = (t) => Math.min(25, s * .48, (s - 4) / t.length * 1.7), tone = (v) => v < 0 ? "g1" : "g0", now = st.pos === undefined ? undefined : st.src[st.pos];
    nums.forEach((v, i) => { const t = show(v), used = st.src.includes(i) && i !== now; g.box("n" + i, X(i), y, s, s, { t, size: fit(t), c: tone(v), fill: i === now ? "tint" : "pane", on: i === now, dim: used && .35 }); g.box("slot" + i, X(i), y2, s, s, { t: "", c: "line", fill: "none", dash: true, layer: 0 }); });
    if (st.lo !== undefined) { const same = st.lo === st.hi, t0 = y + s / 2 + 4; g.tag("lo", X(st.lo), t0, t0 + 22, same ? "lo = hi" : "lo", "g1"); if (!same) g.tag("hi", X(st.hi), t0, t0 + 22, "hi", "g0"); }
    st.src.forEach((k, i) => { if (k === null) return; const v = nums[k], t = String(v * v); g.box("r" + k, X(i), y2, s, s, { t, size: fit(t), c: "g2", fill: "tint", on: st.pos === i, from: [X(k), y] }); });
    g.text("lab", W / 2, y2 + s / 2 + 18, ["bình phương", "squares"], { size: 15, c: "g2" });
    g.text("floor", 0, y2 + s / 2 + 34, "");
  },
};
