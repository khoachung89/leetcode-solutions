const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3007, Maximum Number That Sum of the Prices Is Less Than or Equal to K. Write 0, 1, 2, ... in binary and count by bit column, not by number: column b repeats half zeros, half ones. That gives the total price of 1..n at once, and binary search finds the largest n. Viewers play, pause, step or scrub, switch language, change speed and try random small k and x.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9, 1] },
    ex1: { name: ["Chờ rất lâu mới có giá", "Prices start late"], input: [1, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 14), r(1, 3)];
  },
  code: [
    ["tổng(n):   với mỗi cột bit b = x − 1,  2x − 1,  3x − 1, ...", "total(n):   for each bit column b = x − 1,  2x − 1,  3x − 1, ..."],
    ["    chu kỳ = 2ᵇ⁺¹          (2ᵇ số 0 rồi 2ᵇ số 1)", "    cycle = 2ᵇ⁺¹          (2ᵇ zeros then 2ᵇ ones)"],
    ["    cộng ⌊(n + 1) / chu kỳ⌋ × 2ᵇ     + max(0, phần dư − 2ᵇ)", "    add ⌊(n + 1) / cycle⌋ × 2ᵇ     + max(0, remainder − 2ᵇ)"],
    ["tìm nhị phân n lớn nhất sao cho tổng(n) ≤ k", "binary search the largest n with total(n) ≤ k"],
  ],

  record([k, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = [], ev = (n) => { let t = 0, q = []; for (let b = x - 1; 2 ** b <= n; b += x) { const c = 2 ** (b + 1), f = Math.floor((n + 1) / c), rm = (n + 1) % c, o = f * 2 ** b + Math.max(0, rm - 2 ** b); t += o; q.push([b, f, rm, o]); if (t > k) break; } return [t, q]; }; let lo = 0, hi = 2 * k + 2 ** x; while (lo < hi) { const m = lo + Math.floor((hi - lo + 1) / 2), [t, q] = ev(m); T.push({ n: m, t, q, ok: t <= k, lo, hi }); if (t <= k) lo = m; else hi = m - 1; } const answer = lo, N = Math.max(...T.map((t) => t.n), answer + 1), sm = N <= 21, B = Math.max(1, Math.floor(Math.log2(N)) + 1), ft = ev(answer)[0];
    push(0, ["Giá của một số", "The price of a number"], [`Là số bit 1 của nó ở các vị trí <b>chia hết cho ${x}</b> (đếm từ 1, từ phải). Tìm n lớn nhất để tổng giá của 1..n ≤ <b>${num(k)}</b>.`, `It is its count of 1 bits at positions <b>divisible by ${x}</b> (from 1, from the right). Find the largest n with total price of 1..n ≤ <b>${numE(k)}</b>.`], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Tổng giá của 1..${num(answer)} là <b>${num(ft)}</b>.`, `The total price of 1..${numE(answer)} is <b>${numE(ft)}</b>.`], { n: answer, ok: true });
    push(1, ["Cộng giá từng số một?", "Add the prices one by one?"], ["k tới <b>10¹⁵</b>, đáp án cũng cỡ đó. Không thể đi hết.", "k goes up to <b>10¹⁵</b> and so does the answer. Walking there is hopeless."], {});
    push(2, ["Đếm theo cột, không theo số", "Count by column, not by number"], [`Cột bit b lặp lại: <b>2ᵇ số 0 rồi 2ᵇ số 1</b>. Đếm số 1 của cả cột trong một phép tính.`, `Bit column b repeats: <b>2ᵇ zeros then 2ᵇ ones</b>. One formula counts all its ones.`], { cl: true, lines: [0, 1, 2] });
    const TT = T.length > 9 ? [...T.slice(0, 4), ...T.slice(-3)] : T;
    TT.forEach((t) => { const L = t.q.map((q) => q[3]); push(2, [`Thử n = ${num(t.n)}: tổng ${t.ok ? "" : "≥ "}${num(t.t)}`, `Try n = ${numE(t.n)}: total ${t.ok ? "" : "≥ "}${numE(t.t)}`], [`${L.length > 1 && L.length < 6 ? `${L.map((v) => num(v)).join(" + ")} = ${num(t.t)}. ` : ""}${t.ok ? "Không quá k: <b>thử lớn hơn</b>." : "Vượt k: <b>thử nhỏ hơn</b>."}`, `${L.length > 1 && L.length < 6 ? `${L.map((v) => numE(v)).join(" + ")} = ${numE(t.t)}. ` : ""}${t.ok ? "Within k: <b>try larger</b>." : "Above k: <b>try smaller</b>."}`], { n: t.n, ok: t.ok, tt: num(t.t), rg: [num(t.lo), num(t.hi)], lines: [0, 1, 2, 3] }); });
    end([`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], ["Vài chục lần thử, mỗi lần vài chục cột: <b>O(log² k)</b>.", "A few dozen tries of a few dozen columns: <b>O(log² k)</b>."], ["Đếm bit của cả một dãy số? Đếm theo <b>cột</b>. Tổng chỉ tăng thì <b>tìm nhị phân</b>.", "Counting bits of a whole range? Go by <b>column</b>. A growing total means <b>binary search</b>."], { n: answer, ok: true, lines: [3] });
    return { answer, steps, k, x, sm, N, B, out: num(answer), outE: numE(answer), ks: num(k) };
  },

  draw(st, g, { k, x, sm, N, B, out, outE, ks }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(bảng nhị phân quá lớn để vẽ)", "(binary table too large to draw)"]); if (st.rg) chips("q", [`n = ${st.tt === undefined ? "" : st.n}`], () => (st.ok ? "g2!" : "red!"), { size: 16 }); } else { note("tn", ["mỗi cột đứng là một số, viết nhị phân:", "each vertical column is a number in binary:"], { size: 12.5 }); const on = st.n != null; table("t", Array.from({ length: B }, (_, q) => Array.from({ length: N + 1 }, (_, v) => (v >> (B - 1 - q)) & 1)), (v, q, j) => { const pay = (B - q) % x === 0; return !pay ? "-" : on && j > st.n ? "-" : v ? (on ? (st.ok ? "g2" : "red") : "g1") : ""; }, { top: Array.from({ length: N + 1 }, (_, v) => v), side: Array.from({ length: B }, (_, q) => String(B - q)), sw: 16, max: 30, h: 24, size: 12.5 }); if (on) { const pr = Array.from({ length: N + 1 }, (_, v) => { let c = 0; for (let b = x - 1; b < B; b += x) c += (v >> b) & 1; return c; }); note("pn", ["giá của mỗi số:", "price of each number:"], { size: 12.5 }); table("p", [pr.map((v, j) => (j <= st.n ? v : ""))], (v, _, j) => (v === "" ? "-" : (st.ok ? "g2" : "red") + (j === st.n ? "!" : "")), { side: [""], sw: 16, max: 30, h: 24, size: 12.5 }); } }
    chips("z", [`k = ${ks}`, `x = ${x}`, ...(st.tt != null ? [[`tổng: ${st.tt}`, `total: ${st.tt}`]] : []), ...(st.rg ? [[`n từ ${st.rg[0]} tới ${st.rg[1]}`, `n from ${st.rg[0]} to ${st.rg[1]}`]] : [])], (_, i) => (i < 2 ? "soft" : i === 2 ? (st.ok ? "g2!" : "red!") : "g4"), { size: 13 });
    if (st.done) ans([`n = ${out}`, `n = ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
