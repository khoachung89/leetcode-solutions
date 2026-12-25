const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 75, Sort Colors. Coloured balls swap places while three pointers split the row into four zones, the 0s, the 1s, the unseen part and the 2s, and the unseen zone shrinks to nothing in a single pass. Viewers play, pause, step or scrub, switch language, change speed and try random rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 2, 1, 1, 0]] },
    trap: { name: ["Ví dụ dính bẫy", "The tricky one"], input: [[1, 2, 0, 1]] },
    long: { name: ["Tám quả bóng", "Eight balls"], input: [[2, 1, 0, 2, 1, 0, 0, 2]] },
  },
  random() {
    return [Array.from({ length: 4 + Math.floor(Math.random() * 5) }, () => Math.floor(Math.random() * 3))];
  },
  code: [
    "low, mid, high = 0, 0, len(nums) - 1",
    "while mid <= high:",
    "    if nums[mid] == 0:",
    "        nums[low], nums[mid] = nums[mid], nums[low]",
    "        low += 1; mid += 1",
    "    elif nums[mid] == 1:",
    "        mid += 1",
    "    else:",
    "        nums[mid], nums[high] = nums[high], nums[mid]",
    ["        high -= 1  # mid đứng yên", "        high -= 1  # mid stays"],
  ],

  record([nums]) {
    const n = nums.length, steps = [], count = [0, 1, 2].map((v) => nums.filter((x) => x === v).length), s = (x) => x === 1 ? "" : "s";
    let balls = nums.map((v, id) => ({ v, id })), low = 0, mid = 0, high = n - 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, balls: balls.map((b) => ({ ...b })), ...extra });
    const zones = () => ({ low, mid, high, zone: true });
    const sorted = [...nums].sort((a, b) => a - b);

    push(0, ["Xếp bóng theo màu", "Sort balls by colour"], [`Hàng này có ${n} quả, mỗi quả một trong ba màu 0, 1, 2. Hãy xếp <b>mọi số 0, rồi 1, rồi 2</b>, ngay trong mảng.`, `This row has ${n} ball${s(n)}, each in one of three colours 0, 1, 2. Arrange <b>all 0s, then 1s, then 2s</b>, inside the same array.`]);
    push(0, ["Kết quả cần có", "What we want"], [`Có ${count[0]} số 0, ${count[1]} số 1 và ${count[2]} số 2. Không được gọi hàm sắp xếp có sẵn, và lý tưởng là chỉ <b>đi qua mảng một lần</b>.`, `There ${count[0] === 1 ? "is" : "are"} ${count[0]} zero${s(count[0])}, ${count[1]} one${s(count[1])} and ${count[2]} two${s(count[2])}. No library sort is allowed, and ideally we <b>go through the array once</b>.`], { goal: sorted });

    push(1, ["Đếm rồi ghi lại?", "Count, then rewrite?"], [`Lượt 1 đếm, lượt 2 ghi đè. Đúng, nhưng phải <b>đi qua mảng hai lần</b>: ${n} lần đọc rồi ${n} lần ghi. Ta muốn xong ngay trong lượt đọc.`, `Pass 1 counts, pass 2 writes over. That is right, but it <b>goes through the array twice</b>: ${n} read${s(n)}, then ${n} write${s(n)}. We want to finish while reading.`], { count });
    // The tempting slip: move mid forward after swapping a 2 to the back.
    const slip = (a) => { const b = [...a]; let l = 0, m = 0, h = b.length - 1; while (m <= h) { if (b[m] === 0) { [b[l], b[m]] = [b[m], b[l]]; l++; m++; } else if (b[m] === 1) m++; else { [b[m], b[h]] = [b[h], b[m]]; h--; m++; } } return b; };
    const own = slip(nums).some((v, k) => v !== sorted[k]), toy = own ? nums : [1, 2, 0], out = slip(toy), fine = [...toy].sort((a, b) => a - b);
    push(1, ["Đổi chỗ xong rồi đi tiếp luôn?", "Swap, then always move on?"], [`Ném số 2 về cuối, số 0 về đầu, mỗi lần đổi xong lại bước tới. Với [${toy.join(", ")}], cách này cho ra <b>[${out.join(", ")}]</b>: sai, vì quả <b>vừa đổi về</b> chưa ai xem.`, `Throw 2s to the back and 0s to the front, stepping forward after every swap. For [${toy.join(", ")}] that gives <b>[${out.join(", ")}]</b>: wrong, because nobody looked at the ball that <b>just came back</b>.`], { toy, out, bad: out.map((v, k) => v !== fine[k]) });

    push(2, ["Chia hàng thành bốn vùng", "Split the row into four zones"], ["Từ trái sang: các số 0, các số 1, phần <b>chưa xem</b>, các số 2. Ba mốc low, mid, high là ranh giới. Lúc đầu mọi quả đều chưa xem.", "From the left: the 0s, the 1s, the <b>unseen</b> part, the 2s. The markers low, mid and high are the borders. At first every ball is unseen."], { ...zones(), lines: [0] });
    const told = {};
    while (mid <= high) {
      const v = balls[mid].v, left = () => high - mid + 1;
      if (v === 1) {
        const at = mid;
        mid++;
        push(2, ["Gặp 1: để yên", "A 1: leave it"], [`Nó đứng ngay sau vùng số 1, chỉ cần dời ranh giới mid qua nó. Còn <b>${left()}</b> quả chưa xem.`, `It already stands right after the 1s, so just move the border mid past it. <b>${left()}</b> ball${s(left())} left unseen.`], { ...zones(), hot: [at], lines: [1, 5, 6] });
        continue;
      }
      push(2, v ? ["Gặp 2: đưa về cuối", "A 2: send it to the back"] : ["Gặp 0: đưa lên đầu", "A 0: send it to the front"], v ? [`Số 2 phải về cuối. Chỗ dành cho nó là <b>high = ${high}</b>, ngay trước vùng số 2.`, `A 2 belongs at the back. Its place is <b>high = ${high}</b>, just before the zone of 2s.`] : [`Số 0 phải lên đầu. Chỗ dành cho nó là <b>low = ${low}</b>, ngay sau vùng số 0.`, `A 0 belongs at the front. Its place is <b>low = ${low}</b>, just after the zone of 0s.`], { ...zones(), hot: [mid], to: v ? high : low, lines: v ? [1, 7] : [1, 2] });
      const a = mid, b = v ? high : low, other = balls[b].v;
      [balls[a], balls[b]] = [balls[b], balls[a]];
      if (v) {
        high--;
        push(2, a === b ? ["Đã đúng chỗ, high lùi", "Already there, high steps back"] : ["Đổi chỗ, high lùi, mid đứng yên", "Swap, high steps back, mid stays"], a === b ? ["mid và high trùng nhau: quả cuối cùng chưa xem là số 2, nó đã đứng đúng chỗ.", "mid and high are at the same place: the last unseen ball is a 2 and already stands where it should."] : told[2] ? [`Quả ${other} vừa đổi về chưa được xem, nên mid chờ ở đó. Còn <b>${left()}</b> quả chưa xem.`, `The ${other} that came back is unseen, so mid waits there. <b>${left()}</b> ball${s(left())} left unseen.`] : [`Quả ${other} vừa đổi về đến từ vùng <b>chưa xem</b>. Nó có thể là bất kỳ số nào, nên mid phải ở lại xem nó. Còn ${left()} quả.`, `The ${other} that came back is from the <b>unseen</b> zone. It could be anything, so mid must stay and look at it. ${left()} left.`], { ...zones(), hot: a === b ? [b] : [a, b], swap: a === b ? null : [a, b], lines: [8, 9] });
        if (a !== b) told[2] = true;
      } else {
        low++; mid++;
        push(2, a === b ? ["Đã đúng chỗ, low và mid tiến", "Already there, low and mid advance"] : ["Đổi chỗ, low và mid cùng tiến", "Swap, low and mid advance"], a === b ? [`Chưa có số 1 nào ở giữa nên quả 0 đứng yên. Còn <b>${left()}</b> quả chưa xem.`, `There are no 1s in between, so the 0 stays put. <b>${left()}</b> ball${s(left())} left unseen.`] : [`Quả đổi về chắc chắn là <b>1</b>, vì nó đến từ vùng số 1 đã xem. Vậy mid được đi tiếp. Còn ${left()} quả chưa xem.`, `The ball that came back is surely a <b>1</b>, since it is from the zone of 1s already seen. So mid may move on. ${left()} left unseen.`], { ...zones(), hot: a === b ? [b] : [a, b], swap: a === b ? null : [a, b], lines: [3, 4] });
      }
    }
    const answer = balls.map((b) => b.v);
    if (answer.join() !== sorted.join()) throw new Error("not sorted");
    push(3, ["Hết phần chưa xem: đã xếp xong", "Nothing unseen: sorted"], ["mid đã vượt qua high, vùng chưa xem trống. Ba vùng còn lại nối nhau đúng thứ tự <b>0, 1, 2</b>.", "mid has passed high and the unseen zone is empty. The other three zones join up in the order <b>0, 1, 2</b>."], { ...zones(), lines: [1] });
    push(3, ["Chi phí", "Cost"], [`Mỗi vòng lặp làm vùng chưa xem bớt đúng một quả, nên có đúng <b>${n}</b> vòng: thời gian <b>O(n)</b>, một lượt. Bộ nhớ O(1).`, `Every round shrinks the unseen zone by exactly one ball, so there ${n === 1 ? "is" : "are"} exactly <b>${n}</b> round${s(n)}: <b>O(n)</b> time in one pass, O(1) memory.`], zones());
    push(3, ["Điều nên nhớ", "What to remember"], ["Hãy nói rõ <b>mỗi vùng chứa gì</b>, rồi chỉ di chuyển ranh giới khi điều đó còn đúng. Bước chia ba này cũng dùng trong quicksort khi có nhiều số trùng nhau.", "State <b>what each zone holds</b>, and move a border only when that stays true. The same three-way split helps quicksort when many values repeat."], zones());
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, phone = W < 500, COL = ["g1", "g4", "g0"], p = Math.min(phone ? 62 : 106, W / (n + 1.3)), d = Math.min(p - 5, phone ? 52 : 90), x0 = (W - p * n) / 2, X = (k) => x0 + (k + .5) * p, y = phone ? 86 : 104;
    const ball = (key, x, yy, v, o = {}) => g.box(key, x, yy, o.d || d, o.d || d, { t: String(v), size: (o.d || d) * .44, r: 60, c: COL[v], fill: "tint", bold: true, ...o });
    if (st.toy) {
      const q = Math.min(phone ? 54 : 74, (W - 20) / st.toy.length), px = (k) => W / 2 + (k - (st.toy.length - 1) / 2) * q, r = Math.min(q - 6, 60), gap = r + 56;
      g.text("t0", W / 2, 12, ["lúc đầu", "at first"], { size: 15, bold: true, c: "ink" });
      st.toy.forEach((v, k) => ball("ta" + k, px(k), 28 + r / 2, v, { d: r }));
      g.line("tl", W / 2, 34 + r, W / 2, gap + 12, { arrow: true });
      g.text("tw", W / 2 + 12, 24 + (r + gap) / 2, ["đổi xong luôn bước tới", "always step on"], { a: "start", size: phone ? 13 : 15 });
      st.out.forEach((v, k) => { ball("tb" + k, px(k), gap + 22 + r / 2, v, { d: r, on: st.bad[k], dash: st.bad[k], c: st.bad[k] ? "red" : COL[v] }); if (st.bad[k]) g.text("tx" + k, px(k), gap + r + 36, q < 60 ? "✗" : ["sai", "wrong"], { c: "red", bold: true, size: 15 }); });
      return;
    }
    st.balls.forEach((b, k) => {
      const hot = st.hot?.includes(k), unseen = st.zone && k >= st.mid && k <= st.high;
      ball("b" + b.id, X(k), y, b.v, { on: hot, pop: hot && !st.swap, edge: 2, dim: unseen && !hot && .6, layer: hot ? 2 : 1 });
      if (st.zone || st.count) g.text("ix" + k, X(k), y + d / 2 + 13, String(k), { size: 13 });
    });
    if (st.goal) {
      g.line("gl", W / 2, y + d / 2 + 10, W / 2, y + d / 2 + 42, { arrow: true, w: 3 });
      st.goal.forEach((v, k) => ball("g" + k, X(k), y + d + 54, v, { edge: 2 }));
    }
    if (st.count) {
      const w = Math.min(150, (W - 30) / 3), by = y + d / 2 + 76;
      g.text("c0", W / 2, y + d / 2 + 42, ["lượt 1: đếm      lượt 2: ghi đè lên mảng", "pass 1: count      pass 2: write over the array"], { size: 15, bold: true, c: "ink" });
      st.count.forEach((v, k) => g.box("cb" + k, W / 2 + (k - 1) * (w + 10), by + 6, w, 44, { t: [`số ${k}: ${v}`, `${k}s: ${v}`], c: COL[k], fill: "tint", size: 18, bold: true }));
    }
    const by = y + d / 2 + 44;
    if (st.zone) {
      const { low, mid, high } = st;
      // A bar under each zone, as wide as the zone is at this moment.
      [["z0", 0, low, "g1", ["số 0", "0s"]], ["z1", low, mid, "g4", ["số 1", "1s"]], ["zu", mid, high + 1, "soft", ["chưa xem", "unseen"]], ["z2", high + 1, n, "g0", ["số 2", "2s"]]].forEach(([key, a, b, c, name]) => {
        if (b > a) g.box(key, (X(a) + X(b - 1)) / 2, by, (b - a) * p - 4, 30, { c, fill: "tint", dash: key === "zu", edge: 2, bold: true, size: 15, t: key === "zu" && (b - a) * p < 70 ? "?" : name });
      });
      const up = y - d / 2 - 6, same = st.low === st.high;
      if (st.to === undefined) g.line("ll", X(low), up, X(low), up - 16, { c: "g1", w: 3 });
      if (st.to === undefined) g.line("hl", X(high), up, X(high), up - 16, { c: "g0", w: 3 });
      g.text("low", X(low) - (same ? 17 : 0), up - 29, "low", { c: "g1", bold: true, size: 16 });
      g.text("high", X(high) + (same ? 17 : 0), up - 29, "high", { c: "g0", bold: true, size: 16 });
      g.line("ml", X(mid), by + 18, X(mid), by + 30, { c: "red", w: 3 });
      g.text("mid", X(mid), by + 40, "mid", { c: "red", bold: true, size: 16 });
      if (st.to !== undefined && st.to !== st.hot[0]) g.line("go", X(st.hot[0]), y - d * .56, X(st.to), y - d * .56, { arrow: true, c: "red", w: 3, bend: st.to > st.hot[0] ? 9 : -9, layer: 2 });
    }
    g.text("floor", 0, by + 42, "");
  },
};
