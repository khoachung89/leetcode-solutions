const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 357, Count Numbers with Unique Digits. Do not list the numbers, count the choices. Nine digits may stand first, nine after that and then one fewer each time, so each length multiplies the one before by a single factor. Viewers play, pause, step or scrub, switch language, change speed and try random lengths from 0 to 8.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Không có chữ số nào", "No digits at all"], input: [0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 8)];
  },
  code: [
    ["tổng = 1          (số 0),     f = 9", "total = 1          (the number 0),     f = 9"],
    ["với k = 1, 2, …, n:", "for k = 1, 2, …, n:"],
    ["    tổng += f          (các số có đúng k chữ số)", "    total += f          (numbers with exactly k digits)"],
    ["    f = f × (10 − k)          (thêm một vị trí, còn 10 − k chữ số chưa dùng)", "    f = f × (10 − k)          (one more place, 10 − k digits unused)"],
    ["trả về tổng", "return total"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = [1], S = []; let f = 9, answer = 1; for (let k = 1; k <= n; k++) { answer += f; F.push(f); S.push({ k, f, tot: answer }); f *= 10 - k; } const C = (k) => Array.from({ length: k }, (_, i) => (i === 0 ? 9 : 10 - i)), rows = Array.from({ length: n }, (_, i) => C(i + 1)), top = 10 ** n;
    push(0, [`Số nào nhỏ hơn ${num(top)} có chữ số khác nhau?`, `Which numbers below ${numE(top)} have distinct digits?`], ["Đếm các số từ 0 tới trước mốc ấy mà <b>không chữ số nào lặp lại</b>. Ví dụ 120 được, 121 thì không.", "Count the numbers from 0 up to that limit in which <b>no digit repeats</b>. For example 120 counts, 121 does not."], { k: 0 });
    push(0, [`Có ${num(answer)} số`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [n === 0 ? "Chỉ có số 0." : `Trong ${num(top)} số, có ${num(top - answer)} số bị loại.`, n === 0 ? "Only the number 0." : `Out of ${numE(top)} numbers, ${numE(top - answer)} drop${top - answer === 1 ? "s" : ""} out.`], { k: n, all: 1 });
    push(1, ["Duyệt từng số rồi kiểm tra?", "Go through them and check each?"], ["Với n = 8 là <b>100 triệu</b> số. Mà ta đâu cần biết đó là những số nào, chỉ cần <b>có bao nhiêu</b>.", "With n = 8 that is <b>100 million</b> numbers. And we need not know which ones they are, only <b>how many</b>."], { k: 0 });
    push(2, ["Đếm số cách chọn cho từng vị trí", "Count the choices for each place"], ["Xét riêng từng độ dài. Chữ số đầu có <b>9</b> cách (không được là 0). Chữ số thứ hai cũng <b>9</b> cách (có 0, trừ chữ số đầu). Sau đó mỗi lần <b>bớt một</b>.", "Take each length by itself. The first digit has <b>9</b> choices (not 0). The second also <b>9</b> (0 is back, the first digit is gone). After that <b>one fewer</b> each time."], { k: 0, z: 1, lines: [0] });
    S.forEach((t) => push(2, [`${t.k} chữ số: ${t.k > 1 ? C(t.k).join(" × ") + " = " : ""}${num(t.f)} số`, `${t.k} digit${es(t.k)}: ${t.k > 1 ? C(t.k).join(" × ") + " = " : ""}${numE(t.f)}`], t.k === 1 ? [`Từ 1 tới 9. Cộng với số 0: <b>${num(t.tot)}</b>.`, `From 1 to 9. With the number 0: <b>${numE(t.tot)}</b>.`] : [`Lấy ${num(F[t.k - 1])} của dòng trên nhân thêm ${C(t.k).at(-1)}. Tổng tới giờ: <b>${num(t.tot)}</b>.`, `Take ${numE(F[t.k - 1])} from the row above times ${C(t.k).at(-1)}. Total so far: <b>${numE(t.tot)}</b>.`], { k: t.k, z: 1, tot: t.tot, lines: [1, 2, 3] }));
    if (!n) push(2, ["n bằng 0: chỉ có số 0", "n is 0: only the number 0"], ["Trả về <b>1</b>.", "Return <b>1</b>."], { k: 0, z: 1, lines: [0, 4] });
    end([`<b>${num(answer)}</b> số.`, `<b>${numE(answer)}</b> number${es(answer)}.`], ["Mỗi độ dài một phép nhân: <b>O(n)</b>.", "One product per length: <b>O(n)</b>."], ["Chỉ hỏi “bao nhiêu” thì <b>nhân số cách chọn</b>, đừng liệt kê.", "If the question is only “how many”, <b>multiply the choices</b> instead of listing."], { k: n, all: 1, z: 1, tot: answer });
    return { answer, steps, n, rows, F, as: num(answer), answer };
  },

  draw(st, g, { n, rows, F, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lc = (v) => { const s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return g.t([s, s.replace(/\./g, ",")]); }, m = Math.max(n, 1), rh = Math.min(38, 270 / m), cw = Math.min(44, (W - 132) / m), x0 = 40 + (W - 132 - m * cw) / 2 + 4, rx = x0 + m * cw + 48; y += 8; const zz = st.z || st.all; g.text("h0", rx, y + 6, zz ? g.t(["số lượng", "how many"]) : " ", { size: 13, c: "soft" }); g.text("h1", Math.max(24, x0 - 20), y + 6, zz ? g.t(["độ dài", "length"]) : " ", { size: 13, c: "soft" }); const Y = (i) => y + 34 + i * rh; g.text("z", x0 - 20, Y(0), "0", { size: 14, bold: true, c: zz ? "ink" : "line" }); g.text("zt", x0 + (m * cw) / 2, Y(0), zz && m > 2 ? g.t(["riêng số 0", "the number 0"]) : " ", { size: 13.5, c: "soft" }); g.box("zv", rx, Y(0), 78, rh - 7, { t: zz ? "1" : "", size: 14.5, bold: true, r: 5, c: zz ? "g2" : "line", fill: zz ? "tint" : "none" }); rows.forEach((R, i) => { const yy = Y(i + 1), on = i < st.k, cur = i === st.k - 1 && !st.all; g.text("r" + i, x0 - 20, yy, String(i + 1), { size: 14, bold: true, c: cur ? "g1" : on ? "ink" : "line" }); R.forEach((c, j) => { const nw = cur && j === i; g.box("c" + i + "_" + j, x0 + (j + 0.5) * cw, yy, cw - 4, rh - 7, { t: on ? String(c) : "", size: Math.max(11.5, Math.min(16, cw * 0.45)), bold: true, r: 5, c: !on ? "line" : nw ? "g1" : "g0", fill: !on ? "none" : nw ? "solid" : "tint" }); }); g.box("v" + i, rx, yy, 78, rh - 7, { t: on ? lc(F[i + 1]) : "", size: 14.5, bold: true, r: 5, c: on ? "g2" : "line", fill: on ? "tint" : "none", on: cur }); }); y = Y(n) + rh / 2 + 6; note("tt", st.tot && !st.done ? [`tổng: ${lc(st.tot)}`, `total: ${lc(st.tot)}`] : [" ", " "], { size: 15, bold: true, c: "g2" });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
