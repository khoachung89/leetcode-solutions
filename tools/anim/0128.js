const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 128, Longest Consecutive Sequence. The numbers go into a hash set and are drawn on a number line, where every run has exactly one start: the number whose left neighbour is missing. Only from a start does a bar grow to the right and measure the run. Viewers play, pause, step or scrub, switch language, change speed and try random lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[100, 4, 200, 1, 3, 2]] },
    twice: { name: ["Có số trùng", "With duplicates"], input: [[1, 0, 1, 2, 7, 6]] },
    minus: { name: ["Có số âm", "Negative numbers"], input: [[-1, 10, -3, 11, -2, 5, 0]] },
  },
  random() {
    for (;;) {
      const a = Array.from({ length: 6 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 14) + (Math.random() < .2 ? 20 : 0)), s = new Set(a);
      if (s.size + [...s].filter((v) => !s.has(v - 1)).length <= 10) return [a];
    }
  },
  code: [
    "values = set(nums)",
    "best = 0",
    "for x in values:",
    "    if x - 1 in values:",
    ["        continue  # x không phải đầu dãy", "        continue  # x does not start a run"],
    "    end = x",
    "    while end + 1 in values:",
    "        end += 1",
    "    best = max(best, end - x + 1)",
    "return best",
  ],

  record([nums]) {
    const steps = [], S = new Set(nums), show = (v) => String(v).replace("-", "−"), line = [...S].sort((a, b) => a - b), runs = [], bars = {};
    for (const v of line) { const r = runs[runs.length - 1]; if (r && r[0] + r[1] === v) r[1]++; else runs.push([v, 1]); }
    const top = runs.reduce((a, r) => r[1] > a[1] ? r : a, [0, 0]), chain = ([a, k]) => k > 5 ? `${show(a)}, ${show(a + 1)}, ..., ${show(a + k - 1)}` : Array.from({ length: k }, (_, i) => show(a + i)).join(", ");
    const n = nums.length, dup = n - S.size, touch = runs.reduce((a, r) => a + r[1] * (r[1] + 1) / 2, 0);
    let best = 0;
    const done = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, bars: { ...bars }, done: [...done], set: true, ...extra });
    const chip = () => [{ c: "g2", t: [`dài nhất <strong>${best}</strong>`, `longest <strong>${best}</strong>`] }];

    push(0, ["Tìm dãy số liên tiếp dài nhất", "Find the longest consecutive run"], n ? ["Dãy liên tiếp là các giá trị hơn nhau đúng 1, như 4, 5, 6. Chúng nằm <b>ở đâu trong mảng</b> cũng được.", "A run is a set of values one apart, such as 4, 5, 6. They may sit <b>anywhere in the array</b>."] : ["Mảng rỗng: không có số nào.", "The array is empty: there are no numbers."], { set: false });
    push(0, ["Nhìn trên trục số", "See it on a number line"], n ? [`Xếp theo giá trị thì thấy ngay: dãy dài nhất ${top[1] > 1 ? "là" : "chỉ có một số, ví dụ"} <b>${chain(top)}</b>, đáp án <b>${top[1]}</b>. Yêu cầu: chạy trong <b>O(n)</b>.`, `Placed by value it is easy to see: the longest run ${top[1] > 1 ? "is" : "has one number, such as"} <b>${chain(top)}</b>, so the answer is <b>${top[1]}</b>. The demand: <b>O(n)</b> time.`] : ["Đáp án là <b>0</b>. Yêu cầu: chạy trong <b>O(n)</b>.", "The answer is <b>0</b>. The demand: <b>O(n)</b> time."], { win: n ? top[0] : undefined });
    push(1, ["Sắp xếp thì dễ, nhưng chậm", "Sorting is easy but too slow"], ["Sắp xếp xong chỉ cần đi một lượt, nhưng riêng việc sắp xếp đã tốn <b>O(n log n)</b>. Đề cần O(n).", "After sorting, one pass is enough, but sorting itself costs <b>O(n log n)</b>. The problem asks for O(n)."]);
    push(1, ["Từ số nào cũng đếm lên?", "Count upwards from every number?"], n ? [`Mỗi thanh là một lần đếm. Ở đây phải bước qua <b>${touch}</b> ô cho ${S.size} số. Với dãy 1 tới 100000 là khoảng <b>5 tỷ</b> bước.`, `Each bar is one count. Here they cover <b>${touch}</b> cell${touch > 1 ? "s" : ""} for ${S.size} number${S.size > 1 ? "s" : ""}. For 1 to 100000 it is about <b>5 billion</b> steps.`] : ["Đếm lại từ mọi số là <b>O(n²)</b> khi cả mảng là một dãy dài.", "Counting again from every number is <b>O(n²)</b> when the array is one long run."], { all: true });
    push(2, ["Cho hết vào hash set", "Put everything in a hash set"], n ? [`Hỏi "có số v không?" chỉ tốn <b>O(1)</b>.${dup ? ` ${dup} số trùng tự biến mất.` : ""} Trục số vẽ theo thứ tự cho dễ nhìn, set thật thì <b>không có thứ tự</b>.`, `Asking "is v there?" costs <b>O(1)</b>.${dup ? ` ${dup} duplicate${dup > 1 ? "s" : ""} simply disappear${dup > 1 ? "" : "s"}.` : ""} We draw it in order for our eyes; a real set <b>has no order</b>.`] : ["Set rỗng nên vòng lặp <b>không chạy</b>.", "The set is empty, so the loop <b>never runs</b>."], { calc: chip(), lines: n ? [0, 1] : [0, 1, 2] });
    push(2, ["Mỗi dãy chỉ có một đầu", "Every run has exactly one start"], ["<b>x là đầu dãy khi x − 1 không có trong set</b>. Chỉ đếm từ đầu dãy, nên mỗi dãy được đếm đúng một lần.", "<b>x starts a run when x − 1 is not in the set</b>. Count only from starts, so each run is counted exactly once."], { starts: true, calc: chip(), lines: [3, 4] });
    for (const x of S) {
      if (S.has(x - 1)) {
        done.push(x);
        push(2, [`x = ${show(x)}: bỏ qua`, `x = ${show(x)}: skip`], [`<b>${show(x - 1)}</b> có trong set, nên ${show(x)} <b>không phải đầu dãy</b>. Dãy này được đếm từ đầu của nó.`, `<b>${show(x - 1)}</b> is in the set, so ${show(x)} <b>does not start its run</b>. That run is counted from its own start.`], { now: x, ask: x - 1, calc: chip(), lines: [2, 3, 4] });
        continue;
      }
      let end = x;
      while (S.has(end + 1)) end++;
      const len = end - x + 1, was = best;
      if (len > 1) push(2, [`x = ${show(x)}: đầu một dãy`, `x = ${show(x)}: the start of a run`], [`<b>${show(x - 1)}</b> không có trong set. Vậy ${show(x)} là đầu dãy, bắt đầu đếm lên.`, `<b>${show(x - 1)}</b> is not in the set. So ${show(x)} starts a run: count upwards.`], { now: x, ask: x - 1, bars: { ...bars, [x]: 1 }, calc: chip(), lines: [2, 3, 5] });
      best = Math.max(best, len);
      bars[x] = len;
      done.push(x);
      const cmp = [len > was ? `Dài <b>${len}</b>, kỷ lục mới.` : `Dài <b>${len}</b>, không hơn ${was}.`, len > was ? `Length <b>${len}</b>, a new best.` : `Length <b>${len}</b>, no better than ${was}.`];
      push(2, len > 1 ? [`Đếm từ ${show(x)} tới ${show(end)}`, `Count from ${show(x)} to ${show(end)}`] : [`x = ${show(x)}: dãy một số`, `x = ${show(x)}: a run of one`], len > 1 ? [`${chain([x, len])} đều có, <b>${show(end + 1)}</b> thì không: dừng. ${cmp[0]}`, `${chain([x, len])} are all there, <b>${show(end + 1)}</b> is not: stop. ${cmp[1]}`] : [`Không có ${show(x - 1)} nên là đầu dãy. Cũng không có <b>${show(x + 1)}</b>: dừng ngay. ${cmp[0]}`, `${show(x - 1)} is missing, so it is a start. <b>${show(x + 1)}</b> is missing too: stop at once. ${cmp[1]}`], { now: x, ask: end + 1, end, calc: chip(), lines: len > 1 ? [6, 7, 8] : [2, 3, 5, 6, 8] });
    }
    if (best !== top[1]) throw new Error("best differs from the runs of the sorted list");
    const last = { win: n ? top[0] : undefined };
    push(3, ["Xong", "Done"], n ? [`Dãy dài nhất có <b>${best}</b> số: ${chain(top)}.`, `The longest run has <b>${best}</b> number${best > 1 ? "s" : ""}: ${chain(top)}.`] : ["Trả về <b>0</b>.", "Return <b>0</b>."], { ...last, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Có while trong for nhưng các thanh <b>không chồng lên nhau</b>: mỗi số thuộc đúng một thanh. Trung bình <b>O(n)</b> thời gian, <b>O(n)</b> bộ nhớ.", "There is a while inside a for, yet the bars <b>never overlap</b>: each number lies under one bar. <b>O(n)</b> time on average, <b>O(n)</b> memory."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn khỏi làm lại việc cũ, hãy tìm <b>điểm bắt đầu duy nhất</b> của mỗi nhóm và chỉ làm từ đó.", "To avoid repeating work, find the <b>one true starting point</b> of each group and work only from there."], last);
    return { nums, line, runs, answer: best, steps };
  },

  draw(st, g, { nums, line, runs }) {
    const { W } = g, n = nums.length, show = (v) => String(v).replace("-", "−"), capA = 10, yA = 46, capB = 102, yB = 164, h = 44;
    if (!n) return g.text("none", W / 2, yA, ["mảng rỗng", "empty array"], { size: 18 });
    // One free cell before, between and after the runs, where a missing neighbour can be shown.
    const units = line.length + runs.length + 1, p = Math.min(64, (W - 4) / units), pos = {};
    let u = 0;
    runs.forEach(([a, k]) => { u++; pos[a - 1] ??= u - 1; for (let i = 0; i < k; i++) pos[a + i] = u++; pos[a + k] = u; });
    const at = (i) => W / 2 + (i - (units - 1) / 2) * p, X = (v) => at(pos[v]), w = p - 4, fit = (v, box) => Math.min(19, Math.max(13, (box - 6) / show(v).length * 1.75));
    const c = Math.min(64, (W - 4) / Math.max(n, 5)), AX = (i) => W / 2 + (i - (n - 1) / 2) * c, first = (v) => nums.indexOf(v);
    g.text("capA", W / 2, capA, ["mảng nums", "the array nums"], { size: 14 });
    nums.forEach((v, i) => g.box("a" + i, AX(i), yA, c - 4, 40, { t: show(v), size: fit(v, c - 4), c: st.now === v && first(v) === i ? "red" : "soft", on: st.now === v && first(v) === i, dim: st.part === 2 && first(v) !== i }));
    const maxLen = Math.max(...runs.map((r) => r[1])), yBar = yB + h / 2 + 14;
    g.text("floor", 0, yBar + Math.max(26, (maxLen - 1) * 13 + 4), "", { size: 14 });
    if (!st.set) return;
    g.text("capB", W / 2, capB, st.part < 2 ? ["trục số", "number line"] : ["hash set, vẽ theo giá trị", "hash set, drawn by value"], { size: 14 });
    line.forEach((v) => {
      const run = runs.find(([a, k]) => v >= a && v < a + k), start = run[0] === v, now = st.now === v, asked = st.ask === v, win = st.win === run[0], counted = st.bars[run[0]] > v - run[0] && st.now === run[0] && st.end !== undefined;
      const flag = st.starts && start;
      g.box("v" + v, X(v), yB, w, h, { t: show(v), size: fit(v, w), from: [AX(first(v)), yA], c: now ? "red" : asked ? "g1" : win || counted ? "g2" : flag ? "g0" : "soft", fill: now || asked || win || counted || flag ? "tint" : "pane", on: now || asked || flag });
      if (flag) g.text("f" + v, X(v), yBar + 6, ["đầu", "start"], { c: "g0", bold: true, size: Math.min(14, Math.max(13, p * .4)) });
    });
    if (st.ask !== undefined && !line.includes(st.ask)) {
      g.box("ghost", X(st.ask), yB, w, h, { t: show(st.ask), size: fit(st.ask, w), c: "g1", dash: true, fill: "none", ink: "g1" });
    }
    if (st.ask !== undefined) g.text("no", Math.max(28, Math.min(W - 28, X(st.ask))), yB - h / 2 - 12, line.includes(st.ask) ? ["có", "there"] : ["không có", "missing"], { c: "g1", bold: true, size: 14 });
    const bar = (key, a, k, y, col) => g.box(key, (X(a) + X(a + k - 1)) / 2, y, w + (k - 1) * p, 8, { c: col, fill: "solid", r: 4 });
    if (st.all) runs.forEach(([a, k]) => { for (let i = 0; i < k; i++) bar("t" + (a + i), a + i, k - i, yBar + i * 13, "red"); });
    else if (!st.starts) for (const [a, k] of Object.entries(st.bars)) {
      bar("bar" + a, +a, k, yBar, "g2");
      g.text("len" + a, (X(+a) + X(+a + k - 1)) / 2, yBar + 19, String(k), { c: "g2", bold: true, size: 15 });
    }
  },
};
