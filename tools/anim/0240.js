const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 240, Search a 2D Matrix II. Stand in the top right corner. A number that is too large rules out its whole column, one that is too small rules out its whole row, so the walk goes only left and down like a staircase. Viewers play, pause, step or scrub, switch language, change speed and try random sorted grids from 2 by 2 up to 5 by 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 6, 10, 14], [2, 5, 9, 12, 17], [4, 8, 13, 15, 20], [7, 11, 16, 19, 23], [18, 21, 22, 24, 30]], 11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 5] },
    ex1: { name: ["Không có số cần tìm", "The number is missing"], input: [[[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 20] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(2, 5), n = r(2, 5), M = []; for (let i = 0; i < m; i++) { M.push([]); for (let j = 0; j < n; j++) M[i].push((i || j ? Math.max(i ? M[i - 1][j] : 0, j ? M[i][j - 1] : 0) : 0) + r(1, 4)); } return [M, r(0, 1) ? M[r(0, m - 1)][r(0, n - 1)] : r(0, M[m - 1][n - 1] + 2)];
  },
  code: [
    ["đứng ở góc trên bên PHẢI", "stand in the top RIGHT corner"],
    ["khi còn trong ma trận:", "while still inside the matrix:"],
    ["    số ở đây = đích:     trả về true", "    this number = target:     return true"],
    ["    số ở đây > đích:     bỏ cả cột,     sang trái", "    this number > target:     drop the column,     go left"],
    ["    số ở đây < đích:     bỏ cả hàng,     đi xuống", "    this number < target:     drop the row,     go down"],
    ["trả về false", "return false"],
  ],

  record([M, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, S = []; let i = 0, j = n - 1, answer = false; while (i < m && j >= 0) { const v = M[i][j], q = v === T ? 0 : v > T ? 1 : 2; S.push({ i, j, v, q }); if (!q) { answer = true; break; } if (q === 1) j--; else i++; } const sm = m <= 5 && n <= 6 && M.flat().every((v) => Math.abs(v) < 1000), tl = M[0][0] < T && m > 1 && n > 1, P = S.map((s) => [s.i, s.j]);
    push(0, [`Số ${num(T)} có trong ma trận không?`, `Is ${numE(T)} in the matrix?`], ["Mỗi hàng tăng dần từ trái sang phải, mỗi cột tăng dần từ trên xuống. Nhưng <b>đầu hàng sau có thể nhỏ hơn cuối hàng trước</b>.", "Each row increases to the right, each column increases downwards. But <b>a row may start below where the previous one ended</b>."], { p: -1 });
    push(0, answer ? [`Có số ${num(T)}`, `Yes, ${numE(T)} is there`] : [`Không có số ${num(T)}`, `No, ${numE(T)} is not there`], answer ? [`Ở hàng ${num(i)}, cột ${num(j)}.`, `In row ${numE(i)}, column ${numE(j)}.`] : ["Mọi ô đều khác số này.", "No cell holds it."], { p: -1, hi: 1 });
    push(1, ["Bắt đầu từ góc trên bên trái?", "Start in the top left corner?"], tl ? [`${num(M[0][0])} < ${num(T)}, nhưng sang phải <b>và</b> đi xuống đều tăng: không biết đi hướng nào. Còn tìm nhị phân từng hàng thì bỏ phí thứ tự của cột.`, `${numE(M[0][0])} < ${numE(T)}, but right <b>and</b> down both increase: no way to choose. Binary search in every row wastes the order of the columns.`] : ["Từ đó sang phải <b>và</b> đi xuống đều tăng, thường không biết đi hướng nào. Còn tìm nhị phân từng hàng thì bỏ phí thứ tự của cột.", "From there right <b>and</b> down both increase, so usually we cannot choose. Binary search in every row wastes the order of the columns."], { p: -1, tl: m > 1 && n > 1 });
    push(2, ["Đứng ở góc trên bên phải", "Stand in the top right corner"], ["Ở đây hai hướng <b>ngược nhau</b>: sang trái thì giảm, đi xuống thì tăng. Mỗi lần so sánh luôn <b>bỏ được cả một cột hoặc một hàng</b>.", "Here the two directions <b>disagree</b>: left goes down in value, down goes up. Every comparison <b>drops a whole column or row</b>."], { p: 0, st0: 1, lines: [0] });
    if (sm) S.forEach((s, k) => push(2, s.q === 1 ? [`${num(s.v)} > ${num(T)}: bỏ cột ${s.j}`, `${numE(s.v)} > ${numE(T)}: drop column ${s.j}`] : s.q === 2 ? [`${num(s.v)} < ${num(T)}: bỏ hàng ${s.i}`, `${numE(s.v)} < ${numE(T)}: drop row ${s.i}`] : [`${num(s.v)} = ${num(T)}: tìm thấy`, `${numE(s.v)} = ${numE(T)}: found`], s.q === 1 ? ["Các số bên dưới trong cột này <b>còn lớn hơn</b>. Sang trái.", "The numbers below it in this column are <b>larger still</b>. Go left."] : s.q === 2 ? ["Các số còn lại bên trái trong hàng này <b>còn nhỏ hơn</b>. Đi xuống.", "The numbers left of it in this row are <b>smaller still</b>. Go down."] : [`Sau ${num(k + 1)} lần so sánh.`, `After ${numE(k + 1)} comparison${es(k + 1)}.`], { p: k, lines: s.q ? [1, s.q + 2] : [1, 2] })); else push(2, ["Đi theo bậc thang", "Walk the staircase"], [`${num(S.length)} lần so sánh.`, `${numE(S.length)} comparisons.`], { p: -1, lines: [1, 2, 3, 4] });
    if (!answer) push(2, ["Ra khỏi ma trận", "Out of the matrix"], ["Mọi hàng hoặc mọi cột đã bị bỏ, nên <b>không có</b> số này.", "Every row or every column is dropped, so the number is <b>not there</b>."], { p: S.length, lines: [5] });
    end(answer ? ["<b>Có</b>.", "<b>Yes</b>."] : ["<b>Không có</b>.", "<b>No</b>."], ["Mỗi bước bỏ một hàng hoặc một cột: nhiều nhất <b>m + n</b> bước.", "Each step drops a row or a column: at most <b>m + n</b> steps."], ["Chọn chỗ đứng sao cho <b>mỗi câu trả lời loại được nhiều nhất</b>.", "Choose the spot where <b>every answer rules out the most</b>."], { p: answer ? S.length - 1 : S.length });
    return { answer, steps, M: sm ? M : [], S: S.map((s) => [s.i, s.j, s.q]), T, m, n, sm, answer };
  },

  draw(st, g, { M, S, T, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(ma trận quá lớn để vẽ)", "(matrix too large to draw)"]); else { const mi = (v) => String(v).replace("-", "−"); chips("t", [g.t(["đích: ", "target: "]) + mi(T)], () => "g1", { size: 15, h: 30 }); y += 4; const u = Math.min(52, (W - 10) / n), h = Math.min(44, u), x0 = (W - n * u) / 2, X = (j) => x0 + (j + 0.5) * u, y1 = y, Y = (i) => y1 + (i + 0.5) * h, k = st.p, cur = k >= 0 && k < S.length ? S[k] : null, dC = {}, dR = {}; for (let z = 0; z < Math.min(k, S.length); z++) { if (S[z][2] === 1) dC[S[z][1]] = 1; else if (S[z][2] === 2) dR[S[z][0]] = 1; } M.forEach((R, i) => R.forEach((v, j) => { const gone = dC[j] || dR[i], me = cur && cur[0] === i && cur[1] === j, now = cur && !st.st0 && !st.done && !gone && !me && ((cur[2] === 1 && j === cur[1]) || (cur[2] === 2 && i === cur[0])), hit = me && cur[2] === 0 && !st.st0, tg = st.hi && v === T, s = mi(v); g.box("c" + i + "_" + j, X(j), Y(i), u - 4, h - 4, { t: s, size: Math.max(11, Math.min(16, ((u - 6) / s.length) * 1.4)), bold: !gone, r: 5, c: hit || tg ? "g2" : me ? "g1" : now || (st.tl && !i && !j) ? "red" : gone ? "line" : k >= 0 ? "g0" : "soft", fill: me ? "solid" : gone ? "none" : "tint", dash: !!gone && !me }); })); if (st.tl) { g.line("r0", X(0) + u * 0.36, Y(0), X(1) - u * 0.1, Y(0) - 0.1, { c: "red", w: 2.4, arrow: true, layer: 2, bend: 14 }); g.line("d0", X(0), Y(0) + h * 0.36, X(0) - 0.1, Y(1) - h * 0.1, { c: "red", w: 2.4, arrow: true, layer: 2, bend: -14 }); } for (let z = 1; z <= Math.min(k, S.length - 1); z++) g.line("w" + z, X(S[z - 1][1]), Y(S[z - 1][0]), X(S[z][1]), Y(S[z][0]), { c: "g1", w: 3, layer: 0 }); y = Y(m - 1) + h / 2 + 8; }
    if (st.done) ans(answer ? ["Có", "Yes"] : ["Không", "No"]);
    g.text("floor", 0, y, "");
  },
};
