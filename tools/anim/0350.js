const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 350, Intersection of Two Arrays II. The shorter array is counted, and every match uses up one copy. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a counting hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 2], [1, 1, 2, 2, 2]] },
    swap: { name: ["Đếm mảng ngắn hơn", "Count the shorter one"], input: [[9, 4, 9, 8, 4], [4, 9, 5]] },
    none: { name: ["Không có số chung", "Nothing in common"], input: [[1, 2, 3], [4, 5, 6]] },
  },
  random() { const a = () => Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 5)); return [a(), a()]; },
  code: [
    "if len(nums1) > len(nums2):",
    "    nums1, nums2 = nums2, nums1",
    "count = {}",
    "for x in nums1:",
    "    count[x] = count.get(x, 0) + 1",
    "ans = []",
    "for x in nums2:",
    "    if count.get(x, 0) > 0:",
    "        ans.append(x)",
    "        count[x] -= 1",
    "return ans",
  ],

  record([one, two]) {
    const flip = one.length > two.length, [a, b] = flip ? [two, one] : [one, two], steps = [], keys = [...new Set(a)], count = Object.fromEntries(keys.map((k) => [k, 0])), ans = [], all = (v) => v.length ? v.join(", ") : "[ ]";
    // Reference answer: walk both sorted arrays at once.
    const p = [...a].sort((x, y) => x - y), q = [...b].sort((x, y) => x - y), plain = [];
    for (let i = 0, j = 0; i < p.length && j < q.length;) if (p[i] === q[j]) { plain.push(p[i]); i++; j++; } else if (p[i] < q[j]) i++; else j++;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, count: { ...count }, ans: [...ans], ...extra }), names = flip ? ["nums2", "nums1"] : ["nums1", "nums2"];

    push(0, ["Phần chung, tính cả số lần lặp", "What they share, copies included"], ["Một số có mặt 3 lần bên này và 2 lần bên kia thì ghi <b>2 lần</b>.", "A number that appears 3 times here and 2 times there is listed <b>twice</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], plain.length ? [`<b>${all(plain)}</b>, theo thứ tự nào cũng được.`, `<b>${all(plain)}</b>, in any order.`] : ["Không có số nào chung, nên kết quả <b>rỗng</b>.", "Nothing is shared, so the result is <b>empty</b>."]);
    push(1, ["Dùng tập hợp như bài 349?", "Use a set, as in problem 349?"], ["Tập hợp chỉ biết <b>có hay không</b>, không biết <b>còn mấy bản</b>. Các bản lặp sẽ bị mất.", "A set only knows <b>in or not</b>, not <b>how many copies are left</b>. Repeats would be lost."]);
    push(1, ["Đếm, rồi dùng dần", "Count, then use them up"], ["Đếm số bản của mỗi số trong một mảng. Mỗi lần gặp ở mảng kia thì <b>dùng hết một bản</b>.", "Count the copies of each number in one array. Each match in the other <b>uses up one copy</b>."]);

    push(2, flip ? ["Mảng thứ hai ngắn hơn", "The second array is shorter"] : ["Đếm mảng thứ nhất", "Count the first array"], flip ? ["Đếm mảng <b>ngắn hơn</b> để bảng nhỏ hơn. Đổi vai hai mảng.", "Count the <b>shorter</b> array to keep the map small. Swap their roles."] : ["Nó không dài hơn mảng kia, nên <b>không cần đổi vai</b>.", "It is not longer than the other, so <b>no need to swap</b>."], { map: true, lines: flip ? [0, 1, 2] : [0, 2] });
    a.forEach((x) => count[x]++);
    push(2, ["Đếm xong", "Counting done"], [keys.map((k) => `<b>${k}</b> có ${count[k]} bản`).join(", ") + ".", keys.map((k) => `<b>${k}</b>: ${count[k]} cop${count[k] === 1 ? "y" : "ies"}`).join(", ") + "."], { map: true, fresh: true, lines: [3, 4, 5] });
    b.forEach((x, i) => {
      const known = x in count, hit = count[x] > 0;
      if (hit) { ans.push(x); count[x]--; }
      push(2, hit ? [`${x}: còn bản, lấy một`, `${x}: a copy is left, take it`] : known ? [`${x}: đã dùng hết`, `${x}: all used up`] : [`${x}: không có`, `${x}: not there`], hit ? [`Ghi ${x} vào kết quả. Còn <b>${count[x]}</b> bản.`, `Add ${x} to the result. <b>${count[x]}</b> left.`] : known ? ["Mọi bản đều đã được ghép. Bỏ qua.", "Every copy has been matched. Skip."] : ["Mảng kia không có số này. Bỏ qua.", "The other array does not have it. Skip."], { map: true, i, x, hit, lines: hit ? [6, 7, 8, 9] : [6, 7] });
    });
    if ([...ans].sort((x, y) => x - y).join() !== plain.join()) throw new Error("recorded run differs from merging sorted arrays");

    const end = { map: true, end: true };
    push(3, ["Xong", "Done"], ans.length ? [`Trả về <b>${all(ans)}</b>.`, `Return <b>${all(ans)}</b>.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Đi qua mỗi mảng một lần: thời gian <b>O(n + m)</b>. Bảng đếm của mảng ngắn: bộ nhớ <b>O(min(n, m))</b>.", "One pass over each array: <b>O(n + m)</b> time. Counts of the shorter one: <b>O(min(n, m))</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>số lần lặp</b> quan trọng, thay tập hợp bằng <b>bảng đếm</b>. Nếu hai mảng đã sắp xếp, dùng hai con trỏ thì không cần bảng.", "When <b>copies</b> matter, replace the set by a <b>count map</b>. If both arrays are sorted, two pointers need no map."], end);
    return { a, b, names, keys, answer: ans, steps };
  },

  draw(st, g, { a, b, names, keys }) {
    const { W } = g, side = W < 500 ? 0 : 100, m = Math.max(a.length, b.length, 4), pitch = Math.min(66, (W - side - 8) / m), c = Math.min(48, pitch - 4), left = side + (W - side - pitch * m) / 2, X = (k) => left + (k + .5) * pitch, up = W < 500 ? 22 : 0, step = c + 16 + up, size = (v) => Math.min(c * .46, (c - 5) / String(v).length * 1.7), Y = (r) => c / 2 + 8 + up + r * step + (r > 2 ? 38 : 0);
    const label = (key, r, t, col) => side ? g.text(key, left - 12, Y(r), t, { a: "end", size: 15, c: col, bold: true }) : g.text(key, left + 2, Y(r) - c / 2 - 12, t, { a: "start", size: 14, c: col, bold: true });
    label("la", 0, names[0], "soft");
    label("lb", 1, names[1], "soft");
    a.forEach((v, k) => g.box("a" + k, X(k), Y(0), c, c, { t: String(v), size: size(v), c: st.fresh ? "g0" : "line", fill: st.fresh ? "tint" : "pane", dim: st.map && !st.fresh && .5 }));
    b.forEach((v, k) => { const now = st.i === k; g.box("b" + k, X(k), Y(1), c, c, { t: String(v), size: size(v), c: now ? st.hit ? "g2" : "red" : "line", fill: now ? "tint" : "pane", on: now, pop: now, dim: (st.i > k || st.end) && .45 }); });
    if (st.map) {
      label("lc", 2, ["bảng đếm", "counts"], "g0");
      keys.forEach((v, k) => {
        const hot = st.x === v, n = st.count[v];
        g.box("k" + v, X(k), Y(2), c, c - 6, { t: String(v), size: size(v), c: "g0", fill: "tint", on: hot, dim: !n && !hot && .5 });
        g.box("c" + v, X(k), Y(2) + c - 4, c, 34, { t: "×" + n, size: 16, c: n ? "g1" : "line", fill: n ? "tint" : "pane", on: hot });
      });
      label("lr", 3, ["kết quả", "result"], "g2");
      st.ans.forEach((v, k) => g.box("r" + k, X(k), Y(3), c, c, { t: String(v), size: size(v), c: "g2", fill: "tint", on: st.hit && k === st.ans.length - 1 || st.end, from: st.i !== undefined ? [X(st.i), Y(1)] : undefined }));
      if (!st.ans.length) g.text("none", X(0) - c / 2 + 2, Y(3), ["trống", "empty"], { a: "start", size: 15 });
    }
    g.text("floor", 0, Y(3) + c / 2 + 8, "");
  },
};
