const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3898, Find the Degree of Each Vertex. Row i of an adjacency matrix lists exactly the neighbours of vertex i, so its degree is the sum of that row. Viewers play, pause, step or scrub, switch language, change speed and try random graphs of 3 to 6 vertices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1, 1], [1, 0, 0, 1], [1, 0, 0, 0], [1, 1, 0, 0]]] },
    ex1: { name: ["Có đỉnh lẻ loi", "A lonely vertex"], input: [[[0, 1, 0], [1, 0, 0], [0, 0, 0]]] },
    ex2: { name: ["Một vòng tròn", "A cycle"], input: [[[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), M = arr(n, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) M[i][j] = M[j][i] = r(0, 1); return [M];
  },
  code: [
    "return [sum(row) for row in matrix]",
  ],

  record([M]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, E = []; M.forEach((q, i) => q.forEach((v, j) => { if (v && j > i) E.push([i, j]); }));
    const answer = M.map((q) => q.reduce((a, v) => a + v, 0)), plain = Array(n).fill(0), half = Array(n).fill(0); E.forEach(([a, b]) => { plain[a]++; plain[b]++; half[a]++; });
    if (String(plain) !== String(answer)) throw new Error("row sums differ from counting edge ends");
    const sh = (v) => "[" + (v.length > 16 ? v.slice(0, 16).join(", ") + ", …" : v.join(", ")) + "]", top = answer.indexOf(Math.max(...answer)), m = E.length;
    push(0, ["Mỗi đỉnh có bao nhiêu cạnh?", "How many edges does each vertex have?"], ["Ô hàng i, cột j bằng 1 nghĩa là có cạnh nối i và j. Số cạnh ở một đỉnh gọi là <b>bậc</b>.", "A 1 in row i, column j means an edge joins i and j. The number of edges at a vertex is its <b>degree</b>."]);
    push(0, [`Đỉnh ${top} có bậc ${answer[top]}`, `Vertex ${top} has degree ${answer[top]}`], [`Bậc của mọi đỉnh: <b>${sh(answer)}</b>.`, `All the degrees: <b>${sh(answer)}</b>.`], { v: top, u: n - 1 });
    push(1, ["Ma trận đối xứng, đếm nửa trên thôi?", "It is symmetric, so count the upper half?"], m ? [`Mỗi cạnh chỉ được tính cho <b>một</b> đầu. Kết quả ${sh(half)} là <b>sai</b>.`, `Each edge is then counted at only <b>one</b> end. The result ${sh(half)} is <b>wrong</b>.`] : ["Mỗi cạnh sẽ chỉ được tính cho <b>một</b> đầu, trong khi nó thuộc về cả hai.", "Each edge would count at only <b>one</b> end, though it belongs to both."], { tri: 1 });
    push(1, ["Ý chính: hàng i là danh sách hàng xóm của i", "Key idea: row i lists the neighbours of i"], ["Mỗi số 1 trong hàng là một hàng xóm. Cộng cả hàng là ra <b>bậc</b>.", "Each 1 in the row is one neighbour. Adding up the row gives the <b>degree</b>."]);
    push(2, ["Cộng lần lượt từng hàng", "Add up the rows one by one"], ["Cột bên phải sẽ ghi tổng của mỗi hàng.", "The column on the right will hold each row's sum."], { u: -1, lines: [0] });
    if (n <= 10) M.forEach((q, i) => { const nb = q.flatMap((v, j) => (v ? [j] : [])), k = nb.length; push(2, [`Hàng ${i}: tổng ${k}`, `Row ${i}: sum ${k}`], k ? [`Đỉnh ${i} nối với ${nb.join(", ")}. Bậc là <b>${k}</b>.`, `Vertex ${i} is joined to ${nb.join(", ")}. Its degree is <b>${k}</b>.`] : [`Đỉnh ${i} không nối với ai. Bậc là <b>0</b>.`, `Vertex ${i} is joined to nothing. Its degree is <b>0</b>.`], { v: i, u: i, now: i, lines: [0] }); });
    push(2, ["Kiểm lại: tổng các bậc bằng 2 lần số cạnh", "Check: the degrees add up to twice the edges"], [`${answer.length > 16 ? "Tổng" : answer.join(" + ")} = ${2 * m} = 2 × ${m}. Mỗi cạnh có hai đầu.`, `${answer.length > 16 ? "The sum" : answer.join(" + ")} = ${2 * m} = 2 × ${m}. Every edge has two ends.`], { u: n - 1, lines: [0] });
    end([`Trả về <b>${sh(answer)}</b>.`, `Return <b>${sh(answer)}</b>.`], ["Đọc mỗi ô của ma trận một lần: <b>O(n²)</b>, đúng bằng kích thước đầu vào.", "Each matrix cell is read once: <b>O(n²)</b>, exactly the size of the input."], ["Với ma trận kề, <b>tổng hàng là bậc</b>. Đồ thị có hướng thì tổng hàng là số cạnh đi ra, tổng cột là số cạnh đi vào.", "In an adjacency matrix a <b>row sum is a degree</b>. In a directed graph, row sums count outgoing edges and column sums count incoming ones."], { u: n - 1, lines: [0] });
    return { answer, steps, M, n, E };
  },

  draw(st, g, { M, n, E, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    if (n > 10) note("c", ["(ma trận không tiện vẽ)", "(matrix not practical to draw)"]);
    else {
      const P = M.map((_, i) => { const a = -Math.PI * .75 + i * 2 * Math.PI / n; return n === 1 ? [.5, .5] : [.5 + Math.cos(a) * .5, .5 + Math.sin(a) * .5]; });
      graph("v", P, E, (i) => (i === st.v ? "g1#" : st.done ? "g2" : "g0"), (j) => (E[j].includes(st.v) ? "g1!" : ""), { w: 230, h: 160 });
      y += 4;
      const c = Math.min(38, (W - 8 - 30) / (n + 1)), show = st.u !== undefined;
      table("m", M.map((q, i) => (show ? [...q, i <= st.u ? answer[i] : ""] : q)), (v, i, j) => (j === n ? (v === "" ? "line~" : "g2#") : st.tri ? (j > i ? (v ? "g1#" : "g1") : v ? "red" : "line") : i === st.v ? (v ? "g1#" : "g1") : v ? "g0" : "line"), { top: [...M.map((_, i) => i), ...(show ? [["bậc", "deg"]] : [])], side: M.map((_, i) => i), sw: 30, max: c, h: 32 });
      note("k", st.tri ? ["cam: nửa trên; đỏ: các số 1 bị bỏ qua", "orange: upper half; red: the 1s it skips"] : ["số bên trái và phía trên: tên đỉnh", "left and top numbers: vertex names"], { size: 13 });
    }
    if (st.done && n <= 10) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
