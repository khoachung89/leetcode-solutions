const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1481, Least Number of Unique Integers after K Removals. A value disappears only when every copy of it is gone, so each value costs as many removals as it has copies. Buy the cheapest first until the budget runs out. Viewers play, pause, step or scrub, switch language, change speed and try random arrays with a number of removals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 7, 2, 4, 4, 7, 9, 2], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 1, 1, 3, 3, 2], 3] },
    ex1: { name: ["Xoá hết", "Remove everything"], input: [[1, 2, 3], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10); return [arr(n, () => r(1, 5)), r(0, n)];
  },
  code: [
    ["đếm mỗi giá trị có mấy bản", "count the copies of each value"],
    ["xếp các số đếm từ nhỏ tới lớn,     còn lại = số giá trị khác nhau", "sort the counts from small to large,     left = number of different values"],
    ["với mỗi số đếm c:", "for each count c:"],
    ["    k < c:     dừng          (không đủ để xoá hẳn)", "    k < c:     stop          (not enough to wipe it out)"],
    ["    k − c,     còn lại − 1", "    k − c,     left − 1"],
    ["trả về còn lại", "return left"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = new Map(); A.forEach((x) => M.set(x, (M.get(x) || 0) + 1)); const G = [...M].map(([v, c]) => ({ v, c })).sort((a, b) => a.c - b.c || a.v - b.v), T = [], m = G.length, sm = n <= 10 && m <= 7 && A.every((v) => v <= 99); let q = k, answer = m, stop = false; G.forEach((g0, i) => { if (stop) return; const ok = q >= g0.c; T.push({ i, v: g0.v, c: g0.c, ok, before: q, left: ok ? q - g0.c : q, rem: ok ? answer - 1 : answer }); if (ok) { q -= g0.c; answer--; } else stop = true; }); const nv = new Set(A.slice(k)).size;
    push(0, [`Xoá đúng ${num(k)} phần tử`, `Remove exactly ${numE(k)} item${es(k)}`], ["Sau khi xoá, mảng còn <b>ít nhất bao nhiêu giá trị khác nhau</b>?", "After removing them, what is the <b>fewest different values</b> that can remain?"], { p: 0, g: 0 });
    push(0, [`Còn ít nhất ${num(answer)}`, `${numE(answer)} at the least`], [`Lúc đầu có ${num(m)} giá trị khác nhau, xoá hẳn được ${num(m - answer)}.`, `There were ${numE(m)} different value${es(m)}; ${numE(m - answer)} can be wiped out.`], { p: 0, g: 0 });
    push(1, ["Xoá phần tử nào cũng được?", "Does it matter which ones?"], nv > answer ? [`Xoá ${num(k)} phần tử đầu thì vẫn còn <b>${num(nv)}</b> giá trị. Xoá <b>một phần</b> các bản của một số là phí công.`, `Removing the first ${numE(k)} still leaves <b>${numE(nv)}</b> values. Removing <b>only some copies</b> of a number is wasted.`] : ["Có: xoá <b>một phần</b> các bản của một số là phí công, số đó vẫn còn.", "Yes: removing <b>only some copies</b> of a number is wasted, the number is still there."], { p: 0, g: 0, x: k && nv > answer ? k : 0 });
    push(2, ["Mỗi giá trị có một cái giá", "Every value has a price"], ["Muốn một giá trị biến mất phải xoá <b>mọi bản</b> của nó. Mất giá trị nào cũng lợi như nhau, nên xoá cái <b>rẻ nhất trước</b>.", "To make a value vanish, remove <b>all its copies</b>. Each one gone is worth the same, so take the <b>cheapest first</b>."], { p: 1, g: 0, q: k, rem: m, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`Xoá hết số ${t.v}: tốn ${t.c}`, `Wipe out ${t.v}: costs ${t.c}`] : [`Số ${t.v} có ${t.c} bản: không đủ`, `${t.v} has ${t.c} copies: not enough`], t.ok ? [`Còn ${t.left} lượt xoá và <b>${t.rem}</b> giá trị.`, `${t.left} removal${es(t.left)} left and <b>${t.rem}</b> value${es(t.rem)}.`] : [t.before ? `Chỉ còn ${t.before} lượt, xoá bớt vài bản cũng không làm mất số nào. Các số sau còn đắt hơn hoặc bằng. Dừng.` : "Hết lượt xoá. Dừng.", t.before ? `Only ${t.before} removal${es(t.before)} left; taking a few copies removes no value. The rest cost at least as much. Stop.` : "No removals left. Stop."], { p: 1, g: t.ok ? t.i + 1 : t.i, i: t.i, ok: t.ok, q: t.left, rem: t.rem, lines: t.ok ? [2, 4] : [2, 3] })); else push(2, ["Mua từ rẻ tới đắt", "Buy from cheap to expensive"], ["Dừng khi không đủ lượt cho giá trị kế tiếp.", "Stop when the next value costs too much."], { lines: [2, 3, 4] });
    end([`Còn <b>${num(answer)}</b> giá trị.`, `<b>${numE(answer)}</b> value${es(answer)} left.`], ["Sắp xếp các số đếm: <b>O(n log n)</b>.", "Sorting the counts: <b>O(n log n)</b>."], ["Món nào cũng lợi như nhau, chỉ khác giá? <b>Mua món rẻ nhất trước</b>.", "Every item is worth the same and only prices differ? <b>Buy the cheapest first</b>."], { p: 1, g: m - answer, q, rem: answer, lines: [5] });
    return { answer, steps, A: sm ? A : [], G: sm ? G : [], n, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, G, n, m, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(42, (W - 16) / n), xr = W / 2 - (n * u) / 2, h = 31, mx = G[G.length - 1].c, c = Math.min(58, (W - 16) / m), xk = W / 2 - (m * c) / 2, seen = {}, yb = y + mx * h + 6; A.forEach((v, i) => { const p = G.findIndex((z) => z.v === v), lv = (seen[v] = (seen[v] || 0) + 1) - 1, gone = p < st.g, hot = st.i === p; g.box("a" + i, st.p ? xk + (p + 0.5) * c : xr + (i + 0.5) * u, st.p ? yb - (lv + 0.5) * h : y + 24, Math.min(st.p ? c - 6 : u - 6, 42), st.p ? h - 5 : 36, { t: String(v), size: 16, bold: true, r: 7, c: st.x && i < st.x ? "red" : gone ? (hot ? "g1" : "line") : hot && !st.ok ? "red" : "g0", fill: gone && !hot ? "pane" : "tint", dash: gone, dim: gone && !hot, on: hot }); }); if (st.p) { G.forEach((z, p) => { const gone = p < st.g; g.line("u" + p, xk + p * c + 5, yb + 1, xk + (p + 1) * c - 5, yb + 1, { c: "soft", w: 3 }); g.text("t" + p, xk + (p + 0.5) * c, yb + 15, gone ? "✓" : String(z.c), { size: 15, bold: true, c: gone ? "g1" : "soft" }); }); y = yb + 28; note("lg", ["dưới mỗi cột: giá để xoá hết", "below each pile: the price to wipe it out"], { size: 13 }); chips("sc", [g.t(["còn xoá được: ", "removals left: "]) + st.q, g.t(["số giá trị: ", "values: "]) + st.rem], (v, i) => (i ? "g2" : "g1"), { size: 15, h: 31 }); } else y += 46; }
    if (st.done) ans([`${out} giá trị`, outE]);
    g.text("floor", 0, y, "");
  },
};
