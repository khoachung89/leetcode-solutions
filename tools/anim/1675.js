const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1675, Minimize Deviation in Array. Every number starts at its largest form, and only the current maximum is ever halved. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a heap and greedy visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 5, 20, 3]] },
    three: { name: ["Ba số", "Three numbers"], input: [[2, 10, 8]] },
    same: { name: ["Về cùng một số", "All become equal"], input: [[64, 1]] },
  },
  random() { return [Array.from({ length: 5 }, () => 1 + Math.floor(Math.random() * 24))]; },
  code: [
    ["số lẻ thì nhân đôi; bỏ hết vào max-heap", "double the odd numbers; put all in a max-heap"],
    ["low = số nhỏ nhất;  best = max − low", "low = smallest;  best = max − low"],
    ["while số lớn nhất là chẵn:", "while the maximum is even:"],
    ["    chia đôi nó, cập nhật low", "    halve it, update low"],
    ["    best = min(best, max − low)", "    best = min(best, max − low)"],
    "return best",
  ],

  record([A]) {
    const n = A.length, forms = (x) => { let t = x; while (t % 2 === 0) t /= 2; const v = [t]; if (x % 2) v.push(2 * x); else while (v.at(-1) < x) v.push(v.at(-1) * 2); return v; }, F = A.map(forms), small = n <= 6 && F.every((f) => f.length <= 11 && f.at(-1) <= 9999) && A.reduce((a, x, i) => a + F[i].length, 0) <= 40, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const c = A.map((x) => (x % 2 ? 2 * x : x)), h = []; const less = (a, b) => c[a] > c[b] || (c[a] === c[b] && a < b), sw = (i, j) => { [h[i], h[j]] = [h[j], h[i]]; }, up = (i) => { while (i && less(h[i], h[(i - 1) >> 1])) { sw(i, (i - 1) >> 1); i = (i - 1) >> 1; } }, dn = (i) => { for (;;) { let k = 2 * i + 1; if (k >= h.length) return; if (k + 1 < h.length && less(h[k + 1], h[k])) k++; if (!less(h[k], h[i])) return; sw(i, k); i = k; } }; c.forEach((_, i) => { h.push(i); up(h.length - 1); }); let low = Math.min(...c), best = c[h[0]] - low, bc = c.slice(); const c0 = c.slice(), b0 = best, log = []; let cnt = 0; while (c[h[0]] % 2 === 0) { const i = h[0], old = c[i]; c[i] /= 2; low = Math.min(low, c[i]); dn(0); cnt++; const d = c[h[0]] - low, up2 = d < best; if (up2) { best = d; bc = c.slice(); } if (small) log.push({ i, old, now: c[i], c: c.slice(), d, best, up: up2, mx: c[h[0]], low }); }
    if (F.reduce((a, f) => a * f.length, 1) <= 4000) { let z = Infinity; const go = (i, a, b) => { if (i === n) { z = Math.min(z, b - a); return; } for (const v of F[i]) go(i + 1, Math.min(a, v), Math.max(b, v)); }; go(0, Infinity, -Infinity); if (z !== best) throw new Error(`trying every form gives ${z}, not ${best}`); } const d0 = Math.max(...A) - Math.min(...A), ti = (k) => `${k} ${k === 1 ? "time" : "times"}`;

    push(0, ["Kéo các số lại gần nhau", "Bring the numbers together"], [`Số chẵn được <b>chia đôi</b>, số lẻ được <b>nhân đôi</b>, bao nhiêu lần cũng được. Làm sao cho khoảng cách giữa số lớn nhất và nhỏ nhất <b>nhỏ nhất</b>? Lúc đầu là ${d0}.`, `Even numbers may be <b>halved</b>, odd ones <b>doubled</b>, as often as you like. Make the gap between largest and smallest <b>as small as possible</b>. It starts at ${d0}.`], small ? { c: A } : {});
    push(1, ["Lên hay xuống?", "Up or down?"], ["Mỗi lúc vừa có số nên tăng, vừa có số nên giảm. Thử mọi cách kết hợp thì <b>nhân lên khủng khiếp</b>.", "At any time some numbers should go up and others down. Trying every combination <b>multiplies out of control</b>."], small ? { c: A } : {});
    push(2, ["Đưa hết lên mức cao nhất", "Lift everything to its top"], ["Mỗi số chỉ có vài dạng. Số lẻ lên được <b>đúng một lần</b>. Nhân đôi hết số lẻ, từ đó mọi số <b>chỉ còn đường đi xuống</b>.", "Each number has only a few forms. An odd one can rise <b>just once</b>. Double all odd numbers, and from now on everything <b>can only go down</b>."], { ...(small ? { c: c0, ext: true, best: b0 } : {}), calc: [{ t: `${Math.max(...c0)} − ${Math.min(...c0)} = ${b0}`, c: "g2" }], lines: [0, 1] });
    if (small) log.forEach((e) => push(2, [`Hạ ${e.old} xuống ${e.now}`, `Lower ${e.old} to ${e.now}`], [`Chỉ hạ <b>số lớn nhất</b> mới thu hẹp được. Khoảng cách giờ là ${e.d}${e.up ? ", <b>nhỏ nhất tới giờ</b>" : `, không hơn ${e.best}`}.`, `Only lowering <b>the largest</b> can help. The gap is now ${e.d}${e.up ? ", <b>the smallest so far</b>" : `, no better than ${e.best}`}.`], { c: e.c, ext: true, mv: e.i, best: e.best, calc: [{ t: `${e.mx} − ${e.low} = ${e.d}`, c: e.up ? "g2" : "g1" }], lines: [2, 3, 4] }));
    else push(2, ["Hạ dần số lớn nhất", "Keep lowering the largest"], ["Chừng nào số lớn nhất còn chẵn thì chia đôi nó, và nhớ khoảng cách nhỏ nhất đã gặp.", "While the largest is even, halve it and remember the smallest gap seen."], { lines: [2, 3, 4] });
    push(2, ["Dừng khi số lớn nhất là số lẻ", "Stop when the largest is odd"], [`${Math.max(...c)} là số lẻ nên <b>không xuống được nữa</b>. Hạ các số khác chỉ làm khoảng cách rộng thêm.`, `${Math.max(...c)} is odd and <b>cannot go lower</b>. Lowering any other number would only widen the gap.`], { ...(small ? { c: c.slice(), ext: true, stop: true, best } : {}), lines: [2] });
    const E = small ? { c: bc, ext: true, end: true, best } : {}; push(3, [`Kết quả: ${best}`, `Result: ${best}`], [`Khoảng cách nhỏ nhất là <b>${best}</b>, với các số từ ${Math.min(...bc)} tới ${Math.max(...bc)}.`, `The smallest gap is <b>${best}</b>, with numbers from ${Math.min(...bc)} to ${Math.max(...bc)}.`], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], [`Mỗi số bị chia đôi nhiều nhất log M lần, mỗi lần một thao tác heap. Ở đây chỉ hạ ${cnt} lần.`, `Each number is halved at most log M times, one heap operation each. Here only ${ti(cnt)}.`], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Có cả hai chiều lên và xuống? <b>Đưa hết về một đầu</b> để chỉ còn một chiều, rồi luôn xử lý <b>phần tử xa nhất</b>.", "Moves go both ways? <b>Push everything to one end</b> so only one way is left, then always treat <b>the extreme element</b>."], E);
    return { answer: best, steps, F, n, small };
  },

  draw(st, g, { F, n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const K = Math.max(...F.map((f) => f.length)), u = Math.min(64, (W - 4) / K), h = 44, mx = Math.max(...st.c), mn = Math.min(...st.c), x0 = W / 2 - (K * u) / 2; F.forEach((f, i) => { const y = 24 + i * h; f.forEach((v, k) => { const on = st.c[i] === v, big = on && v === mx, lo = on && v === mn && mx !== mn; g.box(`f${i}-${k}`, x0 + (k + 0.5) * u, y, u - 7, 34, { t: String(v), size: Math.min(17, Math.floor((u - 10) / (0.6 * String(v).length))), bold: on, c: on ? (big ? "g1" : lo ? "g0" : "ink") : "line", fill: on ? (big || lo ? "tint" : "pane") : "none", dash: !on, dim: !on, on: on && (st.mv === i || (st.end && (big || lo))), r: 6 }); }); });
    const y = 24 + n * h; g.text("lg", W / 2, y, ["mỗi hàng: các dạng của một số, nhỏ tới lớn", "each row: one number's forms, small to large"], { size: 14 }); g.text("l2", W / 2, y + 22, ["cam: lớn nhất, xanh: nhỏ nhất", "orange: largest, blue: smallest"], { size: 14 }); if (st.best !== undefined) g.text("bs", W / 2, y + 48, [`khoảng cách nhỏ nhất: ${st.best}`, `smallest gap: ${st.best}`], { size: 16, bold: true, c: "g2" }); g.text("floor", 0, y + 62, "");
  },
};
