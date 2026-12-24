const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 169, Majority Element. Two different numbers cancel each other out, and the one that fills more than half of the array must survive. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a Boyer-Moore voting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 1, 1, 1, 2, 2]] },
    late: { name: ["Đến muộn mà thắng", "Late but winning"], input: [[4, 5, 6, 9, 9, 9, 9]] },
    same: { name: ["Toàn số giống nhau", "All equal"], input: [[8, 8, 8]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 5), win = 1 + Math.floor(Math.random() * 9), need = Math.floor(n / 2) + 1;
    return [Array.from({ length: n }, (_, k) => k < need ? win : 1 + Math.floor(Math.random() * 9)).sort(() => Math.random() - .5)];
  },
  code: [
    "candidate, count = 0, 0",
    "for x in nums:",
    "    if count == 0:",
    "        candidate = x",
    "    count += 1 if x == candidate else -1",
    "return candidate",
  ],

  record([nums]) {
    // up holds the positions still standing (all equal to the candidate); gone holds the pairs that cancelled.
    const n = nums.length, steps = [], up = [], gone = [], show = (v) => String(v).replace("-", "−"), tally = new Map();
    nums.forEach((v) => tally.set(v, (tally.get(v) || 0) + 1));
    const [win, times] = [...tally].reduce((a, b) => b[1] > a[1] ? b : a), w = show(win);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, up: [...up], gone: gone.map((x) => [...x]), ...extra });

    push(0, ["Số nào chiếm hơn một nửa?", "Which number fills more than half?"], [`Mảng có ${n} số. Có một số xuất hiện <b>nhiều hơn ${n}/2 lần</b>. Đề bảo đảm số đó luôn tồn tại. Tìm nó.`, `The array holds ${n} number${n === 1 ? "" : "s"}. One of them appears <b>more than ${n}/2 times</b>; the problem promises it exists. Find it.`]);
    push(0, [`Ở đây là ${w}`, `Here it is ${w}`], [`Số ${w} xuất hiện <b>${times}</b> lần trong ${n} số.`, `${w} appears <b>${times}</b> time${times === 1 ? "" : "s"} among ${n}.`], { win });

    push(1, ["Đếm từng số một?", "Count every number?"], ["Dùng bảng đếm thì đúng, nhưng có thể phải nhớ rất nhiều số khác nhau: <b>O(n) bộ nhớ</b>.", "A table of counts works, but may have to remember many different numbers: <b>O(n) memory</b>."], { tally: [...tally] });
    push(1, ["Sắp xếp rồi lấy số ở giữa?", "Sort and take the middle?"], ["Cũng đúng, vì số chiếm hơn một nửa luôn phủ qua ô giữa. Nhưng sắp xếp tốn <b>O(n log n)</b>.", "Also correct, since a number filling over half always covers the middle. But sorting takes <b>O(n log n)</b>."], { order: nums.map((_, k) => k).sort((a, b) => nums[a] - nums[b] || a - b), win });
    push(1, ["Cho hai số khác nhau triệt tiêu", "Let two different numbers cancel"], ["Mỗi lần bỏ đi <b>hai số khác nhau</b>, mất nhiều nhất một số của phe đông. Phe đó hơn một nửa, nên <b>không thể bị xóa hết</b>.", "Each time we drop <b>two different numbers</b>, the majority loses at most one. It holds over half, so <b>it cannot be wiped out</b>."], { win });

    let candidate = 0, count = 0;
    const chips = () => [{ c: "g0", t: `candidate <strong>${show(candidate)}</strong>` }, { c: "g1", t: `count <strong>${count}</strong>` }];
    push(2, ["Sân đấu đang trống", "The arena is empty"], ["<b>candidate</b> là số đang đứng trên sân. <b>count</b> là số người của phe đó còn đứng.", "<b>candidate</b> is the number standing in the arena. <b>count</b> is how many of its side are still standing."], { arena: true, lines: [0] });
    for (let i = 0; i < n; i++) {
      const x = nums[i], X = show(x);
      if (count === 0) {
        candidate = x;
        count = 1;
        up.push(i);
        push(2, [`${X} chiếm sân trống`, `${X} takes the empty arena`], [`Không còn ai trên sân, nên <b>${X}</b> trở thành ứng viên mới.`, `Nobody is standing, so <b>${X}</b> becomes the new candidate.`], { arena: true, i, calc: chips(), lines: [1, 2, 3, 4] });
      } else if (x === candidate) {
        count++;
        up.push(i);
        push(2, [`${X} vào cùng phe`, `${X} joins its side`], [`Phe ${X} giờ có <b>${count}</b> người đứng.`, `Side ${X} now has <b>${count}</b> standing.`], { arena: true, i, calc: chips(), lines: [1, 4] });
      } else {
        count--;
        gone.push([up.pop(), i]);
        push(2, [`${X} gặp ${show(candidate)}: cả hai bị loại`, `${X} meets ${show(candidate)}: both are out`], count ? [`Một đổi một. Phe ${show(candidate)} còn <b>${count}</b> người.`, `One for one. Side ${show(candidate)} has <b>${count}</b> left.`] : ["Một đổi một. Sân lại <b>trống</b>.", "One for one. The arena is <b>empty</b> again."], { arena: true, i, clash: true, calc: chips(), lines: [1, 4] });
      }
    }
    if (candidate !== win) throw new Error("recorded run differs from counting");

    const end = { arena: true, end: true };
    push(3, ["Xong", "Done"], [`Phe còn đứng trên sân là <b>${show(candidate)}</b>, và đó là đáp án.`, `The side left standing is <b>${show(candidate)}</b>, and that is the answer.`], { ...end, lines: [5] });
    push(3, ["count không phải là số lần xuất hiện", "count is not the number of appearances"], [`count cuối cùng là ${count}, còn ${w} xuất hiện ${times} lần. Nó chỉ là số người <b>chưa bị triệt tiêu</b>. Nếu đề không bảo đảm có số chiếm đa số thì phải đếm lại một lượt.`, `The final count is ${count}, while ${w} appears ${times} time${times === 1 ? "" : "s"}. It only tells how many <b>were not cancelled</b>. Without the promise of a majority, count once more to check.`], end);
    push(3, ["Chi phí", "Cost"], ["Đi qua mảng một lượt: thời gian <b>O(n)</b>. Chỉ hai biến: bộ nhớ <b>O(1)</b>.", "One pass over the array: <b>O(n)</b> time. Just two variables: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thứ chiếm <b>hơn một nửa</b> luôn sống sót khi triệt tiêu từng cặp khác nhau. Đây là thuật toán bỏ phiếu Boyer-Moore.", "Whatever fills <b>more than half</b> always survives when different pairs cancel. This is Boyer-Moore voting."], end);
    return { nums, answer: candidate, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, pitch = Math.min(80, (W - 4) / n), c = Math.min(56, pitch - 5), y = 84, show = (v) => String(v).replace("-", "−");
    const X = (k) => W / 2 + ((st.order ? st.order.indexOf(k) : k) - (n - 1) / 2) * pitch, out = new Set(st.gone.flat()), size = Math.min(25, c * .46);
    nums.forEach((v, k) => {
      const now = st.i === k, won = v === st.win, clash = st.clash && st.gone[st.gone.length - 1].includes(k), up = st.arena && st.up.includes(k), wait = st.i !== undefined && k > st.i;
      g.box("v" + k, X(k), y, c, c, { t: show(v), size, c: clash ? "red" : won || up && st.end ? "g2" : up ? "g0" : now ? "red" : "line", fill: won || up || clash ? "tint" : "pane", on: now || won || clash || up, pop: now, dim: st.arena && out.has(k) && !clash && .4 || wait && .75 });
    });
    if (st.arena) st.gone.forEach(([a, b], k) => { const last = st.clash && k === st.gone.length - 1; g.line("x" + a, X(a), y - c / 2 - 5, X(b), y - c / 2 - 5, { bend: Math.min(30, 6 + (b - a) * 5), c: last ? "red" : "line", w: last ? 3 : 2 }); });
    if (st.order) g.text("mid", X(st.order[Math.floor(n / 2)]), y + c / 2 + 20, ["↑ ô giữa", "↑ middle"], { c: "red", bold: true });

    const low = y + c / 2 + 78;
    if (st.arena) {
      const wide = Math.min(W - 4, Math.max(260, n * pitch));
      g.box("arena", W / 2, low, wide, 74, { layer: 0, fill: "none", dash: true, r: 12, c: st.end ? "g2" : "line" });
      g.text("name", W / 2, low + 52, ["còn đứng trên sân", "still standing"], { size: 15 });
      if (!st.up.length) g.text("none", W / 2, low, ["trống", "empty"], { size: 16 });
      st.up.forEach((k, at) => g.box("u" + k, W / 2 + (at - (st.up.length - 1) / 2) * Math.min(56, pitch), low, Math.min(46, pitch - 5), Math.min(46, pitch - 5), { t: show(nums[k]), size: Math.min(22, size), r: 23, c: st.end ? "g2" : "g0", fill: "tint", on: true, from: [X(k), y] }));
    }
    if (st.tally) {
      const p = Math.min(84, (W - 4) / st.tally.length);
      st.tally.forEach(([v, times], k) => {
        const x = W / 2 + (k - (st.tally.length - 1) / 2) * p;
        g.box("t" + k, x, low - 12, Math.min(50, p - 6), 40, { t: show(v), size: Math.min(20, p * .4), c: "g3", fill: "tint", r: 6 });
        g.text("tt" + k, x, low + 22, `×${times}`, { c: "g3", bold: true });
      });
    }
    g.text("floor", 0, low + 56, "");
  },
};
