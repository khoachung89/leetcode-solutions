const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 905, Sort Array By Parity. A border separates the evens found so far, and each new even is swapped onto it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a partition visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 4]] },
    long: { name: ["Dài hơn", "A longer one"], input: [[5, 8, 4, 3, 2, 1, 0]] },
    odd: { name: ["Toàn số lẻ", "Only odd numbers"], input: [[1, 3, 5, 7]] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(4) }, () => f(30))]; },
  code: [
    "i = 0",
    "for j, x in enumerate(nums):",
    "    if x % 2 == 0:",
    "        nums[i], nums[j] = nums[j], nums[i]",
    "        i += 1",
    "return nums",
  ],

  record([nums]) {
    const n = nums.length, steps = [], pos = nums.map((_, k) => k), evens = nums.filter((v) => v % 2 === 0).length;
    let i = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, pos: [...pos], ...extra });

    push(0, ["Số chẵn đứng trước, số lẻ đứng sau", "Evens first, odds after"], ["Thứ tự bên trong mỗi nhóm <b>thế nào cũng được</b>.", "The order inside each group <b>does not matter</b>."]);
    push(0, [`Ở đây có ${evens} số chẵn`, `Here ${evens} ${evens === 1 ? "is" : "are"} even`], [`Chúng phải nằm ở ${evens} vị trí đầu.`, evens === 1 ? "It must take the first place." : `They must take the first ${evens} places.`], { pos: [...pos.filter((k) => nums[k] % 2 === 0), ...pos.filter((k) => nums[k] % 2)], border: evens });
    push(1, ["Lọc ra hai danh sách rồi nối?", "Filter into two lists and join?"], ["Đúng và dễ, nhưng cần thêm <b>O(n) bộ nhớ</b>.", "Right and easy, but it takes <b>O(n) extra memory</b>."]);
    push(1, ["Giữ một ranh giới i", "Keep a border i"], ["Mọi thứ <b>trước i đều là số chẵn</b>. Gặp số chẵn mới thì đổi nó về vị trí i, rồi dời ranh giới sang phải.", "Everything <b>before i is even</b>. When a new even appears, swap it into place i and move the border right."]);

    push(2, ["Ranh giới ở vị trí 0", "The border is at 0"], ["Chưa có số chẵn nào.", "No evens yet."], { border: 0, lines: [0] });
    for (let j = 0; j < n; j++) {
      const x = nums[pos[j]], even = x % 2 === 0, other = nums[pos[i]], self = i === j;
      if (even) { [pos[i], pos[j]] = [pos[j], pos[i]]; i++; }
      if (n > 14 && j < n - 1) continue;
      push(2, even ? [`${x} chẵn`, `${x} is even`] : [`${x} lẻ`, `${x} is odd`], even ? self ? ["Đã đứng đúng chỗ. Dời ranh giới.", "Already in place. Move the border."] : [`Đổi chỗ với <b>${other}</b> rồi dời ranh giới.`, `Swap with <b>${other}</b>, then move the border.`] : ["Để yên.", "Leave it."], { j, moved: even && !self ? [i - 1, j] : undefined, at: even ? i - 1 : j, border: i, lines: even ? [1, 2, 3, 4] : [1, 2] });
    }
    const answer = pos.map((k) => nums[k]);
    // Reference check: evens then odds, and nothing lost.
    if (answer.some((v, k) => (v % 2 === 0) !== k < evens) || [...answer].sort((a, b) => a - b).join() !== [...nums].sort((a, b) => a - b).join()) throw new Error("recorded run is not evens first");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { border: i, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Đổi ngay trong mảng: bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. Swapped in place: <b>O(1)</b> memory."], { border: i });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây là bước <b>phân hoạch</b> của quicksort. Bài 283 (dồn số 0) và 75 (ba màu) cũng giữ ranh giới như vậy.", "This is quicksort's <b>partition</b> step. 283 (Move Zeroes) and 75 (Sort Colors) keep borders the same way."], { border: i });
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, p = Math.min(70, (W - 16) / Math.max(n, 4)), s = p - Math.min(9, p * .16), y = 74, X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    if (st.border) g.box("zone", (X(0) + X(st.border - 1)) / 2, y, st.border * p + 2, s + 14, { t: "", c: "g2", fill: "none", r: 12, layer: 0 });
    st.pos.forEach((k, i) => { const v = nums[k], t = String(v), even = v % 2 === 0; g.box("n" + k, X(i), y, s, s, { t, size: Math.min(24, s * .46, (s - 5) / t.length * 1.7), c: even ? "g2" : "g1", fill: st.border !== undefined && i < st.border ? "tint" : "pane", on: st.at === i, layer: st.at === i ? 2 : 1 }); g.text("i" + i, X(i), y + s / 2 + 20, String(i), { size: Math.min(14, p * .4), c: "soft" }); });
    if (st.moved) g.line("sw", X(st.moved[1]), y - s / 2 - 12, X(st.moved[0]), y - s / 2 - 12, { bend: -24, arrow: true, c: "g2", w: 3 });
    if (st.part === 2) { const x = Math.min(W - 8, X(st.border) - p / 2 + (st.border === n ? 0 : 0)); g.line("bd", x, y - s / 2 - 10, x, y + s / 2 + 34, { c: "g3", w: 3, dash: true, layer: 2 }); g.text("bt", Math.max(8, Math.min(W - 8, x)), y + s / 2 + 48, "i", { size: 18, bold: true, c: "g3" }); }
    g.text("floor", 0, y + s / 2 + 62, "");
  },
};
