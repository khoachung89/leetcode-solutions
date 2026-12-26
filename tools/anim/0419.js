const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 419, Battleships in a Board. Every ship has exactly one head, the ship cell with no ship above it and none to its left. Counting heads counts ships, with no marking and no flood fill. Viewers play, pause, step or scrub, switch language, change speed and try random boards of 3 to 5 rows and 3 to 6 columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["X", ".", "X", "X", "X", "."], ["X", ".", ".", ".", ".", "."], ["X", ".", ".", "X", ".", "X"], [".", ".", ".", "X", ".", "X"], ["X", "X", ".", "X", ".", "."]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["X", ".", ".", "X"], [".", ".", ".", "X"], [".", ".", ".", "X"]]] },
    ex1: { name: ["Bốn tàu một ô", "Four one-cell ships"], input: [[["X", ".", "X"], [".", ".", "."], ["X", ".", "X"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 5), n = r(3, 6), A = arr(m, () => arr(n, () => ".")); for (let q = 0; q < 14; q++) { const h = r(0, 1), L = r(1, 4), a = r(0, m - 1), b = r(0, n - 1), C = Array.from({ length: L }, (_, i) => (h ? [a, b + i] : [a + i, b])); if (C.every(([x, z]) => x < m && z < n && [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([p, w]) => (A[x + p]?.[z + w] ?? ".") === "."))) C.forEach(([x, z]) => { A[x][z] = "X"; }); } return [A];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["với mỗi ô X:", "for each cell X:"],
    ["    ô ngay trên là X, hoặc ô ngay bên trái là X:     bỏ qua", "    the cell above is X, or the cell to the left is X:     skip"],
    ["    không thì đây là ĐẦU tàu:     đếm += 1", "    otherwise this is the HEAD of a ship:     count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, H = M.map((w) => w.map(() => 0)), S = []; let answer = 0, xs = 0; M.forEach((w, i) => { let hd = [], fol = 0; w.forEach((c, j) => { if (c !== "X") return; xs++; if (i && M[i - 1][j] === "X") { H[i][j] = 2; fol++; } else if (j && w[j - 1] === "X") { H[i][j] = 3; fol++; } else { H[i][j] = 1; answer++; hd.push(j); } }); S.push({ i, hd, fol, tot: answer }); }); const sm = m <= 7 && n <= 8;
    push(0, ["Đếm tàu trên bàn cờ", "Count the ships on the board"], ["Mỗi tàu là một dãy ô X <b>thẳng ngang hoặc dọc</b>. Hai tàu <b>không bao giờ chạm cạnh nhau</b>. Có mấy tàu?", "Each ship is a <b>straight row or column</b> of X cells. Two ships <b>never share an edge</b>. How many ships are there?"], { k: -1 });
    push(0, [`${num(answer)} tàu`, `${numE(answer)} ship${es(answer)}`], [`Từ ${num(xs)} ô X.`, `Made of ${numE(xs)} X cell${es(xs)}.`], { k: -1, all: 1 });
    push(1, ["Loang từng tàu rồi đánh dấu?", "Flood each ship and mark it?"], ["Đúng, như bài đếm đảo, nhưng phải có <b>bảng đánh dấu</b> hoặc sửa bàn cờ. Ở đây tàu luôn thẳng và không chạm nhau, nên có cách gọn hơn.", "That works, as with counting islands, but it needs <b>a table of marks</b> or a changed board. Ships here are straight and never touch, so there is a neater way."], { k: -1 });
    push(2, ["Mỗi tàu có đúng một cái đầu", "Every ship has exactly one head"], ["Đầu là ô <b>trên cùng, trái nhất</b>: phía trên và bên trái đều không phải X. Ô khác của tàu thì luôn có bạn ở <b>trên (↑)</b> hoặc <b>bên trái (←)</b>.", "The head is the <b>top left</b> cell: no X above it, no X to its left. Any other cell of the ship has a companion <b>above (↑)</b> or <b>to the left (←)</b>."], { k: -1, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.hd.length ? [`Hàng ${t.i}: thêm ${t.hd.length} đầu tàu, tổng ${t.tot}`, `Row ${t.i}: ${t.hd.length} new head${es(t.hd.length)}, ${t.tot} in total`] : [`Hàng ${t.i}: không có đầu tàu nào`, `Row ${t.i}: no heads`], t.hd.length ? [`Đầu tàu ở cột ${t.hd.join(", ")}.${t.fol ? ` ${t.fol} ô X khác là thân của tàu đã đếm.` : ""}`, `Head${es(t.hd.length)} in column${es(t.hd.length)} ${t.hd.join(", ")}.${t.fol ? ` ${t.fol} other X cell${es(t.fol)} belong${t.fol === 1 ? "s" : ""} to ships already counted.` : ""}`] : [t.fol ? "Các ô X ở đây đều là thân của tàu đã đếm." : "Cả hàng là nước.", t.fol ? "All X cells here belong to ships already counted." : "The whole row is water."], { k: t.i, tot: t.tot, lines: t.hd.length ? (t.fol ? [1, 2, 3] : [1, 3]) : [1, 2] })); else push(2, ["Quét cả bàn cờ", "Scan the whole board"], [`${num(m)} × ${num(n)} ô.`, `${numE(m)} × ${numE(n)} cells.`], { k: -1, lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> tàu.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> ship${es(answer)}.`], ["Một lượt quét: <b>O(m · n)</b>, thêm <b>O(1)</b> bộ nhớ.", "One scan: <b>O(m · n)</b>, with <b>O(1)</b> extra memory."], ["Muốn đếm nhóm: chọn cho mỗi nhóm <b>một đại diện duy nhất</b> rồi đếm đại diện.", "To count groups, give each one <b>a single representative</b> and count those."], { k: m, all: 1 });
    return { answer, steps, M: sm ? M : [], H, sm, m, n, as: num(answer), answer };
  },

  draw(st, g, { M, H, sm, m, n, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bàn cờ quá lớn để vẽ)", "(board too large to draw)"]); else { const c = Math.min(46, (W - 34) / n), x0 = (W + 20 - n * c) / 2, y0 = y + 22; for (let j = 0; j < n; j++) g.text("cj" + j, x0 + (j + 0.5) * c, y0 - 11, String(j), { size: 12, c: "soft" }); M.forEach((w, i) => { const yy = y0 + (i + 0.5) * c, cur = st.k === i && !st.all; g.text("ri" + i, x0 - 12, yy, String(i), { size: 12, c: cur ? "g1" : "soft", bold: cur }); w.forEach((v, j) => { const x = x0 + (j + 0.5) * c, X = v === "X", seen = st.all || i <= st.k, h = H[i][j]; g.box("c" + i + "_" + j, x, yy, c - 3, c - 3, { t: !X ? "" : !seen ? "X" : h === 1 ? "★" : h === 2 ? "↑" : "←", size: Math.min(20, c * 0.45), bold: true, r: 5, c: !X ? "line" : !seen ? "g0" : h === 1 ? "g2" : "g3", fill: !X ? "pane" : seen && h === 1 ? "solid" : "tint", on: X && cur }); }); }); y = y0 + m * c + 8; note("lg", ["★ đầu tàu, ↑ ← thân tàu đã đếm", "★ head, ↑ ← body of a counted ship"], { size: 13 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
