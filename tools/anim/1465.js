const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1465, Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts. Every piece is one horizontal strip crossed with one vertical strip, and all combinations occur. So the largest piece is simply the tallest strip times the widest strip. Viewers play, pause, step or scrub, switch language, change speed and try random cakes with cuts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 9, [4, 1], [7, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 4, [1, 2, 4], [1, 3]] },
    ex1: { name: ["Mỗi chiều một nhát", "One cut each way"], input: [5, 4, [3], [3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = (L) => { const c = Array.from({ length: L - 1 }, (_, i) => i + 1).sort(() => r(0, 1) - 0.5); return c.slice(0, r(1, Math.min(4, L - 1))); }, h = r(2, 9), w = r(2, 9); return [h, w, p(h), p(w)];
  },
  code: [
    ["khoảng lớn nhất(dài, các vết cắt):", "widest gap(length, cuts):"],
    ["    sắp xếp các vết cắt,     thêm hai mép 0 và dài", "    sort the cuts,     add the two edges 0 and length"],
    ["    trả về hiệu lớn nhất của hai vết kề nhau", "    return the largest difference between neighbors"],
    ["cao = khoảng lớn nhất(h, vết ngang)", "tall = widest gap(h, horizontal cuts)"],
    ["rộng = khoảng lớn nhất(w, vết dọc)", "wide = widest gap(w, vertical cuts)"],
    ["trả về cao × rộng          (mod 1.000.000.007 ở bước cuối)", "return tall × wide          (mod 1,000,000,007 only at the end)"],
  ],

  record([h, w, H0, V0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mk = (L, c) => [0, ...[...c].sort((a, b) => a - b), L], P = mk(h, H0), Q = mk(w, V0), gp = (X) => X.slice(1).map((v, i) => v - X[i]), A = gp(P), B = gp(Q), a = A.reduce((x, v) => Math.max(x, v), 0), b = B.reduce((x, v) => Math.max(x, v), 0), answer = Number((BigInt(a) * BigInt(b)) % 1000000007n), ia = A.indexOf(a), ib = B.indexOf(b), sm = h <= 12 && w <= 12, pc = A.length * B.length, big = a * b > 1000000007;
    push(0, ["Miếng bánh lớn nhất", "The largest piece of cake"], [`Bánh cao ${num(h)}, rộng ${num(w)}, bị cắt ngang và cắt dọc ở các vị trí cho trước. <b>Miếng lớn nhất</b> có diện tích bao nhiêu?`, `The cake is ${numE(h)} high and ${numE(w)} wide, cut across and down at the given places. What is the area of the <b>largest piece</b>?`], {});
    push(0, [`Diện tích ${num(answer)}`, `Area ${numE(answer)}`], big ? ["Đã lấy dư theo 1.000.000.007.", "Taken mod 1,000,000,007."] : [`Miếng cao ${num(a)}, rộng ${num(b)}.`, `A piece ${numE(a)} high and ${numE(b)} wide.`], { a: 1, b: 1 });
    push(1, ["Tính từng miếng một?", "Work out every piece?"], [`Ở đây có ${num(pc)} miếng. Nhưng 100.000 nhát mỗi chiều thì có <b>10 tỉ</b> miếng.`, `Here there are ${numE(pc)} pieces. But 100,000 cuts each way make <b>10 billion</b>.`], { n: 1 });
    push(2, ["Mỗi miếng là dải ngang × dải dọc", "A piece is a row strip × a column strip"], ["Dải ngang nào cũng <b>gặp</b> mọi dải dọc. Nên chỉ cần dải ngang cao nhất và dải dọc rộng nhất, <b>tìm riêng từng chiều</b>.", "Every row strip <b>meets</b> every column strip. So just find the tallest row and the widest column, <b>one direction at a time</b>."], {});
    push(2, [`Theo chiều cao: lớn nhất là ${num(a)}`, `By height: the largest is ${numE(a)}`], [sm ? `Xếp các vết, tính cả hai mép: ${P.join(", ")}. Các khoảng: ${A.join(", ")}.` : "Xếp các vết cắt, tính cả hai mép, rồi lấy hiệu hai vết kề nhau.", sm ? `Sorted with both edges: ${P.join(", ")}. Gaps: ${A.join(", ")}.` : "Sort the cuts, add both edges, then take neighbor differences."], { a: 1, ga: 1, lines: [0, 1, 2, 3] });
    push(2, [`Theo chiều rộng: lớn nhất là ${num(b)}`, `By width: the largest is ${numE(b)}`], [sm ? `Các vết: ${Q.join(", ")}. Các khoảng: ${B.join(", ")}.` : "Làm y như vậy với các vết dọc.", sm ? `Cuts: ${Q.join(", ")}. Gaps: ${B.join(", ")}.` : "Same thing for the vertical cuts."], { b: 1, ga: 1, gb: 1, lines: [0, 1, 2, 4] });
    push(2, ["Hai dải gặp nhau", "The two strips cross"], [`Chỗ gặp nhau chính là miếng lớn nhất: ${num(a)} × ${num(b)}${big ? "" : ` = <b>${num(answer)}</b>`}.`, `Where they cross is the largest piece: ${numE(a)} × ${numE(b)}${big ? "" : ` = <b>${numE(answer)}</b>`}.`], { a: 1, b: 1, ga: 1, gb: 1, lines: [5] });
    end([`<b>${num(answer)}</b>`, `<b>${numE(answer)}</b>`], ["Hai lần sắp xếp: <b>O(a log a + b log b)</b>.", "Two sorts: <b>O(a log a + b log b)</b>."], ["Hai chiều <b>không ảnh hưởng nhau</b>? Tách ra, giải từng chiều rồi nhân lại.", "Two directions that <b>do not affect each other</b>? Split them, solve each, then multiply."], { a: 1, b: 1, ga: 1, gb: 1, lines: [5] });
    return { answer, steps, h, w, P: sm ? P : [], Q: sm ? Q : [], ia, ib, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { h, w, P, Q, ia, ib, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bánh quá lớn để vẽ)", "(cake too large to draw)"]); else { const u = Math.min((W - 110) / w, 190 / h, 36), x0 = W / 2 - (w * u) / 2 + 12, y0 = y + 28; for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j + 1 < Q.length; j++) { const ra = st.a && i === ia, rb = st.b && j === ib, hit = ra && rb, c = hit ? "g2" : ra ? "g1" : rb ? "g3" : "g0"; g.box("p" + i + "_" + j, x0 + ((Q[j] + Q[j + 1]) / 2) * u, y0 + ((P[i] + P[i + 1]) / 2) * u, (Q[j + 1] - Q[j]) * u - 3, (P[i + 1] - P[i]) * u - 3, { t: "", r: 3, c, fill: "tint", on: hit }); } for (let i = 0; i + 1 < P.length; i++) if (st.ga) g.text("ga" + i, x0 - 18, y0 + ((P[i] + P[i + 1]) / 2) * u, String(P[i + 1] - P[i]), { size: i === ia ? 17 : 14, bold: i === ia, c: i === ia ? "g1" : "soft" }); for (let j = 0; j + 1 < Q.length; j++) if (st.gb) g.text("gb" + j, x0 + ((Q[j] + Q[j + 1]) / 2) * u, y0 - 14, String(Q[j + 1] - Q[j]), { size: j === ib ? 17 : 14, bold: j === ib, c: j === ib ? "g3" : "soft" }); y = y0 + h * u + 8; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
