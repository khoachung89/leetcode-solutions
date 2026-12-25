const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2461, Maximum Sum of Distinct Subarrays With Length K. A window of fixed length slides one step at a time: one number enters, one leaves. A count table tells how many different values are inside, and only windows with k different ones may compete. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 5, 8, 2, 7, 7, 6], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 4, 2, 9, 9, 9], 3] },
    ex1: { name: ["Đoạn nào cũng bị trùng", "Every window repeats"], input: [[4, 4, 4], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 9); return [arr(n, () => r(1, 9)), r(1, Math.min(n, 4))];
  },
  code: [
    ["đếm = rỗng,     tổng = 0,     tốt nhất = 0", "count = empty,     sum = 0,     best = 0"],
    ["với mỗi i:   đếm[A[i]] += 1,     tổng += A[i]", "for each i:   count[A[i]] += 1,     sum += A[i]"],
    ["    i ≥ k:   bỏ số cũ A[i − k]:   tổng −= nó,     đếm của nó −= 1,   về 0 thì xoá", "    i ≥ k:   drop A[i − k]:   sum −= it,     its count −= 1,   delete at 0"],
    ["    đủ k số và bảng có đúng k giá trị:   tốt nhất = max(tốt nhất,   tổng)", "    window full and the table holds k values:   best = max(best,   sum)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(), T = []; let s = 0, answer = 0, W1 = -1, ds = 0, dw = -1; for (let i = 0; i < n; i++) { C.set(A[i], (C.get(A[i]) || 0) + 1); s += A[i]; if (i >= k) { const y = A[i - k]; s -= y; const z = C.get(y) - 1; if (z) C.set(y, z); else C.delete(y); } if (i >= k - 1) { const ok = C.size === k; if (ok && s > answer) { answer = s; W1 = i - k + 1; } if (!ok && s > ds) { ds = s; dw = i - k + 1; } if (n <= 13) T.push({ l: i - k + 1, i, s, ok, d: C.size, a: answer, up: W1 === i - k + 1 }); } } const sm = n <= 13;
    push(0, [`Đoạn dài ${num(k)}, các số khác nhau hết`, `Length ${numE(k)}, all values different`], ["Trong các đoạn như vậy, tìm <b>tổng lớn nhất</b>. Không có đoạn nào thì là 0.", "Among such stretches find the <b>largest sum</b>. If there is none, the answer is 0."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The best is ${numE(answer)}`], W1 >= 0 && k <= 8 ? [`<b>${A.slice(W1, W1 + k).join(" + ")}</b>.`, `<b>${A.slice(W1, W1 + k).join(" + ")}</b>.`] : W1 >= 0 ? ["Không số nào lặp lại trong đoạn đó.", "Nothing repeats inside it."] : ["Đoạn nào cũng có số bị lặp.", "Every stretch has a repeat."], { w: W1 >= 0 ? W1 : null, good: true });
    push(1, ["Lấy đoạn có tổng lớn nhất?", "Take the largest sum?"], ds > answer ? [`Đoạn tổng ${num(ds)} <b>có số lặp</b> nên không được tính. Còn kiểm tra lại từng đoạn thì <b>O(n × k)</b>.`, `The one summing to ${numE(ds)} <b>has a repeat</b>, so it is out. And rechecking each stretch is <b>O(n × k)</b>.`] : ["Phải kiểm tra số lặp nữa. Mà kiểm tra lại từng đoạn từ đầu thì mất <b>O(n × k)</b>.", "Repeats must be checked as well. And rechecking each stretch is <b>O(n × k)</b>."], { w: ds > answer ? dw : null, bad: true });
    push(2, ["Trượt một bước: một vào, một ra", "One step: one in, one out"], ["Giữ <b>bảng đếm</b>. Số loại giá trị trong bảng bằng k thì không có gì lặp.", "Keep a <b>count table</b>. If it holds k different values, nothing repeats."], { lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`Tổng ${num(t.s)}, hợp lệ`, `Sum ${numE(t.s)}, valid`] : [`Tổng ${num(t.s)}, có số lặp`, `Sum ${numE(t.s)}, has a repeat`], t.ok ? (t.up ? [`Có đủ ${k} giá trị khác nhau. Lớn nhất mới: <b>${num(t.a)}</b>.`, `All ${k} value${k === 1 ? "" : "s"} differ. New best: <b>${numE(t.a)}</b>.`] : [`Có đủ ${k} giá trị khác nhau, nhưng không hơn <b>${num(t.a)}</b>.`, `All ${k} value${k === 1 ? "" : "s"} differ, but no better than <b>${numE(t.a)}</b>.`]) : [`Chỉ có ${t.d} giá trị khác nhau, cần ${k}. Bỏ qua.`, `Only ${t.d} different value${es(t.d)}, need ${k}. Skip.`], { w: t.l, ok: t.ok, cur: true, s: t.s, a: t.a, up: t.up, lines: [1, ...(t.l ? [2] : []), 3] })); else push(2, ["Trượt hết mảng", "Slide across the array"], ["Mỗi bước chỉ vài phép tính.", "A few operations per step."], { lines: [1, 2, 3] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `Largest sum: <b>${numE(answer)}</b>.`], ["Mỗi số vào, ra một lần: <b>O(n)</b>.", "Each number enters and leaves once: <b>O(n)</b>."], ["Đoạn dài cố định? <b>Cửa sổ trượt</b> và một bảng đếm.", "Fixed length? A <b>sliding window</b> with a count table."], { w: W1 >= 0 ? W1 : null, good: true, lines: [4] });
    return { answer, steps, A, k0: k, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k0, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const w = st.w, inn = (i) => w != null && i >= w && i < w + k0, sub = w != null ? A.slice(w, w + k0) : [], rep = (v) => sub.filter((u) => u === v).length > 1, C = cells("a", A, (v, i) => (w == null ? "g0" : !inn(i) ? (st.cur && i === w - 1 ? "~" : "-") : rep(v) ? "red!" : "g2" + (st.cur && i === w + k0 - 1 ? "!" : "")), { max: 44 }), h = C.c / 2 - 3; if (w != null) g.line("w", C.X(w) - h, y + 2, C.X(w + k0 - 1) + h, y + 2, { c: sub.some(rep) ? "red" : "g2", w: 3.4 }); y += 12; if (st.cur) { const m = new Map(); sub.forEach((v) => m.set(v, (m.get(v) || 0) + 1)); note("tn", ["bảng đếm trong cửa sổ", "counts inside the window"], { size: 12.5 }); const L = [...m]; chips("m", L.map((e) => `${e[0]}: ${e[1]}`), (_, i) => (L[i][1] > 1 ? "red!" : "g0"), { size: 13, h: 25 }); chips("z", [[`tổng: ${st.s}`, `sum: ${st.s}`], [`tốt nhất: ${st.a}`, `best: ${st.a}`]], (_, i) => (i ? "g2" + (st.up ? "!" : "") : st.ok ? "g2" : "red"), { size: 13 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
