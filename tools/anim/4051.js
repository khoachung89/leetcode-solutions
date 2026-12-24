const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4051, Count Subarrays With Distant Sums. Running totals become a path of points; at each new point a forbidden band slides into place and every earlier point outside it is a subarray that counts. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a prefix sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -1, 3, -4, 2, 3], 2, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1], 4, 1] },
    zero: { name: ["k bằng 0", "k is zero"], input: [[1, 1, 1, 1], 2, 0] },
  },
  random() {
    for (;;) {
      const nums = Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 9) - 4);
      let p = 0, lo = 0, hi = 0; for (const x of nums) { p += x; lo = Math.min(lo, p); hi = Math.max(hi, p); }
      if (hi - lo <= 11 && hi > lo) return [nums, Math.floor(Math.random() * 8) - 3, Math.floor(Math.random() * 4)];
    }
  },
  code: [
    "if k == 0: return n * (n + 1) // 2",
    ["P = [0]                     # các tổng dồn", "P = [0]                     # running totals"],
    "for x in nums: P.append(P[-1] + x)",
    "for p in P:",
    ["    # tổng lớn: từ goal + k trở lên", "    # large sums: goal + k or more"],
    "    ans += count(q in tree if q <= p - (goal + k))",
    ["    # tổng nhỏ: từ goal - k trở xuống", "    # small sums: goal - k or less"],
    "    ans += count(q in tree if q >= p - (goal - k))",
    ["    tree.add(p)             # cây Fenwick theo thứ hạng", "    tree.add(p)             # Fenwick tree over ranks"],
    "return ans",
  ],

  record([nums, goal, k]) {
    const n = nums.length, steps = [], P = [0], es = (x) => (x === 1 ? "" : "s"), ok = (s) => Math.abs(s - goal) >= k, total = n * (n + 1) / 2;
    for (const x of nums) P.push(P[P.length - 1] + x);
    let answer = 0; for (let i = 0; i < n; i++) for (let s = 0, j = i; j < n; j++) { s += nums[j]; if (ok(s)) answer++; }
    const high = goal + k, low = goal - k, rounds = P.map((p, j) => ({ j, p, down: P.slice(0, j).map((q, i) => i).filter((i) => P[i] <= p - high), up: P.slice(0, j).map((q, i) => i).filter((i) => P[i] >= p - low) }));
    if (k > 0 && rounds.reduce((s, r) => s + r.down.length + r.up.length, 0) !== answer) throw new Error("counting outside the band differs from adding every subarray");
    if (k === 0 && answer !== total) throw new Error("k = 0 must count everything");
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 40) steps.push({ part, title, text, ...extra }); }, chip = (v) => [{ c: "g2", t: [`Đã đếm: <strong>${v}</strong>`, `Counted: <strong>${v}</strong>`] }], N = (x) => x < 0 ? "−" + -x : "" + x, neg = nums.findIndex((x) => x < 0);
    const i0 = Math.min(1, n - 1), j0 = Math.min(i0 + 1, n - 1), s0 = P[j0 + 1] - P[i0], seg = nums.slice(i0, j0 + 1).map(N).join(", ");

    push(0, ["Đoạn có tổng cách xa mục tiêu", "Sums far from the goal"], [`Lấy một đoạn liền nhau rồi cộng lại. Đoạn (${seg}) có tổng ${N(s0)}, cách mục tiêu ${N(goal)} là ${Math.abs(s0 - goal)}. Cần cách ít nhất <b>${k}</b>, nên ${ok(s0) ? "<b>được đếm</b>" : "<b>không được đếm</b>"}.`, `Take numbers next to each other and add them. The part (${seg}) sums to ${N(s0)}, which is ${Math.abs(s0 - goal)} from the goal ${N(goal)}. We need at least <b>${k}</b>, so it ${ok(s0) ? "<b>counts</b>" : "<b>does not count</b>"}.`], { table: true, one: [i0, j0] });
    push(0, ["Đếm trên mọi đoạn", "Count over all parts"], [`Mỗi ô là tổng của một đoạn. Trong ${total} đoạn, có <b>${answer}</b> đoạn cách ${N(goal)} ít nhất ${k}.`, `Each cell is the sum of one part. Of the ${total} part${es(total)}, <b>${answer}</b> ${answer === 1 ? "is" : "are"} at least ${k} away from ${N(goal)}.`], { table: true });
    push(1, ["Cửa sổ trượt?", "A sliding window?"], neg >= 0 ? [`Cách này cần tổng chỉ tăng khi kéo dài đoạn. Nhưng thêm <b>${N(nums[neg])}</b> thì tổng lại giảm, nên không biết lúc nào nên dừng.`, `That needs the sum to only grow as the part gets longer. But adding <b>${N(nums[neg])}</b> makes it drop, so there is no safe place to stop.`] : ["Dãy này tình cờ không có số âm nên dùng được. Nhưng đề cho phép <b>số âm</b>: kéo dài đoạn mà tổng lại giảm, và cửa sổ trượt sai.", "This row happens to have no negative numbers, so it would work. But <b>negatives</b> are allowed: a longer part may have a smaller sum, and the window breaks."], { path: P.length - 1, hot: neg });
    push(1, ["Cộng từng đoạn?", "Add up every part?"], ["Với 100.000 số có khoảng <b>5 tỉ</b> đoạn. Quá chậm.", "100,000 numbers make about <b>5 billion</b> parts. Too slow."], { table: true });
    push(2, ["Tổng của đoạn là hiệu hai tổng dồn", "A sum is a gap between two totals"], [`Đi từ trái sang phải và cộng dồn, ta được đường đi ${P.map(N).join(", ")}. Tổng của một đoạn là <b>điểm cuối trừ điểm đầu</b>.`, `Walk left to right adding up, and we get the path ${P.map(N).join(", ")}. The sum of a part is <b>its end point minus its start point</b>.`], { path: P.length - 1, lines: [1, 2] });
    if (k === 0) push(2, ["k = 0: đoạn nào cũng được", "k = 0: everything counts"], [`Khoảng cách nào cũng ít nhất 0, nên đếm cả ${total} đoạn. Phải xét riêng, vì tổng đúng bằng mục tiêu sẽ bị tính vào <b>cả hai phía</b>.`, `Any distance is at least 0, so all ${total} count. This is a special case, because a sum equal to the goal would be counted on <b>both sides</b>.`], { path: P.length - 1, calc: chip(total), lines: [0] });
    else {
      push(2, ["Vùng cấm phía sau mỗi điểm", "A forbidden band behind each point"], [`Đứng ở p, điểm đầu q bị loại khi p − q nằm giữa ${N(low)} và ${N(high)}, tức là q rơi vào một <b>dải</b>. Điểm <b>từ mép dưới trở xuống</b> cho tổng lớn, <b>từ mép trên trở lên</b> cho tổng nhỏ: cả hai đều được đếm.`, `Standing at p, a start q fails when p − q is strictly between ${N(low)} and ${N(high)}, so q falls in a <b>band</b>. Points <b>at or under the lower edge</b> give large sums, those <b>at or over the upper edge</b> give small sums: both count.`], { path: P.length - 1, j: P.length - 1, down: rounds[n].down, up: rounds[n].up, lines: [4, 5, 6, 7] });
      let got = 0;
      for (const r of rounds) {
        const c = r.down.length + r.up.length; got += c;
        push(2, r.j ? [`Tới ${N(r.p)}: thêm ${c}`, `At ${N(r.p)}: add ${c}`] : ["Bắt đầu từ 0", "Start at 0"], r.j ? [`Mép dưới ${N(r.p)} − ${high < 0 ? `(${N(high)})` : high} = <b>${N(r.p - high)}</b>, có ${r.down.length} điểm từ đó trở xuống. Mép trên ${N(r.p)} − ${low < 0 ? `(${N(low)})` : low} = <b>${N(r.p - low)}</b>, có ${r.up.length} điểm từ đó trở lên.`, `Lower edge ${N(r.p)} − ${high < 0 ? `(${N(high)})` : high} = <b>${N(r.p - high)}</b>, with ${r.down.length} point${es(r.down.length)} at or under it. Upper edge ${N(r.p)} − ${low < 0 ? `(${N(low)})` : low} = <b>${N(r.p - low)}</b>, with ${r.up.length} point${es(r.up.length)} at or over it.`] : ["Chưa có điểm nào phía trước. Ghi điểm 0 vào sổ, vì một đoạn có thể bắt đầu ngay từ đầu dãy.", "No earlier points yet. Note down the point 0, because a part may start at the very beginning."], { path: r.j, j: r.j, down: r.down, up: r.up, band: r.j > 0, calc: chip(got), lines: r.j ? [3, 5, 7, 8] : [3, 8] });
      }
    }
    push(3, [`Có ${answer} đoạn`, `${answer} part${es(answer)}`], k ? [`Cộng số điểm ngoài dải ở mọi bước được <b>${answer}</b>, khớp với bảng tổng.`, `Adding the points outside the band at every step gives <b>${answer}</b>, matching the table of sums.`] : [`Cả <b>${answer}</b> đoạn đều được đếm.`, `All <b>${answer}</b> part${es(answer)} count.`], { table: true, calc: chip(answer), lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Hỏi “bao nhiêu điểm cũ nhỏ hơn mức này” bằng cây Fenwick mất O(log n). Tổng cộng <b>O(n log n)</b>, bộ nhớ O(n).", "A Fenwick tree answers “how many earlier points are under this level” in O(log n). In total <b>O(n log n)</b>, with O(n) memory."], { table: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Có số âm thì đừng trượt cửa sổ. Hãy đổi tổng đoạn thành <b>hiệu hai tổng dồn</b>, rồi hỏi có bao nhiêu điểm cũ nằm ngoài một dải.", "With negative numbers, do not slide a window. Turn a sum into <b>a gap between two running totals</b>, then ask how many earlier points lie outside a band."], { path: P.length - 1 });
    return { nums, n, P, goal, k, high, low, answer, steps };
  },

  draw(st, g, { nums, n, P, goal, k, high, low }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 80 : 58, (W - 8) / (n + 1)), x0 = W / 2 - (n + 1) * c / 2, X = (i) => x0 + (i + .5) * c, N = (x) => x < 0 ? "−" + -x : "" + x, H = 300, fs = (t, w, m) => Math.min(m, w * 1.6 / t.length);
    if (st.table) {
      const a = Math.min(side ? 62 : 48, (W - 8) / n), h = Math.min(38, 232 / n), l = W / 2 - n * a / 2, inside = (i) => st.one && i >= st.one[0] && i <= st.one[1];
      nums.forEach((v, i) => g.box("v" + i, l + (i + .5) * a, 20, a - 6, 32, { t: N(v), size: fs(N(v), a - 8, 17), bold: true, c: inside(i) ? "g1" : "g0", fill: inside(i) ? "solid" : "pane", r: 7 }));
      for (let i = 0; i < n; i++) for (let j = i; j < n; j++) {
        const s = P[j + 1] - P[i], good = Math.abs(s - goal) >= k, me = st.one && st.one[0] === i && st.one[1] === j;
        g.box(`t${i}-${j}`, l + (j + .5) * a, 58 + (i + .5) * h, a - 6, h - 6, { t: N(s), size: fs(N(s), a - 8, 15), c: good ? "g2" : "red", fill: good ? "tint" : "pane", dash: !good, on: me, dim: st.one && !me && .3, r: 5 });
      }
      g.text("cap", W / 2, H - 6, [`xanh: cách ${N(goal)} ít nhất ${k}`, `green: at least ${k} away from ${N(goal)}`], { size: side ? 14 : 13, c: "g2" });
    } else {
      const lo = Math.min(...P), hi = Math.max(...P), u = Math.min(34, 200 / Math.max(1, hi - lo)), Y = (v) => 70 + (hi - v) * u, r = Math.min(14, c * .36, Math.max(9, u * .62)), top = 50, bot = Y(lo) + 20, clip = (y) => Math.max(top, Math.min(bot, y));
      nums.forEach((v, i) => g.box("v" + i, (X(i) + X(i + 1)) / 2, 20, c - 6, 32, { t: N(v), size: fs(N(v), c - 8, 17), bold: true, r: 7, c: st.hot === i ? "red" : "g0", fill: st.hot === i ? "solid" : "pane", dim: i >= st.path && .35 }));
      if (st.j > 0) {
        const p = P[st.j], y1 = clip(Y(p - low) + Math.min(10, u / 2)), y2 = clip(Y(p - high) - Math.min(10, u / 2)), xr = X(st.j) - c / 2;
        if (y2 - y1 > 3) g.box("band", (x0 + xr) / 2, (y1 + y2) / 2, xr - x0, y2 - y1, { c: "red", fill: "tint", dash: true, r: 4, layer: 0 });
      }
      for (let i = 0; i < st.path; i++) g.line("e" + i, X(i), Y(P[i]), X(i + 1), Y(P[i + 1]), { c: st.hot === i ? "red" : "line", w: 2.5, layer: 1 });
      P.forEach((v, i) => {
        if (i > st.path) return;
        const d = st.down?.includes(i), up = st.up?.includes(i), now = st.j === i;
        g.box("p" + i, X(i), Y(v), r * 2, r * 2, { t: N(v), size: fs(N(v), r * 1.7, 15), bold: true, r, layer: 2, c: now ? "g2" : d ? "g1" : up ? "g3" : st.j !== undefined ? "red" : "g0", fill: now || d || up ? "solid" : "pane", on: now });
      });
      if (st.j > 0) { const o = side ? 14 : 12.5; g.text("k1", W / 2 - 8, H - 6, ["cam: tổng lớn", "orange: large sum"], { a: "end", size: o, c: "g1" }); g.text("k2", W / 2 + 8, H - 6, ["tím: tổng nhỏ", "purple: small sum"], { a: "start", size: o, c: "g3" }); }
      else g.text("cap", W / 2, H - 6, ["mỗi điểm: tổng từ đầu tới đó", "each point: the total so far"], { size: side ? 14 : 13, c: "soft" });
    }
    g.text("floor", 0, H, "");
  },
};
