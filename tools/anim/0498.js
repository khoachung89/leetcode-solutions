const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 498, Diagonal Traverse. Every cell on one slanted line has the same row plus column. Count that sum up from zero, read even lines upwards and odd lines downwards, and no rule for bouncing off the edges is needed. Viewers play, pause, step or scrub, switch language, change speed and try random grids up to 4 by 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 1, 8, 2], [7, 3, 6, 9], [4, 0, 2, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]] },
    ex1: { name: ["Một cột", "A single column"], input: [[[1], [2], [3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 4), b = r(1, 5); return [arr(a, () => arr(b, () => r(0, 9)))];
  },
  code: [
    ["với d = 0 … m + n − 2:", "for d = 0 … m + n − 2:"],
    ["    d chẵn, đi lên:     từ hàng min(d, m − 1), hàng giảm dần", "    d even, go up:     from row min(d, m − 1), rows falling"],
    ["    d lẻ, đi xuống:     từ cột min(d, n − 1), cột giảm dần", "    d odd, go down:     from column min(d, n − 1), columns falling"],
    ["        đọc ô có hàng + cột = d, còn trong bảng thì đọc tiếp", "        read the cell with row + column = d while inside the grid"],
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, G = []; for (let d = 0; d < m + n - 1; d++) { const q = []; if (d % 2 === 0) for (let i = Math.min(d, m - 1); i >= 0 && d - i < n; i--) q.push([i, d - i]); else for (let j = Math.min(d, n - 1); j >= 0 && d - j < m; j--) q.push([d - j, j]); G.push(q); } const answer = G.flat().map(([i, j]) => M[i][j]), sm = m * n <= 20 && m + n <= 10, D = G.length;
    push(0, ["Đọc bảng theo đường chéo", "Read the grid along the diagonals"], ["Đường đầu đi <b>lên</b> bên phải, đường sau đi <b>xuống</b> bên trái, rồi lại lên… Trả về mọi số theo thứ tự đó.", "The first line goes <b>up</b> to the right, the next <b>down</b> to the left, then up again… Return all numbers in that order."], { d: 0 });
    push(0, [`${num(D)} đường chéo`, `${numE(D)} diagonal${es(D)}`], [answer.length <= 12 ? `Kết quả: ${answer.map(num).join(", ")}.` : `Tất cả ${num(m * n)} số.`, answer.length <= 12 ? `The result: ${answer.map(numE).join(", ")}.` : `All ${numE(m * n)} numbers.`], { d: D, all: 1 });
    push(1, ["Đi từng bước, chạm mép thì đổi hướng?", "Step by step, bouncing off the edges?"], ["Làm được, nhưng mép trên, mép phải, mép dưới, mép trái và bốn góc mỗi nơi <b>một luật</b>: lúc sang phải, lúc xuống dưới. <b>Rất dễ sai</b>.", "Possible, but the top, right, bottom and left edges and the four corners each need <b>their own rule</b>: now right, now down. <b>Easy to get wrong</b>."], { d: 0 });
    push(2, ["Cùng đường chéo thì cùng hàng + cột", "Same diagonal, same row + column"], [`Các số trong bảng lúc này là <b>hàng + cột</b>. Tổng chạy từ 0 tới ${num(D - 1)}: đúng ${num(D)} đường, khỏi cần luật ở mép.`, `The numbers shown now are <b>row + column</b>. They run from 0 to ${numE(D - 1)}: exactly ${numE(D)} line${es(D)}, and no edge rules.`], { d: 0, sum: 1, lines: [0] });
    if (sm) G.forEach((q, d) => { const up = d % 2 === 0, [a, b] = q[0], one = q.length === 1; push(2, [`Tổng ${d}: ${one ? "một ô" : up ? "đi lên" : "đi xuống"}`, `Sum ${d}: ${one ? "one cell" : up ? "go up" : "go down"}`], [one ? `Chỉ có ô hàng ${a}, cột ${b}.` : `${d} ${up ? "chẵn" : "lẻ"}: bắt đầu ở hàng ${a}, cột ${b}, ${up ? "hàng giảm, cột tăng" : "hàng tăng, cột giảm"}. Đọc ${q.length} ô.`, one ? `Just the cell in row ${a}, column ${b}.` : `${d} is ${up ? "even" : "odd"}: start at row ${a}, column ${b}, ${up ? "row falling, column rising" : "row rising, column falling"}. Read ${q.length} cells.`], { d: d + 1, cur: d, lines: up ? [0, 1, 3] : [0, 2, 3] }); }); else push(2, ["Đọc lần lượt từng tổng", "Read sum after sum"], [`${num(D)} đường.`, `${numE(D)} lines.`], { d: D, lines: [0, 1, 2, 3] });
    end([answer.length <= 20 ? `<b>${answer.map(num).join(", ")}</b>` : "Mọi số đã được đọc.", answer.length <= 20 ? `<b>${answer.map(numE).join(", ")}</b>` : "Every number has been read."], ["Mỗi ô đọc đúng một lần: <b>O(m · n)</b>.", "Each cell is read exactly once: <b>O(m · n)</b>."], ["Tìm <b>đại lượng không đổi</b> trên mỗi đường (ở đây là hàng + cột) rồi duyệt theo nó.", "Find <b>what stays constant</b> on each line (here row + column) and loop over that."], { d: D, all: 1 });
    return { answer, steps, M: sm ? M : [], G: sm ? G : [], m, n, sm, answer };
  },

  draw(st, g, { M, G, m, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const pal = ["g0", "g1", "g2", "g3", "g4"], R = table("t", M.map((q, i) => q.map((v, j) => String(st.sum ? i + j : v))), (v, i, j) => { const s = i + j; if (st.sum) return pal[s % 5]; if (s === st.cur) return pal[s % 5] + "!"; return s < st.d ? pal[s % 5] : ""; }, { top: Array.from({ length: n }, (_, j) => String(j)), side: Array.from({ length: m }, (_, i) => String(i)), sw: 20, max: 50, h: 44, size: 17 }); G.forEach((q, d) => { if (q.length < 2 || d >= st.d || (st.cur != null && d !== st.cur) || st.sum) return; const [a, b] = q[0], [c, e] = q[q.length - 1], x1 = R.X(b), y1 = R.Y(a), x2 = R.X(e), y2 = R.Y(c), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy * 13, ny = ux * 13; g.line("l" + d, x1 - ux * 12 + nx, y1 - uy * 12 + ny, x2 + ux * 14 + nx, y2 + uy * 14 + ny, { c: pal[d % 5], w: st.cur != null ? 2.6 : 1.8, arrow: true, layer: 2 }); }); y += 8; const out = G.slice(0, st.d).flatMap((q, d) => q.map(([i, j]) => [M[i][j], d])); if (out.length) chips("o", out.map(([v]) => String(v)), (v, i) => pal[out[i][1] % 5] + (out[i][1] === st.cur ? "!" : ""), { size: 14, h: 26, min: 22 }); else y += 26; }
    g.text("floor", 0, y, "");
  },
};
