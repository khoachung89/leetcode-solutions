const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2319, Check if Matrix Is X-Matrix. A cell lies on a diagonal when i == j or i + j == n - 1. Those cells must not be 0, and every other cell must be 0, so check every cell. Viewers play, pause, step or scrub, switch language, change speed and try random square matrices of side 3 to 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 0, 0, 1], [0, 3, 1, 0], [0, 5, 2, 0], [4, 0, 6, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 0, 0, 1], [0, 3, 1, 0], [0, 5, 2, 0], [4, 0, 0, 2]]] },
    ex1: { name: ["Số 0 ngay ở tâm", "A zero in the centre"], input: [[[1, 0, 2], [0, 0, 0], [4, 0, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5), M = arr(n, (i) => arr(n, (j) => (i === j || i + j === n - 1 ? r(1, 9) : 0))); if (r(0, 2)) { const i = r(0, n - 1), j = r(0, n - 1); M[i][j] = M[i][j] ? 0 : r(1, 9); } return [M];
  },
  code: [
    "n = len(grid)",
    "for i in range(n):",
    "    for j in range(n):",
    "        on_diagonal = i == j or i + j == n - 1",
    "        if on_diagonal == (grid[i][j] == 0):",
    "            return False",
    "return True",
  ],

  record([M]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, on = (i, j) => i === j || i + j === n - 1, bads = []; M.forEach((r, i) => r.forEach((v, j) => { if (on(i, j) ? v === 0 : v !== 0) bads.push([i, j]); }));
    const d1 = M.every((r, i) => r[i] !== 0), d2 = M.every((r, i) => r[n - 1 - i] !== 0), nz = M.flat().filter((v) => v).length, plain = d1 && d2 && nz === (n % 2 ? 2 * n - 1 : 2 * n);
    const bad = bads[0], answer = !bad; if (answer !== plain) throw new Error("recorded run differs from counting non-zero cells");
    push(0, ["Hai đường chéo có làm thành chữ X không?", "Do the two diagonals make an X?"], ["Ma trận X: mọi ô trên <b>hai đường chéo</b> đều khác 0, và <b>mọi ô còn lại</b> đều bằng 0.", "In an X-matrix every cell on the <b>two diagonals</b> is non-zero, and <b>every other cell</b> is 0."], {});
    push(0, answer ? ["Đúng, đây là ma trận X", "Yes, this is an X-matrix"] : ["Không phải ma trận X", "This is not an X-matrix"], answer ? ["Cả hai yêu cầu đều đạt ở mọi ô.", "Both rules hold in every cell."] : on(...bad) ? [`Hàng ${bad[0]}, cột ${bad[1]} nằm trên đường chéo mà lại bằng 0.`, `Row ${bad[0]}, column ${bad[1]} is on a diagonal but holds 0.`] : [`Hàng ${bad[0]}, cột ${bad[1]} nằm ngoài hai đường chéo mà lại là ${M[bad[0]][bad[1]]}.`, `Row ${bad[0]}, column ${bad[1]} is off the diagonals but holds ${M[bad[0]][bad[1]]}.`], { bad: bad || null });
    push(1, ["Chỉ đi dọc hai đường chéo?", "Walk along the two diagonals only?"], d1 && d2 ? (answer ? ["Các ô chéo đều khác 0. Nhưng như thế <b>chưa đủ</b>: các ô bên ngoài cũng phải bằng 0, mà ta chưa nhìn tới.", "All diagonal cells are non-zero. But that is <b>not enough</b>: the cells outside must be 0, and we have not looked at them."] : [`Các ô chéo đều khác 0 nên tưởng là đúng. Nhưng ô <b>${M[bad[0]][bad[1]]}</b> bên ngoài đã làm hỏng chữ X.`, `All diagonal cells are non-zero, so it looks right. But the <b>${M[bad[0]][bad[1]]}</b> outside breaks the X.`]) : ["Ở đây thì thấy ngay số 0 trên đường chéo. Nhưng số lạ ở <b>bên ngoài</b> thì cách này không bao giờ thấy.", "Here a 0 on a diagonal shows up at once. But this way never notices a stray number <b>outside</b>."], { diag: true, bad: d1 && d2 ? bad || null : null });
    push(1, ["Ô nào cũng phải xem", "Every cell has to be checked"], ["Ô nào cũng có thể phá luật. Chỉ cần biết ô <b>(i, j)</b> có nằm trên đường chéo không.", "Any cell can break the rules. We only need to know whether cell <b>(i, j)</b> is on a diagonal."], {});
    push(2, ["Đường chéo thứ nhất: i = j", "First diagonal: i = j"], ["Số hàng bằng số cột.", "The row number equals the column number."], { d: 1, lines: [3] });
    push(2, [`Đường chéo thứ hai: i + j = ${n - 1}`, `Second diagonal: i + j = ${n - 1}`], [`Đi xuống một hàng thì lùi một cột, nên tổng luôn là n − 1 = <b>${n - 1}</b>.`, `One row down means one column back, so the sum is always n − 1 = <b>${n - 1}</b>.`], { d: 2, lines: [3] });
    for (let i = 0; i < n; i++) { const b = bad && bad[0] === i, J = [...new Set([i, n - 1 - i])].sort((a, c) => a - c); push(2, b ? [`Hàng ${i}: cột ${bad[1]} sai luật`, `Row ${i}: column ${bad[1]} breaks a rule`] : [`Hàng ${i}: đạt`, `Row ${i}: fine`], b ? (on(...bad) ? ["Ô này nằm trên đường chéo nên phải khác 0, vậy mà nó bằng <b>0</b>. Dừng, trả lời <b>sai</b>.", "This cell is on a diagonal, so it must not be 0, yet it is <b>0</b>. Stop and answer <b>false</b>."] : [`Ô này nằm ngoài nên phải bằng 0, vậy mà nó là <b>${M[bad[0]][bad[1]]}</b>. Dừng, trả lời <b>sai</b>.`, `This cell is outside, so it must be 0, yet it is <b>${M[bad[0]][bad[1]]}</b>. Stop and answer <b>false</b>.`]) : [`Cột ${J.join(" và ")} trên đường chéo: khác 0. Các cột còn lại: bằng 0.`, `Column${J.length > 1 ? "s" : ""} ${J.join(" and ")} on ${J.length > 1 ? "the diagonals" : "both diagonals"}: non-zero. The other columns: 0.`], { row: i, bad: b ? bad : null, lines: b ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); if (b) break; }
    end(answer ? ["Mọi ô đều đúng luật: <b>đúng</b>.", "Every cell obeys the rules: <b>true</b>."] : ["Có một ô sai luật: <b>sai</b>.", "One cell breaks a rule: <b>false</b>."], ["Xem mỗi ô nhiều nhất một lần: <b>O(n²)</b>. Không cần thêm bộ nhớ.", "Each cell is seen at most once: <b>O(n²)</b>. No extra memory."], ["Hai đường chéo của ma trận vuông: <b>i = j</b> và <b>i + j = n − 1</b>. Và đừng quên kiểm tra các ô <b>không</b> thuộc hình.", "The two diagonals of a square matrix: <b>i = j</b> and <b>i + j = n − 1</b>. And do not forget to check the cells that are <b>not</b> in the shape."], { row: bad ? bad[0] : n, bad: bad || null });
    return { answer, steps, M, n };
  },

  draw(st, g, { M, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const on = (i, j) => i === j || i + j === n - 1, B = st.bad, idx = M.map((_, i) => String(i));
    table("c", M, (v, i, j) => { const o = on(i, j); if (B && B[0] === i && B[1] === j) return "red#!"; if (st.d) return (st.d === 1 ? i === j : i + j === n - 1) ? "g1#" : st.d === 2 && i === j ? "g0" : "line"; if (st.row !== undefined) { const seen = i < st.row || (i === st.row && (!B || j < B[1])); return seen ? (o ? "g2#" : "g2") : o ? "g0" : "line"; } return o ? "g0" + (st.diag ? "#" : "") : "line"; }, { top: idx, side: idx, sw: 24, max: 54, h: 46, size: 19 });
    y += 2; note("lg", st.row !== undefined ? ["xanh ngọc: đã xem và đúng luật", "teal: checked and correct"] : st.d ? ["cam: đường chéo đang nói tới", "orange: the diagonal in question"] : ["xanh dương: ô trên hai đường chéo", "blue: cells on the two diagonals"], { size: 13.5 });
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
