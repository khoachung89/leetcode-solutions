const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4013, Count Subarrays With Even Odd Ratio II. Even numbers climb by b and odd numbers drop by a, so the ratio test becomes a path that ends no higher than it began, and each point counts the earlier points at its level or above. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a prefix sum and Fenwick tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 4, 6, 3], 3, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 1], 2, 1] },
    evens: { name: ["Toàn số chẵn", "Only even numbers"], input: [[2, 2, 2], 1, 1] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * 9)), 1 + Math.floor(Math.random() * 3), 1 + Math.floor(Math.random() * 3)];
  },
  code: [
    ["# số chẵn: +b, số lẻ: -a", "# even: +b, odd: -a"],
    "P = [0]",
    "for v in nums: P.append(P[-1] + (b if v % 2 == 0 else -a))",
    ["rank = thứ hạng của mỗi giá trị trong sorted(set(P))", "rank = position of each value in sorted(set(P))"],
    "for p in P:",
    ["    ans += seen - tree.sum(rank < rank[p])   # các điểm cũ >= p", "    ans += seen - tree.sum(rank < rank[p])   # earlier points >= p"],
    "    tree.add(rank[p]); seen += 1",
    "return ans",
  ],

  record([nums, a, b]) {
    const n = nums.length, steps = [], es = (x) => (x === 1 ? "" : "s"), N = (x) => x < 0 ? "−" + -x : "" + x, wt = nums.map((v) => v % 2 ? -a : b), P = [0]; for (const w of wt) P.push(P[P.length - 1] + w);
    const cell = (i, j) => { let e = 0; for (let t = i; t <= j; t++) e += nums[t] % 2 === 0; const o = j - i + 1 - e; return { e, o, ok: o > 0 && e * b <= a * o }; };
    const ge = P.map((p, j) => P.slice(0, j).map((_, i) => i).filter((i) => P[i] >= p)), answer = ge.reduce((s, x) => s + x.length, 0);
    if (n <= 200) { let c = 0; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) c += cell(i, j).ok; if (c !== answer) throw new Error("the path rule differs from testing every ratio"); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 50) steps.push({ part, title, text, ...extra }); }, chip = (v) => [{ c: "g2", t: [`Đã đếm: <strong>${v}</strong>`, `Counted: <strong>${v}</strong>`] }], total = n * (n + 1) / 2, vals = [...new Set(P)].sort((x, y) => x - y);
    let ex = null; for (let i = 0; i < n && !ex; i++) for (let j = Math.min(n - 1, i + 2); j > i; j--) if (cell(i, j).o && cell(i, j).e) { ex = [i, j]; break; } ex = ex || [0, n - 1]; const X = cell(...ex), seg = (i, j) => nums.slice(i, j + 1).join(", ");
    let grow = null; for (let i = 0; i < n && !grow; i++) for (let j = i; j < n - 1; j++) if (!cell(i, j).ok && cell(i, j + 1).ok) { grow = [i, j]; break; }

    push(0, ["Không quá nhiều số chẵn", "Not too many even numbers"], [`Đoạn (${seg(...ex)}) có ${X.e} số chẵn, ${X.o} số lẻ. ${X.o ? `Tỉ lệ chẵn trên lẻ là ${X.e}/${X.o}, phải <b>không vượt quá ${a}/${b}</b>: ${X.ok ? "<b>được đếm</b>" : "<b>không được</b>"}.` : "Không có số lẻ nào thì <b>không được đếm</b>."}`, `The part (${seg(...ex)}) has ${X.e} even and ${X.o} odd. ${X.o ? `The even to odd ratio is ${X.e}/${X.o}, and it must be <b>at most ${a}/${b}</b>: ${X.ok ? "it <b>counts</b>" : "it <b>does not count</b>"}.` : "With no odd number it <b>does not count</b>."}`], { hot: ex });
    push(0, ["Đếm trên mọi đoạn", "Count over all parts"], [`Mọi đoạn đều phải có ít nhất một số lẻ. Trong ${total} đoạn ở đây, <b>${answer}</b> đoạn được đếm.`, `Every part needs at least one odd number. Of the ${total} part${es(total)} here, <b>${answer}</b> ${answer === 1 ? "counts" : "count"}.`]);
    push(1, ["Cửa sổ trượt?", "A sliding window?"], grow ? [`Đoạn (${seg(...grow)}) không được, nhưng kéo dài thành (${seg(grow[0], grow[1] + 1)}) thì <b>lại được</b>. Hỏng rồi vẫn có thể tốt lại, nên không biết lúc nào thu cửa sổ.`, `The part (${seg(...grow)}) fails, yet the longer (${seg(grow[0], grow[1] + 1)}) <b>passes again</b>. Bad can turn good later, so we never know when to shrink the window.`] : ["Ở đây tình cờ không có đoạn nào hỏng rồi tốt lại. Nhưng nói chung thêm một số lẻ có thể <b>cứu</b> một đoạn đang hỏng, nên không biết lúc nào thu cửa sổ.", "Here no part happens to turn from bad to good. But in general one more odd number can <b>rescue</b> a bad part, so we never know when to shrink the window."], { hot: grow || undefined, bad: !!grow, plus: grow ? grow[1] + 1 : undefined });
    push(1, ["Thử từng đoạn?", "Test every part?"], ["Với 100.000 số có khoảng <b>5 tỉ</b> đoạn. Quá chậm.", "100,000 numbers make about <b>5 billion</b> parts. Too slow."]);
    push(2, ["Bỏ phân số, đổi thành điểm", "Drop the fraction, give points"], [`Chẵn/lẻ ≤ ${a}/${b} nghĩa là <b>${b} × chẵn − ${a} × lẻ ≤ 0</b>. Vậy mỗi số chẵn cho +${b}, mỗi số lẻ cho −${a}, và đoạn được đếm khi <b>tổng điểm không dương</b>. Đoạn toàn chẵn có tổng dương nên tự bị loại.`, `even/odd ≤ ${a}/${b} means <b>${b} × even − ${a} × odd ≤ 0</b>. So each even number gives +${b}, each odd one −${a}, and a part counts when its <b>points sum to zero or less</b>. All-even parts sum above zero, so they drop out by themselves.`], { w: true, lines: [0] });
    push(2, ["Đoạn được đếm là đoạn không đi lên", "A part counts when the path does not rise"], ["Cộng dồn điểm từ trái sang ta được một <b>đường đi</b>. Tổng điểm của một đoạn là độ cao cuối trừ độ cao đầu, nên cần <b>điểm đầu cao hơn hoặc bằng điểm cuối</b>.", "Adding points from the left draws a <b>path</b>. A part's sum is its end height minus its start height, so we need <b>the start at least as high as the end</b>."], { w: true, path: n, lines: [1, 2] });
    push(2, ["Sổ đếm theo độ cao", "A tally by height"], ["Độ cao có thể tới hàng trăm nghìn tỉ, nên chỉ dùng <b>thứ hạng</b> của các độ cao khác nhau. Mỗi độ cao một ô đếm; cây Fenwick cộng nhanh cả một dãy ô.", "Heights can reach hundreds of trillions, so use only the <b>ranks</b> of the different heights. Each height gets a counter, and a Fenwick tree adds up a run of counters fast."], { w: true, path: n, tally: vals.map(() => 0), lines: [3] });
    let got = 0; const tally = vals.map(() => 0);
    if (n <= 40) P.forEach((p, j) => { const c = ge[j].length; got += c; push(2, j ? [`Tới độ cao ${N(p)}: thêm ${c}`, `At height ${N(p)}: add ${c}`] : ["Bắt đầu ở độ cao 0", "Start at height 0"], j ? [c ? `Có <b>${c}</b> điểm cũ cao từ ${N(p)} trở lên. Mỗi điểm là chỗ bắt đầu của một đoạn được đếm.` : `Mọi điểm cũ đều thấp hơn ${N(p)}, nên không có đoạn nào kết thúc ở đây.`, c ? `<b>${c}</b> earlier point${c === 1 ? " is" : "s are"} at ${N(p)} or higher. Each one starts a part that counts.` : `Every earlier point is lower than ${N(p)}, so no part ending here counts.`] : ["Chưa có điểm nào phía trước. Ghi độ cao 0 vào sổ.", "No earlier points yet. Note height 0 in the tally."], { w: true, path: j, j, good: ge[j], tally: [...tally], calc: chip(got), lines: j ? [4, 5, 6] : [4, 6] }); tally[vals.indexOf(p)]++; });
    push(3, [`Có ${answer} đoạn`, `${answer} part${es(answer)}`], [`Cộng lại ở mọi điểm được <b>${answer}</b> trong ${total} đoạn.`, `Adding over all points gives <b>${answer}</b> of the ${total} part${es(total)}.`], { w: true, path: n, tally: [...tally], calc: chip(answer), lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp độ cao, rồi mỗi điểm hỏi và ghi sổ trong O(log n): tổng <b>O(n log n)</b>, bộ nhớ O(n). Nhớ dùng số nguyên 64 bit.", "Sort the heights, then each point asks and writes in O(log n): <b>O(n log n)</b> in total, O(n) memory. Remember 64-bit integers."], { w: true, path: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["Điều kiện về <b>tỉ lệ</b> thường đổi được thành <b>tổng điểm</b>: bên này cộng, bên kia trừ. Rồi tổng một đoạn thành so sánh hai độ cao.", "A condition on a <b>ratio</b> often becomes a <b>sum of points</b>: one side adds, the other subtracts. Then a part's sum becomes comparing two heights."], { w: true, path: n });
    return { nums, n, wt, P, vals, answer, steps };
  },

  draw(st, g, { nums, n, wt, P, vals }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 80 : 54, (W - 8) / (n + 1)), x0 = W / 2 - (n + 1) * c / 2, X = (i) => x0 + (i + .5) * c, N = (x) => x < 0 ? "−" + -x : "" + x, fs = (t, w, m) => Math.min(m, w * 1.6 / t.length), lo = Math.min(...P), hi = Math.max(...P), u = Math.min(34, 130 / Math.max(1, hi - lo)), Y = (v) => 92 + (hi - v) * u, r = Math.min(13, c * .34), base = 92 + 130 + 26;
    nums.forEach((v, i) => {
      const x = (X(i) + X(i + 1)) / 2, h = st.hot && i >= st.hot[0] && i <= st.hot[1], even = v % 2 === 0, off = st.path !== undefined && i >= st.path;
      g.box("v" + i, x, 20, c - 6, 32, { t: v, size: fs("" + v, c - 8, 17), bold: true, r: 7, c: even ? "g1" : "g4", fill: h ? "solid" : "tint", on: st.plus === i, dim: off || st.hot && !h && st.plus !== i ? .4 : 0 });
      if (st.w) g.text("w" + i, x, 48, (wt[i] > 0 ? "+" : "") + N(wt[i]), { size: fs(N(wt[i]) + "+", c - 6, 14), bold: true, c: even ? "g1" : "g4", dim: off && .4 });
    });
    if (!st.w && n <= 9) {
      const h = Math.min(30, 170 / n), l = X(0);
      for (let i = 0; i < n; i++) for (let j = i, e = 0; j < n; j++) { e += nums[j] % 2 === 0; const o = j - i + 1 - e, ok = P[j + 1] <= P[i], me = st.hot && (i === st.hot[0] && (j === st.hot[1] || j === st.plus)); g.box(`t${i}-${j}`, l + (j + .5) * c, 90 + (i + .5) * h, c - 6, h - 5, { t: `${e}/${o}`, size: Math.min(13, c * .3), r: 5, c: ok ? "g2" : "red", fill: ok ? "tint" : "pane", dash: !ok, on: me, dim: st.hot && !me && .3 }); }
      g.text("tc", W / 2, base + 60, ["ô: số chẵn / số lẻ, xanh lá: được đếm", "cell: even / odd, green: counts"], { size: side ? 14 : 13, c: "g2" });
    }
    if (st.path === undefined) { g.text("cap", W / 2, st.w ? 78 : 54, ["cam: số chẵn, xanh rêu: số lẻ", "orange: even, olive: odd"], { size: side ? 14 : 13, c: "soft" }); if (st.plus !== undefined) g.text("cap2", W / 2, 72, ["viền đậm: số thêm vào", "thick border: the added number"], { size: 13, c: "soft" }); }
    else {
      if (st.j > 0) { const y = Y(P[st.j]) + Math.min(r + 1, u * .5); g.box("zone", (x0 + X(st.j) - c / 2) / 2, (72 + y) / 2, X(st.j) - c / 2 - x0, y - 72, { c: "g2", fill: "tint", dash: true, r: 5, layer: 0 }); }
      for (let i = 0; i < st.path; i++) g.line("e" + i, X(i), Y(P[i]), X(i + 1), Y(P[i + 1]), { c: wt[i] > 0 ? "g1" : "g4", w: 2.5, layer: 1 });
      for (let i = 0; i <= st.path; i++) { const now = st.j === i, ok = st.good?.includes(i); g.box("p" + i, X(i), Y(P[i]), r * 2, r * 2, { t: N(P[i]), size: fs(N(P[i]), r * 1.7, 14), bold: true, r, layer: 2, c: now ? "g0" : ok ? "g2" : st.j > 0 ? "line" : "g0", fill: now || ok ? "solid" : "pane", on: now }); }
      if (st.tally) {
        const m = vals.length, b = Math.min(side ? 60 : 44, (W - 6) / m);
        vals.forEach((v, k) => { const x = W / 2 + (k - (m - 1) / 2) * b, hot = st.j > 0 && v >= P[st.j]; g.text("tv" + k, x, base + 8, N(v), { size: fs(N(v), b, 13), c: hot ? "g2" : "soft", bold: hot }); g.box("t" + k, x, base + 32, b - 5, 28, { t: st.tally[k], size: 15, bold: true, r: 5, c: hot ? "g2" : "line", fill: hot ? "tint" : "pane" }); });
        g.text("cap", W / 2, base + 60, ["sổ: mỗi độ cao đã gặp mấy lần", "tally: how often each height was seen"], { size: side ? 14 : 13, c: "soft" });
      }
    }
    g.text("floor", 0, base + 64, "");
  },
};
