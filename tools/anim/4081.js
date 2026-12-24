const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4081, Prime Subset Selection II. A table counts the fewest primes for every sum, filled from the last prime back, so the answer can be read from the smallest prime forward. Viewers play, pause, step or scrub, switch language, change speed and try random limits. It reads like a knapsack table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [11, 12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [15, 18] },
    all: { name: ["Lấy hết", "Take them all"], input: [7, 20] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n);
    return [[5, 7, 11, 13][R(4)], 5 + R(12)];
  },
  code: [
    "f[m][0] = 0",
    ["for i in range(m - 1, -1, -1):        # từ số cuối về", "for i in range(m - 1, -1, -1):        # from the last prime"],
    "    for t in range(s + 1):",
    ["        f[i][t] = min(f[i+1][t],               # bỏ p", "        f[i][t] = min(f[i+1][t],               # skip p"],
    ["                      f[i+1][t - p] + 1)       # lấy p", "                      f[i+1][t - p] + 1)       # take p"],
    "rem = largest t with f[0][t] < inf",
    "need = f[0][rem]",
    ["while need > 0:                       # đọc lại đáp án", "while need > 0:                       # read the answer"],
    "    while f[i+1][rem - primes[i]] != need - 1: i += 1",
    "    take primes[i]; rem -= primes[i]; need -= 1; i += 1",
  ],

  record([n, s]) {
    const primes = [], steps = [], INF = Infinity, es = (x) => (x === 1 ? "" : "s");
    for (let p = 2; p <= n; p++) if (primes.every((q) => p % q)) primes.push(p);
    const m = primes.length, f = Array.from({ length: m + 1 }, () => Array(s + 1).fill(INF)), small = m <= 9 && s <= 24, name = (list) => list.length > 8 ? `${list.slice(0, 4).join(", ")}, …` : list.join(", ");
    f[m][0] = 0;
    for (let i = m - 1; i >= 0; i--) for (let t = 0; t <= s; t++) f[i][t] = Math.min(f[i + 1][t], t >= primes[i] ? f[i + 1][t - primes[i]] + 1 : INF);
    let best = s;
    while (best > 0 && f[0][best] === INF) best--;
    const answer = [], look = [];
    if (best > 0) for (let need = f[0][best], rem = best, i = 0; need > 0; i++) { const p = primes[i], left = p <= rem ? f[i + 1][rem - p] : INF, ok = left === need - 1; look.push({ i, p, rem, need, left, ok }); if (ok) { answer.push(p); rem -= p; need--; } }
    if (m <= 10) {
      let top = null;
      for (let k = 1; k < 1 << m; k++) { const list = primes.filter((_, i) => k >> i & 1), sum = list.reduce((a, b) => a + b, 0); if (sum > s) continue; const worse = top && (sum < top.sum || sum === top.sum && (list.length > top.list.length || list.length === top.list.length && list.findIndex((x, i) => x !== top.list[i]) >= 0 && list.find((x, i) => x !== top.list[i]) > top.list.find((x, i) => x !== list[i]))); if (!worse) top = { sum, list }; }
      if (JSON.stringify(top?.list || []) !== JSON.stringify(answer)) throw new Error("the table differs from trying every subset");
    }
    const push = (part, title, text, extra = {}) => { if (small || part !== 2 || steps.length < 12) steps.push({ part, title, text, from: m + 1, ...extra }); }, plus = answer.length > 8 ? `${best}` : answer.join(" + "), done = { from: m + 1, taken: answer };

    push(0, ["Chọn số nguyên tố, tổng sát s nhất", "Pick primes, sum as close to s"], m ? [`Mỗi số nguyên tố tới ${n} dùng nhiều nhất một lần: ${name(primes)}. Tổng càng lớn càng tốt nhưng <b>không vượt ${s}</b>.`, `Each prime up to ${n} may be used once: ${name(primes)}. The sum should be as large as possible but <b>not above ${s}</b>.`] : [`Không có số nguyên tố nào tới ${n}, nên chẳng chọn được gì.`, `There is no prime up to ${n}, so nothing can be picked.`], {});
    push(0, ["Hòa thì ít số hơn, rồi nhỏ hơn", "Ties: fewer, then smaller"], answer.length ? [`Cùng tổng thì lấy nhóm <b>ít số hơn</b>. Vẫn hòa thì so từng số từ trái sang, lấy nhóm <b>nhỏ hơn</b>. Ở đây là ${name(answer)}, tổng ${best}.`, `For equal sums take the group with <b>fewer primes</b>. Still tied: compare from the left and take the <b>smaller</b>. Here that is ${name(answer)}, sum ${best}.`] : ["Không chọn được số nào thì trả về danh sách rỗng, như ở đây.", "If nothing can be picked, the answer is an empty list, as here."], done);
    let rest = s; const greedy = [...primes].reverse().filter((p) => p <= rest && (rest -= p, true)).reverse(), gs = greedy.reduce((a, b) => a + b, 0);
    push(1, ["Cứ lấy số lớn nhất còn vừa?", "Take the largest that still fits?"], gs < best ? [`Lấy từ lớn xuống được ${greedy.length > 1 ? greedy.join(" + ") + " = " : ""}<b>${gs}</b> rồi bí. Trong khi ${plus} = <b>${best}</b>.`, `Going from the largest gives ${greedy.length > 1 ? greedy.join(" + ") + " = " : ""}<b>${gs}</b> and then we are stuck. But ${plus} = <b>${best}</b>.`] : [`Ở đây lấy từ lớn xuống cũng tới được ${gs}. Nhưng với số nguyên tố tới 11 và s = 12, nó lấy 11 rồi bí, trong khi 5 + 7 = <b>12</b>.`, `Here going from the largest also gets to ${gs}. But with primes up to 11 and s = 12 it takes 11 and is stuck, while 5 + 7 = <b>12</b>.`], { taken: greedy, wrong: gs < best });
    push(1, ["Thử mọi nhóm?", "Try every group?"], ["Tới 1000 có 168 số nguyên tố, tức 2 mũ 168 nhóm: một con số <b>51 chữ số</b>.", "Up to 1000 there are 168 primes, so 2 to the power 168 groups: a number with <b>51 digits</b>."]);
    push(2, ["Bảng: ít số nhất cho từng tổng", "A table: fewest primes per sum"], ["Mỗi cột là một tổng. Mỗi hàng chỉ được dùng các số <b>từ hàng đó trở xuống</b>. Trong ô ghi <b>cần ít nhất mấy số</b>, để trống nếu không tạo được. Hàng cuối chưa dùng số nào: tổng 0 cần 0 số.", "Each column is a sum. Each row may only use the primes <b>from that row down</b>. The box says <b>how few primes are needed</b>, empty if impossible. The last row uses none: sum 0 needs 0 primes."], { from: m, lines: [0] });
    if (small) for (let i = m - 1; i >= 0; i--) {
      const p = primes[i], gain = []; for (let t = p; t <= s; t++) if (f[i + 1][t - p] + 1 < f[i + 1][t]) gain.push(t);
      const t = gain.find((x) => x > p) ?? gain[gain.length - 1];
      push(2, [`Thêm số ${p}`, `Add the prime ${p}`], gain.length ? [`Mỗi ô: chép ô ngay dưới, hoặc lấy ${p} rồi nhìn ô dưới lùi ${p} cột, cộng 1. Ví dụ tổng ${t}: ${t} − ${p} = ${t - p} cần ${f[i + 1][t - p]}, nên thành <b>${f[i][t]}</b>.`, `Each box copies the one below, or takes ${p}: look ${p} columns left in the row below and add 1. For sum ${t}: ${t} − ${p} = ${t - p} needs ${f[i + 1][t - p]}, so it becomes <b>${f[i][t]}</b>.`] : [`Lấy ${p} không làm ô nào tốt hơn${p > s ? `, vì ${p} đã vượt ${s}` : ""}. Chép nguyên hàng dưới.`, `Taking ${p} improves nothing${p > s ? `, since ${p} is above ${s}` : ""}. Copy the row below.`], { from: i, row: i, gain, arrow: gain.length ? [i, t, p] : null, lines: [1, 2, 3, 4] });
    }
    if (!best) push(2, ["Không tổng nào tạo được", "No sum can be made"], ["Hàng trên cùng chỉ có tổng 0. Trả về danh sách rỗng.", "The top row only has sum 0. Return an empty list."], { from: 0, lines: [5] });
    else {
      push(2, [`Tổng lớn nhất tạo được: ${best}`, `Largest sum possible: ${best}`], [`Hàng trên cùng dùng được mọi số. Đi từ phải sang, ô đầu tiên có số là tổng <b>${best}</b>, cần ít nhất <b>${f[0][best]}</b> số.`, `The top row may use every prime. From the right, the first filled box is the sum <b>${best}</b>, which needs <b>${f[0][best]}</b> prime${es(f[0][best])}.`], { from: 0, spot: [0, best], lines: [5, 6] });
      const got = [];
      if (small) for (const e of look) {
        const before = [...got]; if (e.ok) got.push(e.p);
        push(2, e.ok ? [`Lấy ${e.p}`, `Take ${e.p}`] : [`Bỏ qua ${e.p}`, `Skip ${e.p}`], e.ok ? [`Còn cần ${e.need} số cho tổng ${e.rem}. Lấy ${e.p} thì còn tổng ${e.rem - e.p}, ô đó ghi <b>${e.left}</b>, vừa đúng ${e.need} − 1. Số nhỏ nhất làm được thì lấy ngay.`, `We need ${e.need} for the sum ${e.rem}. After ${e.p} the sum ${e.rem - e.p} is left, and that box says <b>${e.left}</b>, exactly ${e.need} − 1. Take the smallest prime that works.`] : e.p > e.rem ? [`${e.p} lớn hơn ${e.rem} nên không lấy được.`, `${e.p} is above ${e.rem}, so it cannot be used.`] : [`Lấy ${e.p} thì còn tổng ${e.rem - e.p}, mà ô đó ${e.left === INF ? "<b>trống</b>" : `cần <b>${e.left}</b> số`}, không phải ${e.need - 1}. Thử số lớn hơn.`, `After ${e.p} the sum ${e.rem - e.p} is left, but that box ${e.left === INF ? "is <b>empty</b>" : `needs <b>${e.left}</b>`}, not ${e.need - 1}. Try a larger one.`], { from: 0, spot: [e.i, e.rem], probe: e.p <= e.rem ? [e.i + 1, e.rem - e.p, e.ok] : null, taken: [...got], lines: e.ok ? [7, 8, 9] : [7, 8] });
      }
    }
    push(3, answer.length ? [`Kết quả: ${name(answer)}`, `Result: ${name(answer)}`] : ["Kết quả: rỗng", "Result: empty"], answer.length ? [`${plus} = <b>${best}</b>, dùng ${answer.length} số.`, `${plus} = <b>${best}</b>, using ${answer.length} prime${es(answer.length)}.`] : ["Không có nhóm nào hợp lệ.", "No group is possible."], done);
    push(3, ["Chi phí", "Cost"], ["Bảng có (số nguyên tố) × (s + 1) ô, mỗi ô một phép so: khoảng 168 × 1000 bước. Thời gian và bộ nhớ <b>O(π(n)·s)</b>.", "The table has (number of primes) × (s + 1) boxes, one comparison each: about 168 × 1000 steps. Time and memory are <b>O(π(n)·s)</b>."], done);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần đáp án <b>nhỏ nhất theo thứ tự từ trái sang</b> thì điền bảng từ cuối về. Khi đọc lại từ đầu, ở mỗi bước cứ lấy số nhỏ nhất mà phần còn lại vẫn xong kịp.", "When the answer must be <b>smallest from left to right</b>, fill the table from the end. Then read from the front, each time taking the smallest item that still lets the rest finish."], done);
    return { n, s, m, primes, f: small ? f : [], answer, steps };
  },

  draw(st, g, { s, m, primes, f }) {
    const { W } = g, side = W >= 640, pw = Math.min(side ? 62 : 46, (W - 6) / Math.max(1, m)), y0 = 24;
    primes.forEach((p, i) => { const on = st.taken?.includes(p); g.box("p" + p, W / 2 + (i - (m - 1) / 2) * pw, y0, pw - 8, 34, { t: p, size: 18, c: on ? (st.wrong ? "red" : "g2") : "line", fill: on ? "solid" : "pane", on, dim: st.taken && !on && .5 }); });
    if (!m) g.text("none", W / 2, y0, ["không có số nguyên tố nào", "no primes"], { size: 15 });
    const lab = side ? 60 : 30, c = Math.min(side ? 44 : 34, (W - lab - 2) / (s + 1)), h = Math.min(side ? 32 : 28, Math.max(24, c)), x0 = W / 2 - ((s + 1) * c + lab) / 2 + lab, X = (t) => x0 + (t + .5) * c, y1 = 74, Y = (i) => y1 + 24 + i * h, size = Math.max(11.5, Math.min(16, c * .55)), gap = c > 24 ? 4 : 2;
    if (st.from <= m) {
      for (let t = 0; t <= s; t++) g.text("t" + t, X(t), y1, t, { size: Math.min(13, Math.max(11, c * .62)), bold: st.spot?.[1] === t, c: st.spot?.[1] === t ? "red" : "soft" });
      for (let i = st.from; i <= m; i++) {
        g.text("r" + i, x0 - 5, Y(i), i < m ? primes[i] : "–", { a: "end", size: side ? 16 : 14, bold: st.row === i || st.spot?.[0] === i, c: st.row === i || st.spot?.[0] === i ? "red" : "ink" });
        for (let t = 0; t <= s; t++) {
          const v = f[i][t], gain = st.row === i && st.gain.includes(t), spot = st.spot?.[0] === i && st.spot[1] === t, probe = st.probe?.[0] === i && st.probe[1] === t;
          g.box(`c${i}-${t}`, X(t), Y(i), c - gap, h - gap, { t: v === Infinity ? "" : v, size, r: 4, c: spot ? "red" : probe ? (st.probe[2] ? "g2" : "g1") : gain ? "g0" : "line", fill: spot || probe || gain ? "tint" : v === Infinity ? "none" : "pane", on: spot || probe, dash: probe && !st.probe[2], dim: v === Infinity && !spot && !probe && .6 });
        }
      }
      if (st.arrow) { const [i, t, p] = st.arrow; g.line("take", X(t - p), Y(i + 1) - h * .3, X(t), Y(i) + h * .32, { c: "red", w: 2.5, arrow: true, layer: 2 }); }
      if (st.probe) { const [i, t] = st.probe; g.line("take", X(st.spot[1]), Y(i - 1) + h * .32, X(t), Y(i) - h * .36, { c: st.probe[2] ? "g2" : "g1", w: 2.5, arrow: true, layer: 2 }); }
      g.text("cap", W / 2, Y(m) + h / 2 + 18, st.row !== undefined ? ["xanh: ô tốt hơn nhờ lấy số mới", "blue: improved by the new prime"] : ["cột: tổng, hàng: dùng số từ đây trở xuống", "column: sum, row: primes from here down"], { size: 14, c: st.row !== undefined ? "g0" : "soft" });
    }
    g.text("floor", 0, Y(m) + h / 2 + 20, "");
  },
};
