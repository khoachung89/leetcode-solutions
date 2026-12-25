const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3128, Right Triangles. Every triangle has exactly one right angle corner, so count by that corner. It pairs with any other one in its row and any other one in its column, which is a single multiplication. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of zeros and ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 1, 0], [0, 1, 1, 1], [1, 0, 1, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 0], [0, 1, 1], [0, 1, 0]]] },
    ex1: { name: ["Không có góc vuông nào", "No right angle at all"], input: [[[1, 0, 0, 0], [0, 1, 0, 1], [1, 0, 0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(3, 5); return [arr(m, () => arr(n, () => (r(0, 9) < 5 ? 1 : 0)))];
  },
  code: [
    ["đếm số ô 1 của mỗi hàng và mỗi cột", "count the ones in each row and each column"],
    ["tổng = 0", "total = 0"],
    ["với mỗi ô (i, j) bằng 1          (làm góc vuông):", "for each cell (i, j) equal to 1          (the right angle):"],
    ["    tổng += (hàng[i] − 1) × (cột[j] − 1)", "    total += (row[i] − 1) × (column[j] − 1)"],
    ["trả về tổng", "return total"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, R = G.map((w) => w.reduce((a, b) => a + b, 0)), C = Array(n).fill(0), sm = m <= 5 && n <= 6, T = []; for (const w of G) for (let j = 0; j < n; j++) C[j] += w[j]; let answer = 0, ones = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (G[i][j]) { ones++; const a = R[i] - 1, b = C[j] - 1; answer += a * b; if (sm) T.push({ i, j, a, b, t: answer }); }
    push(0, ["Ba ô 1 tạo thành góc vuông", "Three ones forming a right angle"], ["Một ô 1 làm góc, một ô 1 khác <b>cùng hàng</b> và một ô 1 khác <b>cùng cột</b> với nó. Không cần kề nhau.", "One 1 is the corner, with another 1 <b>in its row</b> and another 1 <b>in its column</b>. They need not touch."], {});
    push(0, [`Có ${num(answer)} tam giác`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} triangle${es(answer)}`], ["Mỗi tam giác được đếm một lần.", "Each triangle is counted once."], {});
    push(1, ["Thử mọi bộ ba ô 1?", "Try every three ones?"], ["Có tới một triệu ô 1, số bộ ba là <b>k³</b>.", "There can be a million ones; triples number <b>k³</b>."], {});
    push(2, ["Đếm theo ô ở góc vuông", "Count by the right angle"], ["Mỗi tam giác có <b>đúng một</b> góc vuông. Đếm sẵn số ô 1 của mỗi hàng và mỗi cột.", "Each triangle has <b>exactly one</b> right angle. Count the ones per row and column first."], { ct: true, t: 0, lines: [0, 1] });
    if (sm && ones <= 14) T.forEach((t) => push(2, [`Góc ở hàng ${t.i + 1}, cột ${t.j + 1}: ${t.a} × ${t.b} = ${num(t.a * t.b)}`, `Corner at row ${t.i + 1}, column ${t.j + 1}: ${t.a} × ${t.b} = ${numE(t.a * t.b)}`], t.a * t.b ? [`Có ${t.a} ô khác cùng hàng, ${t.b} ô khác cùng cột: <b>ghép tự do</b>.`, `${t.a} other${es(t.a)} in the row, ${t.b} in the column: <b>pair them freely</b>.`] : [t.a ? "Cột này <b>không còn ô 1 nào khác</b>." : "Hàng này <b>không còn ô 1 nào khác</b>.", t.a ? "The column has <b>no other 1</b>." : "The row has <b>no other 1</b>."], { ...t, ct: true, lines: [2, 3] })); else push(2, ["Mỗi ô 1 một phép nhân", "One product per 1"], ["Nhân số ô khác trong hàng với số ô khác trong cột.", "Others in the row times others in the column."], { ct: true, t: sm ? answer : undefined, lines: [2, 3] });
    end([`Có <b>${num(answer)}</b> tam giác.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> triangle${es(answer)}.`], ["Hai lượt qua lưới: <b>O(m × n)</b>.", "Two passes over the grid: <b>O(m × n)</b>."], ["Đếm hình? Tìm <b>đỉnh đặc biệt</b> mà mỗi hình chỉ có một.", "Counting shapes? Find <b>the special point</b> each shape has just once."], { ct: true, t: answer, lines: [4] });
    return { answer, steps, G, m, n, sm, R: sm ? R : [], C: sm ? C : [], out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { G, m, n, sm, R, C, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(46, (W - 60) / n), h = Math.min(40, u), ox = st.ct ? 14 : 0, X = (j) => W / 2 - ox + (j - (n - 1) / 2) * u, y0 = y + h / 2, cur = st.i != null; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const v = G[i][j], me = cur && i === st.i && j === st.j, ln = cur && (i === st.i) !== (j === st.j); g.box(`c${i}_${j}`, X(j), y0 + i * h, u - 5, h - 5, { t: v, size: 17, bold: true, r: 6, ...look(me ? "red!" : v ? (ln ? (i === st.i ? "g1!" : "g3!") : cur ? "g0-" : "g0") : cur && !ln ? "-" : "") }); } if (st.ct) { for (let i = 0; i < m; i++) g.box("r" + i, X(n - 1) + u / 2 + 22, y0 + i * h, 30, h - 9, { t: R[i], size: 15, bold: true, r: 5, ...look("g1" + (cur ? (i === st.i ? "!" : "-") : "")) }); const y1 = y0 + (m - 1) * h + h / 2 + 18; for (let j = 0; j < n; j++) g.box("k" + j, X(j), y1, u - 9, 26, { t: C[j], size: 15, bold: true, r: 5, ...look("g3" + (cur ? (j === st.j ? "!" : "-") : "")) }); y = y1 + 22; note("nn", ["số ô 1 của mỗi hàng và mỗi cột", "ones per row and per column"], { size: 13 }); chips("z", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g4"); } else y = y0 + (m - 1) * h + h / 2 + 6; }
    if (st.done) ans([`${out} tam giác`, `${outE} triangle${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
