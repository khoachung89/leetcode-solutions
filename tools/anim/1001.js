const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1001, Grid Illumination. Lamps light their row, column and both diagonals, and four sets of counters answer each query without ever storing the grid. Viewers play, pause, step or scrub, switch language, change speed and try random lamps. It reads like a counter and hash map visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[1, 1], [4, 3], [5, 0]], [[1, 4], [3, 3], [2, 2], [0, 4]]] },
    twice: { name: ["Đèn ghi hai lần", "A lamp listed twice"], input: [5, [[2, 1], [2, 1], [4, 4]], [[2, 2], [2, 2], [4, 0]]] },
    corners: { name: ["Hai góc", "Two corners"], input: [5, [[0, 0], [4, 4]], [[1, 1], [1, 0]]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), n = 4 + R(3), P = () => [R(n), R(n)], lamps = Array.from({ length: 2 + R(3) }, P); if (!R(4)) lamps.push([...lamps[0]]);
    return [n, lamps, Array.from({ length: 2 + R(3) }, P)];
  },
  code: [
    "on = set()",
    "for r, c in set(lamps):",
    "    on.add((r, c))",
    "    rows[r] += 1;  cols[c] += 1",
    "    diag[r-c] += 1; anti[r+c] += 1",
    "for r, c in queries:",
    "    lit = rows[r] or cols[c] or diag[r-c] or anti[r+c]",
    "    ans.append(1 if lit else 0)",
    ["    for cell in block_3x3(r, c):   # tắt đèn quanh ô", "    for cell in block_3x3(r, c):   # lamps around"],
    "        if cell in on:",
    ["            on.remove(cell)        # và trừ 4 bộ đếm", "            on.remove(cell)        # and 4 counters -1"],
  ],

  record([n, lamps, queries]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, cell = ([r, c]) => `(${r}, ${c})`;
    const on = new Map(), cnt = [new Map(), new Map(), new Map(), new Map()], keys = (r, c) => [r, c, r - c, r + c], bump = (r, c, d) => keys(r, c).forEach((q, t) => cnt[t].set(q, (cnt[t].get(q) || 0) + d)), now = () => [...on.values()];
    for (const [r, c] of lamps) if (!on.has(r + "," + c)) { on.set(r + "," + c, [r, c]); bump(r, c, 1); }
    const all = now(), m = all.length, first = all[0], dup = lamps.length - m, ans = [], q0 = queries[0];

    push(0, ["Bảng đèn", "A grid of lamps"], [`Bảng ${n} × ${n} có <b>${m} đèn</b> đang bật.`, `A ${n} × ${n} grid has <b>${s(m, "lamp", "lamps")}</b> switched on.`], { on: all });
    push(0, ["Đèn chiếu theo bốn hướng", "A lamp lights four lines"], first ? [`Đèn ở ${cell(first)} chiếu sáng <b>cả hàng, cả cột và hai đường chéo</b> đi qua nó.`, `The lamp at ${cell(first)} lights <b>its whole row, its column and both diagonals</b>.`] : ["Mỗi đèn chiếu sáng <b>cả hàng, cả cột và hai đường chéo</b> đi qua nó.", "A lamp lights <b>its whole row, its column and both diagonals</b>."], { on: all, lit: first ? [first] : [] });
    push(0, ["Hỏi rồi tắt", "Ask, then switch off"], [`Mỗi câu hỏi: ô này <b>có sáng không</b>? Trả lời xong thì <b>tắt mọi đèn</b> trong khối 3 × 3 quanh ô đó.`, `Each query asks: <b>is this cell lit</b>? After answering, <b>every lamp</b> in the 3 × 3 block around it goes off.`], { on: all, lit: all, q: q0, block: true });
    push(1, ["Tô sáng cả bảng?", "Paint the whole grid?"], ["Bảng có thể rộng <b>một tỷ × một tỷ</b> ô, không thể lưu nổi. Tắt một đèn lại phải biết ô nào còn được <b>đèn khác</b> chiếu.", "The grid can be <b>a billion by a billion</b>, far too big to store. And switching one lamp off means knowing which cells <b>another lamp</b> still lights."], { on: all, lit: all });
    push(2, ["Chỉ đếm đèn trên từng đường", "Only count lamps on each line"], first ? [`Đèn ${cell(first)} cộng 1 vào <b>hàng ${first[0]}</b>, <b>cột ${first[1]}</b>, chéo r − c = ${String(first[0] - first[1]).replace('-', '−')} và chéo r + c = ${first[0] + first[1]}.`, `Lamp ${cell(first)} adds 1 to <b>row ${first[0]}</b>, <b>column ${first[1]}</b>, diagonal r − c = ${String(first[0] - first[1]).replace('-', '−')} and diagonal r + c = ${first[0] + first[1]}.`] : ["Mỗi hàng, cột và đường chéo có một <b>bộ đếm số đèn</b>. Chưa có đèn nào nên tất cả bằng 0.", "Every row, column and diagonal has a <b>lamp counter</b>. With no lamps they are all 0."], { on: first ? [first] : [], count: true, q: first, lines: [1, 2, 3, 4] });
    if (m > 1) push(2, ["Thêm các đèn còn lại", "Add the other lamps"], [`Có đủ ${m} đèn.${dup ? " Đèn ghi trùng <b>chỉ tính một lần</b>." : " Ô trên các đường cùng r − c hoặc r + c nằm trên <b>cùng một đường chéo</b>."}`, `All ${m} lamps are in.${dup ? " A lamp listed twice <b>counts once</b>." : " Cells with equal r − c, or equal r + c, lie on <b>the same diagonal</b>."}`], { on: all, count: true, lines: [1, 2, 3, 4] });
    const KEEP = 5;
    queries.forEach(([r, c], t) => {
      const four = keys(r, c).map((q, z) => cnt[z].get(q) || 0), lit = four.some((v) => v > 0), before = now(); if (lit !== before.some(([x, y]) => x === r || y === c || x - y === r - c || x + y === r + c)) throw new Error("counters are wrong");
      ans.push(lit ? 1 : 0); const off = before.filter(([x, y]) => Math.abs(x - r) < 2 && Math.abs(y - c) < 2); off.forEach(([x, y]) => { on.delete(x + "," + y); bump(x, y, -1); });
      if (t >= KEEP) return;
      const calc = [[`hàng ${r}: ${four[0]}`, `row ${r}: ${four[0]}`], [`cột ${c}: ${four[1]}`, `column ${c}: ${four[1]}`], `r − c = ${r - c}: ${four[2]}`.replace('-', '−'), `r + c = ${r + c}: ${four[3]}`].map((x, z) => ({ t: x, c: four[z] ? "g2" : "soft" }));
      push(2, [`Hỏi ô ${cell([r, c])}: ${lit ? "sáng" : "tối"}`, `Query ${cell([r, c])}: ${lit ? "lit" : "dark"}`], lit ? ["Có bộ đếm <b>lớn hơn 0</b>, tức là có đèn chiếu tới. Ghi <b>1</b>.", "Some counter is <b>above 0</b>, so a lamp reaches it. Record <b>1</b>."] : ["Cả bốn bộ đếm <b>đều bằng 0</b>, không đèn nào chiếu tới. Ghi <b>0</b>.", "All four counters <b>are 0</b>, so no lamp reaches it. Record <b>0</b>."], { on: before, count: true, q: [r, c], lit: before, ans: [...ans], calc, lines: [5, 6, 7] });
      push(2, off.length ? [`Tắt ${off.length} đèn quanh ${cell([r, c])}`, `${s(off.length, "lamp goes", "lamps go")} off`] : ["Quanh ô không có đèn", "No lamp nearby"], off.length ? [`Tắt đèn ở <b>${off.map(cell).join(", ")}</b> và trừ 1 ở bốn bộ đếm của ${off.length > 1 ? "mỗi đèn" : "nó"}.`, `Switch off <b>${off.map(cell).join(", ")}</b> and subtract 1 from ${off.length > 1 ? "each lamp's" : "its"} four counters.`] : ["Trong 9 ô của khối 3 × 3 <b>không có đèn nào</b>, nên không gì thay đổi.", "None of the 9 cells in the 3 × 3 block <b>holds a lamp</b>, so nothing changes."], { on: now(), count: true, q: [r, c], block: true, off, lit: now(), ans: [...ans], lines: [8, 9, 10] });
    });
    if (queries.length > KEEP) push(2, [`Còn ${queries.length - KEEP} câu hỏi nữa`, `${s(queries.length - KEEP, "query", "queries")} to go`], ["Làm <b>y như vậy</b>: xem bốn bộ đếm rồi tắt đèn quanh ô.", "Do <b>the same</b>: read four counters, then switch off nearby lamps."], { on: now(), count: true, lit: now(), ans: [...ans], lines: [5, 6, 8] });
    const list = ans.length > 12 ? ans.slice(0, 12).join(", ") + ", …" : ans.join(", "), end = { on: now(), lit: now(), count: true, ans: [...ans] };
    push(3, ["Kết quả", "Result"], [`Các câu trả lời lần lượt là <b>${list}</b>.`, `The answers in order are <b>${list}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi câu hỏi chỉ xem 4 bộ đếm và 9 ô, <b>không phụ thuộc cỡ bảng</b>. Với L đèn và Q câu hỏi: thời gian <b>O(L + Q)</b>, bộ nhớ <b>O(L)</b>.", "A query reads 4 counters and 9 cells, <b>whatever the grid size</b>. With L lamps and Q queries: <b>O(L + Q)</b> time and <b>O(L)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng lưu từng ô, hãy lưu <b>số đèn trên mỗi đường</b>. Bộ đếm giúp tắt một đèn mà <b>không làm mất ánh sáng</b> của đèn khác.", "Do not store cells, store <b>how many lamps each line has</b>. Counters let one lamp go off <b>without losing the light</b> of another."], end);
    return { answer: ans, steps, n };
  },

  draw(st, g, { n }) {
    const { W } = g, side = W > 640, z = side ? 40 : Math.min(34, 204 / n), gw = n * z, x0 = side ? W / 2 - 330 : (W - gw - 34) / 2, y0 = 8, X = (c) => x0 + (c + .5) * z, Y = (r) => y0 + (r + .5) * z, q = st.q, same = ([x, y], [r, c]) => x === r || y === c || x - y === r - c || x + y === r + c;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const lit = st.lit?.some((l) => same(l, [r, c])), isQ = q && !st.off && !(st.count && !st.ans) && q[0] === r && q[1] === c || q && st.off && q[0] === r && q[1] === c, near = st.block && q && Math.abs(r - q[0]) < 2 && Math.abs(c - q[1]) < 2;
      g.box(`c${r}-${c}`, X(c), Y(r), z - 3, z - 3, { c: isQ ? "g0" : near ? "red" : lit ? "g4" : "line", fill: lit ? "tint" : "pane", on: isQ, dash: near && !isQ, r: 5 });
    }
    st.on.forEach(([r, c]) => g.box(`l${r}-${c}`, X(c), Y(r), z * .45, z * .45, { c: "g1", fill: "solid", r: z, layer: 2 }));
    (st.off || []).forEach(([r, c]) => g.box(`x${r}-${c}`, X(c), Y(r), z * .45, z * .45, { c: "red", fill: "none", r: z, dash: true, layer: 2 }));
    const yb = y0 + gw, count = (f) => st.on.filter(f).length;
    g.text("floor", 0, side ? 290 : 372, "");
    if (st.count) {
      const num = (key, x, y, v, hot) => g.text(key, x, y, v, { size: hot ? 18 : 16, bold: v > 0, c: hot ? v ? "g2" : "red" : v ? "ink" : undefined });
      for (let i = 0; i < n; i++) { num("row" + i, x0 + gw + 18, Y(i), count(([r]) => r === i), q?.[0] === i); num("col" + i, X(i), yb + 15, count(([, c]) => c === i), q?.[1] === i); }
      const k = 2 * n - 1, w = Math.min(side ? 32 : 30, (W - 8) / k), sx = side ? x0 + gw + 80 : (W - k * w) / 2;
      [["d", "r − c", 1 - n, ([r, c]) => r - c], ["a", "r + c", 0, ([r, c]) => r + c]].forEach(([key, name, from, f], t) => {
        const y = side ? 58 + t * 92 : yb + 64 + t * 56; g.text("name" + key, sx + 2, y - (side ? 28 : 25), [`chéo ${name}, từ ${from} tới ${from + k - 1}`.replaceAll("-", "−"), `diagonal ${name}, from ${from} to ${from + k - 1}`.replaceAll("-", "−")], { size: 14, a: "start" });
        for (let i = 0; i < k; i++) { const v = count((l) => f(l) === from + i), hot = q && f(q) === from + i; g.box(key + i, sx + (i + .5) * w, y, w - 3, 26, { t: v, size: 15, bold: v > 0, c: hot ? v ? "g2" : "red" : v ? "ink" : "line", fill: hot ? "tint" : "pane", on: hot, dim: !v && !hot, r: 5 }); }
      });
    }
    if (st.ans) g.text("ans", side ? x0 + gw + 80 : W / 2, side ? 216 : yb + 156, [`Trả lời: ${st.ans.slice(0, 12).join(", ")}`, `Answers: ${st.ans.slice(0, 12).join(", ")}`], { size: 17, bold: true, c: "g2", a: side ? "start" : undefined });
  },
};
