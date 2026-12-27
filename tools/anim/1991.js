const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1991, Find the Middle Index in Array. Walk from left to right while keeping the sum of everything on the left; the right sum is the total minus the left sum minus the current number, so nothing is added twice. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, -1, 8, 4]] },
    ex1: { name: ["Bên trái rỗng", "Nothing on the left"], input: [[5, 1, -1]] },
    ex2: { name: ["Không chỗ nào cân", "No balance point"], input: [[2, 5, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 8), () => r(-5, 9)), m = r(0, A.length - 2); if (r(0, 3)) { const s = (a, b) => A.slice(a, b).reduce((x, v) => x + v, 0); A[A.length - 1] += s(0, m) - s(m + 1); } return [A];
  },
  code: [
    "total = sum(nums)",
    "left = 0",
    "for i, x in enumerate(nums):",
    "    if left == total - left - x:",
    "        return i",
    "    left += x",
    "return -1",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sum = (a) => a.reduce((x, v) => x + v, 0), T = sum(A), L = [], R = []; let left = 0, answer = -1;
    for (let i = 0; i < n; i++) { L.push(left); R.push(T - left - A[i]); if (L[i] === R[i]) { answer = i; break; } left += A[i]; }
    const plain = A.findIndex((_, i) => sum(A.slice(0, i)) === sum(A.slice(i + 1))); if (plain !== answer) throw new Error("recorded run differs from brute force");
    const p = (v, f) => (v < 0 ? `(${f(v)})` : f(v)), m = L.length, all = { i: answer, k: m, hit: answer };
    push(0, ["Chỗ nào hai bên bằng nhau?", "Where do both sides balance?"], ["Tìm chỉ số <b>nhỏ nhất</b> mà tổng bên trái bằng tổng bên phải. Số đứng tại đó <b>không thuộc bên nào</b>; bên rỗng có tổng 0.", "Find the <b>smallest</b> index whose left sum equals its right sum. The number there <b>belongs to neither side</b>; an empty side sums to 0."], { i: -1, k: 0 });
    push(0, answer >= 0 ? [`Đáp án: chỉ số ${answer}`, `The answer: index ${answer}`] : ["Không có chỗ nào: −1", "There is none: −1"], answer >= 0 ? [`Hai bên của số ${num(A[answer])} đều có tổng <b>${num(L[answer])}</b>.`, `Both sides of the number ${numE(A[answer])} sum to <b>${numE(L[answer])}</b>.`] : ["Ở mọi chỉ số, hai bên đều lệch nhau.", "At every index the two sides differ."], { i: answer, k: 0, hit: answer });
    push(1, ["Cộng lại hai bên ở mỗi chỉ số?", "Add up both sides at every index?"], [`Mỗi chỉ số phải đọc lại ${num(n - 1)} số kia: ${n} × ${n - 1} = <b>${num(n * (n - 1))}</b> lượt đọc. Mảng 100 số thì tới 9.900 lượt.`, `Each index reads the other ${numE(n - 1)} number${es(n - 1)} again: ${n} × ${n - 1} = <b>${numE(n * (n - 1))}</b> reads. With 100 numbers it is 9,900.`], { i: 0, k: 0 });
    push(1, ["Biết tổng thì suy ra bên phải", "The total gives the right side"], ["Bên phải = <b>tổng − bên trái − số hiện tại</b>. Bên trái thì chỉ cần cộng dồn khi đi qua.", "Right = <b>total − left − the current number</b>. The left side just grows as we walk."], { i: 0, k: 0 });
    push(2, [`Tổng cả mảng: ${num(T)}`, `Total of the array: ${numE(T)}`], ["Cộng một lượt duy nhất. Bên trái bắt đầu bằng 0.", "Added up just once. The left sum starts at 0."], { i: -1, k: 0, tt: 1, lines: [0, 1] });
    for (let i = 0; i < m; i++) { const eq = i === answer; push(2, [`Chỉ số ${i}: trái ${num(L[i])}, phải ${num(R[i])}`, `Index ${i}: left ${numE(L[i])}, right ${numE(R[i])}`], [`Phải = ${num(T)} − ${p(L[i], num)} − ${p(A[i], num)} = ${num(R[i])}. ` + (eq ? "<b>Bằng nhau</b>, dừng ngay: đi từ trái sang nên đây là chỉ số nhỏ nhất." : `Lệch nhau. Cộng ${num(A[i])} vào bên trái.`), `Right = ${numE(T)} − ${p(L[i], numE)} − ${p(A[i], numE)} = ${numE(R[i])}. ` + (eq ? "<b>Equal</b>, so stop: going left to right makes this the smallest index." : `They differ. Add ${numE(A[i])} to the left sum.`)], { i, k: i + 1, tt: 1, hit: eq ? i : -1, lines: eq ? [2, 3, 4] : [2, 3, 5] }); }
    end(answer >= 0 ? [`Chỉ số <b>${answer}</b>: trái và phải cùng bằng ${num(L[answer])}.`, `Index <b>${answer}</b>: left and right are both ${numE(L[answer])}.`] : ["Đi hết mảng mà không cột nào bằng nhau: <b>−1</b>.", "The walk ends and no column matches: <b>−1</b>."], ["Một lượt tính tổng, một lượt đi: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass for the total, one pass to walk: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Cần tổng hai bên của từng vị trí? Giữ <b>tổng dồn</b> bên trái, lấy tổng trừ ra bên phải. Bài 724 giống hệt bài này.", "Need the sums on both sides of each position? Keep a <b>running sum</b> on the left and subtract for the right. Problem 724 is the same."], { ...all, tt: 1 });
    return { answer, steps, n, T: [num(T), numE(T)], V: A.map((v) => [num(v), numE(v)]), L: L.map((v) => [num(v), numE(v)]), R: R.map((v) => [num(v), numE(v)]), as: num(answer) };
  },

  draw(st, g, { n, T, V, L, R, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const hit = st.hit ?? -1, cut = (Q) => V.map((_, j) => (j < st.k || j === hit ? Q[j] : ""));
    table("t", [V, cut(L), cut(R)], (v, i, j) => { if (j === hit) return "g2#"; if (i === 0) return st.i < 0 ? "g0" : j === st.i ? "g1#" : j < st.i ? "g0" : "g3"; return j >= st.k ? "line-" : j === st.i ? "g1" : i === 1 ? "g0" : "g3"; }, { top: V.map((_, j) => j), side: [["số", "nums"], ["trái", "left"], ["phải", "right"]], sw: 46, h: 40, max: 52 });
    y += 4; note("s", st.tt ? [`tổng cả mảng: ${T[0]}`, `total of the array: ${T[1]}`] : [" ", " "], { size: 14.5, bold: true, c: "ink" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
