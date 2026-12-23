const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 154, Find Minimum in Rotated Sorted Array II. Bars show the rotated array, the middle bar is compared with the last one, and the part that cannot hold the minimum fades away, one bar at a time when the two are equal. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 4, 4, 4, 4, 5, 1, 2, 4, 4]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[2, 2, 2, 0, 1]] },
    same: { name: ["Tất cả bằng nhau", "All equal"], input: [[3, 3, 3, 3, 3]] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 5), set = Array.from({ length: 4 }, () => Math.floor(Math.random() * 7)), a = Array.from({ length: n }, () => set[Math.floor(Math.random() * 4)]).sort((x, y) => x - y), k = Math.floor(Math.random() * n);
    return [[...a.slice(k), ...a.slice(0, k)]];
  },
  code: [
    "lo, hi = 0, len(nums) - 1",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if nums[mid] > nums[hi]:",
    ["        lo = mid + 1   # chỗ rơi nằm bên phải mid", "        lo = mid + 1   # the drop is to the right of mid"],
    "    elif nums[mid] < nums[hi]:",
    ["        hi = mid       # từ mid tới hi đang tăng", "        hi = mid       # mid to hi is still rising"],
    "    else:",
    ["        hi -= 1        # không rõ bên nào, bỏ riêng hi", "        hi -= 1        # side unknown: drop hi alone"],
    "return nums[lo]",
  ],

  record([a]) {
    const n = a.length, steps = [], low = Math.min(...a), M = (x) => x < 0 ? "−" + -x : String(x);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, lo: 0, hi: n - 1, ...extra });
    let drop = -1;
    for (let i = 1; i < n; i++) if (a[i] < a[i - 1]) drop = i;

    push(0, ["Dãy tăng bị xoay vòng", "A sorted row, rotated"], [`Một dãy tăng dần (có thể có số bằng nhau) bị cắt một chỗ rồi đổi chỗ hai phần. ${drop > 0 ? `Vì thế có đúng một chỗ <b>rơi xuống</b>: từ ${M(a[drop - 1])} xuống ${M(a[drop])}.` : "Dãy này <b>không có chỗ rơi</b> nào: như thể chưa xoay."}`, `A rising row (equal values allowed) was cut once and the two parts swapped. ${drop > 0 ? `So there is exactly one <b>drop</b>: from ${M(a[drop - 1])} down to ${M(a[drop])}.` : "This row has <b>no drop</b>, as if it had never been rotated."}`], { drop });
    push(0, [`Tìm số nhỏ nhất: ở đây là ${M(low)}`, `Find the smallest value: here ${M(low)}`], ["Số nhỏ nhất nằm <b>ngay sau chỗ rơi</b>, hoặc ở đầu dãy nếu không có chỗ rơi. Bài 153 không có số trùng, bài này <b>có</b>.", "The smallest value stands <b>right after the drop</b>, or at the front if there is no drop. Problem 153 has no repeated values; this one <b>does</b>."], { drop, min: true });
    push(1, ["Xem hết từng số?", "Look at every number?"], [`Cách này đúng, tốn ${n} lần xem. Nhưng nó <b>bỏ phí</b> việc dãy gần như đã sắp xếp. Thử chia đôi, như tìm kiếm nhị phân.`, `That works and takes ${n} look${n === 1 ? "" : "s"}. But it <b>wastes</b> the fact that the row is almost sorted. Try halving it, as in binary search.`]);
    const twin = { twin: [[1, 0, 1, 1, 1], [1, 1, 1, 0, 1]] };
    push(1, ["Số trùng làm mất dấu vết", "Equal values hide the way"], ["Chia đôi cần biết số nhỏ nhất ở <b>bên nào</b> của mid. Hai dãy này giống hệt nhau ở ba chỗ được xem: đầu, giữa, cuối đều là <b>1</b>.", "Halving needs to know <b>which side</b> of mid holds the smallest value. These two rows look the same at the three places we check: first, middle and last are all <b>1</b>."], { ...twin, hide: true });
    push(1, ["Mà số nhỏ nhất ở hai phía khác nhau", "Yet the smallest is on opposite sides"], ["Dãy trên có 0 ở <b>bên trái</b>, dãy dưới có 0 ở <b>bên phải</b>. Đoán bừa một nửa để bỏ thì có lúc <b>vứt luôn đáp án</b>.", "The top row has its 0 on the <b>left</b>, the bottom row on the <b>right</b>. Guessing which half to drop would sometimes <b>throw the answer away</b>."], twin);

    push(2, ["So số giữa với số cuối", "Compare the middle with the last"], ["Nếu nums[mid] <b>lớn hơn</b> nums[hi], chỗ rơi nằm giữa hai số đó. Nếu <b>nhỏ hơn</b>, từ mid tới hi đang tăng. Nếu <b>bằng</b>, chưa biết gì, nhưng vẫn bỏ được một số.", "If nums[mid] is <b>larger</b> than nums[hi], the drop lies between them. If <b>smaller</b>, the stretch from mid to hi is rising. If <b>equal</b>, we know nothing yet, but can still drop one number."], { lines: [0] });
    let lo = 0, hi = n - 1, tries = 0;
    const small = n <= 14;
    while (lo < hi) {
      const mid = (lo + hi) >> 1, x = a[mid], y = a[hi], was = { lo, hi, mid };
      tries++;
      const calc = [{ c: "red", t: `nums[mid] <strong>${M(x)}</strong>` }, { c: "g1", t: `nums[hi] <strong>${M(y)}</strong>` }], span = (p, q) => p === q ? [`vị trí ${p}`, `position ${p}`] : [`vị trí ${p} tới ${q}`, `positions ${p} to ${q}`];
      if (x > y) {
        if (small) push(2, [`Giữa ${M(x)} > cuối ${M(y)}`, `Middle ${M(x)} > last ${M(y)}`], ["Dãy đang cao mà về cuối lại thấp hơn, vậy chỗ rơi ở <b>bên phải mid</b>. Số nhỏ nhất cũng ở đó.", "The row is high here yet lower at the end, so the drop is <b>to the right of mid</b>. The smallest value is there too."], { ...was, calc, lines: [1, 2, 3] });
        lo = mid + 1;
        if (small) push(2, ["Bỏ nửa trái, kể cả mid", "Drop the left half, mid too"], [`Loại ${span(was.lo, mid)[0]}. mid lớn hơn một số khác nên chắc chắn không phải nhỏ nhất. <b>lo = ${lo}</b>.`, `Rule out ${span(was.lo, mid)[1]}. mid is larger than another value, so it cannot be the smallest. <b>lo = ${lo}</b>.`], { lo, hi, gone: [was.lo, mid], lines: [4] });
      } else if (x < y) {
        if (small) push(2, [`Giữa ${M(x)} < cuối ${M(y)}`, `Middle ${M(x)} < last ${M(y)}`], ["Từ mid tới hi không có chỗ rơi, dãy chỉ đi lên. Số nhỏ nhất là <b>mid hoặc nằm bên trái</b> nó.", "There is no drop from mid to hi, the row only rises. The smallest value is <b>mid or to its left</b>."], { ...was, calc, lines: [1, 2, 5] });
        hi = mid;
        if (small) push(2, ["Bỏ nửa phải, giữ lại mid", "Drop the right half, keep mid"], [`Loại ${span(mid + 1, was.hi)[0]}. mid vẫn có thể là đáp án nên phải giữ. <b>hi = ${hi}</b>.`, `Rule out ${span(mid + 1, was.hi)[1]}. mid may still be the answer, so it stays. <b>hi = ${hi}</b>.`], { lo, hi, gone: [mid + 1, was.hi], lines: [6] });
      } else {
        if (small) push(2, [`Giữa ${M(x)} = cuối ${M(y)}`, `Middle ${M(x)} = last ${M(y)}`], ["Hai số bằng nhau nên <b>không biết</b> số nhỏ nhất ở bên nào. Không được bỏ nửa nào cả.", "The two are equal, so we <b>cannot tell</b> which side holds the smallest value. Neither half may go."], { ...was, calc, lines: [1, 2, 7] });
        hi--;
        if (small) push(2, ["Chỉ bỏ một số ở cuối", "Drop just the last one"], [`Bỏ hi luôn an toàn: ở mid vẫn còn một số ${M(x)} y hệt. Chậm, chỉ bớt được một, nhưng <b>không mất đáp án</b>. hi = ${hi}.`, `Dropping hi is always safe: mid still holds the same ${M(x)}. It is slow, one step only, but <b>never loses the answer</b>. hi = ${hi}.`], { lo, hi, gone: [was.hi, was.hi], lines: [8] });
      }
    }
    if (a[lo] !== low) throw new Error("recorded run differs from the smallest value");
    push(2, ["Chỉ còn một số", "One number is left"], [`lo và hi gặp nhau ở vị trí ${lo}. Những số bị bỏ đều không cần nữa, nên số còn lại <b>chính là nhỏ nhất</b>.`, `lo and hi meet at position ${lo}. Nothing that was dropped is needed, so what is left <b>is the smallest</b>.`], { lo, hi, lines: [1] });
    const look = { lo, hi, min: true };
    push(3, [`Đáp án: ${M(low)}`, `Answer: ${M(low)}`], [`nums[${lo}] = <b>${M(low)}</b>, tìm được sau ${tries} lần so sánh cho ${n} số.`, `nums[${lo}] = <b>${M(low)}</b>, found with ${tries} comparison${tries === 1 ? "" : "s"} for ${n} number${n === 1 ? "" : "s"}.`], { ...look, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Khi ít số trùng, mỗi lần bỏ được một nửa: khoảng <b>O(log n)</b>. Khi hầu hết bằng nhau, mỗi lần chỉ bớt một: xấu nhất <b>O(n)</b>. Bộ nhớ O(1).", "With few repeats, each comparison drops half: about <b>O(log n)</b>. When almost all are equal, each drops only one: <b>O(n)</b> at worst. O(1) memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi phép so sánh <b>không cho thông tin</b>, đừng đoán. Hãy bỏ đi phần nhỏ nhất mà bạn <b>chắc chắn</b> không cần.", "When a comparison <b>tells you nothing</b>, do not guess. Drop the smallest part you are <b>certain</b> you do not need."], look);
    return { a, n, low, answer: a[lo], steps };
  },

  draw(st, g, { a, n, low }) {
    const { W } = g, M = (x) => x < 0 ? "−" + -x : String(x);
    if (st.twin) {
      const cw = Math.min(84, (W - 10) / 5), X = (i) => W / 2 + (i - 2) * cw;
      st.twin.forEach((r, k) => {
        const y = 40 + k * 140, base = y + 46;
        g.line("tb" + k, X(0) - cw / 2, base + 1, X(4) + cw / 2, base + 1, { c: "ink" });
        r.forEach((v, i) => {
          const seen = i % 2 === 0, zero = v === 0, h = v ? 58 : 14, veil = st.hide && !seen;
          g.box(`t${k}-${i}`, X(i), veil ? base - 29 : base - h / 2, cw * .7, veil ? 58 : h, { r: 4, c: veil ? "line" : zero ? "g2" : seen ? "red" : "soft", fill: veil ? "none" : zero ? "solid" : seen ? "tint" : "pane", dash: veil, on: zero && !veil });
          g.text(`v${k}-${i}`, X(i), base + 16, veil ? "?" : v, { size: 17, bold: zero || seen, c: veil ? "soft" : zero ? "g2" : "ink" });
          if (seen) g.text(`n${k}-${i}`, X(i), base + 36, ["lo", "", "mid", "", "hi"][i], { size: 14, bold: true, c: "red" });
        });
      });
      g.text("floor", 0, 280, "");
      return;
    }
    const cw = Math.min(88, (W - 6) / n), x0 = (W - cw * n) / 2, X = (i) => x0 + (i + .5) * cw, high = Math.max(...a), tall = 150, H = (v) => 22 + (tall - 22) * (v - low) / Math.max(high - low, 1), base = 24 + tall;
    // The stretch that may still hold the smallest value.
    if (st.part >= 2) g.box("range", (X(st.lo) + X(st.hi)) / 2, base - tall / 2 + 19, (st.hi - st.lo + 1) * cw, tall + 58, { r: 8, layer: 0, c: "g0", fill: "tint", edge: 1, dim: .45 });
    g.line("ground", x0, base + 1, x0 + cw * n, base + 1, { c: "ink", w: 2 });
    a.forEach((v, i) => {
      const mid = st.mid === i, end = st.mid !== undefined && st.hi === i, out = i < st.lo || i > st.hi, now = st.gone && i >= st.gone[0] && i <= st.gone[1], best = st.min && (st.part === 3 ? i === st.lo : v === low);
      const c = mid ? "red" : end ? "g1" : best ? "g2" : "soft";
      g.box("b" + i, X(i), base - H(v) / 2, cw * .72, H(v), { r: 4, c, fill: best ? "solid" : mid || end ? "tint" : "pane", on: mid || end || best, dim: out && (now ? .5 : .22), dash: out });
      g.text("v" + i, X(i), base + 17, M(v), { size: 18, bold: mid || end || best, c: mid ? "red" : end ? "g1" : best ? "g2" : "ink", dim: out && .4 });
      g.text("i" + i, X(i), base + 37, i, { size: 13, dim: out && .5 });
      if (now) g.text("x" + i, X(i), base - H(v) - 11, "✕", { size: 15, c: "red", bold: true });
    });
    if (st.mid !== undefined) {
      const y = base - H(a[st.hi]);
      g.line("level", X(st.lo) - cw / 2, y, X(st.hi) + cw / 2, y, { c: "g1", w: 2, dash: true, layer: 2 });
    }
    if (st.drop > 0) {
      const x = X(st.drop) - cw / 2;
      g.line("drop", x, base - H(a[st.drop - 1]) + 2, x, base - H(a[st.drop]) - 2, { c: "red", w: 3, arrow: true, layer: 2 });
      g.text("dropt", Math.max(26, Math.min(W - 26, x)), base - H(a[st.drop - 1]) - 13, ["rơi", "drop"], { c: "red", bold: true });
    }
    if (st.part >= 2) {
      const y1 = base + 52, y2 = base + 74;
      if (st.lo === st.hi) g.tag("L", X(st.lo), y1, y2, "lo = hi", "g0");
      else { g.tag("L", X(st.lo), y1, y2, "lo", "g0"); g.tag("H", X(st.hi), y1, y2, "hi", st.mid !== undefined ? "g1" : "g0"); }
      if (st.mid === st.lo) g.text("M_", X(st.mid), y2 + 20, "mid", { size: 14, bold: true, c: "red" });
      else if (st.mid !== undefined) g.tag("M", X(st.mid), y1, y2, "mid", "red");
      g.text("cap", W / 2, base + 122, ["vùng tô màu: nơi số nhỏ nhất còn có thể nằm", "shaded: where the smallest may still be"], { size: 14 });
    }
    g.text("floor", 0, base + 122, "");
  },
};
