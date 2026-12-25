const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 88, Merge Sorted Array. The larger of the two last values is written into the free space at the back, so nothing unread is overwritten. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointer merge visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 6, 0, 0, 0], 3, [2, 5, 7], 3] },
    front: { name: ["nums2 nhỏ hơn hết", "nums2 is all smaller"], input: [[4, 5, 6, 0, 0], 3, [1, 2], 2] },
    empty: { name: ["nums1 không có số nào", "nums1 has no values"], input: [[0, 0], 0, [3, 8], 2] },
  },
  random() {
    const list = (k) => { let v = Math.floor(Math.random() * 5) - 1; return Array.from({ length: k }, () => v += Math.floor(Math.random() * 4)); };
    const m = 1 + Math.floor(Math.random() * 4), n = 1 + Math.floor(Math.random() * 4);
    return [[...list(m), ...Array(n).fill(0)], m, list(n), n];
  },
  code: [
    "i, j = m - 1, n - 1",
    "for write in range(m + n - 1, -1, -1):",
    "    if j < 0: break",
    "    if i >= 0 and nums1[i] > nums2[j]:",
    "        nums1[write] = nums1[i]; i -= 1",
    "    else:",
    "        nums1[write] = nums2[j]; j -= 1",
  ],

  record([nums1, m, B, n]) {
    // cells: what each slot of nums1 holds, as {v, id, from}; null is a free slot. A copy gets a new id so it is seen flying in.
    const N = m + n, A = nums1.slice(0, m), cells = Array.from({ length: N }, (_, k) => k < m ? { v: A[k], id: "a" + k } : null), steps = [], show = (v) => String(v).replace("-", "−"), row = (a) => a.length ? a.map(show).join(", ") : "—";
    let i = m - 1, j = n - 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cells: cells.map((x) => x && { ...x }), i, j, ...extra });
    const goal = [...A, ...B].sort((a, b) => a - b);

    push(0, ["Trộn nums2 vào nums1", "Merge nums2 into nums1"], [`Hai mảng đã sắp xếp. nums1 có sẵn <b>${n} ô trống</b> ở cuối, vừa đủ cho nums2.`, `Both arrays are sorted. nums1 has <b>${n} free cell${n === 1 ? "" : "s"}</b> at the end, just enough for nums2.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`nums1 phải thành <b>${row(goal)}</b>, không dùng mảng khác.`, `nums1 has to become <b>${row(goal)}</b>, with no other array.`]);
    push(1, ["Trộn từ đầu?", "Merge from the front?"], m && n ? ["Ghi vào ô 0 sẽ <b>đè mất</b> số của nums1 chưa dùng tới. Phải chép nums1 ra chỗ khác trước.", "Writing into cell 0 would <b>wipe out</b> a value of nums1 we still need. We would have to copy nums1 first."] : ["Nói chung, ghi vào ô 0 sẽ <b>đè mất</b> số của nums1 chưa dùng tới.", "In general, writing into cell 0 would <b>wipe out</b> a value of nums1 we still need."], { front: m > 0 && n > 0 });
    push(1, ["Chỗ trống ở cuối, vậy đi từ cuối", "The space is at the back, so start there"], ["Số lớn nhất phải nằm ở <b>ô cuối cùng</b>. Nó là một trong hai số cuối của hai mảng.", "The largest value belongs in <b>the last cell</b>. It is one of the two last values."], { tails: true });

    push(2, ["Hai con trỏ ở hai số cuối", "Two pointers on the last values"], ["i đứng ở số cuối của nums1, j ở số cuối của nums2. Ghi từ <b>phải sang trái</b>.", "i is on the last value of nums1, j on the last of nums2. We write from <b>right to left</b>."], { tails: true, w: N - 1, lines: [0] });
    let w = N - 1;
    for (; w >= 0 && j >= 0; w--) {
      const one = i >= 0 && cells[i].v > B[j], a = i >= 0 ? cells[i].v : null, b = B[j], x = one ? a : b, spot = w;
      const from = one ? [0, i] : [1, j];
      if (one) { cells[w] = i === w ? cells[w] : { v: x, id: "m" + w, from }; if (i !== w) cells[i] = null; i--; } else { cells[w] = { v: x, id: "m" + w, from }; j--; }
      push(2, a === null ? [`nums1 đã hết: lấy ${show(b)}`, `nums1 is used up: take ${show(b)}`] : [`So ${show(a)} và ${show(b)}: lấy ${show(x)}`, `${show(a)} or ${show(b)}: take ${show(x)}`], [`Ghi <b>${show(x)}</b> vào ô ${spot}. ${a !== null && a === b ? "Bằng nhau thì lấy từ nums2." : ""} ${one ? "i" : "j"} lùi một bước.`.replace(/  +/, " "), `Write <b>${show(x)}</b> into cell ${spot}. ${a !== null && a === b ? "On a tie we take nums2." : ""} ${one ? "i" : "j"} steps back.`.replace(/  +/, " ")], { tails: true, w: spot, wrote: spot, lines: one ? [1, 3, 4] : [1, 5, 6] });
    }
    push(2, ["nums2 đã hết", "nums2 is used up"], i >= 0 ? [`Các số còn lại của nums1 (<b>${row(cells.slice(0, i + 1).map((x) => x.v))}</b>) đã nằm đúng chỗ. <b>Dừng.</b>`, `What is left of nums1 (<b>${row(cells.slice(0, i + 1).map((x) => x.v))}</b>) is already in place. <b>Stop.</b>`] : ["Mọi ô đã được ghi. <b>Dừng.</b>", "Every cell has been written. <b>Stop.</b>"], { lines: [2], kept: true });
    const answer = cells.map((x) => x.v);
    if (answer.join() !== goal.join()) throw new Error("recorded run differs from sorting");

    const end = { end: true, kept: true };
    push(3, ["Xong", "Done"], [`nums1 giờ là <b>${row(answer)}</b>.`, `nums1 is now <b>${row(answer)}</b>.`], end);
    push(3, ["Vì sao không đè mất số nào?", "Why is nothing overwritten?"], ["Ô đang ghi luôn cách i đúng bằng <b>số phần tử còn lại của nums2</b>. Còn nums2 thì còn chỗ trống.", "The cell being written is always ahead of i by <b>the number of values left in nums2</b>. While nums2 has values, there is room."], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi ô ghi nhiều nhất một lần: thời gian <b>O(m + n)</b>. Ba con trỏ: bộ nhớ <b>O(1)</b>.", "Each cell is written at most once: <b>O(m + n)</b> time. Three pointers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trộn tại chỗ? Hãy ghi vào phía <b>đang có chỗ trống</b>. Ở đây là phía cuối.", "Merging in place? Write on the side that <b>has the free space</b>. Here, that is the back."], end);
    return { m, n, B, answer, steps };
  },

  draw(st, g, { n, B }) {
    const { W } = g, N = st.cells.length, pitch = Math.min(74, (W - 4) / Math.max(4, N)), c = Math.min(54, pitch - 5), top = 74, low = top + c + 92, X = (k) => W / 2 + (k - (N - 1) / 2) * pitch, left = X(0) - c / 2;
    const size = (v) => Math.min(c * .46, (c - 4) / String(v).length * 1.6), show = (v) => String(v).replace("-", "−");
    g.text("l1", left, top - c / 2 - 14, "nums1", { a: "start", size: 15, c: "g0", bold: true });
    g.text("l2", left, low - c / 2 - 14, "nums2", { a: "start", size: 15, c: "g1", bold: true });
    st.cells.forEach((x, k) => {
      g.box("slot" + k, X(k), top, c, c, { layer: 0, dash: true, fill: "none", c: st.w === k ? "red" : "line", on: st.w === k });
      if (!x) return;
      const placed = st.kept || String(x.id)[0] === "m", now = st.tails && k === st.i, bad = st.front && k === 0;
      g.box(x.id, X(k), top, c, c, { t: show(x.v), size: size(x.v), c: bad ? "red" : placed ? "g2" : "g0", fill: placed || now || bad ? "tint" : "pane", on: now || bad || st.wrote === k, pop: st.wrote === k, from: x.from && [X(x.from[1]), x.from[0] ? low : top] });
    });
    B.forEach((v, k) => {
      const used = k > st.j;
      g.box("b" + k, X(k), low, c, c, { t: show(v), size: size(v), c: used ? "line" : "g1", fill: st.tails && k === st.j ? "tint" : "pane", on: st.tails && k === st.j, dim: used && .35 });
    });
    if (st.front) g.line("bad", X(0), low - c / 2 - 6, X(0), top + c / 2 + 8, { arrow: true, c: "red", w: 3 });
    if (st.tails) {
      if (st.i >= 0) g.tag("i", X(st.i), top + c / 2 + 4, top + c / 2 + 34, "i", "g0");
      if (st.j >= 0) g.tag("j", X(st.j), low + c / 2 + 4, low + c / 2 + 34, "j", "g1");
    }
    g.text("floor", 0, low + c / 2 + 40, "");
  },
};
