const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 679, 24 Game. Four cards shrink to three, two and one as pairs of numbers are merged by an operation, with backtracking whenever the last number is not 24. Viewers play, pause, step or scrub, switch language, change speed and try random cards. It reads like a backtracking search tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 8, 7]] },
    frac: { name: ["Cần phân số", "Needs a fraction"], input: [[3, 3, 8, 8]] },
    none: { name: ["Không có cách", "No way"], input: [[1, 2, 1, 2]] },
  },
  random() { return [Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 9))]; },
  code: [
    "def solve(nums):",
    "    if len(nums) == 1:",
    "        return abs(nums[0] - 24) < 1e-6",
    ["    for a, b in every pair of nums:", "    for a, b in every pair of nums:"],
    ["        rest = nums without a, b", "        rest = nums without a, b"],
    "        results = [a + b, a - b, b - a, a * b]",
    "        if b != 0: results.append(a / b)",
    "        if a != 0: results.append(b / a)",
    "        for r in results:",
    "            if solve(rest + [r]): return True",
    ["    return False    # hết cách, quay lui", "    return False    # nothing worked, go back"],
  ],

  record([cards]) {
    const steps = [], gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a) || 1;
    // Numbers are kept as exact fractions p / q, for the picture and as a check of the rounded test.
    const F = (p, q) => { const d = gcd(p, q) * (q < 0 ? -1 : 1); return [p / d, q / d]; };
    const name = ([p, q]) => (p < 0 ? "−" : "") + Math.abs(p) + (q === 1 ? "" : "/" + q);
    const node = (f, e, simple, v) => ({ p: f[0], q: f[1], t: name(f), e, simple, v });
    const wrap = (x) => x.simple ? x.e : `(${x.e})`;
    const OPS = [["a + b", "+", 0], ["a − b", "−", 0], ["b − a", "−", 1], ["a × b", "×", 0], ["a / b", "/", 0], ["b / a", "/", 1]];
    const apply = (a, b, k) => {
      const [label, op, swap] = OPS[k], [x, y] = swap ? [b, a] : [a, b];
      if (op === "/" && Math.abs(y.v) < 1e-6) return null;
      const f = op === "+" ? F(x.p * y.q + y.p * x.q, x.q * y.q) : op === "−" ? F(x.p * y.q - y.p * x.q, x.q * y.q) : op === "×" ? F(x.p * y.p, x.q * y.q) : F(x.p * y.q, x.q * y.p);
      const v = op === "+" ? x.v + y.v : op === "−" ? x.v - y.v : op === "×" ? x.v * y.v : x.v / y.v;
      return { ...node(f, `${wrap(x)} ${op} ${wrap(y)}`, false, v), label, how: `${x.t} ${op} ${y.p < 0 ? `(${y.t})` : y.t} = ${name(f)}` };
    };
    const card = (v) => node([v, 1], String(v), true, v), merge = (nums, i, j, k) => { const r = apply(nums[i], nums[j], k); return r && [...nums.filter((_, x) => x !== i && x !== j), r]; };

    // The search in the order of the code. A group is one pair of last two numbers with all its results.
    const groups = [];
    let tried = 0, best = null, hitG = -1;
    const search = (levels, pairs) => {
      const nums = levels[levels.length - 1];
      for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) {
        if (nums.length === 2) {
          const tries = [];
          let hit = -1;
          for (let k = 0; k < 6 && hit < 0; k++) {
            const r = apply(nums[0], nums[1], k);
            if (!r) continue;
            tried++; tries.push(r);
            const close = Math.abs(r.v - 24);
            if (close < 1e-6 !== (r.p === 24 && r.q === 1)) throw new Error("the rounded test differs from exact fractions");
            if (!best || close < best.off - 1e-9) best = { off: close, r, g: groups.length };
            if (close < 1e-6) hit = tries.length - 1;
          }
          groups.push({ levels, pairs, tries, hit, tried });
          if (hit >= 0) { hitG = groups.length - 1; return true; }
          continue;
        }
        for (let k = 0; k < 6; k++) { const next = merge(nums, i, j, k); if (next && search([...levels, next], [...pairs, [i, j]])) return true; }
      }
      return false;
    };
    const start = cards.map(card), answer = search([start], []), win = answer ? groups[hitG] : null, sol = win && win.tries[win.hit];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, levels: [start], pairs: [], ...extra });
    const list = cards.join(", "), count = (n) => ({ calc: [{ c: "g0", t: [`Đã thử: <strong>${n}</strong> kết quả cuối`, `Tried: <strong>${n}</strong> final result${n === 1 ? "" : "s"}`] }] });

    push(0, ["Bốn lá bài, có ra 24 không?", "Four cards: can they make 24?"], [`Dùng <b>cả bốn</b> số ${list}, mỗi lá đúng một lần, với + − × / và dấu ngoặc.`, `Use <b>all four</b> numbers ${list}, each exactly once, with + − × / and parentheses.`]);
    push(0, answer ? ["Ở đây thì được", "Here it works"] : ["Ở đây thì không được", "Here it does not"], answer ? [`Một cách là <b>${sol.e}</b> = 24. Đề chỉ hỏi có hay không, nên tìm được một cách là đủ.`, `One way is <b>${sol.e}</b> = 24. The question is only yes or no, so one way is enough.`] : ["Không biểu thức nào ra 24. Muốn chắc chắn trả lời “không”, ta phải <b>thử hết mọi khả năng</b>.", "No expression gives 24. To answer “no” for certain, we must <b>try every possibility</b>."], { big: sol ? `${sol.e} = 24` : undefined });

    // The trap: keep the order of the cards and compute strictly from left to right.
    let chain = null;
    for (let m = 0; m < 64; m++) {
      const ks = [m & 3, m >> 2 & 3, m >> 4 & 3].map((x) => [["+", 0], ["−", 1], ["×", 3], ["/", 4]][x]);
      const levels = [start], pairs = [];
      let ok = true;
      for (let s = 0; s < 3 && ok; s++) {
        const nums = levels[s], acc = s ? nums.length - 1 : 0, other = s ? 0 : 1, r = apply(nums[acc], nums[other], ks[s][1]);
        if (!r) { ok = false; break; }
        pairs.push([acc, other]); levels.push([...nums.filter((_, x) => x !== acc && x !== other), r]);
      }
      if (!ok) continue;
      const r = levels[3][0], off = Math.abs(r.v - 24);
      if (!chain || off < chain.off - 1e-9) chain = { off, r, levels, pairs };
    }
    push(1, ["Giữ thứ tự, tính từ trái sang?", "Keep the order, go left to right?"], chain.off > 1e-6 ? [`Chỉ có 4 × 4 × 4 = 64 cách chọn dấu, và gần 24 nhất là <b>${chain.r.t}</b>. ${answer ? "Nhưng rõ ràng có đáp án: ta đã bỏ sót <b>thứ tự và dấu ngoặc</b>." : "Nhưng chưa thể kết luận, vì ta chưa thử <b>thứ tự khác và dấu ngoặc</b>."}`, `That is only 4 × 4 × 4 = 64 choices of signs, and the closest to 24 is <b>${chain.r.t}</b>. ${answer ? "Yet a solution exists: we ignored <b>other orders and parentheses</b>." : "But that proves nothing: we ignored <b>other orders and parentheses</b>."}`] : ["Lần này tình cờ ra 24. Nhưng nhiều bộ bài chỉ ra 24 khi <b>đổi thứ tự hoặc thêm dấu ngoặc</b>, nên 64 cách này chưa đủ.", "It happens to reach 24 this time. But many hands only work after <b>changing the order or adding parentheses</b>, so these 64 ways are not enough."], { levels: chain.levels, pairs: chain.pairs });
    const t0 = [3, 8, 3, 8].map(card), t1 = merge(t0, 0, 1, 5), t2 = merge(t1, 0, 2, 1), t3 = merge(t2, 0, 1, 4);
    push(1, ["Chia lấy phần nguyên?", "Round the division?"], ["Với 3, 3, 8, 8 thì 8 / 3 phải giữ nguyên là phân số: 8 / (3 − 8/3) = <b>24</b>. Làm tròn 8 / 3 thành 2 là mất đáp án.", "With 3, 3, 8, 8 the value 8 / 3 must stay a fraction: 8 / (3 − 8/3) = <b>24</b>. Rounding 8 / 3 to 2 loses the answer."], { levels: [t0, t1, t2, t3], pairs: [[0, 1], [0, 2], [0, 1]] });

    push(2, ["Mỗi phép tính gộp hai số thành một", "Each operation merges two into one"], ["Dù có ngoặc kiểu gì, máy cũng luôn tính trên <b>hai số</b> rồi thay chúng bằng kết quả. Vậy 4 số còn 3, rồi 2, rồi 1.", "Whatever the parentheses, we always compute with <b>two numbers</b> and replace them by the result. So 4 numbers become 3, then 2, then 1."], { ghost: true, lines: [0, 3, 4] });
    push(2, ["Chọn cặp nào, dấu nào? Thử hết", "Which pair, which sign? Try all"], ["Mỗi cặp a, b có tối đa <b>6</b> kết quả: a + b, a − b, b − a, a × b, a / b, b / a. Với 4 lá bài, nhiều nhất 36 × 18 × 6 = <b>3888</b> kết quả cuối.", "A pair a, b gives at most <b>6</b> results: a + b, a − b, b − a, a × b, a / b, b / a. With 4 cards there are at most 36 × 18 × 6 = <b>3888</b> final results."], { ghost: true, lines: [3, 5, 6, 7, 8, 9] });
    const upTo = (q, l) => ({ levels: q.levels.slice(0, l + 1), pairs: q.pairs.slice(0, l) });
    const down = (q, l, first) => { const r = q.levels[l][q.levels[l].length - 1], left = 4 - l; push(2, [`Gộp: ${r.how}`, `Merge: ${r.how}`], l === 1 ? [`${first ? "Bắt đầu với cặp đầu tiên và dấu đầu tiên. " : ""}Còn lại <b>${left}</b> số: ${q.levels[l].map((x) => x.t).join(", ")}.`, `${first ? "Start with the first pair and the first sign. " : ""}Now <b>${left}</b> numbers are left: ${q.levels[l].map((x) => x.t).join(", ")}.`] : [`Lại gộp một cặp nữa. Còn lại <b>${left}</b> số: ${q.levels[l].map((x) => x.t).join(" và ")}.`, `Merge one more pair. Now <b>${left}</b> numbers are left: ${q.levels[l].map((x) => x.t).join(" and ")}.`], { ...upTo(q, l), lines: [3, 4, 5, 8, 9] }); };
    const fail = (q) => push(2, ["Hai số cuối: không cách nào ra 24", "Last two: none gives 24"], [`Thử cả ${q.tries.length} phép tính với a = ${q.levels[2][0].t} và b = ${q.levels[2][1].t}. Không kết quả nào bằng 24, nên phải <b>quay lui</b>.`, `Try all ${q.tries.length} operations on a = ${q.levels[2][0].t} and b = ${q.levels[2][1].t}. No result is 24, so we must <b>go back</b>.`], { ...upTo(q, 2), tries: q.tries, hit: -1, ...count(q.tried), lines: [1, 2, 5, 6, 7, 8, 9, 10] });
    const g0 = groups[0];
    if (hitG !== 0) {
      down(g0, 1, true); down(g0, 2); fail(g0);
      const g1 = groups[1];
      if (hitG !== 1) {
        const r = g1.levels[2][1];
        push(2, ["Quay lui một bước, đổi dấu", "Go back one step, change the sign"], [`Xóa phép gộp thứ hai và thử dấu kế tiếp trên cùng cặp đó: <b>${r.how}</b>.`, `Undo the second merge and try the next sign on the same pair: <b>${r.how}</b>.`], { ...upTo(g1, 2), ...count(g0.tried), lines: [8, 9] });
        fail(g1);
      }
      if (answer) {
        const before = win.tried - win.tries.length;
        push(2, ["Tua nhanh: cứ thế mà thử", "Fast forward: keep trying"], [`Hết dấu thì đổi cặp, hết cặp thì lùi thêm một tầng. Đã có <b>${before}</b> kết quả cuối không bằng 24.`, `Out of signs, change the pair; out of pairs, go up one more level. By now <b>${before}</b> final results have missed 24.`], { ghost: true, ...count(before), lines: [3, 8, 9, 10] });
      } else {
        push(2, ["Tua nhanh: thử tới hết", "Fast forward to the very end"], [`Đã xét cả <b>${tried}</b> kết quả cuối, tất cả đều khác 24.`, `All <b>${tried}</b> final results have been checked, and none is 24.`], { ghost: true, ...count(tried), lines: [3, 8, 9, 10] });
        const q = groups[best.g];
        push(2, [`Gần nhất chỉ là ${best.r.t}`, `The closest is only ${best.r.t}`], [`Biểu thức <b>${best.r.e}</b> cho ${best.r.t}. Đó là kết quả gần 24 nhất, nhưng gần thôi thì chưa đủ.`, `The expression <b>${best.r.e}</b> gives ${best.r.t}. Nothing gets closer to 24, but close is not enough.`], { levels: [...q.levels, [best.r]], pairs: [...q.pairs, [0, 1]], ...count(tried), lines: [2] });
      }
    }
    if (answer) {
      down(win, 1, hitG === 0); down(win, 2);
      push(2, [`${sol.how}: tìm thấy!`, `${sol.how}: found!`], [`Kết quả thứ ${win.tries.length} của cặp này đúng bằng 24. <b>Dừng ngay</b>, các tầng trên cùng trả về True.`, `Result number ${win.tries.length} of this pair is exactly 24. <b>Stop at once</b>: every level above returns True.`], { ...upTo(win, 2), tries: win.tries, hit: win.hit, ...count(win.tried), lines: [1, 2, 9] });
    }
    const end = answer ? { levels: [...win.levels, [sol]], pairs: [...win.pairs, [0, 1]] } : { ghost: true };
    push(3, answer ? ["Kết quả: có", "Result: yes"] : ["Kết quả: không", "Result: no"], answer ? [`Trả về <b>true</b>. Đọc cây từ trên xuống được <b>${sol.e}</b> = 24.`, `Return <b>true</b>. Reading the tree from the top gives <b>${sol.e}</b> = 24.`] : [`Trả về <b>false</b>. Đã thử hết ${tried} kết quả cuối nên câu trả lời là chắc chắn.`, `Return <b>false</b>. All ${tried} final results were tried, so the answer is certain.`], { ...end, lines: [answer ? 9 : 10] });
    push(3, ["Chi phí", "Cost"], ["Luôn chỉ có bốn lá bài, nên nhiều nhất 3888 kết quả cuối: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>. So với 24 phải chừa một sai số nhỏ.", "There are always just four cards, so at most 3888 final results: <b>O(1)</b> time and <b>O(1)</b> memory. Compare with 24 using a small tolerance."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng sinh biểu thức và dấu ngoặc. Hãy <b>gộp hai số thành một</b> rồi giải bài nhỏ hơn: dấu ngoặc tự có trong thứ tự gộp.", "Do not generate expressions and parentheses. <b>Merge two numbers into one</b> and solve the smaller case: the merging order is the parentheses."], end);
    return { answer, steps };
  },

  draw(st, g) {
    const { W } = g, phone = W < 560, lab = phone ? 50 : 90, area = Math.min(W - lab, 640), x0 = (W - lab - area) / 2 + lab, Y = (l) => 30 + l * 82, bw = (n) => Math.min(area / n - 8, n === 1 ? 180 : n === 2 ? (phone ? 114 : 150) : 120), X = (n, i) => x0 + (i + .5) * area / n;
    const last = st.levels.length - 1;
    for (let l = 0; l < 4; l++) {
      if (l > last && !st.ghost && !(l === 3 && st.tries)) continue;
      g.text("n" + l, 2, Y(l), [`${4 - l} số`, `${4 - l} num`], { a: "start", size: phone ? 13 : 15, bold: true, c: l > last && !st.tries ? "soft" : "ink" });
      if (l > last && st.ghost) for (let i = 0; i < 4 - l; i++) {
        const n = 4 - l;
        g.box(`g${l}-${i}`, X(n, i), Y(l), bw(n), 48, { t: "?", size: 18, dash: true, c: i === n - 1 ? "g1" : "line" });
        if (i < n - 1) g.line(`gl${l}-${i}`, X(n + 1, i + 2), Y(l - 1) + 26, X(n, i), Y(l) - 26, { c: "line", dash: true });
      }
      if (l > last && st.ghost) for (const i of [0, 1]) g.line(`gm${l}-${i}`, X(5 - l, i), Y(l - 1) + 26, X(4 - l, 3 - l), Y(l) - 26, { c: "g1", dash: true });
    }
    st.levels.forEach((nums, l) => {
      const n = nums.length, pair = st.pairs[l] || (st.tries && l === 2 ? [0, 1] : []), made = l > 0 ? n - 1 : -1;
      nums.forEach((x, i) => {
        const used = pair.includes(i), goal = l === 3 && x.p === 24 && x.q === 1;
        g.box(`v${l}-${i}`, X(n, i), Y(l), bw(n), 48, { t: x.simple ? x.t : "", size: 20, c: goal ? "g2" : used ? "g0" : i === made ? "g1" : "line", fill: used || i === made ? "tint" : "pane", on: used || goal || l === 3 });
        // A made number shows how it was made, inside its box.
        if (!x.simple) {
          g.text(`t${l}-${i}`, X(n, i), Y(l) - 9, x.t, { size: 20, c: goal ? "g2" : "ink", bold: goal });
          g.text(`e${l}-${i}`, X(n, i), Y(l) + 13, x.e, { size: 14, c: goal ? "g2" : "soft" });
        }
        if (st.tries && l === 2) g.text("ab" + i, X(n, i) - bw(n) / 2 - 12, Y(l), "ab"[i], { size: 17, bold: true, c: "g0" });
      });
      // Where every number of the next row comes from.
      const next = st.levels[l + 1];
      if (next) {
        const kept = nums.map((_, i) => i).filter((i) => !pair.includes(i));
        kept.forEach((i, k) => g.line(`k${l}-${i}`, X(n, i), Y(l) + 26, X(n - 1, k), Y(l + 1) - 26, { c: "line" }));
        pair.forEach((i) => g.line(`k${l}-${i}`, X(n, i), Y(l) + 26, X(n - 1, n - 2), Y(l + 1) - 26, { c: "g0", w: 4 }));
      }
    });
    if (st.tries) {
      const w = area / 6;
      st.tries.forEach((r, k) => {
        const hit = k === st.hit, x = x0 + (k + .5) * w;
        g.text("tl" + k, x, Y(3) - 31, r.label, { size: phone ? 13 : 15, c: hit ? "g2" : "soft", bold: hit });
        g.box("t" + k, x, Y(3), w - 6, 38, { t: r.t, size: Math.min(18, (w - 10) * 1.75 / r.t.length), c: hit ? "g2" : "red", fill: hit ? "tint" : "pane", on: hit });
        g.text("tx" + k, x, Y(3) + 32, hit ? "= 24" : "≠ 24", { size: 13, c: hit ? "g2" : "red", bold: hit });
      });
    }
    if (st.big) g.text("big", W / 2, Y(1) + 20, st.big, { size: phone ? 20 : 26, bold: true, c: "g2" });
    g.text("floor", 0, Y(3) + 38, "");
  },
};
