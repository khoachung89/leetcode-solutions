const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1253, Reconstruct a 2-Row Binary Matrix. Columns with sum 0 or 2 leave no choice, so settle them first. Columns with sum 1 are interchangeable: give the upper row what it still needs, the rest go below. Viewers play, pause, step or scrub, switch language, change speed and try random small rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 2, [1, 1, 0, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 5, [2, 1, 2, 0, 1, 0, 1, 2, 0, 1]] },
    ex1: { name: ["Không có cách nào", "No matrix"], input: [2, 3, [2, 2, 1, 1]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const c = arr(r(1, 9), () => r(0, 2)), t = c.filter((x) => x === 2).length, o = c.filter((x) => x === 1).length, u = r(0, o); return r(0, 4) ? [t + u, t + o - u, c] : [r(0, c.length), r(0, c.length), c];
  },
  code: [
    ["hai = số cột có tổng 2", "twos = how many columns have sum 2"],
    ["trên = upper − hai,     dưới = lower − hai          (mỗi hàng còn thiếu mấy số 1)", "up = upper − twos,     low = lower − twos          (ones each row still needs)"],
    ["trên < 0,     hoặc dưới < 0,     hoặc trên + dưới ≠ số cột tổng 1:     trả về []", "up < 0,     or low < 0,     or up + low ≠ columns with sum 1:     return []"],
    ["cột tổng 2:     điền 1 / 1", "column with sum 2:     fill 1 / 1"],
    ["cột tổng 0:     điền 0 / 0", "column with sum 0:     fill 0 / 0"],
    ["cột tổng 1:     nếu trên > 0 thì điền 1 / 0,     trên giảm 1;     nếu không thì 0 / 1", "column with sum 1:     if up > 0 fill 1 / 0,     up goes down by 1;     else 0 / 1"],
  ],

  record([U, L, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = C.length, t = C.filter((x) => x === 2).length, o = C.filter((x) => x === 1).length, u0 = U - t, l0 = L - t, bad = u0 < 0 || l0 < 0 || u0 + l0 !== o, M = [Array(n).fill(0), Array(n).fill(0)], T = []; let u = u0, l = l0; if (!bad) C.forEach((c, j) => { if (c === 2) M[0][j] = M[1][j] = 1; else if (c === 1) { if (u > 0) { M[0][j] = 1; u--; } else { M[1][j] = 1; l--; } T.push({ j, up: M[0][j], u, l }); } }); const answer = bad ? [] : M; if (!bad && (M[0].reduce((a, b) => a + b, 0) !== U || M[1].reduce((a, b) => a + b, 0) !== L)) throw new Error("sum"); const sm = n <= 10; let a = U, b = L, gw = -1; for (let j = 0; j < n && gw < 0; j++) { if (C[j] === 2) { if (!a || !b) gw = j; a--; b--; } else if (C[j] === 1) { if (a > 0) a--; else if (b > 0) b--; else gw = j; } }
    push(0, ["Dựng lại hai hàng chỉ gồm 0 và 1", "Rebuild two rows of 0s and 1s"], [`Hàng trên có tổng <b>${num(U)}</b>, hàng dưới có tổng <b>${num(L)}</b>, và biết tổng của từng cột.`, `The upper row sums to <b>${numE(U)}</b>, the lower to <b>${numE(L)}</b>, and each column's sum is known.`], { p: 0 });
    push(0, bad ? ["Không có ma trận nào hợp lệ", "No matrix fits"] : ["Một cách điền đúng", "One valid way"], bad ? ["Trả về danh sách rỗng.", "Return an empty list."] : ["Có thể có nhiều cách, trả về cách nào cũng được.", "There may be several; any of them will do."], { p: bad ? 0 : 3, k: n });
    push(1, ["Đi từ trái sang, cứ ưu tiên hàng trên?", "Left to right, upper row first?"], !bad && gw >= 0 ? [`Hỏng ở cột ${gw}: tổng 2 cần 1 ở <b>cả hai hàng</b>, mà hàng trên đã dùng hết phần của mình cho các cột trước.`, `It fails at column ${gw}: sum 2 needs a 1 in <b>both rows</b>, but the upper row spent its share on earlier columns.`] : ["Nguy hiểm: cột tổng 2 ở phía sau cần 1 ở <b>cả hai hàng</b>, có thể không còn phần.", "Risky: a later column with sum 2 needs a 1 in <b>both rows</b>, and there may be none left."], { p: 0, gw: bad ? -1 : gw });
    push(2, ["Cột nào mới thật sự được chọn?", "Which columns really have a choice?"], ["Tổng 0 thì phải là 0 / 0. Tổng 2 thì phải là 1 / 1. <b>Chỉ cột tổng 1</b> mới chọn được trên hay dưới.", "Sum 0 must be 0 / 0. Sum 2 must be 1 / 1. <b>Only sum 1</b> can go up or down."], { p: 1, lines: [0] });
    push(2, [`Sau ${num(t)} cột tổng 2, còn thiếu ${num(u0)} và ${num(l0)}`, `After ${numE(t)} column${es(t)} of 2, needs are ${numE(u0)} and ${numE(l0)}`], [`Trên: ${num(U)} − ${num(t)} = <b>${num(u0)}</b>. Dưới: ${num(L)} − ${num(t)} = <b>${num(l0)}</b>. Có ${num(o)} cột tổng 1.`, `Upper: ${numE(U)} − ${numE(t)} = <b>${numE(u0)}</b>. Lower: ${numE(L)} − ${numE(t)} = <b>${numE(l0)}</b>. There ${o === 1 ? "is" : "are"} ${numE(o)} column${es(o)} of 1.`], { p: 2, u: u0, l: l0, lines: [1, 3, 4] });
    if (bad) push(2, ["Không khớp, dừng luôn", "It does not fit, stop here"], u0 < 0 || l0 < 0 ? ["Một hàng không đủ số 1 cho các cột tổng 2. Trả về [].", "One row has too few 1s for the columns of sum 2. Return []."] : [`Cần thêm ${num(u0)} + ${num(l0)} = ${num(u0 + l0)} số 1, nhưng có ${num(o)} cột tổng 1. Trả về [].`, `The rows need ${numE(u0)} + ${numE(l0)} = ${numE(u0 + l0)} more, but there ${o === 1 ? "is" : "are"} ${numE(o)} column${es(o)} of 1. Return [].`], { p: 2, u: u0, l: l0, lines: [2] });
    else if (sm) T.forEach((x) => push(2, x.up ? [`Cột ${x.j}: cho hàng trên`, `Column ${x.j}: to the upper row`] : [`Cột ${x.j}: cho hàng dưới`, `Column ${x.j}: to the lower row`], x.up ? [`Hàng trên còn thiếu ${x.u}.`, `The upper row still needs ${x.u}.`] : [`Hàng trên đã đủ. Hàng dưới còn thiếu ${x.l}.`, `The upper row is full. The lower still needs ${x.l}.`], { p: 3, k: x.j + 1, j: x.j, u: x.u, l: x.l, lines: [5] })); else push(2, ["Chia các cột tổng 1", "Share out the columns of 1"], [`${num(u0)} cột đầu lên trên, còn lại xuống dưới.`, `The first ${numE(u0)} go up, the rest down.`], { p: 3, k: n, lines: [5] });
    end(bad ? ["Không có cách nào: <b>[]</b>.", "Impossible: <b>[]</b>."] : ["Hai hàng đã khớp mọi tổng.", "Both rows match every sum."], ["Một lượt đếm, một lượt điền: <b>O(n)</b>.", "One pass to count, one to fill: <b>O(n)</b>."], ["Làm phần <b>bị ép</b> trước, phần <b>tự do</b> để sau.", "Do the <b>forced</b> parts first and leave the <b>free</b> ones for later."], bad ? { p: 2, u: u0, l: l0 } : { p: 3, k: n, u: 0, l: 0 });
    return { answer, steps, U, L, C: sm ? C : [], M, sm, bad, answer };
  },

  draw(st, g, { U, L, C, M, sm, bad }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều cột để vẽ)", "(too many columns to draw)"]); else { const n = C.length, sw = 40, rw = 50, u = Math.min(46, (W - sw - rw) / n), x0 = sw + (W - sw - rw - n * u) / 2, X = (j) => x0 + (j + 0.5) * u, ys = [y + 16, y + 62, y + 102], h = 34; g.text("t0", x0 - 6, ys[0], ["tổng", "sum"], { size: 13, c: "soft", a: "end" }); g.text("t1", x0 - 6, ys[1], ["trên", "up"], { size: 13, c: "soft", a: "end" }); g.text("t2", x0 - 6, ys[2], ["dưới", "low"], { size: 13, c: "soft", a: "end" }); C.forEach((c, j) => { const cur = st.j === j || st.gw === j; g.box("s" + j, X(j), ys[0], u - 5, 28, { t: String(c), size: 15.5, bold: true, r: 7, c: st.gw === j ? "red" : st.p >= 1 ? ["soft", "g1", "g3"][c] : "g0", fill: "tint", on: cur }); for (const q of [0, 1]) { const fix = c !== 1, sh = (fix && st.p >= 1) || (!fix && st.p === 3 && j < st.k), v = fix ? c / 2 : M[q][j]; g.box("m" + q + "_" + j, X(j), ys[q + 1], u - 5, h, { t: sh ? String(v) : "", size: 17, bold: sh && v === 1, r: 7, c: st.gw === j ? "red" : !sh ? (st.p >= 1 ? "g1" : "line") : v ? (c === 2 ? "g3" : "g2") : "line", fill: sh && v ? "tint" : "pane", dash: !sh, on: cur }); } }); const xr = x0 + n * u + 22, nd = (k, yy, v) => g.box("r" + k, xr, yy, 36, 30, { t: String(v).replace("-", "−"), size: 15.5, bold: true, r: 9, c: st.p >= 2 && st.u != null ? (v === 0 ? "g2" : v < 0 ? "red" : "g1") : "g0", fill: "tint" }); const nw = st.p >= 2 && st.u != null; g.text("rl", xr, ys[0], nw ? ["thiếu", "need"] : ["tổng", "sum"], { size: 13, c: "soft" }); nd(0, ys[1], nw ? st.u : U); nd(1, ys[2], nw ? st.l : L); y = ys[2] + 26; }
    if (st.done) ans(bad ? "[]" : ["điền xong", "all filled"]);
    g.text("floor", 0, y, "");
  },
};
