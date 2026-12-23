const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 174, Dungeon Game. The grid is filled backwards from the princess: each room gets the least health the knight needs on entering it, with an arrow to the better next room, and then the knight walks the arrows to check. Viewers play, pause, step or scrub, switch language, change speed and try random dungeons.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]] },
    heal: { name: ["Bình thuốc lớn", "A big potion"], input: [[[3, -20, 30], [-3, 4, 0]]] },
    row: { name: ["Một hành lang", "One corridor"], input: [[[-1, 2, -4, 1]]] },
  },
  random() {
    const m = 2 + Math.floor(Math.random() * 2), n = 2 + Math.floor(Math.random() * 3);
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(Math.random() * 16) - 9))];
  },
  code: [
    ["# need[j]: máu tối thiểu khi bước vào ô (i, j)", "# need[j]: least health on entering room (i, j)"],
    "need = [inf] * (n + 1)",
    ["need[n - 1] = 1   # qua ô cuối vẫn phải còn 1", "need[n - 1] = 1   # still 1 left after the last room"],
    "for i in range(m - 1, -1, -1):",
    "    for j in range(n - 1, -1, -1):",
    ["        best_next = min(need[j], need[j + 1])  # dưới, phải", "        best_next = min(need[j], need[j + 1])  # below, right"],
    "        need[j] = max(1, best_next - dungeon[i][j])",
    "    need[n] = inf",
    "return need[0]",
  ],

  record([D]) {
    const steps = [], M = (x) => x < 0 ? "−" + -x : String(x), S = (x) => x > 0 ? "+" + x : M(x);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, D, low: {}, arrow: {}, path: [], ...extra });
    const key = (i, j) => i + "," + j;
    // The answer backwards, with the better next room of each room.
    const back = (D) => {
      const m = D.length, n = D[0].length, need = D.map((r) => r.map(() => 0)), go = {};
      for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
        const down = i < m - 1 ? need[i + 1][j] : Infinity, right = j < n - 1 ? need[i][j + 1] : Infinity, next = down === Infinity && right === Infinity ? 1 : Math.min(down, right);
        need[i][j] = Math.max(1, next - D[i][j]);
        if (i < m - 1 || j < n - 1) go[key(i, j)] = right <= down ? [i, j + 1] : [i + 1, j];
      }
      const path = [[0, 0]];
      for (let at = go["0,0"]; at; at = go[key(...at)]) path.push(at);
      return { need, go, path };
    };
    // The route with the largest total.
    const rich = (D) => {
      const m = D.length, n = D[0].length, sum = D.map((r) => r.map(() => 0));
      for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) sum[i][j] = D[i][j] + (i === m - 1 && j === n - 1 ? 0 : Math.max(i < m - 1 ? sum[i + 1][j] : -Infinity, j < n - 1 ? sum[i][j + 1] : -Infinity));
      const path = [[0, 0]];
      for (let [i, j] = [0, 0]; i < m - 1 || j < n - 1; path.push([i, j])) if (i === m - 1 || j < n - 1 && sum[i][j + 1] >= sum[i + 1][j]) j++; else i++;
      return path;
    };
    const walk = (D, path, start) => { let h = start; const low = {}; let min = 0; path.forEach(([i, j]) => { h += D[i][j]; low[key(i, j)] = h; min = Math.min(min, h - start); }); return { low, total: h - start, min, need: Math.max(1, 1 - min) }; };

    const m = D.length, n = D[0].length, B = back(D), answer = B.need[0][0], end = [m - 1, n - 1];
    if (m + n <= 10) {
      // Independent check: every route from the start.
      let least = Infinity;
      const go = (i, j, h, min) => { h += D[i][j]; min = Math.min(min, h); if (i === m - 1 && j === n - 1) { least = Math.min(least, 1 - min); return; } if (i < m - 1) go(i + 1, j, h, min); if (j < n - 1) go(i, j + 1, h, min); };
      go(0, 0, 0, 0);
      if (least !== answer) throw new Error("recorded run differs from trying every route");
    }

    push(0, ["Hiệp sĩ đi cứu công chúa", "A knight and a princess"], ["Hiệp sĩ đi từ góc trên trái tới công chúa ở góc dưới phải, chỉ sang <b>phải</b> hoặc xuống <b>dưới</b>. Số âm làm mất máu, số dương hồi máu. Máu lúc nào cũng phải <b>từ 1 trở lên</b>.", "The knight goes from the top left to the princess at the bottom right, moving only <b>right</b> or <b>down</b>. Negative numbers take health, positive ones give it. Health must <b>always be 1 or more</b>."]);
    const mine = walk(D, B.path, answer);
    push(0, [`Ở đây cần ít nhất ${answer} máu`, `Here ${answer} health is enough`], [`Đi theo đường này với ${answer} máu thì sống sót. Số lớn trong ô là máu <b>còn lại</b> sau khi qua ô đó. Ít hơn ${answer} thì đường nào cũng không xong.`, `Starting with ${answer}, the knight survives this route. The big number is the health <b>left</b> after each room. With less than ${answer}, no route works.`], { path: B.path, low: mine.low, tone: "g2", mean: "hp" });

    const mineRich = walk(D, rich(D), 0), own = mineRich.need > answer, T = own ? D : [[-2, -3, 3], [-5, -10, 1], [10, 30, -5]], A = rich(T), a = walk(T, A, 0), C = back(T).path, c = walk(T, C, 0);
    push(1, ["Chọn đường có tổng lớn nhất?", "Pick the route with the best total?"], [`${own ? "" : "Thử với hang này. "}Đường này có tổng ${S(a.total)}, lớn nhất. Nhưng giữa đường nó tụt xuống <b>${M(a.min)}</b>, nên cần tới 1 + ${-a.min} = <b>${a.need}</b> máu lúc đầu.`, `${own ? "" : "Take this dungeon. "}This route has the best total, ${S(a.total)}. But on the way it sinks to <b>${M(a.min)}</b>, so it needs 1 + ${-a.min} = <b>${a.need}</b> health at the start.`], { D: T, path: A, low: a.low, tone: "g1", mean: "sum" });
    push(1, [`Đường tổng ${S(c.total)} lại chỉ cần ${c.need}`, `A total of ${S(c.total)} needs only ${c.need}`], [`Nó chỉ tụt tới <b>${M(c.min)}</b>. Đi xuôi thì phải nhớ <b>hai số</b>: máu hiện có và mức thấp nhất đã qua. Hai số này <b>tranh nhau</b>, không biết nên giữ đường nào.`, `It sinks only to <b>${M(c.min)}</b>. Going forward we must track <b>two numbers</b>: health now and the lowest so far. They <b>pull apart</b>, so we cannot tell which route to keep.`], { D: T, path: C, low: c.low, tone: "g2", mean: "sum" });
    let routes = 1;
    for (let k = 1; k < m; k++) routes = Math.round(routes * (n - 1 + k) / k);
    push(1, ["Thử hết mọi đường?", "Try every route?"], [`Hang ${m} × ${n} này có ${routes} đường. Hang 200 × 200 thì số đường có <b>hơn 100 chữ số</b>.`, `This ${m} × ${n} dungeon has ${routes} route${routes === 1 ? "" : "s"}. For 200 × 200 the number of routes has <b>more than 100 digits</b>.`]);

    push(2, ["Hỏi ngược từ công chúa", "Ask backwards, from the princess"], ["Đổi câu hỏi: bước vào ô này thì cần <b>ít nhất bao nhiêu máu</b> để sống tới cuối? Từ ô này trở đi mới quan trọng, quá khứ không cần nhớ. Mỗi ô chỉ còn <b>một số</b>.", "Change the question: on entering this room, what is the <b>least health</b> that still reaches the end alive? Only the way ahead matters, not the past. Each room keeps <b>one number</b>."], { lines: [0, 1, 2] });
    const need = {}, arrow = {}, small = m * n <= 20;
    if (small) for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) {
      const last = i === m - 1 && j === n - 1, v = D[i][j], to = B.go[key(i, j)], down = i < m - 1 ? B.need[i + 1][j] : null, right = j < n - 1 ? B.need[i][j + 1] : null, next = last ? 1 : B.need[to[0]][to[1]], raw = next - v, got = B.need[i][j];
      need[key(i, j)] = got;
      if (to) arrow[key(i, j)] = to;
      const why = last ? ["Qua ô công chúa vẫn phải còn 1 máu.", "After the princess's room 1 health must be left."] : down === null ? [`Chỉ có thể sang phải, nơi cần ${right}.`, `The only way is right, which needs ${right}.`] : right === null ? [`Chỉ có thể xuống dưới, nơi cần ${down}.`, `The only way is down, which needs ${down}.`] : down === right ? [`Phải và dưới đều cần ${right}, đi đâu cũng được.`, `Right and down both need ${right}, so either will do.`] : [`Phải cần ${right}, dưới cần ${down}: chọn bên cần <b>ít hơn</b>, ${next}.`, `Right needs ${right}, down needs ${down}: take the <b>smaller</b>, ${next}.`];
      const sum = `${next} − ${v < 0 ? `(${M(v)})` : v} = ${M(raw)}`, bold = `${next} − ${v < 0 ? `(${M(v)})` : v} = <b>${raw}</b>`;
      const then = raw < 1 ? [`${sum}, nhưng máu không được dưới 1, nên cần <b>1</b>.`, `${sum}, but health may not be below 1, so the need is <b>1</b>.`] : [`${v < 0 ? `Ô này lấy mất ${-v}` : v ? `Ô này cho thêm ${v}` : "Ô này không đổi gì"}: ${bold}.`, `${v < 0 ? `This room takes ${-v}` : v ? `This room gives ${v}` : "This room changes nothing"}: ${bold}.`];
      push(2, last ? [`Ô công chúa: cần ${got}`, `The princess's room needs ${got}`] : [`Hàng ${i}, cột ${j}: cần ${got}`, `Row ${i}, column ${j}: needs ${got}`], [`${why[0]} ${then[0]}`, `${why[1]} ${then[1]}`], { at: [i, j], low: { ...need }, arrow: { ...arrow }, from: [down !== null && [i + 1, j], right !== null && [i, j + 1]].filter(Boolean), mean: "need", lines: last ? [2, 5, 6] : [4, 5, 6] });
    }
    const full = {};
    if (small) B.need.forEach((r, i) => r.forEach((v, j) => { full[key(i, j)] = v; }));
    push(2, ["Đi xuôi theo mũi tên để thử lại", "Walk the arrows to check"], [`Bắt đầu với ${answer} máu, mỗi ô đi theo mũi tên. Mức thấp nhất trên đường là <b>${Math.min(answer, ...Object.values(mine.low))}</b>, không lần nào dưới 1.`, `Start with ${answer} and follow the arrow out of each room. The lowest point on the way is <b>${Math.min(answer, ...Object.values(mine.low))}</b>, never below 1.`], { path: B.path, low: mine.low, arrow: small ? arrow : {}, tone: "g2", mean: "hp" });
    const look = { low: full, arrow: small ? B.go : {}, path: B.path, tone: "g2", mean: "need" };
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`Số ở ô xuất phát: cần ít nhất <b>${answer}</b> máu. Các ô được tô là một đường đi được với đúng số máu đó.`, `The number in the starting room: at least <b>${answer}</b> health. The marked rooms form a route that works with exactly that much.`], { ...look, at: [0, 0], lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô tính một lần từ hai ô đã có: thời gian <b>O(m·n)</b>. Chỉ cần giữ một hàng: bộ nhớ <b>O(n)</b>.", "Each room is worked out once from two finished ones: <b>O(m·n)</b> time. One row is enough: <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Nếu đi xuôi phải nhớ quá nhiều thứ, hãy thử <b>tính ngược từ đích</b>. Câu hỏi “từ đây cần bao nhiêu?” thường chỉ cần một con số.", "If going forward needs too much memory of the past, try <b>working back from the goal</b>. “How much do I need from here?” often takes a single number."], look);
    return { answer, steps, end };
  },

  draw(st, g) {
    const { W } = g, D = st.D, m = D.length, n = D[0].length, side = W >= 600, M = (x) => x < 0 ? "−" + -x : String(x), gap = side ? 26 : 18;
    const c = Math.min(side ? 150 : 92, (W - 4 - gap * (n - 1)) / n), h = side ? 78 : 64, x0 = (W - n * c - (n - 1) * gap) / 2, top = 28, X = (j) => x0 + c / 2 + j * (c + gap), Y = (i) => top + h / 2 + i * (h + gap), id = `${m}x${n}:`;
    const color = st.tone || "g0", step = (i, j) => st.path.findIndex(([a, b]) => a === i && b === j);
    // Arrow in the gap between two rooms.
    const link = (k, i, j, [a, b], o) => {
      if (b > j) g.line(k, X(j) + c / 2 + 2, Y(i), X(b) - c / 2 - 2, Y(i), { arrow: true, layer: 1, ...o });
      else g.line(k, X(j), Y(i) + h / 2 + 2, X(j), Y(a) - h / 2 - 2, { arrow: true, layer: 1, ...o });
    };
    D.forEach((r, i) => r.forEach((v, j) => {
      const k = i + "," + j, on = step(i, j), at = st.at?.[0] === i && st.at?.[1] === j, from = st.from?.some(([a, b]) => a === i && b === j), known = k in st.low;
      const next = on >= 0 && st.path[on + 1];
      if (next) link("a" + id + k, i, j, next, { c: color, w: 5 });
      else if (st.arrow[k]) link("a" + id + k, i, j, st.arrow[k], { c: at ? "red" : "soft", w: at ? 4 : 2 });
      g.box("c" + id + k, X(j), Y(i), c, h, { c: at ? "red" : on >= 0 ? color : from ? "g0" : "line", on: at || from || on >= 0, fill: at || on >= 0 || from ? "tint" : "pane", r: 8 });
      g.text("v" + id + k, known ? X(j) - c / 2 + 8 : X(j), known ? Y(i) - h / 2 + 15 : Y(i), v > 0 ? "+" + v : M(v), { a: known ? "start" : "middle", size: known ? 15 : side ? 24 : 21, c: known ? "soft" : "ink" });
      if (known) g.text("n" + id + k, X(j) + (side ? 0 : 6), Y(i) + 9, M(st.low[k]), { size: side ? 28 : 25, bold: true, c: at ? "red" : on >= 0 ? color : "g0" });
    }));
    g.text("knight", Math.max(28, X(0)), 12, ["hiệp sĩ", "knight"], { size: 15, bold: true, c: "ink" });
    const low = Y(m - 1) + h / 2;
    g.text("princess", Math.min(W - 36, X(n - 1)), low + 15, ["công chúa", "princess"], { size: 15, bold: true, c: "ink" });
    const cap = { need: ["số lớn: máu tối thiểu khi bước vào ô", "big number: least health on entering"], hp: ["số lớn: máu còn lại sau khi qua ô", "big number: health left after the room"], sum: ["số lớn: tổng cộng dồn từ đầu đường", "big number: running total from the start"] }[st.mean];
    if (cap) g.text("cap", W / 2, low + 42, cap, { size: 14 });
    g.text("floor", 0, low + 42, "");
  },
};
