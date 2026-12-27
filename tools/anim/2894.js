const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2894, Divisible and Non-divisible Sums Difference. The non-multiples add up to T - D, where T is the sum of 1..n and D the sum of the multiples of m, so the answer is T - 2D, and both sums have a closed formula. Viewers play, pause, step or scrub, switch language, change speed and try random values of n up to 12 and m up to 6.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, 3] },
    ex1: { name: ["m lớn hơn n", "m is larger than n"], input: [5, 6] },
    ex2: { name: ["Số nào cũng chia hết", "Everything is a multiple"], input: [5, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(5, 12), r(1, 6)];
  },
  code: [
    "total = n * (n + 1) // 2",
    "k = n // m",
    "divisible = m * k * (k + 1) // 2",
    "return total - 2 * divisible",
  ],

  record([n, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let a = 0, b = 0; for (let i = 1; i <= n; i++) if (i % m) a += i; else b += i;
    const T = n * (n + 1) / 2, k = Math.floor(n / m), D = m * k * (k + 1) / 2, answer = T - 2 * D; if (answer !== a - b || D !== b) throw new Error("the formula differs from adding one by one");
    const mul = Array.from({ length: k }, (_, i) => (i + 1) * m), J = (l) => (l.length > 12 ? l.slice(0, 11).join(" + ") + " + …" : l.join(" + "));
    push(0, [`Chia 1 đến ${num(n)} thành hai nhóm`, `Split 1 to ${numE(n)} into two groups`], [`Một nhóm là các số <b>chia hết cho ${num(m)}</b>, nhóm kia là các số còn lại. Lấy tổng nhóm <b>không chia hết</b> trừ tổng nhóm chia hết.`, `One group holds the <b>multiples of ${numE(m)}</b>, the other holds the rest. Take the sum of the <b>non-multiples</b> minus the sum of the multiples.`], {});
    push(0, [`Đáp án: ${num(a)} − ${num(b)} = ${num(answer)}`, `The answer: ${numE(a)} − ${numE(b)} = ${numE(answer)}`], answer < 0 ? ["Hiệu có thể <b>âm</b>, vì nhóm chia hết lớn hơn.", "The difference can be <b>negative</b>, because the multiples weigh more."] : [k ? "Hai thanh bên dưới dài đúng bằng hai tổng." : "Không có bội nào, nên không phải trừ gì.", k ? "The two bars below are as long as the two sums." : "There are no multiples, so nothing is subtracted."], { a, b, r: 1 });
    push(1, ["Lấy tổng tất cả trừ tổng các bội?", "Everything minus the multiples?"], k ? [`${num(T)} − ${num(D)} = <b>${num(T - D)}</b>, chưa phải đáp án. Đó mới chỉ là tổng nhóm không chia hết, còn phải trừ nhóm chia hết <b>thêm một lần</b>.`, `${numE(T)} − ${numE(D)} = <b>${numE(T - D)}</b> is not the answer yet. That is only the sum of the non-multiples; the multiples must be subtracted <b>once more</b>.`] : ["Ở đây không có bội nào nên trừ mấy lần cũng thế. Có bội thì phép này mới chỉ cho tổng nhóm không chia hết, <b>còn thiếu một lần trừ</b>.", "Here there are no multiples, so it makes no difference. Otherwise this gives only the sum of the non-multiples, <b>one subtraction short</b>."], { a, only: 1 });
    push(1, ["Chỉ cần hai tổng, không cần xét từng số", "Two sums are enough, no need to visit each number"], ["Gọi <b>T</b> là tổng tất cả, <b>D</b> là tổng các bội. Đáp án là (T − D) − D = <b>T − 2D</b>, và cả hai đều có công thức.", "Let <b>T</b> be the sum of everything and <b>D</b> the sum of the multiples. The answer is (T − D) − D = <b>T − 2D</b>, and both have a formula."], {});
    push(2, [`T = ${num(n)} × ${num(n + 1)} : 2 = ${num(T)}`, `T = ${numE(n)} × ${numE(n + 1)} ÷ 2 = ${numE(T)}`], [`Ghép số đầu với số cuối, cặp nào cũng được ${num(n + 1)}.`, `Pair the first with the last: every pair adds up to ${numE(n + 1)}.`], { T, all: 1, lines: [0] });
    push(2, k ? [`Có ${num(k)} bội của ${num(m)}`, `There ${k === 1 ? "is" : "are"} ${numE(k)} multiple${es(k)} of ${numE(m)}`] : [`Không có bội nào của ${num(m)}`, `No multiples of ${numE(m)}`], [`${num(n)} : ${num(m)} lấy phần nguyên được <b>${num(k)}</b>${k ? ": " + mul.slice(0, 12).map(num).join(", ") : ""}.`, `${numE(n)} ÷ ${numE(m)} rounded down is <b>${numE(k)}</b>${k ? ": " + mul.slice(0, 12).map(numE).join(", ") : ""}.`], { T, hot: 1, lines: [1] });
    push(2, [`D = ${num(D)}`, `D = ${numE(D)}`], k ? [`${J(mul)} = ${num(m)} × (${J(mul.map((_, i) => i + 1))}) = <b>${num(D)}</b>. Lại là tổng 1 đến ${num(k)}.`, `${J(mul)} = ${numE(m)} × (${J(mul.map((_, i) => i + 1))}) = <b>${numE(D)}</b>. The sum of 1 to ${numE(k)} again.`] : ["Không có bội nào nên tổng là 0.", "No multiples, so the sum is 0."], { T, b, hot: 1, lines: [2] });
    push(2, [`Nhóm không chia hết: ${num(T)} − ${num(D)} = ${num(a)}`, `The non-multiples: ${numE(T)} − ${numE(D)} = ${numE(a)}`], ["Bỏ các bội khỏi tổng tất cả.", "Take the multiples out of the total."], { T, a, b, lines: [3] });
    push(2, [`Trừ D lần nữa: ${num(a)} − ${num(D)} = ${num(answer)}`, `Subtract D again: ${numE(a)} − ${numE(D)} = ${numE(answer)}`], ["Đó chính là phần <b>chênh nhau</b> của hai thanh.", "That is exactly the <b>gap</b> between the two bars."], { T, a, b, r: 1, lines: [3] });
    end([`${num(T)} − 2 × ${num(D)} = <b>${num(answer)}</b>.`, `${numE(T)} − 2 × ${numE(D)} = <b>${numE(answer)}</b>.`], ["Vài phép nhân chia: <b>O(1)</b>, dù n lớn bao nhiêu. Cộng từng số thì tốn O(n).", "A few multiplications and divisions: <b>O(1)</b>, however large n is. Adding one by one takes O(n)."], ["Các bội của m là m × (1, 2, 3, …). Rút m ra ngoài thì chỉ còn tổng <b>1 đến k</b>.", "The multiples of m are m × (1, 2, 3, …). Take m out and only the sum <b>1 to k</b> remains."], { T, a, b, r: 1, lines: [3] });
    return { answer, steps, n, m, T, mx: Math.max(a, b) };
  },

  draw(st, g, { n, m, T, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), per = n > 8 ? Math.ceil(n / 2) : n;
    for (let q = 0; q < n; q += per) { const l = Array.from({ length: Math.min(per, n - q) }, (_, i) => q + i + 1); cells("c" + q + "_", l, (v) => (st.all ? "g3" : v % m === 0 ? (st.only ? "line-" : st.hot ? "g1#" : "g1") : st.hot ? "g0-" : "g0"), { max: 46, h: 34, idx: false }); y -= 4; }
    y += 8;
    note("t", st.T === undefined ? [" ", " "] : [`tất cả: T = ${T}`, `everything: T = ${T}`], { size: 15, bold: true, c: "g3" });
    const x0 = 14, w = W - 28, sc = w / Math.max(1, mx), bar = (k, v, c, lab) => { g.text(k + "l", x0, y + 8, v === undefined ? "" : g.t(lab) + ": " + v, { size: 14, bold: true, a: "start", c }); if (v !== undefined) g.line(k + "z", x0, y + 18, x0, y + 42, { c: "soft", w: 2 }); if (v > 0) g.box(k, x0 + v * sc / 2, y + 30, v * sc, 22, { t: "", r: 4, c, fill: "tint" }); y += 50; };
    const top = y; bar("na", st.a, "g0", ["không chia hết", "non-multiples"]); bar("di", st.b, "g1", ["chia hết", "multiples"]);
    if (st.r) { const lo = Math.min(st.a, st.b), hi = Math.max(st.a, st.b), up = st.a >= st.b; if (hi > lo) { const yy = up ? top + 30 : top + 80, gw = (hi - lo) * sc; g.box("gap", x0 + (lo + hi) / 2 * sc, yy, gw, 22, { t: gw > 30 ? M(st.a - st.b) : "", size: 15, bold: true, r: 4, c: "g2", fill: "solid" }); } }
    if (st.done) ans(M(answer));
    g.text("floor", 0, y, "");
  },
};
