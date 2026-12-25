const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2337, Move Pieces to Obtain a String. Pieces never jump over each other, so their order never changes. Then the k-th piece must become the k-th piece, and we only check that each L goes left and each R goes right. Viewers play, pause, step or scrub, switch language, change speed and try random short boards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["R__L_LR_", "_RL_L__R"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["_L__R__R_", "L______RR"] },
    ex1: { name: ["Đi ngược chiều", "The wrong way"], input: ["R_L_R_", "_L_R_R"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 9), s = arr(n, () => "LR__"[r(0, 3)]), t = [...s]; for (let q = r(0, 14); q--;) { const i = r(0, n - 1); if (t[i] === "L" && i > 0 && t[i - 1] === "_") { t[i - 1] = "L"; t[i] = "_"; } else if (t[i] === "R" && i < n - 1 && t[i + 1] === "_") { t[i + 1] = "R"; t[i] = "_"; } } if (r(0, 2) === 0) { const i = r(0, n - 1), j = r(0, n - 1); [t[i], t[j]] = [t[j], t[i]]; } return [s.join(""), t.join("")];
  },
  code: [
    ["i, j = quân đầu tiên của start và của target", "i, j = first piece of start and of target"],
    ["khi còn quân ở cả hai:", "while both still have a piece:"],
    ["    khác chữ:   trả về sai          (thứ tự không bao giờ đổi)", "    different letters:   return false          (the order never changes)"],
    ["    L mà j > i:   sai;     R mà j < i:   sai          (đi ngược chiều)", "    L with j > i:   false;     R with j < i:   false          (wrong direction)"],
    ["    i, j = quân kế tiếp của mỗi bên", "    i, j = the next piece on each side"],
    ["trả về đúng nếu cả hai cùng hết quân", "return true if both run out together"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, a = [], b = []; for (let i = 0; i < n; i++) { if (s[i] !== "_") a.push(i); if (t[i] !== "_") b.push(i); } const T = [], sm = n <= 12; let why = null, k = 0; for (; k < a.length && k < b.length; k++) { const i = a[k], j = b[k], c = s[i]; if (c !== t[j]) why = "ord"; else if (c === "L" ? j > i : j < i) why = "dir"; T.push({ k, i, j, c, d: t[j], bad: why }); if (why) break; } if (!why && a.length !== b.length) why = "cnt"; const answer = !why, cn = (x, c) => [...x].filter((q) => q === c).length, sc = cn(s, "L") === cn(t, "L") && cn(s, "R") === cn(t, "R");
    push(0, ["Trượt quân từ hàng trên tới hàng dưới", "Slide the pieces from top to bottom row"], ["<b>L</b> chỉ trượt sang trái, <b>R</b> chỉ sang phải, qua ô trống. Không được nhảy qua nhau.", "<b>L</b> slides only left, <b>R</b> only right, through empty cells. No jumping over."], {});
    push(0, answer ? ["Biến được", "Yes, it can be done"] : ["Không biến được", "No, it cannot"], answer ? ["Quân nào cũng tới đúng chỗ.", "Every piece reaches its place."] : ["Có ít nhất một quân không thể tới chỗ của nó.", "At least one piece cannot reach its place."], { m: answer ? 99 : 0 });
    push(1, ["Chỉ cần đủ số quân L và R?", "Just equal numbers of L and R?"], sc && !answer ? ["Hai hàng có cùng số quân, thế mà <b>vẫn không được</b>.", "Both rows have the same pieces, and still it <b>fails</b>."] : sc ? ["Chưa đủ. Ví dụ <b>RL</b> và <b>LR</b> cùng số quân, nhưng không quân nào nhảy qua được quân nào.", "Not enough. <b>RL</b> and <b>LR</b> have the same pieces, but neither can jump over the other."] : ["Ở đây số quân đã khác nhau. Mà có bằng nhau thì vẫn <b>chưa đủ</b>.", "The counts already differ here. Even equal counts are <b>not enough</b>."], {});
    push(2, ["Thứ tự các quân không bao giờ đổi", "The order never changes"], ["Vậy quân thứ k ở trên <b>phải thành</b> quân thứ k ở dưới. Xét từng cặp là đủ.", "So the k-th piece above <b>must become</b> the k-th below. Check pair by pair."], { m: 0, lines: [0] });
    if (sm) T.forEach((q) => push(2, q.bad === "ord" ? [`Quân thứ ${q.k + 1}: ${q.c} và ${q.d}`, `Piece ${q.k + 1}: ${q.c} and ${q.d}`] : [`Quân thứ ${q.k + 1}: ${q.c} từ ${q.i} tới ${q.j}`, `Piece ${q.k + 1}: ${q.c} from ${q.i} to ${q.j}`], q.bad === "ord" ? ["Khác chữ nên <b>không thể</b>.", "Different letters: <b>impossible</b>."] : q.bad ? [`${q.c} không đi sang ${q.c === "L" ? "phải" : "trái"} được: <b>không thể</b>.`, `${q.c} cannot go ${q.c === "L" ? "right" : "left"}: <b>impossible</b>.`] : q.i === q.j ? ["Đứng yên tại chỗ.", "It stays where it is."] : [`Sang ${q.c === "L" ? "trái" : "phải"}, <b>đúng chiều</b>.`, `It goes ${q.c === "L" ? "left" : "right"}, <b>the right way</b>.`], { m: q.k + 1, cur: q.k, bad: !!q.bad, lines: q.bad === "ord" ? [1, 2] : q.bad ? [1, 3] : [1, 2, 3, 4] })); else push(2, ["Đi hai con trỏ cùng lúc", "Two pointers side by side"], ["Mỗi con trỏ bỏ qua các ô trống.", "Each skips the empty cells."], { lines: [1, 2, 3, 4] });
    if (why === "cnt") push(2, ["Một bên còn thừa quân", "One side has pieces left over"], [`Trên có ${num(a.length)} quân, dưới có ${num(b.length)}: <b>không thể</b>.`, `${numE(a.length)} above, ${numE(b.length)} below: <b>impossible</b>.`], { m: T.length, cnt: true, lines: [5] });
    end(answer ? ["Quân nào cũng đi được: <b>đúng</b>.", "Every piece can go: <b>true</b>."] : ["Không biến được: <b>sai</b>.", "It cannot be done: <b>false</b>."], ["Mỗi hàng đọc một lượt: <b>O(n)</b>.", "Read each row once: <b>O(n)</b>."], ["Đừng mô phỏng. Tìm điều <b>không bao giờ thay đổi</b>.", "Do not simulate. Find what <b>never changes</b>."], { m: T.length, bad: why === "ord" || why === "dir", cnt: why === "cnt", lines: [5] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", a: sm ? a : [], b: sm ? b : [], n, sm, L: T.length, answer };
  },

  draw(st, g, { s, t, a, b, n, sm, L, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bàn cờ quá dài để vẽ)", "(board too long to draw)"]); else { const sw = 50, cw = Math.min(38, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, y1 = y + 32, y2 = y1 + 92, m = Math.min(st.m || 0, L), cz = Math.min(15, cw * 0.55); g.text("ls", x0 - sw / 2, y1, ["đầu", "start"], { size: 12.5, c: "soft" }); g.text("lt", x0 - sw / 2, y2, ["đích", "target"], { size: 12.5, c: "soft" }); for (let i = 0; i < n; i++) { g.text("i" + i, X(i), y1 - 25, String(i), { size: 11.5, c: "soft" }); [[s, y1, a, "s"], [t, y2, b, "t"]].forEach(([q, cy, P, kk]) => { const c = q[i], z = P.indexOf(i), cur = z >= 0 && z === st.cur, ov = st.cnt && z >= L, bd = (cur || (st.done && z === L - 1)) && st.bad; g.box(kk + i, X(i), cy, cw - 4, 32, { t: c === "_" ? "" : c, size: cz, bold: true, r: 6, c: c === "_" ? "line" : bd || ov ? "red" : c === "L" ? "g0" : "g1", fill: c === "_" ? "none" : "tint", on: cur || bd || ov }); }); } for (let k = 0; k < m; k++) { const bd = st.bad && k === m - 1; g.line("m" + k, X(a[k]), y1 + 18, X(b[k]), y2 - 19, { c: bd ? "red" : s[a[k]] === "L" ? "g0" : "g1", w: k === st.cur ? 3.6 : 2.2, arrow: true, dash: bd }); } y = y2 + 24; note("lg", ["L: chỉ sang trái, R: chỉ sang phải", "L: only left, R: only right"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
