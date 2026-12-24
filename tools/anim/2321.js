const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2321, Maximum Score Of Spliced Array. Swapping a stretch changes a sum by the differences inside it, so the best swap is a maximum subarray of differences. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a Kadane's algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[20, 40, 20, 70, 30], [50, 20, 50, 40, 20]] },
    lc: { name: ["Ba cột", "Three columns"], input: [[60, 60, 60], [10, 90, 10]] },
    keep: { name: ["Không cần tráo", "Best left alone"], input: [[7, 11, 13], [1, 1, 1]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(5, 6); return [Array.from({ length: n }, () => R(1, 30)), Array.from({ length: n }, () => R(1, 30))]; },
  code: [
    ["thử(A, B): tráo để A lớn nhất", "attempt(A, B): swap to make A largest"],
    ["    lời = tốt nhất = 0", "    gain = best = 0"],
    ["    với mỗi cột i:", "    for each column i:"],
    ["        lời = max(lời + B[i] − A[i], 0)", "        gain = max(gain + B[i] − A[i], 0)"],
    ["        tốt nhất = max(tốt nhất, lời)", "        best = max(best, gain)"],
    ["    return tổng(A) + tốt nhất", "    return sum(A) + best"],
    ["kết quả = max(thử(A, B), thử(B, A))", "result = max(attempt(A, B), attempt(B, A))"],
  ],

  record([A, B]) {
    const n = A.length, sum = (x) => x.reduce((a, b) => a + b, 0), go = (P, Q) => { let g = 0, b = 0, s = 0, seg = null; const r = []; for (let i = 0; i < n; i++) { const d = Q[i] - P[i]; if (g + d > 0) { if (!g) s = i; g += d; } else g = 0; if (g > b) { b = g; seg = [s, i]; } r.push({ d, g, b }); } return { r, b, seg, base: sum(P), v: sum(P) + b }; }, X = go(A, B), Y = go(B, A), ans = Math.max(X.v, Y.v), small = n <= 7 && [...A, ...B].every((x) => x < 100), up = X.v >= Y.v ? 0 : 1, W = up ? Y : X, free = A.reduce((s, x, i) => s + Math.max(x, B[i]), 0);
    if (n <= 100) { let z = Math.max(sum(A), sum(B)); for (let i = 0; i < n; i++) { let a = sum(A), b = sum(B); for (let j = i; j < n; j++) { a += B[j] - A[j]; b += A[j] - B[j]; z = Math.max(z, a, b); } } if (z !== ans) throw new Error("trying every stretch disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), I = (x) => (x < 0 ? "−" + -x : String(x)), sg = (x) => (x < 0 ? "− " + -x : "+ " + x), co = (s) => [s[0] === s[1] ? `cột ${s[0] + 1}` : `cột ${s[0] + 1} tới ${s[1] + 1}`, s[0] === s[1] ? `column ${s[0] + 1}` : `columns ${s[0] + 1} to ${s[1] + 1}`];
    push(0, ["Tráo một đoạn giữa hai mảng", "Swap one stretch between arrays"], ["Được chọn <b>nhiều nhất một đoạn cột liền nhau</b> rồi tráo hai mảng ở đoạn đó. Điểm là tổng của mảng <b>lớn hơn</b>. Điểm cao nhất?", "Pick <b>at most one unbroken run of columns</b> and swap the arrays there. The score is the sum of the <b>larger</b> array. How high can it get?"], {});
    push(1, ["Mỗi cột lấy số lớn hơn?", "Take the larger number per column?"], small && free > ans ? [`Sẽ được ${free}, nhưng các cột cần tráo <b>không liền nhau</b>. Còn thử mọi đoạn thì n² lần.`, `That would give ${free}, but the columns to swap are <b>not side by side</b>. Trying every stretch takes n² tries.`] : ["Các cột cần tráo <b>thường không liền nhau</b>. Còn thử mọi đoạn thì tốn <b>n² lần</b>.", "The columns to swap are <b>often not side by side</b>. Trying every stretch takes <b>n² tries</b>."], small && free > ans ? { pick: true } : {});
    push(2, ["Tráo một cột lời bao nhiêu?", "What does one swap gain?"], ["Muốn A lớn: tráo cột i thì A thêm <b>B[i] − A[i]</b>, có thể âm. Vậy cần đoạn có <b>tổng chênh lệch lớn nhất</b>.", "To grow A, swapping column i adds <b>B[i] − A[i]</b>, which may be negative. So find the stretch with the <b>largest total difference</b>."], small ? { w: 0, u: -1, df: true, lines: [0, 1] } : { lines: [0, 1] });
    if (small) X.r.forEach((l, i) => { const pg = i ? X.r[i - 1].g : 0; push(2, [`Cột ${i + 1}: chênh ${I(l.d)}`, `Column ${i + 1}: difference ${I(l.d)}`], l.g ? (l.b > (i ? X.r[i - 1].b : 0) ? [`Đoạn đang giữ lời <b>${l.g}</b>, tốt nhất từ đầu tới giờ.`, `The current stretch gains <b>${l.g}</b>, the best so far.`] : [`Đoạn đang giữ lời <b>${l.g}</b>, chưa hơn ${l.b}.`, `The current stretch gains <b>${l.g}</b>, not above ${l.b}.`]) : ["Lời tụt xuống <b>0 trở xuống</b>: bỏ đoạn cũ, bắt đầu lại.", "The gain drops to <b>0 or less</b>: forget that stretch and start again."], { w: 0, u: i, df: true, best: l.b, calc: [{ t: `${pg} ${sg(l.d)} = ${I(pg + l.d)}`, c: l.g ? "g2" : "red" }], lines: [2, 3, 4] }); });
    else push(2, ["Quét một lượt", "One pass"], ["Lời tụt dưới 0 thì <b>bắt đầu đoạn mới</b>.", "When the gain falls below 0, <b>start a new stretch</b>."], { lines: [2, 3, 4] });
    push(2, ["Rồi đổi vai hai mảng", "Then switch roles"], small ? [`A được ${X.base} + ${X.b} = <b>${X.v}</b>. Làm lại cho B: ${Y.base} + ${Y.b} = <b>${Y.v}</b>.`, `A reaches ${X.base} + ${X.b} = <b>${X.v}</b>. The same for B: ${Y.base} + ${Y.b} = <b>${Y.v}</b>.`] : ["Làm lại y hệt để <b>B lớn nhất</b>.", "Do the same again to make <b>B largest</b>."], small ? { w: 1, u: n, df: true, best: Y.b, lines: [5, 6] } : { lines: [5, 6] });
    const F = small ? { seg: W.seg, up, end: true } : {}, s = W.seg && co(W.seg); push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], s ? [`Tráo <b>${small ? s[0] : "đoạn tốt nhất"}</b> thì mảng ${up ? "B" : "A"} có tổng ${f(ans)}.`, `Swapping <b>${small ? s[1] : "the best stretch"}</b> gives array ${up ? "B" : "A"} the sum ${e(ans)}.`] : ["<b>Không tráo gì</b> là tốt nhất.", "<b>Swapping nothing</b> is best."], F);
    push(3, ["Chi phí", "Cost"], ["Hai lượt quét, <b>O(n)</b>, chỉ nhớ vài con số.", "Two passes, <b>O(n)</b>, keeping just a few numbers."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tráo, đổi, lật một đoạn: hãy nhìn <b>phần thay đổi</b>. Đoạn tốt nhất là <b>tổng đoạn con lớn nhất</b> của phần đó.", "For swaps or flips of a stretch, look at <b>the change</b>. The best stretch is its <b>maximum subarray</b>."], F);
    return { answer: ans, steps, A, B, n, X, Y, small };
  },

  draw(st, g, { A, B, n, X, Y, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} cột`, `${n} ${n === 1 ? "column" : "columns"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 56, u = Math.min(78, (W - lab - 6) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, x = (i) => x0 + (i + 0.5) * u, I = (v) => (v < 0 ? "−" + -v : String(v)), q = st.w ? Y : X, inn = (i) => st.seg && i >= st.seg[0] && i <= st.seg[1]; [[A, "A", 30, "g0", 0], [B, "B", 78, "g1", 1]].forEach(([R, nm, y, c, k]) => { g.text("l" + nm, x0 - 14, y, nm, { size: 18, bold: true, c, a: "end" }); R.forEach((v, i) => { const sw = inn(i), hi = st.end ? (sw ? k !== st.up : k === st.up) : st.pick ? (k ? B[i] > A[i] : A[i] >= B[i]) : false; g.box(nm + i, x(i), sw ? 108 - y : y, u - 8, 40, { t: String(v), size: 18, bold: true, c, fill: st.end && !hi ? "pane" : "tint", on: hi || (st.df && i === st.u), r: 6 }); }); });
    if (st.df) { g.text("ld", x0 - 8, 130, ["chênh", "diff"], { size: 14, a: "end" }); g.text("lg", x0 - 8, 170, ["lời", "gain"], { size: 14, a: "end", c: "g2" }); q.r.forEach((l, i) => { const on = i <= st.u; g.box("d" + i, x(i), 130, u - 8, 30, { t: I(l.d), size: 16, bold: true, c: l.d > 0 ? "g2" : "red", fill: "pane", r: 5 }); g.box("g" + i, x(i), 170, u - 8, 32, { t: on ? String(l.g) : "", size: 17, bold: true, c: on && l.g ? "g2" : "line", fill: on && l.g ? "tint" : "pane", on: i === st.u, r: 5 }); }); g.text("b", W / 2, 212, st.best !== undefined ? [`lời nhất: ${st.best}`, `best gain: ${st.best}`] : "", { size: 17, bold: true, c: "g2" }); }
    else if (st.end) g.text("e", W / 2, 130, st.seg ? ["viền đậm: mảng thắng sau khi tráo", "outlined: the winning array after the swap"] : ["viền đậm: mảng thắng", "outlined: the winning array"], { size: 14 }); g.text("floor", 0, 230, "");
  },
};
