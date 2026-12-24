const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4055, Count Shadow Pairs II. Numbers become points, a pair is an empty rectangle, and after a cut each left point gets a ceiling and each right point a floor, so one side never looks at the other. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a divide and conquer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 1, 4, 7, 2, 5, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 4, 2, 5]] },
    equal: { name: ["Có số bằng nhau", "Equal numbers"], input: [[2, 5, 1, 3, 2, 4]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 8))];
  },
  code: [
    "def solve(lo, hi):",
    "    mid = (lo + hi) // 2",
    "    res = solve(lo, mid) + solve(mid, hi)",
    ["    # trần: số nhỏ nhất lớn hơn, ở sau i trong nửa trái", "    # ceiling: next larger after i in the left half"],
    "    cap[i] = min(x for x in nums[i+1:mid] if x > nums[i])",
    ["    # sàn: số lớn nhất nhỏ hơn, ở trước j trong nửa phải", "    # floor: next smaller before j in the right half"],
    "    floor[j] = max(x for x in nums[mid:j] if x < nums[j])",
    ["    for j in right, largest first:   # quét, dùng cây Fenwick", "    for j in right, largest first:   # sweep with a Fenwick tree"],
    "        res += count(i: floor[j] <= nums[i] < nums[j] <= cap[i])",
    "    return res",
  ],

  record([nums]) {
    const n = nums.length, steps = [], vals = [...new Set(nums)].sort((a, b) => a - b), es = (x) => (x === 1 ? "" : "s"), free = (i, j) => nums[i] < nums[j] && !nums.slice(i + 1, j).some((x) => x > nums[i] && x < nums[j]), pairs = [], INF = Infinity;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (free(i, j)) pairs.push([i, j]);
    const answer = pairs.length, rounds = [], solve = (lo, hi) => {
      if (hi - lo < 2) return;
      const mid = (lo + hi) >> 1, cap = {}, floor = {}, got = [];
      for (let i = lo; i < mid; i++) cap[i] = Math.min(INF, ...nums.slice(i + 1, mid).filter((x) => x > nums[i]));
      for (let j = mid; j < hi; j++) floor[j] = Math.max(-INF, ...nums.slice(mid, j).filter((x) => x < nums[j]));
      for (const j of Object.keys(floor).map(Number).sort((a, b) => nums[b] - nums[a] || a - b)) got.push({ j, ok: Object.keys(cap).map(Number).filter((i) => floor[j] <= nums[i] && nums[i] < nums[j] && nums[j] <= cap[i]) });
      rounds.push({ lo, mid, hi, cap, floor, got, count: got.reduce((s, x) => s + x.ok.length, 0) });
      solve(lo, mid); solve(mid, hi);
    };
    solve(0, n);
    if (rounds.reduce((s, r) => s + r.count, 0) !== answer) throw new Error("ceilings and floors differ from checking every pair");
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, wide = [...pairs].sort((a, b) => (nums[b[1]] - nums[b[0]]) * (b[1] - b[0]) - (nums[a[1]] - nums[a[0]]) * (a[1] - a[0]))[0];
    let bad = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (nums[i] < nums[j] && !free(i, j)) { const k = nums.findIndex((x, q) => q > i && q < j && x > nums[i] && x < nums[j]); if (!bad || j - i < bad[1] - bad[0]) bad = [i, j, k]; }
    const rising = nums.reduce((s, x, i) => s + nums.slice(i + 1).filter((y) => y > x).length, 0), chip = (v) => [{ c: "g2", t: [`Đã đếm: <strong>${v}</strong>`, `Counted: <strong>${v}</strong>`] }], C = (x) => x === INF ? ["không có", "none"] : [`${x}`, `${x}`], F = (x) => x === -INF ? ["không có", "none"] : [`${x}`, `${x}`];

    push(0, ["Cặp tăng mà ở giữa không ai chen", "Rising pairs with nobody between"], wide ? [`Mỗi số là một điểm: ngang là vị trí, dọc là giá trị. Cặp ${nums[wide[0]]} và ${nums[wide[1]]} được đếm vì <b>trong hình chữ nhật giữa chúng không có điểm nào</b>.`, `Each number is a point: across is its place, up is its value. The pair ${nums[wide[0]]} and ${nums[wide[1]]} counts because <b>the rectangle between them is empty</b>.`] : ["Mỗi số là một điểm: ngang là vị trí, dọc là giá trị. Cần cặp trước nhỏ hơn sau. Dãy này không có cặp nào tăng, nên đáp án là <b>0</b>.", "Each number is a point: across is its place, up is its value. We need a smaller one before a larger one. Here nothing rises, so the answer is <b>0</b>."], wide ? { box: wide, good: true } : {});
    push(0, bad ? ["Có điểm chen giữa thì loại", "A point inside spoils the pair"] : ["Đếm các cặp như vậy", "Count such pairs"], bad ? [`Cặp ${nums[bad[0]]} và ${nums[bad[1]]} bị loại vì số <b>${nums[bad[2]]}</b> nằm giữa cả về vị trí lẫn giá trị. Dãy này có ${rising} cặp tăng, được đếm <b>${answer}</b>.`, `The pair ${nums[bad[0]]} and ${nums[bad[1]]} is out because <b>${nums[bad[2]]}</b> lies between them in place and in value. Of the ${rising} rising pair${es(rising)} here, <b>${answer}</b> count.`] : [`Dãy này có ${rising} cặp tăng và cặp nào cũng được đếm: <b>${answer}</b>.`, `This row has ${rising} rising pair${es(rising)}, and all of them count: <b>${answer}</b>.`], bad ? { box: bad.slice(0, 2), spoil: bad[2] } : {});
    push(1, ["Xét từng cặp?", "Check every pair?"], ["Với 50.000 số có khoảng <b>1,25 tỉ</b> cặp, chưa kể việc tìm điểm chen giữa. Quá chậm.", "50,000 numbers make about <b>1.25 billion</b> pairs, not counting the search for points inside. Too slow."], wide ? { lines2: pairs } : {});
    const top = rounds[0], view = { lo: 0, mid: top.mid, hi: n }, L = Object.keys(top.cap).map(Number), R = Object.keys(top.floor).map(Number), li = L.find((i) => top.cap[i] < INF) ?? L[0], rj = R.find((j) => top.floor[j] > -INF) ?? R[0];
    push(2, ["Cắt đôi, chỉ lo cặp vắt qua", "Cut in half, look across the cut"], ["Cặp nằm gọn trong một nửa thì để dành cho lần cắt sau. Với cặp vắt qua, kẻ chen giữa hoặc ở <b>nửa trái, sau i</b>, hoặc ở <b>nửa phải, trước j</b>.", "Pairs inside one half are left for later cuts. For a pair across the cut, a spoiler is either in the <b>left half after i</b> or in the <b>right half before j</b>."], { ...view, lines: [0, 1, 2] });
    push(2, ["Mỗi điểm trái có một cái trần", "Each left point has a ceiling"], [`Trần của ${nums[li]} là số nhỏ nhất lớn hơn nó, đứng sau nó trong nửa trái: <b>${C(top.cap[li])[0]}</b>. Bạn cặp cao hơn trần thì bị chính trần chen giữa. Không có trần thì lên bao nhiêu cũng được.`, `The ceiling of ${nums[li]} is the smallest larger number after it in the left half: <b>${C(top.cap[li])[1]}</b>. A partner above the ceiling would have the ceiling between them. With no ceiling, any height is fine.`], { ...view, cap: top.cap, lines: [3, 4] });
    push(2, ["Mỗi điểm phải có một cái sàn", "Each right point has a floor"], [`Tương tự, sàn của ${nums[rj]} là số lớn nhất nhỏ hơn nó, đứng trước nó trong nửa phải: <b>${F(top.floor[rj])[0]}</b>. Vậy cặp hợp lệ khi <b>sàn của j ≤ nums[i] &lt; nums[j] ≤ trần của i</b>.`, `In the same way, the floor of ${nums[rj]} is the largest smaller number before it in the right half: <b>${F(top.floor[rj])[1]}</b>. So a pair works when <b>floor of j ≤ nums[i] &lt; nums[j] ≤ ceiling of i</b>.`], { ...view, cap: top.cap, floor: top.floor, lines: [5, 6] });
    let total = 0;
    for (const e of top.got) {
      total += e.ok.length;
      const f = top.floor[e.j], low = L.filter((i) => nums[i] < nums[e.j] && nums[i] >= f && !e.ok.includes(i));
      push(2, [`Số ${nums[e.j]} bên phải: thêm ${e.ok.length}`, `${nums[e.j]} on the right: add ${e.ok.length}`], [`${f === -INF ? "Không có sàn." : `Sàn là ${f}.`} ${e.ok.length ? `Ghép được với <b>${e.ok.map((i) => nums[i]).join(", ")}</b>.` : "Không ghép được với ai."}${low.length ? ` ${low.map((i) => nums[i]).join(", ")} bị vướng trần thấp hơn ${nums[e.j]}.` : ""}`, `${f === -INF ? "It has no floor." : `Its floor is ${f}.`} ${e.ok.length ? `It pairs with <b>${e.ok.map((i) => nums[i]).join(", ")}</b>.` : "It pairs with nobody."}${low.length ? ` ${low.map((i) => nums[i]).join(", ")} ${low.length === 1 ? "has a ceiling" : "have ceilings"} below ${nums[e.j]}.` : ""}`], { ...view, cap: top.cap, floor: top.floor, j: e.j, lines2: e.ok.map((i) => [i, e.j]), calc: chip(total), lines: [7, 8] });
    }
    for (const r of rounds.slice(1)) { total += r.count; push(2, [`Cắt tiếp ${nums.slice(r.lo, r.hi).join(", ")}: thêm ${r.count}`, `Cut ${nums.slice(r.lo, r.hi).join(", ")}: add ${r.count}`], r.hi - r.lo === 2 ? [r.count ? "Chỉ còn hai số và số trước nhỏ hơn: một cặp." : "Chỉ còn hai số và số trước không nhỏ hơn: không có cặp nào.", r.count ? "Just two numbers with the smaller one first: one pair." : "Just two numbers and the first is not smaller: no pair."] : [`Làm y như trên với đoạn này: trần cho nửa trái, sàn cho nửa phải, rồi đếm.`, "Do the same inside this part: ceilings on the left, floors on the right, then count."], { lo: r.lo, mid: r.mid, hi: r.hi, cap: r.cap, floor: r.floor, lines2: r.got.flatMap((e) => e.ok.map((i) => [i, e.j])), calc: chip(total), lines: [0, 1, 2, 4, 6, 8] }); }
    push(3, [`Có ${answer} cặp`, `${answer} pair${es(answer)}`], [`Mỗi cặp vắt qua đúng một lần cắt, nên cộng lại được <b>${answer}</b>.`, `Every pair crosses exactly one cut, so the sum is <b>${answer}</b>.`], { lines2: pairs, calc: chip(answer), lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Có log n tầng cắt. Mỗi tầng tìm trần, sàn và đếm bằng cây Fenwick mất O(n log n): tổng <b>O(n log² n)</b>, bộ nhớ O(n).", "There are log n levels of cuts. On each, a Fenwick tree finds ceilings and floors and counts in O(n log n): <b>O(n log² n)</b> in total, O(n) memory."], { lines2: pairs });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cắt đôi để biến một điều kiện về <b>cả hai phía</b> thành hai điều kiện, mỗi cái chỉ nhìn <b>một phía</b>. Khi đó chỉ còn việc đếm số nằm trong khoảng.", "Cutting in half turns a condition about <b>both sides</b> into two conditions that each look at <b>one side</b>. Then it is only counting numbers in a range."], { lines2: pairs });
    return { nums, n, vals, answer, steps };
  },

  draw(st, g, { nums, n, vals }) {
    const { W } = g, side = W >= 640, m = vals.length, c = Math.min(side ? 84 : 54, (W - 8) / n), x0 = W / 2 - n * c / 2, u = Math.min(side ? 34 : 29, 260 / m), top = 24, X = (i) => x0 + (i + .5) * c, Y = (v) => top + (m - 1 - vals.indexOf(v)) * u + 14, bottom = Y(vals[0]) + 24, r = Math.min(14, c * .34);
    const live = (i) => st.lo === undefined || i >= st.lo && i < st.hi, left = (i) => st.mid !== undefined && live(i) && i < st.mid, right = (i) => st.mid !== undefined && live(i) && i >= st.mid;
    if (st.box) { const [i, j] = st.box; g.box("box", (X(i) + X(j)) / 2, (Y(nums[i]) + Y(nums[j])) / 2, X(j) - X(i), Y(nums[i]) - Y(nums[j]), { layer: 0, c: st.good ? "g2" : "red", fill: "tint", dash: !st.good, edge: 2, r: 3 }); }
    if (st.mid !== undefined) { const x = x0 + st.mid * c; g.line("cut", x, 6, x, bottom + 2, { c: "red", w: 2.5, dash: true }); }
    nums.forEach((v, i) => {
      if (st.cap && left(i)) { const cp = st.cap[i], none = cp === Infinity, y = none ? 12 : Y(cp); g.line("cp" + i, X(i), Y(v), X(i), y, { c: "g1", w: 3, arrow: none, dim: st.j !== undefined && !st.lines2.some((e) => e[0] === i) }); if (!none) g.line("ct" + i, X(i) - 10, y, X(i) + 10, y, { c: "g1", w: 4, dim: st.j !== undefined && !st.lines2.some((e) => e[0] === i) }); }
      if (st.floor && right(i)) { const f = st.floor[i], none = f === -Infinity, y = none ? bottom : Y(f), dim = st.j !== undefined && st.j !== i; g.line("fl" + i, X(i), Y(v), X(i), y, { c: "g3", w: 3, arrow: none, dim }); if (!none) g.line("ft" + i, X(i) - 10, y, X(i) + 10, y, { c: "g3", w: 4, dim }); }
    });
    (st.lines2 || []).forEach(([i, j]) => g.line(`p${i}-${j}`, X(i), Y(nums[i]), X(j), Y(nums[j]), { c: "g2", w: 2.5 }));
    nums.forEach((v, i) => {
      const now = st.j === i, mate = st.j !== undefined && st.lines2.some((e) => e[0] === i), spoil = st.spoil === i, ends = st.box?.includes(i);
      g.box("n" + i, X(i), Y(v), r * 2, r * 2, { t: v, size: Math.min(17, r * 2.4 / String(v).length + 2), bold: true, r, c: spoil || now ? "red" : mate || ends && st.good ? "g2" : ends ? "red" : left(i) ? "g1" : right(i) ? "g3" : "g0", fill: spoil || now || mate ? "solid" : "pane", on: ends || now, layer: 2, dim: (!live(i) || st.box && !ends && !spoil) && .4 });
    });
    const y = bottom + 20;
    if (st.cap) g.text("k0", W / 2 - (st.floor ? 10 : 0), y, ["cam: tới trần", "orange: up to the ceiling"], { a: st.floor ? "end" : "middle", size: side ? 14 : 13, c: "g1" });
    if (st.floor) g.text("k1", W / 2 + 10, y, ["tím: tới sàn", "purple: to the floor"], { a: "start", size: side ? 14 : 13, c: "g3" });
    if (!st.cap && st.lines2) g.text("k0", W / 2, y, ["đường xanh: một cặp được đếm", "green line: a pair that counts"], { size: 14, c: "g2" });
    g.text("floor", 0, y + 2, "");
  },
};
