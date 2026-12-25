const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1329, Sort the Matrix Diagonally. Along a diagonal, row minus column never changes, and every diagonal starts in the top row or the left column. Take each one out, sort it and put it back. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[8, 5, 3, 1], [4, 9, 2, 6], [7, 1, 3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 3, 1, 1], [2, 2, 1, 2], [1, 1, 1, 2]]] },
    ex1: { name: ["Chỉ một hàng", "A single row"], input: [[[5, 4, 3, 2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 5); return [arr(m, () => arr(n, () => r(1, 9)))];
  },
  code: [
    ["điểm xuất phát = mọi ô ở hàng đầu và cột đầu", "starts = every cell of the top row and the left column"],
    ["với mỗi điểm xuất phát:     đi chéo xuống phải     (hàng + 1, cột + 1)", "for each start:     go diagonally down-right     (row + 1, column + 1)"],
    ["    lấy các số trên đường ra,     xếp tăng dần", "    take the numbers on the way,     sort them"],
    ["    đi lại đúng đường đó,     ghi vào", "    go the same way again,     writing them back"],
    ["trả về bảng", "return the grid"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, A = G.map((r) => [...r]), sm = m * n <= 30 && n <= 7 && m <= 6, id = G.map((r, i) => r.map((_, j) => i * n + j)), P0 = Array.from({ length: m * n }, (_, i) => i), pos = [...P0], ST = []; for (let c = 0; c < n; c++) ST.push([0, c]); for (let r = 1; r < m; r++) ST.push([r, 0]); const T = []; ST.forEach(([r, c]) => { const L = Math.min(m - r, n - c), v = Array.from({ length: L }, (_, k) => [A[r + k][c + k], id[r + k][c + k]]), b = v.map((x) => x[0]), s = [...v].sort((x, y) => x[0] - y[0] || x[1] - y[1]); s.forEach((x, k) => { A[r + k][c + k] = x[0]; pos[x[1]] = (r + k) * n + c + k; }); T.push({ r, c, L, b, a: s.map((x) => x[0]), P: sm ? [...pos] : [] }); }); const answer = A, big = T.filter((t) => t.L > 1), one = T.filter((t) => t.L === 1).length;
    push(0, ["Xếp tăng dần từng đường chéo", "Sort every diagonal"], ["Mỗi đường chéo đi từ <b>trên trái xuống dưới phải</b> được xếp riêng. Các số không rời khỏi đường chéo của mình.", "Every diagonal running from <b>top left to bottom right</b> is sorted on its own. Numbers never leave their diagonal."], { P: P0, dg: 1 });
    push(0, ["Kết quả", "The result"], ["Đi chéo xuống thì các số không giảm.", "Going down a diagonal, the numbers never decrease."], { P: sm ? [...pos] : [], dg: 1 });
    push(1, ["Xếp từng hàng hay cả bảng?", "Sort the rows, or the whole grid?"], ["Không được: số phải <b>ở lại đường chéo của nó</b>. Xếp không khó, khó là <b>đi cho đúng đường</b>, không sót và không ra ngoài.", "No: a number must <b>stay on its diagonal</b>. Sorting is easy; <b>walking the right cells</b>, missing none and staying inside, is the hard part."], { P: P0 });
    push(2, ["Mỗi đường bắt đầu ở hàng đầu hoặc cột đầu", "Each starts in the top row or the left column"], [`Đi chéo thì hàng và cột cùng tăng 1, nên <b>hàng − cột không đổi</b>. Có ${num(m)} + ${num(n)} − 1 = <b>${num(m + n - 1)}</b> đường.`, `Row and column grow together, so <b>row − column stays the same</b>. There are ${numE(m)} + ${numE(n)} − 1 = <b>${numE(m + n - 1)}</b> diagonal${es(m + n - 1)}.`], { P: P0, sr: 1, lines: [0] });
    if (sm) big.forEach((t) => { const sv = t.b.join() === t.a.join(), i = T.indexOf(t); push(2, [`Từ ô (${t.r}, ${t.c})`, `From cell (${t.r}, ${t.c})`], sv ? [`${t.b.join(", ")}: đã tăng dần sẵn.`, `${t.b.join(", ")}: already in order.`] : [`${t.b.join(", ")} thành <b>${t.a.join(", ")}</b>.`, `${t.b.join(", ")} becomes <b>${t.a.join(", ")}</b>.`], { P: t.P, cu: t.r - t.c, dn: T.slice(0, i).map((x) => x.r - x.c), b: t.b, a: t.a, lines: [1, 2, 3] }); }); else push(2, ["Lần lượt từng đường", "One diagonal at a time"], ["Lấy ra, xếp, ghi lại.", "Take out, sort, write back."], { P: P0, lines: [1, 2, 3] });
    if (sm && one) push(2, one > 1 ? [`${one} đường chỉ có một số`, `${one} diagonals hold a single number`] : ["Một đường chỉ có một số", "One diagonal holds a single number"], ["Không cần xếp gì.", "Nothing to sort."], { P: [...pos], on: T.filter((t) => t.L === 1).map((t) => t.r - t.c), lines: [4] });
    end(["Đã xếp xong mọi đường chéo.", "Every diagonal is sorted."], ["Mỗi ô được xếp một lần: <b>O(m · n · log min(m, n))</b>.", "Each cell is sorted once: <b>O(m · n · log min(m, n))</b>."], ["Trên đường chéo, <b>hàng − cột</b> là hằng số. Mẹo này dùng được cho nhiều bài lưới.", "On a diagonal <b>row − column</b> is constant. The trick helps in many grid problems."], { P: sm ? [...pos] : [], dg: 1, lines: [4] });
    return { answer, steps, V: sm ? G.flat() : [], m, n, sm, answer };
  },

  draw(st, g, { V, m, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(52, (W - 20) / n, 230 / m), x0 = W / 2 - (n * u) / 2, y0 = y + 4, C = ["g0", "g1", "g2", "g3", "g4"], X = (p) => x0 + ((p % n) + 0.5) * u, Y = (p) => y0 + (Math.floor(p / n) + 0.5) * u; V.forEach((v, i) => { const p = st.P[i], r = Math.floor(p / n), c = p % n, d = r - c, cu = st.cu === d, on1 = (st.on || []).includes(d), dn = (st.dn || []).includes(d), col = st.dg ? C[(((d + n) % 5) + 5) % 5] : cu || on1 ? "g1" : dn ? "g2" : st.sr && (r === 0 || c === 0) ? "g3" : st.on ? "g2" : "g0"; g.box("v" + i, X(p), Y(p), u - 6, u - 6, { t: String(v), size: v > 99 ? 14 : 17, bold: true, r: 8, c: col, fill: st.dg || cu || on1 || dn || st.on || (st.sr && (r === 0 || c === 0)) ? "tint" : "pane", on: cu }); }); if (st.sr) for (let c = 0; c < n; c++) { const L = Math.min(m, n - c); if (L > 1) g.line("dl" + c, X(c), Y(c), X((L - 1) * n + c + L - 1), Y((L - 1) * n + c + L - 1), { c: "g3", w: 2, arrow: true, layer: 0 }); } if (st.sr) for (let r = 1; r < m; r++) { const L = Math.min(m - r, n); if (L > 1) g.line("dr" + r, X(r * n), Y(r * n), X((r + L - 1) * n + L - 1), Y((r + L - 1) * n + L - 1), { c: "g3", w: 2, arrow: true, layer: 0 }); } y = y0 + m * u + 8; if (st.b) chips("ba", [st.b.join(", "), "→", st.a.join(", ")], (v, i) => (i === 0 ? "soft" : i === 1 ? "" : "g1"), { size: 15, h: 29 }); }
    if (st.done) ans(["đã xếp", "sorted"]);
    g.text("floor", 0, y, "");
  },
};
