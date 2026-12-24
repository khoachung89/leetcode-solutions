const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 26, Remove Duplicates from Sorted Array. A reader walks ahead and a writer keeps only values that differ from the last one kept. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointer algorithm visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 1, 1, 1, 2, 3, 3]] },
    same: { name: ["Toàn số giống nhau", "All equal"], input: [[5, 5, 5, 5]] },
    unique: { name: ["Không có số trùng", "No duplicates"], input: [[1, 2, 4, 7]] },
  },
  random() {
    let v = Math.floor(Math.random() * 5) - 2;
    return [Array.from({ length: 5 + Math.floor(Math.random() * 5) }, () => v += Math.random() < .5 ? 0 : 1 + Math.floor(Math.random() * 3))];
  },
  code: [
    "k = 1  # nums[:k] holds the distinct values",
    "for i in range(1, len(nums)):",
    "    if nums[i] != nums[k - 1]:",
    "        nums[k] = nums[i]",
    "        k += 1",
    "return k",
  ],

  record([input]) {
    // A copy written into a cell gets a new id, so it is seen flying there from the cell it was read from.
    const n = input.length, items = input.map((v, id) => ({ v, id })), steps = [], show = (v) => String(v).replace("-", "−"), distinct = [...new Set(input)], total = distinct.length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, items: items.map((x) => ({ ...x })), ...extra });
    const firsts = input.map((v, k) => k && input[k - 1] === v ? -1 : k);

    push(0, ["Mỗi số chỉ giữ lại một lần", "Keep each number once"], [`Mảng có ${n} số, <b>đã sắp xếp tăng dần</b>. Bỏ các số trùng, sao cho những số còn lại nằm gọn ở đầu mảng.`, `The array holds ${n} number${n === 1 ? "" : "s"} in <b>sorted order</b>. Drop the duplicates so that what is left sits at the front.`]);
    push(0, [`Ở đây còn ${total} số`, `Here ${total} number${total === 1 ? " stays" : "s stay"}`], [`Giữ lại <b>${distinct.map(show).join(", ")}</b>. Trả về ${total}. Phần phía sau chứa gì cũng được.`, `Keep <b>${distinct.map(show).join(", ")}</b> and return ${total}. Whatever sits behind them does not matter.`], { marks: firsts });
    push(0, ["Phải làm ngay trong mảng", "Do it in place"], ["Chỉ được dùng thêm <b>O(1) bộ nhớ</b>, nên không được chép sang mảng mới.", "Only <b>O(1) extra memory</b> is allowed, so no copying to a new array."]);

    push(1, ["Xóa rồi dồn cả mảng lại?", "Delete, then shift everything?"], ["Mỗi lần xóa một số, mọi số phía sau phải <b>dịch sang trái một ô</b>. Nhiều số trùng thì tốn <b>O(n²)</b>.", "Each deletion moves everything behind it <b>one cell to the left</b>. With many duplicates that is <b>O(n²)</b>."], { shift: firsts.includes(-1) ? firsts.indexOf(-1) : undefined });
    push(1, ["Tận dụng việc đã sắp xếp", "Use the sorted order"], ["Các số bằng nhau luôn <b>đứng cạnh nhau</b>. Muốn biết một số có phải số mới không, chỉ cần so với <b>số vừa giữ lại gần nhất</b>.", "Equal numbers always <b>stand together</b>. To know if a number is new, compare it with <b>the last one we kept</b>."], { groups: true });

    let k = 1;
    push(2, ["Một người đọc, một người ghi", "One reads, one writes"], ["<b>i</b> đọc lần lượt từng số. <b>k</b> là ô sẽ ghi số mới tiếp theo. Số đầu tiên chắc chắn được giữ, nên cả hai bắt đầu từ ô 1.", "<b>i</b> reads the numbers one by one. <b>k</b> is the cell for the next new number. The first number always stays, so both start at cell 1."], { i: 1, k, lines: [0] });
    for (let i = 1; i < n; i++) {
      const v = items[i].v, last = items[k - 1].v, calc = [{ c: "g1", t: [`đang đọc <strong>${show(v)}</strong>`, `reading <strong>${show(v)}</strong>`] }, { c: "g2", t: [`vừa giữ <strong>${show(last)}</strong>`, `last kept <strong>${show(last)}</strong>`] }];
      if (v === last) {
        push(2, [`Ô ${i}: ${show(v)} đã có rồi`, `Cell ${i}: ${show(v)} is a repeat`], [`Bằng số vừa giữ. <b>Bỏ qua</b>, k đứng yên ở ô ${k}.`, `Same as the last one kept. <b>Skip it</b>; k stays at cell ${k}.`], { i, k, skip: true, calc, lines: [1, 2] });
        continue;
      }
      push(2, [`Ô ${i}: ${show(v)} là số mới`, `Cell ${i}: ${show(v)} is new`], [`Khác ${show(last)}, nên <b>phải giữ lại</b>.`, `It differs from ${show(last)}, so <b>it stays</b>.`], { i, k, fresh: true, calc, lines: [1, 2] });
      const moved = i !== k;
      if (moved) items[k] = { v, id: n + i, from: i };
      k++;
      push(2, [`Ghi ${show(v)} vào ô ${k - 1}`, `Write ${show(v)} into cell ${k - 1}`], moved ? [`Số cũ ở ô này không còn cần nữa. Giờ đã giữ <b>${k}</b> số.`, `The old number there is no longer needed. We now keep <b>${k}</b>.`] : [`Nó đã nằm sẵn ở đó. Giờ đã giữ <b>${k}</b> số.`, `It is already there. We now keep <b>${k}</b>.`], { i, k, wrote: k - 1, lines: [3, 4] });
    }
    const answer = items.slice(0, k).map((x) => x.v);
    if (answer.join() !== distinct.join()) throw new Error("recorded run differs from a set");

    push(3, ["Xong", "Done"], [`Trả về <b>${k}</b>. ${k} ô đầu là ${answer.map(show).join(", ")}.`, `Return <b>${k}</b>. The first ${k === 1 ? "cell holds" : `${k} cells hold`} ${answer.map(show).join(", ")}.`], { k, end: true, lines: [5] });
    push(3, ["Có ghi đè mất số chưa đọc không?", "Can we overwrite something unread?"], ["Không. Người ghi <b>không bao giờ vượt người đọc</b>: k luôn nhỏ hơn hoặc bằng i khi ghi.", "No. The writer <b>never gets ahead of the reader</b>: k is at most i whenever we write."], { k, end: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi số được đọc đúng một lần: thời gian <b>O(n)</b>. Chỉ thêm hai biến: bộ nhớ <b>O(1)</b>.", "Each number is read once: <b>O(n)</b> time. Just two extra variables: <b>O(1)</b> memory."], { k, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần lọc một mảng tại chỗ? Dùng <b>một con trỏ đọc và một con trỏ ghi</b>. Phần trước con trỏ ghi luôn là kết quả đúng tới lúc này.", "Filtering an array in place? Use <b>one pointer to read and one to write</b>. Everything before the writer is the correct result so far."], { k, end: true });
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, pitch = Math.min(84, (W - 4) / n), c = Math.min(60, pitch - 5), y = 104, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−");
    const walk = st.k !== undefined;
    st.items.forEach(({ v, id, from }, k) => {
      const kept = walk ? k < st.k : st.marks?.includes(k), hot = walk && k === st.i && !st.end, twin = (st.skip || st.fresh) && k === st.k - 1, gone = st.end && !kept || st.marks && !kept;
      const group = st.groups && k && st.items[k - 1].v === v, c1 = st.shift === k ? "red" : hot && !kept ? "red" : kept ? "g2" : "line";
      g.box("v" + id, X(k), y, c, c, { t: show(v), size: Math.min(26, c * .48), c: c1, fill: kept ? "tint" : "pane", on: hot || twin || st.wrote === k || st.shift === k, pop: st.wrote === k, dim: gone && .4, from: from === undefined ? undefined : [X(from), y] });
      g.text("n" + k, X(k), y + c / 2 + 15, String(k), { size: 14 });
      if (group) g.line("j" + k, X(k - 1), y - c / 2 - 6, X(k), y - c / 2 - 6, { bend: 10, c: "g1", w: 3 });
      if (st.shift !== undefined && k > st.shift) g.line("m" + k, X(k), y - c / 2 - 6, X(k - 1) + 4, y - c / 2 - 8, { bend: -10, arrow: true, c: "red", w: 2 });
    });
    if (walk) {
      if (!st.end && st.i < n) {
        g.tag("i", X(st.i), y - c / 2 - 6, y - c / 2 - 42, ["i đọc", "i reads"], "red");
        if (st.skip || st.fresh) g.line("cmp", X(st.k - 1), y + c / 2 + 28, X(st.i), y + c / 2 + 28, { bend: -Math.min(16, 6 + (st.i - st.k) * 3), c: st.skip ? "soft" : "g2", w: 3, dash: st.skip });
      }
      if (st.k < n) g.tag("k", X(st.k), y + c / 2 + 26, y + c / 2 + 82, ["k ghi", "k writes"], "g0");
      g.text("keep", W / 2, y + c / 2 + 112, [`đã giữ: ${st.items.slice(0, st.k).map((x) => show(x.v)).join(", ")}`, `kept: ${st.items.slice(0, st.k).map((x) => show(x.v)).join(", ")}`], { size: 17, c: "g2", bold: true });
    }
    g.text("floor", 0, y + c / 2 + 114, "");
  },
};
