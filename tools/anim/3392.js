const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3392, Count Subarrays of Length Three With a Condition. Slide a window of three. Comparing 2 × (first + third) with the middle keeps everything in integers, so odd middles are never miscounted. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 0, 6, 3, -4, -5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 4, 1]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const A = [r(-3, 3), r(-3, 3)]; const n = r(4, 8); while (A.length < n) { const b = A.at(-1), a = A.at(-2); A.push(b % 2 === 0 && r(0, 1) ? b / 2 - a : r(-5, 6)); } return [A.map((v) => Math.max(-100, Math.min(100, v)))];
  },
  code: [
    "count = 0",
    "for i in range(len(nums) - 2):",
    "    a, b, c = nums[i], nums[i + 1], nums[i + 2]",
    "    if 2 * (a + c) == b:",
    "        count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, W3 = []; for (let i = 0; i + 2 < n; i++) W3.push([A[i], A[i + 1], A[i + 2], 2 * (A[i] + A[i + 2]) === A[i + 1]]);
    const answer = W3.filter((w) => w[3]).length, plain = A.filter((b, i) => i > 0 && i < n - 1 && A[i - 1] + A[i + 1] === b / 2).length; if (plain !== answer) throw new Error("integer test differs from the exact half");
    const fi = W3.findIndex((w) => !w[3] && w[0] + w[2] === Math.floor(w[1] / 2)), wrong = W3.filter((w) => w[0] + w[2] === Math.floor(w[1] / 2)).length, p = (x, f) => (x < 0 ? `(${f(x)})` : f(x)), V = W3.map((w) => w[3]);
    const first = V.indexOf(true);
    push(0, ["Ba số liền nhau, hai đầu và giữa", "Three in a row: two ends and a middle"], ["Đếm các bộ ba liền nhau mà <b>số đầu + số cuối</b> bằng đúng <b>một nửa số giữa</b>.", "Count the runs of three where <b>first + third</b> is exactly <b>half the middle</b>."], { i: -1, k: 0 });
    push(0, [`Có ${num(answer)} bộ ba đúng`, `${numE(answer)} run${es(answer)} of three fit${answer === 1 ? "s" : ""}`], first >= 0 ? [`Ví dụ ${num(A[first])} + ${p(A[first + 2], num)} = ${num(A[first] + A[first + 2])}, đúng một nửa của ${num(A[first + 1])}.`, `For example ${numE(A[first])} + ${p(A[first + 2], numE)} = ${numE(A[first] + A[first + 2])}, exactly half of ${numE(A[first + 1])}.`] : ["Không bộ ba nào thỏa.", "No run of three satisfies it."], { i: first, k: 0, ok: 1 });
    push(1, fi >= 0 ? [`Chia nguyên cho 2: đếm ra ${num(wrong)}, sai`, `Integer halves count ${numE(wrong)}, wrong`] : ["Coi chừng phép chia cho 2", "Beware of halving"], fi >= 0 ? [`${num(A[fi + 1])} // 2 = ${num(Math.floor(A[fi + 1] / 2))}, bằng ${num(A[fi])} + ${p(A[fi + 2], num)}, nên bị đếm nhầm. Một nửa thật là <b>${num(A[fi + 1] / 2).replace(".", ",")}</b>.`, `${numE(A[fi + 1])} // 2 = ${numE(Math.floor(A[fi + 1] / 2))}, the same as ${numE(A[fi])} + ${p(A[fi + 2], numE)}, so it is counted by mistake. The real half is <b>${numE(A[fi + 1] / 2)}</b>.`] : ["Số giữa lẻ thì phép chia nguyên <b>làm rơi mất phần lẻ</b>, dễ đếm nhầm. Ví dụ 3 // 2 = 1.", "With an odd middle, integer division <b>drops the half</b> and may count wrongly. For example 3 // 2 = 1."], { i: fi, k: 0 });
    push(1, ["Nhân hai thay vì chia hai", "Double instead of halving"], ["So <b>2 × (đầu + cuối)</b> với số giữa. Toàn số nguyên, đúng cả với số lẻ và số âm.", "Compare <b>2 × (first + third)</b> with the middle. Integers only, right for odd and negative numbers too."], { i: -1, k: 0 });
    let cnt = 0; W3.forEach(([a, b, c, ok], i) => { cnt += ok; push(2, ok ? [`${num(2 * (a + c))} = ${num(b)}: đếm`, `${numE(2 * (a + c))} = ${numE(b)}: count it`] : [`${num(2 * (a + c))} ≠ ${num(b)}: bỏ qua`, `${numE(2 * (a + c))} ≠ ${numE(b)}: skip it`], [`2 × (${num(a)} + ${p(c, num)}) = ${num(2 * (a + c))}, số giữa là ${num(b)}. Đã đếm <b>${num(cnt)}</b>.`, `2 × (${numE(a)} + ${p(c, numE)}) = ${numE(2 * (a + c))}, the middle is ${numE(b)}. Counted so far: <b>${numE(cnt)}</b>.`], { i, k: i + 1, ok: ok ? 1 : 0, cnt, lines: ok ? [1, 2, 3, 4] : i ? [1, 2, 3] : [0, 1, 2, 3] }); });
    end([`Số bộ ba đúng: <b>${num(answer)}</b>.`, `Runs of three that fit: <b>${numE(answer)}</b>.`], [`Có n − 2 bộ ba, ở đây ${W3.length}: <b>O(n)</b> thời gian, O(1) bộ nhớ.`, `There are n − 2 runs, here ${W3.length}: <b>O(n)</b> time, O(1) memory.`], ["Điều kiện có phép chia? <b>Nhân cả hai vế</b> để chỉ còn số nguyên, khỏi lo làm tròn.", "A condition with a division? <b>Multiply both sides</b> to stay with integers and avoid rounding."], { i: -1, k: W3.length, cnt: answer, lines: [5] });
    return { answer, steps, A, V };
  },

  draw(st, g, { A, V, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const f = (v) => String(v).replace("-", "−"), i = st.i, col = st.ok ? "g2" : st.part === 1 ? "red" : "g1";
    const R = cells("a", A.map(f), (v, j) => (i >= 0 && j >= i && j <= i + 2 ? (j === i + 1 ? "g3#" : col) : "g0"), { max: 48, h: 40, idx: false });
    if (i >= 0) g.box("w", R.X(i + 1), R.y, R.c * 3 + 1, 50, { t: "", c: col, fill: "none", on: true, r: 9, layer: 0 });
    y += 6; A.forEach((v, j) => { if (j > 0 && j <= st.k) g.text("m" + j, R.X(j), y + 8, V[j - 1] ? "✓" : "✗", { size: 17, bold: true, c: V[j - 1] ? "g2" : "soft" }); }); y += 26;
    if (i >= 0) { const s = 2 * (A[i] + A[i + 2]), b = A[i + 1], fl = Math.floor(b / 2), bad = st.part === 1; chips("q", bad ? [f(A[i] + A[i + 2]), "=", f(b) + " // 2 = " + f(fl), "?"] : [g.t(["2 × (đầu + cuối) = ", "2 × (first + third) = "]) + f(s), s === b ? "=" : "≠", g.t(["giữa ", "middle "]) + f(b)], (v, j) => (j === 0 ? col : j === 2 ? "g3" : "line"), { min: 30, size: 14 }); } else if (!st.done) y += 40;
    if (st.cnt !== undefined && !st.done) note("c", [`đã đếm: ${st.cnt}`, `counted: ${st.cnt}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
