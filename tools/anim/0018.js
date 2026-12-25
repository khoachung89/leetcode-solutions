const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 18, 4Sum. Two numbers are fixed and drop into the first two of four slots, then two pointers on the sorted array look for the pair that fills the remaining gap. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, -1, 0, -2, 2], 0] },
    twins: { name: ["Toàn số trùng", "All numbers equal"], input: [[2, 2, 2, 2, 2], 8] },
    other: { name: ["Đích khác 0", "Another target"], input: [[5, -3, 1, 4, 2, -1], 7] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 2);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * 9) - 4), Math.floor(Math.random() * 9) - 4];
  },
  code: [
    "nums.sort()",
    "for i in range(n - 3):",
    "    if i > 0 and nums[i] == nums[i - 1]: continue",
    "    for j in range(i + 1, n - 2):",
    "        if j > i + 1 and nums[j] == nums[j - 1]: continue",
    "        lo, hi = j + 1, n - 1",
    "        while lo < hi:",
    "            total = nums[i] + nums[j] + nums[lo] + nums[hi]",
    "            if total < target: lo += 1",
    "            elif total > target: hi -= 1",
    "            else:",
    "                result.append([nums[i], nums[j], nums[lo], nums[hi]])",
    "                lo += 1; hi -= 1",
    "                while lo < hi and nums[lo] == nums[lo - 1]: lo += 1",
    "return result",
  ],

  record([input, target]) {
    const n = input.length, show = (v) => String(v).replace("-", "−"), sum = (...a) => a.map((v, k) => k ? (v < 0 ? "− " + -v : "+ " + v) : show(v)).join(" "), T = show(target);
    const steps = [], found = [];
    let cards = input.map((v, id) => ({ v, id }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, cards, found: [...found], ...extra });

    // The plain way, to check the run and to count the repeats.
    const seen = new Set();
    let hits = 0, first = null, quads = 0;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) {
      quads++;
      if (input[a] + input[b] + input[c] + input[d] !== target) continue;
      hits++;
      first ||= [a, b, c, d];
      seen.add([input[a], input[b], input[c], input[d]].sort((x, y) => x - y).join());
    }

    push(0, [`Bốn số có tổng bằng ${T}`, `Four numbers that add up to ${T}`], [`Có ${n} số. Tìm mọi nhóm bốn số ở <b>bốn vị trí khác nhau</b> có tổng bằng <b>${T}</b>.`, `There are ${n} numbers. Find every group of four, from <b>four different positions</b>, that adds up to <b>${T}</b>.`]);
    push(0, first ? ["Một nhóm hợp lệ", "One valid group"] : ["Ở đây không có nhóm nào", "Here there is none"], first
      ? [`<b>${sum(...first.map((k) => input[k]))} = ${T}</b>. Mỗi bộ giá trị chỉ ghi <b>một lần</b>, dù lấy được từ nhiều vị trí.`, `<b>${sum(...first.map((k) => input[k]))} = ${T}</b>. Each set of values is written down <b>once</b>, even if several positions give it.`]
      : ["Đáp án là danh sách rỗng, nhưng phải tìm sao cho <b>chắc chắn</b> là không có.", "The answer is an empty list, but we must search well enough to be <b>sure</b>."], { mark: first });

    push(1, ["Thử mọi nhóm bốn số?", "Try every group of four?"], [`Ở đây có <b>${quads}</b> nhóm, ra tổng đúng ${hits} lần${hits > seen.size ? ` nhưng chỉ có ${seen.size} bộ khác nhau` : ""}. Với 200 số là <b>gần 65 triệu</b> nhóm, tăng theo n⁴.`, `There ${quads === 1 ? "is" : "are"} <b>${quads}</b> group${quads === 1 ? "" : "s"} here, and ${hits} reach${hits === 1 ? "es" : ""} the target${hits > seen.size ? `, though they give only ${seen.size} distinct set${seen.size === 1 ? "" : "s"}` : ""}. With 200 numbers it is <b>nearly 65 million</b>, growing like n⁴.`], { grow: quads });
    push(1, ["Bẫy tràn số 32 bit", "The 32-bit overflow trap"], ["Mỗi số có thể tới 10⁹, nên bốn số cộng lại tới <b>4 tỉ</b>, vượt giới hạn 32 bit. C# hay Java phải cộng bằng kiểu <b>64 bit</b>; Python và JavaScript thì không lo.", "Each value can reach 10⁹, so four of them reach <b>4 billion</b>, past the 32-bit limit. C# or Java must add in <b>64 bits</b>; Python and JavaScript are safe here."], { over: true });

    cards = [...cards].sort((a, b) => a.v - b.v);
    const a = cards.map((x) => x.v);
    push(2, ["Cố định hai, tìm hai", "Fix two, search for two"], ["Sắp xếp trước. Rồi <b>cố định hai số</b> bằng hai vòng lặp. Hai chỗ trống còn lại là bài quen thuộc: tìm cặp có tổng cho trước bằng <b>hai con trỏ</b>.", "Sort first. Then <b>fix two numbers</b> with two loops. The two open slots are a familiar task: find a pair with a given sum using <b>two pointers</b>."], { sorted: true, slots: true, lines: [0] });
    let looks = 0, fixes = 0, low = 0, high = 0;
    if (n < 4) push(2, ["Không đủ bốn số", "Fewer than four numbers"], [`Chỉ có ${n} số nên không vòng lặp nào chạy.`, `With only ${n} number${n === 1 ? "" : "s"}, no loop ever runs.`], { sorted: true, slots: true, lines: [1] });
    for (let i = 0; i < n - 3; i++) {
      if (i && a[i] === a[i - 1]) {
        push(2, [`Số thứ nhất lại là ${show(a[i])}: bỏ qua`, `First number ${show(a[i])} again: skip`], [`Mọi nhóm bắt đầu bằng ${show(a[i])} đã tìm xong ở lượt trước. Làm lại chỉ sinh ra <b>bộ trùng</b>.`, `Every group that starts with ${show(a[i])} was found last time. Doing it again would only <b>repeat</b> them.`], { sorted: true, slots: true, i, skip: "i", lines: [1, 2] });
        continue;
      }
      for (let j = i + 1; j < n - 2; j++) {
        if (j > i + 1 && a[j] === a[j - 1]) {
          push(2, [`Số thứ hai lại là ${show(a[j])}: bỏ qua`, `Second number ${show(a[j])} again: skip`], [`Cặp ${show(a[i])} và ${show(a[j])} vừa xét xong, xét nữa chỉ ra <b>bộ trùng</b>.`, `The pair ${show(a[i])} and ${show(a[j])} was just handled, so again would only give <b>repeats</b>.`], { sorted: true, slots: true, i, j, skip: "j", lines: [3, 4] });
          continue;
        }
        let lo = j + 1, hi = n - 1;
        const need = target - a[i] - a[j], N = show(need), base = { sorted: true, slots: true, i, j, need };
        push(2, [`Cố định ${show(a[i])} và ${show(a[j])}`, `Fix ${show(a[i])} and ${show(a[j])}`], fixes++
          ? [`Hai số còn lại phải có tổng <b>${N}</b>. lo và hi trở về hai đầu phần bên phải.`, `The other two must add up to <b>${N}</b>. lo and hi go back to both ends of the part on the right.`]
          : [`${T} trừ đi hai số này còn <b>${N}</b>. Vậy cần hai số bên phải có tổng ${N}: lo ở số nhỏ nhất, hi ở số lớn nhất.`, `${T} minus these two leaves <b>${N}</b>. So we need two numbers on the right that add up to ${N}: lo at the smallest, hi at the largest.`], { ...base, lo, hi, lines: j === i + 1 ? [1, 3, 5] : [3, 5] });
        while (lo < hi) {
          const pair = a[lo] + a[hi], x = show(a[lo]), y = show(a[hi]), at = { ...base, lo, hi, pair };
          looks++;
          if (pair < need) {
            push(2, [`${sum(a[lo], a[hi])} = ${show(pair)}: còn thiếu`, `${sum(a[lo], a[hi])} = ${show(pair)}: too small`], low++
              ? [`Cần ${N}. Bỏ ${x}, <b>lo sang phải</b> để tổng lớn lên.`, `We need ${N}. Drop ${x}: <b>lo moves right</b> for a bigger sum.`]
              : [`Cần ${N}. ${x} đã đi với số lớn nhất còn lại mà vẫn thiếu, nên bỏ ${x}: <b>lo sang phải</b>.`, `We need ${N}. ${x} falls short even with the largest number left, so drop it: <b>lo moves right</b>.`], { ...at, drop: "lo", lines: [6, 7, 8] });
            lo++;
          } else if (pair > need) {
            push(2, [`${sum(a[lo], a[hi])} = ${show(pair)}: bị thừa`, `${sum(a[lo], a[hi])} = ${show(pair)}: too big`], high++
              ? [`Cần ${N}. Bỏ ${y}, <b>hi sang trái</b> để tổng nhỏ lại.`, `We need ${N}. Drop ${y}: <b>hi moves left</b> for a smaller sum.`]
              : [`Cần ${N}. ${y} đã đi với số nhỏ nhất còn lại mà vẫn thừa, nên bỏ ${y}: <b>hi sang trái</b>.`, `We need ${N}. ${y} is too much even with the smallest number left, so drop it: <b>hi moves left</b>.`], { ...at, drop: "hi", lines: [6, 7, 9] });
            hi--;
          } else {
            found.push([a[i], a[j], a[lo], a[hi]]);
            const twin = lo + 1 < hi - 1 && a[lo + 1] === a[lo];
            push(2, [`${sum(a[lo], a[hi])} = ${show(pair)}: vừa khít`, `${sum(a[lo], a[hi])} = ${show(pair)}: a perfect fit`], twin
              ? [`Ghi lại nhóm này. lo và hi cùng tiến vào, và lo <b>nhảy qua các số ${x} giống nhau</b> để không ghi trùng.`, `Write the group down. lo and hi both move in, and lo <b>jumps over equal ${x}s</b> so nothing is written twice.`]
              : ["Bốn ô đã đầy và tổng đúng bằng đích: <b>ghi lại</b>. Rồi lo và hi cùng tiến vào.", "All four slots are filled and the sum is right: <b>write it down</b>. Then lo and hi both move in."], { ...at, hit: true, lines: twin ? [10, 11, 12, 13] : [10, 11, 12] });
            lo++; hi--;
            while (lo < hi && a[lo] === a[lo - 1]) lo++;
          }
        }
      }
    }
    if ([...seen].sort().join(";") !== found.map((x) => x.join()).sort().join(";")) throw new Error("recorded run differs from trying every group of four");

    push(3, ["Xong", "Done"], found.length ? [`Có <b>${found.length}</b> bộ${found.length > 1 ? " khác nhau" : ""}, sau ${looks} lần tính tổng.`, `There ${found.length === 1 ? "is <b>1</b> group" : `are <b>${found.length}</b> different groups`}, found with ${looks} sum${looks === 1 ? "" : "s"}.`] : [`Không có nhóm nào. ${looks} lần tính tổng là đủ để chắc chắn.`, `There is no group. ${looks} sum${looks === 1 ? " is" : "s are"} enough to be sure.`], { sorted: true, lines: [14] });
    push(3, ["Chi phí", "Cost"], ["Hai vòng lặp cố định hai số, mỗi lần hai con trỏ quét O(n): cả thảy <b>O(n³)</b> thay vì O(n⁴). Ngoài đáp án và việc sắp xếp, bộ nhớ thêm là <b>O(1)</b>.", "Two loops fix two numbers, and each time the two pointers scan O(n): in total <b>O(n³)</b> instead of O(n⁴). Besides the answer and the sort, extra memory is <b>O(1)</b>."], { sorted: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thêm một số thì thêm <b>một vòng lặp bên ngoài</b>, lõi hai con trỏ giữ nguyên. Nhờ vậy 3Sum, 4Sum hay kSum đều cùng một khuôn.", "One more number means <b>one more outer loop</b>, while the two-pointer core stays the same. 3Sum, 4Sum and kSum all follow this pattern."], { sorted: true });
    return { n, target, answer: found, steps };
  },

  draw(st, g, { n, target }) {
    const { W } = g, pitch = Math.min(92, (W - 6) / Math.max(n, 4)), c = Math.min(60, pitch - 6), y = 62, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−"), mid = W / 2;
    const tone = { i: "g1", j: "g3", lo: "g0", hi: "g0" }, names = ["i", "j", "lo", "hi"], where = (k) => names.find((p) => st[p] === k);
    g.text("cap", mid, 13, st.sorted ? ["đã sắp xếp tăng dần", "sorted, smallest first"] : ["mảng ban đầu", "the array as given"], { size: 14 });
    if (st.lo !== undefined) g.box("range", (X(st.lo) + X(st.hi)) / 2, y, X(st.hi) - X(st.lo) + c + 6, c + 12, { layer: 0, c: "g0", fill: "tint", r: 10 });
    st.cards.forEach(({ v, id }, k) => {
      const p = where(k), mark = st.mark?.includes(k), good = mark || st.hit && p, bad = st.drop && p === st.drop || st.skip && p === st.skip;
      const gone = !p && (st.lo !== undefined ? k < st.lo || k > st.hi : st.i !== undefined && k < (st.j ?? st.i));
      g.box("v" + id, X(k), y, c, c, { t: show(v), size: Math.min(26, c * .46), c: good ? "g2" : bad ? "red" : p ? tone[p] : "line", fill: good || p === "i" || p === "j" ? "tint" : "pane", on: p || mark, dash: st.skip && bad, dim: gone && .3 });
    });
    const under = y + c / 2 + 3, name = under + 32;
    for (const p of names) if (st[p] !== undefined) g.tag(p, X(st[p]), under, name, p, tone[p]);

    // Four slots: two fixed numbers, then the pair the pointers are holding.
    const sy = name + 46, sw = Math.min(64, (W - 100) / 5), step = sw + 24, tail = 66, x0 = mid - (3 * step + sw + tail) / 2 + sw / 2, S = (k) => x0 + k * step;
    if (st.slots) {
      names.forEach((p, k) => {
        const set = st[p] !== undefined && (k < 2 || st.pair !== undefined);
        g.box("s" + k, S(k), sy, sw, 42, { t: set ? show(st.cards[st[p]].v) : "?", size: 21, c: st.hit ? "g2" : set ? tone[p] : "soft", fill: set ? "tint" : "none", dash: !set, on: set && k > 1 });
        if (k) g.text("+" + k, (S(k) + S(k - 1)) / 2, sy, "+", { size: 19 });
      });
      g.text("eq", S(3) + sw / 2 + 10, sy, `= ${show(target)}`, { a: "start", size: 20, bold: true, c: "g2" });
      g.text("f1", (S(0) + S(1)) / 2, sy + 37, ["cố định", "fixed"], { size: 14 });
      const t = st.need === undefined ? ["hai con trỏ", "two pointers"] : [`cần tổng ${show(st.need)}`, `need sum ${show(st.need)}`];
      g.text("f2", (S(2) + S(3)) / 2, sy + 37, t, { size: 14, c: st.need === undefined ? "soft" : "g0", bold: st.need !== undefined });
      if (st.pair !== undefined) {
        const d = st.need - st.pair;
        g.text("cmp", (S(2) + S(3)) / 2, sy + 58, d ? [`đang có ${show(st.pair)}, ${d > 0 ? "thiếu" : "thừa"} ${Math.abs(d)}`, `have ${show(st.pair)}, ${Math.abs(d)} ${d > 0 ? "short" : "over"}`] : ["vừa khít ✓", "it fits ✓"], { size: 14, bold: true, c: d ? "red" : "g2" });
      }
    }
    if (st.grow !== undefined) [[n, String(st.grow)], [50, ["230.300", "230,300"]], [200, ["≈ 65 triệu", "≈ 65 million"]]].forEach(([m, x], k) => {
      const yy = name + 8 + k * 42, v = Array.isArray(x) ? x : [x, x];
      g.text("gn" + k, mid - 24, yy, [`${m} số`, `${m} numbers`], { a: "end", size: 15 });
      g.box("gb" + k, mid + 76, yy, 168, 32, { t: [v[0] + " nhóm", v[1] + (v[1] === "1" ? " group" : " groups")], size: 15, r: 16, c: k === 2 ? "red" : "line", on: k === 2 });
    });
    if (st.over) {
      // A bar of 4 billion against the room of a signed 32-bit integer.
      const half = Math.min(260, mid - 8), left = mid - half, by = name + 56, cut = left + half * 2 * 2147483647 / 4e9;
      g.box("room", (left + cut) / 2, by, cut - left, 34, { c: "g2", fill: "tint", t: ["vừa trong 32 bit", "fits in 32 bits"], size: 15, r: 3 });
      g.box("spill", (cut + left + half * 2) / 2, by, left + half * 2 - cut, 34, { c: "red", fill: "tint", dash: true, on: true, t: ["tràn", "overflow"], size: 15, r: 3 });
      g.text("four", mid, by - 34, ["4 × 1.000.000.000 = 4.000.000.000", "4 × 1,000,000,000 = 4,000,000,000"], { size: 16, bold: true, c: "ink" });
      g.line("cut", cut, by + 20, cut, by + 34, { c: "g2", w: 2 });
      g.text("max", cut, by + 45, ["2.147.483.647", "2,147,483,647"], { size: 14, c: "g2", bold: true });
      g.text("wrap", mid, by + 78, ["32 bit sẽ ra −294.967.296", "in 32 bits it becomes −294,967,296"], { size: 15, c: "red", bold: true });
    }

    const chip = 122, cols = Math.min(5, Math.floor(W / (chip + 6))), ry = st.slots ? sy + 90 : name + 20;
    if (st.sorted) {
      g.text("rt", mid, ry, st.found.length ? ["các nhóm đã ghi", "groups written down"] : st.part === 3 ? ["không có nhóm nào", "no group"] : ["chưa ghi nhóm nào", "no group written down yet"], { size: 14 });
      st.found.forEach((x, k) => {
        const len = Math.min(cols, st.found.length - Math.floor(k / cols) * cols);
        g.box("r" + k, mid + (k % cols - (len - 1) / 2) * (chip + 6), ry + 30 + Math.floor(k / cols) * 36, chip, 30, { t: x.map(show).join(", "), size: 15, r: 15, c: "g2", fill: "tint", on: st.hit && k === st.found.length - 1, from: [mid, sy] });
      });
    }
    g.text("floor", 0, sy + 128, "");
  },
};
