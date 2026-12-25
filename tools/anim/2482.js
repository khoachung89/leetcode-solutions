const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2482, Difference Between Ones and Zeros in Row and Column. Every cell only needs two numbers: ones minus zeros of its row, and ones minus zeros of its column. Count those once, and each cell is a single addition. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 1, 1], [0, 0, 1, 0], [1, 1, 1, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 1], [1, 0, 1], [0, 0, 1]]] },
    ex1: { name: ["Chỉ một hàng", "A single row"], input: [[[1, 0, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 6); return [arr(m, () => arr(n, () => r(0, 1)))];
  },
  code: [
    ["hàng[i] = (số 1) − (số 0) của hàng i", "row[i] = (ones) − (zeros) of row i"],
    ["cột[j] = (số 1) − (số 0) của cột j", "col[j] = (ones) − (zeros) of column j"],
    ["với mỗi ô (i, j):", "for each cell (i, j):"],
    ["    kết quả[i][j] = hàng[i] + cột[j]", "    result[i][j] = row[i] + col[j]"],
    ["trả về kết quả", "return result"],
  ],

  record([G]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, R = G.map((q) => q.reduce((a, v) => a + (v ? 1 : -1), 0)), K = G[0].map((_, j) => G.reduce((a, q) => a + (q[j] ? 1 : -1), 0)), answer = G.map((_, i) => K.map((c) => R[i] + c)), sm = m <= 6 && n <= 7, f = (v) => (v < 0 ? "−" + -v : String(v)), one = (i) => G[i].filter((v) => v).length, onc = (j) => G.filter((q) => q[j]).length;
    const ci = 0, cj = n > 1 ? 1 : 0;
    push(0, ["Số 1 trừ số 0 trên hàng và cột", "Ones minus zeros along row and column"], ["Mỗi ô lấy: số 1 trên hàng và cột của nó, <b>trừ</b> số 0 trên hàng và cột đó.", "Each cell takes the ones in its row and column <b>minus</b> the zeros there."], { g: 1 });
    push(0, [`Ví dụ ô hàng ${ci}, cột ${cj}`, `For example row ${ci}, column ${cj}`], [`Hàng: ${one(ci)} số 1, ${n - one(ci)} số 0. Cột: ${onc(cj)} số 1, ${m - onc(cj)} số 0. Kết quả <b>${f(answer[ci][cj])}</b>.`, `Row: ${one(ci)} one${es(one(ci))}, ${n - one(ci)} zero${es(n - one(ci))}. Column: ${onc(cj)} one${es(onc(cj))}, ${m - onc(cj)} zero${es(m - onc(cj))}. Result <b>${f(answer[ci][cj])}</b>.`], { g: 1, c: [ci, cj] });
    push(1, ["Mỗi ô đếm lại hàng và cột?", "Recount for every cell?"], ["Các ô cùng hàng cứ đếm lại <b>đúng hàng đó</b>. Tốn O(m × n × (m + n)).", "Cells in one row keep counting <b>the same row</b>. That is O(m × n × (m + n))."], { g: 1, c: [ci, cj], bad: true });
    push(2, ["Mỗi hàng, mỗi cột chỉ một con số", "One number per row and per column"], ["Số 1 tính +1, số 0 tính −1. Cả hàng dùng chung <b>một tổng</b>, cả cột cũng vậy.", "Count 1 as +1 and 0 as −1. A whole row shares <b>one total</b>, and so does a column."], { g: 1 });
    push(2, ["Tính cho từng hàng", "Total each row"], [`Hàng 0: ${one(0)} − ${n - one(0)} = <b>${f(R[0])}</b>.`, `Row 0: ${one(0)} − ${n - one(0)} = <b>${f(R[0])}</b>.`], { g: 1, rs: true, lines: [0] });
    push(2, ["Tính cho từng cột", "Total each column"], [`Cột 0: ${onc(0)} − ${m - onc(0)} = <b>${f(K[0])}</b>.`, `Column 0: ${onc(0)} − ${m - onc(0)} = <b>${f(K[0])}</b>.`], { g: 1, rs: true, cs: true, lines: [1] });
    if (sm) for (let i = 0; i < m; i++) for (let j = 0; j < (i ? 1 : Math.min(n, 3)); j++) push(2, i ? [`Điền hàng ${i}`, `Fill row ${i}`] : [`Ô (0, ${j}): ${f(R[0])} + ${f(K[j])} = ${f(answer[0][j])}`.replace("+ −", "− "), `Cell (0, ${j}): ${f(R[0])} + ${f(K[j])} = ${f(answer[0][j])}`.replace("+ −", "− ")], i ? [`Cộng <b>${f(R[i])}</b> với số của từng cột.`, `Add <b>${f(R[i])}</b> to each column's number.`] : ["Số của hàng cộng số của cột.", "The row's number plus the column's number."], { rs: true, cs: true, up: i ? [i, n - 1] : [0, j], row: i ? i : null, c: i ? null : [0, j], lines: [2, 3] }); else push(2, ["Mỗi ô là một phép cộng", "One addition per cell"], ["Không đếm lại gì nữa.", "Nothing is counted again."], { lines: [2, 3] });
    end(["Mọi ô đã có kết quả.", "Every cell is filled."], ["Hai lượt qua lưới: <b>O(m × n)</b>.", "Two passes over the grid: <b>O(m × n)</b>."], ["Nhiều ô hỏi cùng một hàng, một cột? <b>Đếm trước một lần</b> rồi dùng lại.", "Many cells ask about the same row or column? <b>Count once</b> and reuse."], { rs: true, cs: true, up: [m - 1, n - 1], lines: [4] });
    return { answer, steps, G: sm ? G : [], R, K, Z: answer, m, n, sm };
  },

  draw(st, g, { G, R, K, Z, m, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const f = (v) => (v < 0 ? "−" + -v : String(v)), u = st.up, inU = (i, j) => u && (i < u[0] || (i === u[0] && j <= u[1])), rows = G.map((q, i) => [...q.map((v, j) => (st.g ? String(v) : inU(i, j) ? f(Z[i][j]) : "")), st.rs ? f(R[i]) : null]); rows.push([...K.map((v) => (st.cs ? f(v) : null)), null]); table("t", rows, (_, i, j) => { const c = st.c; if (i === m) return "g3" + (c && c[1] === j && !st.g ? "!" : ""); if (j === n) return "g1" + ((c && !st.g && c[0] === i) || st.row === i ? "!" : ""); if (st.g) { if (c) { if (c[0] === i && c[1] === j) return st.bad ? "red!" : "g2!"; return c[0] === i ? (st.bad ? "red" : "g1") : c[1] === j ? (st.bad ? "red" : "g3") : "-"; } return G[i][j] ? "g0" : ""; } if (!inU(i, j)) return "~"; return "g2" + ((c && c[0] === i && c[1] === j) || st.row === i ? "!" : ""); }, { top: [...K.map((_, j) => String(j)), st.rs ? ["hàng", "row"] : ""], side: [...G.map((_, i) => String(i)), st.cs ? ["cột", "col"] : ""], sw: 28, max: 42, h: 33, size: 15 }); if (st.rs) note("lg", st.cs ? ["cam: số của hàng, tím: số của cột", "orange: row totals, purple: column totals"] : ["cam: số của hàng (số 1 trừ số 0)", "orange: row totals (ones minus zeros)"], { size: 12.5 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
