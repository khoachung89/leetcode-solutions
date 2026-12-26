const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 453, Minimum Moves to Equal Array Elements. Raising everyone but one changes the gaps exactly like lowering that one. Seen this way each number simply has to come down to the smallest, and the steps are the blocks above its line. Viewers play, pause, step or scrub, switch language, change speed and try random two to six small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Có số âm", "Negative numbers"], input: [[-3, -1, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(-2, 6))];
  },
  code: [
    ["thấp = số nhỏ nhất của mảng", "low = smallest number of the array"],
    ["trả về tổng của (x − thấp) với mọi x", "return the sum of (x − low) over all x"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, low = Math.min(...A), hi = Math.max(...A), answer = A.reduce((a, x) => a + x - low, 0), sm = n <= 7 && hi - low <= 10, mi = A.indexOf(hi);
    push(0, ["Mỗi bước tăng mọi số, trừ một số", "Each step raises all numbers but one"], [n > 1 ? `Mỗi bước cộng 1 cho <b>${num(n - 1)} số</b>, để một số đứng yên. Cần ít nhất mấy bước để mọi số bằng nhau?` : "Chỉ có một số, nên đã bằng nhau sẵn.", n > 1 ? `One step adds 1 to <b>${numE(n - 1)} number${es(n - 1)}</b> and leaves one alone. How few steps make all equal?` : "There is only one number, so all are equal already."], { });
    push(0, [`${num(answer)} bước`, `${numE(answer)} step${es(answer)}`], [answer ? `Tất cả sẽ gặp nhau ở ${num(low + answer)}.` : "Các số đã bằng nhau.", answer ? `They all meet at ${numE(low + answer)}.` : "The numbers are equal already."], { });
    push(1, ["Làm thử: luôn để số lớn nhất đứng yên?", "Simulate: always leave the largest alone?"], [`Đúng, nhưng số bước có thể tới <b>hàng tỉ</b>, mỗi bước lại phải sửa gần cả mảng.`, `Correct, but there may be <b>billions</b> of steps, each changing almost the whole array.`], { });
    if (n > 1) push(2, ["Hai cách nhìn cùng một bước", "Two views of the same step"], [hi > low ? `Trái: tăng tất cả <b>trừ số ${num(hi)}</b>. Phải: <b>giảm đúng số ${num(hi)}</b> đi 1. Khoảng cách giữa các số <b>giống hệt nhau</b>, mà “bằng nhau” chỉ phụ thuộc khoảng cách.` : `Trái: tăng tất cả trừ một số. Phải: giảm đúng số đó đi 1. Khoảng cách giữa các số <b>giống hệt nhau</b>.`, hi > low ? `Left: raise all <b>but the ${numE(hi)}</b>. Right: <b>lower just the ${numE(hi)}</b> by 1. The gaps between the numbers are <b>identical</b>, and being equal depends only on gaps.` : "Left: raise all but one. Right: lower just that one by 1. The gaps between the numbers are <b>identical</b>."], { two: 1 });
    push(2, ["Vậy mỗi bước là hạ một số xuống 1", "So each step lowers one number by 1"], [`Số nhỏ nhất, ${num(low)}, không bao giờ cần hạ. Mọi số khác phải hạ <b>xuống bằng ${num(low)}</b>.`, `The smallest, ${numE(low)}, never needs lowering. All others must come <b>down to ${numE(low)}</b>.`], { ln: 1, k: 0, lines: [0] });
    let s = 0; if (sm) A.forEach((x, i) => { if (x === low) return; s += x - low; push(2, [`${num(x)} hạ xuống ${num(low)}: ${num(x - low)} bước`, `${numE(x)} down to ${numE(low)}: ${numE(x - low)} step${es(x - low)}`], [`Tổng tới giờ: <b>${num(s)}</b>.`, `So far: <b>${numE(s)}</b>.`], { ln: 1, k: i + 1, cur: i, lines: [1] }); }); else push(2, ["Cộng mọi phần cao hơn", "Add all the excess"], [`Được <b>${num(answer)}</b>.`, `That gives <b>${numE(answer)}</b>.`], { ln: 1, k: n, lines: [1] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Tìm số nhỏ nhất rồi cộng một lượt: <b>O(n)</b>.", "Find the smallest, then add once: <b>O(n)</b>."], ["Thao tác khó thì tìm <b>thao tác tương đương dễ hơn</b>: tăng tất cả trừ một = giảm một.", "For an awkward move look for <b>an easier equal one</b>: raising all but one = lowering one."], { ln: 1, k: n });
    return { answer, steps, A: sm ? A : [], n, low, hi, mi, sm, as: num(answer), answer };
  },

  draw(st, g, { A, n, low, hi, mi, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(khoảng quá rộng để vẽ)", "(range too wide to draw)"]); else { const top = hi - low + 2, u = Math.min(24, 150 / top), b0 = y + top * u + 14; if (st.two) { const hw = W / 2, cw = Math.min(34, (hw - 16) / n); [0, 1].forEach((s) => { const x0 = hw * s + (hw - n * cw) / 2; A.forEach((v, i) => { const x = x0 + (i + 0.5) * cw, up = s === 0 && i !== mi, dn = s === 1 && i === mi, w = v + (up ? 1 : dn ? -1 : 0), h = (w - low + 1) * u; if (h > 0) g.box("q" + s + "_" + i, x, b0 - h / 2, cw - 5, h, { t: "", r: 4, c: i === mi ? "g1" : "g0", fill: "tint" }); if (up) g.box("u" + s + "_" + i, x, b0 - h + u / 2, cw - 5, u, { t: "+", size: 14, bold: true, r: 4, c: "g2", fill: "solid" }); if (dn) g.box("u" + s + "_" + i, x, b0 - h - u / 2, cw - 5, u, { t: "−", size: 14, bold: true, r: 4, c: "red", fill: "none", dash: true }); g.text("w" + s + "_" + i, x, b0 + 13, f(w), { size: 14.5, bold: true, c: i === mi ? "g1" : "ink" }); }); g.text("tt" + s, hw * s + hw / 2, b0 + 34, g.t(s ? ["giảm một số", "lower one"] : ["tăng các số khác", "raise the others"]), { size: 13.5, c: "soft" }); }); y = b0 + 46; } else { const cw = Math.min(56, (W - 20) / n), x0 = (W - n * cw) / 2; A.forEach((v, i) => { const x = x0 + (i + 0.5) * cw, h = u; g.box("b" + i, x, b0 - h / 2, cw - 8, h, { t: "", r: 4, c: "g0", fill: "tint" }); for (let q = 1; q <= v - low; q++) { const cnt = st.ln && i < st.k; g.box("c" + i + "_" + q, x, b0 - (q + 0.5) * u, cw - 8, u - 2, { t: cnt ? String(q) : "", size: Math.min(13, u * 0.6) < 11 ? 11 : Math.min(13, u * 0.6), r: 3, c: st.ln ? (cnt ? "g2" : "g1") : "g0", fill: cnt && i === st.cur ? "solid" : "tint" }); } g.text("v" + i, x, b0 + 13, f(v), { size: 16, bold: true, c: st.ln && v === low ? "g2" : "ink" }); }); if (st.ln) g.line("lw", x0 - 4, b0 - u - 0.5, x0 + n * cw + 4, b0 - u - 0.5, { c: "g2", w: 2, dash: true, layer: 2 }); y = b0 + 26; note("lg", st.ln ? ["mỗi viên trên vạch là một bước", "each block above the line is one step"] : [" ", " "], { size: 13, c: "soft" }); } }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
