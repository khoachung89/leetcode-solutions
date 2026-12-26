const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3560, Find Minimum Log Transportation Cost. Three trucks leave room for one cut only, so at most one log is too long. A product with a fixed sum is smallest when the two parts are as uneven as allowed, so cut off exactly k. Viewers play, pause, step or scrub, switch language, change speed and try random log lengths and truck limits up to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, 5, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, 5, 5] },
    ex1: { name: ["Khúc thứ hai quá dài", "The second log is too long"], input: [3, 11, 6] },
    ex2: { name: ["Không phải cắt", "No cut needed"], input: [4, 4, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const k = r(4, 12), a = Math.random() < .75 ? r(k + 1, 2 * k) : r(1, k), b = r(1, k); return Math.random() < .5 ? [a, b, k] : [b, a, k];
  },
  code: [
    "if n > k:",
    "    return k * (n - k)",
    "if m > k:",
    "    return k * (m - k)",
    "return 0",
  ],

  record([N, M, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [N, M], w = N > K ? 0 : M > K ? 1 : -1, x = w < 0 ? 0 : L[w];
    let answer = 0; if (w >= 0) { answer = Infinity; for (let a = x - K; a <= K; a++) answer = Math.min(answer, a * (x - a)); }
    if ((w < 0 ? 0 : K * (x - K)) !== answer) throw new Error("formula differs from trying every cut");
    const C = []; if (w >= 0) for (let a = x - K; a <= x - a && C.length < 6; a++) C.push([a, x - a]); const h = Math.floor(x / 2), half = h * (x - h), wn = (i, e) => (e ? ["first", "second"][i] : ["thứ nhất", "thứ hai"][i]);
    push(0, ["Hai khúc gỗ, ba xe tải", "Two logs, three trucks"], [`Mỗi xe chở một khúc dài tối đa <b>${num(K)}</b>. Cắt một khúc thành hai phần a và b thì tốn <b>a × b</b>.`, `Each truck takes one piece of length at most <b>${numE(K)}</b>. Cutting a log into parts a and b costs <b>a × b</b>.`], { m: 0 });
    push(0, [`Chi phí nhỏ nhất: ${num(answer)}`, `The smallest cost: ${numE(answer)}`], w < 0 ? [`Cả hai khúc đều không dài quá ${num(K)}, nên không phải cắt.`, `Neither log is longer than ${numE(K)}, so nothing is cut.`] : [`Cắt khúc dài ${num(x)} thành <b>${num(K)} và ${num(x - K)}</b>: ${num(K)} × ${num(x - K)} = ${num(answer)}.`, `Cut the log of length ${numE(x)} into <b>${numE(K)} and ${numE(x - K)}</b>: ${numE(K)} × ${numE(x - K)} = ${numE(answer)}.`], { m: 0, cut: w < 0 ? 0 : K, good: 1 });
    push(1, ["Cắt đôi ở giữa cho công bằng?", "Cut in the middle, to be fair?"], w < 0 ? ["Ở đây chưa cần cắt. Nhưng nếu phải cắt, cắt giữa cho tích <b>lớn nhất</b>: 5 × 5 = 25, còn 3 × 7 = 21.", "No cut is needed here. But when one is, the middle gives the <b>largest</b> product: 5 × 5 = 25, while 3 × 7 = 21."] : half > answer ? [`${num(h)} × ${num(x - h)} = <b>${num(half)}</b>, đắt hơn ${num(answer)}. Cắt ở giữa cho tích <b>lớn nhất</b>, ngược hẳn điều ta cần.`, `${numE(h)} × ${numE(x - h)} = <b>${numE(half)}</b>, more than ${numE(answer)}. The middle gives the <b>largest</b> product, the opposite of what we want.`] : [`Với khúc này chỉ có một cách cắt, tốn ${num(half)}. Nhưng thường thì cắt giữa cho tích <b>lớn nhất</b>: 5 × 5 = 25, còn 3 × 7 = 21.`, `This log can be cut in only one way, for ${numE(half)}. In general the middle gives the <b>largest</b> product: 5 × 5 = 25, while 3 × 7 = 21.`], { m: 0, cut: w < 0 ? 0 : x - h, bad: 1 });
    push(1, ["Hai phần càng lệch, tích càng nhỏ", "The more uneven the parts, the smaller the product"], [`Tổng hai phần không đổi. Nên cắt thật lệch, nhưng phần dài <b>không được quá ${num(K)}</b> để còn lên xe.`, `The two parts always add up to the same length. So cut very unevenly, but the long part <b>must not exceed ${numE(K)}</b>, or no truck takes it.`], { m: 0 });
    push(2, ["Ba xe: cắt nhiều nhất một lần", "Three trucks: one cut at most"], [`Hai khúc cùng dài hơn ${num(K)} thì cần bốn xe. Đề hứa luôn chở được, nên <b>nhiều nhất một khúc</b> quá dài.`, `If both logs were longer than ${numE(K)} we would need four trucks. The problem promises it can be done, so <b>at most one log</b> is too long.`], { m: 1, chk: -1 });
    for (let i = 0; i < 2; i++) { const big = L[i] > K; push(2, [`Khúc ${wn(i)}: ${num(L[i])} ${big ? ">" : "≤"} ${num(K)}`, `The ${wn(i, 1)} log: ${numE(L[i])} ${big ? ">" : "≤"} ${numE(K)}`], big ? ["Quá dài, <b>phải cắt</b> thành hai phần.", "Too long, it <b>must be cut</b> in two."] : ["Vừa một xe, để nguyên.", "It fits one truck, leave it whole."], { m: 1, chk: i, lines: [i * 2] }); if (big) break; }
    if (w >= 0) { C.forEach(([a, b], i) => push(2, [`${num(a)} × ${num(b)} = ${num(a * b)}`, `${numE(a)} × ${numE(b)} = ${numE(a * b)}`], i ? [`Bớt lệch đi, tích <b>tăng</b> thêm ${num(a * b - C[i - 1][0] * C[i - 1][1])}.`, `Less uneven, and the product <b>grows</b> by ${numE(a * b - C[i - 1][0] * C[i - 1][1])}.`] : [`Lệch nhất có thể: phần dài đúng bằng <b>${num(K)}</b>, phần còn lại ${num(x)} − ${num(K)} = ${num(a)}.`, `As uneven as allowed: the long part is exactly <b>${numE(K)}</b>, the rest is ${numE(x)} − ${numE(K)} = ${numE(a)}.`], { m: 2, k: i, cut: b, lines: [w * 2 + 1] })); push(2, ["Chất lên ba xe", "Load the three trucks"], [`Rẻ nhất là cắt ra đúng ${num(K)}. Ba khúc, ba xe, khúc nào cũng vừa.`, `Cutting off exactly ${numE(K)} is cheapest. Three pieces, three trucks, and each piece fits.`], { m: 3, k: C.length, cut: K, good: 1, lines: [w * 2 + 1] }); }
    else push(2, ["Không khúc nào phải cắt", "No log has to be cut"], ["Hai khúc lên hai xe, xe thứ ba để trống. Chi phí <b>0</b>.", "Two logs go on two trucks, the third stays empty. The cost is <b>0</b>."], { m: 3, lines: [4] });
    end([`Chi phí nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest cost is <b>${numE(answer)}</b>.`], ["Vài phép so sánh và một phép nhân: <b>O(1)</b>. Tích có thể tới 10 tỉ, cần số 64 bit.", "A few comparisons and one multiplication: <b>O(1)</b>. The product can reach 10 billion, so use 64-bit integers."], ["Tổng cố định: tích <b>lớn nhất</b> khi chia đều, <b>nhỏ nhất</b> khi chia lệch nhất. Đếm số xe trước giúp loại trường hợp khó.", "With a fixed sum, the product is <b>largest</b> when split evenly and <b>smallest</b> when split most unevenly. Counting trucks first removes the hard cases."], { m: 3, k: C.length, cut: w < 0 ? 0 : K, good: 1 });
    return { answer, steps, L, K, w, x, C };
  },

  draw(st, g, { L, K, w, x, C, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = (W - 20) / Math.max(L[0], L[1], K), x0 = 10, f = (v) => [String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."), String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",")];
    g.text("kt", Math.min(W - 58, Math.max(58, x0 + K * u)), y + 13, ["xe chở tối đa " + f(K)[0], "truck limit " + f(K)[1]], { size: 13.5, bold: true, c: "g3" }); g.line("kl", x0 + K * u, y + 26, x0 + K * u, y + 112, { c: "g3", w: 2, dash: true, layer: 2 });
    L.forEach((v, i) => { const yy = y + 45 + i * 44, cut = st.cut && i === w, now = st.chk === i, c = cut ? (st.bad ? "red" : st.good ? "g2" : "g1") : now ? (v > K ? "red" : "g2") : "g0"; const P = cut ? [st.cut, v - st.cut] : [v]; let a = x0; P.forEach((p, j) => { g.box("l" + i + "_" + j, a + p * u / 2, yy, Math.max(5, p * u - (cut ? 5 : 0)), 32, { t: "", r: 6, c, on: now || cut }); if (p * u > 16) { const mid = a + p * u / 2, kx = x0 + K * u; g.text("lt" + i + "_" + j, Math.abs(mid - kx) < 22 && p * u > 80 ? kx - 26 : mid, yy, f(p), { size: 16, bold: true, c: "ink" }); } a += p * u; }); });
    y += 120;
    if (st.m === 2 || (st.m === 3 && w >= 0)) { const n = Math.min(C.length, st.k + 1), hh = 28; for (let i = 0; i < C.length; i++) { if (i >= n) continue; const [a, b] = C[i], win = st.m === 3 && !i; g.box("c" + i, W / 2, y + 14, Math.min(W - 10, 220), hh - 3, { t: [`${f(a)[0]} × ${f(b)[0]} = ${f(a * b)[0]}`, `${f(a)[1]} × ${f(b)[1]} = ${f(a * b)[1]}`], size: 15.5, bold: true, r: 6, c: win ? "g2" : i === st.k ? "g1" : "line", on: i === st.k || win, ink: "ink" }); y += hh; } y += 6; }
    if (st.m === 3) { const P = w < 0 ? [L[0], L[1], null] : [K, x - K, L[1 - w]], tw = (W - 16) / 3; P.forEach((p, i) => { const cx = 8 + (i + .5) * tw; g.box("t" + i, cx, y + 18, tw - 10, 30, { t: p === null ? ["trống", "empty"] : f(p), size: 15, bold: true, r: 5, c: p === null ? "line" : "g2", dash: p === null, ink: "ink" }); g.box("wa" + i, cx - tw * .25, y + 38, 12, 12, { t: "", r: 6, c: "ink", fill: "solid" }); g.box("wb" + i, cx + tw * .25, y + 38, 12, 12, { t: "", r: 6, c: "ink", fill: "solid" }); }); y += 52; }
    if (st.done) ans(f(answer));
    g.text("floor", 0, y, "");
  },
};
