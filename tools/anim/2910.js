const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2910, Minimum Number of Groups to Create a Valid Assignment. All groups have size k or k + 1 for some k, and k cannot exceed the smallest count. Try k from large to small: each count needs at least count / (k + 1) groups, rounded up, and works if that many groups of k still fit. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with repeated values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 2, 2, 1, 3, 2, 1, 2, 3, 2, 1, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 10, 10, 3, 1, 1]] },
    ex1: { name: ["Một giá trị chỉ có một", "One value appears once"], input: [[1, 1, 1, 1, 1, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = []; for (let v = 1, m = r(1, 4); v <= m; v++) for (let i = r(1, 6); i > 0; i--) o.push(v); for (let i = o.length - 1; i > 0; i--) { const j = r(0, i); [o[i], o[j]] = [o[j], o[i]]; } return [o];
  },
  code: [
    ["f = số lần của từng giá trị", "f = count of each value"],
    ["với k từ min(f) xuống 1:          (nhóm cỡ k hoặc k + 1)", "for k from min(f) down to 1:          (groups of size k or k + 1)"],
    ["    với mỗi f:   g = ⌈f / (k + 1)⌉          (ít nhóm nhất)", "    for each f:   g = ⌈f / (k + 1)⌉          (fewest groups)"],
    ["        g × k > f:   k này hỏng, thử k nhỏ hơn", "        g × k > f:   this k fails, try a smaller one"],
    ["    mọi f đều được:   trả về tổng các g", "    all f work:   return the sum of the g"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(); for (const v of A) M.set(v, (M.get(v) || 0) + 1); const U = [...M.keys()], F = [...M.values()], mn = F.reduce((a, b) => Math.min(a, b), Infinity), sm = A.length <= 18 && U.length <= 6 && F.every((f) => f <= 12), T = []; let answer = 0, bk = 0; for (let k = mn; k > 0; k--) { let t = 0, bad = -1; const G = []; for (let i = 0; i < F.length; i++) { const q = Math.ceil(F[i] / (k + 1)); if (q * k > F[i]) { bad = i; G.push(q); break; } t += q; G.push(q); } if (T.length < 8) T.push({ k, bad, G, t }); if (bad < 0) { answer = t; bk = k; break; } }
    push(0, ["Chia nhóm cùng loại, cỡ gần bằng nhau", "Same-kind groups of nearly equal size"], ["Mỗi nhóm chỉ một giá trị, hai nhóm bất kỳ <b>chênh nhau không quá 1</b>. Ít nhóm nhất là mấy?", "Each group holds one value, and any two groups <b>differ by at most 1</b> in size. How few groups?"], {});
    push(0, [`Ít nhất ${num(answer)} nhóm`, `At least ${numE(answer)} group${es(answer)}`], [`Các nhóm cỡ <b>${num(bk)}</b> hoặc <b>${num(bk + 1)}</b>.`, `Groups of size <b>${numE(bk)}</b> or <b>${numE(bk + 1)}</b>.`], { G: sm ? T.at(-1).G : null, k: bk, bad: -1 });
    push(1, ["Mỗi giá trị một nhóm?", "One group per value?"], [mn === Math.max(...F) || Math.max(...F) - mn <= 1 ? "Lần này được, nhưng thường số lần <b>chênh nhau nhiều</b>." : `Cỡ sẽ từ ${num(mn)} đến ${num(Math.max(...F))}: <b>chênh quá 1</b>.`, mn === Math.max(...F) || Math.max(...F) - mn <= 1 ? "Here that works, but usually the counts <b>differ too much</b>." : `Sizes would run from ${numE(mn)} to ${numE(Math.max(...F))}: <b>more than 1 apart</b>.`], { G: sm ? F.map(() => 1) : null, k: 0, bad: -2 });
    push(2, ["Mọi nhóm có cỡ k hoặc k + 1", "Every group has size k or k + 1"], [`Giá trị ít nhất có ${num(mn)} bản, nên k ≤ <b>${num(mn)}</b>. k càng lớn càng ít nhóm: thử <b>từ lớn xuống</b>.`, `The rarest value has ${numE(mn)}, so k ≤ <b>${numE(mn)}</b>. Larger k means fewer groups: go <b>from large to small</b>.`], { cn: true, lines: [0, 1] });
    T.forEach((t) => push(2, t.bad < 0 ? [`k = ${num(t.k)}: được, ${num(t.t)} nhóm`, `k = ${numE(t.k)}: works, ${numE(t.t)} group${es(t.t)}`] : [`k = ${num(t.k)}: hỏng`, `k = ${numE(t.k)}: fails`], t.bad < 0 ? [`${t.G.length <= 6 ? t.G.join(" + ") + " = " : ""}<b>${num(t.t)}</b> nhóm cỡ ${num(t.k)} hoặc ${num(t.k + 1)}.`, `${t.G.length <= 6 ? t.G.join(" + ") + " = " : ""}<b>${numE(t.t)}</b> group${es(t.t)} of size ${numE(t.k)} or ${numE(t.k + 1)}.`] : [`Số lần ${num(F[t.bad])} cần ${num(t.G[t.bad])} nhóm, mà ${num(t.G[t.bad])} × ${num(t.k)} = <b>${num(t.G[t.bad] * t.k)}</b> > ${num(F[t.bad])}.`, `Count ${numE(F[t.bad])} needs ${numE(t.G[t.bad])} group${es(t.G[t.bad])}, but ${numE(t.G[t.bad])} × ${numE(t.k)} = <b>${numE(t.G[t.bad] * t.k)}</b> > ${numE(F[t.bad])}.`], { G: sm ? t.G : null, k: t.k, bad: t.bad, lines: t.bad < 0 ? [1, 2, 4] : [1, 2, 3] }));
    end([`Ít nhất <b>${num(answer)}</b> nhóm.`, `At least <b>${numE(answer)}</b> group${es(answer)}.`], ["Số k thử × số giá trị khác nhau ≤ n: <b>O(n)</b>.", "Values of k tried × distinct values ≤ n: <b>O(n)</b>."], ["Thử hết mà vẫn nhanh? Hãy <b>đếm kỹ</b> xem có bao nhiêu lần thử.", "Can trying everything be fast? <b>Count carefully</b> how many tries there are."], { G: sm ? T.at(-1).G : null, k: bk, bad: -1, lines: [4] });
    return { answer, steps, A, U, F, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, U, F, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4", "soft", "ink"], cl = (v) => co[U.indexOf(v) % 6]; cells("a", A, (v) => cl(v), { idx: false, max: 40, h: 32 }); if (st.G || st.cn) { note("rn", st.cn ? ["gom theo giá trị:", "collected by value:"] : st.bad === -2 ? ["mỗi giá trị một nhóm:", "one group per value:"] : [`nhóm cỡ ${st.k} hoặc ${st.k + 1}:`, `groups of size ${st.k} or ${st.k + 1}:`], { size: 13 }); const mx = Math.max(...F), u = Math.min(30, (W - 60) / (mx + 4)), x0 = Math.max(30, W / 2 - (mx * u) / 2); U.forEach((v, i) => { const q = st.G ? st.G[i] : null, bad = st.bad === i, at = y + 15; let x = x0, ex = q ? F[i] - q * st.k : 0; const sz = !q ? [F[i]] : st.bad === -2 ? [F[i]] : bad ? [F[i]] : Array.from({ length: q }, () => (ex-- > 0 ? st.k + 1 : st.k)); sz.forEach((z, a) => { g.box("w" + i + "_" + a, x + z * u / 2, at, z * u + 2, 28, { t: "", r: 6, ...look(q == null && st.G ? "-" : bad ? "red!" : st.bad === -2 ? "red" : cl(v)) }); for (let c = 0; c < z; c++) g.box("c" + i + "_" + a + "_" + c, x + (c + .5) * u, at, Math.min(20, u - 4), 20, { t: v, size: 13, bold: true, r: 10, layer: 2, ...look(q == null && st.G ? "-" : "") }); x += z * u + 9; }); y += 34; }); } }
    if (st.done) ans([`${out} nhóm`, `${outE} ${one ? "group" : "groups"}`]);
    g.text("floor", 0, y, "");
  },
};
