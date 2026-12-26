const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 343, Integer Break. Any part of five or more is worth cutting again and a part of one is wasted. So only twos and threes remain, and three twos lose to two threes, which leaves as many threes as possible. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 2 to 20.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [11] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Số nhỏ phải tách", "A small one must split"], input: [3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 20)];
  },
  code: [
    ["n ≤ 3:     trả về n − 1          (bắt buộc phải tách)", "n ≤ 3:     return n − 1          (it has to be split)"],
    ["tích = 1", "product = 1"],
    ["khi n > 4:", "while n > 4:"],
    ["    cắt ra một phần 3:     tích × 3,     n −= 3", "    cut off a part of 3:     product × 3,     n −= 3"],
    ["trả về tích × n          (phần còn lại là 2, 3 hoặc 4)", "return product × n          (the rest is 2, 3 or 4)"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = []; let n = N, p = 1; const cut = []; if (N > 3) while (n > 4) { p *= 3; n -= 3; cut.push(3); S.push({ p, n, cut: [...cut] }); } const answer = N <= 3 ? N - 1 : p * n, fin = N <= 3 ? [1, N - 1] : [...cut, ...(n === 4 ? [2, 2] : [n])], h = [Math.floor(N / 2), Math.ceil(N / 2)], hv = h[0] * h[1], ex = (a, f) => (a.length > 9 ? `3 × 3 × … × ${a.at(-1)}` : a.join(" × ")), sm = N <= 24, one = [{ p: [N], r: "" }];
    push(0, [`Tách ${num(N)} thành tổng, tích lớn nhất`, `Split ${numE(N)} into a sum with the largest product`], ["Phải tách thành <b>ít nhất hai</b> số nguyên dương. Nhân các phần lại thì được nhiều nhất bao nhiêu?", "It must become <b>at least two</b> positive whole numbers. What is the largest product of the parts?"], { R: one });
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`${num(N)} = ${fin.length > 9 ? "3 + 3 + … + " + fin.at(-1) : fin.join(" + ")}, tích ${ex(fin)} = <b>${num(answer)}</b>.`, `${numE(N)} = ${fin.length > 9 ? "3 + 3 + … + " + fin.at(-1) : fin.join(" + ")}, product ${ex(fin)} = <b>${numE(answer)}</b>.`], { R: [{ p: fin, r: answer, c: "g2" }] });
    push(1, ["Cắt đôi cho đều?", "Cut it into equal halves?"], hv < answer ? [`${h[0]} × ${h[1]} = <b>${num(hv)}</b>, kém ${num(answer)}. Các phần lớn vẫn còn <b>cắt tiếp được</b> cho lợi hơn.`, `${h[0]} × ${h[1]} = <b>${numE(hv)}</b>, less than ${numE(answer)}. Large parts can still be <b>cut again</b> with profit.`] : ["Ở đây đúng, nhưng với 10 thì 5 × 5 = 25, kém 3 × 3 × 4 = <b>36</b>. Phần lớn vẫn nên cắt tiếp.", "Right here, but for 10 it gives 5 × 5 = 25, less than 3 × 3 × 4 = <b>36</b>. Large parts should be cut again."], { R: [{ p: h, r: hv, c: "red" }] });
    push(2, ["Phần từ 5 trở lên thì nên cắt", "A part of 5 or more should be cut"], ["5 thành 3 và 2: tích <b>6 > 5</b>. Phần càng lớn càng lợi. Phần 4 thì cắt thành 2 và 2 cũng vẫn 4.", "5 becomes 3 and 2: product <b>6 > 5</b>. The larger the part, the bigger the gain. A 4 cut into 2 and 2 is still 4."], { R: [{ p: [5], r: 5, c: "red" }, { p: [3, 2], r: 6, c: "g2" }], u: 6 });
    push(2, ["Phần 1 là phí", "A part of 1 is wasted"], ["Nhân với 1 không được gì. Gộp nó vào phần khác thì tích tăng: 3 × 1 = 3, còn 2 × 2 = <b>4</b>.", "Multiplying by 1 gains nothing. Merging it elsewhere is better: 3 × 1 = 3, but 2 × 2 = <b>4</b>."], { R: [{ p: [3, 1], r: 3, c: "red" }, { p: [2, 2], r: 4, c: "g2" }], u: 6 });
    push(2, ["Hai số 3 hơn ba số 2", "Two 3s beat three 2s"], ["Cùng tổng 6 mà 2 × 2 × 2 = 8, còn 3 × 3 = <b>9</b>. Vậy <b>lấy nhiều số 3 nhất</b>, chừa lại 2, 3 hoặc 4, đừng để dư 1.", "Both add up to 6, but 2 × 2 × 2 = 8 and 3 × 3 = <b>9</b>. So <b>use as many 3s as possible</b>, leaving 2, 3 or 4, never a 1."], { R: [{ p: [2, 2, 2], r: 8, c: "red" }, { p: [3, 3], r: 9, c: "g2" }], u: 6 });
    if (N <= 3) push(2, [`${N} thì buộc phải tách`, `${N} has to be split`], [`${N} = 1 + ${N - 1}, tích là <b>${N - 1}</b>. Đây là hai trường hợp riêng: 2 và 3.`, `${N} = 1 + ${N - 1}, product <b>${N - 1}</b>. These are the two special cases, 2 and 3.`], { R: [{ p: [1, N - 1], r: N - 1, c: "g2" }], lines: [0] }); else { if (S.length <= 7) S.forEach((t) => push(2, [`Cắt một phần 3, còn ${num(t.n)}`, `Cut off a 3, leaving ${numE(t.n)}`], [`Tích tới giờ: <b>${num(t.p)}</b>.${t.n > 4 ? "" : ` Còn ${t.n} ≤ 4 nên dừng cắt.`}`, `Product so far: <b>${numE(t.p)}</b>.${t.n > 4 ? "" : ` ${t.n} ≤ 4 is left, so stop cutting.`}`], { R: [{ p: [...t.cut, t.n], r: "", hot: t.cut.length - 1, rest: 1 }], lines: [2, 3] })); else push(2, ["Cắt các phần 3", "Cut off the 3s"], [`Cắt ${num(S.length)} lần, còn ${num(n)}.`, `${numE(S.length)} cuts, leaving ${numE(n)}.`], { R: [{ p: [...cut, n], r: "", rest: 1 }], lines: [2, 3] }); push(2, [`Nhân với phần còn lại: ${num(p)} × ${n} = ${num(answer)}`, `Times the rest: ${numE(p)} × ${n} = ${numE(answer)}`], [n === 4 ? "Phần 4 để nguyên hay thành 2 × 2 cũng thế." : "Phần còn lại không nên cắt nữa.", n === 4 ? "The 4 may stay or become 2 × 2, all the same." : "The rest should not be cut further."], { R: [{ p: [...cut, n], r: answer, c: "g2" }], lines: [4] }); }
    end([`Tích lớn nhất: <b>${num(answer)}</b>.`, `The largest product: <b>${numE(answer)}</b>.`], ["Khoảng n / 3 lần cắt: <b>O(n)</b>.", "About n / 3 cuts: <b>O(n)</b>."], ["Hỏi <b>“lời giải tốt nhất trông thế nào?”</b>. Loại dần các phần vô lý, còn lại rất ít lựa chọn.", "Ask <b>“what must the best answer look like?”</b>. Rule out bad parts and few choices remain."], { R: [{ p: fin, r: answer, c: "g2" }] });
    return { answer, steps, N, sm, as: num(answer), answer };
  },

  draw(st, g, { N, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(number too large to draw)"]); else { const u0 = st.u || N, uw = Math.min(st.u ? 30 : 44, (W - 70) / u0), lc = (v) => { const s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return g.t([s, s.replace(/\./g, ",")]); }; st.R.forEach((R, q) => { const yy = y + 34 + q * 62, tw = u0 * uw, x0 = (W - tw - 46) / 2; let at = 0; R.p.forEach((p, i) => { const w = p * uw, hot = R.hot === i, rs = R.rest && i === R.p.length - 1, c = hot ? "g1" : rs ? "g0" : R.c || (R.rest ? "g2" : "g0"); g.box("p" + q + "_" + i, x0 + (at + p / 2) * uw, yy, w - 4, 40, { t: String(p), size: Math.max(12, Math.min(19, w * 0.6)), bold: true, r: 6, c, fill: hot ? "solid" : "tint" }); at += p; }); for (let k = 1; k < R.p.reduce((a, b) => a + b, 0); k++) g.line("k" + q + "_" + k, x0 + k * uw, yy + 25, x0 + k * uw, yy + 29, { c: "line", w: 1.5 }); if (R.r !== "") g.text("r" + q, x0 + at * uw + 6, yy, "= " + lc(R.r), { size: 16, bold: true, a: "start", c: R.c || "ink" }); }); y += 34 + 62 + 40; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
