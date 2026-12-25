const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3070, Count Submatrices with Top-Left Element and Sum Less Than k. A rectangle stuck to the top left corner is just its bottom right cell, and its sum is a running total of column sums. Numbers are never negative, so the first sum above k ends the row. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 3, 1, 4], [1, 4, 2, 3], [3, 0, 5, 1]], 14] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[7, 2, 9], [1, 5, 0], [2, 6, 6]], 20] },
    ex1: { name: ["Ô góc đã quá lớn", "The corner alone is too big"], input: [[[5, 1], [1, 1]], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3), n = r(2, 4); return [arr(m, () => arr(n, () => r(0, 6))), r(3, 25)];
  },
  code: [
    ["cột[j] = 0 cho mọi cột,     đếm = 0", "column[j] = 0 for all columns,     count = 0"],
    ["với mỗi hàng:", "for each row:"],
    ["    tổng = 0,     với j từ trái sang phải:", "    sum = 0,     for j from left to right:"],
    ["        cột[j] += ô,     tổng += cột[j]          (hình chữ nhật từ góc tới đây)", "        column[j] += cell,     sum += column[j]          (rectangle from the corner to here)"],
    ["        tổng > k:   dừng hàng này", "        sum > k:   stop this row"],
    ["        đếm += 1", "        count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 5 && n <= 5 && G.flat().every((v) => v < 100), C = Array(n).fill(0), T = []; let answer = 0; const V = sm ? G.map((w) => w.map(() => null)) : []; for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < n; j++) { C[j] += G[i][j]; s += C[j]; const ok = s <= k; if (sm) { V[i][j] = s; T.push({ i, j, s, c: C[j], ok, V: V.map((w) => [...w]), a: answer + (ok ? 1 : 0) }); } if (!ok) break; answer++; } }
    push(0, [`Hình dính góc trên trái, tổng ≤ ${num(k)}`, `Rectangles at the top left, sum ≤ ${numE(k)}`], ["Đếm các hình chữ nhật <b>chứa ô góc trên trái</b> mà tổng không vượt k.", "Count rectangles <b>holding the top left cell</b> whose sum is at most k."], {});
    push(0, [`Có ${num(answer)} hình`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Ô xanh lá là góc dưới phải của một hình đạt.", "Green cells are bottom right corners that work."], { V: sm ? V : null, gd: true });
    push(1, ["Cộng lại từ đầu cho mỗi hình?", "Add up each rectangle again?"], ["Tốn <b>O((m · n)²)</b>, lưới tới một triệu ô.", "That is <b>O((m · n)²)</b> for a million cells."], {});
    push(2, ["Mỗi hình chỉ là một góc dưới phải", "Each one is just a bottom right cell"], ["Nhớ <b>tổng của từng cột</b> qua các hàng đã đi. Cộng dồn chúng sang phải là ra tổng của hình.", "Keep <b>each column's sum</b> over the rows seen. Adding them to the right gives the rectangle."], { V: sm ? G.map((w) => w.map(() => null)) : null, a: 0, lines: [0] });
    T.forEach((t) => push(2, [`Góc ở hàng ${t.i + 1}, cột ${t.j + 1}: tổng ${num(t.s)}`, `Corner at row ${t.i + 1}, column ${t.j + 1}: ${numE(t.s)}`], t.ok ? [`${t.j ? `${t.s - t.c} + tổng cột ${t.c}` : `Tổng cột là ${t.c}`}. Không quá ${num(k)}: <b>đếm</b>.`, `${t.j ? `${t.s - t.c} + column sum ${t.c}` : `The column sum is ${t.c}`}. Within ${numE(k)}: <b>count it</b>.`] : [`Vượt ${num(k)}. Đi sang phải chỉ <b>lớn thêm</b>, dừng hàng này.`, `Above ${numE(k)}. Further right it only <b>grows</b>, so stop this row.`], { ...t, lines: t.ok ? [2, 3, 5] : [3, 4] })); if (!sm) push(2, ["Từng hàng, cộng dồn các cột", "Row by row, add up the columns"], ["Dừng hàng ngay khi vượt k.", "Stop a row once it exceeds k."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> hình.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>.`], ["Mỗi ô nhiều nhất một lần: <b>O(m × n)</b>.", "Each cell at most once: <b>O(m × n)</b>."], ["Một góc <b>cố định</b> thì hình chữ nhật chỉ còn là một ô. Dùng tổng dồn.", "With one corner <b>fixed</b> a rectangle is a single cell. Use running sums."], { V: sm ? V : null, gd: true, a: answer, lines: [6] });
    return { answer, steps, G, k, m, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { G, k, m, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const V = st.V, cur = st.i != null; table("t", G, (_, i, j) => (st.gd ? (V[i][j] != null && V[i][j] <= k ? "g2!" : "-") : cur ? (i === st.i && j === st.j ? (st.ok ? "g1!" : "red!") : i <= st.i && j <= st.j ? (st.ok ? "g1" : "red") : j === st.j && i <= st.i ? "g1" : "") : ""), { max: 46, h: 34 }); if (V) { note("n", ["tổng của hình tới mỗi góc:", "sum of the rectangle to each corner:"], { size: 13 }); table("v", V.map((w) => w.map((v) => (v == null ? "" : v))), (v, i, j) => (v === "" ? "-" : (v <= k ? "g2" : "red") + (cur && i === st.i && j === st.j ? "!" : "")), { max: 46, h: 28, size: 14 }); } chips("z", [[`k = ${k}`, `k = ${k}`], ...(st.a != null ? [[`đã đếm: ${st.a}`, `counted: ${st.a}`]] : [])], (_, i) => (i ? "g4" : "soft"), { size: 13 }); }
    if (st.done) ans([`${out} hình`, `${outE} rectangles`]);
    g.text("floor", 0, y, "");
  },
};
