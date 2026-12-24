const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4109, Count Valid Suffix Sorts II. The array slides along the target, a common front gives the largest cut, a falling tail gives the smallest, and every window is answered at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a Z-function visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 1], [3, 2, 1, 1, 3, 1, 2, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3], [2, 2, 3, 2, 1, 3, 2, 2]] },
    same: { name: ["Gần giống nhau", "Almost alike"], input: [[5, 6, 5], [5, 6, 5, 5, 6, 5]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), n = 3 + R(2), nums = Array.from({ length: n }, () => 1 + R(3)), i = R(n), cut = [...nums.slice(0, i), ...nums.slice(i).sort((a, b) => b - a)];
    const extra = () => Array.from({ length: 1 + R(2) }, () => 1 + R(3));
    return [nums, [...extra(), ...cut, ...nums.slice(0, 1 + R(2)), ...extra()].slice(0, 9)];
  },
  code: [
    ["z = z_function(nums + [-1] + target)   # phần đầu chung", "z = z_function(nums + [-1] + target)   # common front"],
    "for j in range(1, m):",
    ["    run[j] = run[j-1] if target[j-1] >= target[j] else j", "    run[j] = run[j-1] if target[j-1] >= target[j] else j"],
    "for k in range(m - n + 1):",
    ["    slide(diff, k)                     # số vào, số ra", "    slide(diff, k)                     # one in, one out"],
    ["    if diff is empty:                  # cùng các số", "    if diff is empty:                  # same numbers"],
    "        hi = min(z[k], n - 1)",
    "        lo = max(run[k + n - 1], k) - k",
    "        ans[k] = max(0, hi - lo + 1)",
  ],

  record([nums, target]) {
    const n = nums.length, m = target.length, steps = [], sorted = (i) => [...nums.slice(0, i), ...nums.slice(i).sort((a, b) => b - a)], small = m <= 12;
    const z = target.map((_, k) => { let q = 0; while (q < n && k + q < m && nums[q] === target[k + q]) q++; return q; }), run = [0];
    for (let j = 1; j < m; j++) run[j] = target[j - 1] >= target[j] ? run[j - 1] : j;
    const key = (a) => [...a].sort((p, q) => p - q).join(), mine = key(nums), wins = Array.from({ length: m - n + 1 }, (_, k) => {
      const w = target.slice(k, k + n), same = key(w) === mine, hi = Math.min(z[k], n - 1), lo = Math.max(run[k + n - 1], k) - k, count = same ? Math.max(0, hi - lo + 1) : 0;
      if (small && nums.filter((_, i) => sorted(i).join() === w.join()).length !== count) throw new Error("window " + k + " differs from sorting");
      return { k, w, same, hi, lo, count };
    }), answer = wins.map((e) => e.count), demo = wins.find((e) => e.count) || wins.find((e) => e.same) || wins[0], slope = wins.find((e) => e.count && e.lo) || demo;
    const push = (part, title, text, extra = {}) => { if (small || part !== 2 || steps.length < 30) steps.push({ part, title, text, done: [], ...extra }); }, last = Math.min(1, n - 1), cap = (list) => list.length > 12 ? list.slice(0, 12).join(", ") + ", …" : list.join(", ");

    push(0, ["Chọn i, sắp giảm dần từ đó", "Pick i, sort the rest downwards"], [`Với mỗi i: giữ nguyên các số trước i, rồi <b>sắp giảm dần</b> từ i tới cuối. ${n} cách chọn i cho ${n} dãy, có thể trùng nhau.`, `For each i, keep the numbers before i and <b>sort the rest from large to small</b>. The ${n} choice${n === 1 ? "" : "s"} of i give ${n} row${n === 1 ? "" : "s"}, some may be equal.`], { rows: true });
    push(0, ["Đếm cho mọi cửa sổ của target", "Count for every window of target"], [`Mỗi cửa sổ dài ${n} của target hỏi: có <b>bao nhiêu i</b> biến nums thành đúng nó? Ở đây kết quả là <b>[${cap(answer)}]</b>.`, `Each window of length ${n} in target asks: <b>how many i</b> turn nums into exactly this? Here the result is <b>[${cap(answer)}]</b>.`], { k: demo.k, done: answer });
    push(1, ["So từng i với từng cửa sổ?", "Compare every i with every window?"], ["Cả hai mảng dài tới 100.000. Chỉ đi qua mỗi cửa sổ một lần đã có thể tốn <b>2,5 tỉ</b> bước, chưa kể sắp xếp.", "Both arrays hold up to 100,000 numbers. Just walking over each window once can take <b>2.5 billion</b> steps, not counting the sorting."], { k: 0, rows: false });
    push(2, ["Phần trước i phải khớp sẵn", "What is before i must already match"], [`Các số trước i không bị đụng tới, nên chúng phải <b>giống hệt</b> cửa sổ. Ở đây hai bên giống nhau ${z[demo.k]} số đầu, vậy i nhiều nhất là <b>${demo.hi}</b>.`, `Numbers before i are never touched, so they must <b>equal</b> the window's. Here the first ${z[demo.k]} match, so i is at most <b>${demo.hi}</b>.`], { k: demo.k, front: z[demo.k], hi: demo.hi, lines: [0, 6] });
    push(2, ["Phần từ i trở đi phải giảm dần", "From i on, the window must fall"], [`Phần đã sắp thì không bao giờ tăng. Đi từ cuối cửa sổ về, đoạn không tăng bắt đầu ở vị trí <b>${slope.lo}</b>, vậy i ít nhất là ${slope.lo}.`, `A sorted part never rises. Going back from the window's end, the part that never rises starts at place <b>${slope.lo}</b>, so i is at least ${slope.lo}.`], { k: slope.k, tail: slope.lo, lo: slope.lo, lines: [1, 2, 7] });
    push(2, ["Tính sẵn cho mọi chỗ cùng lúc", "Prepare it for every place at once"], ["Hàng <b>z</b>: từ cột đó, giống nums được bao nhiêu số đầu (Z-function). Hàng <b>s</b>: đoạn không tăng kết thúc ở cột đó bắt đầu từ đâu. Mỗi hàng chỉ cần một lượt quét.", "Row <b>z</b>: starting at that column, how many numbers match the front of nums (the Z-function). Row <b>s</b>: where the falling part that ends in that column begins. One pass for each row."], { table: true, lines: [0, 1, 2] });
    const done = [];
    wins.forEach((e) => {
      done.push(e.count);
      const base = { k: e.k, table: true, done: [...done] };
      if (!e.same) { const spare = e.w.find((v) => e.w.filter((x) => x === v).length > nums.filter((x) => x === v).length); push(2, [`Cửa sổ ${e.k}: không cùng các số`, `Window ${e.k}: not the same numbers`], [`Cửa sổ thừa số ${spare} so với nums. Sắp xếp chỉ đổi chỗ chứ không đổi số, nên kết quả là <b>0</b>.`, `The window has one ${spare} too many. Sorting only moves numbers and never changes them, so the answer is <b>0</b>.`], { ...base, spare, lines: [3, 4, 5] }); return; }
      push(2, [`Cửa sổ ${e.k}: ${e.count} cách`, `Window ${e.k}: ${e.count} way${e.count === 1 ? "" : "s"}`], e.count ? [`Cùng các số. z = ${z[e.k]} nên i ≤ ${e.hi}. s = ${run[e.k + n - 1]}, tính trong cửa sổ là ${e.lo}, nên i ≥ ${e.lo}. Có <b>${e.count}</b> giá trị i.`, `Same numbers. z = ${z[e.k]}, so i ≤ ${e.hi}. s = ${run[e.k + n - 1]}, which is place ${e.lo} in the window, so i ≥ ${e.lo}. That is <b>${e.count}</b> value${e.count === 1 ? "" : "s"} of i.`] : [`Cùng các số, nhưng cần i ≤ ${e.hi} mà cũng cần i ≥ ${e.lo}. Không có i nào, kết quả <b>0</b>.`, `Same numbers, but i ≤ ${e.hi} and i ≥ ${e.lo} are both needed. No i fits, so <b>0</b>.`], { ...base, front: z[e.k], tail: e.lo, hi: e.hi, lo: e.lo, lines: [3, 4, 5, 6, 7, 8] });
    });
    push(3, ["Xong mọi cửa sổ", "Every window is answered"], [`Kết quả: <b>[${cap(answer)}]</b>.`, `The result: <b>[${cap(answer)}]</b>.`], { done: answer });
    push(3, ["Chi phí", "Cost"], ["Hai hàng z và s, cùng việc trượt cửa sổ, đều chỉ đi một lượt: thời gian <b>O(n + m)</b>, bộ nhớ O(n + m).", "The rows z and s and the sliding window each take one pass: <b>O(n + m)</b> time and O(n + m) memory."], { done: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng thử từng i. Hãy tìm <b>i nhỏ nhất và lớn nhất</b> còn dùng được, rồi lấy hiệu. Khi hỏi “giống phần đầu bao nhiêu” ở mọi chỗ, đó là việc của <b>Z-function</b>.", "Do not try each i. Find the <b>smallest and largest i</b> that still work and subtract. “How much of the front matches” at every place is the job of the <b>Z-function</b>."], { done: answer });
    return { nums, target, n, m, z, run, answer, steps, list: nums.slice(0, 6).map((_, i) => sorted(i)) };
  },

  draw(st, g, { nums, target, n, m, z, run, list }) {
    const { W } = g, side = W >= 640;
    if (st.rows) {
      const c = Math.min(side ? 58 : 48, (W - 90) / n), h = Math.min(c, 40), x0 = W / 2 - n * c / 2 + 20, X = (i) => x0 + (i + .5) * c;
      g.text("nl", x0 - 14, 26, "nums", { a: "end", size: 15 });
      nums.forEach((v, i) => g.box("n" + i, X(i), 26, c - 6, h - 6, { t: v, size: 18 }));
      list.forEach((r, i) => {
        const y = 26 + (i + 1) * h + 12;
        g.text("rl" + i, x0 - 14, y, `i = ${i}`, { a: "end", size: 15, c: "g1", bold: true });
        r.forEach((v, q) => g.box(`r${i}-${q}`, X(q), y, c - 6, h - 6, { t: v, size: 18, c: q >= i ? "g1" : "line", fill: q >= i ? "tint" : "pane" }));
      });
      g.text("legR", W / 2, 26 + (list.length + 1) * h + 22, ["cam: phần đã sắp giảm dần", "orange: the sorted part"], { size: 14, c: "g1" });
      return;
    }
    const lab = side ? 80 : 46, c = Math.min(side ? 68 : 46, (W - lab - 2) / m), x0 = (W - lab - m * c) / 2 + lab, X = (i) => x0 + (i + .5) * c, h = side ? 38 : 34, y0 = 44, live = st.k !== undefined, inW = (j) => live && j >= st.k && j < st.k + n, size = Math.min(18, c * .55), lx = x0 - 6;
    g.text("tl", lx, y0, "target", { a: "end", size: side ? 15 : 13 });
    if (live) g.box("frame", X(st.k) + (n - 1) * c / 2, y0, n * c + 2, h + 6, { layer: 0, c: "g3", fill: "none", edge: 2.5, r: 9 });
    target.forEach((v, j) => {
      const q = j - st.k, front = inW(j) && st.front !== undefined && q < st.front, tail = inW(j) && st.tail !== undefined && q >= st.tail, spare = inW(j) && st.spare === v;
      g.text("j" + j, X(j), 14, j, { size: 13 });
      g.box("t" + j, X(j), y0, c - 6, h - 6, { t: v, size, c: spare ? "red" : tail ? "g1" : front ? "g2" : "line", fill: spare || front || tail ? "tint" : "pane", on: spare, dim: live && !inW(j) && .5 });
    });
    if (st.table) [["z", z, y0 + h + 4], ["s", run, y0 + h * 2]].forEach(([name, list, y]) => {
      g.text(name + "l", lx, y, name, { a: "end", size: 15, bold: true, c: name === "z" ? "g2" : "g1" });
      list.forEach((v, j) => { const use = st.hi !== undefined && (name === "z" ? j === st.k : j === st.k + n - 1), col = name === "z" ? "g2" : "g1"; g.box(name + j, X(j), y, c - 6, h - 10, { t: v, size: Math.min(16, c * .5), c: use ? col : "line", fill: use ? "solid" : "none", dim: live && !use && .55 }); });
    });
    const y1 = y0 + h * 3 + 16;
    if (live) {
      g.text("nl", X(st.k) - c / 2 - 6 < 40 ? X(st.k + n - 1) + c / 2 + 6 : X(st.k) - c / 2 - 6, y1, "nums", { a: X(st.k) - c / 2 - 6 < 40 ? "start" : "end", size: side ? 15 : 13 });
      nums.forEach((v, q) => {
        const x = X(st.k + q), ok = st.hi !== undefined && st.lo !== undefined && q >= st.lo && q <= st.hi, on = st.hi !== undefined && st.lo === undefined ? q <= st.hi : st.lo !== undefined && st.hi === undefined ? q >= st.lo : ok;
        g.box("n" + q, x, y1, c - 6, h - 6, { t: v, size, c: st.front !== undefined && q < st.front ? "g2" : "line", fill: st.front !== undefined && q < st.front ? "tint" : "pane" });
        if (st.hi !== undefined || st.lo !== undefined) g.box("i" + q, x, y1 + h + 2, c - 6, h - 8, { t: q, size: Math.min(16, c * .5), c: on ? "g3" : "line", fill: on ? "solid" : "none", dash: !on, dim: !on && .6 });
      });
      if (st.hi !== undefined || st.lo !== undefined) g.text("il", X(st.k) - c / 2 - 6 < 40 ? X(st.k + n - 1) + c / 2 + 6 : X(st.k) - c / 2 - 6, y1 + h + 2, "i", { a: X(st.k) - c / 2 - 6 < 40 ? "start" : "end", size: 15, bold: true, c: "g3" });
    }
    const y2 = y1 + h * 2 + 6, all = m - n + 1;
    if (st.hi !== undefined || st.lo !== undefined) g.text("leg", W / 2, y2, st.hi === undefined ? ["cam: đoạn cuối không tăng, tím: i dùng được", "orange: falling tail, purple: i that works"] : st.lo === undefined ? ["xanh: phần đầu giống nhau, tím: i dùng được", "green: common front, purple: i that works"] : ["tím: những i dùng được", "purple: the i that work"], { size: side ? 14 : 13, c: "g3" });
    const aw = Math.min(56, (W - lab) / Math.max(all, 1)), y3 = y2 + 36;
    if (st.done.length) {
      g.text("al", W / 2 - all * aw / 2 - 6 + 20, y3, ["đáp án", "answers"], { a: "end", size: side ? 15 : 13 });
      for (let k = 0; k < all; k++) g.box("a" + k, W / 2 + 20 + (k - all / 2 + .5) * aw, y3, aw - 6, 30, { t: st.done[k] ?? "", size: 17, c: st.k === k ? "g3" : st.done[k] ? "g2" : "line", fill: st.done[k] ? "tint" : "pane", on: st.k === k, dash: st.done[k] === undefined });
    }
    g.text("floor", 0, y3 + 8, "");
  },
};
