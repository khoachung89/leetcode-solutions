const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 908, Smallest Range I. Only the smallest and the largest number matter, and each can move by k. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a number line visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 4, 9], 2] },
    zero: { name: ["Gom về một chỗ", "All meet"], input: [[1, 3, 6], 3] },
    still: { name: ["k = 0", "k = 0"], input: [[3, 8, 5], 0] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 3 + f(4) }, () => f(21)), f(7)]; },
  code: [
    "small = min(nums)",
    "large = max(nums)",
    "return max(0, large - small - 2 * k)",
  ],

  record([nums, k]) {
    const min = Math.min(...nums), max = Math.max(...nums), gap = max - min - 2 * k, steps = [], still = nums, meet = Math.floor((min + max) / 2), end = nums.map((v) => gap <= 0 ? meet : Math.min(max - k, Math.max(min + k, v)));
    // Reference answer: slide a window start and see how far the numbers must spread.
    let plain = Infinity;
    if (max - min <= 100) { for (let lo = min - k; lo <= min + k; lo++) plain = Math.min(plain, Math.max(0, ...nums.map((v) => v - k - lo))); } else plain = Math.max(0, gap);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: still, ...extra });

    push(0, ["Kéo các số lại gần nhau nhất", "Pull the numbers together"], [`Mỗi số được cộng thêm một lượng từ <b>−${k} đến ${k}</b>, một lần. Khoảng cách giữa số lớn nhất và nhỏ nhất <b>bé nhất</b> là bao nhiêu?`, `Each number may move by anything from <b>−${k} to ${k}</b>, once. How <b>small</b> can the gap between largest and smallest be?`]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], plain ? ["Không thể gần hơn nữa.", "They cannot get closer."] : ["Tất cả gặp nhau tại một chỗ.", "They all meet in one place."], { at: end });
    push(1, ["Thử mọi cách dịch từng số?", "Try every move of every number?"], [`Mỗi số có ${2 * k + 1} cách${k ? `, cả mảng có <b>${2 * k + 1}<sup>${nums.length}</sup></b> cách` : ""}. Không cần đâu.`, `Each number has ${2 * k + 1} choice${k ? `s, the whole array <b>${2 * k + 1}<sup>${nums.length}</sup></b>` : ""}. No need.`], { reach: true });
    push(1, ["Chỉ hai số ngoài cùng quan trọng", "Only the two outer ones matter"], ["Số nhỏ nhất đi lên k, số lớn nhất đi xuống k. Các số ở giữa <b>luôn chen vào được</b>.", "The smallest goes up k, the largest goes down k. Those in between <b>always fit</b>."], { reach: true, ends: true });

    push(2, [`Nhỏ nhất ${min}, lớn nhất ${max}`, `Smallest ${min}, largest ${max}`], [`Cách nhau <b>${max - min}</b>.`, `They are <b>${max - min}</b> apart.`], { reach: true, ends: true, lines: [0, 1] });
    if (gap > 0) push(2, k ? [`${min} lên ${min + k}, ${max} xuống ${max - k}`, `${min} up to ${min + k}, ${max} down to ${max - k}`] : ["Không số nào được dịch", "Nothing may move"], [`${max} − ${min} − 2 × ${k} = <b>${gap}</b>.`, `${max} − ${min} − 2 × ${k} = <b>${gap}</b>.`], { reach: true, ends: true, at: end, lines: [2] });
    else push(2, [`Gặp nhau ở ${meet}`, `They meet at ${meet}`], [`${max} − ${min} − 2 × ${k} = <b>${String(gap).replace("-", "−")}</b>. ${gap ? "Số âm nghĩa là thừa sức: lấy <b>0</b>." : ""}`, `${max} − ${min} − 2 × ${k} = <b>${String(gap).replace("-", "−")}</b>. ${gap ? "Negative means room to spare: take <b>0</b>." : ""}`], { reach: true, ends: true, at: end, lines: [2] });
    const answer = Math.max(0, gap);
    if (answer !== plain) throw new Error("recorded run differs from sliding a window");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { at: end, lines: [2] });
    push(3, ["Chi phí", "Cost"], ["Tìm min và max: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Finding min and max: <b>O(n)</b> time, <b>O(1)</b> memory."], { at: end });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng quên <b>max(0, …)</b>. Bài 910 bắt buộc dịch đúng ±k nên khó hơn: phải sắp xếp.", "Do not forget <b>max(0, …)</b>. 910 forces exactly ±k, which is harder and needs sorting."], { at: end });
    return { nums, k, min, max, answer, steps };
  },

  draw(st, g, { nums, k, min, max }) {
    const { W } = g, lo = min - k, hi = max + k, room = Math.min(W - 60, 640), X = (v) => W / 2 + (hi === lo ? 0 : ((v - lo) / (hi - lo) - .5) * room), rh = Math.min(42, 260 / nums.length), Y = (i) => 14 + rh / 2 + i * rh, bottom = Y(nums.length - 1) + rh / 2 + 8, a = Math.min(...st.at), b = Math.max(...st.at);
    nums.forEach((v, i) => {
      const outer = v === min || v === max, c = !st.ends ? "g0" : v === min ? "g2" : v === max ? "g1" : "g0", t = String(st.at[i]);
      g.line("t" + i, X(lo), Y(i), X(hi) + .1, Y(i), { w: 1, c: "line", dim: .6, layer: 0 });
      if (st.reach && k) g.line("r" + i, X(v - k), Y(i), X(v + k), Y(i), { w: 7, c, dim: st.ends && !outer ? .25 : .45, layer: 0 });
      g.box("n" + i, X(st.at[i]), Y(i), Math.max(34, t.length * 9 + 12), rh - 10, { t, size: 17, c, fill: st.ends && outer ? "tint" : "pane", r: 14, dim: st.ends && !outer && st.part < 2 && .5 });
    });
    [a, b].forEach((v, j) => { if (!j || b > a) g.line("e" + j, X(v), 4, X(v), bottom + 4, { dash: true, w: 2, c: "g3", dim: .7, layer: 0 }); });
    if (b > a) g.line("gap", X(a), bottom + 8, X(b), bottom + 8, { w: 4, c: "g3" });
    g.text("gt", (X(a) + X(b)) / 2, bottom + 26, [`cách ${b - a}`, `gap ${b - a}`], { size: 17, bold: true, c: "g3" });
    g.text("floor", 0, bottom + 40, "");
  },
};
