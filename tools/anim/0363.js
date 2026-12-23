const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 363, Max Sum of Rectangle No Larger Than K. A band of rows is squeezed into one row of column sums, and a sorted list of prefix sums finds the best stretch of columns. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, -1, 1, 1], [2, 3, -3, -3], [5, 0, 1, 3]], 4] },
    miss: { name: ["Không chạm tới k", "k is out of reach"], input: [[[4, 6, 5], [2, 8, 7]], 14] },
    neg: { name: ["Toàn số âm", "All negative"], input: [[[-2, -5, -4], [-3, -1, -6]], -4] },
  },
  random() {
    const m = 2 + Math.floor(Math.random() * 2), n = m + Math.floor(Math.random() * (5 - m)), A = Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(Math.random() * 11) - 5));
    return [A, Math.max(Math.min(...A.flat()), Math.floor(Math.random() * 12))];
  },
  code: [
    "for top in range(rows):",
    "    sums = [0] * cols",
    "    for bottom in range(top, rows):",
    "        for c in range(cols): sums[c] += matrix[bottom][c]",
    "        seen, prefix = [0], 0",
    "        for x in sums:",
    "            prefix += x",
    ["            i = bisect_left(seen, prefix - k)   # P cũ nhỏ nhất mà >= P - k", "            i = bisect_left(seen, prefix - k)   # smallest earlier P >= P - k"],
    "            if i < len(seen):",
    "                best = max(best, prefix - seen[i])",
    "                if best == k: return k",
    "            insort(seen, prefix)",
    "return best",
  ],

  record([matrix, k]) {
    const turned = matrix.length > matrix[0].length, A = turned ? matrix[0].map((_, c) => matrix.map((row) => row[c])) : matrix, m = A.length, n = A[0].length, steps = [], par = (x) => x < 0 ? `(${x})` : x;
    // Independent answer: every rectangle.
    let top1 = null, over = null;
    for (let a = 0; a < m; a++) { const col = Array(n).fill(0); for (let b = a; b < m; b++) { A[b].forEach((v, c) => { col[c] += v; }); for (let l = 0; l < n; l++) { let sum = 0; for (let r = l; r < n; r++) { sum += col[r]; if (sum <= k && (!top1 || sum > top1.sum)) top1 = { a, b, l, r, sum }; if (sum > k && (!over || sum > over.sum)) over = { a, b, l, r, sum }; } } } }
    const sign = (x) => x.map((t) => t.replace(/-(?=\d)/g, "−"));
    const push = (part, title, text, extra = {}) => steps.push({ part, title: sign(title), text: sign(text), ...extra, calc: (extra.calc || []).map((x) => ({ ...x, t: sign([x.t])[0] })) });
    const rects = m * (m + 1) / 2 * (n * (n + 1) / 2);
    const terms = (r) => { const list = []; for (let a = r.a; a <= r.b; a++) for (let c = r.l; c <= r.r; c++) list.push(A[a][c]); return list.length > 9 ? "" : list.map((v, q) => q ? (v < 0 ? ` − ${-v}` : ` + ${v}`) : v).join("") + " = "; };

    push(0, ["Hình chữ nhật có tổng lớn nhất ≤ k", "The largest rectangle sum up to k"], [`Chọn một khối ô liền nhau trong bảng ${m}×${n}. Tổng của nó phải <b>càng lớn càng tốt nhưng không vượt k = ${k}</b>.`, `Pick a solid block of cells in the ${m}×${n} grid. Its sum must be <b>as large as possible but not above k = ${k}</b>.`]);
    push(0, [`Ở đây tốt nhất là ${top1.sum}`, `Here the best is ${top1.sum}`], [`Khối được khoanh có tổng ${terms(top1)}<b>${top1.sum}</b>${top1.sum === k ? ", đúng bằng k." : ` ≤ ${k}.`}${over ? ` Có khối tổng ${over.sum}, nhưng đã vượt k nên không tính.` : ""}`, `The outlined block sums to ${terms(top1)}<b>${top1.sum}</b>${top1.sum === k ? ", exactly k." : ` ≤ ${k}.`}${over ? ` Another block sums to ${over.sum}, but that is above k, so it does not count.` : ""}`], { best: top1 });

    push(1, ["Thử mọi hình chữ nhật?", "Try every rectangle?"], [`Bảng này có <b>${rects} hình chữ nhật</b>. Bảng 100×100 có hơn <b>25 triệu</b>, mà cộng từng hình lại tốn thêm nữa.`, `This grid has <b>${rects} rectangle${rects === 1 ? "" : "s"}</b>. A 100×100 grid has over <b>25 million</b>, and adding up each one costs even more.`]);
    push(1, ["Thuật toán Kadane không dùng được", "Kadane's algorithm does not work"], ["Kadane tìm tổng lớn nhất, không biết tới k. Với 2, 2, −1 và k = 3, nó dừng ở <b>2 + 2 = 4</b>, vượt k, và bỏ lỡ <b>2 + 2 − 1 = 3</b>.", "Kadane finds the largest sum and knows nothing of k. With 2, 2, −1 and k = 3 it stops at <b>2 + 2 = 4</b>, above k, and misses <b>2 + 2 − 1 = 3</b>."], { toy: true });

    if (turned) push(2, ["Lật bảng cho ít hàng hơn", "Turn the grid to have fewer rows"], ["Bảng có nhiều hàng hơn cột, nên đổi hàng thành cột. Tổng của các hình chữ nhật không đổi.", "The grid has more rows than columns, so rows become columns. The rectangle sums stay the same."]);
    const first = Math.min(1, m - 1), demo = Array(n).fill(0).map((_, c) => { let s = 0; for (let r = 0; r <= first; r++) s += A[r][c]; return s; });
    push(2, ["Ép một dải hàng thành một hàng", "Squeeze a band of rows into one"], ["Cố định hàng trên và hàng dưới, rồi <b>cộng theo cột</b>. Mỗi hình chữ nhật trong dải nay là một <b>đoạn liền nhau</b> của hàng tổng.", "Fix the top and bottom rows, then <b>add up each column</b>. Every rectangle in the band is now a <b>stretch</b> of the row of sums."], { band: [0, first], sums: demo, lines: [0, 1, 2, 3] });
    const pre = [0]; demo.forEach((v) => pre.push(pre[pre.length - 1] + v));
    push(2, ["Đoạn = hiệu của hai tổng dồn", "A stretch = a difference of prefixes"], [`P là tổng dồn từ trái sang. Tổng một đoạn = <b>P ở cuối − P ở đầu</b>. Muốn nó ≤ k thì P đầu phải ≥ P cuối − k, và lấy cái <b>nhỏ nhất</b> như thế.`, `P is the running total from the left. A stretch sums to <b>P at its end − P at its start</b>. To stay ≤ k, the start P must be ≥ end P − k, and we want the <b>smallest</b> such one.`], { band: [0, first], sums: demo, prefix: pre, pair: [0, n], lines: [4, 5, 6, 7] });

    let best = null, done = false, bandNo = 0;
    for (let a = 0; a < m && !done; a++) {
      const sums = Array(n).fill(0);
      for (let b = a; b < m && !done; b++) {
        A[b].forEach((v, c) => { sums[c] += v; });
        const seen = [{ p: 0, j: 0 }], prefix = [0], band = [a, b], detail = !bandNo++, rows = a === b ? [`hàng ${a}`, `row ${a}`] : [`hàng ${a} tới ${b}`, `rows ${a} to ${b}`];
        const chip = () => best ? [{ c: "g2", t: `best <strong>${best.sum}</strong>` }] : [];
        push(2, [`Dải: ${rows[0]}`, `Band: ${rows[1]}`], a === b ? [`Dải mới bắt đầu từ hàng ${a}, nên hàng tổng chính là hàng đó.${detail ? " Danh sách P bắt đầu với số 0." : ""}`, `A new band starts at row ${a}, so the sums are just that row.${detail ? " The list of P starts with 0." : ""}`] : [`Thêm hàng ${b} vào dải: chỉ cần <b>cộng thêm</b> vào hàng tổng cũ.`, `Row ${b} joins the band: just <b>add it</b> to the sums we already have.`], { band, sums: [...sums], prefix: [0], seen: [...seen], best, calc: chip(), lines: a === b ? [0, 1, 2, 3, 4] : [2, 3, 4], grow: b });
        let better = false, look = null;
        for (let j = 1; j <= n && !done; j++) {
          const P = prefix[j - 1] + sums[j - 1], need = P - k, i = seen.findIndex((x) => x.p >= need), before = [...seen], hit = i >= 0 ? seen[i] : null, sum = hit ? P - hit.p : null, win = hit && (!best || sum > best.sum);
          prefix.push(P);
          if (win) { best = { a, b, l: hit.j, r: j - 1, sum }; better = true; done = sum === k; }
          const state = { band, sums: [...sums], prefix: [...prefix], seen: before, need, slot: i < 0 ? before.length : i, pair: hit ? [hit.j, j] : [null, j], best, win, calc: [{ c: "red", t: `P <strong>${P}</strong>` }, { c: "g1", t: `P − k = ${P} − ${par(k)} = <strong>${need}</strong>` }, ...(hit ? [{ c: "g0", t: `${P} − ${par(hit.p)} = <strong>${sum}</strong>` }] : []), ...chip()], lines: [5, 6, 7, 8, ...(win ? [9] : []), ...(done ? [10] : [11])] };
          if (hit && (!look || sum > look.sum)) look = { state, sum };
          if (detail || win) push(2, win ? [`Tốt hơn: tổng ${sum}`, `Better: sum ${sum}`] : hit ? [`Cột ${j - 1}: được ${sum}, không hơn`, `Column ${j - 1}: ${sum}, no better`] : [`Cột ${j - 1}: không có P nào hợp`, `Column ${j - 1}: no P fits`], hit
            ? [`Đoạn kết thúc ở cột ${j - 1}. P cũ nhỏ nhất mà ≥ ${need} là <b>${hit.p}</b>, nên được ${P} − ${par(hit.p)} = <b>${sum}</b>.${done ? " Đúng bằng k, không thể hơn: dừng luôn." : ""}`, `The stretch ends at column ${j - 1}. The smallest earlier P that is ≥ ${need} is <b>${hit.p}</b>, giving ${P} − ${par(hit.p)} = <b>${sum}</b>.${done ? " Exactly k, nothing can beat it: stop." : ""}`]
            : [`Mọi P cũ đều nhỏ hơn ${need}: đoạn nào kết thúc ở đây cũng <b>vượt k</b>.`, `Every earlier P is below ${need}: any stretch ending here goes <b>above k</b>.`], state);
          const at = before.findIndex((x) => x.p > P);
          seen.splice(at < 0 ? seen.length : at, 0, { p: P, j });
        }
        if (!detail && !better) push(2, ["Dải này không có gì hơn", "Nothing better in this band"], look ? [`Xét lần lượt ${n} cột như trên; khá nhất cũng chỉ là <b>${look.sum}</b>, không hơn best = ${best.sum}.`, `All ${n} columns, handled as before; they reach only <b>${look.sum}</b>, no better than best = ${best.sum}.`] : [`Xét lần lượt ${n} cột như trên: đoạn nào cũng vượt k.`, `All ${n} columns, handled as before: every stretch goes above k.`], look ? { ...look.state, win: false } : { band, sums: [...sums], prefix: [...prefix], seen: [...seen], best, calc: chip(), lines: [5, 6, 7, 8] });
      }
    }
    if (!best || best.sum !== top1.sum) throw new Error("recorded run differs from trying every rectangle");
    push(3, [`Kết quả: ${best.sum}`, `Result: ${best.sum}`], [`Khối được khoanh có tổng <b>${best.sum}</b>${best.sum === k ? ", đúng bằng k." : `, và không khối nào nằm giữa ${best.sum} và ${k}.`}`, `The outlined block sums to <b>${best.sum}</b>${best.sum === k ? ", exactly k." : `, and no block falls between ${best.sum} and ${k}.`}`], { best, lines: [done ? 10 : 12] });
    push(3, ["Chi phí", "Cost"], ["m là cạnh ngắn, n là cạnh dài. Có O(m²) dải, mỗi dải O(n log n) nếu dùng cây cân bằng. Mảng sắp xếp như ở đây thì xấu nhất <b>O(m²·n²)</b>.", "m is the shorter side, n the longer. There are O(m²) bands, each O(n log n) with a balanced tree. With a sorted array, as here, the worst case is <b>O(m²·n²)</b>."], { best });
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài hai chiều: <b>cố định hai hàng để về một chiều</b>. Tổng đoạn có chặn trên: tổng dồn cộng với tìm nhị phân trên danh sách đã sắp.", "In two dimensions, <b>fix two rows to get back to one</b>. For stretch sums with an upper bound: prefix sums plus binary search in a sorted list."], { best });
    return { A, m, n, k, answer: best.sum, steps };
  },

  draw(st, g, { A, m, n, k }) {
    const { W } = g, side = W >= 640, lab = side ? 84 : 58, toy = st.toy, wide = side ? W * .56 : W, c = Math.min(side ? 60 : 40, (wide - lab - 24) / n), solo = st.part !== 2, x0 = (solo ? (W - c * n) / 2 : (wide - lab - c * n) / 2 + lab), X = (q) => x0 + (q + .5) * c, Y = (r) => 24 + (r + .5) * c, bottom = 24 + m * c, sign = (v) => String(v).replace("-", "−");
    if (toy) {
      const u = 56, tx = (q) => W / 2 + (q - 1) * u, y = 92;
      [2, 2, -1].forEach((v, q) => g.box("t" + q, tx(q), y, u - 6, u - 6, { t: sign(v), size: 24, c: q < 2 ? "red" : "g2", fill: "tint", edge: 2 }));
      g.line("k1", tx(0) - 26, y - 38, tx(1) + 26, y - 38, { c: "red", w: 3 });
      g.text("k1t", (tx(0) + tx(1)) / 2, y - 54, ["Kadane: 4 > 3", "Kadane: 4 > 3"], { c: "red", bold: true, size: 16 });
      g.line("k2", tx(0) - 26, y + 38, tx(2) + 26, y + 38, { c: "g2", w: 3 });
      g.text("k2t", tx(1), y + 56, ["đáp án đúng: 3", "right answer: 3"], { c: "g2", bold: true, size: 16 });
    } else {
      A.forEach((row, r) => row.forEach((v, q) => {
        const inBand = st.band && r >= st.band[0] && r <= st.band[1];
        g.box(`m${r}-${q}`, X(q), Y(r), c - 4, c - 4, { t: sign(v), size: c * .42, c: inBand ? "g0" : "line", fill: inBand ? "tint" : "pane", on: st.grow === r, dim: st.band && !inBand && .5 });
      }));
      for (let q = 0; q < n; q++) g.text("ci" + q, X(q), 12, q, { size: 13 });
      for (let r = 0; r < m; r++) g.text("ri" + r, x0 - 12, Y(r), r, { size: 13 });
      if (!st.band) g.text("kk", W / 2, bottom + 24, `k = ${sign(k)}`, { size: 18, bold: true, c: "ink" });
      const outline = (key, b, color, text) => { const x1 = X(b.l) - c / 2, x2 = X(b.r) + c / 2, y1 = Y(b.a) - c / 2, y2 = Y(b.b) + c / 2; g.box(key, (x1 + x2) / 2, (y1 + y2) / 2, x2 - x1 + 2, y2 - y1 + 2, { layer: 2, c: color, fill: "none", on: true, r: 8 }); };
      if (st.best) outline("best", st.best, "g2");
      if (st.best && solo) g.text("bt", W / 2, bottom + 50, [`tổng = ${sign(st.best.sum)}`, `sum = ${sign(st.best.sum)}`], { size: 18, bold: true, c: "g2" });
      if (st.sums) {
        const ys = bottom + (side ? 44 : 34), yp = ys + (side ? 62 : 47), edge = (j) => x0 + j * c;
        g.text("sl", x0 - (side ? 34 : 24), ys, ["tổng", "sums"], { a: "end", size: side ? 16 : 14, bold: true, c: "g0" });
        st.sums.forEach((v, q) => {
          const inside = st.pair && st.pair[0] !== null && q >= st.pair[0] && q < st.pair[1];
          g.line("sa" + q, X(q), bottom, X(q), ys - c * .4 - 1, { c: "g0", w: 2, arrow: true });
          g.box("s" + q, X(q), ys, c - 4, c * .8, { t: sign(v), size: c * .42, c: inside ? "red" : "g0", fill: "tint", on: inside });
        });
        // P sits on the borders between columns, so two of them bracket a stretch.
        if (st.prefix) {
          g.text("pl", edge(0) - c * .42 - 8, yp, "P", { a: "end", size: side ? 18 : 16, bold: true, c: "ink" });
          st.prefix.forEach((p, j) => {
            const end = st.pair && st.pair[1] === j, start = st.pair && st.pair[0] === j;
            g.line("pt" + j, edge(j), ys + c * .4 + 1, edge(j), yp - 13, { c: end ? "red" : start ? "g3" : "line", w: end || start ? 3 : 1 });
            g.box("p" + j, edge(j), yp, c * .8, 26, { t: sign(p), size: 15, r: 13, c: end ? "red" : start ? "g3" : "line", fill: end || start ? "tint" : "pane", on: end || start });
          });
        }
        if (st.seen) {
          const cx = side ? W * .78 : W / 2, sy = side ? 120 : yp + 58, cell = Math.min(52, ((side ? W * .4 : W) - 12) / (n + 2)), count = st.seen.length, bar = st.slot !== undefined, sx = (q) => cx + (q - (count + (bar ? .5 : 0) - 1) / 2) * cell + (bar && q >= st.slot ? cell * .5 : 0);
          g.text("st", cx, sy - 34, ["seen: các P cũ, xếp tăng dần", "seen: earlier P, in sorted order"], { size: 14 });
          st.seen.forEach(({ p, j }, q) => {
            const pick = bar && q === st.slot, small = bar && q < st.slot;
            g.box(`e${st.band}-${j}`, sx(q), sy, cell - 5, 34, { t: sign(p), size: 17, c: pick ? "g3" : "line", fill: pick ? "tint" : "pane", on: pick, dim: small && .5, from: [edge(j), yp] });
          });
          if (bar) {
            const bx = sx(st.slot) - (st.slot < count ? cell * .75 : 0) + (st.slot === count ? -cell * .25 : 0);
            g.line("bar", bx, sy - 19, bx, sy + 19, { c: "g1", w: 3 });
            g.text("bn", Math.max(80, Math.min(W - 80, bx)), sy + 34, [`cần P cũ ≥ ${sign(st.need)}`, `need earlier P ≥ ${sign(st.need)}`], { c: "g1", bold: true, size: 15 });
          }
          if (side && st.best) g.text("bs", cx, sy + 88, [`tốt nhất tới giờ: ${sign(st.best.sum)}  (k = ${sign(k)})`, `best so far: ${sign(st.best.sum)}  (k = ${sign(k)})`], { size: 17, bold: true, c: "g2" });
        }
      }
    }
    g.text("floor", 0, bottom + (side ? 100 : 162), "");
  },
};
