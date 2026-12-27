const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1979, Find Greatest Common Divisor of Array. Only the smallest and the largest number matter; Euclid's algorithm keeps replacing the pair by the smaller number and the remainder until the remainder is 0. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[35, 12, 20, 42]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 5, 6, 8, 3]] },
    ex1: { name: ["Hai số bằng nhau", "Two equal numbers"], input: [[3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const d = r(2, 7), lo = d * r(2, 4), hi = d * r(5, 11), A = [lo, hi, ...arr(r(1, 4), () => r(lo, hi))]; for (let i = A.length - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A];
  },
  code: [
    "a, b = max(nums), min(nums)",
    "while b:",
    "    a, b = b, a % b",
    "return a",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lo = Math.min(...A), hi = Math.max(...A), E = []; let a = hi, b = lo; while (b) { E.push([a, b, Math.floor(a / b), a % b]); [a, b] = [b, a % b]; } const answer = a;
    let plain = lo; while (lo % plain || hi % plain) plain--; if (plain !== answer) throw new Error("recorded run differs from trying every divisor");
    let whole = lo; while (A.some((v) => v % whole)) whole--; const tries = lo - answer + 1;
    push(0, ["Ước chung của số nhỏ nhất và lớn nhất", "A divisor shared by the smallest and largest"], ["Lấy số <b>nhỏ nhất</b> và số <b>lớn nhất</b> của mảng, tìm <b>ước chung lớn nhất</b> của hai số đó.", "Take the <b>smallest</b> and the <b>largest</b> number, then find the biggest number dividing both."], { k: -2 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [`Nhỏ nhất ${num(lo)}, lớn nhất ${num(hi)}. Cả hai cùng chia hết cho <b>${num(answer)}</b>, không số nào lớn hơn làm được.`, `Smallest ${numE(lo)}, largest ${numE(hi)}. Both are divisible by <b>${numE(answer)}</b>, and nothing bigger works.`], { k: -1 });
    push(1, whole !== answer ? [`Ước chung của cả mảng: ${num(whole)}, sai`, `Divisor of the whole array: ${numE(whole)}, wrong`] : ["Dò từng ước từ lớn xuống?", "Try every divisor from the top?"], [(whole !== answer ? "Đề chỉ hỏi <b>hai số</b>, các số khác không tính. " : "") + `${whole !== answer ? "Còn dò" : "Dò"} từng số từ ${num(lo)} xuống thì mất ${num(tries)} lần thử.`, (whole !== answer ? "Only <b>two numbers</b> count, the others do not. " : "") + `${whole !== answer ? "And trying" : "Trying"} every number from ${numE(lo)} down takes ${numE(tries)} tr${tries === 1 ? "y" : "ies"}.`], { k: -1, all: whole !== answer ? 1 : 0 });
    push(1, ["Thay số lớn bằng phần dư", "Replace the larger by the remainder"], ["Ước chung nào của a và b cũng là ước của <b>phần dư a : b</b>, và ngược lại. Vậy đổi (a, b) thành (b, phần dư) mà ước chung <b>không đổi</b>.", "Whatever divides a and b also divides the <b>remainder of a ÷ b</b>, and the other way round. So (a, b) can become (b, remainder) with the <b>same</b> shared divisors."], { k: -1 });
    push(2, [`Bắt đầu: a = ${num(hi)}, b = ${num(lo)}`, `Start: a = ${numE(hi)}, b = ${numE(lo)}`], lo === hi ? ["Hai thanh dài bằng nhau. Ta sẽ xếp b vào a.", "Both bars are equally long. We will lay b along a."] : ["Thanh dài là a, thanh ngắn là b. Ta sẽ xếp b vào a.", "The long bar is a, the short one is b. We will lay b along a."], { k: 0, raw: 1, lines: [0] });
    E.forEach(([x, z, q, m], k) => push(2, [`${num(x)} : ${num(z)} dư ${num(m)}`, `${numE(x)} ÷ ${numE(z)} leaves ${numE(m)}`], m ? [`Xếp được ${num(q)} lần, còn dư ${num(m)}. Cặp mới: <b>(${num(z)}, ${num(m)})</b>.`, `It fits ${numE(q)} time${es(q)}, with ${numE(m)} left. The new pair: <b>(${numE(z)}, ${numE(m)})</b>.`] : [`Xếp <b>vừa khít</b> ${num(q)} lần, không dư. b thành 0 nên dừng, a là <b>${num(z)}</b>.`, `It fits <b>exactly</b> ${numE(q)} time${es(q)}. b becomes 0, so stop: a is <b>${numE(z)}</b>.`], { k, h: k + 1, lines: [1, 2] }));
    end([`Ước chung lớn nhất của ${num(lo)} và ${num(hi)}: <b>${num(answer)}</b>.`, `The greatest common divisor of ${numE(lo)} and ${numE(hi)}: <b>${numE(answer)}</b>.`], [`Tìm hai số: O(n). Phép chia: <b>O(log)</b>, ở đây chỉ ${num(E.length)} lần.`, `Finding the two numbers: O(n). Divisions: <b>O(log)</b>, only ${numE(E.length)} here.`], ["Ước chung lớn nhất thì dùng <b>thuật toán Euclid</b>: thay cặp số bằng (số nhỏ, phần dư) tới khi dư 0.", "For a greatest common divisor use <b>Euclid's algorithm</b>: move to (smaller, remainder) until the remainder is 0."], { k: E.length - 1, h: E.length, lines: [3] });
    return { answer, steps, A, lo, hi, E, as: [num(answer), numE(answer)] };
  },

  draw(st, g, { A, lo, hi, E, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const i0 = A.indexOf(lo), i1 = A.lastIndexOf(hi);
    cells("n", A.map(String), (v, i) => (st.all ? "red" : st.k < -1 ? "g0" : i === i0 ? "g3#" : i === i1 ? "g0#" : "line-"), { idx: false }); y += 2;
    note("lg", st.k < -1 ? [" ", " "] : st.all ? ["tính cả mảng", "using the whole array"] : [`nhỏ nhất ${lo}, lớn nhất ${hi}`, `smallest ${lo}, largest ${hi}`], { size: 13.5, c: "ink" });
    if (st.k >= 0) { y += 8; const [a, b, q, m] = E[st.k], sc = (W - 46) / hi, x0 = 34, h = 30, ya = y + 16, yb = ya + 40, end0 = !st.raw && m === 0;
    g.text("la", 16, ya, "a", { size: 16, bold: true, c: "g0" }); g.text("lb", 16, yb, "b", { size: 16, bold: true, c: "g3" });
    const put = (k, from, len, t, c, fill) => { const w = Math.max(3, len * sc - 2); g.box(k, x0 + from * sc + len * sc / 2, k === "B" ? yb : ya, w, h, { t: w > String(t).length * 9 + 4 ? String(t) : "", size: 14.5, bold: true, r: 4, c, fill: fill || "tint", ink: fill === "solid" ? undefined : "ink" }); };
    if (st.raw) put("A", 0, a, a, "g0"); else { for (let j = 0; j < q; j++) put("p" + j, j * b, b, b, end0 ? "g2" : "g3"); if (m) put("m", q * b, m, m, "g1", "solid"); }
    put("B", 0, b, b, end0 ? "g2" : "g3", end0 ? "solid" : undefined); y = yb + 26;
    E.forEach(([p, s, t, u], j) => { note("e" + j, j < (st.h || 0) ? `${p} = ${t} × ${s} + ${u}` : " ", { size: 15, bold: true, c: j === st.k ? (u ? "g1" : "g2") : "ink" }); }); }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
