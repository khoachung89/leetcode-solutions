const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3239, Minimum Number of Flips to Make Binary Grid Palindromic I. The word or splits the job into two plans that never mix. In each plan, every mirror pair that differs costs one flip, so count both and take the smaller. Viewers play, pause, step or scrub, switch language, change speed and try random small 0/1 grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 1], [0, 1, 0, 1], [1, 1, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0, 0], [0, 0, 0], [0, 0, 1]]] },
    ex1: { name: ["Đã đối xứng sẵn", "Already symmetric"], input: [[[1, 0, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(3, 5); return [arr(m, () => arr(n, () => r(0, 1)))];
  },
  code: [
    ["giá hàng = 0,     giá cột = 0", "row cost = 0,     column cost = 0"],
    ["với mỗi hàng,   mỗi cặp ô gương trái và phải:", "for each row,   each left and right mirror pair:"],
    ["    khác nhau:   giá hàng += 1", "    different:   row cost += 1"],
    ["với mỗi cột,   mỗi cặp ô gương trên và dưới:", "for each column,   each top and bottom mirror pair:"],
    ["    khác nhau:   giá cột += 1", "    different:   column cost += 1"],
    ["trả về min(giá hàng,   giá cột)", "return min(row cost,   column cost)"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 5 && n <= 6, RW = [], CL = []; let a = 0, b = 0; const T = []; for (let i = 0; i < m; i++) { let c = 0; const X = []; for (let j = 0; j < n >> 1; j++) if (G[i][j] !== G[i][n - 1 - j]) { c++; if (sm) { X.push([i * n + j, i * n + n - 1 - j]); RW.push(i * n + j); } } a += c; if (sm) T.push({ rw: i, c, X, a, b: null }); } for (let j = 0; j < n; j++) { let c = 0; const X = []; for (let i = 0; i < m >> 1; i++) if (G[i][j] !== G[m - 1 - i][j]) { c++; if (sm) { X.push([i * n + j, (m - 1 - i) * n + j]); CL.push(i * n + j); } } b += c; if (sm) T.push({ cl: j, c, X, a, b }); } const answer = Math.min(a, b), byR = a <= b, FL = byR ? RW : CL;
    push(0, ["Mọi hàng đối xứng, hoặc mọi cột đối xứng", "All rows mirrored, or all columns"], ["Chỉ cần đạt <b>một trong hai</b>. Lật ít ô nhất.", "Only <b>one of the two</b> is needed. Flip as few cells as possible."], {});
    push(0, [`Lật ít nhất ${num(answer)} ô`, `At least ${numE(answer)} flip${es(answer)}`], answer ? [`Làm cho mọi <b>${byR ? "hàng" : "cột"}</b> đối xứng. Ô xanh lá là ô đã lật.`, `Make every <b>${byR ? "row" : "column"}</b> symmetric. Green cells were flipped.`] : [`Mọi ${byR ? "hàng" : "cột"} đã đối xứng sẵn.`, `Every ${byR ? "row" : "column"} is symmetric already.`], { FL });
    push(1, ["Thử mọi cách lật?", "Try every set of flips?"], ["Có <b>2^(m·n)</b> cách.", "There are <b>2^(m·n)</b> of them."], {});
    push(2, ["Tính riêng hai kế hoạch", "Cost the two plans separately"], ["Trong mỗi kế hoạch, các cặp ô gương <b>không dùng chung ô nào</b>. Cặp nào khác nhau thì tốn đúng 1.", "Within a plan the mirror pairs <b>share no cells</b>. Each differing pair costs exactly 1."], { a: 0, lines: [0] });
    T.forEach((t) => push(2, t.rw != null ? [`Hàng ${t.rw + 1}: ${t.c ? `${num(t.c)} cặp khác nhau` : "đã đối xứng"}`, `Row ${t.rw + 1}: ${t.c ? `${numE(t.c)} differing pair${es(t.c)}` : "already symmetric"}`] : [`Cột ${t.cl + 1}: ${t.c ? `${num(t.c)} cặp khác nhau` : "đã đối xứng"}`, `Column ${t.cl + 1}: ${t.c ? `${numE(t.c)} differing pair${es(t.c)}` : "already symmetric"}`], t.rw != null ? [`Giá của kế hoạch theo hàng: <b>${num(t.a)}</b>.`, `The row plan costs <b>${numE(t.a)}</b> so far.`] : [`Giá của kế hoạch theo cột: <b>${num(t.b)}</b>.`, `The column plan costs <b>${numE(t.b)}</b> so far.`], { ...t, lines: t.rw != null ? [1, 2] : [3, 4] })); if (!sm) push(2, ["Đếm các cặp khác nhau", "Count the differing pairs"], ["Một lần theo hàng, một lần theo cột.", "Once by rows, once by columns."], { lines: [1, 2, 3, 4] });
    end([`min(${num(a)}, ${num(b)}) = <b>${num(answer)}</b>.`, `min(${numE(a)}, ${numE(b)}) = <b>${numE(answer)}</b>.`], ["Mỗi ô được xem hai lần: <b>O(m × n)</b>.", "Each cell is seen twice: <b>O(m × n)</b>."], ["Thấy chữ “hoặc”? <b>Tính từng mục tiêu riêng</b> rồi lấy cái rẻ hơn.", "See the word “or”? <b>Cost each goal alone</b> and take the cheaper."], { FL, a, b, lines: [5] });
    return { answer, steps, G, m, n, sm };
  },

  draw(st, g, { G, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(56, (W - 24) / n), y0 = y + u / 2, X = (c) => W / 2 + (c % n - (n - 1) / 2) * u, Y = (c) => y0 + Math.floor(c / n) * u, FL = st.FL || [], hot = new Set((st.X || []).flat()), act = st.rw != null || st.cl != null, inn = (i, j) => (st.rw != null ? i === st.rw : j === st.cl), mid = (i, j) => (st.rw != null ? n % 2 && j === n >> 1 : m % 2 && i === m >> 1); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const c = i * n + j, f = FL.includes(c), v = f ? 1 - G[i][j] : G[i][j]; g.box("c" + c, X(c), Y(c), u - 8, u - 8, { t: v, size: 18, bold: true, r: 6, ...look(f ? "g2!" : act ? (inn(i, j) ? (hot.has(c) ? "red!" : mid(i, j) ? "" : "g2!") : "-") : v ? "g0" : "") }); } (st.X || []).forEach(([p, q], z) => { const h = st.rw != null; g.line("x" + z, X(p) + (h ? 0 : u / 2 - 4), Y(p) + (h ? u / 2 - 4 : 0), X(q) + (h ? 0 : u / 2 - 4), Y(q) + (h ? u / 2 - 4 : 0), { c: "red", w: 3, bend: h ? -9 : 10, layer: 2 }); }); y = y0 + (m - 1) * u + u / 2 + 10;
    if (st.a != null) chips("z", [[`theo hàng: ${st.a}`, `by rows: ${st.a}`], ...(st.b != null ? [[`theo cột: ${st.b}`, `by columns: ${st.b}`]] : [])], (_, i) => (st.done ? ((i ? st.b === answer && st.a > st.b : st.a === answer) ? "g2!" : "") : (i ? st.cl != null : st.rw != null) ? "g1!" : "g4"), { size: 14 }); }
    if (st.done) ans([`${answer} lần`, `${answer} flip${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
