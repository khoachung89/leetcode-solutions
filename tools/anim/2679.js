const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2679, Sum in a Matrix. Sort every row from large to small. Then round number c takes out exactly column c, so the score is the largest number of each column. Viewers play, pause, step or scrub, switch language, change speed and try random small tables of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 7, 1, 4], [6, 4, 2, 3], [5, 3, 6, 9], [3, 8, 1, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[7, 2, 1], [6, 4, 2], [6, 5, 3], [3, 2, 1]]] },
    ex1: { name: ["Hàng dài ngắn khác nhau", "Rows of different length"], input: [[[1, 2, 3], [4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [arr(r(2, 4), () => arr(n, () => r(0, 9)))];
  },
  code: [
    ["sắp mỗi hàng giảm dần", "sort every row in decreasing order"],
    ["tổng = 0", "total = 0"],
    ["với mỗi cột c:          (lượt chơi thứ c)", "for each column c:          (round number c)"],
    ["    tổng += số lớn nhất của cột c", "    total += the largest number in column c"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, R = A.map((q) => [...q].sort((a, b) => b - a)), n = Math.max(...R.map((q) => q.length)), sm = m <= 6 && n <= 8, mx = []; let answer = 0; for (let c = 0; c < n; c++) { const col = R.map((q) => q[c]).filter((v) => v != null); mx.push(Math.max(...col)); answer += mx[c]; }
    const F = A.map((q) => q.indexOf(Math.max(...q)));
    push(0, ["Mỗi lượt lấy số lớn nhất từng hàng", "Each round takes the largest of each row"], ["Trong các số vừa lấy, <b>số lớn nhất</b> được cộng vào điểm. Chơi đến khi hết số.", "Of the numbers taken, <b>the largest</b> is added to the score. Play until nothing is left."], { F });
    push(0, [`Điểm là ${num(answer)}`, `The score is ${numE(answer)}`], n <= 8 ? [`Các lượt được: <b>${mx.join(" + ")}</b>.`, `The rounds give: <b>${mx.join(" + ")}</b>.`] : ["Cộng điểm của mọi lượt.", "Add the points of every round."], { s: true, k: n, all: true });
    push(1, ["Chơi đúng như luật?", "Play it out literally?"], ["Mỗi lượt lại <b>tìm và xoá</b> số lớn nhất ở từng hàng: O(m · n²).", "Each round <b>searches and removes</b> the largest in every row: O(m · n²)."], { F });
    push(2, ["Sắp mỗi hàng giảm dần", "Sort each row downward"], ["Lượt c lấy số lớn <b>thứ c</b> của mỗi hàng. Sắp xong thì đó chính là <b>cột c</b>.", "Round c takes the <b>c-th largest</b> of each row. After sorting, that is simply <b>column c</b>."], { s: true, k: 0, lines: [0] });
    if (sm) { let s = 0; mx.forEach((v, c) => { s += v; push(2, [`Lượt ${c + 1}: được ${v}`, `Round ${c + 1}: ${v} point${es(v)}`], [`Lớn nhất cột này là <b>${v}</b>. Tổng ${s}.`, `The largest here is <b>${v}</b>. Total ${s}.`], { s: true, k: c + 1, cur: c, lines: [2, 3] }); }); } else push(2, ["Cộng số lớn nhất mỗi cột", "Add the largest of each column"], ["Không cần xoá gì.", "Nothing has to be removed."], { s: true, lines: [2, 3] });
    end([`Điểm: <b>${num(answer)}</b>.`, `The score: <b>${numE(answer)}</b>.`], ["Sắp m hàng dài n: <b>O(m · n log n)</b>.", "Sort m rows of length n: <b>O(m · n log n)</b>."], ["\"Lặp lại lấy số lớn nhất\"? <b>Sắp xếp</b> một lần là biết hết thứ tự.", "\"Keep taking the largest\"? <b>Sort</b> once and the order is known."], { s: true, k: n, all: true, lines: [4] });
    return { answer, steps, A, R, n, mx, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, R, n, mx, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const pad = (q) => Array.from({ length: n }, (_, j) => (q[j] == null ? null : q[j])), k = st.k || 0; table("t", (st.s ? R : A).map(pad), (v, i, j) => (st.s ? (j < k ? (v === mx[j] ? (j === st.cur ? "g2!" : "g2") : j === st.cur ? "g1" : "-") : "") : st.F && st.F[i] === j ? "g1!" : ""), { top: A.length && st.s ? Array.from({ length: n }, (_, j) => String(j + 1)) : null, side: A.map((_, i) => g.t([`hàng ${i}`, `row ${i}`])), sw: 50, max: 44, h: 32, size: 15 }); if (st.s) table("m", [mx.map((v, j) => (j < k ? v : ""))], (v, _, j) => (v === "" ? "~" : j === st.cur ? "g2!" : "g2"), { side: [g.t(["điểm", "points"])], sw: 50, max: 44, h: 32, size: 15 }); else note("n", ["cam: lấy ra ở lượt đầu", "orange: taken in the first round"], { size: 12.5 }); }
    if (st.done) ans([`${out} điểm`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
