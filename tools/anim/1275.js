const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1275, Find Winner on a Tic Tac Toe Game. A plays plus one and B minus one; a line reaching three wins. Viewers play, pause, step or scrub, switch language, change speed and try random games. It reads like a game state visualizer.",
  samples: {
    main: { name: ["A thắng", "A wins"], input: [[[0, 0], [2, 0], [1, 1], [2, 1], [2, 2]]] },
    b: { name: ["B thắng", "B wins"], input: [[[0, 0], [1, 1], [0, 1], [0, 2], [1, 0], [2, 0]]] },
    draw: { name: ["Hòa", "A draw"], input: [[[0, 0], [1, 1], [2, 0], [1, 0], [1, 2], [2, 1], [0, 1], [0, 2], [2, 2]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = Array.from({ length: 9 }, (_, i) => [Math.floor(i / 3), i % 3]); for (let i = 8; i > 0; i--) { const j = f(i + 1); [a[i], a[j]] = [a[j], a[i]]; } const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], b = Array(9).fill(0), out = [], stop = 5 + f(5); for (const [r, c] of a) { if (out.length === stop) break; b[r * 3 + c] = out.length % 2 ? -1 : 1; out.push([r, c]); if (L.some((l) => Math.abs(l.reduce((s, i) => s + b[i], 0)) === 3)) break; } return [out]; },
  code: [
    "rows, cols, diag, anti = [0]*3, [0]*3, 0, 0",
    "for k, (r, c) in enumerate(moves):",
    "    d = 1 if k % 2 == 0 else -1",
    "    rows[r] += d;  cols[c] += d",
    "    if r == c: diag += d",
    "    if r + c == 2: anti += d",
    "    if any of the four is 3 or -3:",
    "        return 'A' if d == 1 else 'B'",
    "return 'Draw' if len(moves) == 9 else 'Pending'",
  ],

  record([M]) {
    const steps = [], B = Array(9).fill(""), sum = { r0: 0, r1: 0, r2: 0, c0: 0, c1: 0, c2: 0, d: 0, a: 0 }, cells = { r0: [0, 1, 2], r1: [3, 4, 5], r2: [6, 7, 8], c0: [0, 3, 6], c1: [1, 4, 7], c2: [2, 5, 8], d: [0, 4, 8], a: [2, 4, 6] }, show = (v) => String(v).replace("-", "−");
    // Reference answer: look at the finished board.
    const end = Array(9).fill("");
    M.forEach(([r, c], k) => { end[r * 3 + c] = k % 2 ? "B" : "A"; });
    const won = Object.keys(cells).find((k) => { const [x, y, z] = cells[k].map((i) => end[i]); return x && x === y && y === z; }), plain = won ? end[cells[won][0]] : M.length === 9 ? "Draw" : "Pending", V = { A: ["A thắng", "A wins"], B: ["B thắng", "B wins"], Draw: ["hòa", "a draw"], Pending: ["chưa xong", "not over yet"] }, name = { r0: ["hàng 0", "row 0"], r1: ["hàng 1", "row 1"], r2: ["hàng 2", "row 2"], c0: ["cột 0", "column 0"], c1: ["cột 1", "column 1"], c2: ["cột 2", "column 2"], d: ["chéo chính", "main diagonal"], a: ["chéo phụ", "anti-diagonal"] };
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, B: [...B], sum: { ...sum }, touch: [], ...extra });

    push(0, ["Ván cờ ca-rô 3 × 3", "A game of tic-tac-toe"], ["A đi trước (X), B đi sau (O). Từ danh sách nước đi, cho biết <b>ai thắng, hòa, hay chưa xong</b>.", "A goes first (X), B second (O). From the list of moves, tell <b>who won, or if it is a draw or unfinished</b>."]);
    push(0, [`Ở đây: ${V[plain][0]}`, `Here: ${V[plain][1]}`], [`Trả về <b>“${plain}”</b>.`, `Return <b>“${plain}”</b>.`], { B: end, win: won });
    push(1, ["Sau mỗi nước, xem lại cả bàn cờ?", "Re-read the board after every move?"], ["8 đường, mỗi đường 3 ô, lặp lại mỗi nước. Chạy được, nhưng <b>làm thừa</b>.", "8 lines of 3 cells, again after each move. It works, but it is <b>wasteful</b>."]);
    push(1, ["Mỗi đường một con số", "One number per line"], ["A cộng <b>+1</b>, B cộng <b>−1</b> vào các đường đi qua ô vừa đánh. Đường nào chạm <b>+3 hoặc −3</b> là ba quân liền.", "A adds <b>+1</b>, B adds <b>−1</b> to the lines through the cell played. A line reaching <b>+3 or −3</b> is three in a row."]);

    push(2, ["Tám đường đều bằng 0", "All eight lines are 0"], ["3 hàng, 3 cột, 2 đường chéo.", "3 rows, 3 columns, 2 diagonals."], { sums: true, lines: [0] });
    let answer = "", win;
    for (let k = 0; k < M.length && !answer; k++) { const [r, c] = M[k], v = k % 2 ? -1 : 1, touch = ["r" + r, "c" + c, ...(r === c ? ["d"] : []), ...(r + c === 2 ? ["a"] : [])]; B[r * 3 + c] = v > 0 ? "A" : "B"; touch.forEach((t) => { sum[t] += v; }); win = touch.find((t) => Math.abs(sum[t]) === 3); if (win) answer = v > 0 ? "A" : "B"; push(2, win ? [`${answer} đánh (${r}, ${c}): ba quân liền!`, `${answer} plays (${r}, ${c}): three in a row!`] : [`${v > 0 ? "A" : "B"} đánh ô (${r}, ${c})`, `${v > 0 ? "A" : "B"} plays (${r}, ${c})`], win ? [`Tổng của ${name[win][0]} là <b>${show(sum[win])}</b>.`, `The total of ${name[win][1]} is <b>${show(sum[win])}</b>.`] : [`Cộng ${show(v)} vào ${touch.length} đường. Chưa đường nào tới ±3.`, `Add ${show(v)} to ${touch.length} lines. None has reached ±3.`], { sums: true, touch, last: r * 3 + c, win, lines: [1, 2, 3, ...(r === c ? [4] : []), ...(r + c === 2 ? [5] : []), 6, ...(win ? [7] : [])] }); }
    if (!answer) { answer = M.length === 9 ? "Draw" : "Pending"; push(2, M.length === 9 ? ["Kín bàn, không ai thắng", "The board is full, nobody won"] : ["Hết nước đi, bàn còn trống", "No more moves, but cells are free"], [`Kết quả là “${answer}”.`, `The result is “${answer}”.`], { sums: true, lines: [8] }); }
    if (answer !== plain) throw new Error("recorded run differs from the finished board");

    push(3, ["Xong", "Done"], [`Trả về <b>“${answer}”</b>.`, `Return <b>“${answer}”</b>.`], { win, lines: [win ? 7 : 8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nước cập nhật nhiều nhất 4 số: <b>O(1)</b> một nước. Bàn n × n cần O(n) bộ nhớ.", "Each move updates at most 4 numbers: <b>O(1)</b> a move. An n × n board needs O(n) memory."], { win });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay vì xem lại cả bàn, <b>giữ tổng cho mỗi đường</b> và chỉ sửa đường vừa chạm. Bài 348 dùng đúng cách này cho bàn lớn.", "Rather than re-reading the board, <b>keep a total per line</b> and touch only those that change. 348 does so on big boards."], { win });
    return { cells, show, answer, steps };
  },

  draw(st, g, { cells, show }) {
    const { W } = g, p = Math.min(66, (W - 110) / 3), s = p - 7, x0 = W / 2 - p, y0 = 12 + s / 2, X = (i) => x0 + i % 3 * p, Y = (i) => y0 + Math.floor(i / 3) * p, w = st.win ? cells[st.win] : [], C = (v) => v > 0 ? "g0" : v < 0 ? "g1" : "soft";
    st.B.forEach((v, i) => g.box("c" + i, X(i), Y(i), s, s, { t: v === "A" ? "X" : v === "B" ? "O" : "", size: s * .56, bold: true, c: w.includes(i) ? "g2" : v === "A" ? "g0" : v === "B" ? "g1" : "line", fill: v ? "tint" : "pane", on: st.last === i || w.includes(i) }));
    if (st.sums) { const y3 = y0 + 3 * p - 6, lab = { d: [X(8) + p, y3], a: [X(0) - p, y3] }; for (let i = 0; i < 3; i++) { lab["r" + i] = [X(2) + p, y0 + i * p]; lab["c" + i] = [X(i), y3]; } Object.entries(lab).forEach(([k, [x, y]]) => { const v = st.sum[k], on = st.touch.includes(k); g.box("s" + k, x, y, 40, 32, { t: (v > 0 ? "+" : "") + show(v), size: 17, r: 16, c: st.win === k ? "g2" : C(v), fill: v ? "tint" : "pane", on: on || st.win === k }); }); g.text("ld", X(8) + p, y3 + 28, "↘", { size: 17, c: "soft" }); g.text("la", X(0) - p, y3 + 28, "↙", { size: 17, c: "soft" }); }
    g.text("floor", 0, y0 + 3 * p + 40, "");
  },
};
