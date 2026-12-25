const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1447, Simplified Fractions. Every value has just one form in lowest terms, so keep a/b only when a and b share no divisor above 1. No duplicates can appear and no set is needed. Viewers play, pause, step or scrub, switch language, change speed and try random the largest denominator n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4] },
    ex1: { name: ["Không có phân số nào", "No fractions at all"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 8)];
  },
  code: [
    ["với mẫu b = 2, 3, …, n:", "for denominators b = 2, 3, …, n:"],
    ["    với tử a = 1, 2, …, b − 1:", "    for numerators a = 1, 2, …, b − 1:"],
    ["        ước chung lớn nhất của a và b là 1:     ghi \"a/b\"", "        greatest common divisor of a and b is 1:     write \"a/b\""],
    ["trả về danh sách", "return the list"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }, answer = [], T = []; for (let b = 2; b <= n; b++) { const ok = [], no = []; for (let a = 1; a < b; a++) { const d = gcd(a, b); if (d === 1) { answer.push(`${a}/${b}`); ok.push(a); } else no.push([a, d]); } if (n <= 9) T.push({ b, ok, no, c: answer.length }); } const all = (n * (n - 1)) / 2, c = answer.length, sm = n <= 9;
    push(0, [`Phân số tối giản có mẫu tới ${num(n)}`, `Lowest-terms fractions up to denominator ${numE(n)}`], [`Liệt kê mọi phân số <b>lớn hơn 0, nhỏ hơn 1</b> với mẫu không quá ${num(n)}, mỗi giá trị <b>một lần</b>, viết ở dạng tối giản.`, `List every fraction <b>above 0 and below 1</b> with denominator at most ${numE(n)}, each value <b>once</b>, in lowest terms.`], { k: 0 });
    push(0, [`Có ${num(c)} phân số`, `${numE(c)} fraction${es(c)}`], c ? [all > c ? `Trong ${num(all)} cặp tử và mẫu, ${num(all - c)} cặp bị bỏ vì rút gọn được.` : "Cặp nào cũng đã tối giản.", all > c ? `Of ${numE(all)} pairs, ${numE(all - c)} ${all - c === 1 ? "is" : "are"} dropped as reducible.` : "Every pair is already in lowest terms."] : ["Mẫu 1 thì không có phân số nào nằm giữa 0 và 1.", "With denominator 1 nothing lies between 0 and 1."], { k: n });
    push(1, ["Ghi hết mọi cặp tử và mẫu?", "Write down every pair?"], all > c ? [`Được ${num(all)} phân số nhưng <b>bị trùng</b>: 1/2 và 2/4 là một. Rút gọn rồi bỏ vào tập hợp thì được, nhưng phiền.`, `That gives ${numE(all)} fractions with <b>duplicates</b>: 1/2 and 2/4 are the same. Reducing them into a set works but is clumsy.`] : ["Khi mẫu từ 4 trở lên sẽ <b>bị trùng</b>: 1/2 và 2/4 là một.", "From denominator 4 on there are <b>duplicates</b>: 1/2 and 2/4 are the same."], { k: 0, tw: 1 });
    push(2, ["Chỉ giữ dạng tối giản", "Keep only lowest terms"], ["Mỗi giá trị có <b>đúng một</b> dạng tối giản. Vậy cứ giữ a/b khi a và b <b>không có ước chung</b> nào lớn hơn 1, tự khắc không trùng.", "Each value has <b>exactly one</b> lowest form. So keep a/b when a and b <b>share no divisor</b> above 1, and duplicates cannot happen."], { k: 0, lines: [0, 1, 2] });
    if (sm) T.forEach((t) => push(2, [`Mẫu ${t.b}: giữ ${t.ok.length} phân số`, `Denominator ${t.b}: keep ${t.ok.length}`], t.no.length ? [`Bỏ ${t.no.slice(0, 3).map(([a, d]) => `${a}/${t.b} (= ${a / d}/${t.b / d})`).join(", ")}${t.no.length > 3 ? ", …" : ""}. Đã có <b>${t.c}</b>.`, `Drop ${t.no.slice(0, 3).map(([a, d]) => `${a}/${t.b} (= ${a / d}/${t.b / d})`).join(", ")}${t.no.length > 3 ? ", …" : ""}. That makes <b>${t.c}</b>.`] : [`Không tử nào chung ước với ${t.b}. Đã có <b>${t.c}</b>.`, `No numerator shares a divisor with ${t.b}. That makes <b>${t.c}</b>.`], { k: t.b, b: t.b, lines: [0, 1, 2] })); else push(2, ["Duyệt từng mẫu", "Go through the denominators"], ["Ước chung tính bằng thuật toán Euclid.", "Common divisors come from Euclid's algorithm."], { k: 0, lines: [0, 1, 2] });
    end([`Có <b>${num(c)}</b> phân số.`, `<b>${numE(c)}</b> fraction${es(c)}.`], ["Khoảng n²/2 cặp, mỗi cặp một lần tính ước chung: <b>O(n² log n)</b>.", "About n²/2 pairs, one divisor check each: <b>O(n² log n)</b>."], ["Muốn khỏi trùng? Chọn cho mỗi giá trị <b>một dạng đại diện duy nhất</b> và chỉ giữ dạng đó.", "To avoid duplicates, pick <b>one standard form</b> for each value and keep only that."], { k: n, lines: [3] });
    return { answer, steps, n, sm, bad: sm ? Array.from({ length: n + 1 }, (_, b) => Array.from({ length: n + 1 }, (_, a) => (a && b ? gcd(a, b) > 1 : false))) : [], out: num(c), outE: numE(c), answer };
  },

  draw(st, g, { n, sm, bad, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều phân số để vẽ)", "(too many fractions to draw)"]); else if (n === 1) note("b", ["(không có phân số nào)", "(no fractions)"], { size: 16 }); else { const m = n - 1, u = Math.min(56, (W - 70) / m), h = 34, x0 = W / 2 - (m * u) / 2 + 20, y0 = y + 6; for (let b = 2; b <= n; b++) { const yy = y0 + (b - 1.5) * h, on = st.b === b, dn = b <= st.k; g.text("b" + b, x0 - 32, yy, [`mẫu ${b}`, `over ${b}`], { size: 13, bold: on, c: on ? "g1" : "soft" }); for (let a = 1; a < b; a++) { const x = x0 + (a - 0.5) * u, no = bad[b][a], tw = st.tw && ((a === 1 && b === 2) || (a === 2 && b === 4)); g.box("f" + b + "_" + a, x, yy, u - 6, h - 6, { t: a + "/" + b, size: Math.min(15, u * 0.36), bold: true, r: 6, c: tw ? "red" : dn ? (no ? "line" : "g2") : "g0", fill: dn && no ? "pane" : "tint", dim: dn && no && !on, on: (on && !no) || !!tw }); if (dn && no) g.line("x" + b + "_" + a, x - u / 2 + 9, yy + 9, x + u / 2 - 9, yy - 9, { c: "red", w: 2.2, layer: 2, dim: !on }); } } y = y0 + m * h + 6; }
    if (st.done) ans([`${out} phân số`, outE]);
    g.text("floor", 0, y, "");
  },
};
