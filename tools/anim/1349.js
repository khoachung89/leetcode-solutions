const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1349, Maximum Students Taking Exam. Every row has a few allowed seatings, and each one takes the best seating of the row in front that it cannot copy from. Viewers play, pause, step or scrub, switch language, change speed and try random classrooms. It reads like a seating chart and bitmask dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["#", ".", ".", ".", "."], [".", "#", ".", "#", "#"], [".", "#", "#", ".", "."]]] },
    full: { name: ["Không ghế nào hỏng", "No broken seats"], input: [[[".", ".", ".", "."], [".", ".", ".", "."], [".", ".", ".", "."]]] },
    few: { name: ["Nhiều ghế hỏng", "Many broken seats"], input: [[["#", ".", "#", "#", "."], [".", "#", "#", ".", "#"], ["#", ".", "#", "#", "."]]] },
  },
  random() { const c = 4 + Math.floor(Math.random() * 2); return [Array.from({ length: 3 }, () => Array.from({ length: c }, () => (Math.random() < 0.3 ? "#" : ".")))]; },
  code: [
    ["dp = {hàng trống: 0}", "dp = {empty row: 0}"],
    ["for row in seats:            # từ hàng đầu lớp", "for row in seats:            # from the front"],
    ["    for mỗi cách ngồi mask của hàng này:", "    for each seating mask of this row:"],
    ["        if mask dùng ghế hỏng or có hai người sát nhau: bỏ", "        if mask uses a broken seat or two sit side by side: skip"],
    ["        best = max(dp[prev]) với prev không nằm chéo trước mask", "        best = max(dp[prev]) with prev not diagonally ahead of mask"],
    ["        new_dp[mask] = best + số người trong mask", "        new_dp[mask] = best + students in mask"],
    "    dp = new_dp",
    "return max(dp.values())",
  ],

  record([seats]) {
    const R = seats.length, C = seats[0].length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), bits = (m) => { let k = 0; for (; m; m >>= 1) k += m & 1; return k; }, hit = (m, p) => (m & (p << 1)) | (m & (p >> 1));
    const free = seats.map((r) => r.reduce((a, x, c) => a | (x === "." ? 1 << c : 0), 0)), ok = free.map((f) => [...Array(1 << C).keys()].filter((m) => !(m & ~f) && !(m & (m >> 1)))); let dp = new Map([[0, 0]]); const all = [], par = [];
    ok.forEach((ms) => { const z = new Map(), q = new Map(); for (const m of ms) { let b = -1; for (const [p, v] of dp) if (!hit(m, p) && v > b) { b = v; q.set(m, p); } if (b >= 0) z.set(m, b + bits(m)); } dp = z; all.push(z); par.push(q); });
    const ans = Math.max(...dp.values()), plan = Array(R); plan[R - 1] = [...dp.keys()].find((m) => dp.get(m) === ans); for (let r = R - 1; r > 0; r--) plan[r - 1] = par[r].get(plan[r]);
    const gr = []; ok.forEach((ms, r) => gr.push(ms.reduce((a, m) => (!(r && hit(m, gr[r - 1])) && bits(m) > bits(a) ? m : a), 0))); const gt = gr.reduce((a, m) => a + bits(m), 0), total = free.reduce((a, f) => a + bits(f), 0), big = R > 4 || C > 6;
    if (total <= 16) { const go = (i, on) => { if (i === R * C) return 0; const r = Math.floor(i / C), c = i % C; let b = go(i + 1, on); if (seats[r][c] === "." && !(c && on.has(i - 1)) && !(r && c && on.has(i - C - 1)) && !(r && c < C - 1 && on.has(i - C + 1))) { on.add(i); b = Math.max(b, 1 + go(i + 1, on)); on.delete(i); } return b; }; const b = go(0, new Set()); if (b !== ans) throw new Error(`trying every seating gives ${b}, not ${ans}`); }

    push(0, ["Xếp chỗ thi", "Seat the exam"], ["Mỗi người nhìn được bài của người <b>bên trái, bên phải, chéo trước trái và chéo trước phải</b>. Ghế gạch chéo thì hỏng. Xếp được nhiều nhất mấy người?", "Each student can see the papers <b>to the left, to the right, and diagonally ahead on both sides</b>. Crossed seats are broken. How many can sit at most?"], { look: true });
    push(1, ["Lấp đầy từng hàng?", "Fill row after row?"], gt < ans ? [`Hàng nào cũng nhồi <b>đông nhất có thể</b> thì được <b>${gt} người</b>. Hàng trước đông có thể <b>chặn mất ghế</b> của hàng sau.`, `Packing each row <b>as full as possible</b> seats <b>${gt}</b>. A full row can <b>block the seats</b> behind it.`] : [`Hàng nào cũng nhồi <b>đông nhất có thể</b> thì ở đây được ${gt} người, may là tốt nhất. Lớp khác thì hàng trước đông có thể <b>chặn mất ghế</b> phía sau.`, `Packing each row <b>as full as possible</b> seats ${gt} here, luckily the best. In other rooms a full row can <b>block the seats</b> behind it.`], { plan: gr, bad: gt < ans });
    push(2, ["Chỉ cần nhớ một hàng", "Remember just one row"], ["Một hàng chỉ đụng <b>hàng ngay trước nó</b>. Với mỗi cách ngồi của hàng trước, nhớ <b>số người nhiều nhất tới đó</b> là đủ.", "A row only clashes with <b>the row right in front</b>. For each seating of that row, it is enough to keep <b>the most students so far</b>."], { plan: [], lines: [0, 1] });
    if (!big) ok.forEach((ms, r) => { const z = all[r], f = plan[r]; if (r) { const pv = [...all[r - 1]], fit = pv.filter(([p]) => !hit(f, p)), b = all[r - 1].get(par[r].get(f)), k = bits(f); push(2, [`Hàng ${r + 1}: thử một cách ngồi`, `Row ${r + 1}: try one seating`], [`Ngồi như hình (${k} người) thì ${fit.length === pv.length ? "<b>hợp với mọi cách</b> của hàng trước" : `chỉ hợp với <b>${fit.length} trong ${pv.length} cách</b> của hàng trước`}. Lấy cách đông nhất: ${b}.`, `Seated like this (${k} ${k === 1 ? "student" : "students"}), it fits ${fit.length === pv.length ? "<b>every seating</b> in front" : `only <b>${fit.length} of the ${pv.length} seatings</b> in front`}. Take the fullest: ${b}.`], { plan: [...Array(r - 1).fill(0), par[r].get(f), f], row: r, chips: r - 1, clash: f, from: par[r].get(f), calc: [{ t: `${b} + ${k} = ${b + k}`, c: "g1" }], lines: [2, 4, 5] }); }
      const mx = Math.max(...z.values()); push(2, [`Hàng ${r + 1}: mọi cách ngồi`, `Row ${r + 1}: every seating`], r ? [`Làm vậy cho <b>cả ${ms.length} cách</b> của hàng ${r + 1}. Số dưới mỗi cách là tổng nhiều nhất tới đây.`, `Do the same for <b>all ${ms.length} ${ms.length === 1 ? "seating" : "seatings"}</b> of row ${r + 1}. Below each is the most students so far.`] : [`Bỏ cách dùng ghế hỏng hay có hai người sát nhau, còn <b>${ms.length} cách</b>. Số bên dưới là số người.`, `Without broken seats or two side by side, <b>${ms.length} ${ms.length === 1 ? "seating" : "seatings"}</b> ${ms.length === 1 ? "is" : "are"} left. Below each is its number of students.`], { plan: [], row: r, chips: r, top: mx, lines: r ? [2, 3, 4, 5, 6] : [2, 3, 5, 6] }); });
    const E = { plan };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], [`Số lớn nhất ở hàng cuối là <b>${ans} người</b>. Lần ngược lại thì được cách xếp này.`, `The largest number in the last row is <b>${ans} ${ans === 1 ? "student" : "students"}</b>. Tracing back gives this seating.`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi hàng tối đa 8 ghế nên chỉ có <b>55 cách ngồi</b> hợp lệ. So từng cặp cách của hai hàng liền nhau là rất nhẹ.", "A row has at most 8 seats, so only <b>55 seatings</b> are allowed. Comparing pairs from two neighbouring rows is cheap."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bảng hẹp mà hàng này chỉ đụng <b>hàng kề</b>? Coi <b>cả hàng là một trạng thái</b> rồi đi từng hàng một.", "A narrow grid where a row only touches <b>its neighbour</b>? Treat <b>a whole row as one state</b> and go row by row."], E);
    return { answer: ans, steps, seats, R, C, all, hit };
  },

  draw(st, g, { seats, R, C, all, hit }) {
    const { W } = g, side = W > 640, s = Math.min(side ? 46 : 40, (side ? 440 : W - 70) / C, 200 / R), gx = side && st.chips !== undefined ? 60 + (C * s) / 2 + 30 : W / 2, X = (c) => gx + (c - (C - 1) / 2) * s, y0 = 40, Y = (r) => y0 + (r + 0.5) * s;
    g.box("bd", gx, 12, C * s, 20, { t: ["bảng", "board"], size: 14, fill: "tint", c: "soft", r: 3 });
    let lk; if (st.look) { let bs = -1; for (let r = 1; r < R; r++) for (let c = 0; c < C; c++) if (seats[r][c] === ".") { const k = (c > 0) + (c < C - 1); if (k > bs) { bs = k; lk = [r, c]; } } }
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const br = seats[r][c] === "#", on = !!(st.plan?.[r] >> c & 1) || (lk && lk[0] === r && lk[1] === c), seen = lk && ((r === lk[0] && Math.abs(c - lk[1]) === 1) || (r === lk[0] - 1 && Math.abs(c - lk[1]) === 1)), cur = st.clash !== undefined && r === st.row; g.box(`s${r}_${c}`, X(c), Y(r), s - 7, s - 7, { t: br ? "×" : "", size: 18, c: on ? (cur || lk ? "g1" : "g0") : seen ? "red" : "soft", fill: on ? "solid" : seen ? "tint" : br ? "none" : "pane", dim: br && !seen, dash: br, r: 5 }); }
    if (st.row !== undefined) g.text("ar", X(0) - s / 2 - 8, Y(st.row), [`h. ${st.row + 1}`, `row ${st.row + 1}`], { size: 14, a: "end", bold: true, c: "g1" });
    if (st.chips !== undefined) { const ms = [...all[st.chips]], cz = Math.min(15, 66 / C), cw = C * cz + 18, x1 = side ? gx + (C * s) / 2 + 50 : 0, room = side ? W - x1 : W, per = Math.min(ms.length, Math.floor(room / cw)), ox = side ? x1 : (W - per * cw) / 2, top = side ? 34 : y0 + R * s + 30, sh = ms.slice(0, per * 3);
      g.text("ct", side ? x1 + 9 : W / 2, top - 20, [`các cách ngồi của hàng ${st.chips + 1}`, `seatings of row ${st.chips + 1}`], { size: 14, a: side ? "start" : undefined });
      sh.forEach(([m, v], i) => { const x = ox + ((i % per) + 0.5) * cw, y = top + Math.floor(i / per) * 52 + 6, no = st.clash !== undefined && hit(st.clash, m), pk = st.clash !== undefined ? m === st.from : v === st.top; g.box("m" + i, x, y + 13, cw - 6, 46, { t: "", c: pk ? (st.clash !== undefined ? "g1" : "g2") : "soft", fill: pk ? "tint" : "none", on: pk, dim: !!no, r: 5, layer: 0 }); for (let c = 0; c < C; c++) g.box(`m${i}_${c}`, x + (c - (C - 1) / 2) * cz, y, cz - 3, cz - 3, { t: "", c: m >> c & 1 ? (no ? "red" : "g0") : "soft", fill: m >> c & 1 ? "solid" : "pane", dim: !!no, r: 2 }); g.text("v" + i, x, y + 22, no ? "×" : String(v), { size: 16, bold: true, c: no ? "red" : "ink" }); }); }
    g.text("floor", 0, y0 + R * s + 6, "");
  },
};
