const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 667, Beautiful Arrangement II. Two easy patterns are glued together. Counting upwards uses only the difference 1, and jumping between the two ends of k + 1 numbers gives the differences k, k − 1, … 1. Viewers play, pause, step or scrub, switch language, change speed and try random up to twelve numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2] },
    ex1: { name: ["Nhiều hiệu nhất có thể", "As many differences as possible"], input: [7, 6] },
  },
  expected: (c) => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 12); return [n, r(1, n - 1)];
  },
  code: [
    ["viết 1, 2, …, n − k − 1", "write 1, 2, …, n − k − 1"],
    ["thấp = n − k,     cao = n", "low = n − k,     high = n"],
    ["khi thấp ≤ cao:", "while low ≤ high:"],
    ["    viết thấp,     thấp += 1", "    write low,     low += 1"],
    ["    còn số thì viết cao,     cao −= 1", "    if any is left write high,     high −= 1"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], h = n - k - 1; for (let i = 1; i <= h; i++) answer.push(i); let lo = n - k, hi = n; while (lo <= hi) { answer.push(lo++); if (lo <= hi) answer.push(hi--); } const df = answer.slice(1).map((v, i) => Math.abs(v - answer[i])), ds = [...new Set(df)].sort((a, b) => b - a); if (ds.length !== k || new Set(answer).size !== n || Math.min(...answer) !== 1 || Math.max(...answer) !== n) throw new Error("wrong arrangement"); const sm = n <= 14;
    push(0, [`Xếp 1…${num(n)} để có đúng ${num(k)} hiệu khác nhau`, `Arrange 1…${numE(n)} with exactly ${numE(k)} different gaps`], [`Hiệu là khoảng cách giữa <b>hai số đứng cạnh nhau</b>. Trong cả dãy phải có đúng <b>${num(k)}</b> giá trị hiệu khác nhau. Dãy nào đúng cũng được.`, `A gap is the distance between <b>two neighbours</b>. The whole row must show exactly <b>${numE(k)}</b> different gap value${es(k)}. Any valid row will do.`], { t: 0 });
    push(0, ["Một dãy đúng", "One valid row"], [sm ? `Các hiệu có mặt: ${ds.join(", ")}.` : `Có đúng ${num(ds.length)} giá trị hiệu.`, sm ? `The gaps that occur: ${ds.join(", ")}.` : `Exactly ${numE(ds.length)} gap values.`], { t: n, all: 1 });
    push(1, ["Thử mọi cách xếp?", "Try every order?"], [n <= 12 ? `Có <b>${num([...Array(n)].reduce((a, _, i) => a * (i + 1), 1))}</b> cách xếp ${n} số. Thêm vài số nữa là không thử nổi.` : `Số cách xếp ${num(n)} số thì khổng lồ.`, n <= 12 ? `There are <b>${numE([...Array(n)].reduce((a, _, i) => a * (i + 1), 1))}</b> orders of ${n} numbers. A few more and it is hopeless.` : `The number of orders of ${numE(n)} numbers is huge.`], { t: 0 });
    push(2, ["Hai mẫu dễ ở hai đầu", "Two easy patterns"], ["Đếm lên 1, 2, 3… thì <b>chỉ có hiệu 1</b>. Nhảy qua lại giữa hai đầu, nhỏ nhất, lớn nhất, nhỏ nhì, lớn nhì… thì mỗi bước hiệu <b>giảm đi 1</b>, nên hiệu nào cũng khác nhau.", "Counting up 1, 2, 3… has <b>only the gap 1</b>. Jumping between the ends, smallest, largest, second smallest, second largest… makes the gap <b>shrink by 1</b> each time, so all gaps differ."], { t: 0 });
    push(2, [h ? `Đếm lên tới ${num(h)}` : "Không cần phần đếm lên", h ? `Count up to ${numE(h)}` : "No counting part needed"], [h ? `Chừa lại <b>${num(k + 1)}</b> số lớn nhất, chúng đủ để tạo ${num(k)} hiệu.` : `Cả ${num(n)} số đều cần để tạo ${num(k)} hiệu.`, h ? `Save the <b>${numE(k + 1)}</b> largest numbers, just enough for ${numE(k)} gap${es(k)}.` : `All ${numE(n)} numbers are needed for ${numE(k)} gap${es(k)}.`], { t: h, lines: [0] });
    if (sm) for (let i = h; i < n; i++) { const low = (i - h) % 2 === 0; push(2, [low ? `Lấy số nhỏ nhất còn lại: ${answer[i]}` : `Lấy số lớn nhất còn lại: ${answer[i]}`, low ? `Take the smallest left: ${answer[i]}` : `Take the largest left: ${answer[i]}`], i === h ? [h ? "Nối vào với hiệu 1, không thêm gì mới." : "Bắt đầu từ số nhỏ nhất.", h ? "It joins with the gap 1, nothing new." : "Start with the smallest."] : [`Hiệu <b>${df[i - 1]}</b>.`, `The gap is <b>${df[i - 1]}</b>.`], { t: i + 1, lines: [low ? 3 : 4] }); } else push(2, ["Nhảy qua lại giữa hai đầu", "Jump between the ends"], [`Trên ${num(k + 1)} số cuối.`, `On the last ${numE(k + 1)} numbers.`], { t: 0, lines: [1, 2, 3, 4] });
    push(2, ["Đếm lại", "Count again"], [`Phần nhảy cho các hiệu từ ${num(k)} xuống 1. Phần đếm lên chỉ có hiệu 1, <b>đã có sẵn</b>. Đúng ${num(k)} giá trị.`, `The jumps give the gaps from ${numE(k)} down to 1. The counting part has only the gap 1, <b>already there</b>. Exactly ${numE(k)} value${es(k)}.`], { t: n, all: 1 });
    end(sm ? [`[${answer.join(", ")}]`, `[${answer.join(", ")}]`] : [`Dãy ${num(n)} số.`, `A row of ${numE(n)} numbers.`], ["Viết mỗi số một lần: <b>O(n)</b>.", "Write every number once: <b>O(n)</b>."], ["Bài “dựng một dãy”: tìm <b>hai trường hợp cực đoan</b> dễ làm rồi <b>ghép lại</b>.", "To build something: find <b>two extreme cases</b> that are easy and <b>glue them</b>."], { t: n, all: 1 });
    return { answer, steps, A: sm ? answer : [], df: sm ? df : [], n, k, h, sm, answer };
  },

  draw(st, g, { A, df, n, k, h, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const cw = Math.min(46, (W - 24) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, u = Math.min(20, 170 / Math.max(1, n - 1)), t0 = y + 18, Y = (v) => t0 + (n - v) * u, r = Math.min(cw - 2, 28), G = ["g0", "g1", "g2", "g3", "g4", "red"], C = (d) => (d === 1 ? "soft" : G[(d - 2) % 6]); for (let i = 0; i + 1 < st.t; i++) g.line("l" + i, X(i), Y(A[i]), X(i + 1), Y(A[i + 1]), { c: C(df[i]), w: 3, layer: 0 }); for (let i = 0; i < n; i++) { const on = i < st.t; if (on) g.box("n" + i, X(i), Y(A[i]), r, 24, { t: String(A[i]), size: 14, bold: true, r: 8, c: i < h ? "g0" : (i - h) % 2 ? "g1" : "g2", fill: i === st.t - 1 && !st.all ? "solid" : "tint", on: i === st.t - 1 && !st.all, layer: 1 }); } y = t0 + (n - 1) * u + 28; g.text("gl", W / 2, y + 2, ["hiệu giữa hai số cạnh nhau", "gaps between neighbours"], { size: 12.5, c: "soft" }); const yg = y + 26; for (let i = 0; i + 1 < n; i++) { const on = i + 1 < st.t; g.box("g" + i, X(i) + cw / 2, yg, Math.min(cw - 3, 30), 26, { t: on ? String(df[i]) : "", size: 14, bold: true, r: 6, c: on ? C(df[i]) : "line", fill: on ? "tint" : "pane" }); } y = yg + 20; const D = [...new Set(df.slice(0, Math.max(0, st.t - 1)))].length; note("ct", [`số giá trị khác nhau: ${D}, cần ${k}`, `different values: ${D}, wanted ${k}`], { size: 13, bold: true, c: D === k && st.t === n ? "g2" : "ink" }); }
    if (st.done) ans([`đúng ${k} hiệu`, `exactly ${k} gap${k === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
