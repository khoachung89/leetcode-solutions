const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4016, Maximum Area of Two Non-Overlapping Square Submatrices. Each cell learns the largest all-ones square that ends there; then two squares of side k can avoid each other exactly when their corners spread at least k rows or k columns. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1,1,1,0,0],[1,1,1,1,1],[1,1,1,1,1],[0,0,0,1,1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1,1,1,0],[1,1,1,1],[0,0,1,1]]] },
    ex1: { name: ["Không đủ chỗ cho hai hình", "No room for two"], input: [[[0,0],[0,1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 5); return [arr(m, () => arr(n, () => (r(0, 4) ? 1 : 0)))];
  },
  code: [
    ["cạnh[i][j] = 0 nếu ô là 0, ngược lại", "side[i][j] = 0 if the cell is 0, otherwise"],
    ["             1 + min(trên, trái, chéo trên trái)", "             1 + min(up, left, up-left)"],
    ["với k từ lớn xuống 1:", "for k from large down to 1:"],
    ["    góc = các ô có cạnh ≥ k", "    corners = cells with side ≥ k"],
    ["    nếu hàng_max − hàng_min ≥ k hoặc cột_max − cột_min ≥ k:", "    if max_row − min_row ≥ k or max_col − min_col ≥ k:"],
    ["        return k · k", "        return k · k"],
    ["return 0", "return 0"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, D = A.map((q) => q.map(() => 0)); A.forEach((q, i) => q.forEach((v, j) => { if (v) D[i][j] = 1 + (i && j ? Math.min(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1]) : 0); }));
    const top = Math.max(...D.flat()), log = []; let answer = 0, pair = null;
    for (let k = top; k > 0; k--) { const Q = []; D.forEach((q, i) => q.forEach((v, j) => { if (v >= k) Q.push([i, j]); })); const by = (t) => [...Q].sort((a, b) => a[t] - b[t]), R = by(0), C = by(1), dr = R.at(-1)[0] - R[0][0], dc = C.at(-1)[1] - C[0][1], ok = dr >= k || dc >= k; log.push({ k, Q, dr, dc, ok, pick: dr >= k ? [R[0], R.at(-1)] : dc >= k ? [C[0], C.at(-1)] : null }); if (ok) { answer = k * k; pair = log.at(-1).pick; break; } }
    const K = Math.sqrt(answer), ones = A.flat().filter(Boolean).length;
    push(0, ["Hai hình vuông toàn số 1", "Two squares made of 1s"], ["Chọn hai hình vuông <b>cùng cạnh</b>, chỉ phủ ô 1, và <b>không chung ô nào</b>.", "Pick two squares with <b>the same side</b>, covering only 1s, that <b>share no cell</b>."], {});
    push(0, ["Mỗi hình lớn nhất bao nhiêu ô?", "How large can each square be?"], answer ? [`Hai hình cạnh ${K} như trong hình: mỗi hình <b>${answer}</b> ô.`, `Two squares of side ${K}, as shown: <b>${answer}</b> cell${es(answer)} each.`] : ["Không đặt được hai hình nào, nên đáp án là <b>0</b>.", "Two squares cannot be placed, so the answer is <b>0</b>."], { pair, k: K });
    push(1, ["Lấy hình lớn nhất trước?", "Take the biggest square first?"], top > K && answer ? [`Hình lớn nhất có cạnh <b>${top}</b>, nhưng không còn chỗ cho hình thứ hai cùng cạnh.`, `The biggest square has side <b>${top}</b>, but no second one of that side fits beside it.`] : ["Hình lớn nhất có thể đứng một mình, <b>không có bạn cùng cạnh</b> nằm ngoài nó.", "The biggest square may stand alone, with <b>no partner of equal side</b> outside it."], log.length && top > K && answer ? { pair: [log[0].Q[0]], k: top, bad: true } : {});
    push(1, ["Thử mọi cặp hình?", "Try every pair?"], ["Lưới 500 × 500 có tới 250.000 vị trí cho một cạnh, tức <b>hơn 30 tỉ</b> cặp.", "A 500 × 500 grid has up to 250,000 places for one side, that is <b>over 30 billion</b> pairs."], {});
    push(2, ["Hình vuông lớn nhất kết thúc ở mỗi ô", "The largest square ending at each cell"], ["Mỗi ô 1 nhìn ba ô trên, trái và chéo: lấy số <b>nhỏ nhất rồi cộng 1</b>. Đó là cạnh của hình có góc dưới phải ở đây.", "Each 1 looks at the cells above, left and diagonal: take <b>the smallest plus 1</b>. That is the side of the square whose bottom-right corner is here."], { dp: true, lines: [0, 1] });
    push(2, ["Hai hình rời nhau khi nào?", "When are two squares apart?"], ["Khi hai góc cách nhau <b>ít nhất k hàng</b> hoặc <b>ít nhất k cột</b>. Nên chỉ cần nhìn hai góc xa nhau nhất theo hàng và theo cột.", "When their corners are <b>at least k rows</b> or <b>at least k columns</b> apart. So only the farthest corners by row and by column matter."], { dp: true, lines: [2, 3, 4] });
    log.forEach((l) => push(2, [`Cạnh ${l.k}: ${l.ok ? "được" : "không được"}`, `Side ${l.k}: ${l.ok ? "works" : "fails"}`], l.ok ? [`${l.Q.length} góc trải ${l.dr} hàng, ${l.dc} cột. ${l.dr >= l.k ? "Số hàng" : "Số cột"} đạt ${l.k}: <b>đặt được hai hình</b>.`, `${l.Q.length} corners spread over ${l.dr} row${es(l.dr)} and ${l.dc} column${es(l.dc)}. The ${l.dr >= l.k ? "rows" : "columns"} reach ${l.k}: <b>two squares fit</b>.`] : [`${l.Q.length} góc chỉ trải ${l.dr} hàng, ${l.dc} cột, đều dưới ${l.k}. <b>Giảm cạnh</b>.`, `${l.Q.length} corner${es(l.Q.length)} spread${l.Q.length === 1 ? "s" : ""} over only ${l.dr} row${es(l.dr)} and ${l.dc} column${es(l.dc)}, both under ${l.k}. <b>Try a smaller side</b>.`], { dp: true, Q: l.Q, k: l.k, dr: l.dr, dc: l.dc, pair: l.pick, lines: l.ok ? [2, 3, 4, 5] : [2, 3, 4] }));
    end([`Mỗi hình có diện tích <b>${answer}</b>.`, `Each square has area <b>${answer}</b>.`], ["Đi qua lưới <b>một lần</b>, rồi thử nhiều nhất 500 cạnh.", "One pass over the grid, then at most <b>500 sides</b> to try."], ["\"Có cặp nào cách xa ít nhất k?\" chỉ cần <b>nhỏ nhất và lớn nhất</b>, khỏi xét từng cặp.", "\"Is any pair at least k apart?\" needs only <b>the smallest and the largest</b>, not every pair."], { pair, k: K, lines: [answer ? 5 : 6] });
    return { answer, steps, A, D, m, n };
  },

  draw(st, g, { A, D, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const isQ = (i, j) => st.Q && st.Q.some(([a, b]) => a === i && b === j), k = st.k, wh = (i, j) => (st.pair ? st.pair.findIndex(([a, b]) => i <= a && i > a - k && j <= b && j > b - k) : -1);
    note("gn", st.dp ? ["cạnh hình lớn nhất kết thúc ở mỗi ô", "largest side ending at each cell"] : ["lưới 0 và 1", "a grid of 0s and 1s"]);
    const N = (q) => Array.from({ length: q }, (_, i) => i), t = table("g", st.dp ? D : A, (v, i, j) => { const p = wh(i, j); return !A[i][j] ? "soft" : p >= 0 ? (st.bad ? "red" : p ? "g1" : "g0") + (isQ(i, j) ? "!" : "") : isQ(i, j) ? "g2!" : ""; }, { max: 46, h: 40, top: N(n), side: N(m), sw: 20 });
    if (st.Q) { note("qn", [`viền đậm: góc của hình cạnh ${k}`, `thick edge: corners of side-${k} squares`]); chips("d", [[`cách ${st.dr} hàng`, `${st.dr} row${st.dr === 1 ? "" : "s"} apart`], [`cách ${st.dc} cột`, `${st.dc} column${st.dc === 1 ? "" : "s"} apart`], [`cần ${k}`, `need ${k}`]], (v, i) => (i === 2 ? "g3" : (i ? st.dc : st.dr) >= k ? "g2!" : "red")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
