const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3195, Find the Minimum Area to Cover All Ones I. The smallest rectangle has to touch the highest, lowest, leftmost and rightmost one. Scan the grid once and let the frame grow only when a one lies outside. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with a few ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0], [0, 0, 1, 0, 1, 0], [0, 1, 0, 1, 0, 0], [0, 0, 0, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 0], [1, 0, 1]]] },
    ex1: { name: ["Chỉ có một ô 1", "Only a single one"], input: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 5), n = r(3, 6), g = arr(m, () => arr(n, () => (r(0, 9) < 2 ? 1 : 0))); g[r(0, m - 1)][r(0, n - 1)] = 1; return [g];
  },
  code: [
    ["trên = +∞,     dưới = −∞,     trái = +∞,     phải = −∞", "top = +∞,     bottom = −∞,     left = +∞,     right = −∞"],
    ["với mỗi ô (hàng, cột) bằng 1:", "for each cell (row, column) equal to 1:"],
    ["    trên = min(trên, hàng),     dưới = max(dưới, hàng)", "    top = min(top, row),     bottom = max(bottom, row)"],
    ["    trái = min(trái, cột),     phải = max(phải, cột)", "    left = min(left, column),     right = max(right, column)"],
    ["trả về (dưới − trên + 1) × (phải − trái + 1)", "return (bottom − top + 1) × (right − left + 1)"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 7 && n <= 8, T = []; let t = m, b = -1, l = n, q = -1; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (G[i][j] === 1) { const gw = i < t || i > b || j < l || j > q; t = Math.min(t, i); b = Math.max(b, i); l = Math.min(l, j); q = Math.max(q, j); if (sm) T.push({ i, j, gw, B: [t, b, l, q] }); } const h = b - t + 1, w = q - l + 1, answer = h * w, Z = sm ? [t, b, l, q] : null;
    push(0, ["Khung nhỏ nhất chứa mọi ô 1", "The smallest frame around all ones"], ["Tìm hình chữ nhật <b>nhỏ nhất</b> chứa hết các ô 1, trả về diện tích.", "Find the <b>smallest</b> rectangle that holds every 1 and return its area."], {});
    push(0, [`Diện tích nhỏ nhất là ${num(answer)}`, `The smallest area is ${numE(answer)}`], [`Khung cao ${num(h)}, rộng ${num(w)}.`, `The frame is ${numE(h)} high and ${numE(w)} wide.`], { B: Z, dn: true });
    push(1, ["Thử mọi hình chữ nhật?", "Try every rectangle?"], ["Có <b>cỡ m²n²</b> hình, lại phải kiểm tra từng hình.", "There are <b>about m²n²</b> of them, each to be checked."], {});
    push(2, ["Bốn cạnh bị bốn ô 1 chặn lại", "Four ones stop the four sides"], ["Khung phải tới ô 1 <b>cao nhất, thấp nhất, trái nhất, phải nhất</b>. Bốn điều này độc lập.", "The frame must reach the <b>highest, lowest, leftmost and rightmost</b> 1. These four are independent."], { sc: true, lines: [0] });
    T.forEach((o, z) => push(2, [`Gặp ô 1 ở hàng ${o.i}, cột ${o.j}`, `A 1 at row ${o.i}, column ${o.j}`], !z ? ["Khung bắt đầu từ <b>đúng ô này</b>.", "The frame starts as <b>just this cell</b>."] : o.gw ? ["Nó nằm ngoài khung: <b>nới khung ra</b> cho vừa.", "It lies outside: <b>stretch the frame</b> to fit."] : ["Đã nằm trong khung, <b>không đổi gì</b>.", "Already inside, <b>nothing changes</b>."], { ...o, sc: true, lines: [1, 2, 3] })); if (!sm) push(2, ["Quét lưới một lượt", "Scan the grid once"], ["Mỗi ô 1 nới khung ra nếu cần.", "Each 1 stretches the frame if needed."], { lines: [1, 2, 3] });
    end([`${num(h)} × ${num(w)} = <b>${num(answer)}</b>.`, `${numE(h)} × ${numE(w)} = <b>${numE(answer)}</b>.`], ["Quét mỗi ô một lần: <b>O(m × n)</b>.", "Each cell is seen once: <b>O(m × n)</b>."], ["Cần <b>khung bao</b>? Chỉ cần nhớ bốn số: nhỏ nhất và lớn nhất mỗi chiều.", "Need a <b>bounding box</b>? Keep four numbers: min and max in each direction."], { B: Z, dn: true, lines: [4] });
    return { answer, steps, G, m, n, sm };
  },

  draw(st, g, { G, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { y += 4; const past = (i, j) => st.i == null || i < st.i || (i === st.i && j <= st.j), X = table("t", G, (v, i, j) => (v ? (i === st.i && j === st.j ? "g1!" : past(i, j) ? "g0" : "g0-") : past(i, j) && (st.i != null || !st.sc) ? "" : "-"), { max: 40, h: 34, top: Array.from({ length: n }, (_, j) => j), side: Array.from({ length: m }, (_, i) => i), sw: 22 }); if (st.B) { const [a, b, c, d] = st.B, p = 4; g.box("fr", (X.X(c) + X.X(d)) / 2, (X.Y(a) + X.Y(b)) / 2, X.X(d) - X.X(c) + X.c + p, X.Y(b) - X.Y(a) + 34 + p, { t: "", fill: "none", r: 8, thick: true, c: st.dn ? "g2" : "red", on: true, layer: 2 }); } y += 4; if (st.B) chips("z", [[`hàng ${st.B[0]} … ${st.B[1]}`, `rows ${st.B[0]} … ${st.B[1]}`], [`cột ${st.B[2]} … ${st.B[3]}`, `columns ${st.B[2]} … ${st.B[3]}`]], () => (st.dn ? "g2" : "red"), { size: 13 }); }
    if (st.done) ans([`diện tích ${answer}`, `area ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
