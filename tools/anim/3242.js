const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3242, Design Neighbor Sum Service. All values are different, so note once where each value sits. Every question then looks up one position and adds at most four neighbours. Viewers play, pause, step or scrub, switch language, change speed and try random services on 3 by 3 or 4 by 4 grids with 3 questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["NeighborSum", "adjacentSum", "diagonalSum", "adjacentSum", "diagonalSum"], [[[[1, 2, 0, 3], [4, 7, 15, 6], [8, 9, 10, 11], [12, 13, 14, 5]]], [15], [9], [3], [12]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["NeighborSum", "adjacentSum", "adjacentSum", "diagonalSum", "diagonalSum"], [[[[0, 1, 2], [3, 4, 5], [6, 7, 8]]], [1], [4], [4], [8]]] },
    ex1: { name: ["Giữa mép và góc", "Middle of an edge, and a corner"], input: [["NeighborSum", "adjacentSum", "diagonalSum", "diagonalSum"], [[[[8, 3, 5], [0, 6, 2], [4, 7, 1]]], [7], [7], [1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 4), v = arr(n * n, (i) => i); for (let i = v.length - 1; i; i--) { const j = r(0, i); [v[i], v[j]] = [v[j], v[i]]; } const G = arr(n, (i) => v.slice(i * n, i * n + n)), ops = ["NeighborSum"], a = [[G]]; for (let q = 0; q < 3; q++) { ops.push(r(0, 1) ? "adjacentSum" : "diagonalSum"); a.push([r(0, n * n - 1)]); } return [ops, a];
  },
  code: [
    "class NeighborSum:",
    "    def __init__(self, grid):",
    "        self.grid, self.n = grid, len(grid)",
    "        self.pos = {v: (i, j) for i, row in enumerate(grid)",
    "                              for j, v in enumerate(row)}",
    "    def _sum(self, value, deltas):",
    "        i, j = self.pos[value]",
    "        cells = [(i + a, j + b) for a, b in deltas]",
    "        return sum(self.grid[r][c] for r, c in cells",
    "                   if 0 <= r < self.n and 0 <= c < self.n)",
  ],

  record([ops, args]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = args[0][0], n = G.length, answer = [null], pos = new Map(); G.forEach((row, i) => row.forEach((v, j) => pos.set(v, [i, j])));
    const ADJ = [[-1, 0], [0, 1], [1, 0], [0, -1]], DIA = [[-1, -1], [-1, 1], [1, 1], [1, -1]], slow = (v, dia) => { let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (G[i][j] === v) for (let p = 0; p < n; p++) for (let q = 0; q < n; q++) { const a = Math.abs(p - i), b = Math.abs(q - j); if (dia ? a === 1 && b === 1 : a + b === 1) s += G[p][q]; } return s; };
    const Q = ops.slice(1).map((o, k) => ({ v: args[k + 1][0], dia: o === "diagonalSum" })), qs = Q.slice(0, 5), res = Q.map((q) => slow(q.v, q.dia)), f = Q[0], [fi, fj] = pos.get(f.v), sc = fi * n + fj + 1, near = (q) => { const [i, j] = pos.get(q.v); return (q.dia ? DIA : ADJ).map(([a, b]) => [i + a, j + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n); };
    const no = Q.map(() => "");
    push(0, ["Tính tổng các ô hàng xóm", "Sum the neighbouring cells"], [`Lưới ${n} × ${n}, mỗi số từ 0 tới ${n * n - 1} có <b>đúng một lần</b>. Người ta hỏi một giá trị, ta cộng các ô <b>kề cạnh</b> (adjacent) hoặc <b>kề chéo</b> (diagonal) của nó.`, `The ${n} × ${n} grid holds each number from 0 to ${n * n - 1} <b>exactly once</b>. Given a value, add up the cells <b>next to it</b> (adjacent) or <b>at its corners</b> (diagonal).`], { r: [...no] });
    push(0, [`Hỏi ${f.v}, ${f.dia ? "kề chéo" : "kề cạnh"}: ${res[0]}`, `Ask ${f.v}, ${f.dia ? "diagonal" : "adjacent"}: ${res[0]}`], [`Các ô ${f.dia ? "kề chéo" : "kề cạnh"} của ${f.v}: ${near(f).map(([a, b]) => G[a][b]).join(" + ")} = <b>${res[0]}</b>.`, `The ${f.dia ? "diagonal" : "adjacent"} neighbours of ${f.v}: ${near(f).map(([a, b]) => G[a][b]).join(" + ")} = <b>${res[0]}</b>.`], { r: [res[0], ...no.slice(1)], q: 0, nb: near(f), at: [fi, fj] });
    push(1, ["Mỗi lần hỏi lại dò cả lưới?", "Search the whole grid every time?"], [`Chỉ để tìm số ${f.v} đã phải xem <b>${sc}</b> ô. Lưới 10 × 10 với 200 câu hỏi: tới <b>20.000</b> lượt xem.`, `Just finding ${f.v} takes a look at <b>${sc}</b> cell${es(sc)}. A 10 × 10 grid with 200 questions: up to <b>20,000</b> looks.`], { r: [...no], scan: sc });
    push(1, ["Ghi sẵn vị trí của từng số", "Note where each number sits"], ["Các số đều khác nhau nên mỗi số ứng với <b>đúng một ô</b>. Dò lưới một lần, ghi lại; sau đó chỉ việc tra.", "All numbers differ, so each belongs to <b>exactly one cell</b>. Go over the grid once and note it; after that just look it up."], { r: [...no] });
    push(2, ["Hàm dựng: lập bảng vị trí", "Constructor: build the position table"], [`Đi qua ${n * n} ô một lần. Ví dụ pos[${f.v}] = (${fi}, ${fj}): hàng ${fi}, cột ${fj}.`, `Go over the ${n * n} cells once. For example pos[${f.v}] = (${fi}, ${fj}): row ${fi}, column ${fj}.`], { r: [...no], all: 1, lines: [1, 2, 3, 4] });
    Q.forEach((q, k) => { const [i, j] = pos.get(q.v), nb = near(q), vs = nb.map(([a, b]) => G[a][b]), s = vs.reduce((a, b) => a + b, 0), out = 4 - nb.length; answer.push(s); if (k > 4) return;
      push(2, [`Hỏi ${q.v}: tra ra hàng ${i}, cột ${j}`, `Ask ${q.v}: it is at row ${i}, column ${j}`], ["Tra bảng một lần, không dò lưới.", "One look in the table, no searching."], { r: Q.map((_, t) => (t < k ? res[t] : "")), q: k, at: [i, j], lines: [5, 6] });
      push(2, vs.length > 1 ? [`${vs.join(" + ")} = ${s}`, `${vs.join(" + ")} = ${s}`] : [`Chỉ có một ô: ${s}`, `Only one cell: ${s}`], [`Cộng ${nb.length} ô ${q.dia ? "kề chéo" : "kề cạnh"}.${out ? ` ${out} ô kia nằm ngoài lưới nên bỏ qua.` : ""}`, `Add ${nb.length} ${q.dia ? "diagonal" : "adjacent"} neighbour${es(nb.length)}.${out ? ` The other ${out} ${out === 1 ? "is" : "are"} outside the grid, so skip ${out === 1 ? "it" : "them"}.` : ""}`], { r: Q.map((_, t) => (t <= k ? res[t] : "")), q: k, at: [i, j], nb, lines: [7, 8, 9] }); });
    if (String(answer.slice(1)) !== String(res)) throw new Error("differs");
    end([`Các câu trả lời: <b>${res.join(", ")}</b>.`, `The answers: <b>${res.join(", ")}</b>.`], ["Dựng bảng <b>O(n²)</b> một lần, mỗi câu hỏi chỉ <b>O(1)</b>: một lần tra và nhiều nhất 4 ô.", "Building the table is <b>O(n²)</b> once; each question is <b>O(1)</b>: one lookup and at most 4 cells."], ["Hỏi nhiều lần theo <b>giá trị</b> mà giá trị không trùng? Lập sẵn bảng <b>giá trị → vị trí</b>. Hàng xóm thì dùng danh sách độ lệch và kiểm tra mép.", "Asked many times by <b>value</b>, and the values are distinct? Prepare a <b>value → position</b> table. For neighbours, use a list of offsets and check the borders."], { r: [...res] });
    return { answer, steps, G, n, Q, qs };
  },

  draw(st, g, { G, n, Q, qs }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    y += 6;
    const has = (l, i, j) => !!l && l.some(([a, b]) => a === i && b === j);
    const R = table("g", G, (v, i, j) => (st.at && st.at[0] === i && st.at[1] === j ? "g1#" : has(st.nb, i, j) ? "g2" : st.scan ? (i * n + j + 1 < st.scan ? "red" : i * n + j + 1 === st.scan ? "g1#" : "line") : st.all ? "g3" : "g0"), { max: 54, h: 46, side: G.map((_, i) => i), top: G.map((_, i) => i), sw: 26, size: 18 });
    note("n", st.scan ? ["đỏ: ô phải xem trước khi tìm thấy", "red: cells checked before finding it"] : st.nb ? ["xanh lục: các ô được cộng", "green: the cells added"] : st.at ? ["cam: ô chứa giá trị được hỏi", "orange: the cell with the value"] : [" ", " "], { size: 13 });
    const c = Math.min(76, (W - 8) / qs.length); qs.forEach((q, k) => { const x = W / 2 + (k - (qs.length - 1) / 2) * c, on = st.q === k, r = st.r[k]; g.text("qa" + k, x, y + 8, q.dia ? ["chéo", "diag."] : ["cạnh", "adj."], { size: 13, c: on ? "g1" : "soft" }); g.box("qb" + k, x, y + 34, c - 8, 30, { t: q.v, size: 16, bold: true, r: 7, c: on ? "g1" : "g0", fill: "tint", on }); g.text("qc" + k, x, y + 60, "↓", { size: 14 }); g.box("qd" + k, x, y + 86, c - 8, 30, { t: r === "" ? "" : r, size: 16, bold: true, r: 7, c: r === "" ? "line" : "g2", fill: r === "" ? "pane" : st.done || on ? "solid" : "tint" }); });
    y += 106;
    g.text("floor", 0, y, "");
  },
};
