const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 861, Score After Flipping Matrix. The first digit of a row is worth more than all the others together, so make every row start with 1. After that each column stands alone: flip it when it has more 0s than 1s. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1, 1], [1, 0, 1, 0], [0, 1, 1, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 1, 1], [1, 0, 1, 0], [1, 1, 0, 0]]] },
    ex1: { name: ["Bốn hàng", "Four rows"], input: [[[1, 1, 0, 1, 0], [0, 0, 0, 1, 1], [0, 1, 0, 0, 0], [0, 1, 1, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 5); return [arr(m, () => arr(n, () => r(0, 1)))];
  },
  code: [
    ["với mỗi hàng bắt đầu bằng 0:     đảo hàng đó", "for each row starting with 0:     flip that row"],
    ["với mỗi cột sau cột đầu:", "for each column after the first:"],
    ["    đếm số 1 trong cột", "    count the 1s in it"],
    ["    ít hơn một nửa thì đảo cột", "    fewer than half: flip the column"],
    ["đọc mỗi hàng như số nhị phân,     trả về tổng", "read each row as a binary number,     return the sum"],
  ],

  record([G0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G0.length, n = G0[0].length, val = (g) => g.reduce((a, q) => a + q.reduce((b, v) => b * 2 + v, 0), 0), cp = (g) => g.map((q) => [...q]), G = cp(G0), S = []; for (let i = 0; i < m; i++) { const f = G[i][0] === 0; if (f) G[i] = G[i].map((v) => 1 - v); if (f) S.push({ row: i, G: cp(G) }); } const c0 = S.length; for (let j = 1; j < n; j++) { const o = G.reduce((a, q) => a + q[j], 0), f = 2 * o < m; if (f) G.forEach((q) => { q[j] = 1 - q[j]; }); S.push({ col: j, o, f, G: cp(G) }); } const answer = val(G), sm = m <= 6 && n <= 7, Q = cp(G0); for (let i = 0; i < m; i++) if (2 * Q[i].reduce((a, b) => a + b, 0) < n) Q[i] = Q[i].map((v) => 1 - v); for (let j = 0; j < n; j++) if (2 * Q.reduce((a, q) => a + q[j], 0) < m) Q.forEach((q) => { q[j] = 1 - q[j]; }); const nv = val(Q), W0 = 2 ** (n - 1);
    push(0, ["Đảo hàng, đảo cột để tổng lớn nhất", "Flip rows and columns for the largest sum"], ["Mỗi lần được <b>đảo cả một hàng hoặc cả một cột</b> (0 thành 1, 1 thành 0), bao nhiêu lần cũng được. Đọc mỗi hàng như một số nhị phân. Tổng lớn nhất là bao nhiêu?", "A move <b>flips a whole row or a whole column</b> (0 to 1, 1 to 0), as often as you like. Read every row as a binary number. How large can the sum be?"], { G: G0 });
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Lúc đầu tổng là ${num(val(G0))}.`, `At the start the sum is ${numE(val(G0))}.`], { G });
    push(1, ["Cứ làm cho thật nhiều số 1?", "Just get as many 1s as possible?"], nv < answer ? [`Đảo hàng nào ít số 1, rồi cột nào ít số 1: chỉ được <b>${num(nv)}</b>. Các số 1 <b>không đáng giá như nhau</b>. Thử hết thì có 2<sup>${m + n}</sup> cách.`, `Flip rows with few 1s, then columns with few 1s: only <b>${numE(nv)}</b>. The 1s are <b>not worth the same</b>. Trying all means 2<sup>${m + n}</sup> ways.`] : [`Ở đây ra đúng, nhưng các số 1 <b>không đáng giá như nhau</b>, nên cách đó có thể sai. Thử hết thì có 2<sup>${m + n}</sup> cách.`, `It works here, but the 1s are <b>not worth the same</b>, so it can fail. Trying all means 2<sup>${m + n}</sup> ways.`], { G: Q, bad: nv < answer });
    push(2, ["Chữ số đầu tiên là quan trọng nhất", "The first digit matters most"], n > 1 ? [`Ở đầu hàng, số 1 đáng <b>${num(W0)}</b>. Tất cả các ô sau cộng lại chỉ được <b>${num(W0 - 1)}</b>. Vậy hàng nào bắt đầu bằng 0 thì <b>luôn nên đảo</b>.`, `A leading 1 is worth <b>${numE(W0)}</b>. All later cells together give just <b>${numE(W0 - 1)}</b>. So a row starting with 0 <b>should always be flipped</b>.`] : ["Chỉ có một cột, nên mỗi hàng chỉ cần thành 1.", "There is one column, so each row just needs to be 1."], { G: G0, hc: 0, lines: [0] });
    if (sm) S.forEach((t, i) => push(2, t.row != null ? [`Hàng ${t.row + 1} bắt đầu bằng 0: đảo`, `Row ${t.row + 1} starts with 0: flip`] : t.f ? [`Cột ${t.col + 1}: ${t.o} số 1 trên ${m}, đảo`, `Column ${t.col + 1}: ${t.o} of ${m} are 1, flip`] : [`Cột ${t.col + 1}: ${t.o} số 1 trên ${m}, giữ`, `Column ${t.col + 1}: ${t.o} of ${m} are 1, keep`], t.row != null ? ["Có mất vài số 1 phía sau vẫn lời.", "Worth it even if some later 1s are lost."] : t.f ? [`Đảo thì có ${m - t.o} số 1, mỗi số đáng ${2 ** (n - 1 - t.col)}. Cột khác không bị ảnh hưởng.`, `Flipped it has ${m - t.o}, each worth ${2 ** (n - 1 - t.col)}. Other columns are not touched.`] : [`Đảo cũng không được nhiều hơn. Mỗi số 1 ở đây đáng ${2 ** (n - 1 - t.col)}.`, `Flipping gives no more. Each 1 here is worth ${2 ** (n - 1 - t.col)}.`], { G: t.G, hr: t.row, hc: t.col, fl: t.row != null || t.f ? 1 : 0, lines: t.row != null ? [0] : [1, 2, 3] })); else push(2, ["Hàng trước, cột sau", "Rows first, then columns"], [`Đảo ${num(c0)} hàng rồi xét ${num(n - 1)} cột.`, `Flip ${numE(c0)} row${es(c0)}, then check ${numE(n - 1)} column${es(n - 1)}.`], { G, lines: [0, 1, 2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["Xem mỗi ô một lần: <b>O(m · n)</b>.", "Each cell is seen once: <b>O(m · n)</b>."], ["Khi một thứ <b>đáng giá hơn tất cả phần còn lại</b>, chốt nó trước. Sau đó phần còn lại thường tách rời nhau.", "When one item is <b>worth more than all the rest</b>, settle it first. What remains then often splits into separate parts."], { G });
    return { answer, steps, m, n, sm, answer };
  },

  draw(st, g, { m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const sr = 62, u = Math.min(44, (W - sr - 20) / n), x0 = (W - sr - n * u) / 2, X = (j) => x0 + (j + 0.5) * u, y0 = y + 40, Y = (i) => y0 + i * 40 + 6, v = st.G.map((q) => q.reduce((a, b) => a * 2 + b, 0)), sum = v.reduce((a, b) => a + b, 0); for (let j = 0; j < n; j++) g.text("w" + j, X(j), y + 10, String(2 ** (n - 1 - j)), { size: 13, bold: st.hc === j, c: st.hc === j ? "g1" : "soft" }); st.G.forEach((q, i) => { q.forEach((c, j) => { const h = st.hr === i || (st.hc === j); g.box("c" + i + "_" + j, X(j), Y(i), u - 5, 34, { t: String(c), size: 17, bold: true, r: 7, c: st.bad && c && j ? "g3" : c ? "g2" : "soft", fill: c ? "tint" : "pane", on: h && (st.fl === 1 || st.hc === j) }); }); g.text("e" + i, x0 + n * u + 10, Y(i), "= " + v[i], { size: 15, bold: true, a: "start", c: st.hr === i ? "g1" : "ink" }); }); y = Y(m - 1) + 28; note("sm", [`tổng: ${sum}`, `sum: ${sum}`], { size: 15, bold: true, c: st.bad ? "red" : sum === answer ? "g2" : "ink" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
