const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1577, Number of Ways Where Square of Number Is Equal to Product of Two Numbers. For one square x², a value a needs the partner x² / a. With a table of counts in the other list you know at once how many partners there are. Do it both ways round. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 8, 2], [2, 8, 2, 4, 9, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 4], [5, 2, 8, 9]] },
    ex1: { name: ["Toàn số 1", "All ones"], input: [[1, 1], [1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 9)), arr(r(1, 6), () => r(1, 9))];
  },
  code: [
    ["đếm(bình phương, thừa số):", "count(squares, factors):"],
    ["    lần = bảng đếm các thừa số", "    times = table of counts of the factors"],
    ["    với mỗi x, mỗi giá trị a trong bảng,     a chia hết x²,     b = x² / a:", "    for each x, each value a in the table,     a divides x²,     b = x² / a:"],
    ["        b = a:     + lần[a] × (lần[a] − 1) / 2", "        b = a:     + times[a] × (times[a] − 1) / 2"],
    ["        b > a:     + lần[a] × lần[b]", "        b > a:     + times[a] × times[b]"],
    ["trả về đếm(A, B) + đếm(B, A)", "return count(A, B) + count(B, A)"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let answer = 0; const T = [], sm = A.length <= 8 && B.length <= 8 && Math.max(...A, ...B) <= 99, cnt = (S, F, side) => { const m = new Map(), c = new Map(); F.forEach((v) => m.set(v, (m.get(v) || 0) + 1)); S.forEach((v) => c.set(v, (c.get(v) || 0) + 1)); let tot = 0; for (const [x, k] of c) { const t = x * x; let p = 0, W0 = []; for (const [a, ca] of m) { if (t % a) continue; const b = t / a; if (b === a) { const z = (ca * (ca - 1)) / 2; if (z) { p += z; W0.push([a, b, z]); } } else if (b > a && m.has(b)) { const z = ca * m.get(b); p += z; W0.push([a, b, z]); } } tot += p * k; answer += p * k; if (sm) { const pr = []; for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) if (F[i] * F[j] === t) pr.push([i, j]); T.push({ side, x, k, t, p, w: W0, pr, sum: answer }); } } return tot; }; const c1 = cnt(A, B, 0), c2 = cnt(B, A, 1), na = A.length, nb = B.length, h1 = T.filter((t) => t.p), z0 = [0, 1].map((s) => T.filter((t) => !t.p && t.side === s));
    push(0, ["Bình phương bằng tích của hai số", "A square equal to a product of two"], ["Lấy một số ở danh sách này, <b>hai số ở hai chỗ khác nhau</b> của danh sách kia, sao cho x² = tích của chúng. Tính cả hai chiều. Có bao nhiêu cách?", "Take one number from one list and <b>two at different places</b> in the other, so that x² = their product. Count both ways round. How many?"], {});
    push(0, [`Có ${num(answer)} cách`, `${numE(answer)} way${es(answer)}`], [`Chiều thứ nhất ${num(c1)}, chiều ngược lại ${num(c2)}.`, `${numE(c1)} one way round, ${numE(c2)} the other.`], h1.length ? { side: h1[0].side, x: h1[0].x, pr: h1[0].pr } : {});
    push(1, ["Thử mọi cặp cho từng số?", "Try every pair for every number?"], ["Mỗi số lại duyệt hết các cặp của danh sách kia. Hai danh sách 1.000 số là khoảng <b>1 tỉ</b> phép thử.", "Each number goes through all pairs of the other list. With 1,000 numbers each, about <b>1 billion</b> tries."], {});
    push(2, ["Biết a thì biết ngay b", "Knowing a tells you b"], ["Với x² cố định, a chỉ đi được với <b>b = x² / a</b>. Đếm sẵn mỗi giá trị xuất hiện mấy lần là biết ngay có bao nhiêu cặp.", "With x² fixed, a only goes with <b>b = x² / a</b>. Count how often each value appears, and the number of pairs follows at once."], { lines: [0, 1] });
    if (sm) [0, 1].forEach((s) => { const L = T.filter((t) => t.side === s && t.p).slice(0, 5); L.forEach((t) => push(2, [`${t.x}² = ${t.t}: ${t.p} cặp`, `${t.x}² = ${t.t}: ${t.p} pair${es(t.p)}`], [`${t.w.map(([a, b, z]) => `${a} × ${b} (${z} cặp)`).join(", ")}.${t.k > 1 ? ` Có ${t.k} số ${t.x} nên nhân ${t.k}.` : ""} Tổng: <b>${t.sum}</b>.`, `${t.w.map(([a, b, z]) => `${a} × ${b} (${z} pair${es(z)})`).join(", ")}.${t.k > 1 ? ` There are ${t.k} of ${t.x}, so times ${t.k}.` : ""} Total: <b>${t.sum}</b>.`], { side: s, x: t.x, pr: t.pr, lines: [2, ...(t.w.some((w) => w[0] === w[1]) ? [3] : []), ...(t.w.some((w) => w[0] !== w[1]) ? [4] : [])] })); if (z0[s].length) push(2, [`${z0[s].map((t) => t.x + "²").join(", ")}: không có cặp`, `${z0[s].map((t) => t.x + "²").join(", ")}: no pairs`], [`${s ? "Lấy bình phương ở hàng dưới, cặp ở hàng trên." : "Lấy bình phương ở hàng trên, cặp ở hàng dưới."}`, `${s ? "Squares from the bottom row, pairs from the top." : "Squares from the top row, pairs from the bottom."}`], { side: s, xs: z0[s].map((t) => t.x), pr: [], lines: [2] }); }); else push(2, ["Làm cho cả hai chiều", "Do it both ways round"], ["Cùng một hàm, chỉ đổi chỗ hai danh sách.", "The same function with the lists swapped."], { lines: [2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi số duyệt bảng đếm của bên kia: <b>O(n × m)</b>.", "Each number scans the other side's table: <b>O(n × m)</b>."], ["Tìm cặp có <b>tích</b> cho trước cũng như tìm cặp có tổng: lấy một số, <b>tra số còn thiếu</b>.", "Finding pairs with a given <b>product</b> is like pairs with a sum: take one, <b>look up the missing one</b>."], { lines: [5] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(lists too long to draw)"]); else { const C = ["g2", "g3", "g1", "g4"], sd = st.side, isX = (v) => (st.xs ? st.xs.includes(v) : st.x === v), inP = (i) => (st.pr || []).some((q) => q.includes(i)), lk = (s) => (v, i) => (sd == null ? "" : sd === s ? (isX(v) ? "g0#" : "-") : inP(i) ? "g2!" : st.xs ? "" : "-"); y += 46; const a = cells("a", A, lk(0), { idx: false, max: 46, h: 38, size: 18 }); y += 26; const b = cells("c", B, lk(1), { idx: false, max: 46, h: 38, size: 18 }); (st.pr || []).forEach(([i, j], q) => { const c = C[q % 4], bd = 14 + Math.min(26, (j - i) * 7); if (sd === 0) g.line("p" + q, b.X(i), b.y + 20, b.X(j), b.y + 20, { c, w: 2.4, bend: -bd }); else g.line("p" + q, a.X(i), a.y - 20, a.X(j), a.y - 20, { c, w: 2.4, bend: bd }); }); y = b.y + 64; }
    if (st.done) ans([`${out} cách`, `${outE} way` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
