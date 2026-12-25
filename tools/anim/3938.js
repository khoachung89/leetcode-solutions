const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3938, Maximum Path Intersection Sum in a Grid. Two walkers crossing a grid can only share one straight stretch, so the puzzle becomes a best-sum search along every row and column, plus the single cells inside. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, -3, 1, 0], [-1, 4, 3, -2], [0, -5, 5, -4], [3, 1, -2, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[4, -2, -3], [-1, -3, -1], [-4, 2, -1]]] },
    ex1: { name: ["Chỉ gặp nhau một ô", "They meet in one cell"], input: [[[-9, -9, -9], [-9, 5, -9], [-9, -9, -9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 5); return [arr(m, () => arr(n, () => r(-9, 9)))];
  },
  code: [
    ["tốt = −∞", "best = −∞"],
    ["với mỗi hàng, mỗi cột:", "for each row and each column:"],
    ["    tốt = max(tốt, đoạn liền có tổng lớn nhất, dài ít nhất 2 ô)", "    best = max(best, largest sum of a run of at least 2 cells)"],
    ["với mỗi ô không nằm ở mép:", "for each cell away from the border:"],
    ["    tốt = max(tốt, giá trị ô đó)", "    best = max(best, that cell)"],
    ["return tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, run = (L) => { let b = -Infinity, w = null, pre = L[0], mn = 0, at = 0, prev = 0, pa = 0; for (let i = 1; i < L.length; i++) { prev = pre; pre += L[i]; if (pre - mn > b) { b = pre - mn; w = [at, i]; } if (prev < mn) { mn = prev; at = i; } } return { b, w }; };
    let best = -Infinity, win = null; const log = [], upd = (b, w) => { const up = b > best; if (up) { best = b; win = w; } return up; }; A.forEach((q, i) => { const { b, w } = run(q), S = { row: i, a: w[0], z: w[1] }; log.push({ S, b, up: upd(b, S), best }); }); for (let j = 0; j < n; j++) { const { b, w } = run(A.map((q) => q[j])), S = { col: j, a: w[0], z: w[1] }; log.push({ S, b, up: upd(b, S), best }); } let c = -Infinity, cw = null; for (let i = 1; i < m - 1; i++) for (let j = 1; j < n - 1; j++) if (A[i][j] > c) { c = A[i][j]; cw = [i, j]; } const cu = cw && upd(c, { row: cw[0], a: cw[1], z: cw[1], one: true });
    const answer = best, line = (P) => { const o = [P[0]]; P.slice(1).forEach(([x, y0]) => { while (o.at(-1)[0] !== x || o.at(-1)[1] !== y0) { const [p, q] = o.at(-1); o.push([p + Math.sign(x - p), q + Math.sign(y0 - q)]); } }); return o; }, M1 = m - 1, N1 = n - 1, w = win; let p1, p2;
    if (w.one) { p1 = [[0, 0], [w.row, 0], [w.row, N1], [M1, N1]]; p2 = [[M1, 0], [M1, w.a], [0, w.a], [0, N1]]; } else if (w.row !== undefined) { p1 = [[0, 0], [0, w.a], [w.row, w.a], [w.row, w.z], [M1, w.z], [M1, N1]]; p2 = [[M1, 0], [M1, w.a], [w.row, w.a], [w.row, w.z], [0, w.z], [0, N1]]; } else { p1 = [[0, 0], [w.a, 0], [w.a, w.col], [w.z, w.col], [w.z, N1], [M1, N1]]; p2 = [[M1, 0], [w.z, 0], [w.z, w.col], [w.a, w.col], [w.a, N1], [0, N1]]; }
    const U = line(p1), D = line(p2), both = U.filter(([a, b]) => D.some(([x, z]) => a === x && b === z)); if (both.reduce((s, [a, b]) => s + A[a][b], 0) !== answer) throw new Error("paths do not match");
    const cells2 = (S) => Array.from({ length: S.z - S.a + 1 }, (_, i) => (S.row !== undefined ? A[S.row][S.a + i] : A[S.a + i][S.col])), sm = (L) => L.map((v, i) => (i ? (v < 0 ? "− " + -v : "+ " + v) : String(v).replace("-", "−"))).join(" ");
    push(0, ["Hai người đi chéo nhau qua lưới", "Two people cross a grid"], ["Xanh đi từ góc trên trái, <b>sang phải hoặc xuống</b>. Cam đi từ góc dưới trái, <b>sang phải hoặc lên</b>.", "Blue starts top-left and moves <b>right or down</b>. Orange starts bottom-left and moves <b>right or up</b>."], {});
    push(0, ["Tổng các ô cả hai cùng đi qua", "Sum of the cells both visit"], [`Chọn hai đường khéo nhất thì tổng phần chung là <b>${num(answer)}</b>.`, `With the best two routes, the shared cells add up to <b>${numE(answer)}</b>.`], { path: true });
    push(1, ["Thử mọi cặp đường?", "Try every pair of routes?"], ["Số đường đi tăng theo <b>hàm mũ</b>, chưa nói tới từng cặp.", "The number of routes grows <b>exponentially</b>, let alone pairs of them."], {});
    push(1, ["Lấy ô lớn nhất là xong?", "Just take the largest cell?"], ["Ở mép lưới hai người <b>buộc phải đi chung thêm một ô</b>. Và gộp nhiều ô liền nhau có thể được nhiều hơn.", "On the border both are <b>forced to share one more cell</b>. And several cells in a row may add up to more."], {});
    push(2, ["Phần chung luôn là một đoạn thẳng", "The shared part is always straight"], ["Một người chỉ xuống, người kia chỉ lên. Rời nhau ra thì một người ở hẳn phía trên, <b>không gặp lại được nữa</b>.", "One only goes down, the other only up. Once apart, one is above the other and they <b>never meet again</b>."], { path: true, lines: [0] });
    push(2, ["Đoạn nào làm được?", "Which stretches are possible?"], ["Mọi đoạn ngang hoặc dọc <b>từ 2 ô trở lên</b>. Một ô đơn lẻ thì chỉ được khi <b>không nằm ở mép</b>.", "Any row or column stretch of <b>2 cells or more</b>. A single cell only when it is <b>not on the border</b>."], { inner: true, lines: [1, 2, 3] });
    log.slice(0, 10).forEach((l) => { const S = l.S, h = S.row !== undefined, L = cells2(S); push(2, [`${h ? `Hàng ${S.row}` : `Cột ${S.col}`}: tốt nhất ${num(l.b)}`, `${h ? `Row ${S.row}` : `Column ${S.col}`}: best ${numE(l.b)}`], [`${sm(L)} = <b>${num(l.b)}</b>. ${l.up ? "Tốt nhất tới giờ." : `Không hơn ${num(l.best)}.`}`, `${sm(L)} = <b>${numE(l.b)}</b>. ${l.up ? "Best so far." : `Not above ${numE(l.best)}.`}`], { S, best: l.best, lines: [1, 2] }); });
    if (cw) push(2, ["Các ô bên trong", "The cells inside"], [`Ô bên trong lớn nhất là <b>${num(c)}</b>. ${cu ? "Hơn mọi đoạn, nên chọn nó." : `Không hơn ${num(best)}.`}`, `The largest inner cell is <b>${numE(c)}</b>. ${cu ? "It beats every stretch, so take it." : `Not above ${numE(best)}.`}`], { inner: true, S: { row: cw[0], a: cw[1], z: cw[1] }, best, lines: [3, 4] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest sum is <b>${numE(answer)}</b>.`], ["Mỗi ô được đọc <b>vài lần</b>: O(m·n).", "Each cell is read <b>a few times</b>: O(m·n)."], ["Trước khi tính, hỏi xem <b>hình dạng của đáp án</b> là gì. Ở đây chỉ là một đoạn thẳng.", "Before computing, ask <b>what shape the answer has</b>. Here it is just a straight stretch."], { path: true, lines: [5] });
    return { answer, steps, A, m, n, p1, p2, both };
  },

  draw(st, g, { A, m, n, p1, p2, both, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const S = st.S, inS = (i, j) => S && (S.row !== undefined ? i === S.row && j >= S.a && j <= S.z : j === S.col && i >= S.a && i <= S.z), sh = (i, j) => st.path && both.some(([a, b]) => a === i && b === j), ln = (i, j) => S && !st.inner && (S.row !== undefined ? i === S.row : j === S.col);
    const N = (q) => Array.from({ length: q }, (_, i) => i), t = table("g", A.map((q) => q.map((v) => String(v).replace("-", "−"))), (v, i, j) => (inS(i, j) || sh(i, j) ? "g2!" : ln(i, j) ? "g2" : st.inner && i && j && i < m - 1 && j < n - 1 ? "g3" : st.inner ? "-" : ""), { top: N(n), side: N(m), sw: 20, max: 58, h: 46 });
    if (st.path) { const dr = (k, P, c, o) => P.slice(1).forEach(([a, b], i) => { const [x, z] = P[i]; if (x === a && z === b) return; g.line(k + i, t.X(z) + o + 11, t.Y(x) + o + 11, t.X(b) + o + 11, t.Y(a) + o + 11, { c, w: 3.5, layer: 2, arrow: i === P.length - 2 }); }); dr("u", p1, "g0", 3); dr("d", p2, "g1", 8); }
    note("n", st.path ? ["xanh lá: các ô chung", "green: shared cells"] : st.inner ? ["tím: ô không nằm ở mép", "purple: cells off the border"] : ["xanh: từ trên trái; cam: từ dưới trái", "blue: from top left; orange: bottom left"], { size: 13 });
    if (st.best !== undefined) chips("b", [[`tốt nhất ${st.best}`.replace("-", "−"), `best ${st.best}`.replace("-", "−")]], () => (st.best === answer ? "g2" : "")); if (st.done) ans([`đáp án ${answer}`.replace("-", "−"), `answer ${answer}`.replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
