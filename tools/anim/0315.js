const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 315, Count of Smaller Numbers After Self. The array is read from right to left while the bars of a Fenwick tree light up, first to count the smaller values already seen, then to add the new one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a binary indexed tree visualizer.",
  limit: 300,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 4, 12, 2, 7, 15, 4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 6, 1]] },
    same: { name: ["Số trùng và số âm", "Repeats and negatives"], input: [[3, -1, 0, 3, -1, -5]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 16) - 3)];
  },
  code: [
    "rank = {v: i + 1 for i, v in enumerate(sorted(set(nums)))}",
    "tree = [0] * (m + 1)",
    "for i in range(len(nums) - 1, -1, -1):",
    ["    r = rank[nums[i]]", "    r = rank[nums[i]]"],
    ["    j = r - 1                 # đếm các hạng nhỏ hơn", "    j = r - 1                 # count smaller ranks"],
    "    while j > 0:",
    "        result[i] += tree[j]; j -= j & -j",
    ["    j = r                     # ghi nhận nums[i]", "    j = r                     # record nums[i]"],
    "    while j <= m:",
    "        tree[j] += 1; j += j & -j",
  ],

  record([nums]) {
    const n = nums.length, values = [...new Set(nums)].sort((a, b) => a - b), m = values.length, rank = new Map(values.map((v, i) => [v, i + 1])), steps = [];
    const tree = Array(m + 1).fill(0), seen = Array(m + 1).fill(0), result = Array(n).fill(null), plain = (k) => k === 1 ? "" : "s";
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, tree: [...tree], seen: [...seen], result: [...result], ...extra });
    const smaller = nums.map((x, i) => nums.map((y, j) => j).filter((j) => j > i && nums[j] < x));

    // The place with the most smaller numbers makes the clearest example.
    const ex = smaller.reduce((b, s, i) => s.length > smaller[b].length ? i : b, 0);
    push(0, ["Bên phải có mấy số nhỏ hơn?", "How many smaller ones to the right?"], ["Với mỗi số trong mảng, đếm xem <b>phía bên phải</b> nó có bao nhiêu số <b>nhỏ hơn hẳn</b> nó.", "For every number in the array, count how many numbers <b>to its right</b> are <b>strictly smaller</b>."]);
    push(0, [`Ví dụ với số ${nums[ex]}`, `Example: the number ${nums[ex]}`], smaller[ex].length ? [`Bên phải ${nums[ex]} có ${smaller[ex].map((j) => nums[j]).join(", ")} nhỏ hơn nó, nên đáp án ở vị trí này là <b>${smaller[ex].length}</b>. Số bằng nó không được tính.`, `To the right of ${nums[ex]}, the smaller ${smaller[ex].length === 1 ? "one is" : "ones are"} ${smaller[ex].map((j) => nums[j]).join(", ")}. So the answer here is <b>${smaller[ex].length}</b>. Equal numbers do not count.`]
      : [`Bên phải ${nums[ex]} không có số nào nhỏ hơn nó, nên đáp án ở vị trí này là <b>0</b>. Số bằng nó không được tính.`, `Nothing to the right of ${nums[ex]} is smaller, so the answer here is <b>0</b>. Equal numbers do not count.`], { at: ex, hits: smaller[ex] });

    const pairs = n * (n - 1) / 2;
    push(1, ["So từng cặp thì quá nhiều", "Comparing every pair is too much"], [`Mỗi số so với mọi số bên phải: ${n} số cần <b>${pairs}</b> lần so. Nhưng 100.000 số cần khoảng <b>5 tỉ</b> lần: O(n²).`, `Each number against all on its right: ${n} number${plain(n)} need${n === 1 ? "s" : ""} <b>${pairs}</b> comparison${plain(pairs)}. But 100,000 numbers need about <b>5 billion</b>: O(n²).`], { at: 0, hits: [...Array(n).keys()].slice(1) });
    push(1, ["Mỗi lần lại đếm từ đầu", "Counting from scratch each time"], ["Các số bên phải của hai vị trí cạnh nhau <b>gần như giống hệt</b>, vậy mà ta đếm lại từ đầu. Cần nhớ những gì đã thấy, và trả lời nhanh: đã thấy bao nhiêu số nhỏ hơn x?", "Two neighbouring places have <b>nearly the same</b> numbers to their right, yet we recount them. We should remember what we saw, and quickly answer: how many seen values are below x?"], { at: Math.min(1, n - 1), hits: [...Array(n).keys()].slice(2) });

    push(2, ["Đi từ phải sang trái", "Walk from right to left"], ["Khi đứng ở vị trí i, những số <b>đã đi qua</b> chính là những số bên phải nó. Chỉ còn phải đếm trong đám đã thấy.", "Standing at place i, the numbers <b>already passed</b> are exactly those on its right. We only have to count among what we have seen."], { at: n - 1, walk: true, lines: [2] });
    push(2, ["Đổi giá trị thành thứ hạng", "Turn values into ranks"], [`Xếp các giá trị khác nhau: bé nhất là hạng 1, lớn nhất là hạng ${m}. Mỗi hạng có một cột ghi <b>đã thấy mấy lần</b>. Số âm hay số rất lớn đều không sao.`, `Sort the distinct values: the smallest gets rank 1, the largest rank ${m}. Each rank has a column that says <b>how often it was seen</b>. Negative or huge values are no problem.`], { axis: true, lines: [0] });
    push(2, ["Cây Fenwick: các thanh cộng sẵn", "Fenwick tree: ready-made sums"], [`Cộng từng cột một thì chậm. Mỗi thanh giữ sẵn tổng của <b>các cột nằm dưới nó</b>: thanh dài 1, 2, 4… cột. Vài thanh là ghép đủ mọi đoạn tính từ hạng 1.`, `Adding column by column is slow. Each bar keeps the sum of <b>the columns below it</b>: bars are 1, 2, 4… columns wide. A few bars make up any stretch that starts at rank 1.`], { axis: true, bars: true, lines: [1] });

    for (let i = n - 1; i >= 0; i--) {
      const x = nums[i], r = rank.get(x), used = [], touched = [];
      let total = 0;
      for (let j = r - 1; j > 0; j -= j & -j) { total += tree[j]; used.push(j); }
      result[i] = total;
      const sum = [...used].reverse().map((j) => tree[j]).join(" + ");
      push(2, [`Đếm số nhỏ hơn ${x}`, `Count values below ${x}`], !used.length ? [`${x} có hạng 1, là giá trị bé nhất. Không hạng nào nhỏ hơn, nên kết quả là <b>0</b>.`, `${x} has rank 1, the smallest value. No rank is below it, so the result is <b>0</b>.`]
        : [`${x} có hạng ${r}, nên cần tổng các hạng 1 đến ${r - 1}. ${used.length === 1 ? "Chỉ một thanh là phủ đủ" : `Đúng ${used.length} thanh ghép kín đoạn đó`}: ${used.length > 1 ? sum + " = " : ""}<b>${total}</b>.`, `${x} has rank ${r}, so we need ranks 1 to ${r - 1}. ${used.length === 1 ? "A single bar covers them" : `Exactly ${used.length} bars cover them`}: ${used.length > 1 ? sum + " = " : ""}<b>${total}</b>.`],
        { axis: true, bars: true, at: i, walk: true, r, used, fresh: i, lines: [2, 3, 4, 5, 6] });
      for (let j = r; j <= m; j += j & -j) { tree[j]++; touched.push(j); }
      seen[r]++;
      push(2, [`Ghi nhận ${x} đã thấy`, `Record that ${x} was seen`], touched.length === 1 ? [`Cột hạng ${r} tăng 1. Chỉ có một thanh nằm trên cột này nên chỉ sửa <b>một chỗ</b>.`, `The column of rank ${r} grows by 1. Only one bar lies over it, so there is <b>one place</b> to fix.`]
        : [`Cột hạng ${r} tăng 1. Chỉ sửa <b>${touched.length} thanh</b> nằm trên cột này, các thanh khác giữ nguyên.`, `The column of rank ${r} grows by 1. Fix only the <b>${touched.length} bars</b> over that column; the others stay.`], { axis: true, bars: true, at: i, walk: true, r, touched, lines: [7, 8, 9] });
    }
    if (result.some((x, i) => x !== smaller[i].length)) throw new Error("the tree disagrees with plain counting");
    const look = { axis: true, bars: true, done: true };
    push(3, ["Xong", "Done"], [`Kết quả: <b>${result.join(", ")}</b>.`, `Result: <b>${result.join(", ")}</b>.`], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi lần đếm hay ghi chỉ chạm nhiều nhất cỡ log n thanh. Tổng cộng <b>O(n log n)</b> thời gian, <b>O(n)</b> bộ nhớ. Với 100.000 số, mỗi lần chỉ chạm nhiều nhất 17 thanh.", "Each count or update touches at most about log n bars. In total <b>O(n log n)</b> time and <b>O(n)</b> memory. With 100,000 numbers that is at most 17 bars each time."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi về “bên phải” thường dễ hơn khi <b>đi ngược</b>. Cần vừa thêm số vừa đếm “nhỏ hơn x”, hãy nghĩ tới <b>cây Fenwick trên thứ hạng</b>.", "Questions about “to the right” often get easier when you <b>walk backwards</b>. To add numbers and count “below x” at once, think of a <b>Fenwick tree over ranks</b>."], look);
    return { nums, n, m, values, answer: result, steps };
  },

  draw(st, g, { nums, n, m, values }) {
    const { W } = g, phone = W < 500, lab = phone ? 54 : 110, count = Math.max(n, m, 4), pitch = Math.min(phone ? 40 : 84, (W - lab - 2) / count), x0 = (W - lab - pitch * count) / 2, c = Math.min(phone ? 34 : 44, pitch - 4), font = c * .46;
    const AX = (i) => x0 + lab + (count - n) * pitch / 2 + (i + .5) * pitch, X = (r) => x0 + lab + (count - m) * pitch / 2 + (r - .5) * pitch, left = x0 + lab - 10;
    const name = (key, y, words, o = {}) => g.text(key, left, y, words, { a: "end", size: phone ? 13 : 15, ...o });
    const y0 = c / 2 + 24, y1 = y0 + c + 6;
    name("ln", y0, ["mảng", "array"]);
    nums.forEach((v, i) => {
      const hot = st.at === i, hit = st.hits?.includes(i), past = st.walk && i > st.at;
      g.box("a" + i, AX(i), y0, c, c, { t: v, size: font, c: hot ? "red" : hit ? "g0" : past ? "g2" : "line", fill: hot || hit || past ? "tint" : "pane", on: hot || hit });
      if (st.result[i] !== null) g.box("o" + i, AX(i), y1, c, c, { t: st.result[i], size: font * 1.05, c: st.fresh === i ? "red" : "g1", fill: st.fresh === i || st.done ? "tint" : "none", on: st.fresh === i, bold: true, edge: 0 });
    });
    if (st.at !== undefined && st.walk) g.text("i", AX(st.at), 11, "i", { size: 15, c: "red", bold: true });
    if (st.result.some((x) => x !== null)) name("lr", y1, ["kết quả", "result"], { c: "g1", bold: true });

    // Fenwick bars: bar j covers the ranks (j - lowbit, j]; wider bars sit higher.
    const levels = Math.floor(Math.log2(m)) + 1, bh = phone ? 28 : 32, row = bh + (phone ? 7 : 8), top = y1 + c / 2 + (phone ? 22 : 30), axis = top + levels * row + c / 2 + 4, cy = axis + c / 2 + 18;
    if (st.axis) {
      if (st.r > 1 && st.used) { g.box("zone", (X(1) + X(st.r - 1)) / 2, (top + cy + 34) / 2 - 3, (st.r - 1) * pitch, cy + 34 - top + 6, { layer: 0, c: "g0", fill: "tint", dim: .5, r: 10 }); }
      if (st.touched) g.box("zone2", X(st.r), (top + cy + 34) / 2 - 3, pitch, cy + 34 - top + 6, { layer: 0, c: "g2", fill: "tint", dim: .6, r: 10 });
      name("lv", axis, ["giá trị", "value"]);
      name("lc", cy, ["đã thấy", "seen"]);
      values.forEach((v, k) => {
        const r = k + 1, hot = st.r === r;
        g.box("v" + r, X(r), axis, c, c, { t: v, size: font, r: c / 2, c: hot ? "red" : "line", fill: hot ? "tint" : "pane", on: hot });
        g.text("c" + r, X(r), cy, st.seen[r], { size: 16, c: st.touched && hot ? "g2" : st.seen[r] ? "ink" : "soft", bold: !!st.seen[r] });
      });
    }
    if (st.bars) for (let j = 1; j <= m; j++) {
      const low = j & -j, y = top + (levels - 1 - Math.log2(low)) * row + bh / 2, used = st.used?.includes(j), hit = st.touched?.includes(j);
      g.box("t" + j, (X(j - low + 1) + X(j)) / 2, y, low * pitch - 5, bh, { t: st.tree[j], size: 16, c: used ? "g0" : hit ? "g2" : "soft", fill: used || hit ? "solid" : "pane", on: used || hit, bold: true });
      if (j === low) name("lb" + j, y, low === 1 ? ["1 cột", "1 wide"] : [low + " cột", low + " wide"]);
    }
    if (st.axis) for (let r = 1; r <= m; r++) g.text("rk" + r, X(r), cy + 22, "#" + r, { size: 13, c: st.r === r ? "red" : "soft" });
    if (st.axis) name("lk", cy + 22, ["hạng", "rank"]);
    g.text("floor", 0, cy + 30, "");
  },
};
