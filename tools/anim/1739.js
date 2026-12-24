const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1739, Building Boxes. A pyramid grows in the corner of the room, and every further box on the floor lets one more box be stacked than the last. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a box stacking visualizer.",
  samples: {
    main: { name: ["14 hộp", "14 boxes"], input: [14] },
    ten: { name: ["10 hộp", "10 boxes"], input: [10] },
    four: { name: ["4 hộp", "4 boxes"], input: [4] },
  },
  random() { return [1 + Math.floor(Math.random() * 34)]; },
  code: [
    ["sàn = 0, tổng = 0, k = 0", "floor = 0, total = 0, k = 0"],
    ["while tổng + sàn + k + 1 ≤ n:", "while total + floor + k + 1 ≤ n:"],
    ["    k += 1; sàn += k; tổng += sàn", "    k += 1; floor += k; total += floor"],
    ["for j = 1, 2, … khi tổng < n:", "for j = 1, 2, … while total < n:"],
    ["    sàn += 1; tổng += j", "    floor += 1; total += j"],
    ["return sàn", "return floor"],
  ],

  record([n]) {
    const small = n <= 35, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), hts = (k, j) => { const H = Array.from({ length: 6 }, () => Array(6).fill(0)); for (let r = 4; r >= 0; r--) for (let c = 4; c >= 0; c--) if (r + c < k || (r + c === k && r < j)) H[r][c] = 1 + Math.min(H[r + 1][c], H[r][c + 1]); return H; }, cap = (H) => H.flat().reduce((a, b) => a + b, 0);
    let fl = 0, tot = 0, k = 0; const log = []; while (tot + fl + k + 1 <= n) { k++; fl += k; tot += fl; if (small) log.push({ k, j: 0, fl, tot }); } const K = k; let j = 0; while (tot < n) { j++; fl++; tot += j; if (small) log.push({ k: K, j, fl, tot }); }
    if (small) log.forEach((e) => { if (cap(hts(e.k, e.j)) !== e.tot) throw new Error("the drawn heights do not add up"); });
    if (n <= 14) { /* every staircase-shaped floor of fewer boxes holds less */ let best = Infinity; const go = (rows, last, f) => { if (f) { const H = Array.from({ length: 8 }, () => Array(16).fill(0)); for (let r = rows.length - 1; r >= 0; r--) for (let c = rows[r] - 1; c >= 0; c--) H[r][c] = 1 + Math.min(H[r + 1][c], H[r][c + 1]); if (cap(H) >= n) best = Math.min(best, f); } if (rows.length < 7) for (let x = 1; x <= last && f + x <= 9; x++) go([...rows, x], x, f + x); }; go([], 9, 0); if (best !== fl) throw new Error(`trying every floor gives ${best}, not ${fl}`); }
    const S = small ? { H: hts(0, 0) } : {}, sp = (x, s) => String(x).replace(/\B(?=(\d{3})+$)/g, s), N = [sp(n, "\u00a0"), sp(n, ",")], bx = (x) => `${x} ${x === 1 ? "box" : "boxes"}`;
    push(0, ["Xếp hộp vào góc phòng", "Stack boxes in a corner"], [`Có <b>${N[0]} hộp</b>. Hộp nào có hộp khác đè lên thì <b>cả bốn mặt bên</b> phải kề tường hoặc kề hộp khác. Ít nhất mấy hộp <b>chạm sàn</b>?`, `There ${n === 1 ? "is" : "are"} <b>${N[1]} ${n === 1 ? "box" : "boxes"}</b>. A box may carry another only if <b>all four sides</b> touch a wall or a box. How few boxes must <b>touch the floor</b>?`], S);
    push(1, ["Chồng thẳng lên thì sao?", "Why not one tall tower?"], ["Một cột hộp có mặt bên <b>để trống</b>, nên không chồng được. Còn thử mọi cách xếp thì <b>quá nhiều</b>.", "A lone tower has <b>open sides</b>, so nothing can go on top. And trying every arrangement is <b>far too many</b>."], S);
    push(2, ["Kim tự tháp trong góc", "A pyramid in the corner"], ["Hai bức tường đỡ sẵn hai mặt, nên xếp <b>dồn vào góc</b>. Nhìn từ trên xuống: mỗi ô là một chồng, số là <b>chiều cao</b>. Ô càng gần góc càng cao.", "Two walls already cover two sides, so pile <b>into the corner</b>. Seen from above: each cell is a stack, its number the <b>height</b>. Nearer the corner is taller."], { ...S, lines: [0] });
    if (small) log.forEach((e) => { const H = hts(e.k, e.j); push(2, e.j ? [`Thêm hộp sàn thứ ${e.j}`, `Extra floor box ${e.j}`] : [`Kim tự tháp ${e.k} tầng`, `A pyramid ${e.k} high`], e.j ? [`Đặt thêm một hộp xuống sàn ở viền mới. Nó cho chứa thêm <b>${e.j} hộp</b>${e.j > 1 ? ", tính cả nó" : ""}. ${e.tot >= n ? `Đủ chỗ cho ${n} hộp.` : "Chưa đủ."}`, `Put one more box on the floor along the new edge. It makes room for <b>${e.j} more</b>${e.j > 1 ? ", itself included" : ""}. ${e.tot >= n ? `Now ${bx(n)} fit${n === 1 ? "s" : ""}.` : "Not enough yet."}`] : e.k === 1 ? [`Một hộp ở góc: <b>1 hộp chạm sàn</b>, chưa chồng gì được.`, `One box in the corner: <b>1 on the floor</b>, nothing on top yet.`] : [`Thêm ${e.k} hộp dưới sàn, mỗi chồng cũ cao thêm 1: chứa <b>${e.tot} hộp</b> trên <b>${e.fl} hộp sàn</b>.${e.tot === n ? " Vừa đúng!" : ""}`, `${bx(e.k)} more on the floor, and every old stack grows by 1: <b>${bx(e.tot)}</b> on <b>${e.fl}</b> on the floor.${e.tot === n ? " Exactly right!" : ""}`], { H, prev: log[log.indexOf(e) - 1] ? hts(log[log.indexOf(e) - 1].k, log[log.indexOf(e) - 1].j) : hts(0, 0), fl: e.fl, tot: e.tot, lines: e.j ? [3, 4] : [1, 2] }); });
    else push(2, ["Lớn nhất có thể, rồi thêm dần", "As big as fits, then add"], [`Dựng kim tự tháp <b>${sp(K, "\u00a0")} tầng</b>, lớn nhất mà chưa quá n. Rồi thêm <b>${sp(j, "\u00a0")} hộp sàn</b>: hộp thứ j cho chứa thêm j hộp.`, `Build a pyramid <b>${sp(K, ",")} high</b>, the largest within n. Then add <b>${sp(j, ",")} floor boxes</b>: the j-th makes room for j more.`], { lines: [1, 2, 3, 4] });
    const L = log.at(-1), E = small ? { H: hts(L.k, L.j), fl, tot, end: true } : {}; push(3, [`Kết quả: ${sp(fl, "\u00a0")}`, `Result: ${sp(fl, ",")}`], [`Ít nhất <b>${sp(fl, "\u00a0")} hộp</b> chạm sàn.`, `At least <b>${sp(fl, ",")} ${fl === 1 ? "box touches" : "boxes touch"}</b> the floor.`], { ...E, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Tháp k tầng chứa cỡ <b>k³ / 6</b> hộp. Một tỉ hộp chỉ cần chưa tới 2000 vòng cho mỗi giai đoạn.", "A pyramid k high holds about <b>k³ / 6</b> boxes. A billion boxes takes under 2000 rounds per phase."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm <b>hình đẹp nhất</b> trước, dựng tới mức lớn nhất, rồi xem <b>mỗi viên thêm vào được lợi bao nhiêu</b>.", "Find the <b>best full shape</b> first, build it as large as fits, then ask <b>what each extra piece gains</b>."], E);
    return { answer: fl, steps, n, small, D: small ? Math.min(5, K + (j ? 1 : 0)) : 0 };
  },

  draw(st, g, { n, small, D }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0")} hộp`, `${String(n).replace(/\B(?=(\d{3})+$)/g, ",")} boxes`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = D > 4 ? 44 : 52, d = Math.max(D, 2), x0 = W / 2 - (d * u) / 2, y0 = 36, col = ["pane", "g0", "g0", "g3", "g1", "red"]; g.text("wt", x0 + (d * u) / 2, 12, ["tường", "wall"], { size: 14 }); g.text("wl", x0 - 14, y0 + (d * u) / 2, ["tường", "wall"], { size: 14, a: "end" }); g.line("w1", x0 - 5, y0 - 6, x0 + d * u + 6, y0 - 6, { c: "ink", w: 5 }); g.line("w2", x0 - 5, y0 - 6, x0 - 5, y0 + d * u + 6, { c: "ink", w: 5 });
    for (let r = 0; r < d; r++) for (let c = 0; c < d; c++) { const h = st.H[r][c], up = st.prev && h > st.prev[r][c]; g.box(`c${r}-${c}`, x0 + (c + 0.5) * u, y0 + (r + 0.5) * u, u - 6, u - 6, { t: h ? String(h) : "", size: 20, bold: true, c: !h ? "line" : st.end ? "g2" : up ? "g1" : "g0", fill: h ? "tint" : "none", on: up, dash: !h, r: 5 }); }
    const y = y0 + d * u + 26; if (st.tot) { g.box("fl", W / 2 - 82, y + 6, 152, 32, { t: [`chạm sàn: ${st.fl}`, `on the floor: ${st.fl}`], size: 15, bold: true, c: st.end ? "g2" : "g0", fill: "pane", r: 6 }); g.box("tt", W / 2 + 82, y + 6, 152, 32, { t: [`chứa: ${st.tot} / ${n}`, `room: ${st.tot} / ${n}`], size: 15, bold: true, c: st.tot >= n ? "g2" : "soft", fill: "pane", r: 6 }); } g.text("floor", 0, y + 26, "");
  },
};
