const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 313, Super Ugly Number. Every such number is an earlier one times a prime of the list. Each prime keeps a pointer to the number it multiplies next, the smallest candidate joins the row, and every prime that made it moves on. Viewers play, pause, step or scrub, switch language, change speed and try random two to four primes and up to the twelfth number.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, [2, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12, [2, 7, 13, 19]] },
    ex1: { name: ["Với 2, 3 và 5", "With 2, 3 and 5"], input: [10, [2, 3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const P = [2, 3, 5, 7, 11, 13], S = new Set(), k = r(2, 4); while (S.size < k) S.add(P[r(0, 5)]); return [r(3, 12), [...S].sort((a, b) => a - b)];
  },
  code: [
    ["xấu[0] = 1;     mỗi số nguyên tố p có con trỏ tới xấu[0]", "ugly[0] = 1;     each prime p has a pointer to ugly[0]"],
    ["lặp cho tới khi đủ n số:", "repeat until there are n numbers:"],
    ["    ứng viên của p   =   p × (số mà p đang trỏ tới)", "    candidate of p   =   p × (the number p points at)"],
    ["    số tiếp theo = ứng viên nhỏ nhất", "    next number = the smallest candidate"],
    ["    MỌI p tạo ra nó:     dời con trỏ sang phải", "    EVERY p that made it:     move its pointer right"],
    ["trả về số thứ n", "return the n-th number"],
  ],

  record([N, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const U = [1], ix = P.map(() => 0), S = [], sm = N <= 12 && P.length <= 5 && N > 0; for (let i = 1; i < N; i++) { const c = P.map((p, j) => p * U[ix[j]]), v = Math.min(...c), t = P.map((_, j) => j).filter((j) => c[j] === v); if (sm) S.push({ i, v, t, c, ix: [...ix] }); U.push(v); t.forEach((j) => ix[j]++); } const answer = U[N - 1], ls = (f) => U.slice(0, 12).map(f).join(", ") + (N > 12 ? ", …" : ""), fc = P.map((p, j) => p * U[Math.min(ix[j], N - 1)]);
    push(0, [`Tìm số siêu xấu thứ ${num(N)}`, `Find super ugly number ${numE(N)}`], [`Số <b>siêu xấu</b> chỉ có thừa số nguyên tố trong ${P.slice(0, 8).map(num).join(", ")}${P.length > 8 ? "…" : ""}. Số 1 được tính là số đầu tiên.`, `A <b>super ugly</b> number has prime factors only from ${P.slice(0, 8).map(numE).join(", ")}${P.length > 8 ? "…" : ""}. The number 1 counts as the first.`], { k: 0 });
    push(0, [`Số thứ ${num(N)} là ${num(answer)}`, `Number ${numE(N)} is ${numE(answer)}`], [`${ls(num)}.`, `${ls(numE)}.`], { k: N, fi: 1 });
    push(1, ["Thử từng số 1, 2, 3, 4…?", "Test 1, 2, 3, 4… one by one?"], [`Phải xem ${num(answer)} số để gặp ${num(N)} số. Các số này <b>thưa rất nhanh</b>: chỉ với số 97, số thứ năm đã là <b>88.529.281</b>.`, `We look at ${numE(answer)} number${es(answer)} to meet ${numE(N)}. They <b>thin out quickly</b>: with 97 alone, the fifth is already <b>88,529,281</b>.`], { k: 0 });
    push(2, ["Mỗi số là một số trước đó nhân với p", "Each is an earlier one times p"], ["Vậy <b>tạo ra</b> chúng thay vì dò. Mỗi số nguyên tố giữ một <b>con trỏ</b> tới số nó sẽ nhân tiếp theo; tích đó là <b>ứng viên</b> của nó.", "So <b>make</b> them instead of searching. Each prime keeps a <b>pointer</b> to the number it multiplies next; that product is its <b>candidate</b>."], { k: 1, ix: P.map(() => 0), c: P.map((p) => p), t: [], lines: [0, 2] });
    if (sm) S.forEach((s) => push(2, [`Ứng viên nhỏ nhất: ${num(s.v)}`, `The smallest candidate: ${numE(s.v)}`], s.t.length > 1 ? [`${s.t.map((j) => `${P[j]} × ${num(U[s.ix[j]])}`).join(" và ")} đều ra ${num(s.v)}. <b>Cả ${s.t.length} con trỏ</b> cùng dời, nếu không ${num(s.v)} sẽ bị ghi hai lần.`, `${s.t.map((j) => `${P[j]} × ${numE(U[s.ix[j]])}`).join(" and ")} both make ${numE(s.v)}. <b>All ${s.t.length} pointers</b> move, or ${numE(s.v)} would be listed twice.`] : [`${P[s.t[0]]} × ${num(U[s.ix[s.t[0]]])}. Ghi vào ô ${s.i + 1}, rồi con trỏ của ${P[s.t[0]]} dời sang phải.`, `${P[s.t[0]]} × ${numE(U[s.ix[s.t[0]]])}. It fills cell ${s.i + 1}, then the pointer of ${P[s.t[0]]} moves right.`], { k: s.i + 1, ix: s.ix, c: s.c, t: s.t, at: s.i, lines: [1, 2, 3, 4] })); else push(2, ["Lặp cho tới khi đủ", "Repeat until there are enough"], [`${num(N)} số, mỗi lần so ${num(P.length)} ứng viên.`, `${numE(N)} numbers, comparing ${numE(P.length)} candidates each time.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Số thứ ${num(N)}: <b>${num(answer)}</b>.`, `Number ${numE(N)}: <b>${numE(answer)}</b>.`], ["Mỗi số mới so các ứng viên: <b>O(n · k)</b> với k số nguyên tố.", "Each new number compares the candidates: <b>O(n · k)</b> for k primes."], ["Đây là <b>trộn nhiều dãy đã xếp</b>: mỗi số nguyên tố cho một dãy tăng dần.", "This is <b>merging sorted lists</b>: each prime gives one increasing list."], { k: N, fi: 1 });
    return { answer, steps, N, P, U: sm ? U : [], sm, as: num(answer), answer };
  },

  draw(st, g, { N, P, U, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lc = (v) => { const s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return g.t([s, s.replace(/\./g, ",")]); }, cl = (j) => `g${(j % 5)}`; if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const pr = N > 7 ? Math.ceil(N / 2) : N, rw = Math.ceil(N / pr), cw = Math.min(58, (W - 6) / pr), X = (i) => W / 2 + ((i % pr) - (pr - 1) / 2) * cw, y0 = y + 18, Y = (i) => y0 + Math.floor(i / pr) * 78; for (let i = 0; i < N; i++) { const on = i < st.k, v = on ? lc(U[i]) : "", me = st.at === i; g.box("u" + i, X(i), Y(i), cw - 5, 34, { t: v, size: Math.max(11, Math.min(17, ((cw - 9) / Math.max(1, v.length)) * 1.7)), bold: true, r: 6, c: !on ? "line" : me || (st.fi && i === N - 1) ? "g2" : "soft", fill: !on ? "none" : me || (st.fi && i === N - 1) ? "solid" : "tint" }); g.text("n" + i, X(i), Y(i) + 26, String(i + 1), { size: 11, c: "soft" }); } if (st.ix) { const by = {}; st.ix.forEach((q, j) => { (by[q] = by[q] || []).push(j); }); Object.entries(by).forEach(([q, L]) => L.forEach((j, z) => g.box("p" + j, X(+q) + (z - (L.length - 1) / 2) * 11, Y(+q) + 41, 10, 10, { t: "", r: 5, c: cl(j), fill: "solid" }))); } y = Y(N - 1) + 62; if (st.c) { const m = P.length, bw = Math.min(104, (W - 6) / m); P.forEach((p, j) => { const x = W / 2 + (j - (m - 1) / 2) * bw, w = st.t.includes(j), a = lc(U[st.ix[j]]), t = `${p} × ${a}`, v = lc(st.c[j]); g.text("e" + j, x, y + 10, t, { size: Math.max(11, Math.min(14, (bw / t.length) * 1.7)), c: cl(j), bold: true }); g.box("c" + j, x, y + 38, bw - 8, 32, { t: v, size: Math.max(11, Math.min(17, ((bw - 12) / v.length) * 1.6)), bold: true, r: 7, c: cl(j), fill: w ? "solid" : "tint" }); }); } y += 58; note("lg", st.ix ? ["chấm màu: số mà mỗi số nguyên tố đang trỏ tới", "coloured dots: where each prime points"] : [" ", " "], { size: 12.5 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
