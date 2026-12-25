const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 561, Array Partition. After sorting, neighbours are paired, so as little as possible is lost to the larger number of each pair. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greedy pairing visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 3, 2]] },
    six: { name: ["Ba cặp", "Three pairs"], input: [[6, 2, 6, 5, 1, 2]] },
    minus: { name: ["Có số âm", "With negatives"], input: [[-1, -2, -3, -4]] },
  },
  random() { return [Array.from({ length: 2 * (2 + Math.floor(Math.random() * 3)) }, () => Math.floor(Math.random() * 14) - 4)]; },
  code: [
    "nums = sorted(nums)",
    "return sum(nums[0::2])",
  ],

  record([nums]) {
    const show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v), n = nums.length, order = nums.map((v, i) => i).sort((a, b) => nums[a] - nums[b] || a - b), S = order.map((i) => nums[i]), steps = [];
    // Reference answer: try every way to pair the numbers up (memoised on what is left).
    const memo = new Map(), best = (left) => { if (!left.length) return 0; const key = left.join(); if (!memo.has(key)) memo.set(key, Math.max(...left.slice(1).map((v, k) => Math.min(left[0], v) + best(left.slice(1).filter((_, j) => j !== k))))); return memo.get(key); }, plain = best(S);
    let total = 0;
    const lost = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), sum = () => [{ c: "g2", t: [`tổng <strong>${show(total)}</strong>`, `total <strong>${show(total)}</strong>`] }], pairs = (l) => Array.from({ length: n / 2 }, (_, k) => `min(${show(S[2 * k])}, ${show(S[2 * k + 1])})`).join(" + ");

    push(0, ["Chia thành cặp, cộng số nhỏ của mỗi cặp", "Pair up, add each pair's smaller number"], ["Mỗi cặp chỉ góp <b>số nhỏ hơn</b>. Ghép thế nào để tổng <b>lớn nhất</b>?", "Each pair gives only <b>its smaller number</b>. Which pairing makes the total <b>largest</b>?"]);
    push(0, [`Ở đây lớn nhất là ${show(plain)}`, `Here the best is ${show(plain)}`], [`${pairs()} = <b>${show(plain)}</b>.`, `${pairs()} = <b>${show(plain)}</b>.`], { sorted: true, all: true });
    // The bad pairing puts the smallest with the largest.
    const bad = Array.from({ length: n / 2 }, (_, k) => Math.min(S[k], S[n - 1 - k])).reduce((a, b) => a + b, 0);
    push(1, ["Ghép số nhỏ với số lớn?", "Pair small with large?"], [`Được ${show(bad)}${bad < plain ? `, <b>kém hơn</b> ${show(plain)}` : ""}. Số lớn đi với số nhỏ thì <b>bị phí hoàn toàn</b>.`, `That gives ${show(bad)}${bad < plain ? `, <b>worse</b> than ${show(plain)}` : ""}. A large number next to a small one is <b>completely wasted</b>.`], { sorted: true, cross: true });
    push(1, ["Số lớn nhất luôn bị mất", "The largest number is always lost"], ["Vậy hãy để nó che <b>số lớn thứ nhì</b>, để chỉ mất ít nhất. Lặp lại với các số còn lại: <b>ghép hai số kề nhau</b>.", "So let it cover for <b>the second largest</b>, losing the least. Repeat with the rest: <b>pair neighbours</b>."], { sorted: true, last: true });

    push(2, ["Sắp xếp tăng dần", "Sort in rising order"], [`<b>${S.map(show).join(", ")}</b>.`, `<b>${S.map(show).join(", ")}</b>.`], { sorted: true, calc: sum(), lines: [0] });
    for (let k = 0; k < n; k += 2) {
      const was = total;
      total += S[k];
      lost.push(S[k + 1] - S[k]);
      push(2, [`Cặp (${show(S[k])}, ${show(S[k + 1])}): lấy ${show(S[k])}`, `Pair (${show(S[k])}, ${show(S[k + 1])}): take ${show(S[k])}`], [`${show(was)} + ${par(S[k])} = <b>${show(total)}</b>.`, `${show(was)} + ${par(S[k])} = <b>${show(total)}</b>.`], { sorted: true, k, upto: k + 2, calc: sum(), lines: [1] });
    }
    if (total !== plain) throw new Error("recorded run differs from trying every pairing");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(total)}</b>.`, `Return <b>${show(total)}</b>.`], { sorted: true, all: true, lines: [1] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp: thời gian <b>O(n log n)</b>. Các số nằm trong khoảng nhỏ nên có thể <b>đếm</b> thay cho sắp xếp, còn O(n).", "Sorting: <b>O(n log n)</b> time. The values lie in a small range, so <b>counting</b> can replace the sort for O(n)."], { sorted: true, all: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Sau khi sắp xếp, chỉ cần lấy các số ở <b>vị trí chẵn</b>: 0, 2, 4… Tham lam đúng vì <b>phần mất là nhỏ nhất</b>.", "After sorting, just take the <b>even places</b>: 0, 2, 4… The greed is right because <b>it loses the least</b>."], { sorted: true, all: true });
    return { nums, order, S, answer: total, steps };
  },

  draw(st, g, { nums, order }) {
    const { W } = g, n = nums.length, p = Math.min(74, (W - 10) / Math.max(n, 4)), c = p - Math.min(8, p * .16), show = (v) => String(v).replace("-", "−"), y = 92, X = (k) => W / 2 + (k - (n - 1) / 2) * p;
    nums.forEach((v, i) => {
      const q = st.sorted ? order.indexOf(i) : i, small = q % 2 === 0, done = st.all || q < (st.upto ?? 0), now = st.k !== undefined && (q === st.k || q === st.k + 1), t = show(v), keepX = st.cross && q < n / 2, mark = st.last && q >= n - 2;
      g.box("v" + i, X(q), y, c, c, { t, size: Math.min(24, c * .46, (c - 6) / t.length * 1.7), c: done ? small ? "g2" : "red" : st.cross ? keepX ? "g2" : "red" : mark ? q === n - 1 ? "red" : "g2" : "g0", fill: done && small || keepX || mark && q === n - 2 ? "tint" : "pane", on: now, dim: done && !small && !now && .55 });
    });
    if (st.cross) for (let k = 0; k < n / 2; k++) g.line("x" + k, X(k), y - c / 2 - 5, X(n - 1 - k), y - c / 2 - 5, { bend: 10 + (n / 2 - k) * 40 / (n / 2), c: "red" });
    else for (let k = 0; k < n; k += 2) if (st.all || k < (st.upto ?? 0) || st.last && k === n - 2) g.line("p" + k, X(k), y - c / 2 - 5, X(k + 1), y - c / 2 - 5, { bend: 14, c: "g2", w: st.k === k ? 4 : 3 });
    g.text("cap", W / 2, y + c / 2 + 24, st.all || st.upto ? ["xanh: được cộng · đỏ: bị mất", "teal: added · red: lost"] : "", { size: 15, c: "soft" });
    g.text("floor", 0, y + c / 2 + 38, "");
  },
};
