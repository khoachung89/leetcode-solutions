const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3658, GCD of Odd and Even Sums. The first n odd numbers build an n by n square and the first n even numbers build an n by n + 1 rectangle. Their difference is n and n divides both, so the greatest common divisor is n. Viewers play, pause, step or scrub, switch language, change speed and try random values of n from 2 to 6.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4] },
    ex1: { name: ["Chỉ một số mỗi bên", "One number on each side"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 6)];
  },
  code: [
    "sum_odd = n * n           # 1 + 3 + ... + (2n - 1)",
    "sum_even = n * (n + 1)    # 2 + 4 + ... + 2n",
    "return gcd(sum_odd, sum_even)    # always n",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let so = 0, se = 0; for (let k = 1; k <= n; k++) { so += 2 * k - 1; se += 2 * k; } let a = so, b = se; while (b) [a, b] = [b, a % b]; const answer = a;
    const few = n <= 12, od = Array.from({ length: Math.min(n, 12) }, (_, i) => 2 * i + 1), ev = od.map((v) => v + 1), list = (L, f) => L.join(" + ") + (few ? "" : ` + … + ${f(L === od ? 2 * n - 1 : 2 * n)}`);
    push(0, [`${num(n)} số lẻ đầu, ${num(n)} số chẵn đầu`, `The first ${numE(n)} odd and ${numE(n)} even`], [`Cộng riêng các số lẻ: ${list(od, num)}. Cộng riêng các số chẵn: ${list(ev, num)}. Tìm <b>ước chung lớn nhất</b> của hai tổng.`, `Add the odd ones: ${list(od, numE)}. Add the even ones: ${list(ev, numE)}. Find the <b>greatest common divisor</b> of the two sums.`], { k: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [`Hai tổng là ${num(so)} và ${num(se)}. Số lớn nhất chia hết cả hai là <b>${num(answer)}</b>.`, `The sums are ${numE(so)} and ${numE(se)}. The largest number that divides both is <b>${numE(answer)}</b>.`], { k: 0, sums: true });
    push(1, ["Cộng từng số rồi thử mọi ước?", "Add one by one, then try every divisor?"], [`Với n = 1.000 là cộng 2.000 số, rồi thử tới cả triệu ước. Ra đúng, nhưng <b>không thấy vì sao</b> đáp án lại là ${num(answer)}.`, `For n = 1,000 that is 2,000 additions, then up to a million divisors to try. It is right, but it <b>hides why</b> the answer is ${numE(answer)}.`], { k: 0, sums: true });
    push(1, ["Xếp các số thành hình", "Lay the numbers out as shapes"], ["Mỗi số là một lớp ô bọc ngoài lớp trước. Số lẻ xếp thành <b>hình vuông</b>, số chẵn thành <b>hình chữ nhật</b>.", "Each number is a layer of cells around the one before. The odd ones make a <b>square</b>, the even ones a <b>rectangle</b>."], { k: 0, shape: true });
    for (let k = 1; k <= Math.min(n, 12); k++) push(2, [`Thêm ${2 * k - 1} ô lẻ và ${2 * k} ô chẵn`, `Add ${2 * k - 1} odd and ${2 * k} even`], [`Bên trái: ${k} × ${k} = <b>${k * k}</b>. Bên phải: ${k} × ${k + 1} = <b>${k * (k + 1)}</b>.`, `Left: ${k} × ${k} = <b>${k * k}</b>. Right: ${k} × ${k + 1} = <b>${k * (k + 1)}</b>.`], { k, now: k, lines: [0, 1] });
    push(2, [`${num(n)} chia hết cả hai`, `${numE(n)} divides both`], [`Mỗi cột cao ${num(n)} ô: bên trái có ${num(n)} cột, bên phải có ${num(n + 1)} cột.`, `Every column is ${numE(n)} high: ${numE(n)} column${es(n)} on the left, ${numE(n + 1)} on the right.`], { k: n, col: true, lines: [2] });
    push(2, [`Không số nào lớn hơn ${num(n)}`, `Nothing larger than ${numE(n)}`], [`Ước chung nào cũng phải chia hết <b>hiệu</b> hai tổng: ${num(se)} − ${num(so)} = <b>${num(n)}</b>, đúng một cột dư. Nên không thể vượt ${num(n)}.`, `Any common divisor must also divide the <b>difference</b>: ${numE(se)} − ${numE(so)} = <b>${numE(n)}</b>, the one extra column. So it cannot exceed ${numE(n)}.`], { k: n, col: true, extra: true, lines: [2] });
    if (answer !== n) throw new Error("Euclid differs from n");
    end([`Ước chung lớn nhất là <b>${num(answer)}</b>, chính là n.`, `The greatest common divisor is <b>${numE(answer)}</b>, which is n itself.`], ["Có thể trả luôn n: <b>O(1)</b>. Chạy Euclid trên hai công thức cũng chỉ vài bước.", "You can return n directly: <b>O(1)</b>. Running Euclid on the two formulas also takes only a few steps."], ["Tổng n số lẻ đầu là <b>n²</b>, tổng n số chẵn đầu là <b>n(n + 1)</b>. Hai số liền nhau n và n + 1 không có ước chung nào ngoài 1.", "The first n odd numbers sum to <b>n²</b>, the first n even ones to <b>n(n + 1)</b>. Neighbours n and n + 1 share no divisor but 1."], { k: n, col: true, lines: [2] });
    return { answer, steps, n, so, se };
  },

  draw(st, g, { n, so, se, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!st.k && !st.shape) { const L = Array.from({ length: n }, (_, i) => 2 * i + 1); note("h1", st.sums ? [`các số lẻ, tổng ${so}`, `the odd numbers, sum ${so}`] : ["các số lẻ", "the odd numbers"], { size: 14.5, bold: true, c: "g0" }); cells("o", L, () => "g0", { idx: false }); y += 8; note("h2", st.sums ? [`các số chẵn, tổng ${se}`, `the even numbers, sum ${se}`] : ["các số chẵn", "the even numbers"], { size: 14.5, bold: true, c: "g3" }); cells("e", L.map((v) => v + 1), () => "g3", { idx: false }); if (st.sums) note("gc", [`ước chung lớn nhất: ${answer}`, `greatest common divisor: ${answer}`], { size: 15, bold: true, c: "g2" }); return; }
    const c = Math.min(30, (W - 40) / (2 * n + 1)), gap = 26, tot = (2 * n + 1) * c + gap, xL = (W - tot) / 2, xR = xL + n * c + gap, full = st.k === n, know = st.sums || full;
    const lab = (k, cx, a, b) => { g.text(k + "1", cx, y + 10, a, { size: 13.5 }); g.text(k + "2", cx, y + 30, b, { size: 15, bold: true, c: k === "l" ? "g0" : "g3" }); };
    const kk = st.k, cl = Math.max(38, Math.min(xL + n * c / 2, W)), cr = Math.min(W - 40, Math.max(xR + (n + 1) * c / 2, cl + 76));
    lab("l", cl, ["tổng lẻ", "odd sum"], know ? String(so) : kk ? String(kk * kk) : "?"); lab("r", cr, ["tổng chẵn", "even sum"], know ? String(se) : kk ? String(kk * (kk + 1)) : "?");
    y += 46;
    const cell = (k, x0, i, j, s, hue) => { const on = s <= st.k; g.box(k + i + "_" + j, x0 + (j + .5) * c, y + (i + .5) * c, c - 3, c - 3, { t: "", r: 4, c: !on ? "line" : st.now === s ? "g1" : st.extra && k === "R" && j === n ? "red" : st.col && j % 2 ? "g2" : hue, fill: on ? (st.now === s || st.col ? "solid" : "tint") : "pane", dim: !on }); };
    for (let i = 0; i < n; i++) for (let j = 0; j <= n; j++) { if (j < n) cell("L", xL, i, j, Math.max(i, j) + 1, "g0"); cell("R", xR, i, j, Math.max(i + 1, j), "g3"); }
    y += n * c + 8;
    if (st.done) ans(String(answer)); else note("b", st.extra ? ["cột đỏ là phần dư ra", "the red column is the difference"] : st.col ? [`mỗi cột cao ${n} ô`, `each column is ${n} high`] : st.now ? ["màu cam: lớp vừa thêm", "orange: the layer just added"] : [" ", " "], { size: 14 });
    g.text("floor", 0, y, "");
  },
};
