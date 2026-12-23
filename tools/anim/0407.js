const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 407, Trapping Rain Water II. Each cell of the grid is a glass filled with ground and water; the lowest cell of the outer wall is taken from a heap again and again as the wall closes in. Viewers play, pause, step or scrub, switch language, change speed and try random terrain.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 5, 3, 5, 4], [5, 1, 2, 4, 5], [5, 2, 6, 1, 2], [4, 5, 5, 4, 3]]] },
    pit: { name: ["Một cái hố", "One pit"], input: [[[3, 3, 3, 3], [3, 2, 1, 3], [3, 1, 2, 3], [3, 3, 3, 3]]] },
    leak: { name: ["Rò ra ngoài", "It leaks out"], input: [[[5, 5, 5, 5], [5, 0, 2, 5], [5, 5, 1, 5], [5, 5, 1, 5]]] },
  },
  random() {
    const m = 3 + Math.floor(Math.random() * 2), n = 4 + Math.floor(Math.random() * 2);
    return [Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => (r && c && r < m - 1 && c < n - 1 ? 1 : 3) + Math.floor(Math.random() * 4)))];
  },
  code: [
    "if m < 3 or n < 3: return 0",
    ["heap = [(h, r, c) của mọi ô biên]; heapify(heap)   # tường ngoài", "heap = [(h, r, c) of every border cell]; heapify(heap)   # outer wall"],
    "while heap:",
    ["    level, r, c = heappop(heap)      # chỗ thấp nhất của tường", "    level, r, c = heappop(heap)      # lowest point of the wall"],
    "    for nr, nc in neighbours(r, c):",
    "        if not seen[nr][nc]:",
    "            seen[nr][nc] = True",
    "            h = heightMap[nr][nc]",
    "            water += max(0, level - h)",
    "            heappush(heap, (max(level, h), nr, nc))",
    "return water",
  ],

  record([H]) {
    const m = H.length, n = H[0].length, steps = [], key = (r, c) => r + "," + c, near = (r, c) => [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < m && b < n), border = (r, c) => !r || !c || r === m - 1 || c === n - 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, water: {}, wall: {}, done: [], ...extra }), P = (k) => `(${k.replace(",", ", ")})`;
    // Independent answer: lower every level until nothing changes.
    const L = H.map((row, r) => row.map((h, c) => border(r, c) ? h : Infinity));
    for (let moved = true; moved;) { moved = false; for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) for (const [a, b] of near(r, c)) { const v = Math.max(H[r][c], L[a][b]); if (v < L[r][c]) { L[r][c] = v; moved = true; } } }
    const full = {}, naive = {};
    let total = 0, wrong = 0;
    H.forEach((row, r) => row.forEach((h, c) => {
      if (L[r][c] > h) { full[key(r, c)] = L[r][c] - h; total += L[r][c] - h; }
      const col = H.map((x) => x[c]), cap = Math.min(Math.max(...row.slice(0, c + 1)), Math.max(...row.slice(c)), Math.max(...col.slice(0, r + 1)), Math.max(...col.slice(r)));
      if (cap > h) { naive[key(r, c)] = cap - h; wrong += cap - h; }
    }));

    push(0, ["Mưa xuống một vùng đất lồi lõm", "Rain on uneven ground"], [`Mỗi ô của bảng ${m}×${n} có một độ cao, vẽ như một cột đất trong ly. Nước tràn sang ô kề thấp hơn, và <b>chảy mất khi ra tới mép</b>.`, `Each cell of the ${m}×${n} grid has a height, drawn as earth in a glass. Water spills into lower neighbours and <b>is lost over the edge</b>.`]);
    push(0, total ? [`Ở đây đọng ${total} đơn vị`, `Here ${total} unit${total === 1 ? " stays" : "s stay"}`] : ["Ở đây không đọng nước", "Here nothing stays"], total ? ["Phần xanh là nước đọng, dấu + cho biết sâu bao nhiêu. Tổng của chúng là đáp án.", "Blue is the water that stays, and the + tells how deep it is. Their sum is the answer."] : ["Từ mọi ô, nước đều tìm được đường chảy ra mép mà không phải leo lên.", "From every cell, water finds a way to the edge without climbing."], { water: full });

    const odd = Object.keys(naive).find((k) => naive[k] !== (full[k] || 0));
    push(1, ["Dùng lại cách của bài 42?", "Reuse the idea of problem 42?"], odd ? [`Lấy cột cao nhất ở bốn phía trái, phải, trên, dưới rồi chọn số nhỏ nhất. Ở ô ${P(odd)} cách này cho <b>+${naive[odd]}</b>, đúng ra là <b>${full[odd] ? "+" + full[odd] : 0}</b>.`, `Take the tallest to the left, right, above and below, then the smallest of the four. At cell ${P(odd)} this says <b>+${naive[odd]}</b>, but the truth is <b>${full[odd] ? "+" + full[odd] : 0}</b>.`] : ["Lấy cột cao nhất ở bốn phía rồi chọn số nhỏ nhất. Ở ví dụ này thì <b>tình cờ đúng</b>, nhưng nói chung là sai.", "Take the tallest in each of the four directions, then the smallest. On this example it <b>happens to be right</b>, but in general it is wrong."], { water: naive, odd, cross: odd });
    push(1, ["Nước biết đi đường vòng", "Water can go around corners"], odd ? [`Nước không chỉ chảy thẳng: nó <b>rẽ qua các ô kề</b> để tìm chỗ thoát thấp hơn. Cách trên cho tổng ${wrong}, còn đúng là ${total}.`, `Water does not only run straight: it <b>turns through neighbouring cells</b> to find a lower way out. That idea gives ${wrong} in all, the truth is ${total}.`] : ["Nước không chỉ chảy thẳng: nó <b>rẽ qua các ô kề</b> để tìm chỗ thoát thấp hơn, mà bốn hướng thẳng không thấy được.", "Water does not only run straight: it <b>turns through neighbouring cells</b> to find a lower way out, which four straight looks cannot see."], { water: full, odd });

    push(2, ["Xây tường từ ngoài vào", "Close the wall from outside in"], ["Mực nước của một ô do <b>chỗ thấp nhất trên bức tường</b> bao quanh nó quyết định. Ban đầu, tường là mọi ô ở mép.", "The level of a cell is set by the <b>lowest point of the wall</b> around it. At first the wall is every cell on the edge."], { wall: Object.fromEntries(H.flatMap((row, r) => row.map((h, c) => [key(r, c), h]).filter((_, c) => border(r, c)))), idea: true, lines: [0, 1] });
    let water = 0;
    const fill = {}, wall = {}, done = [], seen = new Set();
    if (m < 3 || n < 3) push(2, ["Không có ô nào ở giữa", "No cell in the middle"], ["Bảng có dưới 3 hàng hoặc dưới 3 cột: ô nào cũng ở mép, nên không đọng giọt nào.", "With fewer than 3 rows or 3 columns, every cell is on the edge, so not a drop stays."], { lines: [0] });
    else {
      const heap = [], order = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2], add = (x) => { heap.push(x); heap.sort(order); wall[key(x[1], x[2])] = x[0]; seen.add(key(x[1], x[2])); };
      H.forEach((row, r) => row.forEach((h, c) => { if (border(r, c)) add([h, r, c]); }));
      const now = (extra) => ({ water: { ...fill }, wall: { ...wall }, done: [...done], heap: heap.map(([v, r, c]) => [v, key(r, c)]), calc: [{ c: "g0", t: [`nước <strong>${water}</strong>`, `water <strong>${water}</strong>`] }], ...extra });
      push(2, ["Luôn lấy chỗ thấp nhất của tường", "Always take the lowest wall cell"], ["Heap giữ các ô tường, thấp nhất đứng đầu. Mọi đường khác ra ngoài đều phải qua chỗ <b>cao bằng hoặc cao hơn</b>, nên mực nước cạnh nó là chắc chắn.", "A heap keeps the wall cells, lowest first. Any other way out passes a point <b>at least as high</b>, so the level next to it is certain."], now({ lines: [2, 3] }));
      let idle = [];
      const flush = () => {
        if (!idle.length) return;
        const one = idle.length === 1, some = seen.size === m * n;
        push(2, one ? [`Lấy ô ${P(idle[0][1])}, cao ${idle[0][0]}`, `Take cell ${P(idle[0][1])}, level ${idle[0][0]}`] : [`Lấy tiếp ${idle.length} ô, không có gì mới`, `Take ${idle.length} more, nothing new`], [`${one ? "Ô này không còn" : `Các ô mức ${[...new Set(idle.map((x) => x[0]))].join(", ")} không còn`} hàng xóm nào chưa xét.${some ? " <b>Mọi ô đều đã vào tường</b>." : " Chỉ việc bỏ qua."}`, `${one ? "This cell has" : `The cells at level${new Set(idle.map((x) => x[0])).size > 1 ? "s" : ""} ${[...new Set(idle.map((x) => x[0]))].join(", ")} have`} no unvisited neighbour.${some ? " <b>Every cell has joined the wall</b>." : " Just move on."}`], now({ took: idle.map((x) => x[1]), lines: [2, 3, 4, 5] }));
        idle = [];
      };
      while (heap.length) {
        const [level, r, c] = heap[0], me = key(r, c), fresh = near(r, c).filter(([a, b]) => !seen.has(key(a, b)));
        if (!fresh.length) { heap.shift(); delete wall[me]; done.push(me); idle.push([level, me]); continue; }
        flush();
        push(2, [`Chỗ thấp nhất: ô ${P(me)}, mức ${level}`, `Lowest: cell ${P(me)}, level ${level}`], [`Mọi ô tường khác đều cao từ ${level} trở lên. Nên ô kề chưa xét có thể giữ nước tới đúng <b>mức ${level}</b>, không hơn.`, `All other wall cells are at ${level} or higher. So a neighbour not yet visited can hold water up to exactly <b>level ${level}</b>, no more.`], now({ cur: me, lines: [2, 3] }));
        heap.shift(); delete wall[me]; done.push(me);
        const parts = [[], []], news = [];
        for (const [a, b] of fresh) {
          const h = H[a][b], k = key(a, b), got = Math.max(0, level - h);
          if (got) fill[k] = got;
          water += got; add([Math.max(level, h), a, b]); news.push(k);
          parts[0].push(got ? `Ô ${P(k)}: ${level} − ${h} = <b>+${got}</b>, vào tường với mức ${level}.` : `Ô ${P(k)} cao ${h}, không giữ nước, vào tường với mức ${h}.`);
          parts[1].push(got ? `Cell ${P(k)}: ${level} − ${h} = <b>+${got}</b>, joins the wall at level ${level}.` : `Cell ${P(k)} has height ${h}, holds nothing, joins the wall at level ${h}.`);
        }
        const sum = news.reduce((x, k) => x + (fill[k] || 0), 0);
        push(2, sum ? [`Đổ nước tới mức ${level}: +${sum}`, `Fill up to level ${level}: +${sum}`] : ["Ô kề cao hơn, không đọng nước", "The neighbour is high enough: dry"], [parts[0].join(" "), parts[1].join(" ")], now({ cur: me, news, lines: [4, 5, 6, 7, 8, 9] }));
      }
      flush();
      if (JSON.stringify(Object.entries(fill).sort()) !== JSON.stringify(Object.entries(full).sort())) throw new Error("recorded run differs from repeated lowering");
    }
    push(3, [`Kết quả: ${water}`, `Result: ${water}`], water ? [`Tổng lượng nước đọng: ${Object.values(fill).join(" + ")}${Object.keys(fill).length > 1 ? ` = <b>${water}</b>` : ""}.`, `Water that stays: ${Object.values(fill).join(" + ")}${Object.keys(fill).length > 1 ? ` = <b>${water}</b>` : ""}.`] : ["Không có giọt nước nào ở lại: đáp án là <b>0</b>.", "Not a drop stays: the answer is <b>0</b>."], { water: full, lines: [m < 3 || n < 3 ? 0 : 10] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô vào heap một lần và ra một lần: thời gian <b>O(m·n·log(m·n))</b>. Heap và dấu đã thăm tốn bộ nhớ O(m·n).", "Every cell enters and leaves the heap once: <b>O(m·n·log(m·n))</b> time. The heap and the visited marks take O(m·n) memory."], { water: full });
    push(3, ["Điều nên nhớ", "What to remember"], ["Giống Dijkstra: luôn mở rộng từ chỗ <b>thấp nhất</b> thì mức của mỗi ô đúng ngay lần đầu chạm tới. Bài 42 cũng vậy: đi từ phía thấp hơn.", "Much like Dijkstra: by always growing from the <b>lowest</b> point, each level is right the first time a cell is reached. Problem 42 does the same from its lower side."], { water: full });
    return { H, m, n, high: Math.max(1, ...H.flat()), answer: water, steps };
  },

  draw(st, g, { H, m, n, high }) {
    const { W } = g, side = W >= 640, beside = side && st.heap, wide = side ? W * .58 : W, c = Math.min(side ? 72 : 54, (wide - 30) / n, (side ? 300 : 230) / m), mid = beside ? wide / 2 : W / 2, x0 = mid - n * c / 2 + 8, y0 = 24, X = (q) => x0 + (q + .5) * c, Y = (r) => y0 + (r + .5) * c, inner = c - 8, at = (k) => { const [r, q] = k.split(",").map(Number); return [X(q), Y(r)]; };
    for (let q = 0; q < n; q++) g.text("cx" + q, X(q), 10, q, { size: 13 });
    for (let r = 0; r < m; r++) g.text("rx" + r, x0 - 11, Y(r), r, { size: 13 });
    H.forEach((row, r) => row.forEach((h, q) => {
      const k = r + "," + q, wet = st.water[k] || 0, x = X(q), y = Y(r), foot = y + inner / 2, unit = inner / high, cur = st.cur === k, fresh = st.news?.includes(k), wall = k in st.wall, taken = st.took?.includes(k), odd = st.odd === k, old = st.done.includes(k) && !cur && !taken;
      g.box("g" + k, x, foot - h * unit / 2, inner, h * unit, { c: "soft", fill: "tint", edge: 0, r: 2, layer: 0, dim: old && .6 });
      g.box("w" + k, x, foot - h * unit - wet * unit / 2, inner, wet * unit, { c: "g0", fill: wet ? "solid" : "none", edge: 0, r: 2, layer: 0, dim: .45, from: [x, foot - h * unit] });
      g.box("c" + k, x, y, c - 4, c - 4, { c: cur || odd ? "red" : fresh ? "g2" : wall ? "g1" : taken ? "red" : "line", fill: "none", on: cur || fresh || wall || odd, dash: taken, edge: taken ? 2 : 1, r: 6, dim: old && .5 });
      g.text("h" + k, x, y + c * .2, h, { size: c * .34, c: "ink", bold: cur, dim: old && .6 });
      if (wet) g.text("t" + k, x, y - c * .24, "+" + wet, { size: Math.max(14, c * .27), c: "g0", bold: true });
    }));
    const bottom = y0 + m * c;
    if (st.cross) {
      // The four straight looks from the cell where they go wrong.
      const [cx, cy] = at(st.cross), e = c * .42, s = c * .28;
      [[-1, 0, x0 + 4, cy], [1, 0, x0 + n * c - 4, cy], [0, -1, cx - s, y0 + 4], [0, 1, cx - s, bottom - 4]].forEach(([a, b, tx, ty], q) => g.line("look" + q, cx + a * e - (b && s), cy + b * e, tx, ty, { arrow: true, c: "red", w: 2, layer: 1 }));
    }
    if (st.news) st.news.forEach((k, q) => { const [ax, ay] = at(st.cur), [bx, by] = at(k), s = ay === by ? 0 : c * .3; g.line("go" + q, ax + (bx - ax) * .32 - s, ay + (by - ay) * .32, ax + (bx - ax) * .68 - s, ay + (by - ay) * .68, { arrow: true, c: "red", w: 3, layer: 2 }); });
    if (st.idea) g.text("legend", W / 2, bottom + 18, ["viền cam: ô đang là tường", "orange frame: part of the wall"], { size: 14, c: "g1", bold: true });
    if (st.heap) {
      const hw = beside ? W - wide - 10 : W, hx = beside ? wide + hw / 2 : W / 2, hy = beside ? 34 : bottom + 20, w = side ? 50 : 37, per = Math.floor(hw / w);
      g.text("ht", hx, hy, st.heap.length ? ["heap: các ô tường, thấp nhất trước", "heap: wall cells, lowest first"] : ["heap: đã trống", "heap: empty"], { size: 14, c: "g1", bold: true });
      st.heap.forEach(([v, k], q) => {
        const row = Math.floor(q / per), len = Math.min(per, st.heap.length - row * per), x = hx + (q % per - (len - 1) / 2) * w, y = hy + 30 + row * 54, hot = st.cur === k, fresh = st.news?.includes(k);
        g.box("q" + k, x, y, w - 6, 28, { t: v, size: 17, c: hot ? "red" : fresh ? "g2" : "g1", fill: hot ? "solid" : fresh ? "tint" : "pane", on: fresh, from: at(k) });
        g.text("qk" + k, x, y + 24, k, { size: 13, from: at(k) });
      });
    }
    g.text("floor", 0, bottom + 10, "");
  },
};
