const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3446, Sort Matrix by Diagonals. Cells on one diagonal share the same column minus row, and no two diagonals touch each other's cells. Lift each one out, sort it in the direction its side asks for, and lay it back. Viewers play, pause, step or scrub, switch language, change speed and try random square grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 8, 1, 6], [7, 2, 9, 4], [5, 4, 6, 1], [0, 8, 2, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 7, 3], [9, 8, 2], [4, 5, 6]]] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[[5, -1, 4, 0], [3, 2, -7, 8], [6, 1, 9, -3], [0, -2, 4, 7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5); return [arr(n, () => arr(n, () => r(0, 20)))];
  },
  code: [
    ["với mỗi hiệu d = cột − hàng,   từ −(n − 1) tới n − 1:", "for each difference d = column − row,   from −(n − 1) to n − 1:"],
    ["    điểm đầu:   (0, d) nếu d ≥ 0,   ngược lại (−d, 0)", "    start:   (0, d) if d ≥ 0,   else (−d, 0)"],
    ["    lấy các ô trên đường chéo ra,   bước (+1, +1)", "    lift out the cells of the diagonal,   stepping (+1, +1)"],
    ["    d ≤ 0:   xếp giảm dần,     d > 0:   xếp tăng dần", "    d ≤ 0:   sort descending,     d > 0:   sort ascending"],
    ["    ghi lại vào đúng các ô đó", "    write them back into the same cells"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 6, P = A.map((q, i) => q.map((_, j) => [i, j])), T = [], cp = () => P.map((q) => q.map((c) => [...c])); for (let d = -(n - 1); d < n; d++) { let i = Math.max(0, -d), j = Math.max(0, d); const pos = [], ids = []; for (; i < n && j < n; i++, j++) { pos.push([i, j]); ids.push(P[i][j]); } const v = (q) => A[q[0]][q[1]], o = ids.map(v), so = ids.map((q, x) => [q, x]).sort((a, b) => (d <= 0 ? v(b[0]) - v(a[0]) : v(a[0]) - v(b[0])) || a[1] - b[1]).map((q) => q[0]); const ch = so.some((q, x) => q !== ids[x]); pos.forEach(([a, b], x) => (P[a][b] = so[x])); if (sm) T.push({ d, o, s: so.map(v), ch, P: cp() }); } const answer = P.map((q) => q.map(([a, b]) => A[a][b])), P0 = A.map((q, i) => q.map((_, j) => [i, j])), M = (v) => num(v), one = T.filter((t) => t.o.length === 1);
    push(0, ["Sắp xếp từng đường chéo", "Sort every diagonal"], ["Nửa dưới bên trái, kể cả đường chính: <b>giảm dần</b>. Nửa trên bên phải: <b>tăng dần</b>.", "Lower left, main one included: <b>descending</b>. Upper right: <b>ascending</b>."], { P: sm ? P0 : null, sd: true });
    push(0, ["Lưới sau khi xếp", "The grid afterwards"], ["Mỗi số vẫn ở <b>trên đường chéo cũ</b> của nó.", "Every number stays <b>on its own diagonal</b>."], { P: sm ? P : null, sd: true });
    push(1, ["Đổi chỗ trực tiếp ngay trên lưới?", "Swap in place on the grid?"], ["Được, nhưng <b>rất dễ sai chỉ số</b>. Lấy ra mảng riêng thì gọn hơn.", "Possible, but <b>easy to get the indexes wrong</b>. A separate list is simpler."], { P: sm ? P0 : null });
    push(2, ["Cột trừ hàng nhận ra đường chéo", "Column minus row names the diagonal"], [`Đi chéo xuống một ô thì cả hai cùng tăng 1, nên hiệu d <b>không đổi</b>. Có ${num(2 * n - 1)} đường.`, `One step down the diagonal raises both by 1, so d <b>stays the same</b>. There are ${numE(2 * n - 1)}.`], { P: sm ? P0 : null, df: true, lines: [0] });
    T.forEach((t) => { if (t.o.length < 2) { if (t.d <= 0 && n > 1) push(2, [`d = ${num(t.d)}: chỉ một ô`, `d = ${numE(t.d)}: just one cell`], ["Góc này đứng một mình nên giữ nguyên.", "This corner is alone, so it stays."], { P: t.P, d: t.d, o: t.o, s: t.s, lines: [0, 1, 2] }); return; } push(2, [`d = ${num(t.d)}: xếp ${t.d <= 0 ? "giảm" : "tăng"} dần`, `d = ${numE(t.d)}: sort ${t.d <= 0 ? "descending" : "ascending"}`], [`${t.o.map(M).join("; ")} thành <b>${t.s.map(M).join("; ")}</b>${t.ch ? "" : ", vốn đã đúng thứ tự"}.`, `${t.o.map((v) => numE(v)).join("; ")} becomes <b>${t.s.map((v) => numE(v)).join("; ")}</b>${t.ch ? "" : ", already in order"}.`], { P: t.P, d: t.d, o: t.o, s: t.s, lines: [2, 3, 4] }); });
    end(["Mọi đường chéo đã đúng thứ tự.", "Every diagonal is in order."], ["n² số, thêm phần sắp xếp: <b>O(n² log n)</b>.", "n² numbers plus sorting: <b>O(n² log n)</b>."], ["Trên lưới: <b>cột − hàng</b> cho một hướng chéo, <b>cột + hàng</b> cho hướng kia.", "On a grid: <b>column − row</b> names one diagonal direction, <b>column + row</b> the other."], { P: sm ? P : null, sd: true, lines: [4] });
    return { answer, steps, A, n, sm };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const c = Math.min(50, (W - 20) / n, 250 / n), x0 = W / 2 - n * c / 2, y0 = y + 4, M = (v) => String(v).replace("-", "−"), wd = Math.max(...A.flat().map((v) => String(v).length)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const [a, b] = st.P[i][j], d = j - i, on = st.d === d; g.box(`c${a}_${b}`, x0 + (j + .5) * c, y0 + (i + .5) * c, c - 5, c - 5, { t: st.df ? M(d) : M(A[a][b]), size: Math.min(18, (c - 8) / (wd * .6)), bold: true, r: 7, layer: on ? 2 : undefined, ...look((d <= 0 ? "g0" : "g1") + (on ? "!" : st.d != null ? "-" : "")) }); } y = y0 + n * c + 6;
    note("n", st.df ? ["trong ô: d = cột − hàng", "in each cell: d = column − row"] : ["xanh: giảm dần; cam: tăng dần (đi xuống)", "blue: descending; orange: ascending (going down)"], { size: 13 }); if (st.o) { note("h1", ["trước:", "before:"], { size: 13 }); cells("o", st.o.map(M), () => "", { idx: false, max: 44, h: 30, size: 16 }); note("h2", ["sau:", "after:"], { size: 13 }); cells("a", st.s.map(M), () => (st.d <= 0 ? "g0!" : "g1!"), { idx: false, max: 44, h: 30, size: 16 }); } }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
