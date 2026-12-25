const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 27, Remove Element. Every number that may stay is written to the next free cell at the front, and the unwanted value is simply skipped. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointer algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 2, 2, 3, 0, 4, 2], 2] },
    all: { name: ["Bỏ hết", "Remove everything"], input: [[6, 6, 6], 6] },
    none: { name: ["Không có gì để bỏ", "Nothing to remove"], input: [[4, 1, 7, 3], 5] },
  },
  random() {
    const val = Math.floor(Math.random() * 5);
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.random() < .35 ? val : Math.floor(Math.random() * 7)), val];
  },
  code: [
    "k = 0  # next slot for a kept value",
    "for x in nums:",
    "    if x != val:",
    "        nums[k] = x",
    "        k += 1",
    "return k",
  ],

  record([input, val]) {
    // A copy gets a new id, so it is seen flying from the cell it was read from.
    const n = input.length, items = input.map((v, id) => ({ v, id })), goal = input.filter((v) => v !== val), total = goal.length, steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, items: items.map((x) => ({ ...x })), ...extra }), list = (a) => a.length ? a.join(", ") : "—";

    push(0, [`Bỏ mọi số ${val}`, `Remove every ${val}`], [`Mảng có ${n} số. Hãy dồn các số <b>khác ${val}</b> về đầu mảng, rồi trả về có bao nhiêu số như vậy.`, `The array holds ${n} number${n === 1 ? "" : "s"}. Bring those that are <b>not ${val}</b> to the front and return how many there are.`], { marks: true });
    push(0, [`Ở đây còn ${total} số`, `Here ${total} ${total === 1 ? "stays" : "stay"}`], total ? [`Giữ lại <b>${list(goal)}</b>. Phần phía sau chứa gì cũng được.`, `Keep <b>${list(goal)}</b>. Whatever lies behind them does not matter.`] : ["Không giữ lại số nào, nên trả về <b>0</b>.", "Nothing is kept, so return <b>0</b>."], { marks: true, faded: true });
    const first = input.indexOf(val);
    push(1, ["Xóa rồi dồn cả mảng?", "Delete, then shift everything?"], [`Mỗi lần xóa một số, mọi số phía sau phải <b>dịch một ô</b>. Nhiều số cần xóa thì tốn <b>O(n²)</b>.`, "Each deletion makes everything behind it <b>shift by one</b>. With many deletions that is <b>O(n²)</b>."], { shift: first < 0 ? undefined : first });
    push(1, ["Đừng xóa, hãy giữ", "Do not delete, keep"], [`Số ${val} không cần đụng tới. Chỉ cần <b>chép các số muốn giữ</b> vào lần lượt ô 0, 1, 2…`, `The ${val}s need no work at all. Just <b>copy the numbers we keep</b> into cells 0, 1, 2…`], { marks: true });

    let k = 0;
    push(2, ["k là ô trống tiếp theo", "k is the next free slot"], ["Chưa giữ số nào nên <b>k = 0</b>. Một người đọc đi qua từng số.", "Nothing is kept yet, so <b>k = 0</b>. A reader walks over the numbers."], { k, i: n ? 0 : undefined, lines: [0] });
    for (let i = 0; i < n; i++) {
      const v = input[i];
      if (v === val) {
        push(2, [`Ô ${i}: ${v} cần bỏ`, `Cell ${i}: ${v} has to go`], [`Chỉ việc <b>bỏ qua</b>. k vẫn ở ô ${k}.`, `Just <b>skip it</b>. k stays at cell ${k}.`], { i, k, skip: true, lines: [1, 2] });
        continue;
      }
      const moved = i !== k;
      if (moved) items[k] = { v, id: n + i, from: i };
      k++;
      push(2, [`Ô ${i}: giữ ${v}`, `Cell ${i}: keep ${v}`], moved ? [`Chép ${v} vào ô <b>${k - 1}</b>, rồi k tiến lên ${k}.`, `Copy ${v} into cell <b>${k - 1}</b>, then k moves on to ${k}.`] : [`Nó đã nằm đúng ô ${k - 1}. k tiến lên ${k}.`, `It already sits in cell ${k - 1}. k moves on to ${k}.`], { i, k, wrote: k - 1, lines: [1, 2, 3, 4] });
    }
    const answer = items.slice(0, k).map((x) => x.v);
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from filtering");

    push(3, ["Xong", "Done"], [`Trả về <b>${k}</b>. Các số được giữ: ${list(answer)}.`, `Return <b>${k}</b>. The numbers kept: ${list(answer)}.`], { k, end: true, lines: [5] });
    push(3, ["Có ghi đè lên số chưa đọc không?", "Could we overwrite something unread?"], ["Không. k chỉ tăng khi người đọc cũng tiến, nên <b>k không bao giờ vượt người đọc</b>.", "No. k only grows when the reader moves too, so <b>k never gets ahead of the reader</b>."], { k, end: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi số đọc một lần: thời gian <b>O(n)</b>. Chỉ thêm một biến: bộ nhớ <b>O(1)</b>.", "Each number is read once: <b>O(n)</b> time. One extra variable: <b>O(1)</b> memory."], { k, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Lọc tại chỗ nghĩa là <b>ghi lại những gì muốn giữ</b>, không phải xóa những gì muốn bỏ.", "Filtering in place means <b>writing what you keep</b>, not deleting what you drop."], { k, end: true });
    return { n, val, answer, steps };
  },

  draw(st, g, { n, val }) {
    const { W } = g, pitch = Math.min(84, (W - 4) / Math.max(1, n)), c = Math.min(60, pitch - 5), y = 100, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, walk = st.k !== undefined;
    if (!n) g.text("none", W / 2, y, ["mảng rỗng", "empty array"], { size: 18 });
    st.items.forEach(({ v, id, from }, k) => {
      const kept = walk ? k < st.k : st.marks && v !== val, bad = v === val && !kept && !(walk && st.i !== undefined && k < st.i), hot = st.i === k && !st.end;
      g.box("v" + id, X(k), y, c, c, { t: String(v), size: c * .46, c: st.shift === k ? "red" : kept ? "g2" : bad ? "red" : hot ? "g0" : "line", fill: kept ? "tint" : "pane", dash: bad, on: hot || st.wrote === k || st.shift === k, pop: st.wrote === k, dim: (st.end || st.faded) && !kept && .4, from: from === undefined ? undefined : [X(from), y] });
      g.text("n" + k, X(k), y + c / 2 + 16, String(k), { size: 14 });
      if (st.shift !== undefined && k > st.shift) g.line("m" + k, X(k), y - c / 2 - 6, X(k - 1) + 4, y - c / 2 - 8, { bend: -10, arrow: true, c: "red", w: 2 });
    });
    const low = y + c / 2 + 28;
    if (walk && n) {
      if (!st.end) g.tag("i", X(st.i), y - c / 2 - 8, y - c / 2 - 42, ["đọc", "read"], st.skip ? "red" : "g0");
      if (st.k < n) g.tag("k", X(st.k), low, low + 40, "k", "g2");
    }
    g.text("floor", 0, low + 46, "");
  },
};
