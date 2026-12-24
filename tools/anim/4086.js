const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4086, Minimum Interval Selection to Cover Target Intervals. Targets melt into blocks, a red line marks the next uncovered point, and the bar reaching furthest is taken each time. Viewers play, pause, step or scrub, switch language, change speed and try random intervals. It reads like an interval covering visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4], [1, 7], [3, 9], [5, 10], [10, 15]], [[1, 3], [2, 5], [7, 8], [10, 13], [11, 15], [12, 13]]] },
    gap: { name: ["Hở một khe", "A small gap"], input: [[[1, 2], [3, 4]], [[1, 4]]] },
    chain: { name: ["Nối nhau", "A chain"], input: [[[1, 2], [2, 5], [3, 4], [4, 8], [5, 6]], [[1, 4], [3, 7]]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), make = (len) => { const a = 1 + R(12); return [a, Math.min(14, a + len)]; };
    return [Array.from({ length: 4 + R(3) }, () => make(2 + R(6))), Array.from({ length: 2 + R(3) }, () => make(R(5)))];
  },
  code: [
    ["blocks = merge(sorted(targets))       # gộp chỗ chồng nhau", "blocks = merge(sorted(targets))       # join overlaps"],
    "for a, b in blocks:",
    "    while reach < b:",
    ["        x = a if reach < a else reach   # điểm cần phủ kế tiếp", "        x = a if reach < a else reach   # next point to cover"],
    ["        while avail[k][0] <= x:         # bắt đầu kịp lúc", "        while avail[k][0] <= x:         # starts in time"],
    "            best = max(best, avail[k][1]); k += 1",
    ["        if best does not pass x: return -1", "        if best does not pass x: return -1"],
    ["        reach = best; count += 1        # lấy cái vươn xa nhất", "        reach = best; count += 1        # take the furthest"],
    "return count",
  ],

  record([avail, targets]) {
    const A = avail.map((x) => [...x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]), T = targets.map((x) => [...x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]), blocks = [], steps = [], es = (x) => (x === 1 ? "" : "s"), S = (x) => `[${x[0]}, ${x[1]}]`;
    for (const [a, b] of T) { const last = blocks[blocks.length - 1]; if (last && a <= last[1]) last[1] = Math.max(last[1], b); else blocks.push([a, b]); }
    let reach = -1, count = 0, answer = 0;
    const used = [], rounds = [];
    outer: for (const [a, b] of blocks) while (reach < b) {
      const strict = reach >= a, x = strict ? reach : a, can = A.map((_, i) => i).filter((i) => A[i][0] <= x), best = can.reduce((m, i) => m < 0 || A[i][1] > A[m][1] ? i : m, -1), ok = best >= 0 && (strict ? A[best][1] > x : A[best][1] >= x);
      rounds.push({ x, strict, can, best, ok, block: [a, b], from: reach });
      if (!ok) { answer = -1; break outer; }
      reach = A[best][1]; count++; used.push(best);
    }
    if (!answer) answer = count;
    // Doubled places: even ones are the integer points, odd ones the open gaps between them.
    const need = new Set(); for (const [a, b] of T) for (let p = 2 * a; p <= 2 * b; p++) need.add(p);
    const covers = (list) => { const got = new Set(); for (const i of list) for (let p = 2 * A[i][0]; p <= 2 * A[i][1]; p++) got.add(p); return [...need].filter((p) => !got.has(p)).length; };
    if (A.length <= 7) { let slow = Infinity; for (let m = 1; m < 1 << A.length; m++) { const list = A.map((_, i) => i).filter((i) => m >> i & 1); if (list.length < slow && !covers(list)) slow = list.length; } if ((slow === Infinity ? -1 : slow) !== answer) throw new Error("the greedy choice differs from trying every subset"); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, used: [], ...extra }); }, done = { merged: true, used: answer < 0 ? [] : used, reach: answer < 0 ? -1 : reach };

    push(0, ["Phủ kín các đoạn đích", "Cover every target"], ["Hàng trên là những đoạn <b>cần phủ</b>, hàng dưới là những đoạn <b>có sẵn</b>. Mọi điểm của phần cần phủ, kể cả điểm lẻ như 2,5, phải nằm trong một đoạn được chọn.", "The top rows <b>must be covered</b>, the bottom rows are <b>available</b>. Every point of the targets, even one like 2.5, must lie inside a chosen interval."]);
    push(0, ["Chọn ít đoạn nhất", "Choose as few as possible"], answer < 0 ? ["Ở đây dùng hết các đoạn có sẵn vẫn còn chỗ hở, nên trả về <b>-1</b>.", "Here even all of the available intervals leave a hole, so the answer is <b>-1</b>."] : [`Ở đây cần ít nhất <b>${answer}</b> đoạn: ${used.slice(0, 6).map((i) => S(A[i])).join(", ")}.`, `Here we need at least <b>${answer}</b>: ${used.slice(0, 6).map((i) => S(A[i])).join(", ")}.`], { used: done.used });
    const by = A.map((_, i) => i).sort((p, q) => A[q][1] - A[q][0] - A[p][1] + A[p][0]), long = [];
    for (const i of by) if (covers(long) && covers([...long, i]) < covers(long)) long.push(i);
    push(1, ["Cứ lấy đoạn dài nhất trước?", "Take the longest first?"], answer < 0 ? ["Cách nào cũng không phủ kín được ở đây. Ta cần một cách phát hiện chỗ hở thật chắc chắn.", "Nothing can cover everything here. We need a sure way to notice the hole."] : long.length > answer ? [`Lấy lần lượt đoạn dài nhất còn giúp được thì phải dùng <b>${long.length}</b> đoạn, nhiều hơn ${answer}. Đoạn dài ở giữa vẫn để thừa hai đầu.`, `Taking the longest one that still helps uses <b>${long.length}</b>, more than ${answer}. A long one in the middle still leaves both ends open.`] : [`Ở đây lấy đoạn dài nhất trước <b>tình cờ</b> cũng ra ${long.length}. Nhưng đoạn dài nằm giữa có thể để thừa hai đầu, và ta tốn thêm đoạn.`, `Here the longest first <b>happens</b> to give ${long.length} too. But a long one in the middle can leave both ends open and waste intervals.`], { used: answer < 0 ? [] : long, wrong: answer >= 0 && long.length > answer });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`${A.length} đoạn có ${2 ** Math.min(A.length, 30)} cách chọn. Với 50.000 đoạn thì con số đó dài hơn <b>15.000 chữ số</b>.`, `${A.length} interval${es(A.length)} give ${2 ** Math.min(A.length, 30)} choices. With 50,000 of them that number has over <b>15,000 digits</b>.`]);
    push(2, ["Gộp phần cần phủ thành khối", "Melt the targets into blocks"], [`Đoạn đích chồng hoặc chạm nhau thì nhập làm một. Còn lại <b>${blocks.length}</b> khối rời: ${blocks.slice(0, 5).map(S).join(", ")}.`, `Targets that overlap or touch become one. That leaves <b>${blocks.length}</b> separate block${es(blocks.length)}: ${blocks.slice(0, 5).map(S).join(", ")}.`], { merged: true, lines: [0] });
    push(2, ["Ý chính: vươn xa nhất", "Key idea: reach the furthest"], ["Nhìn điểm <b>đầu tiên chưa phủ</b>. Kiểu gì cũng phải có một đoạn che nó. Trong những đoạn che được, lấy đoạn <b>vươn xa nhất về bên phải</b>: đổi sang nó không bao giờ thiệt.", "Look at the <b>first point not covered yet</b>. Some interval has to cover it. Among those that can, take the one <b>reaching furthest to the right</b>: switching to it never hurts."], { merged: true, x: blocks[0][0], lines: [3, 4, 5] });
    const mine = [];
    for (const e of rounds) {
      const names = e.can.filter((i) => A[i][1] >= e.x + (e.strict ? 1 : 0)).map((i) => S(A[i])), where = e.strict ? [`ngay sau ${e.x}`, `just after ${e.x}`] : [`${e.x}`, `${e.x}`], b = e.best >= 0 ? A[e.best] : null;
      if (e.ok) { mine.push(e.best); push(2, [`Cần phủ ${where[0]}: lấy ${S(b)}`, `Cover ${where[1]}: take ${S(b)}`], [`Các đoạn che được ${where[0]}: ${names.length > 5 ? names.length + " đoạn" : names.join(", ")}. ${names.length > 1 ? `Xa nhất tới <b>${b[1]}</b>.` : ""} Đã phủ xong tới ${b[1]}.`, `Those that cover ${e.strict ? "just after " : ""}${e.x}: ${names.length > 5 ? names.length : names.join(", ")}. ${names.length > 1 ? `The furthest goes to <b>${b[1]}</b>.` : ""} Now all is covered up to ${b[1]}.`], { merged: true, x: e.x, strict: e.strict, can: e.can, used: [...mine], reach: b[1], pick: e.best, calc: [{ c: "g2", t: [`Đã lấy: <strong>${mine.length}</strong>`, `Taken: <strong>${mine.length}</strong>`] }], lines: [1, 2, 3, 4, 5, 7] }); }
      else push(2, [`Không che được ${where[0]}`, `Nothing covers ${where[1]}`], e.strict ? [`Các đoạn bắt đầu từ ${e.x} trở về trước đều <b>dừng ở ${e.x}</b>, nên ngay sau đó bị hở. Trả về <b>-1</b>.`, `Every interval that starts at ${e.x} or before <b>stops by ${e.x}</b>, so there is a hole right after it. Return <b>-1</b>.`] : [`Không đoạn nào vừa bắt đầu kịp vừa tới được ${e.x}. Trả về <b>-1</b>.`, `No interval both starts in time and gets to ${e.x}. Return <b>-1</b>.`], { merged: true, x: e.x, strict: e.strict, can: e.can, used: [...mine], reach: e.from, dead: true, lines: [3, 4, 5, 6] });
    }
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer < 0 ? ["Có chỗ hở mà không đoạn nào che nổi, nên trả về <b>-1</b>.", "There is a hole that nothing can cover, so return <b>-1</b>."] : [`Phủ kín hết với <b>${answer}</b> đoạn.`, `Everything is covered with <b>${answer}</b> interval${es(answer)}.`], { ...done, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp hai danh sách rồi quét một lượt, mỗi đoạn chỉ xem một lần: thời gian <b>O((A + T) log(A + T))</b>, bộ nhớ O(A + T).", "Sort both lists, then one sweep that looks at each interval once: <b>O((A + T) log(A + T))</b> time and O(A + T) memory."], done);
    push(3, ["Điều nên nhớ", "What to remember"], ["Phủ bằng ít đoạn nhất: tới <b>điểm chưa phủ đầu tiên</b>, chọn đoạn che được nó và vươn xa nhất. Đề nói về mọi điểm thực thì coi chừng khe hở giữa 2 và 3.", "To cover with the fewest intervals, go to the <b>first uncovered point</b> and take the one that covers it and reaches furthest. When all real points count, mind the gap between 2 and 3."], done);
    // Rows for the raw targets, so that they do not overlap.
    const ends = [], lane = T.map(([a, b]) => { let r = ends.findIndex((e) => e < a); if (r < 0) r = ends.length; ends[r] = b; return r; });
    const all = [...A, ...T].flat();
    return { A, T, blocks, lane, lanes: ends.length, lo: Math.min(...all), hi: Math.max(...all), answer, steps };
  },

  draw(st, g, { A, T, blocks, lane, lanes, lo, hi }) {
    const { W } = g, side = W >= 640, u = Math.min(side ? 58 : 60, (W - 30) / Math.max(1, hi - lo)), x0 = W / 2 - (hi - lo) * u / 2, X = (v) => x0 + (v - lo) * u, rh = side ? 28 : 25, h = rh - 6, yT = 32, yA = yT + lanes * rh + 26, end = yA + A.length * rh;
    const bar = (key, a, b, y, o, words) => {
      const w = Math.max(8, (b - a) * u), long = words ? words.length * 6.6 : 0, x = (X(a) + X(b)) / 2, fits = w > long + 6;
      g.box(key, x, y, w, h, { ...o, r: 5, size: 13, ...(words && fits ? { t: words } : {}) });
      if (words && !fits) { const right = X(b) + 7 + long < W; g.text(key + "w", right ? Math.max(X(b), x + 4) + 6 : Math.min(X(a), x - 4) - 6, y, words, { a: right ? "start" : "end", size: 13, dim: o.dim }); }
    };
    g.text("ct", W / 2, 10, ["cần phủ", "must be covered"], { size: 14, bold: true, c: "g3" });
    g.text("ca", W / 2, yA - 22, ["có sẵn", "available"], { size: 14, bold: true, c: "g0" });
    if (st.merged) blocks.forEach(([a, b], i) => { bar("B" + i, a, b, yT + (lanes - 1) * rh / 2, { c: "g3", fill: "tint", edge: 1.5 }); if (st.reach >= a) { const e = Math.min(b, st.reach); bar("C" + i, a, e, yT + (lanes - 1) * rh / 2, { c: "g2", fill: "solid" }); } });
    else T.forEach(([a, b], i) => bar("T" + i, a, b, yT + lane[i] * rh, { c: "g3", fill: "tint" }));
    A.forEach((v, i) => {
      const used = st.used.includes(i), can = st.can?.includes(i), pick = st.pick === i;
      bar("A" + i, v[0], v[1], yA + i * rh, { c: st.wrong && used ? "red" : used ? "g2" : can ? "g1" : "g0", fill: used ? "solid" : can ? "tint" : "pane", on: pick || can && !used, dim: (st.can && !can && !used || st.used.length && !st.can && !used) && .5 }, `[${v[0]}, ${v[1]}]`);
    });
    if (st.x !== undefined) { const x = X(st.x) + (st.strict ? Math.min(u / 3, 9) : 0); g.line("need", x, 20, x, end - 8, { c: "red", w: 2.5, dash: true, layer: 2 }); }
    const ay = end + 4, every = u < 17 ? 2 : 1;
    g.line("axis", X(lo) - 6, ay - 8, X(hi) + 6, ay - 8, { c: "line", w: 1.5 });
    for (let v = lo; v <= hi && hi - lo <= 40; v++) if ((v - lo) % every === 0) g.text("x" + v, X(v), ay + 4, v, { size: 13, bold: v === st.x, c: v === st.x ? "red" : "soft" });
    g.text("leg", W / 2, ay + 28, st.dead ? ["đỏ: điểm không ai che được", "red: the point nobody covers"] : st.x !== undefined ? ["đỏ: điểm cần phủ, cam: bắt đầu kịp lúc", "red: point to cover, orange: starts in time"] : st.used.length ? (st.wrong ? ["đỏ: các đoạn được lấy", "red: the ones taken"] : ["xanh lục: các đoạn được lấy", "green: the ones taken"]) : "", { size: side ? 14 : 13, c: st.x !== undefined || st.wrong ? "red" : "g2" });
    g.text("floor", 0, ay + 30, "");
  },
};
