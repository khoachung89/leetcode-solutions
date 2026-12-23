const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 741, Cherry Pickup. Two walkers cross a grid of cherries and thorns at the same time, one diagonal per step, and a table keeps the best total for every pair of rows. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 0], [1, 1, 0, 0], [-1, 1, 1, 1], [-1, 1, 0, 1]]] },
    small: { name: ["Lưới 3 × 3", "3 × 3 grid"], input: [[[0, 1, -1], [1, 0, -1], [1, 1, 1]]] },
    shut: { name: ["Bị gai chặn", "Blocked by thorns"], input: [[[1, 1, -1], [1, -1, 1], [-1, 1, 1]]] },
  },
  random() {
    const n = 3 + Math.floor(Math.random() * 2), grid = Array.from({ length: n }, () => Array.from({ length: n }, () => { const x = Math.random(); return x < .13 ? -1 : x < .62 ? 1 : 0; }));
    grid[0][0] = Math.max(0, grid[0][0]);
    grid[n - 1][n - 1] = Math.max(0, grid[n - 1][n - 1]);
    return [grid];
  },
  code: [
    "dp[0][0] = grid[0][0]           # dp[r1][r2]",
    "for k in range(1, 2 * n - 1):",
    ["    nxt = table(-inf)           # hai người đã đi k bước", "    nxt = table(-inf)           # both walkers have made k steps"],
    "    for r1, r2 in pairs_on_diagonal(k):   # r1 <= r2",
    ["        if thorn(r1, k - r1) or thorn(r2, k - r2): continue  # gặp gai", "        if thorn(r1, k - r1) or thorn(r2, k - r2): continue  # a thorn"],
    "        best = max(dp[r1][r2], dp[r1 - 1][r2],",
    "                   dp[r1][r2 - 1], dp[r1 - 1][r2 - 1])",
    "        gain = grid[r1][k - r1]",
    ["        if r1 != r2:            # cùng ô thì chỉ tính một lần", "        if r1 != r2:            # same cell: count it once"],
    "            gain += grid[r2][k - r2]",
    "        nxt[r1][r2] = best + gain",
    "    dp = nxt",
    "return max(0, dp[n - 1][n - 1])",
  ],

  record([G]) {
    const n = G.length, NO = -Infinity, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // One best trip on a grid, as a list of cells.
    const trip = (grid) => {
      const d = grid.map((row) => row.map(() => NO));
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (grid[r][c] >= 0) d[r][c] = r + c ? Math.max(r ? d[r - 1][c] : NO, c ? d[r][c - 1] : NO) + grid[r][c] : grid[0][0];
      if (d[n - 1][n - 1] === NO) return null;
      const path = [[n - 1, n - 1]];
      for (let r = n - 1, c = n - 1; r + c;) { if (r && d[r - 1][c] === d[r][c] - grid[r][c]) r--; else c--; path.unshift([r, c]); }
      return { sum: d[n - 1][n - 1], path };
    };
    const layers = [G.map((row) => row.map(() => NO))];
    layers[0][0][0] = G[0][0];
    for (let k = 1; k < 2 * n - 1; k++) {
      const was = layers[k - 1], now = G.map((row) => row.map(() => NO)), lo = Math.max(0, k - n + 1), hi = Math.min(n - 1, k);
      for (let a = lo; a <= hi; a++) for (let b = a; b <= hi; b++) {
        if (G[a][k - a] < 0 || G[b][k - b] < 0) continue;
        const best = Math.max(was[a][b], a ? was[a - 1][b] : NO, b ? was[a][b - 1] : NO, a && b ? was[a - 1][b - 1] : NO);
        if (best > NO) now[a][b] = best + G[a][k - a] + (a !== b ? G[b][k - b] : 0);
      }
      layers.push(now);
    }
    const end = layers[2 * n - 2][n - 1][n - 1], answer = Math.max(0, end), reach = end > NO;
    // Best way to a pair, followed back through the layers.
    const trail = (k, a, b) => {
      const out = [[a, b]];
      for (; k; k--) {
        const want = layers[k][a][b] - G[a][k - a] - (a !== b ? G[b][k - b] : 0);
        [a, b] = [[a, b], [a - 1, b], [a, b - 1], [a - 1, b - 1]].map(([x, y]) => x > y ? [y, x] : [x, y]).find(([x, y]) => x >= 0 && layers[k - 1][x][y] === want);
        out.unshift([a, b]);
      }
      return { A: out.map(([x], i) => [x, i - x]), B: out.map(([, y], i) => [y, i - y]) };
    };
    const all = G.flat(), cherries = all.filter((x) => x > 0).length, thorns = all.filter((x) => x < 0).length, last = `${n - 1}, ${n - 1}`;

    push(0, ["Đi hái cherry, cả đi lẫn về", "Pick cherries, there and back"], [`Lưới ${n} × ${n} có <b>${cherries}</b> quả cherry${thorns ? ` và ${thorns} ô gai (×) không vào được` : ""}. Đi từ góc trên trái tới góc dưới phải, rồi quay về.`, `This ${n} × ${n} grid has <b>${cherries}</b> cherr${cherries === 1 ? "y" : "ies"}${thorns ? ` and ${thorns} thorn cell${thorns === 1 ? "" : "s"} (×) nobody can enter` : ""}. Walk from the top left to the bottom right, then come back.`], { ends: true });
    push(0, ["Luật đi", "The rules"], ["Lượt đi chỉ sang <b>phải</b> hoặc <b>xuống</b>. Lượt về chỉ sang trái hoặc lên. Mỗi quả hái được một lần. Hái nhiều nhất được mấy quả?", "Going out, move only <b>right</b> or <b>down</b>. Coming back, only left or up. Each cherry can be picked once. How many at most?"], { ends: true });

    const one = trip(G);
    if (one) {
      const left = G.map((r) => [...r]);
      one.path.forEach(([r, c]) => { left[r][c] = 0; });
      const two = trip(left), total = one.sum + two.sum, lost = cherries - total;
      push(1, ["Tham lam: lượt đi tốt nhất trước", "Greedy: the best trip out first"], [`Một lượt đi tốt nhất hái được <b>${one.sum}</b> quả. Hái xong, các ô đó trống.`, `A best single trip picks <b>${one.sum}</b>. Those cells are empty afterwards.`], { A: one.path, got: one.path, calc: [{ t: [`Lượt đi: <strong>${one.sum}</strong>`, `Out: <strong>${one.sum}</strong>`], c: "g0" }] });
      push(1, total < answer ? ["Lượt về đành chịu thiệt", "The trip back pays for it"] : ["Rồi lượt về tốt nhất", "Then the best trip back"], total < answer ? [`Lượt về giỏi lắm chỉ thêm được ${two.sum}. Tổng <b>${total}</b>, trong khi đáp án là <b>${answer}</b>. Tốt nhất từng lượt không có nghĩa là tốt nhất cả hai.`, `The way back can add only ${two.sum}. That makes <b>${total}</b>, while the answer is <b>${answer}</b>. The best of each trip is not the best of both.`] : [`Thêm được ${two.sum}, tổng ${total}. Lưới này may mắn đúng, nhưng <b>không phải lưới nào cũng vậy</b>: lượt đi có thể làm lượt về bị thiệt.`, `It adds ${two.sum}, making ${total}. This grid happens to be fine, but <b>not every grid is</b>: the trip out can spoil the trip back.`], { A: one.path, B: two.path, got: [...one.path, ...two.path], calc: [{ t: [`Lượt đi: <strong>${one.sum}</strong>`, `Out: <strong>${one.sum}</strong>`], c: "g0" }, { t: [`Lượt về: <strong>${two.sum}</strong>`, `Back: <strong>${two.sum}</strong>`], c: "g1" }] });
    } else push(1, ["Không tới được góc kia", "The far corner is out of reach"], ["Gai chặn hết mọi đường, nên đáp án phải là <b>0</b>. Thuật toán cần tự nhận ra điều này.", "Thorns block every way, so the answer must be <b>0</b>. The algorithm has to notice this by itself."], { ends: true });
    let ways = 1;
    for (let i = 1; i < n; i++) ways = ways * (n - 1 + i) / i;
    push(1, ["Thử mọi cặp đường đi?", "Try every pair of trips?"], [`Lưới ${n} × ${n} có ${ways} đường đi, tức ${ways} × ${ways} = <b>${ways * ways}</b> cặp. Với lưới 50 × 50 là hơn 10⁵⁶ cặp.`, `A ${n} × ${n} grid has ${ways} way${ways === 1 ? "" : "s"} across, so ${ways} × ${ways} = <b>${ways * ways}</b> pair${ways === 1 ? "" : "s"}. A 50 × 50 grid has over 10⁵⁶ pairs.`], { ends: true });

    push(2, ["Lật ngược lượt về", "Turn the trip back around"], ["Đọc ngược lại, lượt về cũng là một đường từ góc trên trái xuống góc dưới phải. Vậy hãy cho <b>hai người A và B cùng xuất phát</b>.", "Read backwards, the trip back is one more path from the top left to the bottom right. So let <b>two walkers, A and B, start together</b>."], { at: [[0, 0], [0, 0]], got: [[0, 0]] });
    if (n > 1) push(2, ["Cùng bước, cùng đường chéo", "Same step, same diagonal"], ["Sau k bước, hàng + cột = k. Vậy chỉ cần nhớ <b>hai hàng r1 và r2</b>. A và B cùng ô đúng khi r1 = r2, lúc đó quả ở ô ấy chỉ tính một lần.", "After k steps, row + column = k. So it is enough to know the <b>two rows r1 and r2</b>. A and B share a cell exactly when r1 = r2, and then its cherry counts once."], { diag: 1, tables: 0, lines: [0], k: 0 });
    else push(2, ["Chỉ có một ô", "There is only one cell"], ["A và B đứng ngay đích. Quả ở đây chỉ tính một lần.", "A and B already stand at the goal. A cherry here counts once."], { at: [[0, 0], [0, 0]], got: [[0, 0]], tables: 0, k: 0, lines: [0, 12] });

    const story = reach ? trail(2 * n - 2, n - 1, n - 1) : null, name = (r, c) => `(${r}, ${c})`;
    for (let k = 1; k < 2 * n - 1; k++) {
      const lo = Math.max(0, k - n + 1), hi = Math.min(n - 1, k), now = layers[k], was = layers[k - 1];
      let pick = story ? [story.A[k][0], story.B[k][0]] : null;
      if (!pick) for (let a = lo; a <= hi; a++) for (let b = a; b <= hi; b++) if (now[a][b] > NO && (!pick || now[a][b] > now[pick[0]][pick[1]])) pick = [a, b];
      const cells = hi - lo + 1, bad = [...Array(cells).keys()].filter((x) => G[x + lo][k - x - lo] < 0).length;
      if (!pick) {
        push(2, [`Bước ${k}: không ai đi tiếp được`, `Step ${k}: nobody can move on`], ["Mọi cặp trên đường chéo này đều vướng gai hoặc không có đường tới. Cả bảng là –, và sẽ như vậy tới cuối.", "Every pair on this diagonal hits a thorn or cannot be reached. The whole table is –, and stays so to the end."], { diag: k, tables: k, k, lines: [3, 4] });
        break;
      }
      const old = story ? trail(k - 1, story.A[k - 1][0], story.B[k - 1][0]) : null;
      push(2, [`Bước ${k}: tới đường chéo ${k}`, `Step ${k}: on to diagonal ${k}`], [cells === 1 ? "Đường chéo này chỉ có một ô, nên A và B phải gặp nhau." : `A và B mỗi người đứng ở một trong ${cells} ô này${bad ? `, trừ ${bad} ô gai` : ""}. Mỗi cặp hàng là một ô trong bảng mới.`, cells === 1 ? "This diagonal has a single cell, so A and B must meet." : `A and B each stand on one of these ${cells} cells${bad ? `, except ${bad} with thorns` : ""}. Every pair of rows is one entry in the new table.`], { diag: k, tables: k, fresh: true, k, ...(old ? { A: old.A, B: old.B, got: [...old.A, ...old.B], at: [old.A.at(-1), old.B.at(-1)] } : {}), lines: [1, 2, 3, 4] });
      const [a, b] = pick, t = trail(k, a, b), from = [[a - 1, b - 1], [a - 1, b], [a, b - 1], [a, b]].filter(([x, y]) => x >= 0 && y >= 0), val = ([x, y]) => x > y ? NO : was[x][y];
      const got = from.map(val), best = Math.max(...got), ga = G[a][k - a], gb = G[b][k - b];
      push(2, a === b ? [`A và B cùng ở ô ${name(a, k - a)}`, `A and B both at ${name(a, k - a)}`] : [`A ở ${name(a, k - a)}, B ở ${name(b, k - b)}`, `A at ${name(a, k - a)}, B at ${name(b, k - b)}`], [`Mỗi người đến từ trên hoặc từ trái, nên xem khối ${from.length === 4 ? "2 × 2" : `${from.length} ô`} ở bảng cũ và lấy số lớn nhất: ${best}. ${a === b ? `Cùng ô, nên chỉ cộng <b>một lần</b>: ${ga}.` : `Cộng thêm ${ga} và ${gb}.`}${hi > lo ? " Các cặp khác tính y như vậy." : ""}`, `Each came from above or from the left, so take the largest of the ${from.length === 4 ? "2 × 2 block" : `${from.length} marked entries`} in the old table: ${best}. ${a === b ? `Same cell, so add its cherry <b>once</b>: ${ga}.` : `Then add ${ga} and ${gb}.`}${hi > lo ? " Other pairs work the same way." : ""}`], { diag: k, tables: k, k, from, pick, win: from[got.indexOf(best)], A: t.A, B: t.B, got: [...t.A, ...t.B], at: [t.A.at(-1), t.B.at(-1)], calc: [{ t: `max(${got.map((x) => x === NO ? "–" : x).join(", ")}) + ${a === b ? ga : `${ga} + ${gb}`} = <strong>${best + ga + (a === b ? 0 : gb)}</strong>`, c: "g2" }], lines: [5, 6, 7, 8, 9, 10] });
    }
    const fin = story ? { A: story.A, B: story.B, got: [...story.A, ...story.B] } : { ends: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], reach ? [`Ô cuối của bảng là <b>${end}</b>. Đường A là lượt đi, đường B đọc ngược là lượt về. ${cherries - answer ? `Còn sót ${cherries - answer} quả.` : "Không sót quả nào."}`, `The last entry is <b>${end}</b>. Path A is the way out, and path B read backwards is the way home. ${cherries - answer ? `${cherries - answer} cherr${cherries - answer === 1 ? "y is" : "ies are"} left behind.` : "No cherry is left behind."}`] : ["Không cặp nào tới được đích, ô cuối vẫn là –. Trả về max(0, –) = <b>0</b>.", "No pair reached the goal, so the last entry is still –. Return max(0, –) = <b>0</b>."], { ...fin, final: true, lines: [12] });
    push(3, ["Chi phí", "Cost"], [`Có 2n − 1 đường chéo, mỗi đường có tối đa n × n cặp hàng: thời gian <b>O(n³)</b>. Chỉ giữ hai bảng: bộ nhớ <b>O(n²)</b>.`, `There are 2n − 1 diagonals with at most n × n pairs of rows each: <b>O(n³)</b> time. Only two tables are kept: <b>O(n²)</b> memory.`], { ...fin, final: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai lượt ảnh hưởng nhau thì đừng tối ưu từng lượt. Hãy cho chúng <b>chạy cùng lúc</b>, và tìm trạng thái nhỏ nhất đủ để đi tiếp.", "When two trips affect each other, do not optimise them one by one. Let them <b>run together</b>, and keep the smallest state that is enough to go on."], { ...fin, final: true });
    return { answer, steps, G, n, layers };
  },

  draw(st, g, { G, n, layers, answer }) {
    const { W } = g, side = W > 640, c = side ? Math.min(74, 300 / n) : Math.min(56, 190 / n), size = n * c;
    const gx = side && (st.tables !== undefined || st.final) ? W / 2 - 40 - size : (W - size) / 2, gy = 24, X = (k) => gx + (k + .5) * c, Y = (r) => gy + (r + .5) * c;
    const taken = new Set((st.got || []).map(([r, q]) => r + "," + q));
    for (let k = 0; k < n; k++) {
      g.text("c" + k, X(k), 10, String(k), { size: 13 });
      g.text("r" + k, gx - 12, Y(k), String(k), { size: 13 });
    }
    G.forEach((row, r) => row.forEach((v, q) => {
      const key = r + "," + q, on = st.diag === r + q, goal = st.ends && (r + q === 0 || r + q === 2 * n - 2);
      g.box("g" + key, X(q), Y(r), c - 4, c - 4, { t: v < 0 ? "×" : "", size: c * .6, c: on ? "g3" : goal ? "g2" : "line", fill: v < 0 ? "tint" : on || goal ? "tint" : "pane", on: on || goal, ink: "soft", layer: 0 });
      if (v > 0) {
        const s = c / 56, gone = taken.has(key), x = X(q), y = Y(r);
        g.line("s1" + key, x - 6 * s, y + 6 * s, x + 3 * s, y - 11 * s, { c: "g4", dim: gone, layer: 1, bend: -2 });
        g.line("s2" + key, x + 8 * s, y + 5 * s, x + 3 * s, y - 11 * s, { c: "g4", dim: gone, layer: 1, bend: 1 });
        for (const [i, dx, dy] of [[0, -6, 7], [1, 8, 6]]) g.box("h" + i + key, x + dx * s, y + dy * s, 12 * s, 12 * s, { c: "red", fill: "solid", r: 9, dim: gone ? .22 : 0 });
      }
    }));
    const walk = (key, path, colour, off) => {
      // A path is drawn cell by cell, so it grows instead of being redrawn.
      if (path) for (let i = 1; i < path.length; i++) { const [a, b] = path[i - 1], [d, e] = path[i]; g.line(key + i, X(b) + off, Y(a) + off, X(e) + off, Y(d) + off, { c: colour, w: 4, layer: 1, arrow: i === path.length - 1 && !st.at }); }
    };
    const off = c * .3;
    walk("A", st.A, "g0", -off);
    walk("B", st.B, "g1", off);
    if (st.at) [["A", "g0", -off], ["B", "g1", off]].forEach(([w, colour, o], i) => g.box("w" + w, X(st.at[i][1]) + o, Y(st.at[i][0]) + o, 23, 23, { t: w, size: 14, c: colour, fill: "solid", r: 12, layer: 2 }));

    // Two tables: before this step and after it.
    const e = side ? Math.min(52, 208 / n, (W / 4 - 58) / n) : Math.min(33, 132 / n), wide = n * e + 24, ty = side ? gy + 34 : gy + size + 46;
    const tx = (i) => side ? W / 2 + 34 + i * (wide + 34) : W / 2 - wide - 6 + i * (wide + 14);
    const table = (i, k, blank) => {
      const x0 = tx(i) + 24, L = layers[k];
      g.text("tn" + i, x0 + n * e / 2, ty - 32, i || !st.k ? [`Sau ${k} bước`, k === 1 ? "After 1 step" : `After ${k} steps`] : [`Trước: ${k} bước`, k === 1 ? "Before: 1 step" : `Before: ${k} steps`], { c: "ink", bold: true, size: 15 });

      for (let a = 0; a < n; a++) {
        g.text(`ta${i}_${a}`, x0 - 11, ty + (a + .5) * e + 2, String(a), { size: 13 });
        g.text(`tc${i}_${a}`, x0 + (a + .5) * e, ty - 10, String(a), { size: 13 });
        for (let b = 0; b < n; b++) {
          const live = a <= b && a <= k && b <= k && k - a < n && k - b < n, v = L[a][b], from = !i && st.from?.some(([p, q]) => p === a && q === b), win = !i && st.win?.[0] === a && st.win[1] === b, hit = (i || !st.k) && st.pick?.[0] === a && st.pick[1] === b;
          g.box(`t${i}_${a}_${b}`, x0 + (b + .5) * e, ty + (a + .5) * e + 2, e - 3, e - 3, { t: blank ? "" : !live ? from ? "–" : "" : v === -Infinity ? "–" : String(v), size: Math.min(19, Math.max(15, e * .5)), c: hit ? "g2" : from ? "g3" : "line", fill: hit || from ? "tint" : "pane", on: hit || win, dim: live || from ? 0 : .35, bold: hit || win });
        }
      }
    };
    if (st.tables !== undefined) {
      if (st.k) { table(0, st.k - 1, false); table(1, st.k, st.fresh); } else table(0, 0, false);
      g.text("axis", side ? tx(0) + 24 : W / 2, ty + n * e + 18, ["Hàng của bảng: r1 (A). Cột của bảng: r2 (B).", "Table rows: r1 (A). Table columns: r2 (B)."], { size: 14, a: side ? "start" : "middle" });
    } else if (st.final) {
      const x = side ? W / 2 + 34 + wide : W / 2, y = side ? gy + size / 2 : ty + 20;
      g.text("al", x, y - 40, ["Tổng hái được", "Cherries picked"], { size: 16, c: "ink", bold: true });
      g.box("an", x, y, 84, 48, { t: String(answer), size: 26, c: "g2", fill: "tint", on: true, bold: true });
      if (st.A) { g.text("aa", x, y + 46, ["A: lượt đi", "A: the way out"], { c: "g0", bold: true }); g.text("ab", x, y + 70, ["B: lượt về, đi ngược mũi tên", "B: the way home, against the arrow"], { c: "g1", bold: true }); }
    }
    g.text("floor", 0, ty + n * e + 18, "");
  },
};
