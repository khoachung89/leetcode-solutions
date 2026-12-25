const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2918, Minimum Equal Sum of Two Arrays After Replacing Zeros. Do not ask what to write in place of a zero, ask which sums each array can reach. With zeros it reaches everything from its lowest sum up; without zeros only one. The answer is the larger of the two lowest sums, if both can reach it. Viewers play, pause, step or scrub, switch language, change speed and try random two short arrays with zeros.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 2, 0], [6, 0, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 0, 1, 0], [6, 5, 0]] },
    ex1: { name: ["Mảng nhỏ hơn không có số 0", "The smaller one has no zero"], input: [[2, 0, 2, 0], [1, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = () => arr(r(2, 5), () => (r(1, 3) === 1 ? 0 : r(1, 7))); return [f(), f()];
  },
  code: [
    ["thấp1 = tổng dãy 1 + số số 0 của nó          (mỗi số 0 ít nhất thành 1)", "low1 = sum of array 1 + its number of zeros          (each zero becomes at least 1)"],
    ["thấp2 = tương tự cho dãy 2", "low2 = the same for array 2"],
    ["dãy thấp hơn không có số 0:   trả về −1          (nó không lớn lên được)", "the lower array has no zero:   return −1          (it cannot grow)"],
    ["trả về max(thấp1, thấp2)", "return max(low1, low2)"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (L) => { let s = 0, z = 0; for (const v of L) { s += v; if (!v) z++; } return [s, z, s + z]; }, [s1, z1, l1] = f(A), [s2, z2, l2] = f(B), bad = (!z1 && l1 < l2) || (!z2 && l2 < l1), answer = bad ? -1 : Math.max(l1, l2), sm = A.length <= 8 && B.length <= 8 && Math.max(l1, l2) <= 60, one = (L) => L.map((v) => v || 1), fil = (L, t) => { const R = one(L), z = L.lastIndexOf(0); if (z >= 0) R[z] += t - R.reduce((a, b) => a + b, 0); return R; }, F = bad ? null : [fil(A, answer), fil(B, answer)];
    const o = (x) => (sm ? x : {});
    push(0, ["Thay số 0 để hai tổng bằng nhau", "Replace zeros to make sums equal"], ["Mỗi số 0 thành một số <b>nguyên dương</b> tùy ý. Tổng chung nhỏ nhất là bao nhiêu?", "Each zero becomes any <b>positive</b> integer. What is the smallest common sum?"], {});
    push(0, bad ? ["Không làm được", "It cannot be done"] : [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], bad ? ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."] : ["Ô cam là các số 0 đã thay.", "Orange cells are the replaced zeros."], o({ F, t: answer }));
    push(1, ["Thử điền từng số?", "Try filling in numbers?"], ["Số cách điền là <b>vô hạn</b>.", "There are <b>infinitely many</b> ways."], {});
    push(2, ["Mỗi dãy đạt được những tổng nào?", "Which sums can each array reach?"], ["Có số 0 thì đạt được <b>mọi tổng từ mức thấp nhất</b>: dồn phần dư vào một ô. Không có số 0 thì chỉ <b>một tổng</b>.", "With a zero, <b>every sum from the lowest up</b>: pour the rest into one cell. Without one, just <b>a single sum</b>."], { lines: [0, 1] });
    push(2, [`Dãy 1: thấp nhất ${num(l1)}`, `Array 1: lowest ${numE(l1)}`], z1 ? [`${num(s1)} + ${num(z1)} số 0 = <b>${num(l1)}</b>, còn lớn lên được.`, `${numE(s1)} + ${numE(z1)} zero${es(z1)} = <b>${numE(l1)}</b>, and it can grow.`] : [`Không có số 0: tổng luôn là <b>${num(l1)}</b>.`, `It has no zero: the sum is always <b>${numE(l1)}</b>.`], o({ F: [one(A), null], hl: 0, lines: [0] }));
    push(2, [`Dãy 2: thấp nhất ${num(l2)}`, `Array 2: lowest ${numE(l2)}`], z2 ? [`${num(s2)} + ${num(z2)} số 0 = <b>${num(l2)}</b>, còn lớn lên được.`, `${numE(s2)} + ${numE(z2)} zero${es(z2)} = <b>${numE(l2)}</b>, and it can grow.`] : [`Không có số 0: tổng luôn là <b>${num(l2)}</b>.`, `It has no zero: the sum is always <b>${numE(l2)}</b>.`], o({ F: [one(A), one(B)], hl: 1, lines: [1] }));
    push(2, l1 === l2 ? ["Hai mức thấp nhất bằng nhau", "The two lowest sums agree"] : [`Dãy ${l1 < l2 ? 1 : 2} phải lớn lên tới ${num(Math.max(l1, l2))}`, `Array ${l1 < l2 ? 1 : 2} must grow to ${numE(Math.max(l1, l2))}`], bad ? ["Nhưng nó <b>không có số 0</b> để tăng: không thể.", "But it <b>has no zero</b> to raise: impossible."] : l1 === l2 ? ["Không cần tăng gì thêm.", "Nothing more to add."] : [`Tăng một số 0 thêm <b>${num(Math.abs(l1 - l2))}</b>.`, `Raise one zero by another <b>${numE(Math.abs(l1 - l2))}</b>.`], o({ F: bad ? [one(A), one(B)] : F, t: Math.max(l1, l2), lines: bad ? [2] : [3] }));
    end(bad ? ["Không làm được: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Tổng chung nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest common sum: <b>${numE(answer)}</b>.`], ["Cộng mỗi dãy một lần: <b>O(n + m)</b>.", "Add up each array once: <b>O(n + m)</b>."], ["Vô số cách điền? Hãy nghĩ về <b>tập giá trị đạt được</b>.", "Infinitely many choices? Think of the <b>set of reachable values</b>."], o({ F: bad ? [one(A), one(B)] : F, t: Math.max(l1, l2), lines: [bad ? 2 : 3] }));
    return { answer, steps, A, B, sm, bad, mxs: Math.max(l1, l2), out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, B, sm, bad, mxs, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(arrays too large to draw)"]); else { [A, B].forEach((L, q) => { note("n" + q, [`dãy ${q + 1}:`, `array ${q + 1}:`], { size: 13 }); cells("a" + q + "_", L, (v) => (v ? "" : "g1!"), { idx: false, max: 44, h: 32 }); }); if (st.F) { const w = Math.min(480, W - 20), x0 = W / 2 - w / 2, u = w / mxs; note("fn", ["tổng của mỗi dãy, vẽ thành thanh:", "each array's sum, drawn as a bar:"], { size: 13 }); y += 2; const top = y; st.F.forEach((L, q) => { if (!L) return; let at = x0; const S = [A, B][q]; L.forEach((v, i) => { const d = v * u; g.box("s" + q + "_" + i, at + d / 2, y + 15, Math.max(3, d - 2), 27, { t: d > 15 ? v : "", size: d > 24 ? 14 : 12, bold: true, r: 3, ...look(S[i] ? "g0" : "g1!") }); at += d; }); y += 33; }); if (st.t) { g.line("tl", x0 + w + 1, top - 2, x0 + w + 1, y, { c: bad ? "red" : "g2", w: 3, layer: 2 }); } y += 4; chips("z", st.F.map((L, q) => (L ? L.reduce((a, b) => a + b, 0) : null)).filter((v) => v != null).map((v, q) => [`dãy ${q + 1}: ${v}`, `array ${q + 1}: ${v}`]), (_, i) => (st.t ? (bad ? "red" : "g2") : i === st.hl ? "g4!" : "g4"), { size: 14 }); } }
    if (st.done) ans(bad ? "−1" : [`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
