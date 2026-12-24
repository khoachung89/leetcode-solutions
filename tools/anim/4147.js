const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4147, Sum of Subarray Extremum Ratios II. The array is cut in half, and for each left end the right ends fall into three blocks, depending on which half gives the maximum and which gives the minimum. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a divide and conquer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 5, 4, 6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2]] },
    up: { name: ["Tăng dần", "Rising"], input: [[1, 2, 3, 4, 5, 6]] },
  },
  random() {
    return [Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => 1 + Math.floor(Math.random() * 9))];
  },
  expected: (c) => Number(c.output.toFixed(3)),
  code: [
    "def solve(lo, hi):",
    "    mid = (lo + hi) // 2",
    "    solve(lo, mid); solve(mid + 1, hi)",
    ["    # RM, Rm: max và min dồn của nửa phải", "    # RM, Rm: running max and min of the right half"],
    ["    # PB, PM, PI: tổng dồn của RM/Rm, RM, 1/Rm", "    # PB, PM, PI: prefix sums of RM/Rm, RM, 1/Rm"],
    "    for l in range(mid, lo - 1, -1):",
    "        LM, Lm = max(LM, nums[l]), min(Lm, nums[l])",
    "        while p1 < m and RM[p1] <= LM: p1 += 1",
    "        while p2 < m and Rm[p2] >= Lm: p2 += 1",
    "        a, b = min(p1, p2), max(p1, p2)",
    ["        total += a * LM / Lm             # cả hai ở trái", "        total += a * LM / Lm             # both on the left"],
    ["        total += PB[m] - PB[b]           # cả hai ở phải", "        total += PB[m] - PB[b]           # both on the right"],
    "        if p1 < p2: total += (PM[b] - PM[a]) / Lm",
    "        else:       total += LM * (PI[b] - PI[a])",
  ],

  record([nums]) {
    const n = nums.length, steps = [], s = (x) => (x === 1 ? "" : "s"), count = n * (n + 1) / 2;
    const num = (x) => { const w = String(Number(x.toFixed(2))); return [w.replace(".", ","), w]; }, near = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-9 ? "=" : "≈");
    let slow = 0, far = [0, 0];
    for (let l = 0; l < n; l++) for (let r = l, mx = 0, mn = Infinity; r < n; r++) { mx = Math.max(mx, nums[r]); mn = Math.min(mn, nums[r]); slow += mx / mn; if (!far[2] || mx / mn > far[2]) far = [l, r, mx / mn, mx, mn]; }
    let total = n;
    const sum = () => ({ c: "g0", t: [`Tổng ${near(total)} <strong>${num(total)[0]}</strong>`, `Total ${near(total)} <strong>${num(total)[1]}</strong>`] });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Max chia min, giữ cả phần lẻ", "Max divided by min, fraction kept"], [`Lấy một đoạn liền nhau, chia số lớn nhất cho số nhỏ nhất. Đoạn được khoanh cho ${far[3]} / ${far[4]} ${near(far[2])} <b>${num(far[2])[0]}</b>.`, `Take neighbouring numbers and divide the largest by the smallest. The framed ones give ${far[3]} / ${far[4]} ${near(far[2])} <b>${num(far[2])[1]}</b>.`], { win: [far[0], far[1]] });
    push(0, ["Cộng thương của mọi đoạn", "Add this up over every subarray"], [`Mảng có ${count} đoạn. Tổng các thương là ${near(slow) === "=" ? "" : "khoảng "}<b>${num(slow)[0]}</b>. Đó là số cần tìm.`, `The array has ${count} subarray${s(count)}. The quotients add up to ${near(slow) === "=" ? "" : "about "}<b>${num(slow)[1]}</b>. That is what we want.`]);
    push(1, ["Thử từng đoạn thì quá nhiều", "Too many subarrays to try"], ["Mảng có thể dài 50.000 số, tức hơn <b>1,2 tỉ</b> đoạn. Phải tính <b>nhiều đoạn cùng lúc</b>.", "The array can hold 50,000 numbers, more than <b>1.2 billion</b> subarrays. We must handle <b>many at once</b>."]);
    push(1, ["Max và min đổi độc lập với nhau", "Max and min change on their own"], ["Biết max của một đoạn vẫn chưa biết min của nó, mà phép chia thì cần cả hai. Neo vào riêng max hay riêng min đều <b>chưa đủ</b>.", "Knowing the max of a subarray does not tell its min, and the division needs both. Fixing only the max or only the min is <b>not enough</b>."], { win: [far[0], far[1]] });
    push(2, ["Chia đôi mảng", "Cut the array in half"], [`Mọi đoạn hoặc nằm gọn trong một nửa, hoặc <b>vắt qua chỗ cắt</b>. Chỉ cần tính loại vắt qua, rồi làm lại với từng nửa. ${n} đoạn chỉ gồm một số cho thương 1: cộng sẵn ${n}.`, `Every subarray sits inside one half or <b>crosses the cut</b>. We only count the crossing ones, then repeat inside each half. The ${n} single number${s(n)} give 1 each: start with ${n}.`], { cut: [0, (n - 1) >> 1, n - 1], calc: [sum()], lines: [0, 1, 2] });

    const todo = [[0, n - 1]];
    while (todo.length) {
      const [lo, hi] = todo.pop();
      if (lo >= hi) continue;
      const mid = (lo + hi) >> 1, m = hi - mid, RM = [], Rm = [], cut = [lo, mid, hi], first = hi - lo === n - 1, was = total;
      todo.push([lo, mid], [mid + 1, hi]);
      for (let r = mid + 1, mx = 0, mn = Infinity; r <= hi; r++) { mx = Math.max(mx, nums[r]); mn = Math.min(mn, nums[r]); RM.push(mx); Rm.push(mn); }
      if (first) push(2, ["Max và min dồn của nửa phải", "Running max and min of the right half"], ["Từ chỗ cắt đi sang phải, ghi lại max và min tính tới mỗi cột. <b>Max chỉ tăng, min chỉ giảm.</b>", "Walk right from the cut and note the max and min so far under each column. <b>The max only grows, the min only shrinks.</b>"], { cut, RM, Rm, calc: [sum()], lines: [3, 4] });
      let LM = 0, Lm = Infinity, p1 = 0, p2 = 0;
      for (let l = mid; l >= lo; l--) {
        LM = Math.max(LM, nums[l]); Lm = Math.min(Lm, nums[l]);
        while (p1 < m && RM[p1] <= LM) p1++;
        while (p2 < m && Rm[p2] >= Lm) p2++;
        const a = Math.min(p1, p2), b = Math.max(p1, p2), one = a * LM / Lm, calc = [];
        let two = 0, three = 0;
        for (let q = a; q < b; q++) two += p1 < p2 ? RM[q] / Lm : LM / Rm[q];
        for (let q = b; q < m; q++) three += RM[q] / Rm[q];
        total += one + two + three;
        if (!first) continue;
        if (a) calc.push({ c: "g1", t: `${a} × ${LM}/${Lm}` });
        if (b > a) calc.push({ c: "g3", t: p1 < p2 ? `(${RM.slice(a, b).join(" + ")}) / ${Lm}` : `${LM} × (${Rm.slice(a, b).map((x) => "1/" + x).join(" + ")})` });
        if (m > b) calc.push({ c: "g2", t: RM.slice(b).map((x, q) => `${x}/${Rm[b + q]}`).join(" + ") });
        const vi = [a && `${a} đoạn có <b>cả max lẫn min ở bên trái</b>`, b > a && `${b - a} đoạn ${p1 < p2 ? "lấy <b>max bên phải, min bên trái</b>" : "lấy <b>max bên trái, min bên phải</b>"}`, m > b && `${m - b} đoạn có <b>cả hai ở bên phải</b>`].filter(Boolean);
        const en = [a && `${a} ha${a === 1 ? "s" : "ve"} <b>both max and min on the left</b>`, b > a && `${b - a} take${b - a === 1 ? "s" : ""} ${p1 < p2 ? "<b>the max from the right, the min from the left</b>" : "<b>the max from the left, the min from the right</b>"}`, m > b && `${m - b} ha${m - b === 1 ? "s" : "ve"} <b>both on the right</b>`].filter(Boolean);
        push(2, [`Đầu trái ở số ${nums[l]}`, `Left end at ${nums[l]}`], [`Phần trái có max ${LM}, min ${Lm}. Trong ${m} đoạn bắt đầu ở đây: ${vi.join("; ")}.${l === lo && l < mid ? " Ranh giới giữa các khối chỉ tiến, không lùi." : ""}`, `The left part has max ${LM} and min ${Lm}. Of the ${m} subarray${s(m)} starting here, ${en.join("; ")}.${l === lo && l < mid ? " The borders between blocks only move forward." : ""}`], { cut, RM, Rm, l, LM, Lm, a, b, p1, p2, calc: [sum(), ...calc], lines: [5, 6, 7, 8, 9, ...(a ? [10] : []), ...(m > b ? [11] : []), ...(b > a ? [p1 < p2 ? 12 : 13] : [])] });
      }
      if (!first) push(2, [`Làm lại với ${nums.slice(lo, hi + 1).join(", ")}`, `Repeat inside ${nums.slice(lo, hi + 1).join(", ")}`], [`Cắt ${hi - lo + 1} số này làm đôi rồi làm y như trên. Các đoạn vắt qua chỗ cắt mới góp thêm ${near(total - was) === "=" ? "" : "khoảng "}<b>${num(total - was)[0]}</b>.`, `Cut these ${hi - lo + 1} numbers in half and do exactly the same. The subarrays crossing the new cut add ${near(total - was) === "=" ? "" : "about "}<b>${num(total - was)[1]}</b>.`], { cut, calc: [sum()], lines: [1, 2] });
    }
    if (Math.abs(total - slow) > 1e-6 * slow) throw new Error("divide and conquer differs from brute force");

    push(3, [`Tổng ${near(slow)} ${num(slow)[0]}`, `Total ${near(slow)} ${num(slow)[1]}`], ["Mỗi đoạn dài từ hai số trở lên vắt qua <b>đúng một</b> chỗ cắt, nên không sót và không đếm trùng.", "Every subarray of two or more numbers crosses <b>exactly one</b> cut, so nothing is missed or counted twice."], { calc: [sum()] });
    push(3, ["Chi phí", "Cost"], ["Mỗi tầng chia đôi chỉ đi qua mảng vài lượt, có log n tầng: thời gian <b>O(n log n)</b>, bộ nhớ <b>O(n)</b>.", "Each level of cutting walks over the array a few times and there are log n levels: <b>O(n log n)</b> time and <b>O(n)</b> memory."], { calc: [sum()] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần <b>cả max lẫn min</b> của mọi đoạn thì nghĩ tới chia đôi. Với một đầu trái cố định, bên phải chỉ còn <b>ba khối</b>, mỗi khối là một tổng dồn.", "When you need <b>both the max and the min</b> of every subarray, think of cutting in half. For a fixed left end the right side has only <b>three blocks</b>, each one a prefix sum."], { calc: [sum()] });
    return { nums, n, big: Math.max(...nums), answer: Number(total.toFixed(3)), steps };
  },

  draw(st, g, { nums, n, big }) {
    const { W } = g, side = W >= 640, lab = side ? 84 : 36, pitch = Math.min(side ? 96 : 58, (W - lab - 6) / n), x0 = (W - pitch * n - lab) / 2 + lab, X = (i) => x0 + (i + .5) * pitch, H = side ? 160 : 120, base = 14 + H, bw = pitch * .58;
    const [lo, mid, hi] = st.cut || [], inside = (i) => st.cut ? i >= lo && i <= hi : !st.win || i >= st.win[0] && i <= st.win[1];
    if (st.win) g.box("win", (X(st.win[0]) + X(st.win[1])) / 2, 8 + (H + 34) / 2, (st.win[1] - st.win[0] + 1) * pitch - 4, H + 38, { layer: 0, c: "g3", fill: "none", edge: 2, r: 10 });
    nums.forEach((v, i) => {
      const h = v / big * H, c = !st.cut ? "g0" : i <= mid ? "g1" : "g2", used = st.l === undefined || i >= st.l;
      g.box("bar" + i, X(i), base - h / 2, bw, h, { c, fill: st.l === i ? "solid" : "tint", edge: 1.5, r: 5, dim: !inside(i) || !used });
      g.text("v" + i, X(i), base + 15, v, { size: side ? 20 : 17, bold: st.l === i, c: st.l === i ? "g1" : "ink", dim: !inside(i) || !used });
    });
    if (st.cut) g.line("cut", X(mid) + pitch / 2, 6, X(mid) + pitch / 2, base + 24, { c: "red", w: 2.5, dash: true });
    const rh = side ? 36 : 32, y1 = base + 52, y2 = y1 + rh, y3 = y2 + rh + 6, ch = rh - 6;
    if (st.RM) {
      const live = st.l !== undefined, m = hi - mid;
      g.text("tm", x0 - 8, y1, "max", { a: "end", size: 14 });
      g.text("tn", x0 - 8, y2, "min", { a: "end", size: 14 });
      for (let q = 0; q < m; q++) {
        const x = X(mid + 1 + q), a = live && st.RM[q] <= st.LM, b = live && st.Rm[q] >= st.Lm;
        g.box("x" + q, x, y1, pitch - 8, ch, { t: st.RM[q], size: 17, c: a ? "line" : "g2", fill: a ? "none" : "tint", dash: a, dim: a && .6 });
        g.box("n" + q, x, y2, pitch - 8, ch, { t: st.Rm[q], size: 17, c: b ? "line" : "g2", fill: b ? "none" : "tint", dash: b, dim: b && .6 });
        if (live) g.box("r" + q, x, y3, pitch - 8, ch, { t: `${a ? st.LM : st.RM[q]}/${b ? st.Lm : st.Rm[q]}`, size: 17, bold: true, c: a && b ? "g1" : a || b ? "g3" : "g2", fill: "tint", edge: 2 });
      }
      if (live) {
        const x = (X(st.l) + X(mid)) / 2, w = (mid - st.l + 1) * pitch - 8;
        g.box("LM", x, y1, w, ch, { t: st.LM, size: 17, c: "g1", fill: "tint" });
        g.box("Lm", x, y2, w, ch, { t: st.Lm, size: 17, c: "g1", fill: "tint" });
        g.text("tr", Math.min(X(mid) + pitch / 2 - 8, X(mid) + pitch / 2 - 8), y3, side ? ["max / min của từng đoạn", "max / min of each subarray"] : "max/min", { a: "end", size: 14 });
      }
    }
    const y4 = y3 + rh + 6, lw = Math.min(170, W / 3);
    if (st.l !== undefined) [[["cả hai ở trái", "both left"], "g1"], [["mỗi bên một", "one each"], "g3"], [["cả hai ở phải", "both right"], "g2"]].forEach(([words, c], k) => g.text("leg" + k, W / 2 + (k - 1) * lw, y4, words, { size: 14, c, bold: true }));
    g.text("floor", 0, y4, "");
  },
};
