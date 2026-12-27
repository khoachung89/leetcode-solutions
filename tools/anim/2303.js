const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2303, Calculate Amount Paid in Taxes. Income is cut into slices by the bracket limits, and each slice is taxed at its own rate only. Add up slice times percent and divide by 100 once at the end. Viewers play, pause, step or scrub, switch language, change speed and try random sets of 2 to 4 brackets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 50], [7, 10], [12, 25]], 10] },
    ex1: { name: ["Bậc đầu được miễn thuế", "The first bracket is free"], input: [[[4, 0], [9, 20], [15, 30]], 12] },
    ex2: { name: ["Không có thu nhập", "No income"], input: [[[5, 50], [9, 20]], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let u = 0; const B = arr(r(2, 4), () => [u += r(3, 5), 5 * r(0, 10)]); return [B, r(1, u)];
  },
  code: [
    "tax = 0",
    "prev = 0",
    "for upper, percent in brackets:",
    "    if income <= prev:",
    "        break",
    "    taxed = min(income, upper) - prev",
    "    tax += taxed * percent",
    "    prev = upper",
    "return tax / 100",
  ],

  record([B, I]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = (x) => String(Math.round(x) / 100), fv = (x) => F(x).replace(".", ","), S = []; let cents = 0; for (let d = 1; d <= I; d++) cents += B.find((b) => d <= b[0])[1];
    let tax = 0, prev = 0; for (const [u, p] of B) { if (I <= prev) break; const x = Math.min(I, u) - prev; tax += x * p; S.push([prev, Math.min(I, u), p, x, tax]); prev = u; }
    if (tax !== cents) throw new Error("recorded run differs from taxing one dollar at a time"); const answer = tax / 100, last = B.find((b) => I <= b[0]), flat = I * last[1];
    push(0, [`Thu nhập ${num(I)}: nộp bao nhiêu thuế?`, `An income of ${numE(I)}: how much tax?`], ["Mỗi bậc thuế có một <b>mức trần</b> và một tỉ lệ. Bậc nào chỉ đánh vào phần thu nhập <b>nằm trong</b> bậc đó.", "Each bracket has an <b>upper limit</b> and a rate. A bracket taxes only the part of the income that lies <b>inside</b> it."], { k: 0 });
    push(0, [`Đáp án: ${fv(tax)}`, `Answer: ${F(tax)}`], I ? ["Mỗi khúc màu tính thuế theo tỉ lệ ghi ngay phía trên nó.", "Each coloured slice is taxed at the rate written right above it."] : ["Không có thu nhập thì không có thuế.", "No income means no tax."], { k: S.length });
    push(1, ["Lấy tỉ lệ của bậc cao nhất nhân hết?", "Tax everything at the top rate reached?"], !I ? ["Thu nhập bằng 0 thì cách nào cũng ra 0. Hãy xem ví dụ chính.", "With no income every way gives 0. See the main example."] : flat !== tax ? [`${num(I)} × ${last[1]}% = <b>${fv(flat)}</b>, sai. Tỉ lệ ${last[1]}% chỉ dành cho phần thu nhập trong bậc cuối, không phải toàn bộ.`, `${numE(I)} × ${last[1]}% = <b>${F(flat)}</b>, which is wrong. The ${last[1]}% rate is only for the part in the last bracket reached, not for everything.`] : [`Lần này cũng ra ${fv(flat)}, nhưng nói chung mỗi bậc có <b>tỉ lệ riêng</b>.`, `It gives ${F(flat)} here too, but in general each bracket has <b>its own rate</b>.`], { k: 0, flat: I > 0 });
    push(1, ["Cắt thu nhập thành từng khúc", "Cut the income into slices"], ["Các mức trần là chỗ cắt. Mỗi khúc dài từ trần <b>bậc trước</b> tới trần <b>bậc này</b>, hoặc tới hết thu nhập.", "The upper limits are the cuts. A slice runs from the <b>previous</b> limit to <b>this</b> limit, or to the end of the income."], { k: 0 });
    push(2, ["Bắt đầu từ 0, thuế bằng 0", "Start from 0, with no tax yet"], ["Cộng <b>khúc × phần trăm</b> bằng số nguyên, tới cuối mới chia 100 nên không bị sai số.", "Add up <b>slice × percent</b> in whole numbers and divide by 100 only at the end, so no rounding errors creep in."], { k: 0, run: true, lines: [0, 1] });
    S.forEach(([a, b, p, x, t], i) => push(2, [`Từ ${num(a)} tới ${num(b)}: ${num(x)} × ${p} = ${num(x * p)}`, `From ${numE(a)} to ${numE(b)}: ${numE(x)} × ${p} = ${numE(x * p)}`], [`Khúc này dài <b>${num(x)}</b>, chịu <b>${p}%</b>. Tổng tới giờ: ${num(t)}.` + (b < B[i][0] ? " Thu nhập hết ở đây." : ""), `This slice is <b>${numE(x)}</b> long and taxed at <b>${p}%</b>. Total so far: ${numE(t)}.` + (b < B[i][0] ? " The income ends here." : "")], { k: i + 1, now: i, run: true, lines: [2, 5, 6, 7] }));
    if (S.length < B.length) push(2, [I ? "Hết thu nhập, dừng lại" : "Không có thu nhập, dừng ngay", I ? "The income is used up: stop" : "No income: stop at once"], !I ? ["Bậc đầu tiên cũng không có đồng nào để đánh thuế.", "Even the first bracket has nothing to tax."] : [`Bậc tiếp theo bắt đầu từ ${num(prev)}, mà thu nhập chỉ có ${num(I)}.`, `The next bracket starts at ${numE(prev)}, but the income is only ${numE(I)}.`], { k: S.length, run: true, lines: [2, 3, 4] });
    push(2, [`Chia 100: ${num(tax)} / 100 = ${fv(tax)}`, `Divide by 100: ${numE(tax)} / 100 = ${F(tax)}`], ["Phần trăm nghĩa là chia cho 100. Chỉ chia một lần.", "Percent means divided by 100. We divide only once."], { k: S.length, run: true, lines: [8] });
    end([`Tiền thuế: <b>${fv(tax)}</b>.`, `The tax is <b>${F(tax)}</b>.`], ["Đi qua các bậc một lượt: <b>O(n)</b>. Không cần thêm bộ nhớ.", "One pass over the brackets: <b>O(n)</b>. No extra memory."], ["Tính lũy tiến (thuế, tiền điện, cước): <b>cắt thành khúc</b>, mỗi khúc dài min(tổng, trần) − trần trước.", "Progressive prices (tax, electricity, fares): <b>cut into slices</b>, each min(total, limit) − previous limit long."], { k: S.length, run: true });
    return { answer, steps, B, I, S, as: [fv(tax), F(tax)] };
  },

  draw(st, g, { B, I, S, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const hi = B.at(-1)[0], ww = Math.min(W - 40, 560), X = (v) => (W - ww) / 2 + v / hi * ww, col = ["g0", "g1", "g3", "g4"], yy = 52;
    B.forEach(([u, p], i) => { const a = i ? B[i - 1][0] : 0, w = X(u) - X(a), s = S[i], on = i < st.k && s; g.text("p" + i, (X(a) + X(u)) / 2, 18, p + "%", { size: 15, bold: true, c: st.flat && I > a && I <= u ? "red" : "ink" }); g.box("b" + i, (X(a) + X(u)) / 2, yy, w - 2, 40, { t: "", c: "line", fill: "pane", r: 5, layer: 0, on: st.now === i }); if (s) { const e = X(s[1]) - X(a); g.box("s" + i, X(a) + e / 2, yy, Math.max(4, e - 6), 32, { t: on ? s[3] : "", size: Math.min(17, w * .6), bold: true, c: st.flat ? "red" : on ? col[i % 4] : "soft", fill: on ? "solid" : "tint", r: 4, on: st.now === i }); } });
    [0, ...B.map((b) => b[0])].forEach((v, i) => g.text("u" + i, X(v), yy + 32, v, { size: 14, c: "ink" }));
    g.line("inc", X(I), yy + 62, X(I), yy + 43, { c: "g1", w: 3, arrow: true }); g.text("it", Math.max(56, Math.min(W - 56, X(I))), yy + 74, g.t(["thu nhập ", "income "]) + I, { size: 14, bold: true, c: "g1" });
    y = yy + 92;
    if (st.run) { S.slice(0, st.k).forEach(([a, b, p, x], i) => { g.box("m" + i, W / 2 - 70, y + 13, 22, 20, { t: "", c: col[i % 4], fill: "solid", r: 4 }); g.text("mt" + i, W / 2 - 48, y + 13, `${x} × ${p} = ${x * p}`, { size: 15, a: "start", c: "ink", bold: st.now === i }); y += 26; }); note("sum", [`tổng: ${st.k ? S[st.k - 1][4] : 0}`, `total: ${st.k ? S[st.k - 1][4] : 0}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
