const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1402, Reducing Dishes. Each dish put in front of the menu makes every chosen dish count once more, drawn as a growing staircase. Viewers play, pause, step or scrub, switch language, change speed and try random menus. It reads like a greedy prefix sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, -8, 0, 5, 3, -9]] },
    plus: { name: ["Toàn món ngon", "All good dishes"], input: [[4, 3, 2]] },
    minus: { name: ["Toàn món dở", "All bad dishes"], input: [[-1, -4, -5]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 2) }, () => Math.floor(Math.random() * 15) - 7)]; },
  code: [
    ["dishes.sort(reverse=True)      # ngon nhất trước", "dishes.sort(reverse=True)      # best first"],
    "total = suffix = 0",
    "for s in dishes:",
    ["    suffix += s                # tổng các món đã chọn", "    suffix += s                # sum of the chosen dishes"],
    "    if suffix <= 0: break",
    "    total += suffix",
    "return total",
  ],

  record([sat]) {
    const n = sat.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), a = [...sat].sort((x, y) => y - x), m = (x) => (x < 0 ? "−" + -x : String(x)), plus = (x) => (x < 0 ? ` − ${-x}` : ` + ${x}`), sums = []; let suf = 0, total = 0, stop = -1; for (let i = 0; i < n; i++) { suf += a[i]; if (suf <= 0) { stop = i; break; } sums.push(suf); total += suf; }
    if (n <= 12) { let z = 0; for (let b = 0; b < 1 << n; b++) { let t = 0, s = 0; for (let i = n - 1; i >= 0; i--) if ((b >> i) & 1) s += ++t * a[i]; z = Math.max(z, s); } if (z !== total) throw new Error(`trying every menu gives ${z}, not ${total}`); }
    const k = sums.length, pos = a.filter((x) => x > 0), pt = pos.reduce((s, x, i) => s + x * (pos.length - i), 0), small = n <= 8, neg = a.slice(0, k).some((x) => x <= 0);

    push(0, ["Chọn món và thứ tự nấu", "Pick dishes and an order"], ["Mỗi món có điểm ngon, có thể âm. Món nấu thứ t được <b>điểm × t</b>. Được bỏ bớt món và tự xếp thứ tự: tổng lớn nhất là bao nhiêu?", "Each dish has a score, maybe negative. The dish cooked at place t gives <b>score × t</b>. You may drop dishes and choose the order: what is the largest total?"], {});
    push(1, ["Chỉ nấu món điểm dương?", "Only cook positive ones?"], neg ? [`Bỏ hết món không dương thì chỉ được <b>${pt}</b>. Nấu một món hơi dở trước sẽ <b>đẩy các món ngon lùi lại</b>, mỗi món được nhân thêm một lần.`, `Dropping every dish that is not positive gives only <b>${pt}</b>. A slightly bad dish cooked first <b>pushes the good ones later</b>, so each counts once more.`] : pos.length ? [`Lần này được <b>${pt}</b> và may là đúng. Nhưng một món hơi dở nấu trước có thể <b>đẩy các món ngon lùi lại</b> và được nhiều hơn.`, `Here it gives <b>${pt}</b> and happens to be right. But a slightly bad dish cooked first can <b>push good ones later</b> and win more.`] : ["Ở đây <b>không có món dương nào</b>, nên không nấu gì là tốt nhất.", "Here <b>no dish is positive</b>, so cooking nothing is best."], {});
    push(2, ["Món ngon để sau", "Good dishes go last"], ["Món càng ngon càng nên nấu sau để được nhân nhiều. Vậy xét từ <b>món ngon nhất</b>, mỗi món mới chèn vào <b>đầu thực đơn</b>.", "The better a dish, the later it should come, to be multiplied more. So go from <b>the best dish</b> down and put each new one <b>at the front</b>."], { sorted: true, k: 0, lines: [0, 1] });
    let run = 0; if (small) for (let i = 0; i < k; i++) { const old = run; run += sums[i]; push(2, [`Thêm món ${m(a[i])}`, `Add dish ${m(a[i])}`], i ? [`Chèn vào đầu thì các món đã chọn <b>lùi một bậc</b>, tức là mỗi món được tính thêm một lần. Tổng tăng thêm <b>${sums[i]}</b>.`, `With it in front, every chosen dish <b>moves one place later</b>, so each counts once more. The total grows by <b>${sums[i]}</b>.`] : [`Mới có một món, được tính một lần: <b>${sums[i]}</b>.`, `Only one dish so far, counted once: <b>${sums[i]}</b>.`], { sorted: true, k: i + 1, total: run, calc: [...(i ? [{ t: `${sums[i - 1]}${plus(a[i])} = ${sums[i]}`, c: "g1" }] : []), { t: `${old} + ${sums[i]} = ${run}`, c: "g2" }], lines: [2, 3, 5] }); }
    else push(2, ["Thêm từng món", "Add dish after dish"], ["Mỗi món thêm vào làm tổng tăng đúng bằng <b>tổng các món đã chọn</b>.", "Each added dish raises the total by <b>the sum of all chosen dishes</b>."], { lines: [2, 3, 4, 5] });
    if (small) push(2, stop >= 0 ? [`Món ${m(a[stop])}: dừng`, `Dish ${m(a[stop])}: stop`] : ["Hết món", "No dishes left"], stop >= 0 ? [`Thêm món này thì tổng các món đã chọn là <b>${m(suf)}</b>, không còn lợi. Các món sau còn dở hơn nên <b>dừng luôn</b>.`, `With this one the chosen dishes sum to <b>${m(suf)}</b>, so it does not pay. Later dishes are no better, so <b>stop here</b>.`] : ["Món nào thêm vào cũng có lợi, nên <b>nấu hết</b>.", "Every dish was worth adding, so <b>cook them all</b>."], { sorted: true, k, total, bad: stop, calc: stop >= 0 ? [{ t: `${stop ? sums[stop - 1] : 0}${plus(a[stop])} = ${m(suf)}`, c: "red" }] : [], lines: stop >= 0 ? [2, 3, 4] : [2] });
    const E = { sorted: true, k, total, win: true };
    push(3, [`Kết quả: ${total}`, `Result: ${total}`], k ? (small ? [`Nấu theo thứ tự ${a.slice(0, k).reverse().map(m).join(", ")}: được <b>${total}</b>.`, `Cook them in the order ${a.slice(0, k).reverse().map(m).join(", ")}: <b>${total}</b>.`] : [`Nấu ${k} món, được <b>${total}</b>.`, `Cook ${k} dishes for <b>${total}</b>.`]) : ["Không nấu món nào là tốt nhất: <b>0</b>.", "Cooking nothing is best: <b>0</b>."], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp rồi đi qua một lượt: <b>n log n</b>.", "Sort, then one pass: <b>n log n</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng tính lại cả tổng. Hãy hỏi <b>thêm một món thì tổng tăng bao nhiêu</b>, còn dương là còn thêm.", "Do not recompute the whole total. Ask <b>how much one more dish adds</b>, and go on while that is positive."], E);
    return { answer: total, steps, n, sat, a, sums, m };
  },

  draw(st, g, { n, sat, a, sums, m }) {
    const { W } = g, side = W > 640; if (n > 8) { g.text("big", W / 2, 60, [`${n} món ăn`, `${n} dishes`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const right = side ? 90 : 62, u = Math.min(side ? 66 : 46, (W - right - 6) / n), x0 = (W - right - u * n) / 2, k = st.k || 0, H = 33, top = 88, col = st.win ? "g2" : "g0";
    const order = st.sorted ? null : [...sat.keys()], X = (p) => x0 + (p + 0.5) * u, idx = [...sat.keys()].sort((p, q) => sat[q] - sat[p] || p - q);
    sat.forEach((v, i) => { const r = idx.indexOf(i), p = order ? i : n - 1 - r, on = st.sorted && r < k, bad = r === st.bad, nw = on && r === k - 1 && !st.win; g.box("d" + i, X(p), 24, u - 6, 38, { t: m(v), size: 18, bold: true, c: bad ? "red" : on ? (nw ? "g1" : col) : "soft", fill: bad || on ? "tint" : "pane", on: !!(bad || nw), dim: st.sorted && !on && !bad && (st.win || k > 0), r: 8 }); if (on) g.text("t" + i, X(p), 57, `× ${k - r}`, { size: 14, bold: true, c: nw ? "g1" : col }); });
    if (k) { g.text("hs", x0 + n * u + right / 2 + 2, 57, side ? ["tổng hàng", "row sum"] : ["tổng", "sum"], { size: 14 }); }
    for (let r = 0; r < k; r++) { const y = top + r * H, nw = r === k - 1 && !st.win; for (let c = 0; c <= r; c++) g.box(`c${r}-${c}`, X(n - 1 - c), y, u - 6, H - 5, { t: m(a[c]), size: 15, c: nw ? "g1" : col, fill: "tint", r: 5, bold: nw }); g.text("s" + r, x0 + n * u + right / 2 + 2, y, String(sums[r]), { size: 17, bold: true, c: nw ? "g1" : col }); }
    const foot = top + Math.max(1, Math.min(n, sums.length)) * H + 12; if (st.total !== undefined) g.text("tot", W / 2, foot, [`tổng: ${st.total}`, `total: ${st.total}`], { size: 17, bold: true, c: st.win ? "g2" : "ink" }); g.text("floor", 0, foot + 16, "");
  },
};
