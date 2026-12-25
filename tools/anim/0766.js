const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 766, Toeplitz Matrix. Every diagonal is constant exactly when each cell equals its upper left neighbour. Viewers play, pause, step or scrub, switch language, change speed and try random tables. It reads like a matrix diagonal visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]] },
    no: { name: ["Lệch một ô", "One wrong cell"], input: [[[1, 2, 3], [4, 1, 2], [5, 4, 9]]] },
    row: { name: ["Một hàng", "A single row"], input: [[[1, 2, 3, 4, 5]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 2 + f(3), n = 2 + f(3), d = Array.from({ length: m + n }, () => f(10)), a = Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => d[c - r + m])); if (f(2)) a[1 + f(m - 1)][1 + f(n - 1)] = f(10); return [a]; },
  code: [
    "for r in range(1, len(matrix)):",
    "    for c in range(1, len(matrix[0])):",
    "        if matrix[r][c] != matrix[r - 1][c - 1]:",
    "            return False",
    "return True",
  ],

  record([a]) {
    const m = a.length, n = a[0].length, steps = [], links = [];
    // Reference answer: collect every diagonal and look for two different values.
    const D = {};
    a.forEach((row, r) => row.forEach((v, c) => { (D[c - r] ??= new Set()).add(v); }));
    const plain = Object.values(D).every((s) => s.size === 1), count = m + n - 1;
    let answer = true, bad, looks = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, links: links.map((l) => [...l]), ...extra });

    push(0, ["Mỗi đường chéo chỉ có một giá trị?", "Does each diagonal hold one value?"], ["Xét các đường chéo đi từ <b>trên trái xuống dưới phải</b>. Mọi ô trên cùng một đường phải bằng nhau.", "Take the diagonals from <b>upper left to lower right</b>. All cells on one diagonal must be equal."], { tone: true });
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? [`${count} đường chéo, đường nào cũng đều.`, `${count} diagonal${count === 1 ? "" : "s"}, all even.`] : ["Có đường chéo chứa hai giá trị khác nhau.", "Some diagonal holds two different values."], { tone: true });
    push(1, ["Đi dọc từng đường chéo?", "Walk along each diagonal?"], [`Được, nhưng phải tính điểm đầu của <b>${count} đường chéo</b>, rất dễ sai chỉ số.`, `It works, but finding where <b>${count} diagonal${count === 1 ? " starts" : "s start"}</b> invites index mistakes.`], { tone: true });
    push(1, ["Mỗi ô so với ô chéo trên trái", "Compare each cell with its upper left"], ["Nếu ô nào cũng <b>bằng ô ngay trên trái nó</b> thì cả đường chéo bằng nhau, như chuyền tay.", "If every cell <b>equals its upper-left neighbour</b>, the whole diagonal is equal, passed from hand to hand."]);

    push(2, ["Hàng đầu và cột đầu được miễn", "The first row and column are free"], ["Chúng không có ô nào ở trên trái.", "They have no upper-left neighbour."], { free: true, lines: [0, 1] });
    for (let r = 1; r < m && answer && n > 1; r++) {
      const from = links.length;
      for (let c = 1; c < n; c++) { looks++; if (a[r][c] !== a[r - 1][c - 1]) { bad = [r, c]; answer = false; break; } links.push([r, c]); }
      const fine = links.length - from;
      push(2, answer ? [`Hàng ${r}: khớp hết`, `Row ${r}: all equal`] : [`Hàng ${r}: có ô lệch`, `Row ${r}: a wrong cell`], answer ? [`${fine} ô đều bằng ô chéo trên trái.`, `${fine === 1 ? "The cell equals its" : `All ${fine} cells equal their`} upper-left neighbour${fine === 1 ? "" : "s"}.`] : [`Ô (${r}, ${bad[1]}) là <b>${a[r][bad[1]]}</b>, ô trên trái là <b>${a[r - 1][bad[1] - 1]}</b>. Dừng ngay.`, `Cell (${r}, ${bad[1]}) is <b>${a[r][bad[1]]}</b>, its upper left is <b>${a[r - 1][bad[1] - 1]}</b>. Stop at once.`], { row: r, bad, lines: answer ? [0, 1, 2] : [0, 1, 2, 3] });
    }
    if (answer !== plain) throw new Error("recorded run differs from collecting the diagonals");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { bad, lines: [answer ? 4 : 3] });
    push(3, ["Chi phí", "Cost"], [`Ở đây so ${looks} lần. Thời gian <b>O(m · n)</b>, bộ nhớ <b>O(1)</b>.`, `Here ${looks} comparison${looks === 1 ? "" : "s"}. <b>O(m · n)</b> time, <b>O(1)</b> memory.`], { bad });
    push(3, ["Điều nên nhớ", "What to remember"], ["Điều kiện cho cả đường thường quy về <b>điều kiện giữa hai ô cạnh nhau</b>. Và chỉ cần giữ <b>hàng ngay trước</b> nếu bảng quá lớn.", "A rule for a whole line often becomes <b>a rule between two neighbours</b>. And if the table is huge, <b>the previous row</b> is all you keep."], { bad });
    return { a, answer, steps };
  },

  draw(st, g, { a }) {
    const { W } = g, m = a.length, n = a[0].length, p = Math.min(78, (W - 12) / Math.max(n, 3), 360 / Math.max(m, 3)), s = p - Math.min(16, p * .24), X = (c) => W / 2 + (c - (n - 1) / 2) * p, Y = (r) => 8 + (r + .5) * p, tones = ["g0", "g1", "g2", "g3", "g4"];
    a.forEach((row, r) => row.forEach((v, c) => {
      const linked = st.links.some(([y, x]) => y === r && x === c || y - 1 === r && x - 1 === c), wrong = st.bad && (st.bad[0] === r && st.bad[1] === c || st.bad[0] - 1 === r && st.bad[1] - 1 === c), free = st.free && (!r || !c), t = String(v), now = st.row === r && c > 0 && (!st.bad || c <= st.bad[1]);
      g.box(`c${r}_${c}`, X(c), Y(r), s, s, { t, size: Math.min(24, s * .46, (s - 5) / t.length * 1.7), c: wrong ? "red" : st.tone ? tones[(c - r + 50) % 5] : linked ? "g2" : free ? "g1" : "g0", fill: wrong || st.tone || linked || free ? "tint" : "pane", on: wrong || now });
    }));
    st.links.forEach(([r, c]) => g.line(`l${r}_${c}`, X(c - 1) + s / 2 - 3, Y(r - 1) + s / 2 - 3, X(c) - s / 2 + 3, Y(r) - s / 2 + 3, { c: "g2", w: 4, layer: 2 }));
    if (st.bad) { const [r, c] = st.bad; g.line("bad", X(c - 1) + s / 2 - 3, Y(r - 1) + s / 2 - 3, X(c) - s / 2 + 3, Y(r) - s / 2 + 3, { c: "red", w: 4, layer: 2 }); }
    g.text("floor", 0, 8 + m * p + 8, "");
  },
};
