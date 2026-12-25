const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 15, 3Sum. The numbers are sorted, one number is fixed, and two pointers close in from both ends while a gauge shows whether the sum is below or above zero. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 0, 1, 2, -1, -4]] },
    twins: { name: ["Nhiều số trùng", "Many duplicates"], input: [[2, 0, -2, 0, 2, -2, 0]] },
    none: { name: ["Không có bộ nào", "No triple at all"], input: [[1, 2, -2, 5, -1]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 3);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 11) - 5)];
  },
  code: [
    "nums.sort()",
    "for i in range(n - 2):",
    "    if nums[i] > 0: break",
    "    if i > 0 and nums[i] == nums[i - 1]: continue",
    "    lo, hi = i + 1, n - 1",
    "    while lo < hi:",
    "        total = nums[i] + nums[lo] + nums[hi]",
    "        if total < 0: lo += 1",
    "        elif total > 0: hi -= 1",
    "        else:",
    "            result.append([nums[i], nums[lo], nums[hi]])",
    "            lo += 1; hi -= 1",
    "            while lo < hi and nums[lo] == nums[lo - 1]: lo += 1",
    "return result",
  ],

  record([input]) {
    // cards keep their id (place in the input), so sorting makes them glide.
    const n = input.length, show = (v) => String(v).replace("-", "−"), sum = (...a) => a.map((v, k) => k ? (v < 0 ? "− " + -v : "+ " + v) : show(v)).join(" ");
    const steps = [], found = [];
    let cards = input.map((v, id) => ({ v, id }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cards, found: found.map((x) => x), ...extra });

    // The plain way: every triple of positions, in input order.
    const hits = [], seen = new Set();
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (input[a] + input[b] + input[c] === 0) {
      const key = [input[a], input[b], input[c]].sort((x, y) => x - y).join();
      hits.push({ at: [a, b, c], again: seen.has(key) });
      seen.add(key);
    }
    const tries = n * (n - 1) * (n - 2) / 6, again = hits.filter((h) => h.again).length, first = hits[0];

    push(0, ["Ba số có tổng bằng 0", "Three numbers that add up to 0"], [`Có ${n} số. Hãy tìm mọi bộ ba, lấy từ <b>ba vị trí khác nhau</b>, có tổng bằng <b>0</b>.`, `There are ${n} numbers. Find every group of three, taken from <b>three different positions</b>, that adds up to <b>0</b>.`]);
    push(0, first ? ["Một bộ ba hợp lệ", "One valid triple"] : ["Ở đây không có bộ nào", "Here there is none"], first
      ? [`<b>${sum(...first.at.map((k) => input[k]))} = 0</b>. Thứ tự trong bộ ba không quan trọng, và <b>mỗi bộ giá trị chỉ ghi một lần</b>.`, `<b>${sum(...first.at.map((k) => input[k]))} = 0</b>. The order inside a triple does not matter, and <b>each set of values counts once</b>.`]
      : ["Không có ba số nào cộng lại bằng 0, nên đáp án là danh sách rỗng. Nhưng phải <b>chắc chắn</b> là không có.", "No three numbers add up to 0, so the answer is an empty list. But we must be <b>sure</b> there is none."], { mark: first?.at });

    push(1, ["Thử mọi bộ ba?", "Try every triple?"], [`Ở đây đã có <b>${tries}</b> bộ. Với n số là khoảng n³/6: với 3000 số thì <b>gần 4,5 tỉ</b> bộ, quá chậm.`, `That is <b>${tries}</b> triples here. With n numbers it is about n³/6: for 3000 numbers <b>nearly 4.5 billion</b>, too slow.`], { grow: tries });
    push(1, again ? ["Lại còn bị lặp", "And it repeats itself"] : ["Còn phải lo chuyện lặp", "Repeats are a worry too"], again
      ? [`Thử hết thì gặp ${hits.length} lần tổng bằng 0, nhưng <b>${again}</b> lần là bộ cũ (nét đứt), vì có số trùng nhau. Phải tốn công lọc.`, `Trying them all hits zero ${hits.length} times, but <b>${again}</b> of them ${again === 1 ? "repeats" : "repeat"} an old triple (dashed), because some numbers are equal. We would have to filter.`]
      : ["Ở đây chưa bộ nào lặp, nhưng khi có <b>số trùng nhau</b>, cùng một bộ giá trị sẽ hiện ra nhiều lần và phải lọc.", "Nothing repeats here, but with <b>equal numbers</b> the same set of values can turn up many times and must be filtered."], { hits });

    cards = [...cards].sort((a, b) => a.v - b.v);
    const a = cards.map((x) => x.v);
    push(2, ["Trước hết: sắp xếp", "First of all: sort"], ["Sắp tăng dần được hai điều lợi: biết đi hướng nào để tổng <b>tăng hay giảm</b>, và các số trùng nhau <b>đứng cạnh nhau</b>.", "Sorting pays twice: we know which way makes the sum <b>grow or shrink</b>, and equal numbers <b>stand together</b>."], { sorted: true, lines: [0] });
    let anchors = 0, looks = 0, prev = null, stopped = false, small = 0, big = 0;
    for (let i = 0; i < n - 2; i++) {
      if (a[i] > 0) {
        push(2, [`${show(a[i])} đã dương: dừng`, `${show(a[i])} is positive: stop`], [`Từ đây về sau toàn số dương. Ba số dương <b>không thể</b> có tổng bằng 0.`, "From here on every number is positive. Three positive numbers <b>cannot</b> add up to 0."], { sorted: true, i, stop: true, lines: [1, 2] });
        stopped = true;
        break;
      }
      if (i && a[i] === a[i - 1]) {
        push(2, [`Lại là ${show(a[i])}: bỏ qua`, `${show(a[i])} again: skip it`], [`Số cố định ${show(a[i])} vừa xét xong. Xét nữa chỉ ra <b>các bộ đã có</b>.`, `We have just handled ${show(a[i])} as the fixed number. Again would only give <b>triples we already have</b>.`], { sorted: true, i, skip: true, lines: [1, 3] });
        continue;
      }
      let lo = i + 1, hi = n - 1;
      push(2, [`Cố định ${show(a[i])}`, `Fix ${show(a[i])}`], anchors++
        ? [`Giờ cần hai số bên phải có tổng <b>${show(0 - a[i])}</b>. lo và hi lại bắt đầu từ hai đầu.`, `Now we need two numbers on the right that add up to <b>${show(0 - a[i])}</b>. lo and hi start from both ends again.`]
        : [`Chỉ còn phải tìm <b>hai số</b> bên phải có tổng <b>${show(0 - a[i])}</b>. lo đứng ở số nhỏ nhất, hi ở số lớn nhất.`, `What is left is to find <b>two numbers</b> on the right that add up to <b>${show(0 - a[i])}</b>. lo starts at the smallest, hi at the largest.`], { sorted: true, i, lo, hi, lines: [1, 4] });
      prev = null;
      while (lo < hi) {
        const total = a[i] + a[lo] + a[hi], x = a[lo], y = a[hi];
        const at = { sorted: true, i, lo, hi, total, prev, calc: [{ c: total ? "red" : "g2", t: `${sum(a[i], x, y)} = <strong>${show(total)}</strong>` }] };
        looks++;
        if (total < 0) {
          push(2, [`Tổng ${show(total)}: quá nhỏ`, `Sum ${show(total)}: too small`], small++
            ? [`${show(x)} đi với số lớn nhất còn lại vẫn thiếu. Bỏ ${show(x)}, <b>lo sang phải</b>.`, `${show(x)} falls short even with the largest number left. Drop ${show(x)}: <b>lo moves right</b>.`]
            : [`${show(x)} đã đi với số <b>lớn nhất</b> còn lại mà vẫn thiếu, nên cạnh ${show(a[i])} nó không ghép được với ai. Bỏ nó, <b>lo sang phải</b>.`, `${show(x)} is already paired with the <b>largest</b> number left and still falls short, so next to ${show(a[i])} no partner fits it. Drop it: <b>lo moves right</b>.`], { ...at, drop: "lo", lines: [5, 6, 7] });
          lo++;
        } else if (total > 0) {
          push(2, [`Tổng ${show(total)}: quá lớn`, `Sum ${show(total)}: too big`], big++
            ? [`${show(y)} đi với số nhỏ nhất còn lại vẫn thừa. Bỏ ${show(y)}, <b>hi sang trái</b>.`, `${show(y)} is too much even with the smallest number left. Drop ${show(y)}: <b>hi moves left</b>.`]
            : [`${show(y)} đã đi với số <b>nhỏ nhất</b> còn lại mà vẫn thừa, nên cạnh ${show(a[i])} nó không ghép được với ai. Bỏ nó, <b>hi sang trái</b>.`, `${show(y)} is already paired with the <b>smallest</b> number left and is still too much, so next to ${show(a[i])} no partner fits it. Drop it: <b>hi moves left</b>.`], { ...at, drop: "hi", lines: [5, 6, 8] });
          hi--;
        } else {
          found.push([a[i], x, y]);
          push(2, ["Tổng bằng 0: ghi lại", "Sum is 0: write it down"], [`Được bộ <b>${show(a[i])}, ${show(x)}, ${show(y)}</b>. Cả ${show(x)} và ${show(y)} đều đã dùng xong, nên lo và hi <b>cùng tiến vào</b>.`, `We have <b>${show(a[i])}, ${show(x)}, ${show(y)}</b>. Both ${show(x)} and ${show(y)} are used up, so lo and hi <b>both move in</b>.`], { ...at, hit: true, lines: [9, 10, 11] });
          lo++; hi--;
          const from = lo;
          while (lo < hi && a[lo] === a[lo - 1]) lo++;
          if (lo > from) push(2, [`Bỏ qua ${show(x)} trùng`, `Skip the equal ${show(x)}`], [`lo gặp lại <b>${show(x)}</b> nên đi tiếp, nếu không sẽ ghi trùng bộ vừa có.`, `lo meets <b>${show(x)}</b> again and walks on, or it would record the same triple twice.`], { sorted: true, i, lo, hi, copies: [from, lo - 1], lines: [12] });
        }
        prev = total;
      }
    }
    if (!stopped) push(2, ["Hết số để cố định", "No more numbers to fix"], ["Bên phải không còn đủ hai số khác để thử thêm, nên việc tìm <b>kết thúc</b>.", "Fewer than two new numbers would remain on the right, so the search <b>ends</b>."], { sorted: true, lines: [1] });
    if ([...seen].sort().join(";") !== found.map((x) => x.join()).sort().join(";")) throw new Error("recorded run differs from trying every triple");

    push(3, ["Xong", "Done"], found.length ? [`Có <b>${found.length}</b> bộ ba khác nhau, chỉ sau ${looks} lần tính tổng.`, `There ${found.length === 1 ? "is <b>1</b> triple" : `are <b>${found.length}</b> different triples`}, found with only ${looks} sum${looks === 1 ? "" : "s"}.`] : [`Không có bộ ba nào. Chỉ cần ${looks} lần tính tổng để chắc chắn điều đó.`, `There is no triple, and ${looks} sum${looks === 1 ? " was" : "s were"} enough to be sure.`], { sorted: true, end: true, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Với mỗi số cố định, lo và hi chỉ tiến vào nhau: O(n). Cả thảy <b>O(n²)</b> thay vì O(n³). Ngoài đáp án và việc sắp xếp, bộ nhớ thêm là O(1).", "For each fixed number, lo and hi only move towards each other: O(n). In total <b>O(n²)</b> instead of O(n³). Besides the answer and the sort, extra memory is O(1)."], { sorted: true, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Cố định một số</b> để bài ba số thành bài hai số. Trên mảng đã sắp xếp, mỗi lần so sánh <b>loại được một số</b> khỏi lượt đó.", "<b>Fix one number</b> and three-sum becomes two-sum. On a sorted array every comparison <b>rules out a number</b> for that round."], { sorted: true, end: true });
    return { n, answer: found, steps, reach: Math.max(1, ...steps.map((s) => Math.abs(s.total || 0))) };
  },

  draw(st, g, { n, answer, reach }) {
    const { W } = g, phone = W < 500, pitch = Math.min(92, (W - 6) / n), c = Math.min(60, pitch - 6), y = 62, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−");
    const active = st.i !== undefined, open = st.lo !== undefined;
    g.text("cap", W / 2, 13, st.sorted ? ["đã sắp xếp tăng dần", "sorted, smallest first"] : ["mảng ban đầu", "the array as given"], { size: 14 });
    // The numbers still in play between lo and hi.
    if (open && st.lo <= st.hi) g.box("range", (X(st.lo) + X(st.hi)) / 2, y, X(st.hi) - X(st.lo) + c + 6, c + 12, { layer: 0, c: "g0", fill: "tint", r: 10 });
    st.cards.forEach(({ v, id }, k) => {
      const isI = active && k === st.i, ptr = open && (k === st.lo || k === st.hi), gone = open && !isI && (k < st.lo || k > st.hi) || active && k < st.i, mark = st.mark?.includes(k);
      const bad = st.drop && k === st[st.drop], good = mark || st.hit && (isI || ptr);
      g.box("v" + id, X(k), y, c, c, { t: show(v), size: Math.min(26, c * .46), c: good ? "g2" : bad || st.stop && isI || st.skip && isI ? "red" : isI ? "g1" : ptr ? "g0" : "line", fill: good || isI ? "tint" : "pane", on: isI || ptr || mark, dash: st.skip && isI, dim: gone && .3 });
    });
    const under = y + c / 2 + 3, name = under + 32;
    if (active) g.tag("i", X(st.i), under, name, "i", "g1");
    if (open) {
      if (st.lo === st.hi) g.tag("lo", X(st.lo), under, name, "lo = hi", "g0");
      else { g.tag("lo", X(st.lo), under, name, "lo", "g0"); g.tag("hi", X(st.hi), under, name, "hi", "g0"); }
    }
    // The gauge: where the sum lies compared with 0.
    const gy = name + 62, half = Math.min(300, W / 2 - 26), G = (v) => W / 2 + v / reach * half;
    if (open) {
      g.line("axis", W / 2 - half - 12, gy, W / 2 + half + 12, gy, { c: "soft", w: 2 });
      g.line("zero", W / 2, gy - 9, W / 2, gy + 9, { c: "g2", w: 4 });
      g.text("zt", W / 2, gy + 22, "0", { c: "g2", bold: true, size: 17 });
      g.text("neg", W / 2 - half - 12, gy + 22, ["quá nhỏ: lo →", "too small: lo →"], { a: "start", size: 14, c: st.total < 0 ? "red" : "soft", bold: st.total < 0 });
      g.text("pos", W / 2 + half + 12, gy + 22, ["quá lớn: ← hi", "too big: ← hi"], { a: "end", size: 14, c: st.total > 0 ? "red" : "soft", bold: st.total > 0 });
      if (st.total !== undefined) {
        if (st.prev !== null && Math.abs(G(st.prev) - G(st.total)) > 24) g.line("move", G(st.prev), gy, G(st.total) + 13 * Math.sign(st.prev - st.total), gy, { arrow: true, c: "g0", w: 4, layer: 1 });
        g.box("sum", G(st.total), gy, 22, 22, { r: 11, c: st.total ? "red" : "g2", fill: "solid", layer: 2 });
        g.text("sumt", Math.max(46, Math.min(W - 46, G(st.total))), gy - 25, [`tổng ${show(st.total)}`, `sum ${show(st.total)}`], { c: st.total ? "red" : "g2", bold: true, size: 15 });
      }
    }
    const chip = 104, cols = Math.min(6, Math.floor(W / (chip + 6))), row = (key, list, top, o) => list.forEach((x, k) => {
      const len = Math.min(cols, list.length - Math.floor(k / cols) * cols);
      g.box(key + k, W / 2 + (k % cols - (len - 1) / 2) * (chip + 6), top + Math.floor(k / cols) * 36, chip, 30, { t: x.t, size: 15, r: 15, ...o(x, k) });
    });
    const ry = st.sorted ? st.end ? name + 30 : gy + 52 : name + 14;
    if (st.grow) [[n, st.grow], [100, ["161.700", "161,700"]], [3000, ["≈ 4,5 tỉ", "≈ 4.5 billion"]]].forEach(([m, x], k) => {
      const yy = name + 14 + k * 40, last = k === 2;
      g.text("gn" + k, W / 2 - 24, yy, [`${m} số`, `${m} numbers`], { a: "end", size: 15 });
      g.box("gb" + k, W / 2 + 76, yy, 168, 32, { t: Array.isArray(x) ? [x[0] + " bộ", x[1] + " triples"] : [x + " bộ", x + (x === 1 ? " triple" : " triples")], size: 15, r: 16, c: last ? "red" : "line", on: last });
    });
    if (st.hits) {
      const most = phone ? 9 : 12, list = st.hits.slice(0, most);
      g.text("ht", W / 2, name - 20, st.hits.length ? st.hits.length > most ? [`${most} lần đầu gặp tổng 0`, `the first ${most} times the sum is 0`] : ["những lần gặp tổng 0", "every time the sum is 0"] : ["không lần nào tổng bằng 0", "the sum is never 0"], { size: 14 });
      row("h", list.map((h) => ({ t: h.at.map((k) => show(st.cards[k].v)).join(", "), again: h.again })), ry, (x) => ({ c: x.again ? "red" : "g2", fill: x.again ? "none" : "tint", dash: x.again }));
    }
    if (st.sorted) {
      g.text("rt", W / 2, ry, st.found.length ? ["các bộ đã ghi", "triples written down"] : ["chưa ghi bộ nào", "no triple written down yet"].map((x, k) => st.end ? ["không có bộ nào", "no triple"][k] : x), { size: 14 });
      row("r", st.found.map((x) => ({ t: x.map(show).join(", ") })), ry + 30, (x, k) => ({ c: "g2", fill: "tint", on: st.hit && k === st.found.length - 1, from: [W / 2, gy] }));
    }
    g.text("floor", 0, gy + 86, "");
  },
};
