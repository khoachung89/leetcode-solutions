const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3697, Compute Decimal Representation. Each non-zero digit gives exactly one term, the digit times its place value. Peel digits from the right, keep the place value, skip zeros and reverse the list at the end. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 3 to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [50307] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [537] },
    ex1: { name: ["Chỉ một số hạng", "Only one term"], input: [4000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [Number(arr(r(3, 6), (i) => (i && Math.random() < .35 ? 0 : r(1, 9))).join(""))];
  },
  code: [
    "parts, place = [], 1",
    "while n > 0:",
    "    digit = n % 10",
    "    if digit:",
    "        parts.append(digit * place)",
    "    n //= 10",
    "    place *= 10",
    "parts.reverse()",
    "return parts",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = String(N).split("").map(Number), L = D.length, S = [], parts = []; let m = N, place = 1;
    while (m > 0) { const d = m % 10, i = L - 1 - S.length; if (d) parts.push(d * place); S.push({ d, i, place, v: d * place }); m = Math.floor(m / 10); place *= 10; }
    const found = [...parts], answer = parts.reverse(), other = D.map((d, i) => d * 10 ** (L - 1 - i)).filter(Boolean); if (String(other) !== String(answer) || answer.reduce((a, v) => a + v, 0) !== N) throw new Error("recorded run differs from reading the digits from the left");
    const z = L - answer.length, k = answer.length, ls = (a, f, s) => a.map(f).join(s);
    push(0, [`Tách ${num(N)} thành ít số hạng nhất`, `Split ${numE(N)} into the fewest terms`], ["Mỗi số hạng là <b>một chữ số khác 0</b> nhân với 1, 10, 100, … Liệt kê từ lớn tới nhỏ.", "Each term is <b>one non-zero digit</b> times 1, 10, 100, … List them from large to small."]);
    push(0, [`Đáp án có ${k} số hạng`, `The answer has ${k} term${es(k)}`], [`${num(N)} = <b>${ls(answer, num, " + ")}</b>.`, `${numE(N)} = <b>${ls(answer, numE, " + ")}</b>.`], { got: L, rev: 1 });
    push(1, z ? [`Mỗi chữ số một số hạng: ${L}, thừa ${z}`, `One term per digit: ${L}, ${z} too many`] : ["Tách nhỏ hơn thì chỉ tốn thêm", "Splitting further only costs more"], z ? [`Chữ số 0 cho số hạng <b>bằng 0</b>: không được phép, mà cũng chẳng thêm gì. Chỉ cần ${k}.`, `A digit 0 gives a term <b>equal to 0</b>: not allowed, and it adds nothing. Only ${k} ${k === 1 ? "is" : "are"} needed.`] : [`Ví dụ ${num(answer[0])} đã là một số hạng, tách đôi nó ra thì thành hai.`, `For instance ${numE(answer[0])} is one term already; splitting it makes two.`], z ? { got: L, rev: 1, zero: 1 } : {});
    push(1, ["Một hàng khác 0 là một số hạng", "One non-zero place, one term"], ["Mỗi số hạng chỉ lấp được <b>một hàng</b>, nên không thể ít hơn số chữ số khác 0. Lấy từng chữ số từ phải sang, nhớ <b>giá trị của hàng</b>.", "A term fills only <b>one place</b>, so you cannot use fewer than the number of non-zero digits. Take digits from the right and track <b>the place value</b>."]);
    push(2, ["Bắt đầu từ hàng 1", "Start at place 1"], ["Danh sách rỗng.", "The list is empty."], { got: 0, run: 1, pl: 1, lines: [0] });
    S.forEach((q, t) => push(2, q.d ? [`${q.d} × ${num(q.place)} = ${num(q.v)}: ghi lại`, `${q.d} × ${numE(q.place)} = ${numE(q.v)}: keep it`] : [`Hàng ${num(q.place)} là 0: bỏ qua`, `Place ${numE(q.place)} holds 0: skip it`], t < L - 1 ? [`Hàng tiếp theo: <b>${num(q.place * 10)}</b>.`, `The next place: <b>${numE(q.place * 10)}</b>.`] : ["Đã hết chữ số.", "No digits are left."], { got: t + 1, run: 1, i: q.i, pl: q.place, lines: q.d ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 5, 6] }));
    push(2, k > 1 ? ["Đảo ngược: số lớn lên trước", "Reverse: the large ones first"] : ["Chỉ một số hạng, đảo cũng vậy", "A single term, reversing changes nothing"], k > 1 ? [`Lấy từ phải sang nên danh sách đang từ nhỏ tới lớn. Đảo lại: <b>${ls(answer, num, ", ")}</b>.`, `Digits came from the right, so the list ran from small to large. Reversed: <b>${ls(answer, numE, ", ")}</b>.`] : ["Danh sách đã đúng thứ tự.", "The list is in order already."], { got: L, rev: 1, lines: [7] });
    end([`<b>${ls(answer, num, " + ")}</b>.`, `<b>${ls(answer, numE, " + ")}</b>.`], [`Mỗi chữ số xử lý một lần: <b>O(số chữ số)</b>, ở đây là ${L}.`, `Each digit is handled once: <b>O(number of digits)</b>, ${L} here.`], ["Cần từng chữ số? <b>n % 10</b> rồi <b>n // 10</b>, kèm giá trị hàng. Chữ số ra từ phải sang nên thường phải đảo lại.", "Need the digits? <b>n % 10</b>, then <b>n // 10</b>, with the place value alongside. They come from the right, so the list often needs reversing."], { got: L, rev: 1, lines: [8] });
    return { answer, steps, D, L };
  },

  draw(st, g, { D, L, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(46, (W - 14) / L), X = (i) => W / 2 + (i - (L - 1) / 2) * c, s = c - 5, f = Math.min(20, s * .6), h = 32, show = (i) => st.got !== undefined && i >= L - st.got && (D[i] || st.zero);
    note("h1", ["số ban đầu", "original number"], { size: 13.5, c: "soft" }); const y1 = y + s / 2 + 2; y = y1 + s / 2 + 6;
    D.forEach((d, i) => g.box("d" + i, X(i), y1, s, s, { t: d, size: f, bold: true, r: 6, c: i === st.i ? "g1" : d ? "g0" : "line", fill: i === st.i ? "solid" : d ? "tint" : "pane", ink: i === st.i ? undefined : d ? "ink" : "soft" }));
    if (st.run && st.i !== undefined) g.text("pl", Math.max(50, Math.min(W - 50, X(st.i))), y + 8, g.t(["hàng ", "place "]) + String(st.pl).replace(/\B(?=(\d{3})+(?!\d))/g, g.t([".", ","])), { size: 13.5, bold: true, c: "g1" }); y += 22;
    if (st.got !== undefined) { note("h2", st.got ? ["các số hạng", "the terms"] : ["các số hạng (chưa có)", "the terms (none yet)"], { size: 13.5, c: "soft" }); const order = []; for (let i = 0; i < L; i++) if (show(i)) order.push(i); if (!st.rev) order.reverse(); const rows = st.zero ? L : D.filter(Boolean).length;
    order.forEach((i, r) => { const yy = y + (r + .5) * h, bad = !D[i], now = i === st.i, cc = bad ? "red" : now ? "g1" : "g2"; for (let j = i; j < L; j++) g.box("t" + i + "_" + j, X(j), yy, c - 3, h - 5, { t: j === i ? D[i] : 0, size: Math.min(18, f), bold: j === i, r: 5, c: cc, fill: j === i ? "solid" : "tint", ink: j === i ? undefined : "ink", from: [X(j), y1] }); }); y += rows * h + 6; }
    if (st.done) { const t = answer.join(" + "); ans(answer.length > 6 ? [`${answer.length} số hạng`, `${answer.length} terms`] : [t.replace(/\B(?=(\d{3})+(?!\d))/g, "."), t.replace(/\B(?=(\d{3})+(?!\d))/g, ",")]); }
    g.text("floor", 0, y, "");
  },
};
