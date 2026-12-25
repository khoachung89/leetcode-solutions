const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1856, Maximum Subarray Min-Product. Fix which element is the minimum. Since all numbers are positive, its best stretch is the widest one with nothing smaller, and a stack of rising values finds both ends. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 4, 6, 3, 1, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2]] },
    ex1: { name: ["Mọi số bằng nhau", "All equal"], input: [[7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 9))];
  },
  code: [
    ["dồn[i] = tổng i số đầu,     ngăn xếp = rỗng          (chỉ số, giá trị tăng dần)", "prefix[i] = sum of the first i,     stack = empty          (indexes, rising values)"],
    ["với i = 0 … n          (coi số thứ n là 0):", "for i = 0 … n          (treat number n as 0):"],
    ["    khi số ở đỉnh ≥ số thứ i:     lấy k ra", "    while the top value ≥ number i:     pop k"],
    ["        trái = đỉnh mới + 1,     hoặc 0 nếu rỗng", "        left = new top + 1,     or 0 if empty"],
    ["        lớn nhất = max(lớn nhất,     số thứ k × (dồn[i] − dồn[trái]))", "        best = max(best,     number k × (prefix[i] − prefix[left]))"],
    ["    cho i vào ngăn xếp", "    push i"],
    ["trả về lớn nhất mod 10⁹ + 7", "return best mod 10⁹ + 7"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0]; A.forEach((v) => P.push(P[P.length - 1] + v)); const S = [], T = [], sm = n <= 9 && Math.max(...A) <= 99; let best = 0n, bw = null; for (let i = 0; i <= n; i++) { const c = i < n ? A[i] : 0; let any = false; while (S.length && A[S[S.length - 1]] >= c) { any = true; const k = S.pop(), l = S.length ? S[S.length - 1] + 1 : 0, s = P[i] - P[l], v = BigInt(A[k]) * BigInt(s), up = v > best; if (up) { best = v; bw = [l, i - 1, k]; } if (sm) T.push({ k, l, r: i - 1, s, v: Number(v), up, best: Number(best), S: S.slice(), i }); } S.push(i); if (sm && i < n && !any) T.push({ push: i, S: S.slice(), best: Number(best) }); } const answer = Number(best % 1000000007n), big = best >= 1000000007n, mx = Math.max(...A), all = P[n] * Math.min(...A), w = sm && all < Number(best), ss = sm ? P[bw[1] + 1] - P[bw[0]] : 0;
    push(0, ["Số nhỏ nhất nhân với tổng", "The minimum times the sum"], ["Với mỗi đoạn liền, lấy <b>số nhỏ nhất × tổng</b> của đoạn. Tìm giá trị lớn nhất.", "For every contiguous stretch take <b>its minimum × its sum</b>. Find the largest value."], {});
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], sm ? [`Đoạn đang tô: ${A[bw[2]]} × ${ss} = ${num(answer)}.`, `The shaded stretch: ${A[bw[2]]} × ${ss} = ${numE(answer)}.`] : [big ? "Đã lấy dư cho 10⁹ + 7." : "", big ? "Taken modulo 10⁹ + 7." : ""], { w: bw });
    push(1, ["Lấy cả mảng cho tổng to nhất?", "Take everything for the biggest sum?"], w ? [`Được ${Math.min(...A)} × ${P[n]} = <b>${num(all)}</b>, kém ${num(answer)}: một số nhỏ <b>kéo tụt cả đoạn</b>. Thử mọi đoạn thì O(n²).`, `That gives ${Math.min(...A)} × ${P[n]} = <b>${numE(all)}</b>, below ${numE(answer)}: one small number <b>drags it all down</b>. Trying all stretches is O(n²).`] : ["Ở đây thì đúng, nhưng thường thì một số nhỏ <b>kéo tụt cả đoạn</b>. Thử mọi đoạn thì O(n²).", "Right here, but usually one small number <b>drags it all down</b>. Trying all stretches is O(n²)."], { w: [0, n - 1, A.indexOf(Math.min(...A))], bad: w });
    push(2, ["Cố định số nhỏ nhất", "Fix the minimum"], ["Mọi số đều dương, nên đoạn <b>càng rộng càng tốt</b>: kéo sang hai bên tới khi gặp số nhỏ hơn. Ngăn xếp tìm được hai chỗ chặn đó.", "All numbers are positive, so <b>wider is better</b>: extend both ways until something smaller. A stack finds both barriers."], { S: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.push != null ? [`Cho số ${A[t.push]} vào ngăn xếp`, `Push ${A[t.push]}`] : [`Số ${A[t.k]}: ${A[t.k]} × ${t.s} = ${t.v}`, `Number ${A[t.k]}: ${A[t.k]} × ${t.s} = ${t.v}`], t.push != null ? ["Lớn hơn đỉnh nên đoạn của các số trước <b>vẫn kéo dài được</b>.", "It is larger than the top, so earlier stretches <b>can still grow</b>."] : [`Bị ${t.i < n ? `số ${A[t.i]}` : "cuối mảng"} chặn bên phải${t.l ? `, số ${A[t.l - 1]} chặn bên trái` : ""}. ${t.up ? "<b>Lớn nhất mới</b>." : `Không hơn ${t.best}.`}`, `Blocked on the right by ${t.i < n ? A[t.i] : "the end"}${t.l ? `, on the left by ${A[t.l - 1]}` : ""}. ${t.up ? "<b>A new best</b>." : `Not above ${t.best}.`}`], t.push != null ? { S: t.S, i: t.push, best: t.best, lines: [1, 5] } : { S: t.S, w: [t.l, t.r, t.k], i: t.i < n ? t.i : null, best: t.best, up: t.up, lines: [2, 3, 4] })); else push(2, ["Mỗi số vào và ra một lần", "Each number goes in and out once"], ["Tích có thể tới 10¹⁹: cẩn thận tràn số.", "Products reach 10¹⁹: beware of overflow."], { lines: [1, 2, 3, 4, 5] });
    end([`Giá trị lớn nhất là <b>${num(answer)}</b>${big ? " (mod 10⁹ + 7)" : ""}.`, `The largest value is <b>${numE(answer)}</b>${big ? " (mod 10⁹ + 7)" : ""}.`], ["Mỗi chỉ số vào và ra ngăn xếp một lần: <b>O(n)</b>.", "Each index enters and leaves the stack once: <b>O(n)</b>."], ["Có “số nhỏ nhất của đoạn”? <b>Cố định số nhỏ nhất</b>, tìm số nhỏ hơn gần nhất hai bên.", "“The minimum of a stretch”? <b>Fix the minimum</b> and find the nearest smaller on both sides."], { w: bw, lines: [6] });
    return { answer, steps, A: sm ? A : [], n, sm, mx, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, mx, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const H = 118, u = Math.min(42, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 14 + H, hh = (v) => (v / mx) * (H - 6), w = st.w; A.forEach((v, i) => { const inn = w && i >= w[0] && i <= w[1], k = w && w[2] === i, nx = st.i === i, stk = st.S && st.S.includes(i), c = k ? (st.bad ? "red" : "g1") : inn ? (st.bad ? "red" : "g2") : nx ? "g3" : stk ? "g0" : "line"; g.box("b" + i, X(i), yb - hh(v) / 2, u - 7, hh(v), { t: "", r: 3, c, fill: c === "line" ? "pane" : "tint", on: k || nx }); g.text("t" + i, X(i), yb + 14, String(v), { size: 16, bold: true, c: k || nx ? c : "ink" }); }); if (w) g.line("mn", X(w[0]) - u / 2 + 2, yb - hh(A[w[2]]), X(w[1]) + u / 2 - 2, yb - hh(A[w[2]]), { c: st.bad ? "red" : "g1", w: 2.6, dash: true, layer: 2 }); g.line("ax", X(0) - u / 2, yb, X(n - 1) + u / 2, yb, { c: "soft", w: 1.6 }); y = yb + 32; if (st.S) { const L = st.S.map((i) => A[i]); chips("s", [["ngăn xếp:", "stack:"], ...L], (v, i) => (i ? "g0" : ""), { size: 14, h: 27, min: 26 }); } if (st.best != null) chips("z", [[`lớn nhất: ${st.best}`, `best: ${st.best}`]], () => (st.up ? "g2#" : "g2"), { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
