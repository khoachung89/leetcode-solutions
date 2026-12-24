const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1439, Find the Kth Smallest Sum of a Matrix With Sorted Rows. Rows are merged one at a time and only the k smallest sums survive. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a merge and trim visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 10, 10], [1, 4, 5], [2, 3, 6]], 5] },
    two: { name: ["Hai hàng", "Two rows"], input: [[[1, 3, 11], [2, 4, 6]], 5] },
    same: { name: ["Toàn số bằng nhau", "All equal"], input: [[[1, 1], [1, 1], [1, 1]], 4] },
  },
  random() { return [Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => 1 + Math.floor(Math.random() * 12)).sort((a, b) => a - b)), 4 + Math.floor(Math.random() * 3)]; },
  code: [
    "sums = [0]",
    "for row in mat:",
    ["    new = [s + x for s in sums for x in row]", "    new = [s + x for s in sums for x in row]"],
    ["    sums = sorted(new)[:k]     # chỉ giữ k tổng nhỏ nhất", "    sums = sorted(new)[:k]     # keep the k smallest"],
    "return sums[k - 1]",
  ],

  record([mat, k]) {
    const R = mat.length, C = mat[0].length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), num = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), small = R <= 4 && C <= 4 && k <= 6; let sums = [0]; const log = [];
    mat.forEach((row, r) => { const all = []; sums.forEach((s, i) => row.forEach((x, j) => all.push([s + x, i, j]))); all.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]); const keep = all.slice(0, k); if (small) log.push({ r, old: sums, all, keep }); sums = keep.map((q) => q[0]); });
    const ans = sums[k - 1], total = C ** R; if (total <= 5000) { let z = [0]; for (const row of mat) z = z.flatMap((s) => row.map((x) => s + x)); z.sort((a, b) => a - b); if (z[k - 1] !== ans) throw new Error(`listing every pick gives ${z[k - 1]}, not ${ans}`); }

    push(0, ["Tổng nhỏ thứ k", "The k-th smallest sum"], [`Mỗi hàng đã xếp tăng dần. Lấy <b>một số ở mỗi hàng</b> rồi cộng lại. Trong mọi cách lấy, tổng <b>nhỏ thứ ${k}</b> là bao nhiêu?`, `Each row is sorted. Take <b>one number from every row</b> and add them. Among all choices, what is <b>number ${k}</b> from the smallest sum up?`], { r: -1 });
    push(1, ["Tính mọi tổng?", "Work out every sum?"], [`Có ${C}<sup>${R}</sup>${total <= 1e6 ? ` = <b>${num(total)}</b>` : ""} cách lấy. Bảng 40 × 40 thì số cách dài <b>65 chữ số</b>.`, `There are ${C}<sup>${R}</sup>${total <= 1e6 ? ` = <b>${num(total)}</b>` : ""} choices. For a 40 × 40 table that count has <b>65 digits</b>.`], { r: -1 });
    push(2, [`Chỉ giữ ${k} tổng nhỏ nhất`, `Keep only the ${k === 1 ? "smallest sum" : `${k} smallest`}`], [`Ghép từng hàng một. Một tổng dở dang đã có ${k} tổng khác không lớn hơn thì cộng gì thêm <b>nó cũng thua</b>, nên bỏ được luôn.`, `Join one row at a time. If ${k} other partial ${k === 1 ? "sum is" : "sums are"} no larger, then whatever comes next this one <b>still loses</b>, so drop it.`], { r: -1, lines: [0] });
    if (small) for (const { r, old, all, keep } of log) { const lost = all.length - keep.length; if (!r) { push(2, ["Hàng 1", "Row 1"], [`Mới có một hàng nên tổng chính là các số của nó${lost ? `, giữ ${k} số nhỏ nhất` : ""}.`, `With one row, the sums are just its numbers${lost ? `, cut to the ${k} smallest` : ""}.`], { r, kept: keep.map((q) => q[0]), lines: [1, 2, 3] }); continue; }
      push(2, [`Ghép hàng ${r + 1}`, `Join row ${r + 1}`], [`Cộng <b>mỗi tổng đang giữ</b> (hàng trên) với <b>mỗi số</b> của hàng ${r + 1}: ${all.length} tổng mới.`, `Add <b>every kept sum</b> (on top) to <b>every number</b> of row ${r + 1}: ${all.length} new sums.`], { r, old, all, keep: [], lines: [1, 2] });
      push(2, [`Giữ ${keep.length} tổng nhỏ nhất`, keep.length === 1 ? "Keep the smallest" : `Keep the ${keep.length} smallest`], lost ? [`Xếp lại, giữ ${keep.length} tổng nhỏ nhất và <b>bỏ ${lost} tổng</b> còn lại.`, `Sort, keep the ${keep.length} smallest and <b>drop the other ${lost}</b>.`] : [`Chưa quá ${k} tổng nên <b>giữ hết</b>.`, `No more than ${k} sums yet, so <b>keep them all</b>.`], { r, old, all, keep, kept: keep.map((q) => q[0]), lines: [3] }); }
    else push(2, ["Ghép từng hàng", "Join row after row"], [`Mỗi hàng tạo tối đa ${k} × ${C} tổng rồi cắt còn ${k}.`, `Each row makes at most ${k} × ${C} sums, cut back to ${k}.`], { lines: [1, 2, 3] });
    const E = small ? { ...{ r: R - 1, kept: sums }, ...(R > 1 ? { old: log.at(-1).old, all: log.at(-1).all, keep: log.at(-1).keep } : {}), win: true } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], [`Tổng cuối cùng trong danh sách giữ lại là tổng nhỏ thứ ${k}: <b>${ans}</b>.`, `The last sum kept is number ${k}: <b>${ans}</b>.`], { ...E, lines: [4] });
    push(3, ["Chi phí", "Cost"], [`Mỗi hàng chỉ xếp <b>k × ${C}</b> tổng, thay vì nhân số cách lên mãi.`, `Each row sorts only <b>k × ${C}</b> sums, instead of multiplying the choices again and again.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chỉ cần k kết quả nhỏ nhất? <b>Cắt còn k ngay sau mỗi bước</b>, thứ bị bỏ không bao giờ quay lại được.", "Only need the k smallest? <b>Cut back to k after every step</b>; what you drop can never come back."], E);
    return { answer: ans, steps, mat, k, R, C, small };
  },

  draw(st, g, { mat, k, R, C, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`bảng ${R} × ${C}, k = ${k}`, `a ${R} × ${C} table, k = ${k}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = side ? 54 : 44, h = 34, mx = side ? W / 2 - 230 : W / 2, my = side && st.old ? 40 : 20, open = !st.old && !st.kept, ox = side && !open ? mx : W / 2; mat.forEach((row, r) => row.forEach((x, j) => { const now = r === st.r, past = r < st.r; g.box(`m${r}-${j}`, ox + (j - (C - 1) / 2) * u, my + r * h, u - 5, h - 5, { t: String(x), size: 17, bold: true, c: now ? "g1" : "soft", fill: now ? "tint" : "pane", on: now && !st.win, dim: past, r: 6 }); }));
    const ty = side ? 20 : my + R * h + 16, nS = k, cw = Math.min(side ? 58 : 48, (W - 60) / nS), tx = side ? W / 2 + 90 : W / 2 + 22, keep = new Set((st.keep || []).map((q) => q[1] + "," + q[2]));
    if (st.old) { const x = (i) => tx + (i - (st.old.length - 1) / 2) * cw; st.old.forEach((s, i) => g.text("o" + i, x(i), ty, String(s), { size: 16, bold: true, c: "g0" })); mat[st.r].forEach((v, j) => g.text("v" + j, x(0) - cw / 2 - 10, ty + 32 + j * h, `+${v}`, { size: 16, bold: true, a: "end", c: "g1" })); st.all.forEach(([s, i, j]) => { const on = keep.has(i + "," + j), cut = st.keep.length && !on; g.box(`c${i}-${j}`, x(i), ty + 32 + j * h, cw - 5, h - 5, { t: String(s), size: 16, c: on ? "g2" : "soft", bold: on, fill: on ? "tint" : cut ? "none" : "pane", dim: cut, r: 5 }); }); }
    const ky = side ? Math.max(ty + 32 + C * h + 30, my + R * h + 30) : ty + 32 + C * h + 26; if (st.kept) { const n = st.kept.length, tw = Math.min(side ? 58 : 48, (W - 6) / n); g.text("kl", W / 2, ky - 8, ["các tổng đang giữ", "sums kept"], { size: 14 }); st.kept.forEach((s, i) => { const fin = st.win && i === k - 1; g.box("k" + i, W / 2 + (i - (n - 1) / 2) * tw, ky + 22, tw - 5, 34, { t: String(s), size: 17, bold: true, c: fin ? "g2" : "g0", fill: "tint", on: fin, r: 7 }); }); }
    g.text("floor", 0, ky + 44, "");
  },
};
