const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 283, Move Zeroes. A reader walks ahead and swaps every non-zero number back to the writer, so the zeroes drift to the end. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointer algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 0, 3, 12]] },
    long: { name: ["Nhiều số 0 liền nhau", "Zeroes in a row"], input: [[4, 0, 0, 7, 0, 2, 5]] },
    none: { name: ["Không có số 0", "No zeroes"], input: [[3, 1, 2]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.random() < .45 ? 0 : Math.floor(Math.random() * 24) - 4)];
  },
  code: [
    "write = 0  # nums[:write] holds the non-zeroes so far",
    "for read in range(len(nums)):",
    "    if nums[read] != 0:",
    "        nums[write], nums[read] = nums[read], nums[write]",
    "        write += 1",
  ],

  record([input]) {
    // A number keeps its id when it is swapped, so it is seen moving.
    const n = input.length, items = input.map((v, id) => ({ v, id })), steps = [], show = (v) => String(v).replace("-", "−");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, items: items.map((x) => ({ ...x })), ...extra });
    const solid = input.filter((v) => v !== 0), zeros = n - solid.length, goal = [...solid, ...Array(zeros).fill(0)];
    const sorted = [...input.map((v, id) => ({ v, id })).filter((x) => x.v !== 0), ...input.map((v, id) => ({ v, id })).filter((x) => x.v === 0)];

    push(0, ["Dồn mọi số 0 về cuối", "Move every zero to the end"], [`Mảng có ${n} số. Đưa các số 0 về cuối, còn các số khác phải <b>giữ nguyên thứ tự</b> với nhau.`, `The array holds ${n} number${n === 1 ? "" : "s"}. Send the zeroes to the end while the others <b>keep their order</b>.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${goal.map(show).join(", ")}</b>. Phải làm ngay trong mảng, không được tạo mảng khác.`, `<b>${goal.map(show).join(", ")}</b>. It must happen in place, without a second array.`], { items: sorted, kept: solid.length });

    const first = input.indexOf(0);
    push(1, ["Gặp số 0 thì rút ra, dồn lại?", "Pull each zero out and close the gap?"], first < 0 ? ["Mỗi lần rút một số 0, mọi số phía sau phải dịch một ô. Nhiều số 0 thì tốn <b>O(n²)</b>.", "Each zero pulled out makes everything behind it shift by one. With many zeroes that is <b>O(n²)</b>."] : [`Rút số 0 ở ô ${first} thì <b>mọi số phía sau phải dịch một ô</b>. Nhiều số 0 thì tốn <b>O(n²)</b>.`, `Pull out the zero in cell ${first} and <b>everything behind it shifts by one</b>. With many zeroes that is <b>O(n²)</b>.`], { shift: first < 0 ? undefined : first });
    push(1, ["Đừng đuổi theo số 0", "Do not chase the zeroes"], ["Hãy lo cho các số <b>khác 0</b>: đưa từng số về chỗ trống gần đầu nhất. Khi chúng đã đứng gọn ở đầu, số 0 <b>tự nằm ở cuối</b>.", "Look after the <b>non-zeroes</b> instead: bring each one to the front-most free place. Once they are packed, the zeroes <b>are at the end by themselves</b>."], { marks: true });

    let write = 0, swaps = 0;
    push(2, ["Một người đọc, một người ghi", "One reads, one writes"], ["<b>read</b> xem từng số. <b>write</b> là chỗ dành cho số khác 0 tiếp theo. Cả hai bắt đầu từ ô 0.", "<b>read</b> looks at every number. <b>write</b> is the place for the next non-zero. Both start at cell 0."], { read: 0, write, lines: [0] });
    for (let read = 0; read < n; read++) {
      const v = items[read].v;
      if (v === 0) {
        push(2, [`Ô ${read}: số 0, bỏ qua`, `Cell ${read}: a zero, skip it`], [`read đi tiếp, còn write <b>đứng chờ ở ô ${write}</b>.`, `read moves on while write <b>waits at cell ${write}</b>.`], { read, write, lines: [1, 2] });
        continue;
      }
      if (read === write) {
        write++;
        push(2, [`Ô ${read}: ${show(v)} đã đúng chỗ`, `Cell ${read}: ${show(v)} is already in place`], ["Chưa gặp số 0 nào nên hai con trỏ đứng cùng ô. <b>Cả hai cùng tiến.</b>", "No zero so far, so both pointers share a cell. <b>Both move on.</b>"], { read, write, wrote: read, lines: [1, 2, 3, 4] });
        continue;
      }
      push(2, [`Ô ${read}: ${show(v)} khác 0`, `Cell ${read}: ${show(v)} is not zero`], [`Chỗ của nó là ô ${write}, nơi đang có một số 0. <b>Đổi chỗ hai số.</b>`, `Its place is cell ${write}, which holds a zero. <b>Swap the two.</b>`], { read, write, swap: true, lines: [1, 2, 3] });
      [items[write], items[read]] = [items[read], items[write]];
      write++;
      swaps++;
      push(2, [`${show(v)} về ô ${write - 1}`, `${show(v)} lands in cell ${write - 1}`], [`Số 0 lùi ra sau. Đã có <b>${write}</b> số khác 0 nằm gọn ở đầu.`, `The zero moves back. Now <b>${write}</b> non-zero${write === 1 ? " is" : "es are"} packed at the front.`], { read, write, wrote: write - 1, lines: [3, 4] });
    }
    const answer = items.map((x) => x.v);
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from filtering twice");

    const end = { kept: write };
    push(3, ["Xong", "Done"], swaps ? [`Mảng giờ là <b>${answer.map(show).join(", ")}</b>, sau ${swaps} lần đổi chỗ.`, `The array is now <b>${answer.map(show).join(", ")}</b>, after ${swaps} swap${swaps === 1 ? "" : "s"}.`] : [`Mảng vẫn là <b>${answer.map(show).join(", ")}</b>: không cần đổi chỗ nào.`, `The array is still <b>${answer.map(show).join(", ")}</b>: no swap was needed.`], end);
    push(3, ["Vì sao thứ tự không bị xáo trộn?", "Why does the order survive?"], ["Giữa write và read <b>luôn chỉ có số 0</b>. Mỗi lần đổi, số khác 0 chỉ nhảy qua các số 0, không vượt qua số nào khác.", "Between write and read there are <b>only zeroes</b>. A swapped number jumps over zeroes and never passes another non-zero."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi số được đọc đúng một lần: thời gian <b>O(n)</b>. Chỉ thêm hai con trỏ: bộ nhớ <b>O(1)</b>.", "Each number is read once: <b>O(n)</b> time. Just two pointers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn đẩy thứ gì về cuối, hãy <b>gom những thứ còn lại về đầu</b>. Một con trỏ đọc và một con trỏ ghi là đủ.", "To push something to the end, <b>gather everything else at the front</b>. One reading and one writing pointer are enough."], end);
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, pitch = Math.min(92, (W - 4) / n), c = Math.min(62, pitch - 5), y = 104, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−");
    const walk = st.write !== undefined, limit = walk ? st.write : st.kept;
    st.items.forEach(({ v, id }, k) => {
      const zero = v === 0, kept = limit !== undefined ? k < limit : st.marks && !zero, hot = walk && k === st.read, target = st.swap && k === st.write, pulled = st.shift === k;
      g.box("v" + id, X(k), y, c, c, { t: show(v), size: Math.min(27, c * .46, c * 1.6 / show(v).length), c: hot && !kept || pulled ? "red" : target ? "g0" : kept ? "g2" : zero ? "g1" : "line", fill: kept ? "tint" : "pane", dash: zero, on: hot || target || pulled || st.wrote === k, pop: st.wrote === k, ink: zero ? "g1" : undefined });
      g.text("n" + k, X(k), y + c / 2 + 16, String(k), { size: 14 });
      if (st.shift !== undefined && k > st.shift) g.line("m" + k, X(k), y - c / 2 - 6, X(k - 1) + 4, y - c / 2 - 8, { bend: -10, arrow: true, c: "red", w: 2 });
    });
    const low = y + c / 2 + 28;
    if (walk) {
      g.tag("read", X(st.read), y - c / 2 - 8, y - c / 2 - 44, ["read đọc", "read"], "red");
      if (st.write < n) g.tag("write", X(st.write), low, low + 44, ["write ghi", "write"], "g0");
      if (st.swap) g.line("swap", X(st.read), low + 2, X(st.write) + 6, low + 2, { bend: Math.min(20, 8 + (st.read - st.write) * 3), arrow: true, c: "red", w: 3 });
    }
    if (st.kept !== undefined && n) {
      if (st.kept) g.text("a", Math.max(34, (X(0) + X(st.kept - 1)) / 2), low + 10, ["khác 0", "non-zero"], { c: "g2", bold: true, size: 15 });
      if (st.kept < n) g.text("b", Math.min(W - 22, (X(st.kept) + X(n - 1)) / 2), low + 10, ["số 0", "zero"], { c: "g1", bold: true, size: 15 });
    }
    g.text("floor", 0, low + 50, "");
  },
};
