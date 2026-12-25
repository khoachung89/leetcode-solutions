const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3122, Minimum Number of Operations to Satisfy Conditions. A finished grid is just one digit per column, with neighbors different. Turning a column into digit v costs the cells that are not v, so go column by column and keep the cheapest total for each digit. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with a few digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 2, 2, 0], [1, 1, 1, 2, 0], [0, 1, 1, 2, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 1], [0, 0, 0]]] },
    ex1: { name: ["Chỉ có một cột", "Just one column"], input: [[[1], [2], [3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 5), q = r(2, 4); return [arr(m, () => arr(n, () => r(0, q - 1)))];
  },
  code: [
    ["với mỗi cột j,   mỗi chữ số v:", "for each column j,   each digit v:"],
    ["    đổi = số ô trong cột khác v", "    change = cells in the column that are not v"],
    ["    trước = giá rẻ nhất của cột j − 1   với chữ số khác v", "    before = cheapest total of column j − 1   with a digit other than v"],
    ["    rẻ[j][v] = trước + đổi", "    cheap[j][v] = before + change"],
    ["trả về giá rẻ nhất ở cột cuối", "return the cheapest total in the last column"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, U = [...new Set(G.flat())].sort((a, b) => a - b), sm = m <= 5 && n <= 6 && U.length <= 5, D = [], CT = [], FR = []; for (let j = 0; j < n; j++) { const c = Array(10).fill(0); for (let i = 0; i < m; i++) c[G[i][j]]++; const cur = [], fr = []; for (let v = 0; v < 10; v++) { let b = 0, w = -1; if (j) { b = Infinity; for (let u = 0; u < 10; u++) if (u !== v && D[j - 1][u] < b) { b = D[j - 1][u]; w = u; } } cur.push(b + m - c[v]); fr.push(w); } D.push(cur); FR.push(fr); CT.push(c); } const answer = Math.min(...D[n - 1]), Z = Array(n); let e = D[n - 1].indexOf(answer); for (let j = n - 1; j >= 0; j--) { Z[j] = e; e = FR[j][e]; }
    const ot = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].find((v) => !U.includes(v)), V = sm && ot != null ? [...U, ot] : U, tb = sm ? V.map((v) => D.map((w) => w[v])) : [], T = []; if (sm) for (let j = 0; j < n; j++) { const b = Math.min(...D[j]), v = D[j].indexOf(b); T.push({ j, v, b, c: CT[j][v], p: FR[j][v], pc: j ? D[j - 1][FR[j][v]] : 0 }); }
    const nm = (v) => (v === ot ? ["chữ số khác", "another digit"] : [`${v}`, `${v}`]);
    push(0, ["Mỗi cột một chữ số, cột kề khác nhau", "One digit per column, neighbors differ"], ["Đổi <b>ít ô nhất</b> để trong mỗi cột mọi ô bằng nhau, và hai cột kề nhau khác nhau.", "Change <b>as few cells as possible</b> so each column is uniform and neighbors differ."], {});
    push(0, [`Đổi ít nhất ${num(answer)} ô`, `Change at least ${numE(answer)} cell${es(answer)}`], ["Ô viền đỏ là ô đã đổi.", "Cells with a red edge were changed."], { Z: sm ? Z : null });
    push(1, ["Thử mọi cách gán chữ số?", "Try every assignment?"], [`Có <b>10ⁿ</b> cách cho n cột.`, `There are <b>10ⁿ</b> of them for n columns.`], {});
    push(2, ["Giá của một cột rất dễ tính", "The price of one column is easy"], [`Biến cả cột thành v: đổi mọi ô <b>khác v</b>. Chỉ cột ngay trước mới cấm ta.`, `Turn a column into v: change every cell <b>that is not v</b>. Only the previous column restricts us.`], { k: -1, lines: [0, 1] });
    T.forEach((t) => push(2, [`Cột ${t.j + 1}: rẻ nhất tới đây là ${num(t.b)}`, `Column ${t.j + 1}: cheapest so far is ${numE(t.b)}`], [t.j ? `Với chữ số ${t.v}: ${t.pc} từ cột trước (chữ số khác ${t.v}) + ${m - t.c} ô đổi = <b>${t.b}</b>.` : `Với chữ số ${t.v}: đổi ${m} − ${t.c} = <b>${t.b}</b> ô.`, t.j ? `With digit ${t.v}: ${t.pc} from the previous column (not ${t.v}) + ${m - t.c} changed = <b>${t.b}</b>.` : `With digit ${t.v}: change ${m} − ${t.c} = <b>${t.b}</b>.`], { ...t, k: t.j, lines: [1, 2, 3] })); if (!sm) push(2, ["Đi từng cột, 10 chữ số mỗi cột", "Column by column, 10 digits each"], ["Mỗi chữ số lấy giá rẻ nhất khác nó ở cột trước.", "Each digit takes the cheapest other digit before it."], { lines: [1, 2, 3] });
    end([`Đổi ít nhất <b>${num(answer)}</b> ô.`, `At least <b>${numE(answer)}</b> cell${es(answer)} change.`.replace(answer === 1 ? "change." : "\u0000", "changes.")], ["Đếm lưới, rồi 100 phép so mỗi cột: <b>O(m × n)</b>.", "Count the grid, then 100 comparisons per column: <b>O(m × n)</b>."], ["Mỗi cột chỉ còn <b>một chữ số</b>: bài lưới thành bài dãy, giống sơn nhà.", "Each column shrinks to <b>one digit</b>: the grid becomes a row, like painting houses."], { Z: sm ? Z : null, k: n - 1, lines: [4] });
    return { answer, steps, G, m, n, sm, V, ot, tb };
  },

  draw(st, g, { G, m, n, sm, V, ot, tb, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const co = ["g0", "g1", "g3", "g4", "soft", "g2"], cl = (v) => co[V.indexOf(v) % 6], Z = st.Z, sw = 44; table("t", G.map((w, i) => w.map((v, j) => (Z ? Z[j] : v))), (v, i, j) => (Z ? (v !== G[i][j] ? "red!" : cl(v)) : cl(v) + (st.j != null && st.j !== j ? "-" : st.j === j && v === st.v ? "!" : "")), { max: 46, h: 32, side: Array(m).fill(""), sw }); if (st.k != null) { note("n", ["giá rẻ nhất, theo chữ số của cột:", "cheapest total, by the column's digit:"], { size: 13 }); table("d", tb.map((w) => w.map((c, j) => (j <= st.k ? c : ""))), (c, i, j) => (c === "" ? "-" : Z ? (V[i] === Z[j] ? "g2!" : "") : st.j === j && V[i] === st.v ? "g2!" : st.j - 1 === j && V[i] === st.p ? "g1!" : j < st.j - 1 ? "-" : ""), { max: 46, h: 26, size: 14, side: V.map((v) => (v === ot ? ["khác", "other"] : [`số ${v}`, `${v}`])), sw }); } }
    if (st.done) ans([`${answer} ô`, `${answer} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
