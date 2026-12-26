const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4061, Minimum Queen Moves to Reach Target. A queen reaches any square in at most two moves, along the row and then the column, so the answer is 0 for the same square, 1 for a shared row, column or diagonal, and 2 otherwise. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of squares.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2], [1, 3]] },
    ex1: { name: ["Cùng đường chéo", "Same diagonal"], input: [[8, 1], [1, 8]] },
    ex2: { name: ["Đứng sẵn ở đích", "Already there"], input: [[1, 1], [1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = [r(1, 8), r(1, 8)], k = r(1, 7); return [a, Math.random() < .5 || a[0] + k > 8 || a[1] + k > 8 ? [r(1, 8), r(1, 8)] : [a[0] + k, a[1] + k]];
  },
  code: [
    "dr = abs(source[0] - target[0])",
    "dc = abs(source[1] - target[1])",
    "if dr == 0 and dc == 0:",
    "    return 0",
    "if dr == 0 or dc == 0 or dr == dc:",
    "    return 1",
    "return 2",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [a, b] = A, [p, q] = B, dr = Math.abs(a - p), dc = Math.abs(b - q), answer = !dr && !dc ? 0 : !dr || !dc || dr === dc ? 1 : 2;
    const dist = { [a + "," + b]: 0 }, Q = [[a, b]]; for (const [r, c] of Q) for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) if (u || v) for (let r1 = r + u, c1 = c + v; r1 > 0 && c1 > 0 && r1 < 9 && c1 < 9; r1 += u, c1 += v) if (dist[r1 + "," + c1] === undefined) { dist[r1 + "," + c1] = dist[r + "," + c] + 1; Q.push([r1, c1]); }
    if (dist[p + "," + q] !== answer) throw new Error("recorded run differs from breadth-first search");
    const ones = Object.values(dist).filter((x) => x === 1).length, nm = (r, c) => `(${r}, ${c})`, S = nm(a, b), T = nm(p, q), route = answer === 2 ? [[a, b], [a, q], [p, q]] : answer ? [[a, b], [p, q]] : [];
    push(0, [`Hậu đi từ ${S} tới ${T}`, `A queen from ${S} to ${T}`], ["Mỗi nước đi thẳng theo <b>hàng, cột hoặc đường chéo</b>, bao nhiêu ô cũng được. Phải dừng <b>đúng</b> ô đích. Cần ít nhất mấy nước?", "Each move follows a <b>row, column or diagonal</b>, any distance. She must stop <b>exactly</b> on the target. How few moves?"], {});
    push(0, [`Đáp án: ${answer} nước`, `Answer: ${answer} move${es(answer)}`], answer === 2 ? [`Một nước không tới được. Hai nước thì được, qua ô ${nm(a, q)}.`, `One move cannot reach it. Two can, through ${nm(a, q)}.`] : answer ? ["Hai ô nằm trên cùng một đường thẳng của hậu.", "The two squares share a line of the queen."] : ["Hậu đã đứng sẵn ở đích.", "The queen is already on the target."], { route });
    push(1, ["Tìm lan ra khắp bàn cờ?", "Search the whole board?"], [`Tìm theo chiều rộng: một nước tới được ${ones} ô (tô cam), rồi từ từng ô đó lại lan tiếp. Đúng, nhưng <b>thừa</b>.`, `Breadth-first search: one move reaches ${ones} squares (orange), then spread again from each. Correct, but <b>far too much</b>.`], { all: true });
    push(1, ["Không bao giờ quá 2 nước", "Never more than 2 moves"], [`Đi ngang tới <b>cột đích</b>, rồi đi dọc tới ô đích. Ô rẽ (hàng xuất phát, cột đích) = ${nm(a, q)} luôn nằm trên bàn. Chỉ còn phải hỏi: có được 0 hay 1 nước không?`, `Go along the row to the <b>target's column</b>, then along that column. The corner (start row, target column) = ${nm(a, q)} is always on the board. So only ask: is it 0 or 1?`], answer === 2 ? { route } : { });
    push(2, [`Lệch ${dr} hàng, ${dc} cột`, `${dr} row${es(dr)} and ${dc} column${es(dc)} apart`], [`dr = |${a} − ${p}| = <b>${dr}</b>, dc = |${b} − ${q}| = <b>${dc}</b>.`, `dr = |${a} − ${p}| = <b>${dr}</b>, dc = |${b} − ${q}| = <b>${dc}</b>.`], { d: 1, lines: [0, 1] });
    const same = !dr && !dc; push(2, same ? ["Đã ở đích: 0 nước", "Already there: 0 moves"] : ["Đã ở đích chưa? Chưa", "Already there? No"], same ? ["dr và dc đều bằng 0.", "Both dr and dc are 0."] : ["dr và dc không cùng bằng 0, nên cần ít nhất 1 nước.", "dr and dc are not both 0, so at least 1 move is needed."], { d: 1, route: [], lines: same ? [2, 3] : [2] });
    if (!same) { const chk = [[!dr, "row", `Cùng hàng? ${dr ? "Không" : "Có"}`, `Same row? ${dr ? "No" : "Yes"}`, `dr = ${dr}`], [!dc, "col", `Cùng cột? ${dc ? "Không" : "Có"}`, `Same column? ${dc ? "No" : "Yes"}`, `dc = ${dc}`], [dr === dc, "dia", `Cùng đường chéo? ${dr === dc ? "Có" : "Không"}`, `Same diagonal? ${dr === dc ? "Yes" : "No"}`, `dr = ${dr}, dc = ${dc}`]]; for (const [yes, line, vi, en, why] of chk) { push(2, [vi, en], [yes ? `${why}: ô đích nằm trên đường này, <b>1 nước</b> là tới.` : `${why}${line === "dia" ? ", khác nhau" : ", khác 0"}: ô đích không nằm trên đường này.`, yes ? `${why}: the target lies on this line, so <b>1 move</b>.` : `${why}${line === "dia" ? ", not equal" : ", not 0"}: the target is not on this line.`], { d: 1, line, route: yes ? route : undefined, lines: yes ? [4, 5] : [4] }); if (yes) break; } }
    if (answer === 2) { push(2, [`Nước 1: đi ngang tới ${nm(a, q)}`, `Move 1: along the row to ${nm(a, q)}`], ["Vào đúng cột của ô đích.", "Into the target's column."], { d: 1, route: route.slice(0, 2), lines: [6] }); push(2, [`Nước 2: đi dọc tới ${T}`, `Move 2: along the column to ${T}`], ["Một nước không được, hai nước được: đáp án là <b>2</b>.", "One move fails and two work: the answer is <b>2</b>."], { d: 1, route, lines: [6] }); }
    end([`Ít nhất <b>${answer}</b> nước.`, `The fewest is <b>${answer}</b> move${es(answer)}.`], ["Vài phép so sánh: thời gian <b>O(1)</b>, bộ nhớ <b>O(1)</b>.", "A few comparisons: time <b>O(1)</b>, memory <b>O(1)</b>."], ["Trước khi tìm kiếm, hãy hỏi: đáp án <b>tối đa là bao nhiêu</b>? Ở đây chỉ có 0, 1, 2. Cùng đường chéo khi <b>dr = dc</b>.", "Before searching, ask: how <b>large</b> can the answer be? Here only 0, 1 or 2. A shared diagonal means <b>dr = dc</b>."], { d: 1, route, lines: [answer === 2 ? 6 : answer ? 5 : 3] });
    return { answer, steps, a, b, p, q, dr, dc };
  },

  draw(st, g, { a, b, p, q, dr, dc, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sees = (r, c) => r === a || c === b || Math.abs(r - a) === Math.abs(c - b), on = (r, c) => (st.all ? sees(r, c) : st.line === "row" ? r === a : st.line === "col" ? c === b : st.line === "dia" ? Math.abs(r - a) === Math.abs(c - b) : false);
    y += 6; const N = [1, 2, 3, 4, 5, 6, 7, 8], T = table("t", N.map(() => N.map(() => "")), (v, i, j) => { const r = i + 1, c = j + 1; return r === a && c === b ? "g0#" : r === p && c === q ? "g2#" : on(r, c) ? "g1" : (r + c) % 2 ? "soft-" : "line"; }, { top: N, side: N, sw: 22, max: 36, h: 34 });
    const X = (c) => T.X(c - 1), Y = (r) => T.Y(r - 1);
    if (st.route) st.route.slice(1).forEach(([r, c], k) => { const [r0, c0] = st.route[k], d = Math.hypot(X(c) - X(c0), Y(r) - Y(r0)) || 1, ux = (X(c) - X(c0)) / d, uy = (Y(r) - Y(r0)) / d, s = k ? 0 : 15; g.line("m" + k, X(c0) + ux * s, Y(r0) + uy * s, X(c) - ux * (r === p && c === q ? 15 : 0), Y(r) - uy * (r === p && c === q ? 15 : 0), { c: "g3", w: 4, arrow: true, layer: 2 }); });
    g.text("qq", X(b), Y(a), a === p && b === q ? "★" : g.t(["H", "Q"]), { size: 17, bold: true, c: "pane" }); if (a !== p || b !== q) g.text("tt", X(q), Y(p), "★", { size: 17, bold: true, c: "pane" });
    note("l", a === p && b === q ? ["★ hậu và đích cùng một ô", "★ queen and target on one square"] : ["H = hậu     ★ = đích", "Q = queen     ★ = target"], { size: 13.5 });
    if (st.d) note("d", `dr = ${dr}     dc = ${dc}`, { size: 15, bold: true, c: "g1" });
    if (st.done) ans([answer + " nước", answer + (answer === 1 ? " move" : " moves")]);
    g.text("floor", 0, y, "");
  },
};
