const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1314, Matrix Block Sum. Every answer is the sum of a rectangle. With a table of sums from the top-left corner, any rectangle is four lookups: whole minus top minus left plus the corner taken away twice. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1, 4, 3], [5, 3, 1, 2], [1, 6, 2, 4], [3, 2, 5, 1]], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1] },
    ex1: { name: ["Khối phủ kín cả bảng", "The block covers it all"], input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 4); return [arr(m, () => arr(n, () => r(1, 9))), r(1, 3)];
  },
  code: [
    ["P[i][j] = tổng i hàng đầu và j cột đầu          (hàng 0, cột 0 toàn số 0)", "P[i][j] = sum of the first i rows and j columns          (row 0 and column 0 are 0)"],
    ["với mỗi ô:     khối từ hàng r1 tới r2, cột c1 tới c2          (kẹp vào trong bảng)", "for each cell:     block from rows r1 to r2, columns c1 to c2          (clamped to the grid)"],
    ["    tổng = P[r2][c2] − P[r1][c2] − P[r2][c1] + P[r1][c1]", "    sum = P[r2][c2] − P[r1][c2] − P[r2][c1] + P[r1][c1]"],
    ["trả về bảng các tổng", "return the grid of sums"],
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, P = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) P[i + 1][j + 1] = G[i][j] + P[i][j + 1] + P[i + 1][j] - P[i][j]; const Z = (i, j) => [Math.max(0, i - k), Math.min(m, i + k + 1), Math.max(0, j - k), Math.min(n, j + k + 1)], S = ([a, b, c, d]) => P[b][d] - P[a][d] - P[b][c] + P[a][c], answer = G.map((r, i) => r.map((_, j) => S(Z(i, j)))), sm = m <= 5 && n <= 6 && P[m][n] < 1000, ci = m >> 1, cj = n >> 1, pk = []; [[ci, cj], [0, 0], [m - 1, n - 1], [Math.min(m - 1, 1), 0]].forEach(([i, j]) => { if (!pk.some(([a, b]) => a === i && b === j)) pk.push([i, j]); }); const cel = ([a, b, c, d]) => (b - a) * (d - c), z0 = Z(ci, cj);
    push(0, ["Tổng khối vuông quanh mỗi ô", "The block sum around every cell"], [`Khối quanh một ô gồm các ô lệch tối đa <b>${num(k)}</b> hàng và <b>${num(k)}</b> cột. Phần tràn ra ngoài thì bỏ.`, `The block of a cell reaches <b>${numE(k)}</b> row${es(k)} and <b>${numE(k)}</b> column${es(k)} each way. What falls outside is ignored.`], { z: z0, at: [ci, cj] });
    push(0, ["Mỗi ô một tổng", "One sum per cell"], [`Ví dụ ô (${ci}, ${cj}): <b>${num(answer[ci][cj])}</b>.`, `For example cell (${ci}, ${cj}): <b>${numE(answer[ci][cj])}</b>.`], { sh: 1 });
    push(1, ["Cộng lại cả khối cho từng ô?", "Add up the whole block for each cell?"], [`Khối này đã có ${num(cel(z0))} ô. Bảng 100 × 100 với k lớn là <b>hàng chục triệu</b> phép cộng, mà các khối <b>chồng lên nhau</b> gần hết.`, `This block has ${numE(cel(z0))} cell${es(cel(z0))}. A 100 × 100 grid with large k means <b>tens of millions</b> of additions, though the blocks <b>overlap</b> almost entirely.`], { z: z0, at: [ci, cj] });
    push(2, ["Lập bảng tổng từ góc trên trái", "Build sums from the top-left corner"], [`P[i][j] là tổng i hàng đầu và j cột đầu. Ví dụ P[${m}][${n}] = <b>${num(P[m][n])}</b> là tổng cả bảng.`, `P[i][j] sums the first i rows and j columns. For example P[${m}][${n}] = <b>${numE(P[m][n])}</b> is the whole grid.`], { p: 1, lines: [0] });
    if (sm) pk.forEach(([i, j]) => { const z = Z(i, j), [a, b, c, d] = z; push(2, [`Ô (${i}, ${j}): ${answer[i][j]}`, `Cell (${i}, ${j}): ${answer[i][j]}`], [`${P[b][d]} − ${P[a][d]} − ${P[b][c]} + ${P[a][c]} = <b>${answer[i][j]}</b>. Phần góc bị trừ hai lần nên cộng lại một lần.`, `${P[b][d]} − ${P[a][d]} − ${P[b][c]} + ${P[a][c]} = <b>${answer[i][j]}</b>. The corner part was taken away twice, so add it back once.`], { p: 1, z, at: [i, j], cr: z, eq: `${P[b][d]} − ${P[a][d]} − ${P[b][c]} + ${P[a][c]} = ${answer[i][j]}`, lines: [1, 2] }); }); else push(2, ["Mỗi ô chỉ bốn lần tra", "Four lookups per cell"], ["Khối to hay nhỏ cũng vậy.", "Whatever the size of the block."], { lines: [1, 2] });
    end(["Đã có tổng của mọi ô.", "Every cell has its sum."], ["Một lượt dựng bảng, một lượt trả lời: <b>O(m · n)</b>, không phụ thuộc k.", "One pass to build, one to answer: <b>O(m · n)</b>, whatever k is."], ["Hỏi nhiều tổng hình chữ nhật? <b>Tổng tiền tố hai chiều</b>, mỗi câu bốn lần tra.", "Many rectangle sums? Use <b>two-dimensional prefix sums</b>, four lookups each."], { sh: 1, lines: [3] });
    return { answer, steps, G: sm ? G : [], P: sm ? P : [], m, n, sm, k, answer };
  },

  draw(st, g, { G, P, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(44, (W - 50) / (n + 1)), h = 31, xg = W / 2 - (n * u) / 2 + (st.p ? u / 2 : 0); g.text("t1", W / 2, y + 8, st.sh ? ["bảng kết quả", "the result"] : ["bảng đề cho", "the given grid"], { size: 13, c: "soft" }); y += 18; const Z = st.z; G.forEach((row, i) => row.forEach((v, j) => { const inz = Z && i >= Z[0] && i < Z[1] && j >= Z[2] && j < Z[3], at = st.at && st.at[0] === i && st.at[1] === j; g.box("m" + i + "_" + j, xg + (j + 0.5) * u, y + (i + 0.5) * h, u - 4, h - 4, { t: String(st.sh ? answer[i][j] : v), size: 15, bold: true, r: 5, c: st.sh ? "g2" : at ? "g1" : "g0", fill: st.sh || inz ? "tint" : "pane", on: !!at }); })); y += m * h + 8; if (st.p) { g.text("t2", W / 2, y + 8, ["bảng tổng P", "the table of sums P"], { size: 13, c: "soft" }); y += 18; const xp = W / 2 - ((n + 1) * u) / 2; P.forEach((row, i) => row.forEach((v, j) => { let c = i && j ? "g3" : "line", on = false; if (st.cr) { const [a, b, q, d] = st.cr, pl = (i === b && j === d) || (i === a && j === q), mi = (i === a && j === d) || (i === b && j === q); if (pl) { c = "g2"; on = true; } else if (mi) { c = "red"; on = true; } } g.box("p" + i + "_" + j, xp + (j + 0.5) * u, y + (i + 0.5) * h, u - 4, h - 4, { t: String(v), size: v > 99 && u < 40 ? 12.5 : 14.5, bold: on, r: 5, c, fill: on ? "tint" : "pane", on }); })); y += (m + 1) * h + 6; if (st.eq) chips("e", [st.eq], () => "g2", { size: 15, h: 28 }); } }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
