const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1605, Find Valid Matrix Given Row and Column Sums. Put as much as possible into the current cell: the smaller of what its row and its column still need. That finishes a row or a column, so step down or right and never look back. Viewers play, pause, step or scrub, switch language, change speed and try random row and column sums.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 9], [3, 8, 5, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 8], [4, 7]] },
    ex1: { name: ["Có tổng bằng 0", "Some sums are 0"], input: [[0, 4, 0], [2, 0, 2]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const R = r(1, 4), C = r(1, 4), M = arr(R, () => arr(C, () => r(0, 6))); return [M.map((q) => q.reduce((a, b) => a + b, 0)), arr(C, () => 0).map((_, j) => M.reduce((a, q) => a + q[j], 0))];
  },
  code: [
    ["i = j = 0,     mọi ô = 0", "i = j = 0,     all cells = 0"],
    ["lặp khi còn hàng i và cột j:", "while row i and column j remain:"],
    ["    v = min(hàng i còn thiếu,     cột j còn thiếu)", "    v = min(what row i needs,     what column j needs)"],
    ["    ô (i, j) = v,     trừ v khỏi cả hai", "    cell (i, j) = v,     subtract v from both"],
    ["    hàng i đủ → i + 1,     ngược lại → j + 1", "    row i done → i + 1,     otherwise → j + 1"],
    ["trả về bảng", "return the grid"],
  ],

  record([RS, CS]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = RS.length, C = CS.length, a = RS.slice(), b = CS.slice(), answer = RS.map(() => Array(C).fill(0)), T = [], sm = R <= 5 && C <= 6 && Math.max(...RS, ...CS) <= 999; let i = 0, j = 0; while (i < R && j < C) { const v = Math.min(a[i], b[j]), pa = a[i], pb = b[j]; answer[i][j] = v; a[i] -= v; b[j] -= v; const dn = a[i] === 0; if (sm) T.push({ i, j, v, pa, pb, dn, a: a.slice(), b: b.slice() }); if (dn) i++; else j++; } if (answer.some((q, x) => q.reduce((s, v) => s + v, 0) !== RS[x]) || CS.some((s, y) => answer.reduce((t, q) => t + q[y], 0) !== s)) throw new Error("bad sums");
    push(0, ["Dựng bảng từ các tổng", "Rebuild a grid from its sums"], ["Biết tổng từng <b>hàng</b> (bên phải) và từng <b>cột</b> (bên dưới). Điền số không âm vào các ô cho khớp. Đáp án nào đúng cũng được.", "You know each <b>row</b> sum (right) and each <b>column</b> sum (below). Fill in numbers ≥ 0 that match. Any valid grid is fine."], { k: 0, a: sm ? RS : [], b: sm ? CS : [] });
    push(0, ["Một bảng khớp mọi tổng", "One grid that matches"], [`${num(R)} hàng và ${num(C)} cột đều đúng.`, `All ${numE(R)} row${es(R)} and ${numE(C)} column${es(C)} are right.`], { k: T.length, a: sm ? RS : [], b: sm ? CS : [], all: true });
    push(1, ["Điền thử rồi quay lui?", "Guess, then backtrack?"], ["Mỗi ô có thể là hàng triệu giá trị khác nhau. Thử mò thì <b>không bao giờ xong</b>.", "Each cell could take millions of values. Guessing <b>never ends</b>."], { k: 0, a: sm ? RS : [], b: sm ? CS : [] });
    push(2, ["Đặt nhiều nhất có thể", "Put in as much as possible"], ["Ô đang xét nhận <b>min(hàng còn thiếu, cột còn thiếu)</b>. Sau đó hàng hoặc cột <b>đã đủ</b>, bỏ nó đi. Tổng còn thiếu hai bên luôn bằng nhau nên không bao giờ kẹt.", "The cell takes <b>min(row's need, column's need)</b>. Then the row or column <b>is done</b>, so drop it. Both sides always need the same total, so we never get stuck."], { k: 0, a: sm ? RS : [], b: sm ? CS : [], lines: [0] });
    if (sm) T.forEach((t, q) => push(2, [`min(${t.pa}, ${t.pb}) = ${t.v}`, `min(${t.pa}, ${t.pb}) = ${t.v}`], t.dn ? [`Hàng ${t.i} đã đủ, <b>xuống</b> hàng dưới.`, `Row ${t.i} is done, so go <b>down</b>.`] : [`Cột ${t.j} đã đủ, <b>sang phải</b>. Hàng ${t.i} còn thiếu ${t.a[t.i]}.`, `Column ${t.j} is done, so go <b>right</b>. Row ${t.i} still needs ${t.a[t.i]}.`], { k: q + 1, a: t.a, b: t.b, i: t.i, j: t.j, dn: t.dn, lines: [1, 2, 3, 4] })); else push(2, ["Đi từ góc trên trái", "Walk from the top left"], [`Nhiều nhất ${num(R + C - 1)} ô phải điền.`, `At most ${numE(R + C - 1)} cells to fill.`], { k: 0, a: [], b: [], lines: [1, 2, 3, 4] });
    end(["Mọi tổng hàng và cột <b>đều khớp</b>.", "Every row and column sum <b>matches</b>."], ["Đi nhiều nhất hàng + cột bước, tạo bảng <b>O(hàng × cột)</b>.", "At most rows + columns steps; making the grid takes <b>O(rows × columns)</b>."], ["Chia hàng từ nơi cung tới nơi cần? <b>Dồn tối đa</b> mỗi lần để xong hẳn một bên.", "Sending supply to demand? <b>Send the maximum</b> each time so one side is finished."], { k: T.length, a: sm ? RS : [], b: sm ? CS : [], all: true, lines: [5] });
    return { answer, steps, R, C, M: sm ? answer : [], O: T.map((t) => [t.i, t.j]), sm, answer };
  },

  draw(st, g, { R, C, M, O, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(52, (W - 14) / (C + 1.2)), h = Math.min(40, 220 / (R + 1)), x0 = (W - u * (C + 1.2)) / 2, X = (j) => x0 + (j + 0.5) * u, Xr = x0 + (C + 0.7) * u, y0 = y + 6, Yv = (i) => y0 + (i + 0.5) * h, Yb = y0 + (R + 0.7) * h, done = O.slice(0, st.k); for (let i = 0; i < R; i++) { for (let j = 0; j < C; j++) { const f = done.some((q) => q[0] === i && q[1] === j), now = st.i === i && st.j === j, z = st.all && !f, clo = !st.all && !f && (st.k > 0 && (st.a[i] === 0 || st.b[j] === 0)); g.box(`c${i}_${j}`, X(j), Yv(i), u - 5, h - 5, { t: f || z || clo ? String(M[i][j]) : "", size: 17, bold: f, r: 6, c: now ? "g2" : f ? "g0" : "line", fill: now ? "solid" : f ? "tint" : "pane", dim: z || clo, on: now }); } const zr = !st.all && st.a[i] === 0; g.box("r" + i, Xr, Yv(i), u - 5, h - 5, { t: String(st.a[i]), size: 16, bold: true, r: 6, c: st.i === i ? "g1" : zr ? "g2" : "g3", fill: "tint", dash: true, dim: zr && st.i !== i, on: st.i === i }); } for (let j = 0; j < C; j++) { const zc = !st.all && st.b[j] === 0; g.box("s" + j, X(j), Yb, u - 5, h - 5, { t: String(st.b[j]), size: 16, bold: true, r: 6, c: st.j === j ? "g1" : zc ? "g2" : "g3", fill: "tint", dash: true, dim: zc && st.j !== j, on: st.j === j }); } y = Yb + h / 2 + 4; note("lg", st.part === 2 ? ["viền đứt: còn thiếu bao nhiêu", "dashed: how much is still needed"] : ["viền đứt: tổng phải đạt", "dashed: the sums to reach"], { size: 14 }); }
    if (st.done) ans(["khớp mọi tổng", "all sums match"]);
    g.text("floor", 0, y, "");
  },
};
