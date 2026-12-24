const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4095, Count Frequency Staircase Subarrays II. The first value must appear once, the second twice, the third three times, so only lengths 1, 3, 6, 10 can work and each is checked by two lookups. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 8, 8, 2, 2, 2, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 4, 4, 3, 4]] },
    pair: { name: ["Hai cặp", "Two pairs"], input: [[6, 6, 9, 9]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), stairs = [1, 2, 2, 3, 3, 3], a = R(2) ? [...stairs.slice(0, 3 + R(4))] : [];
    while (a.length < 6 + R(3)) a.splice(R(a.length + 1), 0, 1 + R(4));
    return [a.slice(0, 8)];
  },
  code: [
    "for left in range(n - 1, -1, -1):",
    ["    firsts = [...]        # chỗ đầu của mỗi giá trị từ left", "    firsts = [...]        # first place of each value from left"],
    "    for k in 1, 2, 3, ...:",
    "        right = left + k * (k + 1) // 2 - 1",
    "        if right >= n: break",
    ["        # số đứng thứ k: bản thứ k và bản thứ k + 1", "        # the k-th value: its k-th and (k+1)-th copy"],
    "        max_lo = max(max_lo, k-th copy)",
    "        min_hi = min(min_hi, (k+1)-th copy)",
    ["        if min_hi <= right: break          # thừa bản", "        if min_hi <= right: break          # one too many"],
    "        if max_lo <= right < firsts[k]:",
    "            ans += 1",
  ],

  record([nums]) {
    const n = nums.length, steps = [], small = n <= 12, order = (l, r) => [...new Set(nums.slice(l, r + 1))], count = (l, r) => order(l, r).map((v) => [v, nums.slice(l, r + 1).filter((x) => x === v).length]), fine = (l, r) => count(l, r).every(([, c], j) => c === j + 1);
    const place = (v, l, c) => { let i = l; for (; i < n; i++) if (nums[i] === v && !--c) return i; return Infinity; };
    let ans = 0, wide = null;
    const checks = [];
    for (let l = n - 1; l >= 0; l--) {
      const vals = order(l, n - 1);
      let lo = -1, hi = Infinity, hiAt = 0;
      for (let k = 1; k <= vals.length; k++) {
        const r = l + k * (k + 1) / 2 - 1;
        if (r >= n) break;
        const v = vals[k - 1], a = place(v, l, k), b = place(v, l, k + 1), e = { l, r, k, v, a, b };
        checks.push(e);
        if (a === Infinity) { e.why = "few"; break; }
        lo = Math.max(lo, a);
        if (b < hi) { hi = b; hiAt = k; }
        if (hi <= r) { e.why = "many"; e.who = [vals[hiAt - 1], hiAt, hi]; break; }
        if (lo <= r && (k === vals.length || nums.indexOf(vals[k], l) > r)) { ans++; e.ok = true; if (!wide || r - l > wide[1] - wide[0]) wide = [l, r]; } else e.why = "new";
      }
    }
    let slow = 0;
    if (n <= 60) { for (let l = 0; l < n; l++) for (let r = l; r < n; r++) if (fine(l, r)) slow++; if (slow !== ans) throw new Error("the short list of lengths misses some"); }
    const answer = ans, [wl, wr] = wide, wc = count(wl, wr), push = (part, title, text, extra = {}) => { if (small || part !== 2 || extra.lens) steps.push({ part, title, text, ...extra }); }, all = n * (n + 1) / 2, big = wc.length > 1;
    const lens = [], es = (x) => (x === 1 ? "" : "s");
    for (let k = 1; k * (k + 1) / 2 <= n; k++) lens.push(k * (k + 1) / 2);

    push(0, ["Đoạn hình bậc thang", "A staircase of counts"], big ? [`Trong đoạn được khoanh, số xuất hiện đầu tiên có <b>1</b> bản, số thứ hai có <b>2</b> bản${wc.length > 2 ? ", số thứ ba có <b>3</b> bản" : ""}. Đúng như bậc thang thì được đếm.`, `In the framed stretch, the first value to appear has <b>1</b> copy, the second has <b>2</b>${wc.length > 2 ? ", the third has <b>3</b>" : ""}. A stretch like this staircase counts.`] : ["Số xuất hiện đầu tiên phải có đúng <b>1</b> bản, số thứ hai đúng <b>2</b> bản, số thứ ba đúng 3 bản. Ở đây chỉ các đoạn một số là đạt.", "The first value to appear must have exactly <b>1</b> copy, the second exactly <b>2</b>, the third exactly 3. Here only single numbers do."], { win: [wl, wr], ok: true });
    push(0, ["Đếm mọi đoạn như vậy", "Count them all"], [`Mảng có ${all} đoạn liền nhau, trong đó <b>${answer}</b> đoạn là bậc thang.`, `The array has ${all} stretch${all === 1 ? "" : "es"}, and <b>${answer}</b> of them ${answer === 1 ? "is a staircase" : "are staircases"}.`]);
    push(1, ["Xét mọi đoạn?", "Check every stretch?"], ["Mảng dài tới 50.000 số, tức khoảng <b>1,25 tỉ</b> đoạn. Quá chậm.", "The array can hold 50,000 numbers, about <b>1.25 billion</b> stretches. Too slow."]);
    push(2, ["Ý chính: độ dài bị ép sẵn", "Key idea: the length is forced"], [`Có k giá trị khác nhau thì độ dài phải là 1 + 2 + … + k. Vậy chỉ có thể dài <b>${lens.slice(0, 5).join(", ")}${lens.length > 5 ? "…" : ""}</b>. Với 50.000 số, mỗi đầu trái chỉ còn nhiều nhất 315 độ dài để thử.`, `With k different values the length must be 1 + 2 + … + k. So the only possible length${es(lens.length)} here ${lens.length === 1 ? "is" : "are"} <b>${lens.slice(0, 5).join(", ")}${lens.length > 5 ? "…" : ""}</b>. For 50,000 numbers, each left end has at most 315 lengths to try.`], { lens, lines: [2, 3, 4] });
    push(2, ["Kiểm tra bằng hai lần tra", "Check with two lookups"], ["Số đứng thứ k phải có đúng k bản: <b>bản thứ k nằm trong đoạn</b>, còn <b>bản thứ k + 1 nằm ngoài</b>. Ghi sẵn vị trí mọi bản của từng số thì tra được ngay.", "The k-th value must have exactly k copies: its <b>k-th copy is inside</b> and its <b>copy k + 1 is outside</b>. With the places of every number written down, both are instant."], { win: [wl, wr], ok: true, tag: big ? { v: wc[wc.length - 1][0], a: place(wc[wc.length - 1][0], wl, wc.length), b: place(wc[wc.length - 1][0], wl, wc.length + 1), k: wc.length } : null, lines: [5, 6, 7] });
    let sum = 0;
    if (small) {
      push(2, ["Đoạn một số luôn đạt", "Single numbers always count"], [`Dài 1 thì chỉ có một giá trị, một bản: ${n} đoạn như vậy, cộng sẵn <b>${n}</b>. Giờ thử các độ dài từ 3 trở lên, đầu trái đi từ phải sang.`, `Length 1 has one value with one copy: ${n} of them, so start with <b>${n}</b>. Now try lengths from 3 up, moving the left end from right to left.`], { calc: [{ c: "g2", t: [`Đã đếm: <strong>${n}</strong>`, `Counted: <strong>${n}</strong>`] }], lines: [0, 1, 2, 3] });
      sum = n;
      for (const e of checks) {
        if (e.k === 1) continue;
        const { l, r, k, v, a, b } = e, at = `${l}…${r}`;
        if (e.ok) sum++;
        const base = { win: [l, r], ok: !!e.ok, no: !e.ok, k, tag: { v, a, b, k }, calc: [{ c: "g2", t: [`Đã đếm: <strong>${sum}</strong>`, `Counted: <strong>${sum}</strong>`] }] }, title = [`Đầu trái ${l}, dài ${r - l + 1}: ${e.ok ? "được" : "không"}`, `Left ${l}, length ${r - l + 1}: ${e.ok ? "yes" : "no"}`];
        if (e.ok) push(2, title, [`Số ${v} đứng thứ ${k}: bản thứ ${k} ở vị trí ${a}, nằm trong. ${b === Infinity ? `Không có bản thứ ${k + 1}.` : `Bản thứ ${k + 1} ở ${b}, nằm ngoài.`} Các số trước đó cũng vừa đủ. <b>+1</b>.`, `${v} is value number ${k}: its copy ${k} is at ${a}, inside. ${b === Infinity ? `There is no copy ${k + 1}.` : `Copy ${k + 1} is at ${b}, outside.`} The earlier values fit too. <b>+1</b>.`], { ...base, lines: [5, 6, 7, 9, 10] });
        else if (e.why === "few") push(2, title, [`Số ${v} đứng thứ ${k} nên cần ${k} bản, mà từ đây tới hết mảng <b>không đủ</b>. Dài hơn cũng vô ích, bỏ đầu trái này.`, `${v} is value number ${k}, so it needs ${k} copies, but from here to the end there are <b>too few</b>. Longer will not help, so leave this left end.`], { ...base, lines: [5, 6] });
        else if (e.why === "many") push(2, title, [`Số ${e.who[0]} đứng thứ ${e.who[1]} chỉ được ${e.who[1]} bản, mà bản thứ ${e.who[1] + 1} ở vị trí ${e.who[2]} đã <b>lọt vào đoạn</b>. Kéo dài chỉ thừa thêm, bỏ đầu trái này.`, `${e.who[0]} is value number ${e.who[1]} and may have ${e.who[1]} cop${e.who[1] === 1 ? "y" : "ies"}, but copy ${e.who[1] + 1} at ${e.who[2]} is already <b>inside</b>. Longer only makes it worse, so leave this left end.`], { ...base, tag: { v: e.who[0], a: place(e.who[0], l, e.who[1]), b: e.who[2], k: e.who[1] }, lines: [7, 8] });
        else push(2, title, [`Trong đoạn có <b>${order(l, r).length} giá trị</b> khác nhau chứ không phải ${k}, nên chưa thành bậc thang. Thử dài hơn nếu còn chỗ.`, `The stretch holds <b>${order(l, r).length} different values</b>, not ${k}, so it is no staircase yet. Try a longer one if there is room.`], { ...base, tag: null, lines: [9] });
      }
      if (sum !== answer) throw new Error("the recorded count is off");
    }
    push(3, [`Có ${answer} đoạn`, `${answer} stretch${answer === 1 ? "" : "es"}`], [`Đếm được <b>${answer}</b> đoạn hình bậc thang.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> staircase stretch${answer === 1 ? "" : "es"}.`], { win: [wl, wr], ok: true });
    push(3, ["Chi phí", "Cost"], ["Mỗi đầu trái thử khoảng √(2n) độ dài, mỗi lần vài phép tra: thời gian <b>O(n·√n)</b>, khoảng 16 triệu bước. Bộ nhớ O(n).", "Each left end tries about √(2n) lengths with a few lookups each: <b>O(n·√n)</b> time, about 16 million steps. O(n) memory."], { win: [wl, wr], ok: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi tối ưu cách kiểm tra, hãy hỏi <b>có những độ dài nào khả dĩ</b>. Còn “có đúng k bản không” luôn đổi được thành hai câu: bản thứ k ở đâu, bản thứ k + 1 ở đâu.", "Before speeding up the check, ask <b>which lengths are possible at all</b>. And “exactly k copies” always becomes two questions: where is copy k, and where is copy k + 1."], { win: [wl, wr], ok: true });
    return { nums, n, answer, steps, vals: [...new Set(nums)], count, tall: small ? Math.max(3, ...steps.filter((s) => s.win).flatMap((s) => count(...s.win).map(([, c], j) => Math.max(c, j + 1)))) : 3 };
  },

  draw(st, g, { nums, n, vals, count, tall }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 78 : 50, (W - 4) / n), x0 = W / 2 - n * c / 2, X = (i) => x0 + (i + .5) * c, h = Math.min(c - 6, 42), y0 = 26 + h / 2, hue = (v) => "g" + vals.indexOf(v) % 5, inside = (i) => !st.win || i >= st.win[0] && i <= st.win[1], tone = st.ok ? "g2" : "red";
    if (st.win) g.box("win", (X(st.win[0]) + X(st.win[1])) / 2, y0, (st.win[1] - st.win[0] + 1) * c, h + 12, { layer: 0, c: tone, fill: "none", edge: 2.5, r: 10 });
    nums.forEach((v, i) => {
      g.text("i" + i, X(i), 10, i, { size: 13 });
      g.box("n" + i, X(i), y0, c - 8, h, { t: v, size: h * .48, c: hue(v), fill: "tint", dim: !inside(i) && .45 });
    });
    const y1 = y0 + h / 2 + 24;
    if (st.tag) {
      const { v, a, b, k } = st.tag;
      if (a < n) g.text("ta", X(a), y1, [`bản ${k}`, `copy ${k}`], { size: Math.min(14, c * .3 + 1), bold: true, c: a <= st.win[1] ? "g2" : "red" });
      if (b < n) g.text("tb", X(b), y1, [`bản ${k + 1}`, `copy ${k + 1}`], { size: Math.min(14, c * .3 + 1), bold: true, c: b > st.win[1] ? "g2" : "red" });
    }
    const u = side ? 26 : 23, base = y1 + 24 + tall * u;
    if (st.win) {
      const list = count(...st.win), pw = Math.min(side ? 70 : 52, (W - 10) / list.length);
      list.forEach(([v, k], j) => {
        const x = W / 2 + (j - (list.length - 1) / 2) * pw, extra = st.k && j >= st.k;
        for (let q = 0; q < Math.min(tall, Math.max(k, extra ? 0 : j + 1)); q++) { const have = q < k, need = q <= j && !extra; g.box(`s${j}-${q}`, x, base - (q + .5) * u, pw - 12, u - 4, { t: have ? v : "", size: 14, c: have && need ? hue(v) : "red", fill: have ? "tint" : "none", dash: !need || !have, on: have && !need, r: 4 }); }
        g.text("c" + j, x, base + 13, `${k}/${extra ? 0 : j + 1}`, { size: 15, bold: true, c: k === j + 1 && !extra ? "g2" : "red" });
      });
      g.text("cl", W / 2, base + 34, ["số bản đang có / cần có", "copies found / copies needed"], { size: 14 });
    }
    if (st.lens) st.lens.slice(0, 5).forEach((len, q) => {
      const y = y1 + 6 + q * 26, w = len * c;
      g.box("len" + q, x0 + w / 2, y, w - 6, 20, { t: len, size: 14, c: "g" + q % 5, fill: "tint", r: 4 });
    });
    g.text("floor", 0, base + 36, "");
  },
};
