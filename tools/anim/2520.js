const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2520, Count the Digits That Divide a Number. Peel digits off a copy of the number with the remainder by 10 and test each one against the untouched original. Viewers play, pause, step or scrub, switch language, change speed and try random numbers without zeros.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1432] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1248] },
    ex1: { name: ["Chữ số lặp lại", "A repeated digit"], input: [121] },
    ex2: { name: ["Không chữ số nào", "No digit at all"], input: [23] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [+arr(r(1, 6), () => r(1, 9)).join("")];
  },
  code: [
    "count = 0",
    "x = num",
    "while x > 0:",
    "    if num % (x % 10) == 0:",
    "        count += 1",
    "    x //= 10",
    "return count",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = String(N).split("").map(Number), k = D.length, ok = D.map((d) => N % d === 0);
    let x = N, answer = 0, wrong = 0; const S = [], W2 = D.map(() => 0);
    for (let i = k - 1; x > 0; i--) { const d = x % 10, good = N % d === 0; if (good) answer++; if (x % d === 0) { wrong++; W2[i] = 1; } S.push({ i, d, x, good, c: answer }); x = Math.floor(x / 10); }
    if (answer !== ok.filter(Boolean).length) throw new Error("recorded run differs from the text digits");
    const none = D.map(() => 0), last = ok.map((v) => (v ? 1 : 2)), miss = S.find((q) => q.good && q.x % q.d), extra = S.find((q) => !q.good && q.x % q.d === 0);
    push(0, ["Bao nhiêu chữ số chia hết số này?", "How many digits divide the number?"], [`Mỗi chữ số của ${num(N)} được thử một lần, <b>chữ số lặp lại vẫn tính riêng</b>. Đề hứa không có chữ số 0.`, `Every digit of ${numE(N)} is tried, and <b>repeated digits count separately</b>. There is never a 0.`], { m: none });
    push(0, [`Đáp án: ${answer} chữ số`, `The answer: ${answer} digit${es(answer)}`], [answer === k ? (k === 1 ? "Số có một chữ số luôn chia hết cho chính nó." : `Cả ${k} chữ số đều chia hết ${num(N)}.`) : answer ? `${num(N)} chia hết cho: ${D.filter((_, i) => ok[i]).join(", ")}.` : `${num(N)} không chia hết cho chữ số nào của nó.`, answer === k ? (k === 1 ? "A one-digit number always divides itself." : `All ${k} digits divide ${numE(N)}.`) : answer ? `${numE(N)} can be divided by: ${D.filter((_, i) => ok[i]).join(", ")}.` : `${numE(N)} cannot be divided by any of its digits.`], { m: last });
    push(1, wrong === answer ? ["Đừng thử với số đang bị rút ngắn", "Do not test the shrinking number"] : [`Thử với số đang bị rút ngắn: ra ${wrong}, sai`, `Testing the shrinking number gives ${wrong}, wrong`], miss ? [`Lấy chữ số ${miss.d} khi chỉ còn ${num(miss.x)}: ${num(miss.x)} không chia hết cho ${miss.d}, nhưng <b>${num(N)}</b> thì có.`, `By the digit ${miss.d}, only ${numE(miss.x)} is left: ${miss.d} does not divide ${numE(miss.x)}, yet it does divide <b>${numE(N)}</b>.`] : extra ? [`Lấy chữ số ${extra.d} khi chỉ còn ${num(extra.x)}: ${num(extra.x)} chia hết cho ${extra.d}, nhưng <b>${num(N)}</b> thì không.`, `By the digit ${extra.d}, only ${numE(extra.x)} is left: ${extra.d} divides ${numE(extra.x)}, yet it does not divide <b>${numE(N)}</b>.`] : [`Bóc dần chữ số thì ${num(N)} bị mất. Lần này kết quả vẫn trùng, nhưng số khác có thể <b>sai</b>.`, `Peeling the digits destroys ${numE(N)}. The result happens to match here, but another number can go <b>wrong</b>.`], miss || extra ? { m: none, i: (miss || extra).i, bad: true, left: (miss || extra).x } : { m: none });
    push(1, ["Giữ số gốc, bóc trên bản sao", "Keep the original, peel a copy"], ["Bản sao x mất dần chữ số cuối. Phép thử chia hết luôn dùng <b>số gốc</b>.", "The copy x loses its last digit each time. The test always uses the <b>original</b>."], { m: none, left: N });
    push(2, ["Bắt đầu đếm từ 0", "Start counting from 0"], [`x = ${num(N)}. Chữ số cuối là x % 10.`, `x = ${numE(N)}. Its last digit is x % 10.`], { m: none, left: N, cnt: 0, lines: [0, 1] });
    const mk = [...none];
    for (const q of S) { mk[q.i] = q.good ? 1 : 2; push(2, q.good ? [`${q.d} chia hết ${num(N)}: đếm ${q.c}`, `${q.d} divides ${numE(N)}: count ${q.c}`] : [`${q.d} không chia hết ${num(N)}`, `${q.d} does not divide ${numE(N)}`], [`${num(N)} : ${q.d} = ${num(Math.floor(N / q.d))}` + (q.good ? ", không dư." : `, dư <b>${N % q.d}</b>.`), `${numE(N)} ÷ ${q.d} = ${numE(Math.floor(N / q.d))}` + (q.good ? ", nothing left over." : `, remainder <b>${N % q.d}</b>.`)], { m: [...mk], i: q.i, left: q.x, cnt: q.c, lines: q.good ? [2, 3, 4, 5] : [2, 3, 5] }); }
    end([`<b>${answer}</b> chữ số chia hết ${num(N)}.`, `<b>${answer}</b> digit${es(answer)} divide${answer === 1 ? "s" : ""} ${numE(N)}.`], ["Mỗi chữ số một phép chia: <b>O(log num)</b> thời gian, O(1) bộ nhớ.", "One division per digit: <b>O(log num)</b> time, O(1) memory."], ["Bóc chữ số thì bóc trên <b>bản sao</b>, số gốc còn cần để so. Bài họ hàng: 9, 728.", "Peel digits from a <b>copy</b>, the original is still needed. Related: 9, 728."], { m: last, cnt: answer, lines: [6] });
    return { answer, steps, D, N, num: num, numE: numE };
  },

  draw(st, g, { D, N, num: vn, numE: en, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("nm", [`số gốc: ${vn(N)}`, `original: ${en(N)}`], { size: 15.5, bold: true, c: "g3" }); y += 4;
    const C = cells("d", D, (_, i) => (i === st.i ? (st.bad ? "red#" : "g1#") : st.m[i] === 1 ? "g2" : st.m[i] === 2 ? "soft-" : "g0"), { idx: false, max: 58, h: 44, size: 22 });
    D.forEach((_, i) => { if (st.m[i]) g.text("k" + i, C.X(i), y + 8, st.m[i] === 1 ? "✓" : "✗", { size: 18, bold: true, c: st.m[i] === 1 ? "g2" : "red" }); }); y += 24;
    if (st.left) note("lf", [`bản sao x: ${vn(st.left)}`, `copy x: ${en(st.left)}`], { size: 15, c: st.bad ? "red" : "ink", bold: true });
    if (st.cnt !== undefined && !st.done) note("ct", [`đã đếm: ${st.cnt}`, `count: ${st.cnt}`], { size: 15, c: "g2", bold: true });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
