const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2778, Sum of Squares of Special Elements. Positions count from 1, so position i is special when i divides the length; add up the squares there. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 1, 19, 18, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Độ dài là số nguyên tố", "The length is prime"], input: [[6, 1, 4, 9, 2, 8, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 20))];
  },
  code: [
    "n = len(nums)",
    "total = 0",
    "for i in range(1, n + 1):",
    "    if n % i == 0:",
    "        total += nums[i - 1] ** 2",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let answer = 0; for (let d = 1; d * d <= n; d++) if (n % d === 0) { S.push(d); if (d * d !== n) S.push(n / d); } S.sort((a, b) => a - b); answer = S.reduce((s, d) => s + A[d - 1] ** 2, 0);
    const off = S.filter((d) => d < n), wrong = off.reduce((s, d) => s + A[d] ** 2, 0), sum = (L, f) => L.slice(0, 8).map((d) => f(d) + "²").join(" + ") + (L.length > 8 ? " + …" : "");
    push(0, ["Độ dài chia hết cho vị trí nào?", "Which positions divide the length?"], [`Đánh số vị trí <b>từ 1</b>. Vị trí i “đặc biệt” khi ${n} chia hết cho i. Cộng bình phương các số ở đó.`, `Positions count <b>from 1</b>. Position i is “special” when it divides ${n}. Add the squares of the numbers there.`]);
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], [`Vị trí ${S.join(", ")}: ${sum(S, (d) => A[d - 1])} = <b>${num(answer)}</b>.`, `Position${es(S.length)} ${S.join(", ")}: ${sum(S, (d) => A[d - 1])} = <b>${numE(answer)}</b>.`], { all: 1 });
    push(1, ["Dùng thẳng chỉ số của mảng?", "Use the array index as it is?"], off.length ? [`Máy đếm từ 0. Lấy nums[i] với i là ước của ${n} thì được ${sum(off, (d) => A[d])} = ${num(wrong)}${wrong === answer ? ", chỉ tình cờ trùng" : ", <b>sai</b>"}, và nums[${n}] còn nằm ngoài mảng.`, `Code counts from 0. Taking nums[i] at each divisor i of ${n} gives ${sum(off, (d) => A[d])} = ${numE(wrong)}, ${wrong === answer ? "right only by luck" : "<b>wrong</b>"}, and nums[${n}] is outside the array.`] : ["Máy đếm từ 0 nên nums[1] nằm <b>ngoài</b> mảng một phần tử.", "Code counts from 0, so nums[1] is <b>outside</b> a one-element array."], { shift: 1, off });
    push(1, ["Vị trí i là nums[i − 1]", "Position i is nums[i − 1]"], [`Cho i chạy từ 1 tới ${n} đúng như đề, và chỉ trừ 1 lúc <b>đọc mảng</b>.`, `Let i run from 1 to ${n} just as the problem says, and subtract 1 only when <b>reading the array</b>.`], { both: 1 });
    let s = 0; push(2, ["Tổng bắt đầu từ 0", "The total starts at 0"], [`n = ${n}.`, `n = ${n}.`], { i: 0, s, lines: [0, 1] });
    for (let i = 1; i <= n; i++) { const ok = n % i === 0, x = A[i - 1]; if (ok) s += x * x; push(2, ok ? [`${n} chia hết cho ${i}: cộng ${x}²`, `${i} divides ${n}: add ${x}²`] : [`${n} chia ${i} dư ${n % i}: bỏ qua`, `${n} divided by ${i} leaves ${n % i}: skip`], ok ? [`${x}² = ${num(x * x)}, tổng thành <b>${num(s)}</b>.`, `${x}² = ${numE(x * x)}, so the total becomes <b>${numE(s)}</b>.`] : [`Tổng vẫn là ${num(s)}.`, `The total stays at ${numE(s)}.`], { i, s, ok, lines: ok ? [2, 3, 4] : [2, 3] }); }
    if (s !== answer) throw new Error("total differs");
    end([`Tổng bình phương: <b>${num(answer)}</b>.`, `The sum of squares: <b>${numE(answer)}</b>.`], ["Một lượt qua mảng: <b>O(n)</b>, bộ nhớ O(1).", "One pass over the array: <b>O(n)</b>, O(1) memory."], ["Đề đếm từ 1, máy đếm từ 0: chọn <b>một chỗ duy nhất</b> để đổi. Ước số luôn đi theo cặp d và n/d.", "The problem counts from 1, code from 0: convert in <b>one single place</b>. Divisors always come in pairs, d and n/d."], { i: n + 1, s, all: 1, lines: [5] });
    return { answer, steps, A, n, num };
  },

  draw(st, g, { A, n, num, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sp = (i) => n % (i + 1) === 0;
    note("h", st.shift ? ["chỉ số của mảng, đếm từ 0", "array index, from 0"] : ["vị trí, đếm từ 1", "position, from 1"], { size: 13.5, bold: true, c: st.shift ? "red" : "ink" });
    const R = cells("a", A, (x, i) => (st.shift ? (st.off.includes(i) ? "red#" : "g0") : st.all ? (sp(i) ? "g2#" : "soft-") : st.i === i + 1 ? (st.ok ? "g2#!" : "g1!") : st.i > i + 1 ? (sp(i) ? "g2" : "soft-") : "g0"), { base: st.shift ? 0 : 1, h: 42 });
    if (st.both) { A.forEach((x, i) => g.text("z" + i, R.X(i), y + 6, "[" + i + "]", { size: Math.min(13, R.c * .42), c: "g3", bold: true })); y += 18; note("zl", ["tím: chỉ số trong mã", "violet: index in the code"], { size: 13, c: "g3" }); }
    if (st.i !== undefined) { const L = []; for (let i = 0; i < n && i < st.i; i++) if (sp(i)) L.push(i); y += 4; if (L.length) chips("q", L.map((i) => `${A[i]}² = ${A[i] ** 2}`), (v, j) => (L[j] === st.i - 1 ? "g2#" : "g2"), {}); if (!st.done) note("s", [`tổng = ${num(st.s)}`, `total = ${num(st.s).replace(/\./g, ",")}`], { size: 15.5, bold: true, c: "g2" }); }
    if (st.done) ans([num(answer), num(answer).replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
