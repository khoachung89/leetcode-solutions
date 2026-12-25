const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 441, Arranging Coins. A staircase of k rows needs k times k plus 1 over 2 coins, and binary search finds the largest k that fits. Viewers play, pause, step or scrub, switch language, change speed and try random coin counts. It reads like a triangular number visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8] },
    exact: { name: ["Vừa khít", "An exact fit"], input: [15] },
    big: { name: ["Số rất lớn", "A huge number"], input: [2147483647] },
  },
  random() { return [1 + Math.floor(Math.random() * 28)]; },
  code: [
    "lo, hi = 0, n",
    "while lo < hi:",
    "    mid = (lo + hi + 1) // 2",
    "    if mid * (mid + 1) // 2 <= n:",
    "        lo = mid",
    "    else:",
    "        hi = mid - 1",
    "return lo",
  ],

  record([n]) {
    let plain = 0;
    for (let left = n; left > plain; ) left -= ++plain;
    const steps = [], vn = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), us = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), need = (k) => k * (k + 1) / 2, push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), rest = n - need(plain);

    push(0, [`Xếp ${vn(n)} đồng xu thành bậc thang`, `Arrange ${us(n)} coins into stairs`], ["Hàng 1 có 1 xu, hàng 2 có 2 xu, và cứ thế. Có bao nhiêu <b>hàng đầy đủ</b>?", "Row 1 has 1 coin, row 2 has 2, and so on. How many <b>complete rows</b> are there?"], { stairs: 0 });
    push(0, [`Ở đây là ${vn(plain)} hàng`, `Here it is ${us(plain)} row${plain === 1 ? "" : "s"}`], rest ? [`Còn dư <b>${vn(rest)}</b> xu, không đủ cho hàng ${vn(plain + 1)}.`, `<b>${us(rest)}</b> coin${rest === 1 ? " is" : "s are"} left, not enough for row ${us(plain + 1)}.`] : ["Vừa hết, không dư xu nào.", "They fit exactly, with none left over."], { stairs: plain });
    push(1, ["Xếp từng hàng một?", "Build row by row?"], ["Đúng, nhưng tốn <b>O(√n)</b> bước: với 2 tỉ xu là hơn 65.000 hàng.", "It works, but takes <b>O(√n)</b> steps: over 65,000 rows for 2 billion coins."], { stairs: plain });
    push(1, ["k hàng cần k(k + 1) / 2 xu", "k rows take k(k + 1) / 2 coins"], ["Hai bậc thang ghép lại thành hình chữ nhật k × (k + 1). Càng nhiều hàng càng tốn xu, nên <b>tìm nhị phân theo k</b>.", "Two staircases make a k × (k + 1) rectangle. More rows always cost more, so <b>binary search on k</b>."], { stairs: plain });

    let lo = 0, hi = n;
    push(2, [`Tìm k trong 0..${vn(n)}`, `Look for k in 0..${us(n)}`], ["Đáp án là k <b>lớn nhất</b> còn đủ xu.", "The answer is the <b>largest</b> k that we can afford."], { lo, hi, lines: [0] });
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2), cost = need(mid), ok = cost <= n;
      const huge = mid > 1e5;
      if (ok) lo = mid; else hi = mid - 1;
      push(2, [`Thử ${vn(mid)} hàng: ${ok ? "đủ" : "thiếu xu"}`, `Try ${us(mid)} row${mid === 1 ? "" : "s"}: ${ok ? "enough" : "too few coins"}`], ok ? [`Cần <b>${vn(cost)}</b> xu. Giữ ${vn(mid)}, thử <b>nhiều hơn</b>.`, `It takes <b>${us(cost)}</b>. Keep ${us(mid)}, try <b>more</b>.`] : [huge ? "Cần nhiều hơn số xu ta có rất xa. Thử <b>ít hơn</b>." : `Cần <b>${vn(cost)}</b> xu, chỉ có ${vn(n)}. Thử <b>ít hơn</b>.`, huge ? "That takes far more coins than we have. Try <b>fewer</b>." : `It takes <b>${us(cost)}</b>, we have ${us(n)}. Try <b>fewer</b>.`], { lo, hi, mid, ok, lines: ok ? [1, 2, 3, 4] : [1, 2, 3, 5, 6] });
    }
    // The huge sample would take over 30 rounds; show the first three and the last five.
    const walk = steps.filter((x) => x.mid !== undefined);
    if (walk.length > 12) {
      const at = steps.indexOf(walk[3]), gone = walk.length - 8, to = walk[3 + gone - 1];
      steps.splice(at, gone, { ...to, mid: undefined, ok: undefined, title: [`${gone} lần thử nữa`, `${gone} more tries`], text: [`Mỗi lần bỏ một nửa. Còn lại <b>${vn(to.lo)}..${vn(to.hi)}</b>.`, `Each one drops half. What is left: <b>${us(to.lo)}..${us(to.hi)}</b>.`], lines: [1, 2, 3, 4, 5, 6] });
    }
    if (lo !== plain) throw new Error("recorded run differs from building rows");

    push(3, ["Xong", "Done"], [`lo và hi gặp nhau. Trả về <b>${vn(lo)}</b>.`, `lo and hi have met. Return <b>${us(lo)}</b>.`], { stairs: lo, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần thử bỏ một nửa: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "Each try drops half: <b>O(log n)</b> time, <b>O(1)</b> memory."], { stairs: lo });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm giá trị <b>lớn nhất còn đúng</b> thì mid phải <b>làm tròn lên</b>. Làm tròn xuống sẽ kẹt mãi khi lo và hi kề nhau.", "To find the <b>largest value that works</b>, mid must <b>round up</b>. Rounding down gets stuck when lo and hi are neighbours."], { stairs: lo });
    return { n, need, vn, us, answer: lo, steps };
  },

  draw(st, g, { n, need, vn, us, answer }) {
    const { W } = g, small = n <= 28, low = small ? 250 : 150, tries = st.mid !== undefined, k = tries ? st.mid : st.stairs !== undefined ? st.stairs : st.lo;
    if (small) {
      // Rows of the staircase being tried; coins we do not have are dashed red.
      const rows = 7, p = Math.min(30, (W - 20) / 9), left = W / 2 - 3.5 * p, y0 = 18, put = Math.min(n, 28);
      for (let r = 1, c = 0; r <= rows; r++) for (let j = 0; j < r; j++, c++) {
        const have = c < put, inside = r <= k, full = inside && need(r) <= n, tone = have ? tries && inside ? st.ok ? "g2" : "g1" : inside || full ? "g2" : st.stairs === 0 || !inside ? "g1" : "g1" : "red";
        if (have || tries && inside) g.box("c" + c, left + j * p + p / 2, y0 + (r - 1) * p, p - 4, p - 4, { t: "", c: tone, r: p / 2, fill: have ? "tint" : "none", dash: !have, dim: have && st.part !== 0 && !inside && .45 });
      }
      if (tries && st.mid > rows) g.text("more", W / 2, y0 + rows * p + 4, [`… cần tới hàng ${st.mid}`, `… down to row ${st.mid}`], { size: 15, c: "red" });
    } else {
      const lines = tries ? [`${vn(st.mid)} hàng: ${st.ok ? "đủ" : "thiếu"}`, `${us(st.mid)} rows: ${st.ok ? "enough" : "too many"}`] : st.stairs ? [`${vn(st.stairs)} hàng đầy đủ`, `${us(st.stairs)} complete rows`] : [`${vn(n)} xu`, `${us(n)} coins`];
      g.box("sum", W / 2, 60, Math.min(420, W - 20), 70, { t: lines, size: W < 500 ? 19 : 25, c: tries ? st.ok ? "g2" : "red" : st.stairs ? "g2" : "g1", fill: "tint" });
    }
    if (st.lo !== undefined) [["lo", st.lo, "g0"], ["hi", st.hi, "g1"]].forEach(([name, v, col], i) => { const w = Math.min(190, W / 2 - 10); g.box(name, W / 2 + (i - .5) * (w + 8), low + 14, w, 42, { t: [`${name} = ${vn(v)}`, `${name} = ${us(v)}`], size: Math.min(20, w / 9.5), c: col }); });
    g.text("floor", 0, low + 44, "");
  },
};
