const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1551, Minimum Operations to Make Array Equal. Moving a unit never changes the total, so everything must end at the average, which is n. Each move fills one missing unit, so just add up what the lower half is missing. Viewers play, pause, step or scrub, switch language, change speed and try random values of n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["n chẵn", "An even n"], input: [6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, r(0, 1) ? 8 : 5000)];
  },
  code: [
    ["tổng của n số lẻ đầu tiên = n²,     nên mọi số phải thành n", "sum of the first n odd numbers = n²,     so every value must become n"],
    ["số thao tác = (n − 1) + (n − 3) + …          (phần thiếu của nửa đầu)", "moves = (n − 1) + (n − 3) + …          (what the first half is missing)"],
    ["trả về ⌊n × n / 4⌋", "return ⌊n × n / 4⌋"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = Math.floor((n * n) / 4), h = Math.floor(n / 2), sm = n <= 8, T = []; let c = 0; for (let i = 0; i < h && n <= 8; i++) { const d = n - 1 - 2 * i; c += d; T.push({ i, j: n - 1 - i, d, c }); } const A = Array.from({ length: Math.min(n, 8) }, (_, i) => 2 * i + 1), dd = T.map((t) => t.d).join(" + ");
    push(0, ["San các cột cho bằng nhau", "Level the columns"], [`Có ${num(n)} cột cao 1, 3, 5, … Mỗi thao tác <b>chuyển một viên</b> từ cột này sang cột khác. Ít nhất mấy lần thì bằng nhau?`, `There ${n === 1 ? "is" : "are"} ${numE(n)} column${es(n)} of height 1, 3, 5, … Each move <b>shifts one block</b> to another column. How few moves until all are equal?`], { k: 0 });
    push(0, [`Ít nhất ${num(answer)} lần`, `At least ${numE(answer)} move${es(answer)}`], [`Cột nào cũng thành ${num(n)}.`, `Every column becomes ${numE(n)}.`], { k: h, lv: true });
    push(1, ["Làm từng thao tác một?", "Do the moves one by one?"], ["Lấy từ cột cao nhất cho cột thấp nhất là đúng, nhưng với n = 10.000 phải làm <b>25 triệu</b> lần.", "Taking from the tallest for the shortest is right, but for n = 10,000 it means <b>25 million</b> moves."], { k: 0 });
    push(2, [`Mức cuối cùng phải là ${num(n)}`, `The final level must be ${numE(n)}`], [`Chuyển viên không đổi tổng. Tổng n số lẻ đầu tiên là n² = ${num(n * n)}, chia đều cho ${num(n)} cột là <b>${num(n)}</b>.`, `Moves keep the total. The first n odd numbers sum to n² = ${numE(n * n)}, and shared by ${numE(n)} column${es(n)} that is <b>${numE(n)}</b>.`], { k: 0, lv: true, lines: [0] });
    if (sm) T.forEach((t, q) => push(2, [`Cột ${2 * t.j + 1} cho cột ${2 * t.i + 1}: ${t.d} viên`, `Column ${2 * t.j + 1} gives column ${2 * t.i + 1}: ${t.d}`], [`Thừa bao nhiêu thì cột đối diện thiếu bấy nhiêu. Tổng <b>${t.c}</b>.`, `What one has too much, its mirror column lacks. Total <b>${t.c}</b>.`], { k: q + 1, now: q, lv: true, lines: [1] })); else push(2, ["Cộng phần thiếu của nửa đầu", "Add up what the first half lacks"], [`${num(n - 1)} + ${num(n - 3)} + … = ⌊n² / 4⌋.`, `${numE(n - 1)} + ${numE(n - 3)} + … = ⌊n² / 4⌋.`], { k: 0, lines: [1] });
    if (sm && h) push(2, [`${dd} = ${answer}`, `${dd} = ${answer}`], [`Đúng bằng ⌊${n} × ${n} / 4⌋.`, `Exactly ⌊${n} × ${n} / 4⌋.`], { k: h, lv: true, lines: [2] });
    end([`Cần <b>${num(answer)}</b> thao tác.`, `It takes <b>${numE(answer)}</b> move${es(answer)}.`], ["Một công thức: <b>O(1)</b>.", "One formula: <b>O(1)</b>."], ["Tìm thứ <b>không đổi</b> (ở đây là tổng). Nó cho biết ngay đích đến.", "Look for what <b>never changes</b> (here the sum). It tells you the destination."], { k: h, lv: true, lines: [2] });
    return { answer, steps, n, A, T, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, A, T, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều cột để vẽ)", "(too many columns to draw)"]); else { const mx = 2 * n - 1, h = Math.min(20, 190 / mx), u = Math.min(46, (W - 70) / n), X = (i) => W / 2 - 12 + (i - (n - 1) / 2) * u, yb = y + 10 + mx * h; A.forEach((a, i) => { for (let v = 1; v <= a; v++) { const q = n - 1 - i, mv = v > n && q < st.k, x = mv ? X(q) : X(i), lv = mv ? 2 * q + 1 + (v - n) : v; g.box(`b${i}_${v}`, x, yb - (lv - 0.5) * h, u - 9, h - 3, { t: "", r: 3, c: mv ? "g2" : v > n ? "g1" : "g0", fill: "tint", on: mv && st.now === q }); } if (st.k <= Math.min(i, n - 1 - i) || i === n - 1 - i) g.text("t" + i, X(i), yb + 13, String(a), { size: 15, bold: true }); else g.text("t" + i, X(i), yb + 13, String(n), { size: 15, bold: true, c: "g2" }); }); if (st.lv) { g.line("lv", X(0) - u / 2, yb - n * h, X(n - 1) + u / 2, yb - n * h, { c: "g2", w: 2.2, dash: true, layer: 2 }); g.text("lt", X(n - 1) + u / 2 + 14, yb - n * h, String(n), { size: 15, bold: true, c: "g2" }); } y = yb + 28; }
    if (st.done) ans([`${out} thao tác`, `${outE} move` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
