const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4135, Minimum Steps to Target Cell. A maze of open and closed sides entered from outside: every border opening is a starting point, and a breadth-first wave spreads from all of them at once until it reaches the target. Viewers play, pause, step or scrub, switch language, change speed and try random mazes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 6, 10, 12], [6, 13, 2, 13], [3, 11, 8, 5]], [1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 12, 0], [0, 3, 8]], [1, 2]] },
    ex1: { name: ["Không vào được", "No way in"], input: [[[6, 12], [3, 9]], [1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3), n = r(3, 4), a = arr(m, () => arr(n, () => 0)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { if (j + 1 < n && r(0, 9) < 6) { a[i][j] |= 2; a[i][j + 1] |= 8; } if (i + 1 < m && r(0, 9) < 5) { a[i][j] |= 4; a[i + 1][j] |= 1; } } for (let k = r(1, 2); k--;) { if (r(0, 1)) a[0][r(0, n - 1)] |= 1; else a[r(0, m - 1)][0] |= 8; } return [a, [r(0, m - 1), r(1, n - 1)]];
  },
  code: [
    ["với mỗi ô có cạnh mở ra ngoài:", "for each cell with a side open to the outside:"],
    ["    bước[ô] = 1, đưa vào hàng đợi", "    dist[cell] = 1, push into the queue"],
    ["khi hàng đợi còn ô:", "while the queue is not empty:"],
    ["    lấy ô đầu, xét bốn hướng", "    pop the first cell, look in four directions"],
    ["    cạnh mở và ô kề chưa tới: bước = bước + 1, đưa vào", "    side open, neighbour new: dist = dist + 1, push it"],
    ["return bước[đích]  (−1 nếu chưa tới)", "return dist[target]  (−1 if never reached)"],
  ],

  record([G, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, MV = [[1, -1, 0], [2, 0, 1], [4, 1, 0], [8, 0, -1]], D = G.map((r) => r.map(() => 0)), inn = (r, c) => r >= 0 && c >= 0 && r < m && c < n;
    let wave = [], doors = []; const from = {}; G.forEach((row, r) => row.forEach((v, c) => { const o = MV.filter(([b, dr, dc]) => v & b && !inn(r + dr, c + dc)); if (o.length) { wave.push([r, c]); D[r][c] = 1; doors.push(...o.map(([b]) => [r, c, b])); } }));
    const pop = [], waves = [wave]; while (wave.length) { const nx = []; for (const [r, c] of wave) for (const [b, dr, dc] of MV) if (G[r][c] & b && inn(r + dr, c + dc) && !D[r + dr][c + dc]) { D[r + dr][c + dc] = D[r][c] + 1; from[(r + dr) * n + c + dc] = [r, c]; nx.push([r + dr, c + dc]); } wave = nx; if (nx.length) waves.push(nx); }
    const [tr, tc] = T, answer = D[tr][tc] || -1, path = []; if (answer > 0) for (let q = T; q; q = from[q[0] * n + q[1]]) path.unshift(q);
    push(0, ["Mê cung có cạnh mở và cạnh đóng", "A maze of open and closed sides"], ["Mỗi ô có bốn cạnh. Vạch xanh là <b>cạnh mở</b>, đi qua được. Ta đứng <b>ở ngoài</b> và muốn tới ô đích (viền đỏ).", "Every cell has four sides. A blue bar is an <b>open side</b> we can cross. We stand <b>outside</b> and want the target (red)."]);
    push(0, ["Tới đích mất ít nhất mấy bước?", "How few steps to the target?"], answer > 0 ? [`Ít nhất <b>${answer}</b> bước, tính cả bước vào mê cung.`, `At least <b>${answer}</b> step${es(answer)}, counting the step that enters the maze.`] : ["Không có đường nào từ ngoài vào tới đích: trả về <b>−1</b>.", "No route leads from outside to the target: return <b>−1</b>."], { path });
    push(1, ["Chọn một cửa rồi đi?", "Pick one door and walk?"], [`Mê cung này có <b>${doors.length}</b> cửa trên biên. Có khi có rất nhiều cửa, và chạy tìm đường riêng cho từng cửa thì quá chậm.`, `This maze has <b>${doors.length}</b> border opening${es(doors.length)}. There may be very many, and a separate search from each is too slow.`], { doors: true });
    push(2, ["Coi bên ngoài là một điểm", "Treat outside as one point"], ["Từ ngoài, <b>mọi cửa đều cách 1 bước</b>. Vậy cho tất cả các ô có cửa vào hàng đợi ngay từ đầu.", "From outside, <b>every door is 1 step away</b>. So all door cells enter the queue at the start."], { doors: true, lines: [0, 1] });
    if (!doors.length) push(2, ["Không có cửa nào", "There is no door"], ["Hàng đợi trống ngay từ đầu, nên không ô nào tới được.", "The queue is empty from the start, so no cell can be reached."], { w: 0, lines: [2] });
    else waves.forEach((w, k) => push(2, [`Sóng ${k + 1}: ${w.length} ô`, `Wave ${k + 1}: ${w.length} cell${es(w.length)}`], k ? [`Từ các ô bước ${k}, đi qua cạnh mở sang ô <b>chưa tới</b>: ghi ${k + 1}.${w.some(([r, c]) => r === tr && c === tc) ? " Trong đó có <b>ô đích</b>." : ""}`, `From the cells at step ${k}, cross open sides into <b>new</b> cells: write ${k + 1}.${w.some(([r, c]) => r === tr && c === tc) ? " The <b>target</b> is among them." : ""}`] : [`Các ô có cửa ra ngoài được ghi 1.${w.some(([r, c]) => r === tr && c === tc) ? " Trong đó có <b>ô đích</b>." : ""}`, `Cells with a door to the outside get 1.${w.some(([r, c]) => r === tr && c === tc) ? " The <b>target</b> is among them." : ""}`], { w: k + 1, doors: !k, lines: k ? [2, 3, 4] : [0, 1] }));
    end(answer > 0 ? [`Ô đích ghi số <b>${answer}</b>.`, `The target cell reads <b>${answer}</b>.`] : ["Sóng dừng mà ô đích vẫn trống: <b>−1</b>.", "The wave stops and the target is still empty: <b>−1</b>."], ["Mỗi ô vào hàng đợi nhiều nhất một lần: <b>100.000</b> ô, mỗi ô xét bốn cạnh.", "Each cell enters the queue at most once: <b>100,000</b> cells, four sides each."], ["Có nhiều điểm xuất phát thì <b>cho tất cả vào hàng đợi cùng lúc</b>, sóng sẽ tự tìm đường ngắn nhất.", "With many starting points, <b>put them all in the queue at once</b>; the wave finds the shortest route by itself."], { w: 99, path, lines: [5] });
    return { answer, steps, G, T, D, m, n, doors };
  },

  draw(st, g, { G, T, D, m, n, doors, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(66, (W - 40) / n), X = (j) => W / 2 + (j - (n - 1) / 2) * c, y0 = 16 + c / 2, Y = (i) => y0 + i * c, s = c - 14, at = (i, j) => st.path && st.path.some(([a, b]) => a === i && b === j);
    G.forEach((row, i) => row.forEach((v, j) => { const d = D[i][j], t = i === T[0] && j === T[1], show = st.w && d && d <= st.w, now = st.w && d === st.w; g.box("c" + i + "_" + j, X(j), Y(i), s, s, { t: show ? d : t ? ["đích", "goal"] : "", size: show ? 19 : 13, bold: true, r: 6, ...look(at(i, j) ? "g2" + (t ? "!" : "") : now ? "g1!" : t ? "red!" : show ? "g0" : "") });
      if (j + 1 < n && v & 2) g.line("h" + i + "_" + j, X(j) + s / 2 + 1, Y(i), X(j + 1) - s / 2 - 1, Y(i), { c: at(i, j) && at(i, j + 1) && Math.abs(D[i][j] - D[i][j + 1]) === 1 ? "g2" : "g0", w: 9 }); if (i + 1 < m && v & 4) g.line("v" + i + "_" + j, X(j), Y(i) + s / 2 + 1, X(j), Y(i + 1) - s / 2 - 1, { c: at(i, j) && at(i + 1, j) && Math.abs(D[i][j] - D[i + 1][j]) === 1 ? "g2" : "g0", w: 9 }); }));
    doors.forEach(([i, j, b], k) => { const dx = b === 2 ? 1 : b === 8 ? -1 : 0, dy = b === 4 ? 1 : b === 1 ? -1 : 0, a = s / 2 + 2, z = s / 2 + 15, hot = st.doors || (st.path && st.path.length && st.path[0][0] === i && st.path[0][1] === j); g.line("d" + k, X(j) + dx * z, Y(i) + dy * z, X(j) + dx * a, Y(i) + dy * a, { c: hot ? "g1" : "g0", w: hot ? 5 : 4, arrow: true }); });
    y = y0 + (m - .5) * c + 14; note("lg", ["vạch xanh: cạnh mở, mũi tên: cửa vào từ ngoài", "blue bar: open side, arrow: door from outside"]);
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
