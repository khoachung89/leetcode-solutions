const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 999, Available Captures for Rook. Slide in four directions and look only at the first piece met. Viewers play, pause, step or scrub, switch language, change speed and try random boards. It reads like a chessboard simulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["........", "...p....", "...R...p", "........", "...B....", "...p....", "........", "........"].map((r) => [...r])] },
    walls: { name: ["Bị tượng vây quanh", "Surrounded by bishops"], input: [["........", ".ppppp..", ".ppBpp..", ".pBRBp..", ".ppBpp..", ".ppppp..", "........", "........"].map((r) => [...r])] },
    lone: { name: ["Ở góc bàn cờ", "In a corner"], input: [["R......p", "........", "........", "........", "........", "p.......", "........", "........"].map((r) => [...r])] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), r = f(8), c = f(8), b = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => (i === r || j === c ? !f(5) : !f(9)) ? f(3) ? "p" : "B" : ".")); b[r][c] = "R"; return [b]; },
  code: [
    "find the rook at (rr, rc)",
    "captures = 0",
    "for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):",
    "    r, c = rr + dr, rc + dc",
    "    while 0 <= r < n and 0 <= c < n:",
    "        if board[r][c] != \".\":",
    "            captures += board[r][c] == \"p\"",
    "            break",
    "        r, c = r + dr, c + dc",
    "return captures",
  ],

  record([board]) {
    const n = board.length, rr = board.findIndex((r) => r.includes("R")), rc = board[rr].indexOf("R"), steps = [], rays = [];
    // Reference answer: strip the dots from the row and the column.
    const near = (line) => { const s = line.filter((c) => c !== ".").join(""), i = s.indexOf("R"); return (s[i - 1] === "p") + (s[i + 1] === "p"); }, plain = near(board[rr]) + near(board.map((r) => r[rc]));
    let captures = 0;
    const calc = () => [{ c: "g2", t: [`ăn được <strong>${captures}</strong>`, `captures <strong>${captures}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rays: rays.map((r) => ({ ...r })), ...extra });

    push(0, ["Quân xe ăn được mấy quân tốt?", "How many pawns can the rook take?"], ["Xe (R) đi thẳng <b>bốn hướng</b>. Tốt (p) thì ăn được. Tượng (B) cùng phe, <b>chắn đường</b>.", "The rook (R) slides in <b>four directions</b>. It takes pawns (p). Bishops (B) are friends and <b>block the way</b>."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Chỉ tính các quân tốt ăn được <b>ngay trong một nước</b>.", "Only pawns it can take <b>in one move</b> count."]);
    push(1, ["Đếm tốt cùng hàng, cùng cột?", "Count pawns in its row and column?"], ["Sai: quân tốt có thể đứng <b>sau lưng quân khác</b>.", "Wrong: a pawn may stand <b>behind another piece</b>."]);
    push(1, ["Chỉ quân gặp đầu tiên là quan trọng", "Only the first piece met matters"], ["Trượt từng ô cho đến khi <b>gặp quân đầu tiên</b> hoặc hết bàn cờ. Quân đó là tốt thì cộng 1.", "Slide square by square until <b>the first piece</b> or the edge. If that piece is a pawn, add 1."]);

    push(2, [`Xe ở hàng ${rr}, cột ${rc}`, `The rook is at row ${rr}, column ${rc}`], ["Chưa ăn quân nào.", "Nothing taken yet."], { calc: calc(), lines: [0, 1] });
    for (const [dr, dc, vi, en] of [[1, 0, "Xuống", "Down"], [-1, 0, "Lên", "Up"], [0, 1, "Sang phải", "Right"], [0, -1, "Sang trái", "Left"]]) {
      let r = rr + dr, c = rc + dc, free = 0;
      while (r >= 0 && r < n && c >= 0 && c < n && board[r][c] === ".") { r += dr; c += dc; free++; }
      const out = r < 0 || r >= n || c < 0 || c >= n, x = out ? "" : board[r][c];
      if (x === "p") captures++;
      if (!out || free) rays.push({ r: out ? r - dr : r, c: out ? c - dc : c, x });
      const pass = [free ? `Qua ${free} ô trống. ` : "", free ? `${free} empty square${free === 1 ? "" : "s"}. ` : ""];
      push(2, x === "p" ? [`${vi}: gặp tốt`, `${en}: a pawn`] : x ? [`${vi}: gặp tượng`, `${en}: a bishop`] : [`${vi}: hết bàn cờ`, `${en}: the edge`], [`${pass[0]}${x === "p" ? "<b>Ăn được.</b>" : x ? "<b>Bị chắn.</b>" : "Không có quân nào."}`, `${pass[1]}${x === "p" ? "<b>It can be taken.</b>" : x ? "<b>Blocked.</b>" : "No piece there."}`], { now: rays.length - 1, live: !out || free > 0, calc: calc(), lines: x ? [2, 3, 4, 5, 6, 7] : [2, 3, 4, 8] });
    }
    if (captures !== plain) throw new Error("recorded run differs from stripping the dots");

    push(3, ["Xong", "Done"], [`Trả về <b>${captures}</b>.`, `Return <b>${captures}</b>.`], { lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Tìm xe <b>O(n²)</b>, trượt bốn hướng chỉ <b>O(n)</b>. Bàn cờ luôn là 8 × 8.", "Finding the rook is <b>O(n²)</b>, the four slides just <b>O(n)</b>. The board is always 8 × 8."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Ghi bốn hướng thành <b>danh sách (dr, dc)</b> rồi dùng chung một vòng lặp. Khỏi viết bốn đoạn mã giống nhau.", "Keep the directions in <b>a list of (dr, dc)</b> and share one loop, instead of writing four copies."]);
    return { board, n, rr, rc, answer: captures, steps };
  },

  draw(st, g, { board, n, rr, rc }) {
    const { W } = g, p = Math.min(38, (W - 12) / n), X = (c) => W / 2 + (c - (n - 1) / 2) * p, Y = (r) => 8 + p / 2 + r * p;
    board.forEach((row, r) => row.forEach((x, c) => { g.box(`s${r}_${c}`, X(c), Y(r), p - 1, p - 1, { t: "", c: "line", fill: (r + c) % 2 ? "tint" : "none", r: 3, layer: 0 }); if (x === ".") return; const hit = st.rays.findIndex((k) => k.r === r && k.c === c && k.x), got = hit >= 0 && x === "p"; g.box(`q${r}_${c}`, X(c), Y(r), p - 9, p - 9, { t: x, size: p * .46, r: p / 2, c: x === "R" ? "g0" : x === "B" ? "g3" : got ? "g2" : "g1", fill: x === "R" || hit >= 0 ? "solid" : "pane", on: x === "R" && st.part > 1 || st.live && hit === st.now && hit >= 0, layer: 2 }); }));
    st.rays.forEach((k, i) => { const s = .42 * p, dr = Math.sign(k.r - rr), dc = Math.sign(k.c - rc), e = k.x ? .45 * p : 0; g.line("r" + i, X(rc) + dc * s, Y(rr) + dr * s, X(k.c) - dc * e, Y(k.r) - dr * e, { c: k.x === "p" ? "g2" : k.x ? "red" : "soft", w: st.live && st.now === i ? 5 : 3, layer: 1 }); });
    g.text("floor", 0, Y(n - 1) + p / 2 + 8, "");
  },
};
