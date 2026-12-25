const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1901, Find a Peak Element II. The largest number of the middle row already beats its left and right neighbours. Comparing it with the cell below shows which half must hold a peak, so half the rows go away each time. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[12, 31, 24, 17, 40], [45, 28, 36, 22, 13], [18, 33, 27, 41, 30], [25, 52, 38, 47, 16], [34, 20, 43, 29, 35]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[10, 20, 15], [21, 30, 14], [7, 16, 32]]] },
    ex1: { name: ["Một hàng duy nhất", "A single row"], input: [[[1, 3, 2, 5, 4]]] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 6), n = r(1, 5), v = Array.from({ length: 60 }, (_, i) => i + 1).sort(() => Math.random() - 0.5); return [arr(m, () => 0).map((_, i) => v.slice(i * n, i * n + n))];
  },
  code: [
    ["trên = 0,     dưới = hàng cuối", "low = 0,     high = the last row"],
    ["khi trên < dưới:", "while low < high:"],
    ["    giữa = (trên + dưới) / 2,     j = cột của số lớn nhất hàng giữa", "    mid = (low + high) / 2,     j = column of the largest in row mid"],
    ["    số ở hàng giữa + 1, cột j lớn hơn:     trên = giữa + 1", "    the number at row mid + 1, column j is larger:     low = mid + 1"],
    ["    còn không:     dưới = giữa", "    otherwise:     high = mid"],
    ["trả về (trên, cột của số lớn nhất hàng trên)", "return (low, column of the largest in row low)"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, mxj = (i) => G[i].indexOf(Math.max(...G[i])); let lo = 0, hi = m - 1; const T = []; while (lo < hi) { const c = (lo + hi) >> 1, j = mxj(c), dn = G[c][j] < G[c + 1][j]; const z = { lo, hi, c, j, dn, v: G[c][j], w: G[c + 1][j] }; if (dn) lo = c + 1; else hi = c; z.a = lo; z.b = hi; T.push(z); } const answer = [lo, mxj(lo)], sm = m <= 7 && n <= 6 && Math.max(...G.flat()) <= 999, [pi, pj] = answer, val = G[pi][pj];
    push(0, ["Tìm một ô cao hơn cả bốn phía", "Find a cell above all four neighbours"], ["Hai ô kề nhau luôn khác nhau. Tìm <b>một đỉnh bất kỳ</b>: ô lớn hơn các ô trên, dưới, trái, phải. Phải nhanh hơn xem hết bảng.", "Adjacent cells always differ. Find <b>any peak</b>: a cell larger than those above, below, left and right. Be faster than reading the whole grid."], {});
    push(0, [`Một đỉnh: ô (${pi}, ${pj})`, `One peak: cell (${pi}, ${pj})`], [`Số ${num(val)} lớn hơn mọi ô kề nó. Có thể có đỉnh khác, đều được chấp nhận.`, `${numE(val)} is larger than every neighbour. Other peaks may exist, and any will do.`], { pk: true });
    push(1, ["Xem hết từng ô?", "Check every cell?"], [`Đúng nhưng mất <b>m × n</b> phép xem. Còn cứ leo lên ô lớn hơn thì đường leo có thể <b>ngoằn ngoèo qua cả bảng</b>.`, "Correct, but it reads <b>m × n</b> cells. And simply climbing to larger cells may <b>wind through the whole grid</b>."], {});
    push(2, ["Số lớn nhất hàng thắng trái và phải", "A row’s largest beats left and right"], ["Nên từ nó chỉ còn phải nhìn <b>lên và xuống</b>. Cả hàng rút gọn thành một ô, giống tìm đỉnh trong mảng một chiều.", "So only <b>up and down</b> are left to check. The whole row becomes one cell, just like finding a peak in a plain array."], { a: 0, b: m - 1, row: m >> 1 > m - 1 ? 0 : (m - 1) >> 1, lines: [0] });
    if (sm) T.forEach((t) => { push(2, [`Hàng giữa ${t.c}: lớn nhất là ${t.v}`, `Middle row ${t.c}: the largest is ${t.v}`], [`So với ô ngay dưới: ${t.w} ${t.dn ? "&gt;" : "&lt;"} ${t.v}.`, `Compare with the cell below: ${t.w} ${t.dn ? "&gt;" : "&lt;"} ${t.v}.`], { a: t.lo, b: t.hi, c: t.c, j: t.j, dn: t.dn, lines: [1, 2] }); push(2, t.dn ? ["Đi xuống: bỏ nửa trên", "Go down: drop the upper half"] : ["Dừng ở đây: bỏ nửa dưới", "Stay here: drop the lower half"], t.dn ? [`Leo từ ${t.w} lên mãi thì <b>không bao giờ quay lại hàng ${t.c}</b>, vì cả hàng đó đều nhỏ hơn.`, `Climbing on from ${t.w} <b>never returns to row ${t.c}</b>, since that whole row is smaller.`] : [`Leo lên từ ${t.v} thì chỉ ở các hàng ${t.lo === t.c ? t.c : `${t.lo} đến ${t.c}`}, nên <b>ở đó có đỉnh</b>.`, `Climbing from ${t.v} stays within row${t.lo === t.c ? ` ${t.c}` : `s ${t.lo} to ${t.c}`}, so <b>a peak is there</b>.`], { a: t.a, b: t.b, lines: [t.dn ? 3 : 4] }); }); else push(2, ["Mỗi lần bỏ một nửa số hàng", "Drop half the rows each time"], ["Mỗi lần chỉ xem một hàng.", "Only one row is read each time."], { lines: [1, 2, 3, 4] });
    push(2, [`Còn hàng ${num(pi)}`, `Row ${numE(pi)} is left`], [`Số lớn nhất của hàng, <b>${num(val)}</b>, là đỉnh.`, `Its largest number, <b>${numE(val)}</b>, is a peak.`], { a: pi, b: pi, pk: true, lines: [5] });
    end([`Ô <b>(${pi}, ${pj})</b> là một đỉnh.`, `Cell <b>(${pi}, ${pj})</b> is a peak.`], ["Mỗi lần xem một hàng, bỏ nửa số hàng: <b>O(n · log m)</b>.", "One row per round, half the rows gone: <b>O(n · log m)</b>."], ["Biết chắc <b>nửa nào có đáp án</b> là đủ để chia đôi, không cần dữ liệu sắp xếp.", "Knowing <b>which half holds an answer</b> is enough to halve; no sorted data needed."], { a: pi, b: pi, pk: true, lines: [5] });
    return { answer, steps, G: sm ? G : [], m, n, sm, pi, pj, answer };
  },

  draw(st, g, { G, m, n, sm, pi, pj }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(46, (W - 60) / n), rh = Math.min(38, 240 / m), x0 = (W - 30 - u * n) / 2 + 30, X = (j) => x0 + (j + 0.5) * u, y0 = y + 22, Y = (i) => y0 + (i + 0.5) * rh; for (let j = 0; j < n; j++) g.text("h" + j, X(j), y0 - 10, String(j), { size: 13, c: "soft" }); if (st.a != null) g.box("band", x0 + (u * n) / 2, (Y(st.a) + Y(st.b)) / 2, u * n + 6, (st.b - st.a + 1) * rh + 2, { t: "", r: 7, c: "g0", fill: "none", on: true, layer: 0 }); G.forEach((R, i) => { const out = st.a != null && (i < st.a || i > st.b); g.text("r" + i, x0 - 16, Y(i), String(i), { size: 13, bold: st.c === i, c: st.c === i ? "g1" : "soft" }); R.forEach((v, j) => { const mj = R.indexOf(Math.max(...R)) === j, sel = st.c === i && st.j === j, bl = st.c != null && i === st.c + 1 && j === st.j, pk = st.pk && i === pi && j === pj, rw = st.row === i && mj; g.box(`c${i}_${j}`, X(j), Y(i), u - 6, rh - 6, { t: String(v), size: v > 99 ? 14 : 16, bold: !out, r: 5, c: pk ? "g2" : sel || rw ? "g1" : bl ? (st.dn ? "g2" : "red") : out ? "line" : st.c === i ? "g1" : "g0", fill: pk ? "solid" : sel || bl || rw ? "tint" : out ? "pane" : st.c === i ? "tint" : "pane", on: sel || bl || rw, dim: out }); }); }); if (st.c != null) g.line("cmp", X(st.j) + u / 2 - 6, Y(st.c) + 6, X(st.j) + u / 2 - 6, Y(st.c + 1) - 6, { c: st.dn ? "g2" : "red", w: 2.4, arrow: true, layer: 2 }); y = y0 + m * rh + 8; }
    if (st.done) ans(`(${pi}, ${pj})`);
    g.text("floor", 0, y, "");
  },
};
