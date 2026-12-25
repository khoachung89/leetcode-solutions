const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2587, Rearrange Array to Maximize Prefix Score. A running total after i numbers is largest when those are the i largest. Decreasing order gives that for every i at once, so just add downward until the total stops being positive. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with negatives.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -4, 1, 3, -1, -3, 4, -2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, -1, 0, 1, -3, 3, -3]] },
    ex1: { name: ["Không có số dương", "No positive number"], input: [[-2, -3, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(-6, 6))];
  },
  code: [
    ["sắp A giảm dần,     tổng = 0,     điểm = 0", "sort A in decreasing order,     total = 0,     score = 0"],
    ["với mỗi x trong A:", "for each x in A:"],
    ["    tổng += x", "    total += x"],
    ["    tổng ≤ 0:   dừng          (các số sau không lớn hơn x)", "    total ≤ 0:   stop          (later numbers are no larger)"],
    ["    điểm += 1", "    score += 1"],
    ["trả về điểm", "return score"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => b - a), n = S.length, sm = n <= 10 && A.every((v) => Math.abs(v) < 100), pf = (L) => { let s = 0; return L.map((v) => (s += v)); }, P = pf(S), O = pf(A); let answer = P.findIndex((v) => v <= 0); if (answer < 0) answer = n; const c0 = O.filter((v) => v > 0).length;
    push(0, ["Xếp lại để có nhiều tổng dương", "Reorder for the most positive totals"], ["Cộng dồn từ trái sang. Điểm là số lần <b>tổng đang có lớn hơn 0</b>.", "Add from left to right. The score is how often <b>the running total is above 0</b>."], { raw: true, k: 0 });
    push(0, [`Nhiều nhất ${num(answer)} lần`, `At most ${numE(answer)} time${es(answer)}`], ["Đây là một cách xếp tốt nhất.", "Here is one best order."], { k: n, all: true });
    push(1, ["Để nguyên thứ tự thì sao?", "What about the given order?"], c0 < answer ? [`Chỉ có <b>${num(c0)}</b> tổng dương, thua ${num(answer)}. Còn thử mọi thứ tự thì có n! cách.`, `Only <b>${numE(c0)}</b> totals are positive, less than ${numE(answer)}. Trying all orders means n! of them.`] : [`Được ${num(c0)}, ở đây đã là tốt nhất, nhưng không phải lúc nào cũng vậy.`, `It gives ${numE(c0)}, the best here, but not always.`], { raw: true, k: n, all: true });
    push(2, ["Xếp từ lớn đến nhỏ", "Order from large to small"], ["Tổng của i số đầu lớn nhất khi đó là <b>i số lớn nhất</b>. Xếp giảm dần làm được điều này <b>cho mọi i</b>.", "The first i add up to most when they are <b>the i largest</b>. Decreasing order does it <b>for every i</b>."], { k: 0, lines: [0] });
    if (sm) for (let i = 0; i < n; i++) { const st = P[i] <= 0; push(2, [`${i ? num(P[i - 1]) : 0} ${S[i] < 0 ? "−" : "+"} ${Math.abs(S[i])} = ${num(P[i])}`, `${i ? num(P[i - 1]) : 0} ${S[i] < 0 ? "−" : "+"} ${Math.abs(S[i])} = ${num(P[i])}`], st ? ["Không còn dương. Các số sau không lớn hơn, nên <b>dừng luôn</b>.", "No longer positive. Later numbers are no larger, so <b>stop here</b>."] : [`Vẫn dương: điểm <b>${i + 1}</b>.`, `Still positive: score <b>${i + 1}</b>.`], { k: i + 1, cur: i, stop: st, lines: st ? [1, 2, 3] : [1, 2, 4] }); if (st) break; } else push(2, ["Cộng dồn đến khi hết dương", "Add until it is not positive"], ["Đếm số tổng dương.", "Count the positive totals."], { lines: [1, 2, 3, 4] });
    end([`Điểm lớn nhất: <b>${num(answer)}</b>.`, `The best score: <b>${numE(answer)}</b>.`], ["Sắp xếp là chính: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Một cách xếp tốt cho <b>mọi phần đầu</b> cùng lúc? Đó là tham lam chắc chắn.", "One order that is best for <b>every front part</b>? That is a safe greedy."], { k: n, all: true, lines: [5] });
    return { answer, steps, A, S, P, O, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, P, O, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const V = st.raw ? A : S, T = st.raw ? O : P, f = (v) => String(v).replace("-", "−"), sw = 50, cw = Math.min(40, (W - 14 - sw) / n), x0 = W / 2 - (cw * n + sw) / 2 + sw, X = (i) => x0 + cw * (i + 0.5), hi = Math.max(1, ...P, ...O), lo = Math.min(0, ...P, ...O), H = 92, u = H / (hi - lo), z = y + 10 + hi * u; for (let i = 0; i < st.k; i++) { const v = T[i], q = Math.max(3, Math.abs(v) * u); g.box("b" + i, X(i), z - Math.sign(v || 1) * q / 2, cw - 8, q, { r: 3, c: v > 0 ? "g2" : "red", fill: "tint", on: i === st.cur }); } g.line("ax", x0 - 4, z, x0 + cw * n + 4, z, { c: "ink", w: 1.6, layer: 2 }); y = y + 10 + H + 10; table("t", [V.map(f), T.map((v, i) => (i < st.k ? f(v) : ""))], (v, i, j) => (v === "" ? "~" : i ? (T[j] > 0 ? "g2" : "red") + (j === st.cur ? "!" : "") : j === st.cur ? "g1!" : ""), { side: [["số", "number"], ["tổng", "total"]].map((q) => g.t(q)), sw, max: 40, h: 28, size: 14 }); }
    if (st.done) ans([`điểm ${out}`, `score ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
