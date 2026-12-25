const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2012, Sum of Beauty in the Array. Being larger than everything on the left means being larger than the left maximum, and smaller than everything on the right means smaller than the right minimum. Both are known beforehand, so each number takes two comparisons. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 5, 6, 9, 7, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 6, 4]] },
    ex1: { name: ["Tăng đều", "Always rising"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), (_) => r(1, 9)).map((v, i) => v + i)];
  },
  code: [
    ["nhỏ[i] = số nhỏ nhất từ i tới cuối", "low[i] = smallest number from i to the end"],
    ["lớn = nums[0],     tổng = 0", "high = nums[0],     total = 0"],
    ["với i = 1 … n − 2:", "for i = 1 … n − 2:"],
    ["    lớn < nums[i] < nhỏ[i + 1]:     tổng += 2", "    high < nums[i] < low[i + 1]:     total += 2"],
    ["    không thì   nums[i−1] < nums[i] < nums[i+1]:     tổng += 1", "    else   nums[i−1] < nums[i] < nums[i+1]:     total += 1"],
    ["    lớn = max(lớn,   nums[i])", "    high = max(high,   nums[i])"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = A.slice(); for (let i = n - 2; i >= 0; i--) L[i] = Math.min(L[i], L[i + 1]); let h = A[0], answer = 0; const T = []; for (let i = 1; i < n - 1; i++) { const p = h < A[i] && A[i] < L[i + 1] ? 2 : A[i - 1] < A[i] && A[i] < A[i + 1] ? 1 : 0; answer += p; T.push({ i, h, l: L[i + 1], p, s: answer }); h = Math.max(h, A[i]); } const sm = n <= 11 && Math.max(...A) <= 999, c2 = T.filter((t) => t.p === 2).length, c1 = T.filter((t) => t.p === 1).length, pt = [null, ...T.map((t) => t.p), null];
    push(0, ["Chấm điểm từng số ở giữa", "Score every inner number"], ["<b>2 điểm</b>: lớn hơn mọi số bên trái và nhỏ hơn mọi số bên phải. Không được thì <b>1 điểm</b>: nằm giữa hai hàng xóm. Còn lại 0.", "<b>2 points</b>: larger than all on the left and smaller than all on the right. Else <b>1 point</b>: between its two neighbours. Else 0."], {});
    push(0, [`Tổng ${num(answer)} điểm`, `${numE(answer)} point${es(answer)} in total`], [`${num(c2)} số được 2 điểm, ${num(c1)} số được 1 điểm.`, `${numE(c2)} with 2 points, ${numE(c1)} with 1.`], { k: n });
    push(1, ["Mỗi số lại nhìn hết hai bên?", "Look at both whole sides each time?"], ["Mỗi số n phép so sánh: <b>O(n²)</b>. Mà “lớn hơn mọi số bên trái” chỉ là <b>lớn hơn số lớn nhất bên trái</b>.", "n comparisons each: <b>O(n²)</b>. But “larger than all on the left” is just <b>larger than their maximum</b>."], {});
    push(2, ["Tính trước số nhỏ nhất bên phải", "Prepare the smallest on the right"], ["Đi từ cuối về đầu. Số lớn nhất bên trái thì mang theo khi đi.", "Go from the end to the start. The left maximum is carried along."], { k: 0, c: 0, lo: true, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.p === 2 ? [`${t.h} < ${A[t.i]} < ${t.l}: 2 điểm`, `${t.h} < ${A[t.i]} < ${t.l}: 2 points`] : t.p ? [`${A[t.i - 1]} < ${A[t.i]} < ${A[t.i + 1]}: 1 điểm`, `${A[t.i - 1]} < ${A[t.i]} < ${A[t.i + 1]}: 1 point`] : [`Số ${A[t.i]}: 0 điểm`, `Number ${A[t.i]}: 0 points`], t.p === 2 ? [`Trên mọi số bên trái, dưới mọi số bên phải.`, "Above everything on the left, below everything on the right."] : [(A[t.i] <= t.h ? `Bên trái có ${t.h} không nhỏ hơn. ` : `Bên phải có ${t.l} không lớn hơn. `) + (t.p ? "Nhưng vẫn nằm giữa hai hàng xóm." : "Cũng không nằm giữa hai hàng xóm."), (A[t.i] <= t.h ? `On the left, ${t.h} is not smaller. ` : `On the right, ${t.l} is not larger. `) + (t.p ? "But it lies between its neighbours." : "Nor does it lie between its neighbours.")], { i: t.i, k: t.i + 1, c: t.s, h: t.h, l: t.l, lo: true, up: t.p, lines: t.p === 2 ? [2, 3, 5] : [2, 4, 5] })); else push(2, ["Hai phép so sánh mỗi số", "Two comparisons per number"], ["Rồi cập nhật số lớn nhất bên trái.", "Then update the left maximum."], { lines: [2, 3, 4, 5] });
    end([`Tổng <b>${num(answer)}</b> điểm.`, `<b>${numE(answer)}</b> point${es(answer)}.`], ["Hai lượt qua mảng: <b>O(n)</b>.", "Two passes over the array: <b>O(n)</b>."], ["“So với mọi số một bên” = so với <b>lớn nhất hoặc nhỏ nhất</b> của bên đó.", "“Compared with all on one side” = compared with that side's <b>maximum or minimum</b>."], { k: n, lines: [6] });
    return { answer, steps, A: sm ? A : [], L, pt, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, L, pt, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const s = Math.min(48, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, mx = Math.max(...A), H = 124, yb = y + 26 + H, Y = (v) => yb - (v / mx) * H; g.line("ax", X(0) - s / 2, yb, X(n - 1) + s / 2, yb, { c: "soft", w: 1.6 }); A.forEach((v, i) => { const on = st.k != null && i < st.k && pt[i] != null, cur = st.i === i, c = on ? ["soft", "g1", "g2"][pt[i]] : "g0"; g.box("a" + i, X(i), (yb + Y(v)) / 2, s - 14, yb - Y(v), { t: "", r: 3, c, fill: cur ? "solid" : on ? "tint" : "pane", on: cur }); g.text("v" + i, X(i), Y(v) - 10, String(v), { size: 14, bold: true, c: cur ? c : "ink" }); if (st.k != null) g.box("p" + i, X(i), yb + 18, Math.min(30, s - 6), 24, { t: on ? "+" + pt[i] : "", size: 13, bold: true, r: 5, c: on ? c : "line", fill: on ? "tint" : "none", dash: !on, edge: pt[i] == null ? 0 : undefined }); }); if (st.i != null) { g.line("hl", X(0) - s / 2, Y(st.h), X(st.i) - 4, Y(st.h), { c: "g3", w: 2.6, dash: true, layer: 2 }); g.line("ll", X(st.i) + 4, Y(st.l), X(n - 1) + s / 2, Y(st.l), { c: "red", w: 2.6, dash: true, layer: 2 }); } y = yb + 38; if (st.c != null) chips("c", [...(st.i != null ? [[`trái lớn nhất: ${st.h}`, `left max: ${st.h}`], [`phải nhỏ nhất: ${st.l}`, `right min: ${st.l}`]] : []), [`tổng: ${st.c}`, `total: ${st.c}`]], (v, i, z) => (st.i == null || i === 2 ? "g2" + (st.up ? "!" : "") : i ? "red" : "g3"), { size: 13, h: 27 }); }
    if (st.done) ans([`${out} điểm`, `${outE} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
