const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 891, Sum of Subsequence Widths. Numbers stand as bars, slide into sorted order, and each bar counts in how many subsequences it is the largest and in how many the smallest, by doubling once for every free neighbour. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a contribution counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 4, 1]] },
    ties: { name: ["Có số bằng nhau", "Equal values"], input: [[2, 5, 2]] },
    five: { name: ["Năm số", "Five numbers"], input: [[5, 4, 3, 2, 1]] },
  },
  random() { return [Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * 9))]; },
  code: [
    ["nums = sorted(nums)    # thứ tự không ảnh hưởng max và min", "nums = sorted(nums)    # order does not affect max and min"],
    "pow2 = [1] * n",
    "for i in range(1, n):",
    "    pow2[i] = pow2[i - 1] * 2 % MOD",
    "total = 0",
    "for i, x in enumerate(nums):",
    ["    as_max = pow2[i]            # i số nhỏ hơn: lấy hay bỏ", "    as_max = pow2[i]            # i smaller ones: take or leave"],
    ["    as_min = pow2[n - 1 - i]    # các số lớn hơn: lấy hay bỏ", "    as_min = pow2[n - 1 - i]    # the larger ones: take or leave"],
    "    total += x * (as_max - as_min)",
    "return total % MOD",
  ],

  record([nums]) {
    const steps = [], MOD = 1e9 + 7, n = nums.length, small = n <= 6, first = nums.map((_, i) => i), order = [...first].sort((x, y) => nums[x] - nums[y] || x - y), a = order.map((i) => nums[i]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: first, adds: [], maxs: [], mins: [], ...extra });
    const sg = (v) => v < 0 ? `−${-v}` : String(v), pl = (v, w) => `${v} ${w}${v === 1 ? "" : "s"}`, sets = [];
    if (n <= 10) {
      for (let s = 1; s < 1 << n; s++) { const v = nums.filter((_, i) => s >> i & 1); sets.push({ v, w: Math.max(...v) - Math.min(...v) }); }
      sets.sort((x, y) => x.v.length - y.v.length);
    }
    const pow2 = new Array(n).fill(1);
    for (let i = 1; i < n; i++) pow2[i] = pow2[i - 1] * 2 % MOD;
    let total = 0;
    const solve = [], maxs = [], mins = [], adds = [], state = () => ({ order, maxs: [...maxs], mins: [...mins], adds: [...adds] });
    a.forEach((x, i) => {
      const up = pow2[i], down = pow2[n - 1 - i], add = x * (up - down), was = total, more = n - 1 - i;
      total = (total + add) % MOD;
      if (!small) return;
      const twos = (q) => q ? `${Array(q).fill(2).join(" × ")} = ` : "";
      maxs.push(up);
      solve.push([[`${x} là lớn nhất trong ${up} dãy con`, `${x} is the largest in ${pl(up, "subsequence")}`], i ? [`Bắt buộc lấy ${x}. Mỗi số bên trái chỉ có hai cách: <b>lấy hoặc bỏ</b>. Vậy có ${i > 1 ? twos(i) : ""}<b>${up}</b> dãy con nhận ${x} làm số lớn nhất.`, `Take ${x} for sure. ${i === 1 ? "The number on its left is" : "Each number on its left is"} either <b>taken or left out</b>. So ${i > 1 ? twos(i) : ""}<b>${up}</b> subsequences have ${x} as their largest.`] : [`Bên trái ${x} không còn số nào. Chỉ có <b>1</b> dãy con nhận nó làm số lớn nhất: chính nó đứng một mình.`, `Nothing stands to the left of ${x}. Only <b>1</b> subsequence has it as the largest: ${x} on its own.`], { ...state(), at: i, side: "max", lines: [5, 6] }]);
      mins.push(down); adds.push(add);
      solve.push([[`${x} là nhỏ nhất trong ${down} dãy con`, `${x} is the smallest in ${pl(down, "subsequence")}`], [`${more ? `Bên phải có ${more} số, cũng lấy hoặc bỏ` : "Bên phải không còn số nào"}: <b>${down}</b> dãy. ${x} được cộng ${up} lần, bị trừ ${down} lần, nên đóng góp <b>${sg(add)}</b>.`, `${more ? `${pl(more, "number")} on the right, again taken or left out` : "Nothing on the right"}: <b>${down}</b>. So ${x} is added ${up} time${up === 1 ? "" : "s"} and subtracted ${down} time${down === 1 ? "" : "s"}, which gives <b>${sg(add)}</b>.`], { ...state(), at: i, side: "min", calc: [{ c: "g2", t: `${x} × (${up} − ${down}) = <strong>${sg(add)}</strong>` }, { c: "red", t: [`tổng: ${sg(was)} ${add < 0 ? "−" : "+"} ${Math.abs(add)} = <strong>${sg(total)}</strong>`, `total: ${sg(was)} ${add < 0 ? "−" : "+"} ${Math.abs(add)} = <strong>${sg(total)}</strong>`] }], lines: [7, 8] }]);
    });
    const answer = (total % MOD + MOD) % MOD;
    if (n <= 10 && sets.reduce((s, x) => s + x.w, 0) % MOD !== answer) throw new Error("the contributions differ from listing every subsequence");

    const pick = n > 1 ? [0, n - 1] : [0], pv = pick.map((i) => nums[i]), hi = Math.max(...pv), lo = Math.min(...pv), list = small ? `[${nums.join(", ")}]` : `${n}`;
    push(0, ["Độ rộng của một dãy con", "The width of a subsequence"], [`Lấy vài số trong mảng, giữ nguyên thứ tự. <b>Độ rộng</b> là số lớn nhất trừ số nhỏ nhất. Dãy [${pv.join(", ")}]: ${hi} − ${lo} = <b>${hi - lo}</b>.`, `Pick some numbers, keeping their order. The <b>width</b> is the largest minus the smallest. For [${pv.join(", ")}]: ${hi} − ${lo} = <b>${hi - lo}</b>.`], { pick, hi, lo });
    push(0, ["Cộng độ rộng của mọi dãy con", "Add up the widths of all of them"], sets.length ? [`Mảng ${n} số có ${sets.length} dãy con khác rỗng. Cộng hết độ rộng của chúng được <b>${answer}</b>. Dãy chỉ có một số thì rộng 0.`, `An array of ${pl(n, "number")} has ${pl(sets.length, "non-empty subsequence")}. Their widths add up to <b>${answer}</b>. A single number has width 0.`] : ["Đề yêu cầu cộng độ rộng của <b>mọi</b> dãy con khác rỗng.", "The problem wants the widths of <b>all</b> non-empty subsequences added up."], { cards: sets.length > 0 });

    push(1, ["Liệt kê hết các dãy con?", "List every subsequence?"], [`${n} số cho 2^${n} − 1${n <= 10 ? ` = ${sets.length}` : ""} dãy. Thêm một số là <b>gấp đôi</b>. Đề cho tới 100\u00a0000 số, nên không máy nào liệt kê nổi.`, `${pl(n, "number")} give${n === 1 ? "s" : ""} 2^${n} − 1${n <= 10 ? ` = ${sets.length}` : ""}. Every extra number <b>doubles</b> that. The limit is 100,000 numbers, so no computer can list them.`], { cards: sets.length > 0 });
    push(1, ["Xét từng cặp nhỏ nhất, lớn nhất?", "Go through pairs of smallest and largest?"], [`Độ rộng chỉ phụ thuộc hai số đó, nên có thể xét từng cặp. Ở đây có ${n * (n - 1) / 2} cặp, nhưng với 100\u00a0000 số là khoảng <b>5 tỷ</b> cặp: vẫn quá chậm.`, `The width depends only on those two, so we could go pair by pair. Here that is ${pl(n * (n - 1) / 2, "pair")}, but 100,000 numbers make about <b>5 billion</b>: still too slow.`], { pick, hi, lo });

    push(2, ["Tách tổng thành hai phần", "Split the sum in two"], ["Tổng độ rộng = <b>tổng mọi số lớn nhất − tổng mọi số nhỏ nhất</b>. Vậy hỏi từng số: nó là lớn nhất trong mấy dãy, là nhỏ nhất trong mấy dãy?", "Sum of widths = <b>sum of all largest − sum of all smallest</b>. So ask each number: in how many subsequences is it the largest, and in how many the smallest?"], { lines: [4, 5] });
    push(2, ["Sắp xếp cho dễ đếm", "Sort to make counting easy"], ["Số lớn nhất và nhỏ nhất không phụ thuộc thứ tự, nên <b>sắp xếp được</b>. Giờ bên trái mỗi số là các số không lớn hơn nó, bên phải là các số không nhỏ hơn.", "The largest and smallest do not depend on order, so <b>sorting is safe</b>. Now nothing to the left of a number is larger, and nothing to its right is smaller."], { order, lines: [0, 1, 2, 3] });
    if (new Set(nums).size < n) push(2, ["Gặp số bằng nhau thì sao?", "What about equal values?"], ["Cứ quy ước: số lớn nhất là số <b>đứng cuối</b> trong các số được chọn, nhỏ nhất là số <b>đứng đầu</b>. Mỗi dãy vẫn được đếm đúng một lần.", "Just agree on this: the largest is the <b>last</b> chosen one, the smallest is the <b>first</b> chosen one. Each subsequence is still counted exactly once."], { order, same: true, lines: [0] });
    for (const [title, text, extra] of solve) push(2, title, text, extra);
    if (!small) push(2, ["Cộng đóng góp của từng số", "Add every number's share"], ["Mảng dài nên gộp lại một bước: mỗi số x ở vị trí i đóng góp <b>x × (2^i − 2^(n−1−i))</b>.", "The array is long, so this takes one step: a number x at position i adds <b>x × (2^i − 2^(n−1−i))</b>."], { order, lines: [5, 6, 7, 8] });
    else push(2, ["Kiểm tra lại số lần đếm", "Check the counting"], [`Mỗi dãy con có đúng một số lớn nhất và một số nhỏ nhất. Hàng trên cộng lại ${n > 1 ? `${maxs.join(" + ")} = ` : ""}<b>${2 ** n - 1}</b>, hàng dưới cũng vậy: đủ mọi dãy con.`, `Every subsequence has exactly one largest and one smallest. The first row adds up to ${n > 1 ? `${maxs.join(" + ")} = ` : ""}<b>${2 ** n - 1}</b>, and so does the second: nothing is missed.`], { ...state(), lines: [5, 6, 7] });

    const end = small ? state() : { order };
    push(3, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`${small ? `Cộng hàng cuối: ${adds.map((v, i) => i ? `${v < 0 ? "−" : "+"} ${Math.abs(v)}` : sg(v)).join(" ")} = <b>${sg(total)}</b>. ` : ""}Đề yêu cầu lấy dư cho 1\u00a0000\u00a0000\u00a0007.`, `${small ? `Add the last row: ${adds.map((v, i) => i ? `${v < 0 ? "−" : "+"} ${Math.abs(v)}` : sg(v)).join(" ")} = <b>${sg(total)}</b>. ` : ""}The problem wants the remainder modulo 1,000,000,007.`], { ...end, sum: true, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp mất <b>O(n log n)</b>, sau đó mỗi số chỉ cần một phép tính nhờ các lũy thừa của 2 đã tính sẵn. Bộ nhớ <b>O(n)</b>.", "Sorting takes <b>O(n log n)</b>. After that each number needs one calculation, thanks to the powers of 2 prepared before. Memory is <b>O(n)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có quá nhiều tập con để cộng, hãy đổi góc nhìn: <b>mỗi phần tử góp bao nhiêu vào tổng</b>? Sắp xếp thường làm việc đếm trở nên dễ.", "When there are too many subsets to add up, switch sides: <b>how much does each element add to the total</b>? Sorting often makes that count easy."], end);
    return { nums, a, n, sets, answer, steps };
  },

  draw(st, g, { nums, n, sets }) {
    const { W } = g, wide = W >= 640;
    if (n > 6) return;
    const sg = (v) => v < 0 ? `−${-v}` : String(v);
    if (st.cards) {
      const cols = Math.min(sets.length, wide ? 8 : sets.length > 16 ? 5 : 4), cw = Math.min(wide ? 116 : 84, (W - 2) / cols), ch = sets.length > 16 && !wide ? 47 : 58, x0 = (W - cw * cols) / 2;
      sets.forEach((s, i) => {
        const x = x0 + (i % cols + .5) * cw, y = 6 + (Math.floor(i / cols) + .5) * ch;
        g.box("s" + i, x, y, cw - 6, ch - 6, { c: s.w ? "g2" : "line", fill: s.w ? "tint" : "pane", edge: 1.5 });
        g.text("sa" + i, x, y - ch * .19, s.v.join(" "), { size: 15, c: "ink", bold: true });
        g.text("sb" + i, x, y + ch * .19, [`rộng ${s.w}`, `width ${s.w}`], { size: 13.5, c: s.w ? "g2" : "soft" });
      });
      return;
    }
    const L = wide ? 130 : 71, cw = Math.min(wide ? 118 : 64, (W - L - 4) / n), x0 = (W - L - cw * n) / 2 + L - (wide ? 40 : 0), X = (p) => x0 + (p + .5) * cw, Hb = wide ? 150 : 128, base = 58 + Hb, top = Math.max(...nums), H = (v) => Math.max(8, v / top * Hb);
    g.line("base", x0, base + 2, x0 + cw * n, base + 2, { c: "soft", w: 2 });
    st.order.forEach((o, p) => {
      const v = nums[o], on = st.at === p, free = st.side === "max" ? p < st.at : st.side === "min" && p > st.at, picked = st.pick && st.pick.includes(o), twin = st.same && nums.filter((q) => q === v).length > 1;
      const c = on || picked ? "red" : free ? st.side === "max" ? "g0" : "g1" : twin ? "g3" : "soft", off = st.at !== undefined && !on && !free || st.pick && !picked;
      g.box("b" + o, X(p), base - H(v) / 2, cw * .62, H(v), { c, fill: "tint", on: on || picked || twin, r: 4, edge: 1.5, dim: off && .4 });
      g.text("v" + o, X(p), base - H(v) - 13, String(v), { size: wide ? 19 : 17, bold: true, c: c === "soft" ? "ink" : c, dim: off && .4 });
      if (on) g.text("u" + p, X(p), 12, st.side === "max" ? ["lớn nhất", "largest"] : ["nhỏ nhất", "smallest"], { size: 14, bold: true, c: "red" });
      if (free) g.text("u" + p, X(p), 12, "× 2", { size: 16, bold: true, c });
    });
    if (st.hi !== undefined) {
      const y1 = base - H(st.hi), y2 = base - H(st.lo);
      g.line("hl", x0 - 4, y1, x0 + cw * n, y1, { c: "g2", dash: true, w: 1.5 });
      g.line("ll", x0 - 4, y2, x0 + cw * n, y2, { c: "g2", dash: true, w: 1.5 });
      if (y2 - y1 > 14) { g.line("wa", x0 - 6, (y1 + y2) / 2, x0 - 6, y1 + 2, { c: "g2", arrow: true, w: 2.5 }); g.line("wb", x0 - 6, (y1 + y2) / 2, x0 - 6, y2 - 2, { c: "g2", arrow: true, w: 2.5 }); }
      g.text("wt", x0 - 14, (y1 + y2) / 2, [`rộng ${st.hi - st.lo}`, `width ${st.hi - st.lo}`], { a: "end", size: 15, bold: true, c: "g2" });
    }
    // Under every bar: how often it is the largest, the smallest, and what it adds.
    const rh = wide ? 40 : 37, rows = [[st.maxs, "g0", ["lớn nhất", "largest"], ["lớn nhất trong", "largest in"]], [st.mins, "g1", ["nhỏ nhất", "smallest"], ["nhỏ nhất trong", "smallest in"]], [st.adds, "g2", ["đóng góp", "adds"], ["đóng góp", "adds"]]], used = st.maxs.length > 0;
    if (used) rows.forEach(([vals, c, short, long], r) => {
      const y = base + 30 + r * rh;
      g.text("r" + r, x0 - 8, y, wide ? long : short, { a: "end", size: wide ? 16 : 14, bold: true, c });
      for (let p = 0; p < n; p++) {
        const known = p < vals.length, now = st.at === p && (r === 0 ? st.side === "max" : st.side === "min");
        g.box(`t${r}-${p}`, X(p), y, cw - 6, rh - 7, { t: known ? sg(vals[p]) : "", size: 17, c: known ? c : "line", fill: known ? "tint" : "none", on: now || st.sum && r === 2 });
      }
    });
    g.text("floor", 0, base + 30 + 2 * rh + 12, "");
  },
};
