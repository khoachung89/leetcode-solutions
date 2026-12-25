const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3584, Maximum Product of First and Last Elements of a Subsequence. The middle of the subsequence never matters, only that it fits. For each last element, the first one lies in a growing prefix, and its best partner there is either the largest or the smallest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays with negative numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, -5, 4, 6, -4, 2, -7], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, -5, 5, 6, -4], 3] },
    ex1: { name: ["Dãy chỉ một số", "A single element"], input: [[-1, -9, 2, 3, -2], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => r(-9, 9)), r(1, Math.min(4, n))];
  },
  code: [
    ["nhỏ = lớn = nums[0]", "lo = hi = nums[0]"],
    ["với j = m − 1 … n − 1:      (nums[j] là số cuối)", "for j = m − 1 … n − 1:      (nums[j] is the last element)"],
    ["    i = j − m + 1      (chỗ xa nhất cho số đầu)", "    i = j − m + 1      (the latest place for the first element)"],
    ["    nhỏ = min(nhỏ, nums[i]),   lớn = max(lớn, nums[i])", "    lo = min(lo, nums[i]),   hi = max(hi, nums[i])"],
    ["    tốt nhất = max(tốt nhất,   nums[j] · nhỏ,   nums[j] · lớn)", "    best = max(best,   nums[j] · lo,   nums[j] · hi)"],
    ["return tốt nhất", "return best"],
  ],

  record([A, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = []; let lo = 0, hi = 0, best = -Infinity, bp = null; for (let j = m - 1; j < n; j++) { const i = j - m + 1; if (A[i] < A[lo]) lo = i; if (A[i] > A[hi]) hi = i; const a = A[j] * A[lo] + 0, b = A[j] * A[hi] + 0, w = a > b ? lo : hi, v = Math.max(a, b), up = v > best; if (up) { best = v; bp = [w, j]; } if (T.length < 16) T.push({ j, i, lo, hi, a, b, w, v, up, best }); } const answer = best + 0, pn = (v) => (v < 0 ? "(" + num(v) + ")" : num(v)), pe = (v) => (v < 0 ? "(" + numE(v) + ")" : numE(v));
    push(0, [`Chọn dãy con dài ${num(m)}`, `Pick a subsequence of length ${numE(m)}`], ["Giữ thứ tự, được bỏ qua số. Điểm là <b>số đầu nhân số cuối</b>.", "Keep the order; skipping is allowed. The score is <b>first times last</b>."], { pr: bp });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], [`${num(A[bp[0]])} · ${pn(A[bp[1]])}, ${m > 2 ? `giữa hai số còn đủ chỗ cho ${m - 2} số nữa` : m === 1 ? "số đầu cũng là số cuối" : "hai số bất kỳ đều được"}.`, `${numE(A[bp[0]])} · ${pe(A[bp[1]])}, ${m > 2 ? `with room for ${m - 2} more in between` : m === 1 ? "the first is also the last" : "any two will do"}.`], { pr: bp });
    push(1, ["Liệt kê các dãy con?", "List the subsequences?"], ["Quá nhiều. Mà các số ở giữa <b>không ảnh hưởng gì</b>, chỉ cần đủ chỗ.", "Far too many. And the middle <b>does not matter</b>, it only has to fit."], {});
    push(1, ["Luôn lấy số lớn nhất phía trước?", "Always take the largest before it?"], ["Sai khi có số âm: <b>âm nhân âm</b> có thể rất lớn. Phải nhớ cả số nhỏ nhất.", "Wrong with negatives: <b>negative times negative</b> can be huge. Remember the smallest too."], {});
    push(2, ["Cố định số cuối", "Fix the last element"], [`Số đầu phải đứng trước ít nhất <b>${m - 1}</b> chỗ. Vùng được chọn dài thêm một ô mỗi lần.`, `The first must stand at least <b>${m - 1}</b> place${es(m - 1)} earlier. The allowed prefix grows by one each time.`], { t: 0, lines: [0] });
    T.forEach((t) => push(2, [`Số cuối ${num(A[t.j])}: được ${num(t.v)}`, `Last ${numE(A[t.j])}: ${numE(t.v)}`], [`${num(A[t.j])} · ${pn(A[t.lo])} = ${num(t.a)}, ${num(A[t.j])} · ${pn(A[t.hi])} = ${num(t.b)}. ${t.up ? "<b>Tốt nhất tới giờ</b>." : `Tốt nhất vẫn là ${num(t.best)}.`}`, `${numE(A[t.j])} · ${pe(A[t.lo])} = ${numE(t.a)}, ${numE(A[t.j])} · ${pe(A[t.hi])} = ${numE(t.b)}. ${t.up ? "<b>Best so far</b>." : `The best is still ${numE(t.best)}.`}`], { j: t.j, i: t.i, lo: t.lo, hi: t.hi, w: t.w, b: num(t.best), lines: [1, 2, 3, 4] }));
    end([`Tích lớn nhất: <b>${num(answer)}</b>.`, `The largest product: <b>${numE(answer)}</b>.`], ["Mỗi bước cập nhật hai số: <b>O(n)</b>.", "Each step updates two numbers: <b>O(n)</b>."], ["Tích có số âm? Luôn nhớ <b>cả lớn nhất lẫn nhỏ nhất</b>.", "Products with negatives? Always remember <b>both the largest and the smallest</b>."], { pr: bp, lines: [5] });
    return { answer, steps, A, m, n };
  },

  draw(st, g, { A, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sg = (v) => String(v).replace("-", "−"), mc = Math.min(48, (W - 10) / n); if (n > 14) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const big = Math.max(...A.map(Math.abs)) > 999; y += 34; const at = y + 2, q = cells("a", A.map(sg), (v, i) => (st.pr ? (st.pr.includes(i) ? "g2!" : i > st.pr[0] && i < st.pr[1] ? "" : "-") : st.j == null ? "" : i === st.j ? "g1!" : i === st.lo && i === st.hi ? "g3!" : i === st.lo ? "g3!" : i === st.hi ? "g0!" : i <= st.i ? "g0" : i > st.j ? "-" : ""), { max: mc, h: 42, size: big ? 9 : 17 }); const [a, b] = st.pr || (st.j != null ? [st.w, st.j] : [0, 0]); if (a !== b) g.line("arc", q.X(a), at, q.X(b), at, { c: st.pr ? "g2" : "g1", w: 3, arrow: true, bend: 22, layer: 2 });
    if (st.j != null) { note("n", ["nền xanh: chỗ được đặt số đầu", "blue: allowed places for the first"], { size: 13 }); chips("z", [[`nhỏ nhất: ${sg(A[st.lo])}`, `smallest: ${sg(A[st.lo])}`], [`lớn nhất: ${sg(A[st.hi])}`, `largest: ${sg(A[st.hi])}`], [`tốt nhất: ${st.b}`, `best: ${st.b}`]], (_, i) => ["g3", "g0", "g4"][i], { size: 13 }); } }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
