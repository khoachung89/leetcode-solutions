const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1838, Frequency of the Most Frequent Element. After sorting, the numbers raised to one target always sit side by side and end at it. Slide a window whose missing area stays within the budget. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and budgets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 4, 6, 5, 13, 8, 6], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 8, 13], 5] },
    ex1: { name: ["Nâng được tất cả", "Everything can be raised"], input: [[1, 2, 4], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 15)), r(0, 15)];
  },
  code: [
    ["sắp xếp tăng dần,     trái = 0,     tổng = 0", "sort in increasing order,     left = 0,     sum = 0"],
    ["với phải = 0, 1, …          (đích = số ở phải):", "for right = 0, 1, …          (target = number at right):"],
    ["    tổng + đích", "    sum + target"],
    ["    khi đích × (phải − trái + 1) − tổng > k:     bỏ số ở trái,     trái + 1", "    while target × (right − left + 1) − sum > k:     drop the left number,     left + 1"],
    ["    nhiều nhất = max(nhiều nhất,     phải − trái + 1)", "    best = max(best,     right − left + 1)"],
    ["trả về nhiều nhất", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice().sort((a, b) => a - b), T = [], sm = n <= 10 && S[n - 1] <= 99; let l = 0, t = 0, answer = 0, bw = [0, 0]; for (let r = 0; r < n; r++) { t += S[r]; const c0 = S[r] * (r - l + 1) - t, l0 = l; while (S[r] * (r - l + 1) - t > k) { t -= S[l]; l++; } const len = r - l + 1, up = len > answer; if (up) { answer = len; bw = [l, r]; } if (sm) T.push({ r, l0, l, c0, c: S[r] * len - t, len, up, best: answer }); } let mx = 0, rem = k; for (let i = n - 1; i >= 0 && S[n - 1] - S[i] <= rem; i--) { rem -= S[n - 1] - S[i]; mx++; }
    push(0, ["Làm một số xuất hiện nhiều nhất", "Make one value appear the most"], [`Được cộng 1 vào phần tử bất kỳ, <b>tổng cộng nhiều nhất ${num(k)} lần</b>. Một giá trị có thể xuất hiện nhiều nhất mấy lần?`, `We may add 1 to any element, <b>at most ${numE(k)} time${es(k)} in all</b>. How often can one value then appear?`], { a: A });
    push(0, [`Nhiều nhất ${num(answer)} lần`, `At most ${numE(answer)} time${es(answer)}`], sm ? [`Nâng nhóm đang tô lên ${S[bw[1]]}.`, `Raise the shaded group to ${S[bw[1]]}.`] : [`Nâng một nhóm lên ${num(S[bw[1]])}.`, `Raise a group to ${numE(S[bw[1]])}.`], { a: S, w: bw });
    push(1, ["Nâng lên số lớn nhất?", "Raise to the largest number?"], mx < answer ? [`Đích là ${num(S[n - 1])} thì chỉ được <b>${num(mx)}</b> số. Đích thấp hơn nhưng <b>đông hàng xóm hơn</b> sẽ tốt hơn.`, `With target ${numE(S[n - 1])} we get only <b>${numE(mx)}</b>. A lower target with <b>more close neighbours</b> does better.`] : ["Ở đây thì đúng, nhưng thường thì đích thấp hơn mà <b>đông hàng xóm hơn</b> sẽ tốt hơn.", "Right here, but often a lower target with <b>more close neighbours</b> does better."], { a: S, w: [n - mx, n - 1], bad: mx < answer });
    push(2, ["Sắp xếp để hàng xóm đứng cạnh nhau", "Sort so neighbours sit together"], ["Chỉ được tăng, nên nhóm tốt nhất là <b>các số ngay trước đích</b>. Phí là phần còn thiếu ở trên đầu các cột.", "Only increases are allowed, so the best group is <b>the numbers just before the target</b>. The cost is the missing area above the bars."], { a: S, lines: [0] });
    if (sm) T.forEach((x) => push(2, [`Đích ${S[x.r]}: ${x.len} số, phí ${x.c}`, `Target ${S[x.r]}: ${x.len} number${es(x.len)}, cost ${x.c}`], x.l > x.l0 ? [`Nếu giữ cả ${S[x.l0]} thì tốn ${x.c0}, quá ${k}. <b>Bỏ ${x.l - x.l0} số</b> bên trái.`, `Keeping ${S[x.l0]} would cost ${x.c0}, over ${k}. <b>Drop ${x.l - x.l0}</b> on the left.`] : [`Vẫn trong ngân sách ${k}.${x.up ? " <b>Nhiều hơn trước</b>." : ""}`, `Still within the budget of ${k}.${x.up ? " <b>More than before</b>." : ""}`], { a: S, w: [x.l, x.r], c: x.c, best: x.best, up: x.up, lines: x.l > x.l0 ? [1, 2, 3, 4] : [1, 2, 4] })); else push(2, ["Trượt cửa sổ", "Slide the window"], ["Trái không bao giờ lùi lại.", "The left end never goes back."], { a: S, lines: [1, 2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> lần.`, `At most <b>${numE(answer)}</b> time${es(answer)}.`], ["Sắp xếp rồi trượt: <b>O(n log n)</b>.", "Sort, then slide: <b>O(n log n)</b>."], ["Phí chỉ tăng khi cửa sổ rộng ra? <b>Cửa sổ trượt</b>: vượt ngân sách thì bỏ bên trái.", "Cost only grows with the window? <b>Sliding window</b>: over budget, drop from the left."], { a: S, w: bw, lines: [5] });
    return { answer, steps, n, k, sm, mx: S[n - 1], out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, k, sm, mx, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const H = 128, u = Math.min(42, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 14 + H, hh = (v) => (v / mx) * (H - 4), w = st.w, tg = w ? st.a[w[1]] : 0; st.a.forEach((v, i) => { const inn = w && i >= w[0] && i <= w[1], t = w && w[1] === i, c = st.bad && inn ? "red" : t ? "g1" : inn ? "g2" : "line"; g.box("b" + i, X(i), yb - hh(v) / 2, u - 7, hh(v), { t: "", r: 3, c: w ? c : "g0", fill: inn || !w ? "tint" : "pane", on: t }); if (inn && v < tg) { const d = hh(tg) - hh(v); g.box("g" + i, X(i), yb - hh(v) - d / 2, u - 7, d, { t: d > 14 ? `+${tg - v}` : "", size: 13, bold: true, r: 2, c: "g3", fill: "tint", dash: true }); } g.text("t" + i, X(i), yb + 14, String(v), { size: 16, bold: true, c: inn ? c : "ink" }); }); if (w) g.line("tg", X(w[0]) - u / 2, yb - hh(tg), X(w[1]) + u / 2, yb - hh(tg), { c: st.bad ? "red" : "g1", w: 2.6, layer: 2 }); g.line("ax", X(0) - u / 2, yb, X(n - 1) + u / 2, yb, { c: "soft", w: 1.6 }); y = yb + 32; if (st.c != null) chips("c", [[`phí: ${st.c} / ${k}`, `cost: ${st.c} / ${k}`], [`nhiều nhất: ${st.best}`, `best: ${st.best}`]], (v, i) => (i ? (st.up ? "g2#" : "g2") : "g3"), { size: 14, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
