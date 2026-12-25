const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 697, Degree of an Array. For each value only its count and first place are kept, which gives the shortest stretch that holds all its copies. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash map visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 3, 1]] },
    long: { name: ["Có giá trị trội hẳn", "A clear winner"], input: [[1, 2, 2, 3, 1, 4, 2]] },
    once: { name: ["Mỗi số một lần", "All different"], input: [[1, 2, 3, 4]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 6) }, () => 1 + Math.floor(Math.random() * 5))]; },
  code: [
    "first, count, degree, best = {}, {}, 0, 0",
    "for i, x in enumerate(nums):",
    "    first.setdefault(x, i)",
    "    count[x] = count.get(x, 0) + 1",
    "    span = i - first[x] + 1",
    "    if count[x] > degree or (count[x] == degree and span < best):",
    "        degree, best = count[x], span",
    "return best",
  ],

  record([nums]) {
    const n = nums.length, steps = [], deg = (a) => Math.max(...a.map((v) => a.filter((w) => w === v).length)), D = deg(nums);
    // Reference answer: the shortest stretch whose degree is just as high.
    let plain = n, spot = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j <= n; j++) if (j - i < plain && deg(nums.slice(i, j)) === D) { plain = j - i; spot = i; }
    const first = {}, count = {}, keys = [];
    let degree = 0, best = 0, at = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, tab: keys.map((k) => [k, count[k], first[k]]), ...extra }), bar = () => [{ c: "g1", t: [`bậc <strong>${degree}</strong>`, `degree <strong>${degree}</strong>`] }, { c: "g2", t: [`đoạn ngắn nhất <strong>${best}</strong>`, `shortest <strong>${best}</strong>`] }], tm = (k) => `${k} time${k === 1 ? "" : "s"}`;

    push(0, ["Đoạn ngắn nhất giữ nguyên “bậc”", "The shortest stretch with the same “degree”"], ["Bậc của mảng là <b>số lần xuất hiện của giá trị nhiều nhất</b>. Tìm đoạn liền nhau ngắn nhất có <b>cùng bậc</b> với cả mảng.", "The degree is <b>how often the most common value appears</b>. Find the shortest stretch in a row with <b>the same degree</b> as the whole array."]);
    push(0, [`Bậc ${D}, đoạn ngắn nhất dài ${plain}`, `Degree ${D}, shortest length ${plain}`], [`Đoạn <b>${nums.slice(spot, spot + plain).join(", ")}</b>.`, `The stretch <b>${nums.slice(spot, spot + plain).join(", ")}</b>.`], { from: spot, to: spot + plain - 1, good: true });
    push(1, ["Thử mọi đoạn và đếm lại?", "Try every stretch and count again?"], ["Có khoảng n²/2 đoạn, mỗi đoạn lại phải đếm: <b>quá chậm</b>.", "About n²/2 stretches, each needing a count: <b>far too slow</b>."]);
    push(1, ["Đoạn đó phải chứa đủ mọi bản sao", "It must hold every copy"], ["Để giữ nguyên bậc, phải có <b>tất cả</b> bản sao của một giá trị nhiều nhất. Ngắn nhất là từ <b>bản đầu tiên tới bản cuối cùng</b> của nó.", "To keep the degree, it needs <b>all</b> copies of a most common value. The shortest runs from <b>its first copy to its last</b>."]);

    push(2, ["Hai bảng còn trống", "Two empty tables"], ["Với mỗi giá trị, nhớ <b>số lần</b> và <b>vị trí đầu tiên</b>.", "For each value keep <b>its count</b> and <b>its first place</b>."], { table: true, calc: bar(), lines: [0] });
    nums.forEach((x, i) => {
      const fresh = !(x in first);
      if (fresh) { first[x] = i; count[x] = 0; keys.push(x); }
      count[x]++;
      const span = i - first[x] + 1, more = count[x] > degree, tie = count[x] === degree && span < best, was = best;
      if (more || tie) { degree = count[x]; best = span; at = first[x]; }
      push(2, [`Vị trí ${i}: số ${x}, lần ${count[x]}`, `Place ${i}: ${x}, seen ${tm(count[x])}`], [`${fresh ? "Gặp lần đầu." : `Từ vị trí ${first[x]} tới ${i}: dài ${span}.`} ${more ? "<b>Bậc cao hơn</b>, lấy đoạn này." : tie ? `Cùng bậc mà <b>ngắn hơn</b> ${was}.` : count[x] < degree ? `Chưa đủ bậc ${degree}.` : `Cùng bậc nhưng không ngắn hơn ${was}.`}`, `${fresh ? "First time seen." : `From place ${first[x]} to ${i}: length ${span}.`} ${more ? "<b>A higher degree</b>, take this stretch." : tie ? `Same degree but <b>shorter</b> than ${was}.` : count[x] < degree ? `Below degree ${degree}.` : `Same degree but not shorter than ${was}.`}`], { i, x, table: true, from: first[x], to: i, good: more || tie, calc: bar(), lines: more || tie ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5] });
    });
    if (best !== plain) throw new Error("recorded run differs from trying every stretch");

    const end = { table: true, from: at, to: at + best - 1, good: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Hai bảng: bộ nhớ <b>O(n)</b>.", "One pass: <b>O(n)</b> time. Two tables: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>hòa số lần</b>, phải chọn đoạn ngắn hơn. Quên trường hợp hòa là lỗi thường gặp.", "When <b>counts tie</b>, the shorter stretch wins. Forgetting ties is the usual mistake."], end);
    return { nums, kinds: new Set(nums).size, answer: best, steps };
  },

  draw(st, g, { nums, kinds }) {
    const { W } = g, n = nums.length, p = Math.min(60, (W - 12) / Math.max(n, 5)), c = p - Math.min(7, p * .16), y = 40, X = (i) => W / 2 + (i - (n - 1) / 2) * p, on = (i) => st.from !== undefined && i >= st.from && i <= st.to, tone = st.good ? "g2" : "g0", fit = (t, w, m) => Math.min(m, (w - 6) / String(t).length * 1.7), key = st.x ?? (st.good ? nums[st.from] : undefined);
    if (st.from !== undefined) g.box("span", (X(st.from) + X(st.to)) / 2, y, (st.to - st.from + 1) * p + 2, c + 16, { t: "", c: tone, fill: "tint", r: 11, layer: 0 });
    nums.forEach((v, i) => { const same = on(i) && v === key; g.box("n" + i, X(i), y, c, c, { t: String(v), size: fit(v, c, c * .5), c: same ? "g1" : on(i) ? tone : "soft", fill: "pane", on: st.i === i, dim: (st.i < i || st.i === undefined && st.from !== undefined && !on(i)) && .45 }); g.text("i" + i, X(i), y + c / 2 + 20, String(i), { size: Math.min(14, p * .4), c: "soft" }); });
    // The table: one column per value met.
    if (st.table) {
      const top = y + c / 2 + 62, lab = 84, q = Math.min(62, (W - lab - 12) / Math.max(kinds, 3)), x0 = W / 2 - (kinds * q + lab) / 2, C = (k) => x0 + lab + (k + .5) * q, rows = [["giá trị", "value"], ["số lần", "count"], ["đầu tiên", "first"]];
      rows.forEach((t, r) => g.text("h" + r, x0 + lab / 2 - 4, top + r * 38, t, { size: 15, c: "soft" }));
      st.tab.forEach((row, k) => row.forEach((v, r) => g.box(`t${row[0]}-${r}`, C(k), top + r * 38, q - 6, 33, { t: String(v), size: fit(v, q - 6, 18), c: r === 0 ? "g1" : r === 1 ? "g3" : "g0", fill: r ? "tint" : "pane", on: row[0] === st.x && r === 1 })));
    }
    g.text("floor", 0, y + c / 2 + 166, "");
  },
};
