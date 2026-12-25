const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1090, Largest Values From Labels. Go through the items from the dearest down and take each one whose label still has room. Skipping a dear item for a cheaper one never helps. Viewers play, pause, step or scrub, switch language, change speed and try random small lists of items with labels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 7, 8, 3, 6], [2, 1, 1, 1, 3, 2], 4, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 3, 2, 1], [1, 1, 2, 2, 3], 3, 1] },
    ex1: { name: ["Hết món hợp lệ", "Runs out of allowed items"], input: [[1, 2, 3, 2], [5, 5, 5, 7], 3, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), k = r(1, 4); return [arr(n, () => r(0, 20)), arr(n, () => r(1, k)), r(1, n), r(1, Math.min(n, 3))];
  },
  code: [
    ["xếp các món theo giá trị giảm dần", "sort the items by value, largest first"],
    ["với mỗi món:", "for each item:"],
    ["    đã đủ số món cần lấy:     dừng", "    enough items taken:     stop"],
    ["    nhãn của nó chưa dùng hết lượt:     lấy, cộng giá trị", "    its label is not used up:     take it, add the value"],
    ["    nhãn đã hết lượt:     bỏ qua", "    label used up:     skip it"],
  ],

  record([A, L, want, lim]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, od = A.map((_, i) => i).sort((a, b) => A[b] - A[a] || a - b), S = [], used = {}; let s = 0, t = 0; for (const i of od) { if (t === want) break; const u = used[L[i]] || 0, ok = u < lim; if (ok) { used[L[i]] = u + 1; s += A[i]; t++; } S.push({ i, ok, s, t, u: { ...used } }); } const answer = s, lb = [...new Set(L)].sort((a, b) => a - b), sm = n <= 9 && lb.length <= 5 && Math.max(...A) < 1000, tp = od.slice(0, want), c0 = {}; tp.forEach((i) => { c0[L[i]] = (c0[L[i]] || 0) + 1; }); const br = lb.find((q) => (c0[q] || 0) > lim), ts = tp.reduce((q, i) => q + A[i], 0);
    push(0, [`Chọn nhiều nhất ${num(want)} món có tổng lớn nhất`, `Pick at most ${numE(want)} item${es(want)} with the largest sum`], [`Mỗi món có giá trị và một nhãn (màu). <b>Mỗi nhãn chỉ được dùng tối đa ${num(lim)} lần.</b>`, `Each item has a value and a label (colour). <b>A label may be used at most ${numE(lim)} time${es(lim)}.</b>`], { k: 0, o: 0 });
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest sum is ${numE(answer)}`], [`Lấy ${num(t)} món.`, `Taking ${numE(t)} item${es(t)}.`], { k: S.length, o: 0 });
    push(1, [`Cứ lấy ${num(want)} món đắt nhất?`, `Just take the ${numE(want)} dearest?`], br !== undefined ? [`Tổng ${num(ts)}, nhưng nhãn ${br} bị dùng <b>${c0[br]} lần</b>, quá hạn mức ${num(lim)}.`, `The sum is ${numE(ts)}, but label ${br} is used <b>${c0[br]} times</b>, over the limit of ${numE(lim)}.`] : ["Lần này hợp lệ, nhưng chỉ vì không nhãn nào bị dùng quá. Phải đếm lượt của từng nhãn.", "It is allowed here, only because no label is overused. The uses of each label must be counted."], { k: 0, o: 0, tp, br: br === undefined ? null : br });
    push(2, ["Đắt trước, xem nhãn còn lượt không", "Dearest first, checking its label"], ["Món đắt mà nhãn còn lượt thì <b>cứ lấy</b>: nếu bỏ nó, sau này chỉ đổi được món rẻ hơn hoặc bằng.", "If a dear item's label has room, <b>take it</b>: skipping it only leaves items that are worth no more."], { k: 0, o: 1, lines: [0] });
    if (sm) S.forEach((q, j) => push(2, q.ok ? [`Lấy món ${A[q.i]}: tổng ${num(q.s)}`, `Take the ${A[q.i]}: sum ${numE(q.s)}`] : [`Bỏ món ${A[q.i]}`, `Skip the ${A[q.i]}`], q.ok ? [`Nhãn ${L[q.i]} đã dùng ${q.u[L[q.i]]}/${num(lim)} lượt.${q.t === want ? " <b>Đủ số món, dừng.</b>" : ""}`, `Label ${L[q.i]} is used ${q.u[L[q.i]]} of ${numE(lim)}.${q.t === want ? " <b>Enough items, stop.</b>" : ""}`] : [`Nhãn ${L[q.i]} đã hết lượt, và lượt đã dùng là cho những món đắt hơn hoặc bằng.`, `Label ${L[q.i]} is used up, on items worth at least as much.`], { k: j + 1, o: 1, cu: q.i, lines: q.ok ? (q.t === want ? [3, 2] : [1, 3]) : [1, 4] })); else push(2, ["Đi lần lượt từ món đắt nhất", "Go on from the dearest"], [`Lấy được ${num(t)} món.`, `${numE(t)} items taken.`], { k: S.length, o: 1, lines: [1, 2, 3, 4] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["Sắp xếp rồi đi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Tham lam đúng khi <b>đổi món rẻ lấy món đắt</b> không bao giờ làm hỏng gì.", "Greedy is right when <b>swapping a cheap item for a dear one</b> never breaks anything."], { k: S.length, o: 1 });
    return { answer, steps, A: sm ? A : [], L, lb, od, S: sm ? S : [], want, lim, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, L, lb, od, S, want, lim, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều món để vẽ)", "(too many items to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "soft"], co = (i) => C[lb.indexOf(L[i])], u = Math.min(56, (W - 8) / n), x0 = W / 2 - (n * u) / 2, ps = []; (st.o ? od : A.map((_, i) => i)).forEach((i, p) => { ps[i] = p; }); const stt = Array(n).fill(0); S.slice(0, st.k).forEach((q) => { stt[q.i] = q.ok ? 1 : 2; }); const cy = y + 26; A.forEach((v, i) => { const X = x0 + (ps[i] + 0.5) * u, tk = stt[i] === 1 || (st.tp && st.tp.includes(i)), bd = st.tp && st.tp.includes(i) && L[i] === st.br, sk = stt[i] === 2; g.box("c" + i, X, cy, u - 5, 44, { t: String(v), size: Math.max(11, Math.min(19, ((u - 8) / String(v).length) * 1.6)), bold: true, r: 8, c: bd ? "red" : co(i), fill: sk ? "pane" : tk ? "solid" : "tint", dash: sk, on: st.cu === i }); g.text("m" + i, X, cy + 33, sk ? "✗" : tk ? (bd ? "✗" : "✓") : "·", { size: 15, bold: true, c: sk || bd ? "red" : tk ? "g2" : "line" }); }); y = cy + 48; const last = st.k ? S[st.k - 1] : null, uu = last ? last.u : {}; const cnt = (q) => (st.tp ? st.tp.filter((i) => L[i] === q).length : uu[q] || 0); chips("lb", lb.map((q) => g.t(["nhãn ", "label "]) + q + ": " + cnt(q) + "/" + lim), (v, i) => C[i] + (cnt(lb[i]) >= lim ? "!" : ""), { size: 14, h: 28 }); if (!st.done) note("sm", [`đã lấy ${last ? last.t : st.tp ? st.tp.length : 0}/${want} món, tổng ${last ? last.s : st.tp ? st.tp.reduce((a, i) => a + A[i], 0) : 0}`, `taken ${last ? last.t : st.tp ? st.tp.length : 0} of ${want}, sum ${last ? last.s : st.tp ? st.tp.reduce((a, i) => a + A[i], 0) : 0}`], { size: 14.5, bold: true, c: st.tp && st.br != null ? "red" : "g2" }); }
    if (st.done) ans([`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
