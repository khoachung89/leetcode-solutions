const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3142, Check if Grid Satisfies Conditions. Compare every cell with the one below, which must be equal, and the one on its right, which must be different. The first broken pair settles the answer. Viewers play, pause, step or scrub, switch language, change speed and try random grids of up to 4 rows and 4 columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 2], [1, 0, 2], [1, 2, 2]]] },
    ex1: { name: ["Lưới đạt yêu cầu", "A grid that passes"], input: [[[4, 7, 4], [4, 7, 4]]] },
    ex2: { name: ["Hai cột cạnh nhau trùng số", "Two equal neighbour columns"], input: [[[5, 3, 3], [5, 3, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 4), row = []; for (let j = 0; j < n; j++) { let v = r(0, 9); while (v === row[j - 1]) v = r(0, 9); row.push(v); } const G = arr(m, () => [...row]); if (r(0, 2)) G[r(0, m - 1)][r(0, n - 1)] = r(0, 9); return [G];
  },
  code: [
    "def satisfiesConditions(self, grid):",
    "    m, n = len(grid), len(grid[0])",
    "    for i in range(m):",
    "        for j in range(n):",
    "            if i + 1 < m and grid[i][j] != grid[i + 1][j]:",
    "                return False",
    "            if j + 1 < n and grid[i][j] == grid[i][j + 1]:",
    "                return False",
    "    return True",
  ],

  record([G]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, T = []; let bad = null;
    for (let i = 0; i < m && !bad; i++) for (let j = 0; j < n && !bad; j++) {
      const v = G[i][j], q = { i, j, v };
      if (i + 1 < m) { q.down = G[i + 1][j]; if (q.down !== v) bad = [i, j, "d"]; }
      if (!bad && j + 1 < n) { q.right = G[i][j + 1]; if (q.right === v) bad = [i, j, "r"]; }
      T.push(q);
    }
    const answer = !bad, row0 = G[0].every((v, j) => !j || v !== G[0][j - 1]);
    if (answer !== (row0 && G.every((x) => x.join() === G[0].join()))) throw new Error("recorded run differs from comparing with the first row");
    const bv = bad && G[bad[0]][bad[1]], bw = bad && (bad[2] === "d" ? G[bad[0] + 1][bad[1]] : bv), dn = bad && bad[2] === "d";
    push(0, ["Bằng ô dưới, khác ô bên phải", "Equal below, different on the right"], ["Mọi ô phải <b>bằng</b> ô ngay dưới nó và <b>khác</b> ô ngay bên phải nó. Lưới này có đạt không?", "Every cell must be <b>equal</b> to the one right below and <b>different</b> from the one on its right. Does this grid pass?"], { k: 0 });
    push(0, answer ? ["Đáp án: đạt", "The answer: yes"] : ["Đáp án: không đạt", "The answer: no"], answer ? ["Mỗi cột chỉ có <b>một số</b>, hai cột cạnh nhau thì khác số.", "Each column holds <b>one number</b>, and neighbouring columns differ."] : dn ? [`Số ${bv} nằm ngay trên số ${bw}, đáng lẽ phải bằng nhau.`, `A ${bv} sits right above a ${bw}, and they should be equal.`] : [`Hai số ${bv} đứng cạnh nhau, đáng lẽ phải khác nhau.`, `Two ${bv}s stand side by side, and they should differ.`], { k: 0, mark: true });
    push(1, ["Chỉ nhìn hàng đầu là đủ?", "Is the first row enough?"], row0 ? [`Hàng đầu ${G[0].join(", ")} không có hai số cạnh nhau bằng nhau. ${answer ? "Nhưng chừng đó <b>chưa đủ</b>: các hàng dưới có thể lệch." : "Trông ổn, nhưng lưới vẫn <b>không đạt</b>: chỗ hỏng nằm ở quan hệ trên dưới."}`, `The first row ${G[0].join(", ")} has no equal neighbours. ${answer ? "That is <b>not enough</b>: a lower row could still differ." : "It looks fine, yet the grid <b>fails</b>: the break is between rows."}`] : ["Ở đây hàng đầu đã hỏng. Nhưng nếu hàng đầu ổn thì <b>chưa chắc</b>: các hàng dưới có thể lệch.", "Here the first row already breaks. But a fine first row <b>proves nothing</b>: a lower row could still differ."], { k: 0, row: true });
    push(1, ["Mỗi ô chỉ có hai việc phải hỏi", "Each cell asks only two questions"], ["Dưới có <b>bằng</b> không, phải có <b>khác</b> không. Hàng cuối không có ô dưới, cột cuối không có ô phải: <b>bỏ qua</b> câu đó.", "Is the one below <b>equal</b>, is the right one <b>different</b>? The last row has nothing below, the last column nothing on the right: <b>skip</b> that question."], { k: 0 });
    push(2, ["Quét từ góc trên bên trái", "Scan from the top left corner"], ["Đi từng hàng, từ trái sang phải. Gặp chỗ hỏng là dừng.", "Row by row, left to right. Stop at the first break."], { k: 0, lines: [1, 2, 3] });
    T.forEach((q, x) => {
      const f = bad && x === T.length - 1, vi = [], en = [];
      if (q.down !== undefined) { vi.push(`Dưới là ${q.down}: ${q.down === q.v ? "bằng, ổn" : "<b>không bằng</b>"}.`); en.push(`Below is ${q.down}: ${q.down === q.v ? "equal, fine" : "<b>not equal</b>"}.`); } else { vi.push("Không có ô dưới."); en.push("Nothing below."); }
      if (!(f && dn)) { if (q.right !== undefined) { vi.push(`Bên phải là ${q.right}: ${q.right !== q.v ? "khác, ổn" : "<b>trùng nhau</b>"}.`); en.push(`On the right is ${q.right}: ${q.right !== q.v ? "different, fine" : "<b>the same</b>"}.`); } else { vi.push("Không có ô bên phải."); en.push("Nothing on the right."); } }
      push(2, f ? [`Ô số ${q.v}, hàng ${q.i}, cột ${q.j}: hỏng, dừng`, `The ${q.v} at row ${q.i}, column ${q.j}: broken, stop`] : [`Ô số ${q.v}, hàng ${q.i}, cột ${q.j}: ổn`, `The ${q.v} at row ${q.i}, column ${q.j}: fine`], [vi.join(" "), en.join(" ")], { k: x + 1, at: [q.i, q.j], lines: f ? (dn ? [4, 5] : [6, 7]) : [4, 6] });
    });
    end(answer ? ["Mọi ô đều ổn: <b>true</b>.", "Every cell is fine: <b>true</b>."] : ["Có một cặp ô vi phạm: <b>false</b>.", "One pair breaks the rule: <b>false</b>."], ["Mỗi ô so nhiều nhất hai lần: <b>O(m · n)</b>, bộ nhớ <b>O(1)</b>.", "At most two comparisons per cell: <b>O(m · n)</b> time, <b>O(1)</b> memory."], ["Điều kiện chỉ nói về ô kề? Mỗi ô so với <b>dưới</b> và <b>phải</b> là đủ mọi cặp. Nhớ kiểm tra <b>biên</b>.", "Is the rule about adjacent cells? Comparing each with <b>below</b> and <b>right</b> covers every pair. Mind the <b>edges</b>."], { k: T.length, mark: true, lines: answer ? [8] : [dn ? 5 : 7] });
    return { answer, steps, G, T, bad };
  },

  draw(st, g, { G, T, bad, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = G.length, n = G[0].length, c = Math.min(76, (W - 34) / n), s = c - 26, X = (j) => W / 2 + 10 + (j - (n - 1) / 2) * c, Y = (i) => 30 + s / 2 + i * c, B = bad && [bad.slice(0, 2).join(), bad[2] === "d" ? [bad[0] + 1, bad[1]].join() : [bad[0], bad[1] + 1].join()];
    const last = bad && st.k === T.length;
    for (let j = 0; j < n; j++) g.text("cj" + j, X(j), 14, j, { size: 13 });
    for (let i = 0; i < m; i++) { g.text("ri" + i, X(0) - s / 2 - 10, Y(i), i, { size: 13, a: "end" }); for (let j = 0; j < n; j++) {
      const id = [i, j].join(), hot = st.at && st.at.join() === id, wrong = B && B.includes(id) && (st.mark || last);
      g.box("c" + id, X(j), Y(i), s, s, { t: G[i][j], size: Math.min(22, s * .5), bold: true, r: 7, ...look(wrong ? "red#" : hot ? "g1#" : st.row && i === 0 ? "g3" : "g0") });
    } }
    T.slice(0, st.k).forEach((q, x) => {
      if (q.down !== undefined) g.text("d" + x, X(q.j), Y(q.i) + c / 2, q.down === q.v ? "=" : "≠", { size: 20, bold: true, c: q.down === q.v ? "g2" : "red" });
      if (q.right !== undefined) g.text("r" + x, X(q.j) + c / 2, Y(q.i), q.right !== q.v ? "≠" : "=", { size: 20, bold: true, c: q.right !== q.v ? "g2" : "red" });
    });
    y = Y(m - 1) + s / 2 + 12;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
