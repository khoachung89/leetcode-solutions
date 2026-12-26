const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 130, Surrounded Regions. Asking whether a region is surrounded is awkward, so ask the opposite: which O can escape? Flood once from the O cells on the border, then flip everything that was not reached. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 4 to 6 rows and columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["X","X","X","X","X","X"],["X","O","O","X","O","X"],["X","X","O","X","X","X"],["X","O","X","O","O","X"],["X","O","X","X","O","X"],["X","X","X","X","O","X"]]] },
    ex1: { name: ["Vòng O kín", "A closed ring of O"], input: [[["X","X","X","X","X"],["X","O","O","O","X"],["X","O","X","O","X"],["X","O","O","O","X"],["X","X","X","X","X"]]] },
    ex2: { name: ["Không ô nào bị vây", "Nothing is surrounded"], input: [[["O","X","X","O"],["O","O","X","O"],["X","O","X","X"],["X","O","O","O"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = r(4, 6); return [arr(r(4, 6), () => arr(w, () => (r(0, 9) < 5 ? "O" : "X")))];
  },
  code: [
    "stack = [every cell on the border]",
    "while stack:",
    "    r, c = stack.pop()",
    "    if inside(r, c) and board[r][c] == \"O\":",
    "        board[r][c] = \"#\"",
    "        stack += the four neighbours of (r, c)",
    "for every cell (r, c):",
    "    if board[r][c] == \"O\": board[r][c] = \"X\"",
    "    elif board[r][c] == \"#\": board[r][c] = \"O\"",
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, w = G[0].length, B = G.map((q) => [...q]), D = [[1, 0], [-1, 0], [0, 1], [0, -1]], ok = (i, j) => i >= 0 && j >= 0 && i < m && j < w, snap = () => B.map((q) => q.join("")), waves = [];
    let cur = [];
    for (let i = 0; i < m; i++) for (let j = 0; j < w; j++) if (B[i][j] === "O" && (i === 0 || j === 0 || i === m - 1 || j === w - 1)) cur.push([i, j]);
    cur.forEach(([i, j]) => (B[i][j] = "#"));
    while (cur.length) { waves.push({ B: snap(), cells: cur.map((q) => q.join()) }); const next = []; for (const [i, j] of cur) for (const [a, b] of D) if (ok(i + a, j + b) && B[i + a][j + b] === "O") { B[i + a][j + b] = "#"; next.push([i + a, j + b]); } cur = next; }
    const marked = snap(), answer = B.map((q) => q.map((v) => (v === "#" ? "O" : "X"))), cells = []; B.forEach((q, i) => q.forEach((v, j) => cells.push([i, j, v])));
    const gone = cells.filter((q) => q[2] === "O").length, kept = cells.filter((q) => q[2] === "#").length, start = G.map((q) => q.join("")), end2 = answer.map((q) => q.join(""));
    // Independent check: collect every region on its own and see whether it touches the border.
    { const C = G.map((q) => [...q]), seen = new Set(); for (let i = 0; i < m; i++) for (let j = 0; j < w; j++) if (G[i][j] === "O" && !seen.has(i * w + j)) { const reg = [[i, j]]; seen.add(i * w + j); let out = false; for (let k = 0; k < reg.length; k++) { const [a, b] = reg[k]; if (!a || !b || a === m - 1 || b === w - 1) out = true; for (const [p, q] of D) if (ok(a + p, b + q) && G[a + p][b + q] === "O" && !seen.has((a + p) * w + b + q)) { seen.add((a + p) * w + b + q); reg.push([a + p, b + q]); } } if (!out) reg.forEach(([a, b]) => (C[a][b] = "X")); } if (C.map((q) => q.join("")).join() !== end2.join()) throw new Error("differs from the check region by region"); }
    // A cell that sees an X in all four directions and still escapes shows why looking along the row and column is not enough.
    const sees = (i, j) => { const e = []; for (const [a, b] of D) { let p = i + a, q = j + b; while (ok(p, q) && G[p][q] !== "X") { p += a; q += b; } if (!ok(p, q)) return null; e.push([p, q]); } return e; };
    let fool = null; for (const [i, j, v] of cells) if (!fool && v === "#") { const e = sees(i, j); if (e) fool = { at: [i, j], e }; }
    push(0, ["Chữ O nào bị X vây kín?", "Which O cells are surrounded by X?"], ["Các O kề nhau theo 4 hướng là một vùng. Vùng <b>không chạm mép lưới</b> thì đổi hết thành X.", "O cells joined in 4 directions form a region. A region that <b>never touches the border</b> turns into X."], { B: start });
    push(0, gone ? [`Đổi ${num(gone)} ô, giữ ${num(kept)} ô`, `Flip ${numE(gone)} cell${es(gone)}, keep ${numE(kept)}`] : ["Không ô nào phải đổi", "Nothing has to change"], [gone ? "Ô <b>đỏ</b> bị vây. Ô <b>xanh ngọc</b> nối được ra mép nên giữ nguyên." : "Mọi O đều nối được ra mép.", gone ? "<b>Red</b> cells are surrounded. <b>Teal</b> cells are joined to the border and stay." : "Every O is joined to the border."], { B: marked, show: true });
    if (fool) push(1, ["Bốn phía đều gặp X là bị vây?", "X on all four sides means surrounded?"], [`Ô hàng ${num(fool.at[0])}, cột ${num(fool.at[1])}: nhìn thẳng hướng nào cũng gặp X. Vậy mà nó <b>vẫn thoát</b>, theo đường gấp khúc.`, `The cell in row ${numE(fool.at[0])}, column ${numE(fool.at[1])} sees an X in every direction. Yet it <b>does escape</b>, along a bent path.`], { B: start, fool });
    else push(1, ["Xét từng vùng một?", "Decide region by region?"], ["Phải gom <b>xong cả vùng</b> mới biết nó có chạm mép không, rồi quay lại đổi từng ô. Làm được nhưng rối.", "You must collect <b>the whole region</b> before you know whether it touches the border, then go back and flip it. It works, but it is messy."], { B: start });
    push(1, ["Hỏi ngược lại: O nào thoát được?", "Ask the opposite: which O escapes?"], ["Thoát được nghĩa là nối tới một O <b>nằm trên mép</b>. Vậy cứ xuất phát từ mép mà loang vào.", "Escaping means being joined to an O <b>on the border</b>. So start from the border and spread inward."], { B: start, rim: true });
    if (!waves.length) push(2, ["Trên mép không có O", "No O on the border"], ["Không có chỗ nào để loang vào: chẳng ô nào thoát được.", "There is nowhere to spread from: no cell escapes."], { B: start, rim: true, lines: [0] });
    const few = waves.length > 9 ? 9 : waves.length;
    for (let k = 0; k < few; k++) { const last = k === few - 1, q = last ? waves.at(-1) : waves[k], c = last ? waves.slice(k).flatMap((z) => z.cells) : q.cells, n = c.length; push(2, k ? (n === 1 ? [`Loang tới hàng ${c[0].replace(",", ", cột ")}`, `Spread to row ${c[0].replace(",", ", column ")}`] : [`Loang thêm ${num(n)} ô`, `Spread to ${numE(n)} more cells`]) : [`${num(n)} chữ O trên mép: thoát`, `${numE(n)} O cell${es(n)} on the border: ${n === 1 ? "it escapes" : "they escape"}`], [k ? "O nào kề ô đã đánh dấu thì cũng thoát được." : "Đánh dấu <b>#</b> để nhớ là được giữ.", k ? "An O next to a marked cell escapes too." : "Mark with <b>#</b> to remember that it stays."], { B: q.B, now: c, lines: k ? [1, 2, 3, 4, 5] : [0, 3, 4] }); }
    push(2, gone ? [`Còn ${num(gone)} chữ O: bị vây, đổi thành X`, `${numE(gone)} O cell${es(gone)} left: surrounded, turn to X`] : ["Không còn O nào chưa đánh dấu", "No unmarked O is left"], [gone ? "Loang hết mà không tới được, tức là không có đường ra mép." : "Không phải đổi ô nào.", gone ? "The spreading never reached them, so they have no way to the border." : "Nothing to flip."], { B: marked.map((q) => q.replace(/O/g, "x")), lines: [6, 7] });
    push(2, ["Trả # về O", "Turn # back into O"], ["Dấu tạm đã xong việc.", "The temporary mark has done its job."], { B: end2, fin: true, lines: [6, 8] });
    end([gone ? `Đổi <b>${num(gone)}</b> ô thành X, giữ <b>${num(kept)}</b> ô O.` : "Lưới <b>giữ nguyên</b>.", gone ? `<b>${numE(gone)}</b> cell${es(gone)} turned into X, <b>${numE(kept)}</b> O cell${es(kept)} kept.` : "The grid <b>stays as it is</b>."], ["Mỗi ô được loang tới nhiều nhất một lần: <b>O(m·n)</b>. Dùng ngăn xếp để không đệ quy quá sâu.", "Each cell is reached at most once: <b>O(m·n)</b>. A stack avoids very deep recursion."], ["Khó kiểm tra “bị vây”? Hãy tìm phần <b>ngược lại</b> từ mép. Bài 417 và 1020 cũng loang từ mép.", "Is “surrounded” hard to test? Find the <b>opposite</b> from the border. Problems 417 and 1020 flood from the border too."], { B: end2, fin: true });
    return { answer, steps, m, w };
  },

  draw(st, g, { m, w }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    y += 6;
    const T = table("a", st.B.map((q) => [...q].map((v) => (v === "x" ? "X" : st.show && v === "#" ? "O" : v))), (v, i, j) => { const c = st.B[i][j], here = i + "," + j, rim = !i || !j || i === m - 1 || j === w - 1; if (c === "x") return "red#"; if (st.show) return c === "O" ? "red#" : c === "#" ? "g2#" : "line"; if (st.fool && st.fool.at.join() === here) return "g1#!"; if (st.fin && c === "O") return "g2#"; if (c === "#") return (st.now || []).includes(here) ? "g2#!" : "g2"; if (c === "O") return st.rim && rim ? "g1#" : "g1"; return "line"; }, { max: 46, h: 38 });
    if (st.fool) { const [i, j] = st.fool.at; st.fool.e.forEach(([p, q], k) => { const dy = Math.sign(p - i), dx = Math.sign(q - j); g.line("ray" + k, T.X(j) + dx * T.c * .46, T.Y(i) + dy * T.h * .46, T.X(q) - dx * T.c * .3, T.Y(p) - dy * T.h * .3, { c: "red", w: 2.6, arrow: true, layer: 2 }); }); }
    y += 4;
    const word = st.show ? ["đỏ: bị vây    xanh ngọc: thoát", "red: surrounded    teal: escapes"] : st.fool ? ["mũi tên đỏ: gặp X", "red arrows: they hit an X"] : st.now ? ["#: thoát được, tô đậm: vừa loang tới", "#: escapes, solid: just reached"] : st.rim ? ["cam đậm: O nằm trên mép", "solid orange: O on the border"] : [" ", " "];
    note("k", word, { size: 13.5 });
    g.text("floor", 0, y, "");
  },
};
