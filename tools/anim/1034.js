const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1034, Coloring A Border. First walk through the whole region and only note which cells lie on its rim; paint afterwards. Painting on the way makes inner cells look like rim cells. Viewers play, pause, step or scrub, switch language, change speed and try random small coloured grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 1, 2], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [2, 1, 1, 1, 3]], 1, 2, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]], 1, 1, 2] },
    ex1: { name: ["Vùng nhỏ", "A small region"], input: [[[1, 2, 2], [2, 3, 2]], 0, 1, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 5); return [arr(m, () => arr(n, () => (r(0, 3) ? 1 : r(1, 3)))), r(0, m - 1), r(0, n - 1), r(1, 5)];
  },
  code: [
    ["loang từ ô cho trước,     chỉ qua các ô cùng màu gốc", "spread from the given cell,     only over cells of its colour"],
    ["với mỗi ô trong vùng, xem 4 ô kề:", "for each cell of the region, look at its 4 neighbours:"],
    ["    ra ngoài lưới hoặc khác màu gốc:     ghi ô này là viền", "    outside the grid or another colour:     note this cell as rim"],
    ["sau khi loang xong mới tô màu các ô viền", "only when all is visited, paint the rim cells"],
  ],

  record([G, r0, c0, col]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, o = G[r0][c0], N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], at = (H, i, j) => (i < 0 || j < 0 || i >= m || j >= n ? null : H[i][j]), d = G.map((q) => q.map(() => 0)); d[r0][c0] = 1; let cur = [[r0, c0]], lv = 1; const L = [1]; while (cur.length) { const nx = []; for (const [i, j] of cur) for (const [a, b] of N4) if (at(G, i + a, j + b) === o && !d[i + a][j + b]) { d[i + a][j + b] = lv + 1; nx.push([i + a, j + b]); } cur = nx; if (nx.length) { lv++; L.push(nx.length); } } const rim = G.map((q, i) => q.map((_, j) => (d[i][j] && N4.some(([a, b]) => at(G, i + a, j + b) !== o) ? 1 : 0))), answer = G.map((q, i) => q.map((v, j) => (rim[i][j] ? col : v))), H = G.map((q) => [...q]), se = G.map((q) => q.map(() => 0)), sk = [[r0, c0]]; se[r0][c0] = 1; while (sk.length) { const [i, j] = sk.pop(); let e = false; for (const [a, b] of N4) { if (at(H, i + a, j + b) !== o) e = true; if (at(G, i + a, j + b) === o && !se[i + a][j + b]) { se[i + a][j + b] = 1; sk.push([i + a, j + b]); } } if (e) H[i][j] = col; } const wr = G.map((q, i) => q.map((_, j) => (H[i][j] !== answer[i][j] ? 1 : 0))), wn = wr.flat().filter(Boolean).length, tot = L.reduce((a, b) => a + b, 0), rn = rim.flat().filter(Boolean).length, sm = m <= 7 && n <= 8;
    push(0, [`Tô viền của vùng chứa ô (${num(r0)}, ${num(c0)})`, `Paint the rim of the region at (${numE(r0)}, ${numE(c0)})`], [`Vùng gồm các ô cùng màu ${num(o)} nối liền nhau theo 4 hướng. Chỉ các ô <b>ở viền</b> đổi thành màu ${num(col)}.`, `The region is all cells of colour ${numE(o)} joined in 4 directions. Only its <b>rim cells</b> change to colour ${numE(col)}.`], { v: 0 });
    push(0, [`${num(rn)} ô viền được tô`, `${numE(rn)} rim cell${es(rn)} painted`], [tot > rn ? `${num(tot - rn)} ô bên trong giữ nguyên.` : "Vùng này không có ô nào nằm hẳn bên trong.", tot > rn ? `${numE(tot - rn)} inner cell${es(tot - rn)} stay as they are.` : "This region has no cell that is fully inside."], { v: 0, h: 1 });
    push(1, ["Vừa loang vừa tô luôn?", "Paint while spreading?"], wn ? [`<b>Sai ${num(wn)} ô</b>: ô kề vừa đổi sang màu mới, nên ô bên trong tưởng mình nằm ở viền.`, `<b>${numE(wn)} cell${es(wn)} wrong</b>: a neighbour has just taken the new colour, so an inner cell takes itself for a rim cell.`] : ["Lần này không hỏng gì, nhưng khi vùng có ô bên trong thì ô vừa tô làm nó tưởng mình nằm ở viền.", "No harm here, but where a region has inner cells, a freshly painted neighbour makes them look like rim cells."], { v: 0, h: 2 });
    push(2, ["Tách thành hai việc", "Split it into two jobs"], ["Trước hết <b>chỉ đọc</b>: loang hết vùng và ghi lại ô viền. Xong hẳn mới <b>sửa</b>.", "First <b>only read</b>: walk the region and note the rim. Only then <b>change</b> anything."], { v: 0 });
    if (sm && L.length <= 9) L.forEach((c, k) => push(2, [k ? `Loang vòng ${k}: thêm ${c} ô` : "Bắt đầu từ ô cho trước", k ? `Spread ${k}: ${c} more cell${es(c)}` : "Start from the given cell"], [k === L.length - 1 ? "Không còn ô cùng màu nào để lan tới." : "Sang các ô kề cùng màu gốc chưa thăm.", k === L.length - 1 ? "No further cell of this colour can be reached." : "On to unvisited neighbours of the same colour."], { v: k + 1, lines: [0] })); else push(2, [`Loang hết vùng: ${num(tot)} ô`, `Walk the region: ${numE(tot)} cells`], ["Qua các ô kề cùng màu gốc.", "Over neighbours of the same colour."], { v: L.length, lines: [0] });
    push(2, [`Ghi ${num(rn)} ô viền`, `Note ${numE(rn)} rim cell${es(rn)}`], ["Ô viền: có ô kề <b>ra ngoài lưới</b> hoặc <b>khác màu gốc</b>. Lưới vẫn chưa bị sửa.", "A rim cell has a neighbour <b>outside the grid</b> or <b>of another colour</b>. The grid is still untouched."], { v: L.length, rm: 1, lines: [1, 2] });
    push(2, ["Giờ mới tô", "Now paint"], [`Đổi các ô đã ghi thành màu ${num(col)}.`, `Change the noted cells to colour ${numE(col)}.`], { v: L.length, h: 1, lines: [3] });
    end([`Đã tô <b>${num(rn)}</b> ô viền.`, `<b>${numE(rn)}</b> rim cell${es(rn)} painted.`], ["Mỗi ô thăm một lần, xem 4 ô kề: <b>O(m · n)</b>.", "Each cell once, with 4 neighbours: <b>O(m · n)</b>."], ["<b>Đừng sửa dữ liệu mà bạn còn đang đọc</b>: ghi lại trước, sửa sau.", "<b>Do not change data you are still reading</b>: note first, change later."], { v: L.length, h: 1 });
    return { answer, steps, G: sm ? G : [], d, rim, H: answer, wr, W2: H, col, r0, c0, n, m, sm, rn, answer };
  },

  draw(st, g, { G, d, rim, H, wr, W2, col, r0, c0, n, m, sm, rn }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const V = st.h === 1 ? H : st.h === 2 ? W2 : G, oth = [...new Set(G.flat())].filter((x) => x !== G[r0][c0]), C = ["g3", "g4", "soft"]; table("gr", V.map((q) => q.map(String)), (v, i, j) => { const x = d[i][j]; if (!x) return C[Math.max(0, oth.indexOf(G[i][j])) % 3] + "-"; if (st.h === 2) return wr[i][j] ? "red!" : rim[i][j] ? "g1" : "g0"; if (st.h === 1) return rim[i][j] ? "g1#" : "g0"; if (st.rm) return rim[i][j] ? "g1!" : "g0"; const s = i === r0 && j === c0; return st.v && x <= st.v ? "g0" + (x === st.v ? "!" : "") : st.v ? "" : s ? "g0!" : "g0"; }, { max: 46, h: 40, size: 17 }); y += 4; if (!st.done) note("lg", st.h === 2 ? ["đỏ: tô nhầm ô bên trong", "red: inner cells painted by mistake"] : st.h === 1 ? ["cam: đã tô; xanh: bên trong, giữ nguyên", "orange: painted; blue: inside, unchanged"] : st.rm ? ["cam: ô viền; xanh: ô bên trong", "orange: rim; blue: inside"] : ["xanh: vùng cùng màu gốc", "blue: the region"], { size: 12.5, c: st.h === 2 ? "red" : "soft" }); }
    if (st.done) ans([`${rn} ô viền`, `${rn} rim cell${rn === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
