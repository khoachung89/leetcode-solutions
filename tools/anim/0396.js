const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 396, Rotate Function. One turn moves every number up by one weight, so the total is added once. Only the last number falls back to weight zero, and taking it off n times corrects the sum in a single step. Viewers play, pause, step or scrub, switch language, change speed and try random three to seven numbers from -4 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 4, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 2, 6]] },
    ex1: { name: ["Số âm", "Negative numbers"], input: [[-1, -2, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(-4, 9))];
  },
  code: [
    ["tổng = tổng các số,     F = 0×A[0] + 1×A[1] + 2×A[2] + …", "total = sum of the numbers,     F = 0×A[0] + 1×A[1] + 2×A[2] + …"],
    ["lớn nhất = F", "best = F"],
    ["với k từ 1 tới n − 1:", "for k from 1 to n − 1:"],
    ["    F = F + tổng − n × (số đang đứng cuối)", "    F = F + total − n × (the number that stands last)"],
    ["    lớn nhất = max(lớn nhất, F)", "    best = max(best, F)"],
    ["trả về lớn nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tot = A.reduce((a, b) => a + b, 0), F = [A.reduce((a, b, i) => a + b * i, 0)]; for (let k = 1; k < n; k++) F.push(F[k - 1] + tot - n * A[n - k]); const answer = Math.max(...F) + 0, bk = F.indexOf(Math.max(...F)), sm = n <= 8, p = (v) => (v < 0 ? `(${num(v)})` : num(v)), e = (v) => (v < 0 ? `(${numE(v)})` : numE(v)), row = (k) => A.map((_, j) => A[(j - k + n * 2) % n]), ex = (k, f) => row(k).map((v, j) => `${j}×${f(v)}`).join(" + "), sg = (v, f) => (v < 0 ? "− " + f(-v) : "+ " + f(v));
    push(0, ["Xoay vòng rồi nhân với vị trí", "Turn the row, then weigh by position"], ["Số đứng ở vị trí i được nhân với i rồi cộng tất cả lại. Được <b>xoay vòng</b> mảng bao nhiêu nấc cũng được: tổng lớn nhất là bao nhiêu?", "The number at position i is multiplied by i, and all are added up. The row may be <b>rotated</b> any number of places: what is the largest sum?"], { k: 0 });
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [sm ? `Xoay ${bk} nấc: ${ex(bk, p)}.` : `Khi xoay ${num(bk)} nấc.`, sm ? `After ${bk} turn${es(bk)}: ${ex(bk, e)}.` : `After ${numE(bk)} turns.`], { k: bk, s: n, ok: 1 });
    push(1, ["Tính lại tổng cho từng cách xoay?", "Work out the sum afresh for each turn?"], [`${num(n)} cách xoay × ${num(n)} phép nhân = ${num(n * n)}. Với 100.000 số thì là <b>10 tỉ</b>: <b>O(n²)</b>.`, `${numE(n)} rotation${es(n)} × ${numE(n)} product${es(n)} = ${numE(n * n)}. With 100,000 numbers that is <b>10 billion</b>: <b>O(n²)</b>.`], { k: 0 });
    push(2, ["Tổng ban đầu, tính một lần", "The first sum, worked out once"], [sm ? `F(0) = ${ex(0, p)} = <b>${num(F[0])}</b>. Tổng các số: <b>${num(tot)}</b>.` : `F(0) = <b>${num(F[0])}</b>, tổng các số ${num(tot)}.`, sm ? `F(0) = ${ex(0, e)} = <b>${numE(F[0])}</b>. The numbers add up to <b>${numE(tot)}</b>.` : `F(0) = <b>${numE(F[0])}</b>, the numbers add up to ${numE(tot)}.`], { k: 0, s: 1, lines: [0, 1] });
    push(2, ["Xoay một nấc thì đổi gì?", "What does one turn change?"], ["Số nào cũng nhích lên một vị trí, tức là <b>cộng thêm chính nó một lần</b>: cả thảy + tổng. Riêng số cuối rơi về vị trí 0, nên phải <b>trừ nó n lần</b>.", "Each number moves up one position, so it is <b>added once more</b>: + total in all. Only the last one falls to position 0, so <b>take it off n times</b>."], { k: 0, s: 1, la: 1, lines: [2, 3] });
    if (sm) for (let k = 1; k < n; k++) { const x = A[n - k]; push(2, [`Xoay nấc ${k}: ${num(x)} về đầu, F = ${num(F[k])}`, `Turn ${k}: ${numE(x)} goes to the front, F = ${numE(F[k])}`], [`${num(F[k - 1])} ${sg(tot, num)} − ${n} × ${p(x)} = <b>${num(F[k])}</b>.${F[k] > Math.max(...F.slice(0, k)) ? " Lớn nhất tới giờ." : ""}`, `${numE(F[k - 1])} ${sg(tot, numE)} − ${n} × ${e(x)} = <b>${numE(F[k])}</b>.${F[k] > Math.max(...F.slice(0, k)) ? " The largest so far." : ""}`], { k, s: k + 1, mv: 1, lines: [2, 3, 4] }); } else push(2, ["Áp dụng cho mọi nấc", "Apply it to every turn"], [`${num(n - 1)} lần sửa.`, `${numE(n - 1)} corrections.`], { k: 0, s: 1, lines: [2, 3, 4] });
    end([`Lớn nhất: <b>${num(answer)}</b>.`, `The largest: <b>${numE(answer)}</b>.`], ["Tính một lần rồi mỗi nấc một phép sửa: <b>O(n)</b>.", "One sum, then one correction per turn: <b>O(n)</b>."], ["Hai trạng thái liền nhau gần giống nhau: <b>chỉ tính phần thay đổi</b>.", "Neighbouring states are almost alike: <b>compute only the change</b>."], { k: bk, s: n, ok: 1 });
    return { answer, steps, A: sm ? A : [], F: sm ? F : [], bk, n, sm, as: num(answer), answer };
  },

  draw(st, g, { A, F, bk, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const cw = Math.min(50, (W - 10) / n), x0 = (W - n * cw) / 2, X = (j) => x0 + (j + 0.5) * cw, ya = y + 52; A.forEach((v, i) => { const j = (i + st.k) % n, hot = (st.mv && j === 0) || (st.la && j === n - 1); g.box("a" + i, X(j), ya, cw - 7, 38, { t: mi(v), size: 18, bold: true, r: 6, c: hot ? "g1" : st.ok ? "g2" : "g0", fill: hot ? "solid" : "tint" }); }); if (n > 1 && (st.la || st.mv)) g.line("arc", X(n - 1), ya - 21, X(0), ya - 21, { c: "g1", w: 2.2, arrow: true, bend: -24 }); for (let j = 0; j < n; j++) g.text("w" + j, X(j), ya + 32, "×" + j, { size: 13.5, c: "soft", bold: true }); y = ya + 62; g.text("fl", W / 2, y, g.t(["tổng F sau mỗi nấc xoay", "the sum F after each turn"]), { size: 13, c: "soft" }); let b = -Infinity; F.slice(0, st.s || 0).forEach((v) => { b = Math.max(b, v); }); F.forEach((v, k) => { const on = k < (st.s || 0), best = on && v === b; g.box("f" + k, X(k), y + 26, cw - 5, 30, { t: on ? mi(v) : "", size: Math.max(11, Math.min(15, ((cw - 9) / Math.max(2, mi(v).length)) * 1.6)), bold: true, r: 5, c: !on ? "line" : best ? "g2" : "g3", fill: !on ? "none" : best ? "solid" : "tint" }); g.text("k" + k, X(k), y + 50, String(k), { size: 11.5, c: "soft" }); }); y += 62; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
