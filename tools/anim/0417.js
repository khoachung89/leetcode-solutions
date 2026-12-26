const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 417, Pacific Atlantic Water Flow. Many cells ask about only two seas, so turn the water round. Climb from each shore to cells that are as high or higher, once per sea, and keep the cells reached both times. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 3 to 5 rows and 3 to 6 columns with heights 1 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1, 2, 4, 2], [2, 5, 3, 6, 1], [4, 6, 7, 2, 3], [1, 3, 2, 5, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]] },
    ex1: { name: ["Hố ở giữa", "A pit in the middle"], input: [[[3, 3, 3], [3, 1, 3], [3, 3, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 5), n = r(3, 6); return [arr(m, () => arr(n, () => r(1, 9)))];
  },
  code: [
    ["leo(các ô ven một biển):", "climb(the cells along one shore):"],
    ["    đánh dấu chúng, rồi loang:", "    mark them, then spread:"],
    ["        sang ô kề CAO HƠN HOẶC BẰNG, chưa đánh dấu", "        to neighbours that are AS HIGH OR HIGHER and unmarked"],
    ["T = leo(cạnh trên và cạnh trái)", "P = climb(top and left edges)"],
    ["Đ = leo(cạnh dưới và cạnh phải)", "A = climb(bottom and right edges)"],
    ["trả về các ô có trong cả T và Đ", "return the cells in both P and A"],
  ],

  record([H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = H.length, n = H[0].length, sm = m <= 6 && n <= 7, cl = (st) => { const d = H.map((w) => w.map(() => -1)), q = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (st(i, j)) { d[i][j] = 0; q.push([i, j]); } for (let h = 0; h < q.length; h++) { const [a, b] = q[h]; for (const [x, z] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (x >= 0 && z >= 0 && x < m && z < n && d[x][z] < 0 && H[x][z] >= H[a][b]) { d[x][z] = d[a][b] + 1; q.push([x, z]); } } return d; }, P = cl((i, j) => !i || !j), A = cl((i, j) => i === m - 1 || j === n - 1), answer = [], mxd = (d) => Math.max(...d.flat()), cn = (d, k) => d.flat().filter((x) => x === k).length, tt = (d) => d.flat().filter((x) => x >= 0).length; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (P[i][j] >= 0 && A[i][j] >= 0) answer.push([i, j]); const dp = mxd(P), da = mxd(A), K = answer.length;
    push(0, ["Từ ô nào nước chảy ra được cả hai biển?", "From which cells does water reach both seas?"], ["Nước chảy sang ô kề <b>thấp hơn hoặc bằng</b>. Biển T (Thái Bình Dương) ở cạnh trên và trái, biển Đ (Đại Tây Dương) ở cạnh dưới và phải.", "Water flows to a neighbour that is <b>lower or equal</b>. Sea P (Pacific) lies along the top and left, sea A (Atlantic) along the bottom and right."], { p: -1, a: -1 });
    push(0, [`${num(K)} ô`, `${numE(K)} cell${es(K)}`], ["Những ô màu lục.", "The green cells."], { p: 99, a: 99, both: 1, only: 1 });
    push(1, ["Từ mỗi ô thả nước chảy xuống?", "Let water run down from every cell?"], [`Phải tìm đường ${num(m * n)} lần, lần nào cũng có thể đi qua gần hết lưới. Lưới 200 × 200 thì tới <b>1,6 tỉ</b> bước.`, `That is ${numE(m * n)} searches, each possibly crossing most of the grid. For 200 × 200 it can take <b>1.6 billion</b> steps.`], { p: -1, a: -1 });
    push(2, ["Đi ngược: từ bờ biển leo lên", "Go backwards: climb from the shore"], [`Có ${num(m * n)} ô hỏi nhưng chỉ có <b>hai biển</b>. Vậy xuất phát từ biển, bước sang ô <b>cao hơn hoặc bằng</b>. Leo tới được ô nào thì nước ở đó chảy về được.`, `${numE(m * n)} cells ask, but there are only <b>two seas</b>. So start at the sea and step to cells that are <b>as high or higher</b>. Water can flow back from every cell reached.`], { p: -1, a: -1, lines: [0, 1, 2] });
    if (sm) { for (let d = 0; d <= dp; d++) push(2, d ? [`Từ biển T leo thêm ${num(cn(P, d))} ô`, `From sea P climb to ${numE(cn(P, d))} more`] : ["Các ô ven biển T", "The cells along sea P"], d ? [d === dp ? "Quanh đó không còn ô nào cao hơn hoặc bằng để leo tiếp." : "Ô kề cao hơn hoặc bằng thì leo được.", d === dp ? "No unmarked neighbour is as high or higher." : "A neighbour that is as high or higher can be climbed."] : ["Cạnh trên và cạnh trái chạm nước sẵn.", "The top and left edges touch the water already."], { p: d, a: -1, w: d, sea: 0, lines: d ? [2, 3] : [1, 3] }); for (let d = 0; d <= da; d++) push(2, d ? [`Từ biển Đ leo thêm ${num(cn(A, d))} ô`, `From sea A climb to ${numE(cn(A, d))} more`] : ["Các ô ven biển Đ", "The cells along sea A"], d ? [d === da ? "Quanh đó không còn ô nào cao hơn hoặc bằng để leo tiếp." : "Ô kề cao hơn hoặc bằng thì leo được.", d === da ? "No unmarked neighbour is as high or higher." : "A neighbour that is as high or higher can be climbed."] : ["Làm lại y như vậy từ cạnh dưới và cạnh phải.", "Do the same again from the bottom and right edges."], { p: 99, a: d, w: d, sea: 1, lines: d ? [2, 4] : [1, 4] }); } else push(2, ["Leo từ mỗi biển một lượt", "Climb once from each sea"], [`Biển T tới ${num(tt(P))} ô, biển Đ tới ${num(tt(A))} ô.`, `Sea P reaches ${numE(tt(P))} cells, sea A ${numE(tt(A))}.`], { p: -1, a: -1, lines: [1, 2, 3, 4] });
    push(2, ["Lấy các ô có cả hai dấu", "Keep the cells with both marks"], [`Có ${num(K)} ô mang cả dấu T lẫn dấu Đ.`, `${numE(K)} cell${es(K)} carr${K === 1 ? "ies" : "y"} both a P and an A.`], { p: 99, a: 99, both: 1, lines: [5] });
    end([`<b>${num(K)}</b> ô chảy ra được cả hai biển.`, `<b>${numE(K)}</b> cell${es(K)} reach${K === 1 ? "es" : ""} both seas.`], ["Mỗi biển thăm mỗi ô nhiều nhất một lần: <b>O(m · n)</b>.", "Each sea visits a cell at most once: <b>O(m · n)</b>."], ["Nhiều nơi xuất phát mà ít đích: <b>đi ngược từ đích</b>.", "Many starting points but few targets: <b>search backwards from the targets</b>."], { p: 99, a: 99, both: 1 });
    return { answer, steps, H: sm ? H : [], P: sm ? P : [], A: sm ? A : [], sm, m, n, K, answer };
  },

  draw(st, g, { H, P, A, sm, m, n, K }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const c = Math.min(50, (W - 48) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 30, x1 = x0 + n * c, y1 = y0 + m * c; g.line("s1", x0 - 7, y0 - 7, x1, y0 - 7, { c: "g0", w: 7 }); g.line("s2", x0 - 7, y0 - 7, x0 - 7, y1, { c: "g0", w: 7 }); g.line("s3", x0, y1 + 7, x1 + 7, y1 + 7, { c: "g1", w: 7 }); g.line("s4", x1 + 7, y0, x1 + 7, y1 + 7, { c: "g1", w: 7 }); g.text("t1", x0 + 6, y0 - 21, g.t(["biển T", "sea P"]), { size: 13, bold: true, c: "g0", a: "start" }); g.text("t2", x1 - 6, y1 + 23, g.t(["biển Đ", "sea A"]), { size: 13, bold: true, c: "g1", a: "end" }); H.forEach((w, i) => w.forEach((v, j) => { const x = x0 + (j + 0.5) * c, yy = y0 + (i + 0.5) * c, p = P[i][j] >= 0 && P[i][j] <= st.p, a = A[i][j] >= 0 && A[i][j] <= st.a, nw = !st.both && st.sea != null && (st.sea ? A : P)[i][j] === st.w, b = st.both && p && a, only = st.sea ? a : p; g.box("c" + i + "_" + j, x, yy, c - 3, c - 3, { t: String(v), size: 17, bold: true, r: 5, c: b ? "g2" : st.both ? "soft" : st.sea === 1 ? (a ? "g1" : "soft") : p ? "g0" : "soft", fill: b ? "solid" : st.both || !only ? "none" : nw ? "solid" : "tint" }); if (!st.only && !b) { if (p) g.text("mp" + i + "_" + j, x - c / 2 + 10, yy - c / 2 + 11, g.t(["T", "P"]), { size: 11, bold: true, c: nw && !st.sea ? "pane" : "g0" }); if (a) g.text("ma" + i + "_" + j, x + c / 2 - 10, yy + c / 2 - 10, g.t(["Đ", "A"]), { size: 11, bold: true, c: nw && st.sea ? "pane" : "g1" }); } })); y = y1 + 38; }
    if (st.done) ans([`${K} ô`, `${K} cell${K === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
