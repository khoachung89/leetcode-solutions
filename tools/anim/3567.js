const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3567, Minimum Absolute Difference in Sliding Submatrix. The grid is at most 30 by 30, so handle each window directly. Once its values are sorted, the closest two are always next to each other, so only neighbors need comparing. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 9, -3, 7], [1, 9, 5, 12], [8, -6, 2, 2]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, -2, 3], [2, 3, 5]], 2] },
    ex1: { name: ["Mọi số bằng nhau", "All the same"], input: [[[5, 5], [5, 5]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 4); return [arr(m, () => arr(n, () => r(-9, 9))), r(1, Math.min(3, m, n))];
  },
  code: [
    ["với mỗi ô vuông k × k:", "for each k × k square:"],
    ["    v = các giá trị khác nhau bên trong,   sắp tăng dần", "    v = its distinct values,   sorted"],
    ["    nếu v chỉ có một số:   đáp án = 0", "    if v has a single value:   answer = 0"],
    ["    ngược lại:   đáp án = min(v[t + 1] − v[t])", "    otherwise:   answer = min(v[t + 1] − v[t])"],
    ["return ma trận đáp án", "return the matrix of answers"],
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, T = [], answer = []; for (let i = 0; i + k <= m; i++) { const w = []; for (let j = 0; j + k <= n; j++) { const s = new Set(); for (let a = i; a < i + k; a++) for (let b = j; b < j + k; b++) s.add(G[a][b]); const v = [...s].sort((a, b) => a - b); let d = 0, q = -1; for (let t = 0; t + 1 < v.length; t++) if (q < 0 || v[t + 1] - v[t] < d) { d = v[t + 1] - v[t]; q = t; } w.push(d); if (T.length < 12) T.push({ i, j, v: v.slice(0, 12), q, d }); } answer.push(w); } const tot = answer.length * answer[0].length, nz = (v) => (v < 0 ? "(" + num(v) + ")" : num(v)), ne = (v) => (v < 0 ? "(" + numE(v) + ")" : numE(v)), z = T[0];
    push(0, [`Xét mọi ô vuông ${k} × ${k}`, `Look at every ${k} × ${k} square`], ["Trong mỗi ô vuông, tìm <b>hiệu nhỏ nhất</b> giữa hai giá trị khác nhau.", "In each one find the <b>smallest gap</b> between two different values."], { i: 0, j: 0 });
    push(0, [`Có ${num(tot)} ô vuông`, `There ${tot === 1 ? "is" : "are"} ${numE(tot)} square${es(tot)}`], ["Mỗi ô vuông cho một số trong ma trận đáp án.", "Each square gives one entry of the answer."], { c: tot });
    push(1, ["So mọi cặp trong ô vuông?", "Compare every pair inside?"], ["Đúng nhưng <b>phí</b>: phần lớn các cặp cách nhau rất xa.", "Correct but <b>wasteful</b>: most pairs are far apart."], { i: 0, j: 0 });
    push(1, ["Hai số bằng nhau thì hiệu là 0?", "Equal values give a gap of 0?"], ["Không tính! Phải là hai giá trị <b>khác nhau</b>. Chỉ khi cả ô vuông bằng nhau thì đáp án mới là 0.", "Not counted! The values must <b>differ</b>. The answer is 0 only when all are equal."], { i: 0, j: 0 });
    push(2, ["Sắp xếp rồi nhìn hai số kề nhau", "Sort and look at neighbors"], ["Nếu có số chen giữa thì cặp đó <b>còn gần hơn</b>. Vậy cặp gần nhất luôn đứng cạnh nhau.", "If a value lay between them, it <b>would be closer</b>. So the closest pair is always adjacent."], { i: 0, j: 0, v: z.v, c: 0, lines: [0, 1] });
    T.forEach((t, h) => push(2, [`Ô vuông tại (${t.i}, ${t.j}): ${num(t.d)}`, `Square at (${t.i}, ${t.j}): ${numE(t.d)}`], t.q < 0 ? ["Chỉ có <b>một giá trị</b>, đáp án là 0.", "There is only <b>one value</b>, so the answer is 0."] : [`Gần nhất: ${num(t.v[t.q + 1] ?? 0)} − ${nz(t.v[t.q] ?? 0)} = <b>${num(t.d)}</b>.`, `Closest: ${numE(t.v[t.q + 1] ?? 0)} − ${ne(t.v[t.q] ?? 0)} = <b>${numE(t.d)}</b>.`], { i: t.i, j: t.j, v: t.v, q: t.q, c: h + 1, lines: t.q < 0 ? [0, 1, 2] : [0, 1, 3] }));
    end(["Xong ma trận đáp án.", "The answer matrix is complete."], ["Lưới nhỏ nên làm thẳng từng ô vuông là <b>đủ nhanh</b>.", "The grid is small, so handling each square directly is <b>fast enough</b>."], ["Tìm hai số gần nhau nhất? <b>Sắp xếp</b> rồi chỉ so các số kề nhau.", "Closest two values? <b>Sort</b> and compare only neighbors."], { c: tot, lines: [4] });
    return { answer, steps, G, k, m, n };
  },

  draw(st, g, { G, k, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sg = (v) => String(v).replace("-", "−"); if (m * n > 36) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const big = Math.max(...G.flat().map(Math.abs)) > 999, c = Math.min(50, (W - 10) / n), h = 36, X = (j) => W / 2 + (j - (n - 1) / 2) * c, y0 = y + 4, Y = (i) => y0 + (i + .5) * (h + 4), inn = (a, b) => st.i != null && a >= st.i && a < st.i + k && b >= st.j && b < st.j + k, pr = st.q >= 0 && st.v ? [st.v[st.q], st.v[st.q + 1]] : []; G.forEach((q, a) => q.forEach((v, b) => g.box(`g${a}_${b}`, X(b), Y(a), c - 5, h, { t: sg(v), size: big ? 9 : 16, bold: true, r: 6, ...look(inn(a, b) ? (pr.includes(v) ? "g2!" : "g0") : st.i != null ? "-" : "") }))); if (st.i != null) g.box("fr", (X(st.j) + X(st.j + k - 1)) / 2, (Y(st.i) + Y(st.i + k - 1)) / 2, k * c + 1, k * (h + 4) + 1, { r: 9, fill: "none", c: "g1", on: true, layer: 2 }); y = y0 + m * (h + 4) + 8;
    if (st.v) { note("n1", ["các giá trị trong khung, đã sắp xếp", "values in the frame, sorted"], { size: 13 }); chips("v", st.v.map(sg), (_, i) => (st.q >= 0 && (i === st.q || i === st.q + 1) ? "g2!" : "g0"), { size: 15, h: 28 }); }
    if (st.c != null) { note("n2", ["đáp án", "answer"], { size: 13 }); const w = answer[0].length; let t = 0; table("r", answer.map((q) => q.map((v) => (t++ < st.c ? v : ""))), (v, i, j) => (i * w + j < st.c ? "g4" + (i * w + j === st.c - 1 && st.v ? "!" : "") : ""), { max: 46, h: 28, size: big ? 9 : 15 }); } }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
