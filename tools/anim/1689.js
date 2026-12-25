const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1689, Partitioning Into Minimum Number Of Deci-Binary Numbers. Look at one column at a time. Each number adds at most 1 there, so a digit d needs at least d numbers, and that many are also enough for all columns at once. Viewers play, pause, step or scrub, switch language, change speed and try random whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["41523"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["32"] },
    ex1: { name: ["Chỉ gồm 0 và 1 sẵn rồi", "Already only 0 and 1"], input: ["1011"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, r(1, 9))).join("").replace(/^0+/, "") || "7"];
  },
  code: [
    ["lớn nhất = 0", "largest = 0"],
    ["với mỗi chữ số d của n:     lớn nhất = max(lớn nhất, d)", "for each digit d of n:     largest = max(largest, d)"],
    ["trả về lớn nhất", "return largest"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, dg = s.split("").map(Number), answer = Math.max(...dg), sm = n <= 9, su = dg.reduce((a, b) => a + b, 0), R = Array.from({ length: answer }, (_, t) => dg.map((d) => (d > t ? 1 : 0))), cut = s.length > 24 ? s.slice(0, 24) + "…" : s, rs = R.map((q) => +q.join(""));
    push(0, ["Cộng các số chỉ có 0 và 1", "Add up numbers of only 0 and 1"], [`Cần <b>ít nhất mấy số</b> mà mọi chữ số đều là 0 hoặc 1 để cộng lại đúng bằng <b>${cut}</b>?`, `How <b>few numbers</b> with only the digits 0 and 1 add up to exactly <b>${cut}</b>?`], { k: 0 });
    push(0, [`Ít nhất ${num(answer)} số`, `At least ${numE(answer)} number${es(answer)}`], sm && answer <= 5 ? [`${rs.join(" + ")} = ${s}.`, `${rs.join(" + ")} = ${s}.`] : ["Mỗi hàng là một số.", "Each row is one number."], { k: answer });
    push(1, ["Mỗi số lo một chữ số thôi?", "One digit per number?"], su > answer ? [`Vậy cần tới <b>${num(su)}</b> số, bằng tổng các chữ số. Một số có thể góp vào <b>nhiều cột cùng lúc</b>.`, `That takes <b>${numE(su)}</b> numbers, the digit sum. One number can help <b>many columns at once</b>.`] : ["Ở đây thì vừa đủ, nhưng một số có thể góp vào <b>nhiều cột cùng lúc</b>.", "Just enough here, but one number can help <b>many columns at once</b>."], { k: 0 });
    push(2, ["Nhìn từng cột", "Look at each column"], ["Mỗi số chỉ góp <b>0 hoặc 1</b> vào một cột, và không bao giờ phải nhớ. Cột có chữ số d cần <b>ít nhất d số</b>.", "Each number adds only <b>0 or 1</b> to a column, and nothing ever carries. A column with digit d needs <b>at least d numbers</b>."], { k: 0, lines: [0] });
    push(2, [`Chữ số lớn nhất là ${num(answer)}`, `The largest digit is ${numE(answer)}`], [`Riêng cột này đã cần <b>${num(answer)}</b> số. Không thể ít hơn.`, `This column alone needs <b>${numE(answer)}</b>. It cannot be fewer.`], { k: 0, mx: true, lines: [1] });
    if (sm) R.forEach((q, t) => push(2, [`Số thứ ${t + 1}: ${rs[t]}`, `Number ${t + 1}: ${rs[t]}`], [`Đặt 1 ở mọi cột <b>còn thiếu</b>, 0 ở cột đã đủ.`, `Put 1 in every column <b>still short</b>, 0 where it is full.`], { k: t + 1, mx: true, lines: [1] })); else push(2, ["Bấy nhiêu cũng là đủ", "And that many are enough"], ["Số thứ t có chữ số 1 ở mọi cột mà chữ số của n ≥ t.", "Number t has a 1 in every column where the digit of n is ≥ t."], { k: 0, lines: [1] });
    end([`Cần ít nhất <b>${num(answer)}</b> số.`, `At least <b>${numE(answer)}</b> number${es(answer)}.`], ["Tìm chữ số lớn nhất: <b>O(n)</b>.", "Find the largest digit: <b>O(n)</b>."], ["Các cột <b>không ảnh hưởng nhau</b>? Tìm cột khó nhất, rồi cho thấy bấy nhiêu là đủ cho mọi cột.", "Columns are <b>independent</b>? Find the hardest one, then show the same number serves all."], { k: answer, mx: true, lines: [2] });
    return { answer, steps, dg: sm ? dg : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { dg, n, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá dài để vẽ)", "(number too long to draw)"]); else { const u = Math.min(50, (W - 30) / n), h = Math.min(30, 200 / answer), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 24; dg.forEach((d, i) => { const big = st.mx && d === answer; g.box("d" + i, X(i), y0, u - 5, 40, { t: String(d), size: 22, bold: true, r: 7, c: big ? "g1" : "g0", fill: "tint", on: big }); }); y = y0 + 30; for (let t = 0; t < answer; t++) dg.forEach((d, i) => { const one = d > t, sh = t < st.k, now = t === st.k - 1 && !st.done && st.part === 2; g.box(`r${t}_${i}`, X(i), y + (t + 0.5) * h, u - 5, h - 4, { t: sh ? (one ? "1" : "0") : "", size: Math.min(16, h * 0.62), bold: one, r: 5, c: sh ? (one ? "g2" : "line") : "line", fill: sh && one ? (now ? "solid" : "tint") : "pane", dash: !sh }); }); y += answer * h + 8; }
    if (st.done) ans([`${out} số`, outE]);
    g.text("floor", 0, y, "");
  },
};
