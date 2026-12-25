const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2400, Number of Ways to Reach a Position After Exactly k Steps. Each row of the picture is one more step, and each place adds the two places diagonally above it. That is Pascal's triangle, so the answer is a single binomial number. Viewers play, pause, step or scrub, switch language, change speed and try random small starts, ends and step counts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 4, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 2, 3] },
    ex1: { name: ["Sai tính chẵn lẻ", "Wrong parity"], input: [2, 5, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 8), r(1, 8), r(1, 6)];
  },
  code: [
    ["d = khoảng cách từ đầu tới đích", "d = distance from start to end"],
    ["d > k   hoặc   k − d lẻ:   trả về 0", "d > k   or   k − d is odd:   return 0"],
    ["r = (k + d) / 2          (số bước đi về phía đích)", "r = (k + d) / 2          (steps taken toward the end)"],
    ["hàng 0 của tam giác Pascal = 1", "row 0 of Pascal's triangle = 1"],
    ["với mỗi bước từ 1 tới k:   mỗi ô = tổng hai ô chéo phía trên", "for each step from 1 to k:   each cell = sum of the two diagonally above"],
    ["trả về C(k, r)          (chia lấy dư cho 10⁹ + 7)", "return C(k, r)          (modulo 10⁹ + 7)"],
  ],

  record([s, t, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M0 = 1000000007, d = Math.abs(t - s), far = d > k, odd = !far && (k - d) % 2 === 1, no = far || odd, rt = (k + d) / 2; let answer = 0; if (!no) { const q = Array(rt + 1).fill(0); q[0] = 1; for (let i = 1; i <= k; i++) for (let j = Math.min(i, rt); j > 0; j--) q[j] = (q[j] + q[j - 1]) % M0; answer = q[rt]; } const sm = k <= 6 && d <= 9;
    push(0, [`Đi đúng ${num(k)} bước từ ${num(s)} tới ${num(t)}`, `Exactly ${numE(k)} step${es(k)} from ${numE(s)} to ${numE(t)}`], ["Mỗi bước sang trái hoặc sang phải 1 đơn vị. Có bao nhiêu <b>dãy bước</b> khác nhau?", "Each step goes 1 left or 1 right. How many different <b>step sequences</b> are there?"], { u: 0 });
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], no ? [far ? "Đích ở quá xa." : "Số bước thừa ra là số lẻ, không quay lại được.", far ? "The end is too far away." : "The spare steps are odd in number, so they cannot cancel."] : [`Phải có đúng ${num(rt)} bước về phía đích và ${num(k - rt)} bước ngược lại.`, `It takes exactly ${numE(rt)} step${es(rt)} toward the end and ${numE(k - rt)} back.`], { u: 0 });
    push(1, ["Liệt kê mọi dãy bước?", "List every step sequence?"], k <= 20 ? [`Có 2<sup>${k}</sup>`.replace(/<sup>.*/, `^${k} = <b>${num(2 ** k)}</b> dãy. Với k = 1.000 thì con số này dài 302 chữ số.`), `There are 2^${k} = <b>${numE(2 ** k)}</b> sequences. For k = 1,000 that number has 302 digits.`] : ["Có 2^k dãy. Với k = 1.000 thì con số này dài 302 chữ số.", "There are 2^k sequences. For k = 1,000 that number has 302 digits."], { u: 0 });
    push(2, ["Thứ tự không đổi điểm đến", "The order does not change where you land"], ["Chỉ <b>số bước mỗi chiều</b> là quan trọng. Đếm số cách bằng cách cộng dồn: muốn tới một chỗ thì phải từ hai chỗ kề bên.", "Only <b>how many steps go each way</b> matters. Count by adding up: every place is reached from its two neighbours."], { u: 0, lines: [0] });
    push(2, no ? (far ? [`Xa ${num(d)} mà chỉ có ${num(k)} bước`, `${numE(d)} away with only ${numE(k)} step${es(k)}`] : [`${num(k)} − ${num(d)} là số lẻ`, `${numE(k)} − ${numE(d)} is odd`]) : [`Cần ${num(rt)} bước về phía đích`, `${numE(rt)} step${es(rt)} toward the end`], no ? ["Không thể tới đúng chỗ: trả về <b>0</b>.", "It cannot land there: return <b>0</b>."] : [`(${num(k)} + ${num(d)}) / 2 = <b>${num(rt)}</b>. Kết quả là số cách chọn ${num(rt)} trong ${num(k)} bước.`, `(${numE(k)} + ${numE(d)}) / 2 = <b>${numE(rt)}</b>. The answer is the ways to choose ${numE(rt)} of ${numE(k)} step${es(k)}.`], { u: 0, lines: no ? [1] : [1, 2] });
    if (sm) for (let i = 1; i <= k; i++) push(2, [`Sau ${i} bước`, `After ${i} step${es(i)}`], i === 1 ? ["Chỉ có thể đứng ở hai chỗ kề bên, mỗi chỗ một cách.", "Only the two neighbours are possible, one way each."] : i === k && no ? ["Đích <b>không có số nào</b>.", "The end place <b>holds nothing</b>."] : ["Mỗi ô bằng <b>tổng hai ô chéo phía trên</b>.", "Each cell is the <b>sum of the two diagonally above</b>."], { u: i, lines: [3, 4] }); else if (!no) push(2, ["Tính hàng thứ k của tam giác Pascal", "Compute row k of Pascal's triangle"], ["Chỉ có phép cộng nên không lo tràn số.", "Only additions, so nothing overflows."], { lines: [3, 4] });
    end([`Số cách: <b>${num(answer)}</b>.`, `Ways: <b>${numE(answer)}</b>.`], ["Tính từng hàng Pascal: <b>O(k²)</b>.", "Row by row of Pascal's triangle: <b>O(k²)</b>."], ["Đi trái phải mà thứ tự không quan trọng? Đó là <b>tổ hợp</b>.", "Left and right steps where order does not matter? That is a <b>binomial</b> count."], { u: k, lines: [no ? 1 : 5] });
    return { answer, steps, s, t, k0: k, sm, no, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, t, k0, sm, no, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều bước để vẽ)", "(too many steps to draw)"]); else { const lo = Math.min(s - k0, t), hi = Math.max(s + k0, t), m = hi - lo + 1, cw = Math.min(40, (W - 58) / m), h = 29, x0 = W / 2 + 22 - (cw * m) / 2, X = (v) => x0 + (v - lo + 0.5) * cw, y0 = y + 30, Y = (i) => y0 + i * h, bin = (i, j) => { let c = 1; for (let q = 1; q <= j; q++) c = (c * (i - q + 1)) / q; return Math.round(c); }; for (let v = lo; v <= hi; v++) g.text("p" + v, X(v), y + 7, String(v).replace("-", "−"), { size: 12.5, bold: v === s || v === t, c: v === s ? "g0" : v === t ? "g1" : "soft" }); g.box("tc", X(t), Y(k0 / 2), cw - 2, h * (k0 + 1), { c: "g1", fill: "none", dash: true, layer: 0, r: 6 }); for (let i = 0; i <= k0; i++) { g.text("r" + i, Math.max(20, x0 - 24), Y(i), ["bước " + i, "step " + i], { size: 12, c: i <= st.u ? "ink" : "soft" }); if (i > st.u) continue; for (let j = 0; j <= i; j++) { const v = s - i + 2 * j, hit = i === k0 && v === t; if (i === st.u && i && !st.done) { if (j > 0) g.line(`a${i}_${j}`, X(v - 1), Y(i - 1) + 10, X(v), Y(i) - 10, { c: "g0", w: 1.6 }); if (j < i) g.line(`b${i}_${j}`, X(v + 1), Y(i - 1) + 10, X(v), Y(i) - 10, { c: "g0", w: 1.6 }); } g.box(`c${i}_${j}`, X(v), Y(i), Math.max(cw - 4, 21), h - 6, { t: String(bin(i, j)), size: 13.5, bold: true, r: 5, c: hit ? "g2" : i === st.u ? "g0" : "soft", fill: hit ? "solid" : "tint", on: i === st.u && !st.done }); } } y = Y(k0) + h / 2 + 4; note("lg", ["xanh: điểm đầu, cam: đích", "blue: the start, orange: the end"], { size: 12.5 }); }
    if (st.done) ans([`${out} cách`, `${outE} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
