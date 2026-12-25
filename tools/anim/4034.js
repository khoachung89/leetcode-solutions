const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4034, Minimum Bishop Moves to Reach Target. A bishop never changes square colour, so the answer is found by geometry alone: a different colour is impossible, a shared diagonal is one move, and everything else is two. Viewers play, pause, step or scrub, switch language, change speed and try random squares.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2], [1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 1], [1, 8]] },
    ex1: { name: ["Khác màu ô", "Different colours"], input: [[1, 1], [3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = [r(1, 8), r(1, 8)]; let b = a; while (b[0] === a[0] && b[1] === a[1]) b = [r(1, 8), r(1, 8)]; return [a, b];
  },
  code: [
    ["nếu (sr + sc) và (tr + tc) khác tính chẵn lẻ:", "if (sr + sc) and (tr + tc) differ in parity:"],
    ["    return −1   (khác màu ô)", "    return −1   (different square colours)"],
    ["nếu sr − sc == tr − tc hoặc sr + sc == tr + tc:", "if sr − sc == tr − tc or sr + sc == tr + tc:"],
    ["    return 1   (chung đường chéo)", "    return 1   (shared diagonal)"],
    ["return 2", "return 2"],
  ],

  record([S, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [a, b] = S, [c, d] = T, same = (a + b) % 2 === (c + d) % 2, one = same && (a - b === c - d || a + b === c + d), answer = !same ? -1 : one ? 1 : 2;
    const inB = ([x, z]) => x >= 1 && x <= 8 && z >= 1 && z <= 8, X = []; if (answer === 2) { for (const [p, q] of [[a - b, c + d], [c - d, a + b]]) { const x = (p + q) / 2, z = (q - p) / 2; if (inB([x, z])) X.push([x, z]); } }
    const mid = X[0], pt = (p) => `(${p[0]}, ${p[1]})`, col = (s) => (s % 2 ? ["đậm", "dark"] : ["nhạt", "light"]);
    push(0, ["Tượng đi chéo, bao xa cũng được", "A bishop slides along diagonals"], [`Quân tượng đứng ở <b>${pt(S)}</b>, muốn tới <b>${pt(T)}</b> trên bàn cờ 8 × 8 trống.`, `The bishop stands on <b>${pt(S)}</b> and wants to reach <b>${pt(T)}</b> on an empty 8 × 8 board.`], { from: true });
    push(0, ["Ít nhất mấy nước?", "How few moves?"], answer < 0 ? ["Không bao giờ tới được, nên trả về <b>−1</b>.", "It can never get there, so the answer is <b>−1</b>."] : answer === 1 ? ["Chỉ cần <b>1</b> nước, theo một đường chéo.", "Just <b>1</b> move, along one diagonal."] : [`Cần <b>2</b> nước, chẳng hạn ghé qua ${pt(mid)}.`, `It takes <b>2</b> moves, for example by way of ${pt(mid)}.`], { path: answer > 0 });
    push(1, ["Dò từng ô một?", "Search square by square?"], ["Loang (BFS) trên 64 ô vẫn ra, nhưng phải viết hàng đợi và bốn hướng, trong khi <b>vài phép so sánh</b> là đủ.", "A BFS over 64 squares works, but it needs a queue and four directions, while <b>a few comparisons</b> are enough."], { from: true });
    push(1, ["Cứ đi mãi sẽ tới?", "Keep moving and you will get there?"], ["Không phải ô nào cũng tới được. Mỗi bước chéo đổi cả hàng lẫn cột 1 đơn vị, nên <b>hàng + cột giữ nguyên chẵn lẻ</b>.", "Not every square is reachable. A diagonal step changes row and column by 1 each, so <b>row + column keeps its parity</b>."], { col: true });
    push(2, ["Bước 1: so màu ô", "Step 1: compare square colours"], [`${a} + ${b} = ${a + b} và ${c} + ${d} = ${c + d}: ${same ? `cùng ${(a + b) % 2 ? "lẻ" : "chẵn"}, tức <b>cùng màu ${col(a + b)[0]}</b>. Có thể tới.` : "một chẵn một lẻ, tức <b>khác màu</b>. Không thể tới."}`, `${a} + ${b} = ${a + b} and ${c} + ${d} = ${c + d}: ${same ? `both ${(a + b) % 2 ? "odd" : "even"}, so <b>both ${col(a + b)[1]}</b>. Reachable.` : "one even and one odd, so <b>different colours</b>. Unreachable."}`], { col: true, lines: same ? [0] : [0, 1] });
    if (same) { push(2, ["Bước 2: các ô tới được sau 1 nước", "Step 2: squares one move away"], [`Từ ${pt(S)} có hai đường chéo: hàng − cột = ${num(a - b)} và hàng + cột = ${a + b}. ${one ? `Ô đích <b>nằm trên một đường</b>.` : `Ô đích <b>không nằm trên đường nào</b>.`}`, `Two diagonals pass through ${pt(S)}: row − column = ${numE(a - b)} and row + column = ${a + b}. ${one ? "The target <b>is on one of them</b>." : "The target <b>is on neither</b>."}`], { ds: true, lines: one ? [2, 3] : [2] });
      if (!one) { push(2, ["Bước 3: vẽ thêm đường chéo của đích", "Step 3: draw the target's diagonals too"], [`Đường của đích: hàng − cột = ${num(c - d)} và hàng + cột = ${c + d}. Hai nhóm đường <b>cắt nhau</b> trong bàn cờ.`, `The target's diagonals: row − column = ${numE(c - d)} and row + column = ${c + d}. The two groups <b>cross</b> on the board.`], { ds: true, dt: true, lines: [4] }); push(2, ["Ghé qua giao điểm", "Stop at a crossing"], [`${pt(S)} → <b>${pt(mid)}</b> → ${pt(T)}. Hai ô cùng màu luôn có một giao điểm như vậy, nên <b>không bao giờ quá 2 nước</b>.`, `${pt(S)} → <b>${pt(mid)}</b> → ${pt(T)}. Two squares of one colour always have such a crossing, so it <b>never takes more than 2</b>.`], { ds: true, dt: true, path: true, lines: [4] }); } }
    end([answer < 0 ? "Khác màu ô: đáp án là <b>−1</b>." : `Cần <b>${answer}</b> nước.`, answer < 0 ? "Different colours: the answer is <b>−1</b>." : `It takes <b>${answer}</b> move${es(answer)}.`], ["Chỉ <b>vài phép so sánh</b>, không cần bàn cờ.", "Just <b>a few comparisons</b>, no board needed."], ["Tìm điều <b>không bao giờ thay đổi</b> (ở đây là màu ô) để loại ngay trường hợp bất khả thi.", "Look for what <b>never changes</b> (here the square colour) to rule out the impossible at once."], { path: answer > 0, lines: [answer < 0 ? 1 : answer === 1 ? 3 : 4] });
    return { answer, steps, S, T, mid };
  },

  draw(st, g, { S, T, mid, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const D = (P, i, j) => i - j === P[0] - P[1] || i + j === P[0] + P[1], N = [1, 2, 3, 4, 5, 6, 7, 8], is = (P, i, j) => P && P[0] === i && P[1] === j;
    const q = table("b", N.map((i) => N.map((j) => (is(S, i, j) ? "♗" : is(T, i, j) ? "★" : ""))), (v, i0, j0) => { const i = i0 + 1, j = j0 + 1; if (st.col && (is(S, i, j) || is(T, i, j))) return (i + j) % 2 ? "g3!" : "!"; return is(S, i, j) ? "g0!" : is(T, i, j) ? "g2!" : st.path && is(mid, i, j) ? "g1!" : st.ds && D(S, i, j) ? "g0" : st.dt && D(T, i, j) ? "g2" : (i + j) % 2 ? (st.col ? "g3" : "soft") : ""; }, { top: N, side: N, sw: 20, max: 34, h: 31, size: 18 });
    if (st.path) { const L = answer === 2 ? [S, mid, T] : [S, T]; L.slice(1).forEach((p, k) => { const o = L[k], x1 = q.X(o[1] - 1), y1 = q.Y(o[0] - 1), x2 = q.X(p[1] - 1), y2 = q.Y(p[0] - 1), d = Math.hypot(x2 - x1, y2 - y1), u = 12 / d; g.line("p" + k, x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, x2 - (x2 - x1) * u, y2 - (y2 - y1) * u, { c: "red", w: 3, arrow: true, layer: 2 }); }); }
    note("n", ["♗ xuất phát, ★ đích", "♗ start, ★ target"]);
    if (st.done) ans([`đáp án ${answer}`.replace("-", "−"), `answer ${answer}`.replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
