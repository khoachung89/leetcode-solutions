const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 961, N-Repeated Element in Size 2N Array. Every other value is single, so the first value met twice is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash set visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 5, 3, 2, 2, 2]] },
    spread: { name: ["Nằm xen kẽ", "Every other place"], input: [[5, 1, 5, 2, 5, 3, 5, 4]] },
    ends: { name: ["Ở hai đầu", "At both ends"], input: [[9, 5, 6, 9]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 3 + f(2), v = [...Array(20).keys()].sort(() => Math.random() - .5), a = [...v.slice(0, n), ...Array(n).fill(v[n])]; for (let i = a.length - 1; i > 0; i--) { const j = f(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return [a]; },
  code: [
    "seen = set()",
    "for x in nums:",
    "    if x in seen:",
    "        return x",
    "    seen.add(x)",
  ],

  record([nums]) {
    const m = nums.length, n = m / 2, steps = [], seen = [];
    // Reference answer: count every value.
    const plain = nums.find((v) => nums.filter((x) => x === v).length === n && n > 1);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra });

    push(0, [`Số nào xuất hiện ${n} lần?`, `Which number appears ${n} times?`], [`Mảng có ${m} số. Một số xuất hiện <b>đúng ${n} lần</b>, các số còn lại <b>chỉ một lần</b>.`, `There are ${m} numbers. One of them appears <b>exactly ${n} times</b>, all others <b>just once</b>.`]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], ["Nó chiếm một nửa mảng.", "It fills half the array."], { win: plain });
    push(1, ["Đếm hết rồi tìm số có n lần?", "Count everything, then look for n?"], ["Đúng, nhưng làm <b>nhiều hơn mức cần thiết</b>.", "Right, but <b>more work than needed</b>."]);
    push(1, ["Gặp lại là đủ biết", "Meeting it twice is enough"], ["Các số khác chỉ có một lần. Vậy số <b>đầu tiên gặp lần thứ hai</b> chắc chắn là đáp án.", "All the others are single. So the <b>first number seen twice</b> must be the answer."]);

    push(2, ["Tập hợp còn trống", "The set is empty"], ["Đọc từ trái sang phải.", "Read from left to right."], { lines: [0] });
    let answer;
    for (let i = 0; i < m; i++) {
      const x = nums[i];
      if (seen.includes(x)) { answer = x; push(2, [`${x} đã có!`, `${x} is there already!`], [`Dừng sau <b>${i + 1}</b> trên ${m} số.`, `Stop after <b>${i + 1}</b> of ${m} numbers.`], { i, hit: x, lines: [1, 2, 3] }); break; }
      seen.push(x);
      push(2, [`${x} là số mới`, `${x} is new`], ["Bỏ vào tập hợp.", "Put it in the set."], { i, lines: [1, 2, 4] });
    }
    if (answer !== plain) throw new Error("recorded run differs from counting");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { win: answer, lines: [3] });
    push(3, ["Chi phí", "Cost"], [`Tới số thứ n + 2 là chắc chắn gặp lại: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.`, `By number n + 2 a repeat is certain: <b>O(n)</b> time and <b>O(n)</b> memory.`], { win: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đọc kỹ đề để tìm <b>điều kiện mạnh hơn</b>: ở đây chỉ cần “có trùng không” (bài 217), không cần đếm.", "Read for the <b>stronger fact</b>: here “is there a repeat” (217) is enough, with no counting."], { win: answer });
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, m = nums.length, p = Math.min(66, (W - 12) / Math.max(m, 4)), s = p - Math.min(8, p * .16), y = 14 + s / 2, y2 = y + s / 2 + 74, X = (i, k = m) => W / 2 + (i - (k - 1) / 2) * p, fit = (t) => Math.min(24, s * .5, (s - 4) / t.length * 1.7);
    nums.forEach((v, i) => { const t = String(v), now = st.i === i, w = st.win === v; g.box("n" + i, X(i), y, s, s, { t, size: fit(t), c: w || st.hit === v ? "g2" : now ? "g1" : "g0", fill: w || now ? "tint" : "pane", on: now || w, dim: (st.win !== undefined && !w || st.i !== undefined && i > st.i) && .45 }); });
    if (st.part > 1) { if (st.hit === undefined) g.text("sl", W / 2, y2 - s / 2 - 18, ["đã gặp", "seen"], { size: 15, c: "g3" }); st.seen.forEach((v, k) => { const t = String(v); g.box("s" + v, X(k), y2, s, s, { t, size: fit(t), c: st.hit === v || st.win === v ? "g2" : "g3", fill: st.hit === v ? "tint" : "pane", on: st.hit === v, r: s / 2, from: [X(nums.indexOf(v)), y] }); }); }
    if (st.hit !== undefined) g.line("hit", X(st.i), y + s / 2 + 5, X(st.seen.indexOf(st.hit)), y2 - s / 2 - 7, { arrow: true, c: "g2", w: 3 });
    g.text("floor", 0, y2 + s / 2 + 12, "");
  },
};
