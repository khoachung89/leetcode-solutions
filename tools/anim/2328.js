const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2328, Number of Increasing Paths in a Grid. Handle the cells from the smallest value up, and each cell's count is one plus the counts of its smaller neighbours. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a grid dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 2, 4, 5], [5, 1, 2, 4], [1, 5, 5, 2]]] },
    two: { name: ["Lưới 2 × 2", "A 2 × 2 grid"], input: [[[1, 1], [3, 4]]] },
    snake: { name: ["Con rắn 1 tới 9", "A snake, 1 to 9"], input: [[[1, 2, 3], [6, 5, 4], [7, 8, 9]]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), m = R(3, 4), n = R(3, 5); return [Array.from({ length: m }, () => Array.from({ length: n }, () => R(1, 5)))]; },
  code: [
    ["xếp các ô theo giá trị tăng dần", "sort the cells by value, ascending"],
    ["với mỗi ô theo thứ tự đó:", "for each cell in that order:"],
    ["    đếm = 1 + tổng đếm của các ô kề nhỏ hơn", "    count = 1 + counts of smaller neighbours"],
    ["kết quả = tổng mọi ô, chia dư 1 000 000 007", "result = sum of all cells, modulo 1,000,000,007"],
  ],

  record([G]) {
    const m = G.length, n = G[0].length, M = 1000000007, cells = []; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) cells.push([r, c]); cells.sort((a, b) => G[a[0]][a[1]] - G[b[0]][b[1]]); const nb = (r, c) => [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([x, y]) => x >= 0 && y >= 0 && x < m && y < n && G[x][y] < G[r][c]), D = G.map((r) => r.map(() => 0)); let ans = 0; for (const [r, c] of cells) { let v = 1; for (const [x, y] of nb(r, c)) v = (v + D[x][y]) % M; D[r][c] = v; ans = (ans + v) % M; } const vals = [...new Set(cells.map(([r, c]) => G[r][c]))], small = m <= 4 && n <= 5 && vals.length <= 9 && ans < 1000 && vals.at(-1) < 1000;
    if (m * n <= 30 && ans < 20000) { let z = 0; const go = (r, c) => { z++; for (const [x, y] of nb(r, c)) go(x, y); }; for (const [r, c] of cells) go(r, c); if (z !== ans) throw new Error("walking every path disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, ["Đường đi tăng dần", "Paths that only go up"], ["Bắt đầu ở <b>ô nào cũng được</b>, mỗi bước sang ô kề có số <b>lớn hơn hẳn</b>. Một ô đứng riêng cũng là một đường. Có bao nhiêu đường?", "Start <b>anywhere</b> and step only to a neighbour with a <b>strictly larger</b> number. A single cell counts as a path too. How many paths are there?"], {});
    push(1, ["Đi thử từng đường?", "Walk every path?"], [small ? `Lưới nhỏ này đã có <b>${ans} đường</b>. Lưới lớn thì số đường <b>nhiều không đếm nổi</b>, và các đường cứ đi lại những đoạn giống nhau.` : "Số đường <b>nhiều không đếm nổi</b>, và các đường cứ đi lại những đoạn giống nhau.", small ? `This small grid already has <b>${ans} ${ans === 1 ? "path" : "paths"}</b>. Large grids have <b>far too many</b>, and paths keep retracing the same stretches.` : "There are <b>far too many</b>, and paths keep retracing the same stretches."], {});
    push(2, ["Đếm đường kết thúc tại mỗi ô", "Count paths ending at each cell"], ["Đường tới một ô hoặc <b>bắt đầu ngay đó</b>, hoặc nối từ một ô kề <b>nhỏ hơn</b>. Xét ô nhỏ trước thì lúc cần, các ô kề <b>đã tính xong</b>.", "A path to a cell either <b>starts there</b> or comes from a <b>smaller</b> neighbour. Take small cells first and those neighbours are <b>already done</b>."], { lines: [0, 1, 2] });
    if (small) for (const v of vals) { const cs = cells.filter(([r, c]) => G[r][c] === v); let ex = cs[0]; for (const c of cs) if (nb(...c).length > nb(...ex).length) ex = c; const ns = nb(...ex); push(2, [`Các ô mang số ${v}`, `Cells holding ${v}`], ns.length ? [`Ô viền đậm nhận từ <b>${ns.length} ô kề nhỏ hơn</b>, cộng 1 cho đường chỉ có mình nó.`, `The outlined cell gathers from <b>${ns.length} smaller ${ns.length === 1 ? "neighbour" : "neighbours"}</b>, plus 1 for itself alone.`] : ["Không có ô kề nào nhỏ hơn: mỗi ô chỉ có <b>1 đường</b>, là chính nó.", "No smaller neighbours: each has just <b>1 path</b>, itself."], { v, ex, ns, calc: ns.length ? [{ t: `1 + ${ns.map(([x, y]) => D[x][y]).join(" + ")} = ${D[ex[0]][ex[1]]}`, c: "g2" }] : undefined, lines: [1, 2] }); }
    else push(2, ["Từ số nhỏ tới số lớn", "From small numbers to large"], ["Mỗi ô chỉ nhìn <b>bốn ô kề</b>.", "Each cell looks at just <b>four neighbours</b>."], { lines: [1, 2] });
    const F = small ? { v: Infinity, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small ? ["Cộng số ở <b>mọi ô</b> lại.", "Add up the counts of <b>every cell</b>."] : ["Cộng mọi ô, lấy <b>số dư cho 1\u00a0000\u00a0000\u00a0007</b>.", "Add up every cell, <b>modulo 1,000,000,007</b>."], { ...F, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Tốn nhất là <b>sắp xếp các ô</b>. Phần đếm chỉ tỉ lệ với số ô.", "The <b>sort</b> costs the most. The counting itself is linear in the cells."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chỉ đi theo chiều tăng thì <b>không bao giờ quay vòng</b>, nên xét theo thứ tự giá trị là đủ cho quy hoạch động.", "Going only upwards <b>never loops</b>, so value order is all a dynamic program needs."], F);
    return { answer: ans, steps, G, D, m, n, small };
  },

  draw(st, g, { G, D, m, n, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`lưới ${m} × ${n}`, `a ${m} × ${n} grid`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(84, (W - 6) / n), h = 60, x = (c) => W / 2 + (c - (n - 1) / 2) * u, y = (r) => 34 + r * h, K = ["g0", "g1", "g3", "g4", "g2"], ex = st.ex; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) { const dn = st.v !== undefined && G[r][c] <= st.v, now = G[r][c] === st.v, me = ex && ex[0] === r && ex[1] === c, sr = (st.ns || []).some(([a, b]) => a === r && b === c); g.box(`c${r}-${c}`, x(c), y(r), u - 8, h - 8, { c: me || now ? "g2" : sr ? "g1" : dn ? "g0" : "line", fill: dn ? "tint" : "pane", on: me, r: 7, layer: 0 }); if (st.v === undefined) g.text(`v${r}-${c}`, x(c), y(r), String(G[r][c]), { size: 20, bold: true, layer: 1 }); else { g.text(`v${r}-${c}`, x(c) - u / 2 + 15, y(r) - 13, String(G[r][c]), { size: 14, c: "soft", layer: 1 }); g.text(`d${r}-${c}`, x(c) + 6, y(r) + 5, dn ? String(D[r][c]) : "", { size: 20, bold: true, c: me || now ? "g2" : sr ? "g1" : "g0", layer: 1 }); } }
    (st.ns || []).forEach(([a, b], i) => { const [r, c] = ex, v = a !== r; g.box("p" + i, (x(b) + x(c)) / 2, (y(a) + y(r)) / 2, v ? 7 : 18, v ? 18 : 7, { c: "g1", fill: "solid", r: 3, layer: 2 }); }); g.text("cap", W / 2, y(m - 1) + 50, st.v !== undefined ? ["số nhỏ: giá trị, số to: số đường", "small number: value, big: paths"] : ["mỗi ô một số", "one number per cell"], { size: 14 }); g.text("floor", 0, y(m - 1) + 66, "");
  },
};
