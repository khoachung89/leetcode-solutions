const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 264, Ugly Number II. Every ugly number is an earlier one times 2, 3 or 5. Three pointers walk along the row being built, the smallest of the three products comes next, and each pointer that made it steps on. Viewers play, pause, step or scrub, switch language, change speed and try random positions from 1 to 14.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Năm số đầu", "The first five"], input: [5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 14)];
  },
  code: [
    ["xấu[0] = 1;     2, 3 và 5 mỗi số có một con trỏ tới xấu[0]", "ugly[0] = 1;     2, 3 and 5 each have a pointer to ugly[0]"],
    ["lặp cho tới khi đủ n số:", "repeat until there are n numbers:"],
    ["    ứng viên của p   =   p × (số mà p đang trỏ tới)", "    candidate of p   =   p × (the number p points at)"],
    ["    số tiếp theo = ứng viên nhỏ nhất", "    next number = the smallest candidate"],
    ["    MỌI p tạo ra nó:     dời con trỏ sang phải", "    EVERY p that made it:     move its pointer right"],
    ["trả về số thứ n", "return the n-th number"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [2, 3, 5], U = [1], ix = P.map(() => 0), S = [], sm = N <= 14 && N > 0; for (let i = 1; i < N; i++) { const c = P.map((p, j) => p * U[ix[j]]), v = Math.min(...c), t = P.map((_, j) => j).filter((j) => c[j] === v); if (sm) S.push({ i, v, t, c, ix: [...ix] }); U.push(v); t.forEach((j) => ix[j]++); } const answer = U[N - 1], ls = (f) => U.slice(0, 12).map(f).join(", ") + (N > 12 ? ", …" : ""), fc = P.map((p, j) => p * U[Math.min(ix[j], N - 1)]);
    push(0, [`Tìm số xấu thứ ${num(N)}`, `Find ugly number ${numE(N)}`], ["Số <b>xấu</b> chỉ có thừa số nguyên tố 2, 3, 5. Số 1 được tính là số đầu tiên. Vì thế 7, 11, 13, 14 đều bị bỏ.", "An <b>ugly</b> number has no prime factors but 2, 3 and 5. The number 1 counts as the first. So 7, 11, 13 and 14 are left out."], { k: 0 });
    push(0, [`Số thứ ${num(N)} là ${num(answer)}`, `Number ${numE(N)} is ${numE(answer)}`], [`${ls(num)}.`, `${ls(numE)}.`], { k: N, fi: 1 });
    push(1, ["Thử từng số 1, 2, 3, 4…?", "Test 1, 2, 3, 4… one by one?"], [`Phải thử ${num(answer)} số để gặp ${num(N)} số. Số xấu <b>thưa rất nhanh</b>: số thứ 1.690 đã là <b>2.123.366.400</b>.`, `We test ${numE(answer)} number${es(answer)} to meet ${numE(N)}. Ugly numbers <b>thin out quickly</b>: the 1,690th is already <b>2,123,366,400</b>.`], { k: 0 });
    push(2, ["Mỗi số là một số trước đó nhân với p", "Each is an earlier one times p"], ["Vậy <b>tạo ra</b> chúng thay vì dò. Ba dãy ×2, ×3, ×5 đều tăng dần; mỗi dãy một <b>con trỏ</b> tới số sẽ nhân tiếp theo, tích là <b>ứng viên</b>.", "So <b>make</b> them instead of searching. The rows ×2, ×3 and ×5 all increase; each has <b>a pointer</b> to the number it multiplies next, and the product is its <b>candidate</b>."], { k: 1, ix: P.map(() => 0), c: P.map((p) => p), t: [], lines: [0, 2] });
    if (sm) S.forEach((s) => push(2, [`Ứng viên nhỏ nhất: ${num(s.v)}`, `The smallest candidate: ${numE(s.v)}`], s.t.length > 1 ? [`${s.t.map((j) => `${P[j]} × ${num(U[s.ix[j]])}`).join(" và ")} đều ra ${num(s.v)}. <b>Cả ${s.t.length} con trỏ</b> cùng dời, nếu không ${num(s.v)} sẽ bị ghi hai lần.`, `${s.t.map((j) => `${P[j]} × ${numE(U[s.ix[j]])}`).join(" and ")} both make ${numE(s.v)}. <b>All ${s.t.length} pointers</b> move, or ${numE(s.v)} would be listed twice.`] : [`${P[s.t[0]]} × ${num(U[s.ix[s.t[0]]])}. Ghi vào ô ${s.i + 1}, rồi con trỏ của ${P[s.t[0]]} dời sang phải.`, `${P[s.t[0]]} × ${numE(U[s.ix[s.t[0]]])}. It fills cell ${s.i + 1}, then the pointer of ${P[s.t[0]]} moves right.`], { k: s.i + 1, ix: s.ix, c: s.c, t: s.t, at: s.i, lines: [1, 2, 3, 4] })); else push(2, ["Lặp cho tới khi đủ", "Repeat until there are enough"], [`${num(N)} số, mỗi lần so 3 ứng viên.`, `${numE(N)} numbers, comparing 3 candidates each time.`], { k: 0, lines: [1, 2, 3, 4] });
    end([`Số thứ ${num(N)}: <b>${num(answer)}</b>.`, `Number ${numE(N)}: <b>${numE(answer)}</b>.`], ["Mỗi số mới chỉ so ba ứng viên: <b>O(n)</b>.", "Each new number compares three candidates: <b>O(n)</b>."], ["Đây là <b>trộn ba dãy đã xếp</b>, mà ba dãy ấy sinh ra từ chính kết quả đang xây.", "This is <b>merging three sorted lists</b> that grow out of the very result being built."], { k: N, fi: 1 });
    return { answer, steps, N, P, U: sm ? U : [], sm, as: num(answer), answer };
  },

  draw(st, g, { N, P, U, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lc = (v) => { const s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return g.t([s, s.replace(/\./g, ",")]); }, cl = (j) => `g${(j % 5)}`; if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const pr = N > 7 ? Math.ceil(N / 2) : N, rw = Math.ceil(N / pr), cw = Math.min(58, (W - 6) / pr), X = (i) => W / 2 + ((i % pr) - (pr - 1) / 2) * cw, y0 = y + 18, Y = (i) => y0 + Math.floor(i / pr) * 78; for (let i = 0; i < N; i++) { const on = i < st.k, v = on ? lc(U[i]) : "", me = st.at === i; g.box("u" + i, X(i), Y(i), cw - 5, 34, { t: v, size: Math.max(11, Math.min(17, ((cw - 9) / Math.max(1, v.length)) * 1.7)), bold: true, r: 6, c: !on ? "line" : me || (st.fi && i === N - 1) ? "g2" : "soft", fill: !on ? "none" : me || (st.fi && i === N - 1) ? "solid" : "tint" }); g.text("n" + i, X(i), Y(i) + 26, String(i + 1), { size: 11, c: "soft" }); } if (st.ix) { const by = {}; st.ix.forEach((q, j) => { (by[q] = by[q] || []).push(j); }); Object.entries(by).forEach(([q, L]) => L.forEach((j, z) => g.box("p" + j, X(+q) + (z - (L.length - 1) / 2) * 11, Y(+q) + 41, 10, 10, { t: "", r: 5, c: cl(j), fill: "solid" }))); } y = Y(N - 1) + 62; if (st.c) { const m = P.length, bw = Math.min(104, (W - 6) / m); P.forEach((p, j) => { const x = W / 2 + (j - (m - 1) / 2) * bw, w = st.t.includes(j), a = lc(U[st.ix[j]]), t = `${p} × ${a}`, v = lc(st.c[j]); g.text("e" + j, x, y + 10, t, { size: Math.max(11, Math.min(14, (bw / t.length) * 1.7)), c: cl(j), bold: true }); g.box("c" + j, x, y + 38, bw - 8, 32, { t: v, size: Math.max(11, Math.min(17, ((bw - 12) / v.length) * 1.6)), bold: true, r: 7, c: cl(j), fill: w ? "solid" : "tint" }); }); } y += 58; note("lg", st.ix ? ["chấm màu: số mà 2, 3 và 5 đang trỏ tới", "coloured dots: where 2, 3 and 5 point"] : [" ", " "], { size: 12.5 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
