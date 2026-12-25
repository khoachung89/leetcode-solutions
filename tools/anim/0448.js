const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 448, Find All Numbers Disappeared in an Array. Each value marks its own slot by making it negative, so slots still positive reveal the missing numbers. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like an in-place marking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 2, 7, 8, 2, 3, 1]] },
    same: { name: ["Toàn số giống nhau", "All the same"], input: [[5, 5, 5, 5, 5]] },
    full: { name: ["Không thiếu số nào", "Nothing missing"], input: [[2, 1, 3]] },
  },
  random() { const n = 3 + Math.floor(Math.random() * 6); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * n))]; },
  code: [
    "for x in nums:",
    "    i = abs(x) - 1",
    "    if nums[i] > 0:",
    "        nums[i] = -nums[i]",
    "return [i + 1 for i, x in enumerate(nums) if x > 0]",
  ],

  record([nums]) {
    const n = nums.length, a = [...nums], plain = Array.from({ length: n }, (_, k) => k + 1).filter((v) => !nums.includes(v)), steps = [], show = (v) => String(v).replace("-", "−");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a: [...a], ...extra });

    push(0, [`Số nào trong 1..${n} bị thiếu?`, `Which of 1..${n} are missing?`], [`Mảng có ${n} ô, mỗi ô là một số từ 1 tới ${n}. Có số lặp lại nên <b>có số vắng mặt</b>.`, `The array has ${n} cells, each a number from 1 to ${n}. Where some repeat, <b>others are absent</b>.`]);
    push(0, plain.length ? [`Ở đây thiếu ${plain.join(", ")}`, `Here ${plain.join(", ")} ${plain.length === 1 ? "is" : "are"} missing`] : ["Ở đây không thiếu số nào", "Here nothing is missing"], plain.length ? ["Chúng không xuất hiện ở ô nào cả.", "They do not appear in any cell."] : ["Mỗi số có mặt đúng một lần.", "Every number appears exactly once."]);
    push(1, ["Dùng một tập hợp?", "Use a set?"], ["Dễ, nhưng tốn <b>O(n)</b> bộ nhớ. Đề thách làm <b>không cần bộ nhớ thêm</b>.", "Easy, but it takes <b>O(n)</b> memory. The challenge is to use <b>no extra memory</b>."]);
    push(1, ["Dấu trừ là một dấu tích miễn phí", "A minus sign is a free tick mark"], ["Mọi số đều dương, nên <b>dấu</b> đang bỏ không. Số v sẽ đánh dấu vào <b>ô thứ v</b>: đổi ô đó thành số âm.", "All the numbers are positive, so the <b>sign</b> is unused. Value v ticks <b>slot v</b> by making it negative."]);

    push(2, ["Chưa ô nào được đánh dấu", "No slot is ticked yet"], ["Số nhỏ dưới mỗi ô là <b>số mà ô đó đại diện</b>.", "The small number under a slot is <b>the value it stands for</b>."], { lines: [0] });
    nums.forEach((_, k) => {
      const x = a[k], v = Math.abs(x), fresh = a[v - 1] > 0;
      if (fresh) a[v - 1] = -a[v - 1];
      const abs = x < 0 ? [`Ô này đã mang dấu trừ, nhưng giá trị thật vẫn là <b>${v}</b>. `, `This cell already has a minus, but its real value is still <b>${v}</b>. `] : ["", ""];
      push(2, fresh ? [`Có số ${v}: đánh dấu ô ${v}`, `${v} is here: tick slot ${v}`] : [`Lại gặp số ${v}`, `${v} again`], fresh ? [`${abs[0]}Ô ${v} thành <b>${show(a[v - 1])}</b>.`, `${abs[1]}Slot ${v} becomes <b>${show(a[v - 1])}</b>.`] : [`${abs[0]}Ô ${v} đã âm sẵn. <b>Không đổi dấu lần nữa</b>, kẻo mất dấu.`, `${abs[1]}Slot ${v} is negative already. <b>Do not flip it back</b>, or the tick is lost.`], { k, slot: v - 1, fresh, lines: fresh ? [0, 1, 2, 3] : [0, 1, 2] });
    });
    const answer = a.map((x, k) => x > 0 ? k + 1 : 0).filter(Boolean);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from looking values up");
    push(2, answer.length ? [`Các ô còn dương: ${answer.join(", ")}`, `Slots still positive: ${answer.join(", ")}`] : ["Không còn ô nào dương", "No slot is still positive"], answer.length ? ["<b>Không ai đánh dấu chúng</b>, tức là các số đó không có mặt.", "<b>Nobody ticked them</b>, so those values never appeared."] : ["Ô nào cũng được đánh dấu.", "Every slot was ticked."], { find: true, lines: [4] });

    push(3, ["Xong", "Done"], answer.length ? [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], { find: true, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Hai lượt: thời gian <b>O(n)</b>. Đánh dấu ngay trong mảng: bộ nhớ thêm <b>O(1)</b>.", "Two passes: <b>O(n)</b> time. The ticks live in the array: <b>O(1)</b> extra memory."], { find: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Giá trị nằm trong <b>1..n</b>? Mảng có thể <b>tự làm bảng đánh dấu</b> cho chính nó. Bài 41 và 442 cũng dùng cách này.", "Values within <b>1..n</b>? The array can <b>serve as its own checklist</b>. Problems 41 and 442 use this too."], { find: true });
    return { answer, steps };
  },

  draw(st, g, {}) {
    const { W } = g, n = st.a.length, pitch = Math.min(74, (W - 8) / Math.max(n, 4)), c = Math.min(54, pitch - 5), y = 76, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−");
    st.a.forEach((v, k) => {
      const ticked = v < 0, slot = st.slot === k, reader = st.k === k, miss = st.find && !ticked;
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: c * .44, c: miss ? "red" : slot ? st.fresh ? "g2" : "g1" : ticked ? "g2" : "line", fill: ticked || miss ? "tint" : "pane", on: slot || miss });
      g.text("i" + k, X(k), y + c / 2 + 16, String(k + 1), { size: 16, c: miss ? "red" : slot ? "ink" : "soft", bold: slot || miss });
    });
    // The value being read points at the slot it ticks.
    if (st.k !== undefined) {
      const col = st.fresh ? "g2" : "g1";
      if (st.k !== st.slot) g.line("go", X(st.k), y - c / 2 - 5, X(st.slot), y - c / 2 - 5, { bend: (st.slot > st.k ? 1 : -1) * Math.min(38, 14 + Math.abs(st.k - st.slot) * 6), arrow: true, c: col });
      g.tag("x", X(st.k), y + c / 2 + 27, y + c / 2 + 50, ["đọc", "read"], "g0");
    }
    g.text("floor", 0, y + c / 2 + 66, "");
  },
};
