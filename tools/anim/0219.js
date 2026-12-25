const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 219, Contains Duplicate II. A map keeps the latest index of every value, and only that one can be close enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 1, 2, 2], 2] },
    far: { name: ["Trùng nhưng quá xa", "Repeats too far apart"], input: [[1, 2, 3, 1, 2, 3], 2] },
    edge: { name: ["Vừa đủ gần", "Just close enough"], input: [[4, 8, 6, 4], 3] },
  },
  random() { return [Array.from({ length: 4 + Math.floor(Math.random() * 5) }, () => 1 + Math.floor(Math.random() * 6)), 1 + Math.floor(Math.random() * 3)]; },
  code: [
    "last = {}  # value -> latest index",
    "for i, x in enumerate(nums):",
    "    if x in last and i - last[x] <= k:",
    "        return True",
    "    last[x] = i",
    "return False",
  ],

  record([nums, k]) {
    const n = nums.length, steps = [], last = [], show = (v) => String(v).replace("-", "−");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, last: last.map((e) => [...e]), ...extra });
    let first;
    for (let j = 0; j < n && !first; j++) for (let i = Math.max(0, j - k); i < j; i++) if (nums[i] === nums[j]) first = [i, j];

    push(0, [`Hai số giống nhau, cách nhau tối đa ${k}`, `Two equal numbers at most ${k} apart`], ["Tìm hai ô có <b>cùng giá trị</b> và khoảng cách giữa hai vị trí <b>không quá k</b>.", "Find two cells with <b>the same value</b> whose positions are <b>at most k apart</b>."]);
    push(0, first ? ["Ở đây là có", "Here there are"] : ["Ở đây là không", "Here there are not"], first ? [`Số <b>${show(nums[first[0]])}</b> ở ô ${first[0]} và ô ${first[1]}, cách nhau ${first[1] - first[0]}.`, `<b>${show(nums[first[0]])}</b> sits in cells ${first[0]} and ${first[1]}, ${first[1] - first[0]} apart.`] : [new Set(nums).size < n ? "Có số trùng, nhưng chúng <b>ở quá xa nhau</b>." : "Mọi số đều khác nhau.", new Set(nums).size < n ? "Some numbers repeat, but <b>too far apart</b>." : "All the numbers are different."], { pair: first });
    push(1, ["Với mỗi ô, nhìn lại k ô trước?", "For each cell, look back over k cells?"], ["Đúng, nhưng tốn <b>O(n·k)</b>. Khi k lớn thì chậm.", "Correct, but it costs <b>O(n·k)</b>. Slow when k is large."], { back: Math.min(n - 1, k), k });
    push(1, ["Chỉ lần gặp gần nhất là đáng nhớ", "Only the latest sighting matters"], ["Nếu ô gần nhất còn quá xa thì các ô cũ hơn <b>càng xa hơn</b>. Vậy mỗi giá trị chỉ cần nhớ <b>một vị trí</b>.", "If even the latest one is too far, older ones are <b>further still</b>. So one <b>single index</b> per value is enough."]);

    let answer = false;
    push(2, ["Bảng còn trống", "The map is empty"], ["Bảng ghi: giá trị → vị trí gặp <b>gần nhất</b>.", "It will hold: value → <b>latest</b> index."], { map: true, lines: [0] });
    for (let i = 0; i < n; i++) {
      const x = nums[i], e = last.find((r) => r[0] === x);
      if (e && i - e[1] <= k) {
        answer = true;
        push(2, [`Gặp lại ${show(x)}, cách ${i - e[1]}`, `${show(x)} again, ${i - e[1]} apart`], [`${i} − ${e[1]} = <b>${i - e[1]}</b>, không quá ${k}. <b>Tìm thấy.</b>`, `${i} − ${e[1]} = <b>${i - e[1]}</b>, within ${k}. <b>Found it.</b>`], { map: true, i, prev: e[1], ok: true, lines: [1, 2, 3] });
        break;
      }
      const old = e?.[1];
      if (e) e[1] = i; else last.push([x, i]);
      push(2, e ? [`Gặp lại ${show(x)}, nhưng cách ${i - old}`, `${show(x)} again, but ${i - old} apart`] : [`${show(x)} chưa gặp`, `${show(x)} is new`], e ? [`${i} − ${old} = <b>${i - old}</b>, lớn hơn ${k}: quá xa. Sửa vị trí trong bảng thành <b>${i}</b>.`, `${i} − ${old} = <b>${i - old}</b>, more than ${k}: too far. Update its index to <b>${i}</b>.`] : [`Ghi lại: ${show(x)} ở ô <b>${i}</b>.`, `Note it: ${show(x)} is in cell <b>${i}</b>.`], { map: true, i, prev: old, wrote: x, lines: [1, 2, 4] });
    }
    if (answer !== Boolean(first)) throw new Error("recorded run differs from looking back over k cells");

    const end = { map: true, pair: first, end: true };
    push(3, ["Xong", "Done"], answer ? ["Trả về <b>true</b>.", "Return <b>true</b>."] : ["Không có cặp nào đủ gần. Trả về <b>false</b>.", "No pair is close enough. Return <b>false</b>."], { ...end, lines: [answer ? 3 : 5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số tra một lần: thời gian <b>O(n)</b>. Bảng chứa mỗi giá trị một dòng: bộ nhớ <b>O(n)</b>.", "One lookup per number: <b>O(n)</b> time. One entry per value: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi cần khoảng cách <b>nhỏ nhất</b> tới một giá trị cũ, chỉ cần nhớ <b>vị trí mới nhất</b> của nó.", "When you need the <b>smallest</b> distance to an old value, keep only its <b>latest index</b>."], end);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, pitch = Math.min(76, (W - 4) / Math.max(4, n)), c = Math.min(56, pitch - 5), y = 102, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−"), size = (v, w = c) => Math.min(w * .46, (w - 5) / show(v).length * 1.7);
    nums.forEach((v, k) => {
      const now = st.i === k, twin = st.pair?.includes(k), old = st.prev === k, col = twin || st.ok && (now || old) ? "g2" : now ? "g0" : old ? "red" : st.back !== undefined && k === st.back ? "g0" : st.back !== undefined && k < st.back ? "red" : "line";
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: size(v), c: col, fill: col === "line" ? "pane" : "tint", on: now || twin || old, pop: now });
      g.text("n" + k, X(k), y + c / 2 + 15, String(k), { size: 14, c: now || old ? "ink" : "soft", bold: now || old });
    });
    const arc = st.pair && !st.map || st.end ? st.pair : st.prev !== undefined ? [st.prev, st.i] : undefined;
    if (arc) {
      const good = st.ok || st.pair, h = Math.min(34, 14 + (arc[1] - arc[0]) * 5);
      g.line("arc", X(arc[0]), y - c / 2 - 6, X(arc[1]), y - c / 2 - 6, { bend: h, c: good ? "g2" : "red", w: 3 });
      g.text("gap", (X(arc[0]) + X(arc[1])) / 2, y - c / 2 - h - 21, String(arc[1] - arc[0]), { size: 17, c: good ? "g2" : "red", bold: true });
    }
    const m = new Set(nums).size, low = y + c / 2 + 74, w = Math.min(72, (W - 4) / Math.max(4, m)), left = W / 2 - w * m / 2;
    if (st.map) {
      g.text("lm", left + 3, low - 26, ["giá trị → vị trí gần nhất", "value → latest index"], { a: "start", size: 15, c: "g1", bold: true });
      if (!st.last.length) g.text("me", left + 3, low + 8, ["trống", "empty"], { a: "start", size: 15 });
      st.last.forEach(([v, i], k) => {
        const hot = nums[st.i] === v;
        g.box("k" + k, left + (k + .5) * w, low + 8, w - 6, 34, { t: show(v), size: Math.min(18, size(v, w - 6)), c: "g1", fill: "tint", on: hot });
        g.box("i" + k, left + (k + .5) * w, low + 46, w - 6, 34, { t: String(i), size: 17, c: hot ? st.ok ? "g2" : "g0" : "line", on: hot });
      });
    }
    g.text("floor", 0, low + 70, "");
  },
};
