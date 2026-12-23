const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 632, Smallest Range Covering Elements from K Lists. Sorted lists lie on one number line, and a window from the smallest to the largest pointer slides right as a min-heap moves the smallest pointer. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a k-way merge and heap visualizer.",
  limit: 200,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 10, 15, 24], [0, 9, 12, 20], [5, 18, 22, 30]]] },
    first: { name: ["Tốt nhất ngay từ đầu", "Best from the start"], input: [[[2, 11, 19], [4, 14, 27], [3, 8, 23]]] },
    same: { name: ["Cùng một số", "A shared number"], input: [[[1, 5, 9], [3, 7, 9], [2, 9, 14], [0, 9]]] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k);
    return [Array.from({ length: 2 + R(3) }, () => { const a = [R(8)]; while (a.length < 2 + R(3) && a[a.length - 1] < 26) a.push(a[a.length - 1] + 3 + R(8)); return a.filter((x) => x <= 30); })];
  },
  code: [
    "heap = [(lst[0], i, 0) for i, lst in enumerate(nums)]",
    "cur_max = max(lst[0] for lst in nums)",
    "best = [min_of(heap), cur_max]",
    "while True:",
    "    lo, i, pos = heappop(heap)",
    "    if cur_max - lo < best[1] - best[0]:",
    "        best = [lo, cur_max]",
    "    if pos + 1 == len(nums[i]): return best",
    ["    nxt = nums[i][pos + 1]    # đẩy con trỏ nhỏ nhất", "    nxt = nums[i][pos + 1]    # advance the smallest pointer"],
    "    cur_max = max(cur_max, nxt)",
    "    heappush(heap, (nxt, i, pos + 1))",
  ],

  record([nums]) {
    const k = nums.length, steps = [], solve = [], at = nums.map(() => 0), all = nums.flat();
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const cur = () => at.map((p, i) => nums[i][p]), low = () => { const c = cur(); return c.indexOf(Math.min(...c)); };
    let max = Math.max(...cur()), best = [Math.min(...cur()), max], moves = 0;
    const say = (title, text, extra = {}) => { const lo = Math.min(...cur()); solve.push([title, text, { at: [...at], lo, max, best: [...best], calc: [{ c: "g0", t: [`Cửa sổ <strong>[${lo}, ${max}]</strong> rộng <strong>${max - lo}</strong>`, `Window <strong>[${lo}, ${max}]</strong>, width <strong>${max - lo}</strong>`] }, { c: "g2", t: [`Tốt nhất rộng <strong>${best[1] - best[0]}</strong>`, `Best width <strong>${best[1] - best[0]}</strong>`] }], ...extra }]); };

    say(["Đặt con trỏ ở đầu mỗi danh sách", "A pointer at the start of each list"], [`Khoảng từ số nhỏ nhất ${best[0]} đến số lớn nhất ${max} trong các số được chỉ chắc chắn <b>chứa đủ ${k} danh sách</b>. Ghi nó làm kỷ lục đầu tiên.`, `The range from the smallest pointed number, ${best[0]}, to the largest, ${max}, surely <b>covers ${k === 1 ? "the list" : `all ${k} lists`}</b>. Record it as the first best.`], { lines: [0, 1, 2], good: true });
    say(["Muốn hẹp hơn: phải nâng số nhỏ nhất", "To shrink it, raise the smallest"], ["Các con trỏ chỉ đi sang phải, nên số lớn nhất không thể giảm. Chỉ còn một cách: <b>đẩy con trỏ nhỏ nhất</b>. Min-heap cho biết đó là con trỏ nào.", "Pointers only move right, so the largest can never come down. One way is left: <b>advance the smallest pointer</b>. A min-heap tells us which one."], { min: low(), lines: [3, 4] });
    while (true) {
      const i = low(), lo = nums[i][at[i]];
      if (at[i] + 1 === nums[i].length) {
        say([`L${i} đã hết: dừng`, `L${i} is used up: stop`], [`Số nhỏ nhất ${lo} là phần tử cuối của L${i}. Khoảng nào bắt đầu <b>lớn hơn ${lo}</b> cũng sẽ thiếu L${i}, nên không cần xét nữa.`, `The smallest, ${lo}, is the last element of L${i}. Any range starting <b>above ${lo}</b> would miss L${i}, so nothing more is worth checking.`], { min: i, lines: [4, 7] });
        break;
      }
      const nxt = nums[i][++at[i]], old = max;
      moves++;
      max = Math.max(max, nxt);
      const nl = Math.min(...cur()), better = max - nl < best[1] - best[0], was = best[1] - best[0];
      if (better) best = [nl, max];
      const grew = max > old ? [`${nxt} vượt số lớn nhất cũ, nên biên phải nhảy tới <b>${max}</b>.`, `${nxt} passes the old largest, so the right edge jumps to <b>${max}</b>.`] : [`Biên phải vẫn là ${max}.`, `The right edge stays at ${max}.`];
      say([`Đẩy L${i}: ${lo} → ${nxt}`, `Advance L${i}: ${lo} → ${nxt}`], [`${grew[0]} Cửa sổ mới rộng ${max - nl}, ${better ? `<b>hẹp hơn kỷ lục ${was}</b>: ghi lại [${nl}, ${max}].` : `không hẹp hơn kỷ lục ${was}.`}`, `${grew[1]} The new width is ${max - nl}, ${better ? `<b>below the best, ${was}</b>: record [${nl}, ${max}].` : `not below the best, ${was}.`}`], { moved: i, good: better, lines: better ? [4, 8, 9, 10, 5, 6] : [4, 8, 9, 10, 5] });
    }
    // Independent check: try every pair of values as the two ends.
    if (all.length <= 40) {
      const v = [...new Set(all)].sort((a, b) => a - b);
      let b = null;
      for (const x of v) for (const y of v) if (y >= x && nums.every((l) => l.some((z) => z >= x && z <= y)) && (!b || y - x < b[1] - b[0])) b = [x, y];
      if (b.join() !== best.join()) throw new Error("recorded run differs from trying all pairs");
    }

    const ways = nums.reduce((a, l) => a * l.length, 1), start = nums.map((l) => l[0]), S = Math.min(...start), M = Math.max(...start), si = start.indexOf(S);
    push(0, ["Tìm khoảng hẹp nhất", "Find the narrowest range"], [`Có ${k} danh sách đã sắp xếp, đặt trên cùng một trục số. Tìm khoảng [a, b] <b>hẹp nhất</b> chứa ít nhất một số của <b>mỗi</b> danh sách.`, `Here ${k === 1 ? "is 1 sorted list" : `are ${k} sorted lists`} on one number line. Find the <b>narrowest</b> range [a, b] that holds at least one number from <b>every</b> list.`]);
    push(0, [`Ở đây là [${best[0]}, ${best[1]}]`, `Here it is [${best[0]}, ${best[1]}]`], [`Dải màu rộng ${best[1] - best[0]} và chạm vào mọi hàng. Nếu hai khoảng rộng bằng nhau, chọn khoảng có <b>đầu nhỏ hơn</b>.`, `The coloured band has width ${best[1] - best[0]} and touches every row. If two ranges are equally wide, take the one with the <b>smaller start</b>.`], { best, show: true });
    push(1, ["Chọn thử mỗi danh sách một số?", "Try one number from each list?"], [`${nums.map((l) => l.length).join(" × ")}${k > 1 ? ` = <b>${ways}</b>` : ""} cách chọn. Đề cho tới 3500 danh sách, mỗi cái 50 số: <b>không thể thử hết</b>.`, `${nums.map((l) => l.length).join(" × ")}${k > 1 ? ` = <b>${ways}</b>` : ""} way${ways === 1 ? "" : "s"} to choose. There can be 3500 lists of 50 numbers: <b>trying all is hopeless</b>.`]);
    const other = nums.findIndex((l, i) => i !== si && l.length > 1);
    if (other >= 0) {
      const at2 = nums.map((_, i) => i === other ? 1 : 0), m2 = Math.max(...at2.map((p, i) => nums[i][p]));
      push(1, ["Đẩy bừa một con trỏ?", "Advance just any pointer?"], [`Đang là [${S}, ${M}]. Đẩy L${other} từ ${nums[other][0]} lên ${nums[other][1]}: đầu trái vẫn kẹt ở ${S}, thành [${S}, ${m2}]. <b>Không bao giờ hẹp hơn</b>.`, `We are at [${S}, ${M}]. Advance L${other} from ${nums[other][0]} to ${nums[other][1]}: the left end is stuck at ${S}, giving [${S}, ${m2}]. It <b>never gets narrower</b>.`], { at: at2, lo: S, max: m2, moved: other });
    } else push(1, ["Đẩy bừa một con trỏ?", "Advance just any pointer?"], ["Chừng nào số nhỏ nhất còn đứng yên thì đầu trái vẫn kẹt lại. Khoảng <b>không thể hẹp hơn</b>.", "While the smallest number stays where it is, the left end is stuck. The range <b>cannot get narrower</b>."], { at: nums.map(() => 0), lo: S, max: M });
    for (const [a, b, c] of solve) push(2, a, b, c);
    const end = { best, show: true };
    push(3, [`Kết quả: [${best[0]}, ${best[1]}]`, `Result: [${best[0]}, ${best[1]}]`], [`Khoảng hẹp nhất rộng <b>${best[1] - best[0]}</b>. Con trỏ di chuyển ${moves} lần, thay vì thử ${ways} cách chọn.`, `The narrowest range has width <b>${best[1] - best[0]}</b>. Pointers moved ${moves} time${moves === 1 ? "" : "s"}, against ${ways} way${ways === 1 ? "" : "s"} to choose.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào ra heap nhiều nhất một lần: <b>O(N log k)</b> với N là tổng số phần tử. Heap chỉ giữ k số: bộ nhớ <b>O(k)</b>.", "Each number enters and leaves the heap at most once: <b>O(N log k)</b>, where N counts all elements. The heap holds only k numbers: <b>O(k)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây chính là <b>trộn k danh sách</b> bằng min-heap, vừa trộn vừa đo khoảng cách. Hãy đẩy đúng con trỏ <b>đang giữ chân</b> đáp án.", "This is a <b>k-way merge</b> with a min-heap that measures the window on the way. Move the one pointer that <b>holds the answer back</b>."], end);
    return { nums, k, from: Math.min(...all), to: Math.max(...all), answer: best, steps };
  },

  draw(st, g, { nums, k, from, to }) {
    const { W } = g, phone = W < 560, lab = phone ? 30 : 60, scale = (W - lab - 38) / Math.max(to - from, 1), X = (v) => to === from ? (W + lab) / 2 : lab + 18 + (v - from) * scale, c = phone ? 26 : 34, rowH = Math.min(phone ? 42 : 48, 230 / k), Y = (r) => 36 + (r + .5) * rowH, end = Y(k - 1) + rowH / 2;
    const pad = c / 2 + (phone ? 2 : 4), band = (key, a, b, col) => g.box(key, (X(a) - pad + Math.min(W - 2, X(b) + pad)) / 2, (Y(0) - rowH / 2 + end) / 2, Math.min(W - 2, X(b) + pad) - X(a) + pad, end - Y(0) + rowH / 2, { layer: 0, c: col, fill: "tint", edge: 2, r: 8 });
    if (st.show) band("band", st.best[0], st.best[1], "g2");
    else if (st.at) band("band", st.lo, st.max, "g0");
    nums.forEach((l, r) => {
      g.text("L" + r, 2, Y(r), "L" + r, { a: "start", size: 16, bold: true, c: st.min === r || st.moved === r ? "red" : "ink" });
      g.line("r" + r, lab, Y(r), W - 2, Y(r), { c: "line", w: 1 });
      l.forEach((v, i) => {
        const here = st.at?.[r] === i, past = st.at && i < st.at[r], hot = here && (st.min === r || st.moved === r), inside = st.show && v >= st.best[0] && v <= st.best[1];
        g.box(`n${r}-${i}`, X(v), Y(r), c, c, { t: v, size: phone ? 14 : 17, r: c / 2, c: hot ? "red" : here ? "g0" : inside ? "g2" : "line", on: here || inside, fill: here || inside ? "tint" : "pane", dim: past ? .4 : 0 });
      });
    });
    if (st.at) {
      g.text("lo", Math.max(lab + 26, X(st.lo)), 16, ["nhỏ nhất", "smallest"], { size: 14, c: "g0", bold: true });
      g.text("hi", Math.min(W - 34, Math.max(lab + 26, X(st.max))), end + 14, ["lớn nhất", "largest"], { size: 14, c: "g0", bold: true });
    }
    const by = end + 34;
    if (st.best && !st.show) {
      const mid = (X(st.best[0]) + X(st.best[1])) / 2, w = 74;
      g.line("bl", X(st.best[0]) - 4, by, X(st.best[1]) + 4, by, { c: "g2", w: 6 });
      g.text("bt", Math.max(w, Math.min(W - w, mid)), by + 18, [`tốt nhất [${st.best[0]}, ${st.best[1]}]`, `best [${st.best[0]}, ${st.best[1]}]`], { c: "g2", bold: true, size: 15 });
    }
    // The heap: the pointed numbers, smallest first.
    if (st.at && st.best) {
      const hy = by + 54, ids = [...nums.keys()].sort((a, b) => nums[a][st.at[a]] - nums[b][st.at[b]] || a - b), cw = Math.min(46, (W - 90) / k), x0 = phone ? 84 : Math.max(84, (W - 84 - cw * k) / 2 + 84);
      g.text("ht", x0 - 10, hy, "min-heap", { a: "end", size: 15, bold: true, c: "ink" });
      ids.forEach((r, i) => g.box("h" + r, x0 + (i + .5) * cw, hy, cw - 6, 32, { t: nums[r][st.at[r]], size: 16, r: 16, c: st.min === r || st.moved === r ? "red" : "g0", fill: "tint", on: i === 0 }));
    }
    g.text("floor", 0, by + 72, "");
  },
};
