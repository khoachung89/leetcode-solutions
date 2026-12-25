const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3148, Maximum Difference Score in a Grid. The middle cells of a path cancel out, so only the first and the last cell count. For every last cell take the smallest value above and to the left of it, kept in a table of running minimums. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 8, 5, 9], [7, 3, 9, 6], [5, 8, 7, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[9, 5, 7, 3], [8, 9, 6, 1], [6, 7, 14, 3], [2, 5, 3, 1]]] },
    ex1: { name: ["Bước nào cũng lỗ", "Every move loses"], input: [[[4, 3, 2], [3, 2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3), n = r(2, 4); return [arr(m, () => arr(n, () => r(1, 12)))];
  },
  code: [
    ["nhất = −∞", "best = −∞"],
    ["với mỗi ô,   từng hàng,   từ trái sang phải:", "for each cell,   row by row,   left to right:"],
    ["    trước = min(nhỏ[ô trên],   nhỏ[ô trái])", "    before = min(low[above],   low[left])"],
    ["    nhất = max(nhất,   giá trị ô − trước)", "    best = max(best,   cell value − before)"],
    ["    nhỏ[ô] = min(trước,   giá trị ô)", "    low[cell] = min(before,   cell value)"],
    ["trả về nhất", "return best"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 5 && n <= 5 && G.flat().every((v) => v < 100), one = m * n <= 12, BG = 1e9, lw = Array(n).fill(BG), LW = [], T = [], pos = []; let answer = -BG, br = null; const pr = Array(n).fill(null); for (let i = 0; i < m; i++) { if (sm) LW.push([]); for (let j = 0; j < n; j++) { const l = j ? lw[j - 1] : BG, u = lw[j], bf = Math.min(u, l), src = u <= l ? pr[j] : j ? pr[j - 1] : null, v = G[i][j]; let up = false, d = null; if (bf < BG) { d = v - bf; if (d > answer) { answer = d; br = [src, [i, j]]; up = true; } } if (v <= bf) { lw[j] = v; pr[j] = [i, j]; } else { lw[j] = bf; pr[j] = src; } if (sm) { LW[i].push(lw[j]); if (one || j === n - 1) T.push({ i, j, v, bf: bf < BG ? bf : null, d, up, k: i * n + j, b: answer > -BG ? answer : null, s: src }); } } }
    const f = (v) => (v < 0 ? "−" + -v : "" + v);
    push(0, ["Nhảy sang phải hoặc xuống dưới", "Jump right or down"], ["Mỗi bước được <b>ô đích trừ ô nguồn</b>, xa bao nhiêu cũng được. Phải nhảy ít nhất một lần.", "A jump scores <b>target minus source</b> and may be any length. At least one jump is needed."], {});
    push(0, [`Điểm lớn nhất là ${num(answer)}`, `The best score is ${numE(answer)}`], sm ? [`Từ <b>${G[br[0][0]][br[0][1]]}</b> tới <b>${G[br[1][0]][br[1][1]]}</b>.`, `From <b>${G[br[0][0]][br[0][1]]}</b> to <b>${G[br[1][0]][br[1][1]]}</b>.`] : ["Chỉ ô đầu và ô cuối quan trọng.", "Only the first and last cells matter."], { P: sm ? br : null });
    push(1, ["Thử mọi đường nhảy?", "Try every path?"], ["Số đường <b>bùng nổ</b> theo cỡ lưới.", "The number of paths <b>explodes</b> with the grid."], {});
    push(2, ["Các ô ở giữa triệt tiêu nhau", "The middle cells cancel out"], ["(b − a) + (c − b) = <b>c − a</b>. Với mỗi ô cuối, chỉ cần <b>số nhỏ nhất ở phía trên bên trái</b>.", "(b − a) + (c − b) = <b>c − a</b>. For each last cell we just need <b>the smallest value above and left</b>."], { k: -1, lines: [0] });
    T.forEach((t) => push(2, !one ? [`Xong hàng ${t.i + 1}`, `Row ${t.i + 1} is done`] : t.bf == null ? [`Ô đầu tiên: ${t.v}`, `The first cell: ${t.v}`] : [`${t.v} − ${t.bf} = ${num(t.d)}`, `${t.v} − ${t.bf} = ${numE(t.d)}`], !one ? [`Tốt nhất tới giờ: <b>${f(t.b)}</b>.`, `Best so far: <b>${f(t.b)}</b>.`] : t.bf == null ? ["Chưa có ô nào đứng trước nó.", "No cell comes before it."] : [t.up ? `<b>Tốt hơn</b> trước.` : `Không hơn ${f(t.b)}.`, t.up ? `<b>Better</b> than before.` : `Not above ${f(t.b)}.`].map((s, q) => (q ? `${t.bf} is the smallest above and left. ${s}` : `${t.bf} là số nhỏ nhất ở phía trên bên trái. ${s}`)), { ...t, lines: t.bf == null ? [1, 4] : t.up ? [2, 3, 4] : [2, 4] })); if (!sm) push(2, ["Mỗi ô chỉ nhìn ô trên và ô trái", "Each cell looks up and left"], ["Bảng số nhỏ nhất được nối dài dần.", "The table of minimums grows cell by cell."], { lines: [1, 2, 3, 4] });
    end([`Điểm lớn nhất là <b>${num(answer)}</b>.`, `The best score is <b>${numE(answer)}</b>.`], ["Mỗi ô một lần: <b>O(m × n)</b>.", "Each cell once: <b>O(m × n)</b>."], ["Tổng các hiệu liên tiếp <b>rút gọn</b> còn cuối trừ đầu. Giống mua thấp bán cao.", "A chain of differences <b>collapses</b> to last minus first. It is buy low, sell high."], { P: sm ? br : null, k: m * n - 1, lines: [5] });
    return { answer, steps, G, m, n, sm, one, LW, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { G, m, n, sm, one, LW, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const cur = st.i != null && one, P = st.P; const X = table("t", G, (v, i, j) => { if (P) return i === P[0][0] && j === P[0][1] ? "g0!" : i === P[1][0] && j === P[1][1] ? "g2!" : "-"; if (cur) return i === st.i && j === st.j ? "g1!" : st.s && i === st.s[0] && j === st.s[1] ? "g0!" : i <= st.i && j <= st.j ? "g0" : i * n + j < st.k ? "" : "-"; return ""; }, { max: 46, h: 32 }); if (P) { const [a, b] = P, x1 = X.X(a[1]), y1 = X.Y(a[0]), x2 = X.X(b[1]), y2 = X.Y(b[0]); if (a[1] !== b[1]) g.line("p1", x1 + X.c / 2 - 6, y1, x2 - (a[0] === b[0] ? X.c / 2 - 4 : 0), y1, { c: "red", w: 3, arrow: a[0] === b[0], layer: 2 }); if (a[0] !== b[0]) g.line("p2", x2, y1 + (a[1] === b[1] ? 12 : 0), x2, y2 - 14, { c: "red", w: 3, arrow: true, layer: 2 }); } if (st.k != null) { note("n", ["nhỏ nhất tính tới mỗi ô:", "smallest up to each cell:"], { size: 13 }); table("l", LW.map((w, i) => w.map((v, j) => (i * n + j <= st.k ? v : ""))), (v, i, j) => (v === "" ? "-" : cur && i === st.i && j === st.j ? "g1!" : cur && ((i === st.i - 1 && j === st.j) || (i === st.i && j === st.j - 1)) ? "g0!" : ""), { max: 46, h: 26, size: 14 }); if (st.b != null && !st.done) chips("z", [[`tốt nhất: ${String(st.b).replace("-", "−")}`, `best: ${String(st.b).replace("-", "−")}`]], () => (st.up ? "g2!" : "g4")); } }
    if (st.done) ans([`${out} điểm`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
