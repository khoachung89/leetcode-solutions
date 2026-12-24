const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1793, Maximum Score of a Good Subarray. A window starts at column k and always grows toward the taller neighbour, so its lowest bar falls as slowly as it can. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a histogram rectangle visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 3, 7, 4, 5], 3] },
    lc: { name: ["k ở đầu dãy", "k at the start"], input: [[5, 5, 4, 5, 4, 1, 1, 1], 0] },
    gap: { name: ["Bị chặn hai bên", "Blocked on both sides"], input: [[2, 9, 1, 9, 9, 9, 1, 9], 4] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 6 + R(3); return [Array.from({ length: n }, () => 1 + R(9)), R(n)]; },
  code: [
    ["i = j = k;  thấp = nums[k];  tốt nhất = thấp", "i = j = k;  low = nums[k];  best = low"],
    ["while còn nới được:", "while the window can grow:"],
    ["    nếu bên trái ≥ bên phải: i −= 1", "    if left neighbour ≥ right: i −= 1"],
    ["    ngược lại: j += 1", "    else: j += 1"],
    ["    thấp = min(thấp, số vừa thêm)", "    low = min(low, the new number)"],
    ["    tốt nhất = max(…, thấp × (j − i + 1))", "    best = max(best, low × (j − i + 1))"],
    ["return tốt nhất", "return best"],
  ],

  record([A, k]) {
    const n = A.length, small = n <= 9 && Math.max(...A) <= 12, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }); let i = k, j = k, low = A[k], best = low, B = [k, k, low]; const log = []; while (i > 0 || j < n - 1) { const l = i > 0 ? A[i - 1] : -1, r = j < n - 1 ? A[j + 1] : -1, L = l >= r; if (L) i--; else j++; const o = low, ob = best; low = Math.min(low, L ? l : r); if (low * (j - i + 1) > best) { best = low * (j - i + 1); B = [i, j, low]; } if (small) log.push({ i, j, low, o, l, r, L, best, up: best > ob, B }); }
    if (n <= 200) { let z = 0; for (let a = 0; a <= k; a++) { let m = Infinity; for (let b = a; b < n; b++) { m = Math.min(m, A[b]); if (b >= k) z = Math.max(z, m * (b - a + 1)); } } if (z !== best) throw new Error("trying every piece around k disagrees"); }
    const S = small ? { on: true } : {};
    push(0, ["Hình chữ nhật đi qua cột k", "A rectangle through column k"], [`Điểm của một đoạn là <b>số nhỏ nhất × độ dài</b>. Chỉ xét các đoạn có chứa vị trí ${k}. Điểm cao nhất là bao nhiêu?`, `The score of a piece is its <b>smallest number × its length</b>. Only pieces containing position ${k} count. What is the best score?`], S);
    push(1, ["Thử mọi đoạn?", "Try every piece?"], ["Có tới <b>n² / 4 đoạn</b> chứa k. Với 100\u00a0000 số là 2,5 tỉ đoạn.", "Up to <b>n² / 4 pieces</b> contain k. For 100,000 numbers that is 2.5 billion."], S);
    push(2, ["Nới về phía cao hơn", "Grow toward the taller side"], ["Bắt đầu chỉ có cột k. Mỗi lần phải thêm một bên, <b>chọn bên cao hơn</b> thì số nhỏ nhất tụt chậm nhất. Bên thấp hơn <b>đằng nào cũng phải thêm sau</b>.", "Start with column k alone. One side must be added each time; <b>the taller side</b> keeps the minimum highest. The lower one <b>has to come later anyway</b>."], { ...S, ...(small ? { w: [k, k, A[k]], b: A[k] } : {}), lines: [0] });
    if (small) log.forEach((e) => { const v = e.L ? e.l : e.r, a = e.low * (e.j - e.i + 1); push(2, [e.L ? "Nới sang trái" : "Nới sang phải", e.L ? "Grow left" : "Grow right"], [`${e.l < 0 || e.r < 0 ? `Chỉ còn bên ${e.L ? "trái" : "phải"}, thêm số ${v}` : `${e.l === e.r ? `Hai bên cùng là ${v}, chọn bên trái` : `Trái ${e.l}, phải ${e.r}: thêm <b>${v}</b>`}`}. Số nhỏ nhất ${e.low < e.o ? `tụt xuống <b>${e.low}</b>` : `vẫn là ${e.low}`}. ${e.up ? "<b>Điểm cao nhất tới giờ</b>." : `Không hơn ${e.best}.`}`, `${e.l < 0 || e.r < 0 ? `Only the ${e.L ? "left" : "right"} remains: add ${v}` : `${e.l === e.r ? `Both sides are ${v}; go left` : `Left ${e.l}, right ${e.r}: add <b>${v}</b>`}`}. The smallest ${e.low < e.o ? `drops to <b>${e.low}</b>` : `stays ${e.low}`}. ${e.up ? "<b>Best score so far</b>." : `Not better than ${e.best}.`}`], { on: true, w: [e.i, e.j, e.low], b: e.best, nu: e.L ? e.i : e.j, calc: [{ t: `${e.low} × ${e.j - e.i + 1} = ${a}`, c: e.up ? "g2" : "soft" }], lines: [1, e.L ? 2 : 3, 4, 5] }); });
    else push(2, ["Hai con trỏ đi ra ngoài", "Two pointers moving out"], ["Mỗi bước thêm một số, cập nhật số nhỏ nhất rồi tính điểm.", "Each step adds one number, updates the smallest and scores the window."], { lines: [1, 2, 3, 4, 5] });
    const F = small ? { on: true, w: B, b: best, end: true } : {}, sv = String(best).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), se = String(best).replace(/\B(?=(\d{3})+$)/g, ","); push(3, [`Kết quả: ${sv}`, `Result: ${se}`], [`Đoạn từ ${B[0]} tới ${B[1]}, số nhỏ nhất ${B[2]}: <b>${sv} điểm</b>.`, `Positions ${B[0]} to ${B[1]}, smallest number ${B[2]}: <b>${se}</b>.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bước thêm đúng một cột: <b>O(n)</b>, không cần bộ nhớ thêm.", "Each step adds exactly one column: <b>O(n)</b>, with no extra memory."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đoạn <b>buộc phải chứa</b> một chỗ? Bắt đầu ngay từ chỗ đó rồi <b>nới ra ngoài</b>, luôn đi về bên ít thiệt hơn.", "Must the piece <b>contain a given spot</b>? Start there and <b>grow outward</b>, always toward the side that hurts less."], F);
    return { answer: best, steps, A, k, n, small };
  },

  draw(st, g, { A, k, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} số, k = ${k}`, `${n} ${n === 1 ? "number" : "numbers"}, k = ${k}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(56, (W - 4) / n), mx = Math.max(...A), s = 170 / Math.max(5, mx), base = 206, X = (i) => W / 2 + (i - (n - 1) / 2) * u, w = st.w; A.forEach((v, i) => { const inn = w && i >= w[0] && i <= w[1]; g.box("b" + i, X(i), base - (v * s) / 2, u - 6, v * s, { c: st.nu === i ? "g1" : inn ? "g0" : "line", fill: inn ? "tint" : "pane", r: 4, layer: 0, on: st.nu === i }); g.text("v" + i, X(i), base - v * s - 12, String(v), { size: 16, bold: true, c: st.nu === i ? "g1" : inn ? "g0" : "soft", layer: 2 }); g.text("i" + i, X(i), base + 15, String(i), { size: 14, c: i === k ? "red" : "soft", bold: i === k }); if (i === k) g.text("k", X(i), base + 34, "k", { size: 15, bold: true, c: "red" }); });
    if (w) { const c = st.end ? "g2" : "g3"; g.box("rect", (X(w[0]) + X(w[1])) / 2, base - (w[2] * s) / 2, (w[1] - w[0] + 1) * u - 1, w[2] * s, { c, fill: "tint", on: true, r: 3, layer: 1 }); g.text("rt", (X(w[0]) + X(w[1])) / 2, base - Math.min(w[2] * s, 40) / 2, `${w[2]} × ${w[1] - w[0] + 1}`, { size: 16, bold: true, c, layer: 2 }); g.box("best", W / 2, base + 66, 178, 32, { t: [`cao nhất: ${st.b}`, `best: ${st.b}`], size: 16, bold: true, c: "g2", fill: "tint", r: 6 }); } g.text("floor", 0, base + 86, "");
  },
};
