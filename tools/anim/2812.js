const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2812, Find the Safest Path in a Grid. Waves start from all thieves at once and give every cell its distance to the nearest one. Then cells are opened from the safest down; the level at which both corners join is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random square grids up to 6 × 6 with a few thieves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 0, 1], [0, 0, 0, 0], [0, 0, 0, 0], [1, 0, 0, 0]]] },
    ex1: { name: ["Kẻ trộm đứng ở góc", "A thief on the corner"], input: [[[1, 0, 0], [0, 0, 0], [0, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), G = arr(n, () => arr(n, () => 0)); for (let i = r(1, 3); i; i--) G[r(0, n - 1)][r(0, n - 1)] = 1; return [G];
  },
  code: [
    ["đưa mọi kẻ trộm vào hàng đợi với khoảng cách 0", "put every thief in the queue with distance 0"],
    ["loang từng vòng:   ô mới có khoảng cách = ô trước + 1", "spread ring by ring:   a new cell gets previous + 1"],
    ["với d từ lớn xuống 0:", "for d from large down to 0:"],
    ["    mở các ô có khoảng cách d,   nối với ô kề đã mở", "    open the cells at distance d,   join them to open neighbours"],
    ["    hai góc đã nối nhau:   trả về d", "    both corners are joined:   return d"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, D = G.map((q) => q.map(() => -1)), V = [[1, 0], [-1, 0], [0, 1], [0, -1]]; let Q = []; G.forEach((q, i) => q.forEach((v, j) => { if (v) { D[i][j] = 0; Q.push([i, j]); } })); let mx = 0; while (Q.length) { const N = []; for (const [i, j] of Q) for (const [a, b] of V) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < n && z < n && D[x][z] < 0) { D[x][z] = D[i][j] + 1; mx = Math.max(mx, D[x][z]); N.push([x, z]); } } Q = N; } const reach = (d) => { const P = G.map((q) => q.map(() => null)); if (D[0][0] < d) return P; const S = [[0, 0]]; P[0][0] = -1; for (let h = 0; h < S.length; h++) { const [i, j] = S[h]; for (const [a, b] of V) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < n && z < n && P[x][z] === null && D[x][z] >= d) { P[x][z] = [i, j]; S.push([x, z]); } } } return P; }; const sm = n <= 6; let answer = 0, lo = 0, hi = Math.min(D[0][0], D[n - 1][n - 1]); while (lo < hi) { const q = Math.floor((lo + hi + 1) / 2); if (reach(q)[n - 1][n - 1] !== null) lo = q; else hi = q - 1; } answer = lo; const path = []; if (sm) { const P = reach(answer); let c = [n - 1, n - 1]; while (c !== -1) { path.push(c.join()); c = P[c[0]][c[1]]; } } const cnt = (d) => D.flat().filter((v) => v >= d).length;
    push(0, ["Đi từ góc này sang góc kia, tránh xa trộm", "Cross the grid, far from the thieves"], ["Độ an toàn của đường là khoảng cách <b>nhỏ nhất</b> từ một ô trên đường tới một kẻ trộm. Tìm đường an toàn nhất.", "A path is as safe as its <b>smallest</b> distance to any thief. Find the safest one."], {});
    push(0, [`Độ an toàn lớn nhất là ${num(answer)}`, `The best safety is ${numE(answer)}`], answer ? [`Đường này luôn cách kẻ trộm <b>ít nhất ${num(answer)}</b>.`, `This path always stays <b>at least ${numE(answer)}</b> from every thief.`] : ["Đường nào cũng phải đi qua ô có kẻ trộm.", "Every path must cross a thief's cell."], { path });
    push(1, ["Đo tới từng kẻ trộm cho mỗi ô?", "Measure to every thief from each cell?"], ["Tới <b>n⁴</b> phép tính, mà vẫn chưa chọn được đường.", "Up to <b>n⁴</b> operations, and still no path."], {});
    if (sm) for (let d = 0; d <= mx; d++) push(2, d ? [`Vòng ${d}`, `Ring ${d}`] : ["Loang từ mọi kẻ trộm cùng lúc", "Spread from all thieves at once"], d ? [`Các ô cách kẻ trộm gần nhất <b>${d}</b> bước.`, `Cells <b>${d}</b> step${es(d)} from the nearest thief.`] : ["Mọi kẻ trộm bắt đầu với khoảng cách <b>0</b>.", "Every thief starts with distance <b>0</b>."], { w: d, lines: d ? [1] : [0] }); else push(2, ["Loang từ mọi kẻ trộm", "Spread from all thieves"], ["Mỗi ô có khoảng cách tới kẻ trộm gần nhất.", "Each cell gets its distance to the nearest one."], { lines: [0, 1] });
    if (sm) for (let d = mx; d >= answer; d--) { const P = reach(d), ok = P[n - 1][n - 1] !== null; push(2, [`Mở các ô từ ${d} trở lên`, `Open cells with ${d} or more`], ok ? [`Hai góc <b>đã nối nhau</b>. Đáp án là ${d}.`, `The two corners <b>are joined</b>. The answer is ${d}.`] : [`Có ${cnt(d)} ô mở, hai góc <b>chưa nối</b>.`, `${cnt(d)} open cell${es(cnt(d))}, the corners are <b>not joined</b> yet.`], { op: d, R: P.map((q) => q.map((v) => v !== null)), path: ok ? path : null, lines: ok ? [2, 3, 4] : [2, 3] }); } else push(2, ["Mở ô từ an toàn nhất trở xuống", "Open cells from the safest down"], ["Dừng khi hai góc nối nhau.", "Stop when the corners join."], { lines: [2, 3, 4] });
    end([`Độ an toàn lớn nhất: <b>${num(answer)}</b>.`, `The best safety: <b>${numE(answer)}</b>.`], ["Mỗi ô được chạm vài lần: gần như <b>O(n²)</b>.", "Each cell is touched a few times: nearly <b>O(n²)</b>."], ["Muốn <b>chỗ tệ nhất trên đường</b> tốt nhất có thể? Mở dần từ tốt xuống xấu tới khi nối được.", "Want the <b>worst spot on a path</b> as good as possible? Open from best to worst until connected."], { op: answer, path, lines: [4] });
    return { answer, steps, G, D: sm ? D : [], sm, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { G, D, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const O = { max: 40, h: 34, size: 15 }, P = new Set(st.path || []); table("t", G.map((q, i) => q.map((v, j) => (st.w != null ? (D[i][j] <= st.w ? String(D[i][j]) : "") : st.op != null ? String(D[i][j]) : v ? "✗" : ""))), (_, i, j) => { const k = `${i},${j}`, d = D[i][j]; if (st.w != null) return d > st.w ? "" : d === 0 ? "red!" : d === st.w ? "g1!" : "g1"; if (P.has(k)) return "g2!"; if (st.op != null) return d >= st.op ? (st.R && st.R[i][j] ? "g0!" : "g0") : d === 0 ? "red" : "-"; return G[i][j] ? "red!" : (i === 0 && j === 0) || (i === n - 1 && j === n - 1) ? "g0!" : ""; }, O); note("nn", st.w != null ? ["số: khoảng cách tới kẻ trộm gần nhất", "numbers: distance to the nearest thief"] : st.op != null ? ["xanh: ô đã mở; viền đậm: nối với góc trên trái", "blue: open; bold: joined to the top-left corner"] : ["✗: kẻ trộm", "✗: a thief"], { size: 12.5 }); }
    if (st.done) ans([`an toàn ${out}`, `safety ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
