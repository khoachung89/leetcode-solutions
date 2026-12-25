const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3393, Count Paths With the Given XOR Value. One number per cell is not enough, because paths with different XOR values have different futures. Keep a small tally per cell, how many paths arrive with each XOR, and every value stays below 16. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1, 5], [7, 10, 0], [12, 6, 4]], 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3, 3, 3], [0, 3, 3, 2], [3, 0, 1, 1]], 2] },
    ex1: { name: ["Không có đường nào", "No path fits"], input: [[[1, 2], [4, 8]], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 3), n = r(2, 4); return [arr(m, () => arr(n, () => r(0, 7))), r(0, 7)];
  },
  code: [
    ["mỗi ô có một bảng:   bảng[x] = số đường tới ô có XOR bằng x", "each cell has a tally:   tally[x] = paths arriving with XOR x"],
    ["ô đầu tiên:   bảng[v] = 1          (v là số trong ô)", "first cell:   tally[v] = 1          (v is the number in the cell)"],
    ["với mỗi ô khác,   mỗi x từ 0 tới 15:", "for every other cell,   each x from 0 to 15:"],
    ["    đến = bảng của ô trên[x]  +  bảng của ô trái[x]", "    arriving = tally above[x]  +  tally left[x]"],
    ["    bảng[x XOR v] = đến   (mod 10⁹ + 7)", "    tally[x XOR v] = arriving   (mod 10⁹ + 7)"],
    ["trả về bảng của ô cuối [k]", "return the last cell's tally [k]"],
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, D = [], sm = m * n <= 12 && n <= 5, T = [], L = (t) => t.map((c, x) => [x, c]).filter(([, c]) => c); for (let i = 0; i < m; i++) { D.push([]); for (let j = 0; j < n; j++) { const v = G[i][j], t = Array(16).fill(0), up = i ? D[i - 1][j] : null, le = j ? D[i][j - 1] : null; if (!i && !j) t[v] = 1; else for (let x = 0; x < 16; x++) t[x ^ v] = ((up ? up[x] : 0) + (le ? le[x] : 0)) % 1000000007; D[i].push(t); if (sm) T.push({ i, j, v, up: up ? L(up) : null, le: le ? L(le) : null, me: L(t), dn: i * n + j }); } } const answer = D[m - 1][n - 1][k], C = sm ? D.map((w) => w.map((t) => t.reduce((a, b) => a + b, 0))) : []; let P = null; if (sm) { const go = (i, j, x, p) => { if (P || i >= m || j >= n) return; const q = [...p, i * n + j], z = x ^ G[i][j]; if (i === m - 1 && j === n - 1) { if (z === k) P = q; return; } go(i + 1, j, z, q); go(i, j + 1, z, q); }; go(0, 0, 0, []); }
    const all = m * n - 1;
    push(0, [`Đếm đường đi có XOR bằng ${num(k)}`, `Count the paths whose XOR is ${numE(k)}`], ["Đi từ góc trên trái tới góc dưới phải, chỉ sang <b>phải</b> hoặc <b>xuống</b>.", "From the top left to the bottom right, moving only <b>right</b> or <b>down</b>."], {});
    push(0, [`Có ${num(answer)} đường`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} path${es(answer)}`], P ? [`Một đường: ${P.map((c) => G[Math.floor(c / n)][c % n]).join(" ⊕ ")} = <b>${num(k)}</b>.`, `One of them: ${P.map((c) => G[Math.floor(c / n)][c % n]).join(" ⊕ ")} = <b>${numE(k)}</b>.`] : ["XOR là phép cộng nhị phân không nhớ, ký hiệu ⊕.", "XOR is binary addition without carries, written ⊕."], { P });
    push(1, ["Đi thử từng đường?", "Walk every path?"], ["Lưới lớn có số đường <b>nhiều khủng khiếp</b>.", "A big grid has <b>an enormous number</b> of paths."], {});
    push(1, ["Mỗi ô nhớ một con số?", "One number per cell?"], ["Không đủ: hai đường tới cùng ô nhưng <b>XOR khác nhau</b> sẽ có kết cục khác nhau.", "Not enough: two paths reaching a cell with <b>different XORs</b> end differently."], {});
    push(2, ["Mỗi ô nhớ một bảng nhỏ", "Give each cell a small tally"], ["Có bao nhiêu đường tới đây <b>với từng giá trị XOR</b>. Chỉ có 16 giá trị, từ 0 tới 15.", "How many paths arrive <b>with each XOR value</b>. There are only 16 values, 0 to 15."], { lines: [0] });
    T.forEach((t) => push(2, [`Ô hàng ${t.i + 1}, cột ${t.j + 1}: số ${num(t.v)}`, `Row ${t.i + 1}, column ${t.j + 1}: number ${numE(t.v)}`], !t.up && !t.le ? [`Bắt đầu: một đường với XOR ${num(t.v)}.`, `The start: one path, with XOR ${numE(t.v)}.`] : t.up && t.le ? [`Gộp hai bảng, rồi đổi mỗi x thành <b>x ⊕ ${num(t.v)}</b>.`, `Merge both tallies, then turn each x into <b>x ⊕ ${numE(t.v)}</b>.`] : [`Chỉ đến được từ ${t.up ? "trên" : "trái"}. Đổi mỗi x thành <b>x ⊕ ${num(t.v)}</b>.`, `Reachable only from ${t.up ? "above" : "the left"}. Turn each x into <b>x ⊕ ${numE(t.v)}</b>.`], { ...t, cur: true, lines: !t.up && !t.le ? [1] : [2, 3, 4] })); if (!sm) push(2, ["Lần lượt từng ô", "Cell by cell"], ["Gộp bảng của ô trên và ô trái, rồi XOR với số trong ô.", "Merge the tallies above and left, then XOR with the cell."], { lines: [2, 3, 4] });
    end([`Bảng ô cuối tại ${num(k)}: <b>${num(answer)}</b> đường.`, `The last tally at ${numE(k)}: <b>${numE(answer)}</b> path${es(answer)}.`], ["Mỗi ô 16 phép: <b>O(16·m·n)</b>.", "16 steps per cell: <b>O(16·m·n)</b>."], ["Một con số không đủ? <b>Thêm vào trạng thái</b> đại lượng có ít giá trị.", "One number not enough? <b>Add to the state</b> a quantity with few values."], { P, dn: all, F: sm ? L(D[m - 1][n - 1]) : null, lines: [5] });
    return { answer, steps, G, C, k, m, n, sm };
  },

  draw(st, g, { G, C, k, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(64, (W - 24) / n), hh = 46, x0 = W / 2 - n * u / 2, y0 = y + 2, X = (j) => x0 + (j + 0.5) * u, Y = (i) => y0 + (i + 0.5) * hh, on = st.P ? new Set(st.P) : null; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const c = i * n + j, me = st.cur && c === st.dn, fr = st.cur && ((i === st.i - 1 && j === st.j) || (i === st.i && j === st.j - 1)), kn = st.dn != null && c <= st.dn; g.box("c" + c, X(j), Y(i), u - 6, hh - 6, { t: "", r: 6, ...look(on ? (on.has(c) ? "g2!" : "") : me ? "g1!" : fr ? (i < st.i ? "g0!" : "g3!") : kn ? "g4" : "") }); g.text("v" + c, X(j), Y(i) - (kn ? 7 : 0), G[i][j], { size: 16, bold: true }); if (kn) g.text("w" + c, X(j), Y(i) + 11, [`${C[i][j]} đường`, `${C[i][j]} path${C[i][j] === 1 ? "" : "s"}`], { size: 11.5 }); }
    y = y0 + m * hh + 6; const F = (t) => t.map(([x, c]) => c > 1 ? `${x} (×${c})` : String(x)), row = (key, words, t, lk) => { note(key + "n", words, { size: 13 }); chips(key + "z", F(t), lk, { size: 13.5, h: 25, min: 34 }); };
    if (st.cur) { if (st.up) row("u", ["XOR từ ô trên:", "XORs from above:"], st.up, () => "g0"); if (st.le) row("l", ["XOR từ ô trái:", "XORs from the left:"], st.le, () => "g3"); row("m", ["XOR tại ô này:", "XORs at this cell:"], st.me, () => "g1!"); } else if (st.F) row("f", [`XOR tại ô cuối, cần ${k}:`, `XORs at the last cell, ${k} wanted:`], st.F, (_, i) => (st.F[i][0] === k ? "g2#" : "")); else note("kk", [`cần XOR bằng ${k}`, `wanted XOR: ${k}`], { bold: true }); }
    if (st.done) ans([`${answer} đường`, `${answer} path${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
