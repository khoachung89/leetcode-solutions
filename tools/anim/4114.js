const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4114, Count Consistent Subarrays II. For each right end the AND of every subarray is written under its left end, equal results form a few groups, and the last place of a value tells how many of a group count. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 6, 7, 1, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 1, 2]] },
    down: { name: ["Luôn hợp lệ", "All count"], input: [[7, 3, 1, 0]] },
  },
  random() {
    const pool = [1, 2, 3, 4, 5, 6, 7, 6, 3, 2];
    return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => pool[Math.floor(Math.random() * pool.length)])];
  },
  code: [
    "for r, x in enumerate(nums):",
    ["    last[x] = r                    # chỗ gần nhất của x", "    last[x] = r                    # latest place of x"],
    ["    # AND thêm x vào mọi nhóm, gộp nhóm trùng giá trị", "    # AND x into every group, merge equal ones"],
    "    groups = merge([(x, r)] + [(v & x, lo) for v, lo in groups])",
    "    hi = r",
    ["    for v, lo in groups:           # đầu trái lo..hi", "    for v, lo in groups:           # left ends lo..hi"],
    "        top = min(hi, last.get(v, -1))",
    "        total += max(0, top - lo + 1)",
    "        hi = lo - 1",
    "return total",
  ],

  record([nums]) {
    const n = nums.length, steps = [], wide = Math.max(1, Math.max(...nums).toString(2).length), bin = (x) => x.toString(2).padStart(wide, "0"), big = n > 12, last = new Map(), es = (x) => (x === 1 ? "" : "s"), count = n * (n + 1) / 2;
    let groups = [], total = 0, first = null, bad = null, slow = 0;
    const rounds = nums.map((x, r) => {
      last.set(x, r);
      const next = [[x, r]];
      for (const [v, lo] of groups) { const w = v & x; if (w === next[next.length - 1][0]) next[next.length - 1][1] = lo; else next.push([w, lo]); }
      groups = next;
      let hi = r, got = 0;
      const out = groups.map(([v, lo]) => { const p = last.has(v) ? last.get(v) : -1, good = Math.max(0, Math.min(hi, p) - lo + 1), g = { v, lo, hi, p, good }; got += good; hi = lo - 1; return g; });
      total += got;
      return { r, x, groups: out, got, total };
    });
    if (n <= 40) for (let l = 0; l < n; l++) for (let r = l, a = -1, m = Infinity; r < n; r++) { a &= nums[r]; m = Math.min(m, nums[r]); if (a === m) { slow++; if (!first || r - l > first[1] - first[0]) first = [l, r, a]; } else if (!bad || r - l < bad[1] - bad[0]) bad = [l, r, a, m]; }
    if (n <= 40 && slow !== total) throw new Error("groups differ from checking every subarray");
    first ||= [0, 0, nums[0]];
    const answer = total, push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), sum = (t) => ({ c: "g0", t: [`Tổng: <strong>${t}</strong>`, `Total: <strong>${t}</strong>`] });

    push(0, ["AND của đoạn bằng số nhỏ nhất", "The AND equals the smallest number"], [`Đếm các đoạn liền nhau có <b>AND của mọi số bằng đúng số nhỏ nhất</b>. Đoạn được khoanh có AND là ${bin(first[2])}, cũng chính là số nhỏ nhất, ${first[2]}: được đếm.`, `Count the stretches where the <b>AND of all numbers equals the smallest one</b>. The framed one has the AND ${bin(first[2])}, which is also its smallest, ${first[2]}: it counts.`], { win: first.slice(0, 2), good: true });
    push(0, bad ? ["Đoạn này thì không", "This one does not count"] : ["Ở đây đoạn nào cũng được", "Here they all count"], bad ? [`AND của đoạn này là ${bin(bad[2])}, nhỏ hơn số nhỏ nhất ${bin(bad[3])}. Cả mảng có ${count} đoạn, được đếm <b>${answer}</b>.`, `The AND here is ${bin(bad[2])}, below the smallest number ${bin(bad[3])}. Of the ${count} stretches in the array, <b>${answer}</b> count.`] : [`Cả ${count} đoạn đều hợp lệ. Mảng khác thì có đoạn AND tụt xuống dưới số nhỏ nhất, và không được đếm.`, `All ${count} are fine. In other arrays the AND can fall below the smallest number, and then it does not count.`], bad ? { win: bad.slice(0, 2) } : {});
    push(1, ["Xét từng đoạn một?", "Check each stretch?"], ["Mảng dài tới 200.000 số, tức khoảng <b>20 tỉ</b> đoạn. Phải đếm cả nhóm một lượt.", "The array can hold 200,000 numbers, so about <b>20 billion</b> stretches. We must count whole groups at once."]);
    push(2, ["Ý chính: AND có mặt trong đoạn", "Key idea: the AND is in the stretch"], ["AND chỉ giữ những bit mà ai cũng có, nên nó <b>không bao giờ lớn hơn</b> số nhỏ nhất. Vậy đoạn được đếm đúng khi <b>giá trị AND xuất hiện trong đoạn</b>.", "The AND keeps only bits that everyone has, so it is <b>never above</b> the smallest number. So a stretch counts exactly when <b>its AND value appears inside it</b>."], { win: first.slice(0, 2), good: true, spot: first[2] });
    push(2, ["Cố định đầu phải, lùi đầu trái", "Fix the right end, move the left"], ["Dưới mỗi cột sẽ ghi AND từ cột đó tới đầu phải. Càng lùi, AND chỉ <b>mất bit</b>, không được thêm. Số tới một triệu chỉ có 20 bit, nên có nhiều nhất <b>21 giá trị</b> khác nhau.", "Under each column goes the AND from there to the right end. Moving left, the AND can only <b>lose bits</b>. Numbers up to a million have 20 bits, so at most <b>21 different values</b> appear."], { ...rounds[Math.min(n - 1, 3)], plain: true, lines: [0, 2, 3] });
    if (!big) rounds.forEach((e) => {
      const part = e.groups.filter((q) => q.good && q.good < q.hi - q.lo + 1)[0], none = e.groups.find((q) => !q.good), full = e.groups.length === 1 || !part && !none;
      const vi = full ? "Mọi giá trị AND đều có mặt trong đoạn của nó, nên cột nào cũng được đếm." : part ? `Nhóm ${bin(part.v)}: số ${part.v} gần nhất ở vị trí ${part.p}, nên chỉ đầu trái <b>từ ${part.p} trở về trước</b> mới chứa nó.` : none.p < 0 ? `Nhóm ${bin(none.v)} không được gì, vì <b>chưa từng có</b> số ${none.v}.` : `Nhóm ${bin(none.v)} không được gì, vì số ${none.v} gần nhất ở vị trí ${none.p}, <b>nằm ngoài</b> đoạn.`;
      const en = full ? "Every AND value is present in its stretch, so every column counts." : part ? `Group ${bin(part.v)}: the latest ${part.v} is at position ${part.p}, so only left ends <b>at ${part.p} or before</b> contain it.` : none.p < 0 ? `Group ${bin(none.v)} gives nothing, because ${none.v} has <b>never appeared</b>.` : `Group ${bin(none.v)} gives nothing, because the latest ${none.v} is at position ${none.p}, <b>outside</b> the stretch.`;
      push(2, [`Đầu phải ở ${e.r}: thêm ${e.got}`, `Right end at ${e.r}: add ${e.got}`], [`Có ${e.groups.length} nhóm AND. ${vi}`, `There ${e.groups.length === 1 ? "is 1 AND group" : `are ${e.groups.length} AND groups`}. ${en}`], { ...e, calc: [sum(e.total), { c: "g2", t: `+${e.groups.map((q) => q.good).join(" + ")}` }], lines: e.r ? [0, 1, 3, 4, 5, 6, 7, 8] : [0, 1, 3, 5, 6, 7] });
    });
    push(3, [`Có ${answer} đoạn`, `${answer} stretch${answer === 1 ? "" : "es"}`], [`Cộng phần của mọi đầu phải được <b>${answer}</b>.`, `Adding up every right end gives <b>${answer}</b>.`], { calc: [sum(answer)], lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi đầu phải chỉ xét nhiều nhất 21 nhóm: thời gian <b>O(n log V)</b>, khoảng 4 triệu bước. Bộ nhớ O(n) cho bảng chỗ gần nhất.", "Each right end looks at 21 groups at most: <b>O(n log V)</b> time, about 4 million steps. O(n) memory for the table of latest places."], { calc: [sum(answer)] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Với AND hay OR của mọi đoạn, cố định một đầu thì chỉ có <b>vài chục giá trị khác nhau</b>. Gom chúng thành nhóm rồi đếm từng nhóm bằng một phép trừ.", "For the AND or OR of every stretch, fixing one end leaves only <b>a few dozen different values</b>. Group them, then count each group with one subtraction."], { calc: [sum(answer)] });
    return { nums, n, wide, answer, steps };
  },

  draw(st, g, { nums, n, wide }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 104 : 54, (W - 6) / n), x0 = W / 2 - n * c / 2, X = (i) => x0 + (i + .5) * c, bin = (x) => x.toString(2).padStart(wide, "0"), size = Math.min(side ? 20 : 17, (c - 10) / (wide * .58)), y0 = 62, h = side ? 42 : 38;
    const live = st.groups, seen = (i) => !live || i <= st.r;
    if (st.win) g.box("win", (X(st.win[0]) + X(st.win[1])) / 2, (y0 + h / 2 + 5) / 2, (st.win[1] - st.win[0] + 1) * c - 2, y0 + h / 2 + 1, { layer: 0, c: st.good ? "g2" : "red", fill: "none", edge: 2.5, r: 10 });
    nums.forEach((v, i) => {
      const right = live && st.r === i, spot = st.spot === v && i >= st.win[0] && i <= st.win[1];
      g.text("i" + i, X(i), 14, i, { size: 13, bold: right, c: right ? "red" : "soft" });
      g.text("d" + i, X(i), 33, v, { size: 16, bold: true, c: spot ? "g2" : "ink", dim: !seen(i) });
      g.box("n" + i, X(i), y0, c - 10, h - 8, { t: bin(v), size, c: right ? "red" : spot ? "g2" : "line", fill: right || spot ? "tint" : "pane", on: right || spot, dim: !seen(i) });
    });
    const y1 = y0 + h / 2 + 46, y2 = y1 + h / 2 + 24, y3 = y2 + 26;
    if (live) {
      g.text("and", W / 2, y1 - h / 2 - 13, ["AND từ mỗi cột tới đầu phải", "AND from each column to the right end"], { size: 14 });
      live.forEach((q, k) => {
        const mid = (X(q.lo) + X(q.hi)) / 2, w = (q.hi - q.lo + 1) * c;
        g.box("G" + q.lo, mid, y1, w - 2, h + 4, { layer: 0, c: "g3", fill: "none", edge: 1.5, dash: true, r: 9 });
        for (let l = q.lo; l <= q.hi; l++) { const ok = l <= q.p; g.box("a" + l, X(l), y1, c - 10, h - 8, { t: bin(q.v), size, c: st.plain ? "g0" : ok ? "g2" : "line", fill: st.plain || ok ? "tint" : "pane", on: !st.plain && ok, dim: !st.plain && !ok && .6 }); }
        if (!st.plain) g.text("c" + q.lo, mid, y2, `+${q.good}`, { size: 17, bold: true, c: q.good ? "g2" : "soft" });
      });
      g.text("leg", W / 2, y3, st.plain ? ["khung nét đứt: nhóm cùng giá trị AND", "dashed frame: a group with the same AND"] : ["xanh: đoạn bắt đầu ở đây được đếm", "green: a stretch starting here counts"], { size: 14, c: st.plain ? "g3" : "g2" });
    }
    g.text("floor", 0, y3, "");
  },
};
