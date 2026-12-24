const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1074, Number of Submatrices That Sum to Target. Two border rows are fixed, the band between them is squashed into one row of column sums, and prefix sums with a map count the pieces that hit the target. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a prefix sum and hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, -1, 2], [1, -2, 3, 0], [2, 1, -1, 1]], 3] },
    zero: { name: ["Đích bằng 0", "Target zero"], input: [[[1, -1, 0], [-1, 1, 2]], 0] },
    none: { name: ["Không có hình nào", "No rectangle"], input: [[[2, 4], [6, 2]], 5] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), r = 2 + R(2), c = 2 + R(3); return [Array.from({ length: r }, () => Array.from({ length: c }, () => R(6) - 2)), R(5)]; },
  code: [
    "for top in range(rows):",
    "    col_sum = [0] * cols",
    "    for bottom in range(top, rows):",
    "        for c in range(cols):",
    "            col_sum[c] += matrix[bottom][c]",
    "        seen = {0: 1}; prefix = 0",
    "        for v in col_sum:",
    "            prefix += v",
    "            count += seen.get(prefix - target, 0)",
    "            seen[prefix] = seen.get(prefix, 0) + 1",
    "return count",
  ],

  record([M, target]) {
    const R = M.length, C = M[0].length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, m = (v) => String(v).replace("-", "−"), T = m(target);
    const bands = []; let answer = 0;
    for (let top = 0; top < R; top++) { const col = Array(C).fill(0); for (let bottom = top; bottom < R; bottom++) { for (let c = 0; c < C; c++) col[c] += M[bottom][c]; const pre = [0], hits = []; for (let c = 0; c < C; c++) { pre.push(pre[c] + col[c]); for (let j = 0; j <= c; j++) if (pre[j] === pre[c + 1] - target) hits.push([j, c + 1]); } const before = answer; answer += hits.length; bands.push({ top, bottom, col: [...col], pre, hits, before, after: answer }); } }
    if (R * R * C * C <= 4000) { let brute = 0; for (let a = 0; a < R; a++) for (let b = a; b < R; b++) for (let c = 0; c < C; c++) for (let d = c; d < C; d++) { let q = 0; for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) q += M[i][j]; if (q === target) brute++; } if (brute !== answer) throw new Error("adding every rectangle gives " + brute); }
    const rects = bands.flatMap((b) => b.hits.map(([j, i]) => [b.top, b.bottom, j, i - 1])), all = R * (R + 1) / 2 * C * (C + 1) / 2;
    const show = rects.find(([a, b, c, d]) => b > a && d > c) || rects.at(-1), ex = show ? { rect: show } : {};
    const D = bands.find((b) => b.hits.length && b.bottom > b.top) || bands.find((b) => b.hits.length) || bands[0], rowsOf = (b) => b.top === b.bottom ? [`hàng ${b.top + 1}`, `row ${b.top + 1}`] : [`hàng ${b.top + 1} tới ${b.bottom + 1}`, `rows ${b.top + 1} to ${b.bottom + 1}`];

    push(0, ["Bảng số và một số đích", "A grid and a target"], [`Bảng ${R} hàng, ${C} cột, có thể có <b>số âm</b>. Số đích là <b>${T}</b>.`, `The grid has ${s(R, "row", "rows")} and ${s(C, "column", "columns")}, and <b>negative numbers</b> are allowed. The target is <b>${T}</b>.`]);
    push(0, [`Đếm hình chữ nhật có tổng ${T}`, `Count rectangles that sum to ${T}`], show ? [`Hình này cộng lại đúng <b>${T}</b>, nên được đếm. Khác vị trí là <b>khác hình</b>.`, `This one adds up to exactly <b>${T}</b>, so it counts. A different place is a <b>different rectangle</b>.`] : [`Cần đếm mọi hình chữ nhật trong bảng có tổng đúng <b>${T}</b>.`, `Count every rectangle in the grid whose cells add up to exactly <b>${T}</b>.`], ex);
    push(1, ["Thử mọi hình chữ nhật?", "Try every rectangle?"], [`Bảng nhỏ này đã có <b>${all} hình</b>. Bảng 100 × 100 có hơn <b>25 triệu hình</b>, mỗi hình lại phải cộng.`, `This small grid already has <b>${s(all, "rectangle", "rectangles")}</b>. A 100 × 100 grid has over <b>25 million</b>, each to be added up.`], ex);
    push(2, ["Cố định hàng trên và hàng dưới", "Fix the top and bottom rows"], [`Chọn trước <b>hàng đầu và hàng cuối</b>, ở đây là ${rowsOf(D)[0]}. Mỗi hình trong dải chỉ còn khác nhau ở <b>cột trái và cột phải</b>.`, `Choose the <b>first and last row</b>, here ${rowsOf(D)[1]}. Rectangles in this band now differ only in their <b>left and right columns</b>.`], { band: D, lines: [0, 2] });
    push(2, ["Ép dải thành một hàng", "Squash the band into one row"], ["Cộng dọc từng cột. Hình chữ nhật trong dải giờ là <b>một đoạn liền nhau</b> của hàng tổng này.", "Add down each column. A rectangle in the band is now <b>a run of neighbours</b> in this row of sums."], { band: D, sums: true, lines: [3, 4] });
    push(2, ["Tổng dồn, bắt đầu từ 0", "Running total, starting at 0"], [`Tổng một đoạn = tổng dồn <b>cuối</b> trừ tổng dồn <b>đầu</b>. Muốn bằng ${T} thì tìm tổng dồn cũ bằng <b>tổng hiện tại ${target < 0 ? "+" : "−"} ${Math.abs(target)}</b>.`, `A run's sum is the total at its <b>end</b> minus the total at its <b>start</b>. To get ${T}, look for an earlier total of <b>current ${target < 0 ? "+" : "−"} ${Math.abs(target)}</b>.`], { band: D, sums: true, upto: 0, lines: [5] });
    let seenHits = 0;
    const walk = Math.min(C, 6);
    for (let i = 1; i <= walk; i++) { const p = D.pre[i], need = p - target, now = D.hits.filter((h) => h[1] === i); seenHits += now.length;
      push(2, now.length ? [`Cột ${i}: thêm ${now.length} hình`, `Column ${i}: ${now.length} more`] : [`Cột ${i}: chưa có`, `Column ${i}: none`], now.length ? [`Tổng dồn là ${m(p)}, cần một tổng cũ bằng ${m(need)}: <b>đã gặp ${now.length} lần</b>.`, `The total is ${m(p)}, so we need an earlier ${m(need)}: <b>seen ${s(now.length, "time", "times")}</b>.`] : [`Tổng dồn là ${m(p)}, cần một tổng cũ bằng ${m(need)}: <b>chưa gặp</b>.`, `The total is ${m(p)}, so we need an earlier ${m(need)}: <b>not seen</b>.`], { band: D, sums: true, upto: i, now, hits: D.hits.filter((h) => h[1] <= i), calc: [{ t: `${m(p)} ${target < 0 ? "+" : "−"} ${Math.abs(target)} = ${m(need)}`, c: "g1" }, { t: `× ${now.length}`, c: now.length ? "g2" : "soft" }], lines: [7, 8, 9] }); }
    const cap = 10, list = bands.slice(0, cap);
    list.forEach((b) => { const k = b.hits.length, [v, e] = rowsOf(b), V = v[0].toUpperCase() + v.slice(1), E = e[0].toUpperCase() + e.slice(1);
      push(2, [`${V}: ${k} hình`, `${E}: ${s(k, "rectangle", "rectangles")}`], b === D ? [`Đây là dải vừa quét. Tổng cộng tới giờ: <b>${b.after}</b>.`, `This is the band just scanned. Total so far: <b>${b.after}</b>.`] : b.bottom > b.top ? [`Cộng thêm hàng ${b.bottom + 1} vào các tổng cột rồi quét lại. Tổng cộng tới giờ: <b>${b.after}</b>.`, `Add row ${b.bottom + 1} to the column sums and scan again. Total so far: <b>${b.after}</b>.`] : [`Hàng đầu mới, các tổng cột <b>làm lại từ 0</b>. Tổng cộng tới giờ: <b>${b.after}</b>.`, `A new top row, so the column sums <b>start over</b>. Total so far: <b>${b.after}</b>.`], { band: b, sums: true, upto: C, hits: b.hits, total: b.after, lines: b.bottom > b.top ? [2, 4, 8] : [0, 1, 8] }); });
    if (bands.length > cap) push(2, ["Các dải còn lại", "The remaining bands"], [`${bands.length - cap} dải nữa làm y hệt, tổng cộng được <b>${answer}</b>.`, `${s(bands.length - cap, "more band works", "more bands work")} the same way, for a total of <b>${answer}</b>.`], { total: answer, lines: [0, 2] });
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Có <b>${answer} hình chữ nhật</b> với tổng bằng ${T}.`, `There ${answer === 1 ? "is" : "are"} <b>${s(answer, "rectangle", "rectangles")}</b> with sum ${T}.`] : [`<b>Không có</b> hình chữ nhật nào có tổng bằng ${T}.`, `<b>No</b> rectangle sums to ${T}.`], { ...ex, total: answer, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi cặp hàng chỉ quét các cột một lần: thời gian <b>O(R² · C)</b>, bộ nhớ <b>O(C)</b>.", "Each pair of rows scans the columns once: <b>O(R² · C)</b> time and <b>O(C)</b> memory."], { ...ex, total: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài hai chiều thì <b>cố định hai hàng, ép về một chiều</b>. Đếm đoạn có tổng cho trước thì dùng <b>tổng dồn và bảng đếm</b>, vì số âm làm cửa sổ trượt sai.", "For a 2D problem, <b>fix two rows and squash to 1D</b>. To count runs with a given sum, use <b>running totals and a map</b>: negatives break a sliding window."], { ...ex, total: answer });
    return { answer, steps, M, R, C, m };
  },

  draw(st, g, { M, R, C, m }) {
    const { W } = g, side = W > 640, cx = W / 2, w = Math.min(side ? 72 : 58, (W - 12) / (C + 1)), h = Math.min(38, 132 / R), X = (c) => cx + (c - (C - 1) / 2) * w, B = (i) => cx + (i - C / 2) * w, Y = (r) => 8 + h / 2 + r * h, b = st.band;
    g.text("floor", 0, 356, "");
    M.forEach((row, r) => row.forEach((v, c) => { const inB = b && r >= b.top && r <= b.bottom, q = st.rect, inR = q && r >= q[0] && r <= q[1] && c >= q[2] && c <= q[3]; g.box(`m${r}_${c}`, X(c), Y(r), w - 5, h - 5, { t: m(v), size: Math.min(18, h * 0.55), bold: inB || inR, c: inR ? "g2" : inB ? "g0" : "ink", fill: inR || inB ? "tint" : "pane", dim: b && !inB }); }));
    let y = 8 + R * h;
    if (st.sums) { y += 30; g.text("sl", cx, y - 14, ["Tổng từng cột", "Column sums"], { size: 14 }); b.col.forEach((v, c) => g.box("s" + c, X(c), y + 17, w - 5, 34, { t: m(v), size: 17, bold: true, c: "g3", fill: "tint", from: [X(c), Y(b.bottom)] })); }
    if (st.upto !== undefined) {
      y += 52; g.text("pl", cx, y, ["Tổng dồn", "Running total"], { size: 14 }); const last = st.upto, now = st.now || [];
      for (let i = 0; i <= last; i++) { const src = now.some((q) => q[0] === i), cur = st.now && i === last; g.box("p" + i, B(i), y + 32, Math.min(w - 12, 46), 32, { t: m(b.pre[i]), size: 16, r: 16, bold: src || cur, c: src ? "g2" : cur ? "g1" : "ink", fill: src || cur ? "tint" : "pane", on: src || cur }); }
      const H = st.hits || [], cap = 4; H.slice(-cap).forEach(([j, i], k) => { const fresh = now.some((q) => q[0] === j && q[1] === i); g.line(`h${j}_${i}`, B(j), y + 61 + k * 11, B(i), y + 61 + k * 11, { c: "g2", w: fresh ? 6 : 4 }); });
      if (H.length > cap) g.text("more", cx, y + 61 + cap * 11 + 4, [`và ${H.length - cap} đoạn nữa`, `and ${H.length - cap} more`], { size: 14 });
    }
    if (st.total !== undefined) g.text("tot", cx, b ? 344 : 8 + R * h + 28, [`Đã đếm: ${st.total}`, `Counted: ${st.total}`], { size: 18, bold: true, c: "g2" });
  },
};
