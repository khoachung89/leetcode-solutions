const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4151, Sum of Subarray Extremum Ratios IV. Every subarray is counted at its minimum, the floor of a ratio becomes a number of marks reached, and bars sink as the mark rises while union-find jumps over them. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 3, 9, 4]] },
    leet: { name: ["Ví dụ ngắn", "Short example"], input: [[2, 5, 3]] },
    up: { name: ["Tăng dần", "Rising"], input: [[1, 2, 3, 4, 5, 6]] },
  },
  random() {
    const pool = Array.from({ length: 11 }, (_, i) => i + 2), n = 4 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0])];
  },
  code: [
    "for i, v in enumerate(nums):",
    ["    total += (i - L[i]) * (R[i] - i)     # mốc v: đoạn nào cũng đạt", "    total += (i - L[i]) * (R[i] - i)     # mark v: every subarray reaches it"],
    "    top = range_max(L[i] + 1, R[i] - 1)",
    "    for t in range(2 * v, top + 1, v):",
    "        buckets[t].append(i)",
    "for t in range(2, max_value + 1):",
    ["    delete(pos[t - 1])                   # số t - 1 chìm dưới mốc t", "    delete(pos[t - 1])                   # t - 1 sinks below the mark t"],
    "    for i in buckets[t]:",
    ["        a = max(L[i], find_left(i))      # số nổi gần nhất bên trái", "        a = max(L[i], find_left(i))      # nearest bar still up, left"],
    ["        b = min(R[i], find_right(i))     # số nổi gần nhất bên phải", "        b = min(R[i], find_right(i))     # nearest bar still up, right"],
    "        total += (i - L[i]) * (R[i] - i) - (i - a) * (b - i)",
    "return total",
  ],

  record([nums]) {
    const n = nums.length, big = Math.max(...nums), steps = [], s = (x) => (x === 1 ? "" : "s");
    let answer = 0;
    for (let l = 0; l < n; l++) for (let r = l, lo = Infinity, hi = 0; r < n; r++) { lo = Math.min(lo, nums[r]); hi = Math.max(hi, nums[r]); answer += Math.floor(hi / lo); }
    const L = nums.map((v, i) => { let a = i - 1; while (a >= 0 && nums[a] > v) a--; return a; }), R = nums.map((v, i) => { let b = i + 1; while (b < n && nums[b] > v) b++; return b; });
    const all = (i) => (i - L[i]) * (R[i] - i), top = (i) => Math.max(...nums.slice(L[i] + 1, R[i])), count = n * (n + 1) / 2;
    let total = 0;
    const queue = [], sum = () => [{ c: "g2", t: [`Tổng: <strong>${total}</strong>`, `Total: <strong>${total}</strong>`] }];
    // Very long inputs only need the answer, so the pictures stop after a while.
    const push = (part, title, text, extra = {}) => { if (steps.length < 150 || part !== 2) steps.push({ part, title, text, mark: 0, ...extra }); };

    const low = nums.indexOf(Math.min(...nums)), high = nums.indexOf(big), from = Math.min(low, high), to = Math.max(low, high), v0 = nums[low], q0 = Math.floor(big / v0);
    push(0, ["Lấy max chia min của một đoạn", "Max divided by min of a subarray"], [`Lấy một đoạn liền nhau. Ở đây max là <b>${big}</b>, min là <b>${v0}</b>. Chia rồi bỏ phần lẻ: ${big} / ${v0} được <b>${q0}</b>.`, `Take neighbouring numbers. Here the max is <b>${big}</b> and the min is <b>${v0}</b>. Divide and drop the fraction: ${big} / ${v0} gives <b>${q0}</b>.`], { win: [from, to], hot: low, peak: high });
    push(0, ["Cộng kết quả của mọi đoạn", "Add this up over every subarray"], [`Mảng có ${count} đoạn. Cộng hết các thương đó lại được <b>${answer}</b>. Các số trong mảng đều khác nhau.`, `The array has ${count} subarray${s(count)}. Adding all these quotients gives <b>${answer}</b>. The numbers in the array are all different.`]);

    push(1, ["Thử từng đoạn một?", "Try every subarray?"], [`${count} đoạn thì dễ. Nhưng mảng có thể dài 100.000 số, tức khoảng <b>5 tỉ</b> đoạn: quá chậm.`, `${count} ${count === 1 ? "is" : "are"} easy. But the array can hold 100,000 numbers, which makes about <b>5 billion</b> subarrays: too slow.`]);
    let maxes = 0, floors = 0;
    for (let l = L[low] + 1; l <= low; l++) for (let r = low; r < R[low]; r++) { const m = Math.max(...nums.slice(l, r + 1)); maxes += m; floors += Math.floor(m / v0); }
    const joint = Math.floor(maxes / v0);
    push(1, ["Gộp các max rồi mới chia?", "Add the maxima first, then divide?"], joint !== floors ? [`${all(low)} đoạn có min là ${v0}. Cộng max của chúng được ${maxes}, chia ${v0} ra <b>${joint}</b>. Nhưng chia từng đoạn rồi cộng chỉ được <b>${floors}</b>. Phần lẻ bị bỏ ở <b>từng đoạn</b>, nên không gộp được.`, `${all(low)} subarrays have the min ${v0}. Their maxima add up to ${maxes}, and dividing by ${v0} gives <b>${joint}</b>. Dividing each one first gives only <b>${floors}</b>. The fraction is dropped <b>per subarray</b>, so they cannot be merged.`] : [`Ở đây gộp lại vẫn ra ${floors}, nhưng chỉ là <b>tình cờ</b>. Hai đoạn có max 5 và 3, cùng min 2: chia riêng được 2 + 1 = 3, còn gộp (5 + 3) / 2 = 4.`, `Here merging still gives ${floors}, but only <b>by luck</b>. Two subarrays with maxima 5 and 3 and the min 2: apart they give 2 + 1 = 3, merged (5 + 3) / 2 = 4.`], { win: [L[low] + 1, R[low] - 1], hot: low });

    const marks = Array.from({ length: Math.min(q0, 12) }, (_, k) => (k + 1) * v0);
    push(2, ["Ý chính: đổi phép chia thành đếm mốc", "Key idea: turn the division into counting marks"], [`Kẻ các mốc cách đều ${v0}: ${marks.slice(0, 5).join(", ")}${marks.length > 5 ? "…" : "."} Cột ${big} <b>chạm tới ${q0} mốc</b>, đúng bằng thương ${big} / ${v0}. Không còn phần lẻ nào phải lo.`, `Draw marks ${v0} apart: ${marks.slice(0, 5).join(", ")}${marks.length > 5 ? "…" : "."} The bar ${big} <b>reaches ${q0} mark${s(q0)}</b>, exactly the quotient ${big} / ${v0}. No fraction left to worry about.`], { win: [from, to], hot: low, peak: high, marks });

    nums.forEach((v, i) => {
      const add = all(i), t = top(i), mine = [];
      for (let k = 2 * v; k <= t; k += v) { mine.push(k); let q = queue.find((x) => x.t === k); if (!q) queue.push(q = { t: k, who: [] }); q.who.push(i); }
      total += add;
      const list = mine.slice(0, 5).join(", ") + (mine.length > 5 ? "…" : "");
      push(2, [`Các đoạn có min là ${v}`, `Subarrays whose min is ${v}`], [
        `Đi sang hai bên tới khi gặp số nhỏ hơn. ${i - L[i]} cách chọn đầu trái × ${R[i] - i} cách chọn đầu phải = <b>${add}</b> đoạn, đoạn nào cũng đạt mốc ${v}: cộng ${add}. ${mine.length ? `Cao nhất ở đây là ${t}, nên hẹn xét thêm mốc <b>${list}</b>.` : `Cao nhất ở đây là ${t}, chưa tới mốc ${2 * v}, nên xong luôn.`}`,
        `Walk both ways until a smaller number. ${i - L[i]} left end${s(i - L[i])} × ${R[i] - i} right end${s(R[i] - i)} = <b>${add}</b> subarray${s(add)}, and each reaches the mark ${v}: add ${add}. ${mine.length ? `The tallest here is ${t}, so mark${s(mine.length)} <b>${list}</b> must be checked later.` : `The tallest here is ${t}, below the mark ${2 * v}, so this one is finished.`}`],
      { win: [L[i] + 1, R[i] - 1], hot: i, calc: sum(), later: queue.slice(0, 14).map((q) => ({ t: q.t, who: [...q.who] })), lines: mine.length ? [0, 1, 2, 3, 4] : [0, 1, 2, 3], own: v });
    });

    queue.sort((a, b) => a.t - b.t);
    const later = queue.slice(0, 14);
    if (queue.length) push(2, ["Xét các mốc từ thấp lên cao", "Take the marks from low to high"], ["Xếp các mốc đã hẹn theo thứ tự. Khi mốc dâng lên, số nào thấp hơn mốc thì <b>chìm</b>, và đã chìm là không nổi lại. Union-Find nhảy một phát qua cả đám đã chìm.", "Put the waiting marks in order. As the mark rises, numbers below it <b>sink</b>, and they never come back up. Union-Find jumps over a whole sunken stretch at once."], { calc: sum(), later, lines: [5, 6] });
    queue.forEach(({ t, who }, q) => {
      const before = q ? queue[q - 1].t : 0, sunk = nums.filter((x) => x < t && x >= before).sort((a, b) => a - b), base = { mark: t, later, calc: sum() };
      push(2, [`Nâng mốc lên ${t}`, `Raise the mark to ${t}`], sunk.length ? [`${sunk.slice(0, 6).join(", ")} thấp hơn ${t} nên ${q ? "chìm thêm" : "chìm"}. Đoạn nào chỉ gồm số đã chìm thì <b>không đạt</b> mốc ${t}.`, `${sunk.slice(0, 6).join(", ")} ${sunk.length === 1 ? "is" : "are"} below ${t}, so ${sunk.length === 1 ? "it sinks" : "they sink"}${q ? " too" : ""}. A subarray made only of sunken numbers <b>misses</b> the mark ${t}.`] : [`Không có số nào chìm thêm. Đoạn nào chỉ gồm số đã chìm thì <b>không đạt</b> mốc ${t}.`, `Nothing else sinks. A subarray made only of sunken numbers <b>misses</b> the mark ${t}.`], { ...base, lines: [5, 6] });
      for (const i of who) {
        const v = nums[i];
        let a = i, b = i;
        while (a > L[i] && nums[a] < t) a--;
        while (b < R[i] && nums[b] < t) b++;
        const miss = (i - a) * (b - i), add = all(i) - miss;
        total += add;
        push(2, [`Mốc ${t}, min là ${v}: +${add}`, `Mark ${t}, min ${v}: +${add}`], [`Quanh ${v}, vùng chìm liền nhau cho ${i - a} × ${b - i} = <b>${miss}</b> đoạn không đạt mốc. Có tất cả ${all(i)} đoạn, nên <b>${all(i)} − ${miss} = ${add}</b> đoạn đạt.`, `Around ${v}, the sunken stretch makes ${i - a} × ${b - i} = <b>${miss}</b> subarray${s(miss)} that miss${miss === 1 ? "es" : ""} the mark. There are ${all(i)} in all, so <b>${all(i)} − ${miss} = ${add}</b> reach${add === 1 ? "es" : ""} it.`], { mark: t, later, calc: sum(), win: [L[i] + 1, R[i] - 1], hot: i, under: [a + 1, b - 1], lines: [7, 8, 9, 10] });
      }
    });
    if (total !== answer) throw new Error("marks differ from brute force");

    push(3, [`Tổng là ${answer}`, `The total is ${answer}`], [`Mỗi đoạn được đếm đúng một lần cho mỗi mốc mà max của nó chạm tới. Cộng lại được <b>${answer}</b>.`, `Each subarray was counted once for every mark its max reaches. Together that is <b>${answer}</b>.`], { calc: sum(), lines: [11] });
    push(3, ["Chi phí", "Cost"], ["Số v có nhiều nhất V / v mốc. Vì các số khác nhau, tổng số mốc chỉ cỡ <b>V·log V</b>, khoảng 1,2 triệu khi V = 100.000. Thời gian O(n log n + V log V), bộ nhớ cũng vậy.", "A number v has at most V / v marks. The numbers are all different, so there are only about <b>V·log V</b> marks in total, 1.2 million for V = 100,000. Time O(n log n + V log V), and the same for memory."], { calc: sum() });
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp <b>phần nguyên của max / min</b>, hãy đếm số bội của min mà max chạm tới. Rồi xét các mốc <b>theo thứ tự tăng dần</b> để việc xóa chỉ đi một chiều.", "For the <b>whole part of max / min</b>, count the multiples of the min that the max reaches. Then take the marks <b>in rising order</b>, so deleting only ever goes one way."], { calc: sum() });
    return { nums, n, big, answer, steps, chips: Math.min(14, queue.length) };
  },

  draw(st, g, { nums, n, big, chips }) {
    const { W } = g, side = W >= 640, lab = side ? 74 : 62, pitch = Math.min(side ? 92 : 56, (W - lab - 10) / n), x0 = (W - lab - pitch * n) / 2, X = (i) => x0 + (i + .5) * pitch, H = side ? 210 : 160, top = 22, base = top + H, Y = (v) => base - v / big * H, bw = pitch * .62, right = x0 + n * pitch;
    if (st.win) g.box("win", (X(st.win[0]) + X(st.win[1])) / 2, (top + base) / 2 + 13, (st.win[1] - st.win[0] + 1) * pitch - 4, H + 46, { layer: 0, c: "g1", fill: "none", edge: 2, r: 10 });
    if (st.under && st.under[1] >= st.under[0]) g.box("under", (X(st.under[0]) + X(st.under[1])) / 2, (Y(st.mark) + base) / 2 + 15, (st.under[1] - st.under[0] + 1) * pitch - 14, base - Y(st.mark) + 32, { layer: 0, c: "red", fill: "tint", edge: 1, dash: true, r: 8 });
    nums.forEach((v, i) => {
      const h = v / big * H, sunk = v < st.mark, hot = st.hot === i, peak = st.peak === i, off = st.win && (i < st.win[0] || i > st.win[1]), c = hot ? "g1" : peak ? "g3" : sunk ? "soft" : "g0";
      g.box("bar" + i, X(i), base - h / 2, bw, h, { c, fill: hot ? "solid" : sunk ? "pane" : "tint", dash: sunk && !hot, edge: 1.5, r: 5, dim: off });
      g.text("v" + i, X(i), base + 16, v, { size: Math.min(side ? 20 : 17, pitch / (String(v).length * .6)), bold: hot || peak, c: hot ? "g1" : peak ? "g3" : sunk ? "soft" : "ink", dim: off });
    });
    if (st.mark) {
      g.line("mark", x0 - 4, Y(st.mark), right + 4, Y(st.mark), { c: "red", w: 2.5, layer: 1 });
      g.text("markt", right + 8, Y(st.mark), [`mốc ${st.mark}`, `mark ${st.mark}`], { a: "start", size: 14, bold: true, c: "red" });
    }
    if (st.marks) {
      const tight = H * (st.marks[0] / big) < 16;
      st.marks.forEach((m, k) => {
        g.line("m" + k, x0 - 4, Y(m), right + 4, Y(m), { c: "g3", w: 1.5, dash: true, layer: 1 });
        if (!tight || !(k % 3)) g.text("mt" + k, right + 8, Y(m), m, { a: "start", size: 14, bold: true, c: "g3" });
      });
    }
    const key = base + 52;
    if (st.under) {
      g.text("k1", W / 2 - 8, key, ["cam: vùng của min", "orange: the min's area"], { a: "end", size: 14, c: "g1" });
      g.text("k2", W / 2 + 8, key, ["đỏ: không đạt mốc", "red: misses the mark"], { a: "start", size: 14, c: "red" });
    } else if (st.mark) g.text("k1", W / 2, key, ["nét đứt: số đã chìm dưới mốc", "dashed: sunk below the mark"], { size: 14 });
    else if (st.win && st.part === 2) g.text("k1", W / 2, key, ["khung cam: vùng của min", "orange frame: area of the min"], { size: 14, c: "g1" });
    if (chips) {
      const per = Math.min(chips, Math.max(1, Math.floor(W / (side ? 118 : 104)))), cw = side ? 118 : W / Math.max(3, per), rows = Math.ceil(chips / per), y0 = key + 58;
      if (st.later?.length) g.text("lt", W / 2, y0 - 26, ["mốc đã hẹn ← min nào cần xét", "waiting mark ← for which min"], { size: 14 });
      (st.later || []).forEach(({ t, who }, q) => {
        const r = Math.floor(q / per), len = Math.min(per, st.later.length - r * per), now = st.mark === t, words = `${t} ← ${who.length > 4 ? who.length + "×" : who.map((i) => nums[i]).join(", ")}`;
        g.box("q" + t, W / 2 + (q % per - (len - 1) / 2) * cw, y0 + r * 34, cw - 6, 28, { t: words, size: Math.min(15, (cw - 12) / (words.length * .5)), c: now ? "red" : st.own && who.some((i) => nums[i] === st.own) ? "g1" : "line", fill: now ? "tint" : "pane", on: now, dim: st.mark > t });
      });
      g.text("floor", 0, y0 + (rows - 1) * 34 + 10, "");
    }
  },
};
