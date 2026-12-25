const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 515, Find Largest Value in Each Tree Row. Hold one whole row of the tree in your hands. One look over it gives the largest value and also collects all the children, and those are exactly the next row. Viewers play, pause, step or scrub, switch language, change speed and try random small binary trees with values from -9 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 6, 1, null, 7, null, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 5, 3, null, 9]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-5, -9, -3, null, -7, -4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), P = [null]; const ch = [[0, 0]]; for (let i = 1; i < n; i++) { let p, s; do { p = r(0, i - 1); s = r(0, 1); } while (ch[p][s]); ch[p][s] = i; ch.push([0, 0]); } const o = [], q = [0]; while (q.length) { const v = q.shift(); if (v === null) { o.push(null); continue; } o.push(r(-9, 9)); q.push(ch[v][0] || null, ch[v][1] || null); } while (o.at(-1) === null) o.pop(); return [o];
  },
  code: [
    ["hàng = [gốc] nếu cây không rỗng", "row = [root] if the tree is not empty"],
    ["khi hàng còn nút:", "while the row has nodes:"],
    ["    ghi số lớn nhất trong hàng", "    write down the largest value in the row"],
    ["    hàng = mọi con của các nút trong hàng, từ trái sang", "    row = all children of its nodes, left to right"],
    ["trả về các số đã ghi", "return what was written"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const none = !L.length; if (none) L = [0]; const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; } const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = N[n - 1].d + 1, R = Array.from({ length: D }, () => []); N.forEach((t, i) => R[t.d].push(i)); const mx = R.map((q) => q.reduce((a, b) => (N[b].v > N[a].v ? b : a), q[0])), answer = none ? [] : mx.map((i) => N[i].v), sm = !none && n <= 12 && D <= 6, neg = mx.some((i) => N[i].v < 0), wd = Math.max(...R.map((q) => q.length));
    push(0, ["Số lớn nhất ở mỗi tầng", "The largest value in every row"], ["Tầng 0 là gốc, tầng dưới là các con của nó, và cứ thế. Trả về <b>số lớn nhất của từng tầng</b>, từ trên xuống.", "Row 0 is the root, the next row its children, and so on. Return <b>the largest value of each row</b>, from the top down."], { d: 0 });
    push(0, none ? ["Cây rỗng: danh sách rỗng", "Empty tree: an empty list"] : [`${num(D)} tầng, ${num(D)} số`, `${numE(D)} row${es(D)}, ${numE(D)} number${es(D)}`], none ? ["Không có tầng nào.", "There are no rows."] : [answer.length <= 8 ? `<b>[${answer.map(num).join(", ")}]</b>` : "Mỗi tầng một số.", answer.length <= 8 ? `<b>[${answer.map(numE).join(", ")}]</b>` : "One number per row."], { d: D, all: 1 });
    push(1, ["Quét cả cây một lần cho mỗi tầng?", "Scan the whole tree once per row?"], [`${num(D)} lần quét ${num(n)} nút; cây cao như một sợi dây thì thành O(n²). Và nhớ: đừng bắt đầu số lớn nhất từ 0${neg && !none ? ", vì ở đây <b>có tầng toàn số âm</b>" : ", vì có thể có <b>tầng toàn số âm</b>"}.`, `That is ${numE(D)} scan${es(D)} of ${numE(n)} node${es(n)}; a tree like a long string makes it O(n²). And never start the maximum at 0${neg && !none ? ": <b>a row here is all negative</b>" : ": <b>a row may be all negative</b>"}.`], { d: 0 });
    push(2, ["Cầm cả một tầng trong tay", "Hold one whole row"], ["Bắt đầu với tầng chỉ có gốc. Từ một tầng, gom con của mọi nút là có <b>đúng tầng kế tiếp</b>.", "Start with the row that is just the root. From a row, collecting the children of all its nodes gives <b>exactly the next row</b>."], { d: 0, nx: 0, lines: [0] });
    if (sm) R.forEach((q, d) => push(2, [`Tầng ${d}: lớn nhất là ${num(N[mx[d]].v)}`, `Row ${d}: the largest is ${numE(N[mx[d]].v)}`], d + 1 < D ? [`Cùng lúc gom được <b>${R[d + 1].length}</b> con cho tầng ${d + 1}.`, `On the same pass collect <b>${R[d + 1].length}</b> child${R[d + 1].length === 1 ? "" : "ren"} for row ${d + 1}.`] : ["Không nút nào có con: <b>hết tầng</b>.", "No node has children: <b>no more rows</b>."], { d: d + 1, cur: d, lines: d + 1 < D ? [1, 2, 3] : [1, 2, 3, 4] })); else push(2, ["Làm từng tầng", "Go row by row"], [none ? "Không có tầng nào để làm." : `${num(D)} tầng.`, none ? "There is no row to handle." : `${numE(D)} rows.`], { d: D, lines: [1, 2, 3] });
    end([`<b>[${answer.length <= 12 ? answer.map(num).join(", ") : num(answer.length) + " số"}]</b>`, `<b>[${answer.length <= 12 ? answer.map(numE).join(", ") : numE(answer.length) + " numbers"}]</b>`], [`Mỗi nút xem một lần: <b>O(n)</b>. Chỉ giữ một tầng, rộng nhất ${num(none ? 0 : wd)} nút.`, `Each node is seen once: <b>O(n)</b>. Only one row is kept, at most ${numE(none ? 0 : wd)} node${es(none ? 0 : wd)} here.`], ["Thấy chữ <b>“mỗi tầng”</b> thì duyệt theo tầng, cầm cả tầng một lúc.", "When a task says <b>“each row”</b>, walk the tree row by row, one whole row at a time."], { d: D, all: 1 });
    return { answer, steps, N: sm ? N : [], rk, mx, n, D, sm, none, rs: sm ? answer.join(", ").replace(/-/g, "−") : "", answer };
  },

  draw(st, g, { N, rk, mx, n, D, sm, none, rs }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", none ? ["(không có nút nào)", "(no nodes)"] : ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const TW = W - 62, cw = Math.min(50, (TW - 6) / n), X = (k) => 4 + TW / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 20, Y = (d) => y0 + d * 56, mxx = W - 27; g.text("hd", mxx, y + 6, g.t(["lớn nhất", "largest"]), { size: 12.5, c: "soft" }); for (let d = 0; d < D; d++) { const on = d === st.cur; g.box("bd" + d, 2 + TW / 2, Y(d), TW - 2, 46, { t: "", r: 10, c: on ? "g1" : "line", fill: on ? "tint" : "none", layer: 0 }); } N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: "soft", w: 1.7 }); }); N.forEach((t, i) => { const m = mx[t.d] === i, see = t.d < st.d, nx = st.cur != null ? t.d === st.cur + 1 : st.nx === t.d; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: mi(t.v), size: Math.max(11, Math.min(16, ((2 * r - 6) / mi(t.v).length) * 1.6)), bold: true, r, c: m && see ? "g2" : nx ? "g3" : "g0", fill: m && see ? "solid" : "tint", on: nx }); }); for (let d = 0; d < D; d++) { const see = d < st.d; g.box("m" + d, mxx, Y(d), 44, 32, { t: see ? mi(N[mx[d]].v) : "", size: 16, bold: true, r: 7, c: see ? "g2" : "line", fill: see ? "tint" : "none", on: d === st.cur }); } y = Y(D - 1) + 34; note("lg", st.cur != null || st.nx != null ? ["tím: tầng kế tiếp", "purple: the next row"] : [" ", " "], { size: 13, c: "g3" }); }
    if (st.done) ans(none ? ["[ ]", "[ ]"] : [`[${rs}]`, `[${rs}]`]);
    g.text("floor", 0, y, "");
  },
};
