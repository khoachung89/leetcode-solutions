const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 885, Spiral Matrix III. Do not steer around the edges. Walk the spiral on an endless plane with steps 1, 1, 2, 2, 3, 3, … and write down only the squares that lie inside the grid. Viewers play, pause, step or scrub, switch language, change speed and try random small grids and any starting square.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 4, 1, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 4, 0, 0] },
    ex1: { name: ["Bắt đầu ở góc", "Starting in a corner"], input: [2, 2, 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 5), b = r(1, 5); return [a, b, r(0, a - 1), r(0, b - 1)];
  },
  code: [
    ["ghi ô xuất phát,     bước = 1,     hướng = đông", "write the start,     step = 1,     direction = east"],
    ["chừng nào chưa đủ mọi ô:", "while squares are missing:"],
    ["    làm hai lần:", "    do twice:"],
    ["        đi thẳng đúng bước ô,     ô nào trong lưới thì ghi lại", "        walk exactly step squares,     write those inside the grid"],
    ["        rẽ phải", "        turn right"],
    ["    bước += 1", "    step += 1"],
  ],

  record([R, C, r0, c0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const tot = R * C, dr = [[0, 1], [1, 0], [0, -1], [-1, 0]], nm = [["đông", "east"], ["nam", "south"], ["tây", "west"], ["bắc", "north"]], answer = [[r0, c0]], arms = []; let r = r0, c = c0, s = 1, d = 0, wk = 0; while (answer.length < tot) { for (let z = 0; z < 2; z++) { const a = [r, c], w = []; for (let q = 0; q < s; q++) { r += dr[d][0]; c += dr[d][1]; wk++; if (r >= 0 && c >= 0 && r < R && c < C) { answer.push([r, c]); w.push(answer.length); } } arms.push({ a, b: [r, c], d, s, w, k: answer.length }); d = (d + 1) % 4; if (answer.length === tot) break; } s++; } const sm = R <= 6 && C <= 6 && arms.length <= 24, MX = 9, out = wk + 1 - tot;
    push(0, ["Đi xoắn ốc từ một ô", "Walk a spiral from one square"], [`Đứng ở ô (${num(r0)}; ${num(c0)}) của lưới ${num(R)} × ${num(C)}, quay mặt về phía đông rồi đi xoắn ốc theo chiều kim đồng hồ, <b>được ra ngoài lưới</b>. Ghi các ô của lưới theo thứ tự đi tới.`, `Stand at (${numE(r0)}, ${numE(c0)}) of a ${numE(R)} × ${numE(C)} grid, face east and walk a clockwise spiral, <b>leaving the grid if needed</b>. List the squares in the order they are reached.`], { n: 1, m: 0 });
    push(0, [`Thứ tự của ${num(tot)} ô`, `The order of ${numE(tot)} square${es(tot)}`], ["Số trong ô là thứ tự đi tới.", "The number is when the square is reached."], { n: tot, m: 0 });
    push(1, ["Chỉ đi trong lưới?", "Stay inside the grid?"], ["Thì phải lo rẽ sớm ở mép, nhảy qua chỗ thiếu, rồi mọi trường hợp bắt đầu sát biên. <b>Rất dễ sai</b>.", "Then you must turn early at the edges, jump over missing parts and handle every start near a border. <b>Very easy to get wrong</b>."], { n: 1, m: 0 });
    push(2, ["Cứ đi trên mặt phẳng vô tận", "Just walk on an endless plane"], ["Xoắn ốc có nhịp rất đều: <b>1, 1, 2, 2, 3, 3, …</b> ô rồi rẽ phải. Đi đúng nhịp đó, ô nào <b>nằm trong lưới</b> thì ghi, ngoài lưới thì thôi.", "The spiral has a steady beat: <b>1, 1, 2, 2, 3, 3, …</b> squares, then turn right. Keep the beat, write a square <b>if it lies in the grid</b>, else ignore it."], { n: 1, m: 0, lines: [0] });
    if (sm) { arms.slice(0, arms.length > MX ? MX - 1 : MX).forEach((t, i) => push(2, [`Đi ${nm[t.d][0]} ${t.s} ô`, `Go ${nm[t.d][1]} ${t.s}`], [t.w.length ? `Ghi được ${t.w.length} ô${t.w.length < t.s ? `, ${t.s - t.w.length} ô ở ngoài lưới` : ""}. Đã có ${t.k} trong ${tot}.` : `Cả ${t.s > 1 ? "đoạn" : "ô"} này ở ngoài lưới, không ghi gì.`, t.w.length ? `${t.w.length} written${t.w.length < t.s ? `, ${t.s - t.w.length} outside the grid` : ""}. ${t.k} of ${tot} so far.` : "All of it is outside the grid, nothing to write."], { n: t.k, m: i + 1, lines: i % 2 ? [2, 3, 4, 5] : [2, 3, 4] })); if (arms.length > MX) push(2, [`Đi tiếp ${arms.length - MX + 1} đoạn nữa`, `${arms.length - MX + 1} more stretches`], ["Vẫn đúng nhịp đó, tới khi đủ mọi ô.", "Same beat, until no square is missing."], { n: tot, m: arms.length, lines: [1, 2, 3, 4, 5] }); } if (!sm || !arms.length) push(2, arms.length ? ["Đi tới khi đủ mọi ô", "Walk until none is missing"] : ["Lưới chỉ có một ô", "The grid is one square"], [arms.length ? `${num(wk)} bước.` : "Xong ngay từ đầu.", arms.length ? `${numE(wk)} steps.` : "Done from the start."], { n: 1, m: 0, lines: [1, 2, 3, 4, 5] });
    end([`Đã ghi đủ <b>${num(tot)}</b> ô.`, `All <b>${numE(tot)}</b> square${es(tot)} are written.`], [`Đi ${num(wk)} bước, ${num(out)} bước ở ngoài: <b>O(max(hàng, cột)²)</b>.`, `${numE(wk)} step${es(wk)}, ${numE(out)} of them outside: <b>O(max(rows, cols)²)</b>.`], ["Chọn mô hình <b>đơn giản hơn bài toán</b> (mặt phẳng vô tận), rồi <b>lọc</b> kết quả.", "Pick a model <b>simpler than the problem</b> (an endless plane), then <b>filter</b>."], { n: tot, m: sm ? arms.length : 0 });
    return { answer, steps, R, C, O: sm ? answer : [], M: sm ? arms.map((t) => [t.a, t.b, t.d]) : [], tot, sm, answer };
  },

  draw(st, g, { R, C, O, M, tot, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const ps = M.flatMap((m) => [m[0], m[1]]).concat([[0, 0], [R - 1, C - 1]]), r0 = Math.min(...ps.map((p) => p[0])), r1 = Math.max(...ps.map((p) => p[0])), c0 = Math.min(...ps.map((p) => p[1])), c1 = Math.max(...ps.map((p) => p[1])), s = Math.min(44, (W - 16) / (c1 - c0 + 1), 300 / (r1 - r0 + 1)), x0 = W / 2 - ((c1 - c0 + 1) * s) / 2, y0 = y + 4, X = (c) => x0 + (c - c0 + 0.5) * s, Y = (a) => y0 + (a - r0 + 0.5) * s, id = new Map(O.map((p, i) => [p.join(), i + 1])); for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const k = id.get(i + "," + j), on = k <= st.n; g.box("c" + i + "_" + j, X(j), Y(i), s - 2, s - 2, { r: 4, c: on ? "g2" : "soft", fill: on ? "tint" : "pane", layer: 0 }); if (on) g.box("t" + k, X(j) - (s > 30 ? s * 0.2 : 0), Y(i) - (s > 30 ? s * 0.2 : 0), Math.min(20, s - 5), Math.min(17, s - 5), { t: String(k), size: Math.max(11, Math.min(13.5, s * 0.36)), bold: true, r: 4, c: "g2", fill: "pane", edge: false, layer: 2 }); } M.slice(0, st.m).forEach(([a, b, d], i) => g.line("m" + i, X(a[1]), Y(a[0]), X(b[1]), Y(b[0]), { c: i === st.m - 1 && !st.done ? "g1" : "g0", w: i === st.m - 1 && !st.done ? 4 : 2.4, arrow: i === st.m - 1, layer: 1 })); g.box("st", X(O[0][1]), Y(O[0][0]), 9, 9, { r: 4.5, c: "g1", fill: "solid", layer: 1 }); y = y0 + (r1 - r0 + 1) * s + 8; note("lg", ["chấm cam: ô xuất phát", "orange dot: the start"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${tot} ô`, `${tot} square${tot === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
