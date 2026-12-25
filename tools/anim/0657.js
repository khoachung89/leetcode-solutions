const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 657, Robot Return to Origin. A robot walks on a grid, and it is home exactly when opposite moves cancel out. Viewers play, pause, step or scrub, switch language, change speed and try random walks. It reads like a grid walk visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["RRULLD"] },
    no: { name: ["Không về được", "Not back home"], input: ["UURDL"] },
    loop: { name: ["Đi vòng", "A loop"], input: ["RRDDLLUU"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); if (Math.random() < .5) { const a = [...Array(1 + f(2)).fill("UD"), ...Array(1 + f(3)).fill("LR")].join("").split(""); return [a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]).join("")]; } return [Array.from({ length: 3 + f(6) }, () => "UDLR"[f(4)]).join("")]; },
  code: [
    "return moves.count(\"U\") == moves.count(\"D\") and \\",
    "       moves.count(\"L\") == moves.count(\"R\")",
  ],

  record([moves]) {
    const D = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] }, vi = { U: "lên", D: "xuống", L: "sang trái", R: "sang phải" }, en = { U: "up", D: "down", L: "left", R: "right" }, path = [[0, 0]], steps = [], count = { U: 0, D: 0, L: 0, R: 0 };
    for (const c of moves) { const [x, y] = path[path.length - 1]; path.push([x + D[c][0], y + D[c][1]]); }
    // Reference answer: where the walk really ends.
    const [ex, ey] = path[path.length - 1], plain = !ex && !ey, n = moves.length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, k: 0, count: { ...count }, ...extra });

    push(0, ["Robot có về lại chỗ cũ không?", "Does the robot come home?"], [`Robot đi theo <b>${moves}</b>: U lên, D xuống, L trái, R phải.`, `It follows <b>${moves}</b>: U up, D down, L left, R right.`]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? ["Đi hết các bước thì về đúng gốc.", "After every move it stands on the start."] : ["Đi hết các bước vẫn ở chỗ khác.", "After every move it is somewhere else."], { k: n });
    push(1, ["Phải nhớ cả đường đi?", "Must we remember the whole path?"], ["Không cần. Chỉ hỏi <b>điểm cuối</b>, nên <b>thứ tự các bước không quan trọng</b>.", "No. Only <b>the end point</b> is asked, so <b>the order of moves does not matter</b>."], { k: n });
    push(1, ["Hai hướng ngược nhau thì triệt tiêu", "Opposite moves cancel"], ["Mỗi U xóa một D, mỗi L xóa một R. Về nhà đúng khi <b>U = D và L = R</b>.", "Each U undoes a D, each L undoes an R. It is home exactly when <b>U = D and L = R</b>."]);

    push(2, ["Bốn bộ đếm bằng 0", "Four counters at 0"], ["Vừa đi vừa đếm.", "Walk and count."], { bars: true, lines: [0, 1] });
    if (n > 14) { for (const c of moves) count[c]++; push(2, [`Đếm cả ${n} bước`, `Count all ${n} moves`], ["Chỉ cần đếm, không cần thứ tự.", "Only the counts matter, not the order."], { bars: true, k: n, lines: [0, 1] }); }
    else [...moves].forEach((c, i) => { count[c]++; push(2, [`${c}: đi ${vi[c]}`, `${c}: go ${en[c]}`], [`Đếm ${c} được <b>${count[c]}</b>.`, `The count of ${c} is <b>${count[c]}</b>.`], { bars: true, k: i + 1, last: c, lines: [0, 1] }); });
    const ud = count.U === count.D, lr = count.L === count.R, answer = ud && lr;
    push(2, ["So từng cặp", "Compare the pairs"], [`Lên ${count.U}, xuống ${count.D}: <b>${ud ? "bằng" : "lệch"}</b>. Trái ${count.L}, phải ${count.R}: <b>${lr ? "bằng" : "lệch"}</b>.`, `Up ${count.U}, down ${count.D}: <b>${ud ? "equal" : "unequal"}</b>. Left ${count.L}, right ${count.R}: <b>${lr ? "equal" : "unequal"}</b>.`], { bars: true, k: n, judge: true, lines: [0, 1] });
    if (answer !== plain) throw new Error("recorded run differs from the walk");

    const end = { bars: true, k: n, judge: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [0, 1] });
    push(3, ["Chi phí", "Cost"], ["Đếm qua chuỗi: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Counting over the text: <b>O(n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>thứ tự không ảnh hưởng kết quả</b>, chỉ cần đếm. Hai trục ngang, dọc xét <b>riêng rẽ</b>.", "When <b>order does not change the result</b>, counting is enough. The two axes are judged <b>separately</b>."], end);
    return { moves, path, answer, steps };
  },

  draw(st, g, { moves, path }) {
    const { W } = g, n = moves.length, xs = path.map((p) => p[0]), ys = path.map((p) => p[1]), x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1, y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 1, u = Math.min(52, (W - 20) / (x1 - x0), 250 / (y1 - y0)), top = 62, X = (x) => W / 2 + (x - (x0 + x1) / 2) * u, Y = (y) => top + (y - y0) * u, bottom = Y(y1), m = Math.min(34, (W - 10) / n);
    [...moves].forEach((c, i) => g.text("m" + i, W / 2 + (i - (n - 1) / 2) * m, 20, c, { size: Math.min(24, m * .8), bold: i === st.k - 1, c: i < st.k ? "g1" : "ink", dim: st.part === 2 && i > st.k - 1 && .5 }));
    for (let x = x0; x <= x1; x++) g.line("v" + x, X(x), Y(y0), X(x), bottom, { layer: 0, w: 1 });
    for (let y = y0; y <= y1; y++) g.line("h" + y, X(x0), Y(y), X(x1), Y(y), { layer: 0, w: 1 });
    for (let i = 0; i < st.k; i++) g.line("p" + i, X(path[i][0]), Y(path[i][1]), X(path[i + 1][0]), Y(path[i + 1][1]), { layer: 1, c: "g1", w: 4 });
    const [x, y] = path[st.k], home = !x && !y, r = Math.min(30, u * .62);
    g.box("home", X(0), Y(0), r + 10, r + 10, { t: "", c: "g2", fill: "none", r: 6, layer: 1 });
    g.box("bot", X(x), Y(y), r, r, { t: "", c: st.k === n && st.part !== 1 ? home ? "g2" : "red" : "g0", fill: "solid", r: r / 2, layer: 2 });
    const b = bottom + 40, q = Math.min(76, (W - 20) / 4.6);
    if (st.bars) ["U", "D", "L", "R"].forEach((c, i) => { const ok = i < 2 ? st.count.U === st.count.D : st.count.L === st.count.R; g.box("c" + c, W / 2 + (i - 1.5) * q + (i < 2 ? -10 : 10), b, q - 8, 40, { t: `${c}: ${st.count[c]}`, size: 19, c: st.judge ? ok ? "g2" : "red" : i < 2 ? "g0" : "g3", fill: "tint", on: st.last === c }); });
    g.text("floor", 0, b + 34, "");
  },
};
