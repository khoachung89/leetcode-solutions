const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3318, Find X-Sum of All K-Long Subarrays I. For every window, count how often each value appears, rank by count and then by value, and add up all copies of the top x values. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 2, 3, 4, 2, 3], 6, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 8, 7, 8, 7, 5], 2, 2] },
    ex1: { name: ["Hòa thì số lớn thắng", "Ties go to the larger"], input: [[7, 7, 9, 9, 1], 5, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 8), k = r(Math.max(3, n - 3), n - 1); return [arr(n, () => r(1, 5)), k, r(1, 2)];
  },
  code: [
    "res = []",
    "for start in range(len(nums) - k + 1):",
    "    freq = Counter(nums[start:start + k])",
    "    top = sorted(freq.items(), key=lambda p: (-p[1], -p[0]))[:x]",
    "    res.append(sum(v * c for v, c in top))",
    "return res",
  ],

  record([A, k, x]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, rank = (s) => { const f = new Map(); for (let i = s; i < s + k; i++) f.set(A[i], (f.get(A[i]) || 0) + 1); return [...f].sort((a, b) => b[1] - a[1] || b[0] - a[0]); }, val = (p) => p.slice(0, x).reduce((a, [v, c]) => a + v * c, 0), P = [], answer = [];
    for (let s = 0; s + k <= n; s++) { P.push(rank(s)); answer.push(val(P[s])); }
    const slow = answer.map((_, s) => { const w = A.slice(s, s + k), left = new Set(w); let t = 0; for (let q = 0; q < x && left.size; q++) { let b = -1, bc = 0; for (const v of left) { const c = w.filter((z) => z === v).length; if (c > bc || (c === bc && v > b)) { b = v; bc = c; } } left.delete(b); t += b * bc; } return t; }); if (String(slow) !== String(answer)) throw new Error("wrong");
    const big = A.slice(0, k).sort((a, b) => b - a).slice(0, x), bs = big.reduce((a, v) => a + v, 0), ex = (p) => p.slice(0, x).map(([v, c]) => (c > 1 ? `${c} × ${v}` : `${v}`)).join(" + "), W0 = answer.length;
    push(0, [`Mỗi cửa sổ ${k} số, giữ ${x} giá trị mạnh nhất`, `Windows of ${k}, keep the top ${x} value${es(x)}`], [`Giá trị <b>xuất hiện nhiều hơn</b> thì mạnh hơn, hòa thì <b>số lớn hơn</b> thắng. Cộng <b>mọi lần xuất hiện</b> của các giá trị được giữ.`, `A value that <b>appears more</b> is stronger; on a tie the <b>larger value</b> wins. Add up <b>every copy</b> of the values kept.`], {});
    push(0, [`Đáp án: ${answer.slice(0, 8).join(", ")}${W0 > 8 ? "…" : ""}`, `The answer: ${answer.slice(0, 8).join(", ")}${W0 > 8 ? "…" : ""}`], [`Có ${W0} cửa sổ, mỗi cửa sổ một số.`, `${W0} window${es(W0)}, one number for each.`], { R: answer });
    push(1, [`Cộng ${x} số lớn nhất? Ra ${bs}`, `Add the ${x === 1 ? "largest number" : x + " largest numbers"}? That gives ${bs}`], bs === answer[0] ? [`Cửa sổ đầu cũng ra ${answer[0]}, nhưng chỉ là <b>tình cờ</b>. Đề xếp theo <b>số lần xuất hiện</b> trước.`, `The first window also gives ${answer[0]}, but only <b>by luck</b>. The ranking looks at <b>how often</b> a value appears first.`] : [`Cửa sổ đầu phải là <b>${answer[0]}</b>. Đề xếp theo <b>số lần xuất hiện</b> trước, không phải theo độ lớn.`, `The first window should give <b>${answer[0]}</b>. The ranking looks at <b>how often</b> a value appears first, not how large it is.`], { s: 0 });
    push(1, ["Đếm, xếp hạng, lấy phần đầu", "Count, rank, take the top"], ["Mảng dài nhất 50 số, nên làm lại từ đầu cho mỗi cửa sổ vẫn <b>rất nhẹ</b>.", "The array has at most 50 numbers, so redoing every window from scratch is <b>cheap enough</b>."], { s: 0 });
    for (let s = 0; s < W0; s++) { const p = P[s], q = Math.min(x, p.length), tie = p.length > q && p[q - 1][1] === p[q][1]; push(2, [`Cửa sổ ${s + 1}: đếm và xếp hạng`, `Window ${s + 1}: count and rank`], [`Từ ô ${s} đến ô ${s + k - 1} có ${p.length} giá trị khác nhau.`, `Cells ${s} to ${s + k - 1} hold ${p.length} different value${es(p.length)}.`], { s, p, R: answer.slice(0, s), lines: [1, 2] });
    const l = p.slice(0, q).map((z) => z[0]); push(2, [`Giữ ${l.join(" và ")}: tổng ${answer[s]}`, `Keep ${l.join(" and ")}: sum ${answer[s]}`], [`${ex(p)}${q > 1 || p[0][1] > 1 ? ` = <b>${answer[s]}</b>` : ""}.${tie ? ` ${p[q - 1][0]} và ${p[q][0]} hòa về số lần, <b>số lớn hơn thắng</b>.` : ""}`, `${ex(p)}${q > 1 || p[0][1] > 1 ? ` = <b>${answer[s]}</b>` : ""}.${tie ? ` ${p[q - 1][0]} and ${p[q][0]} tie on count, so <b>the larger wins</b>.` : ""}`], { s, p, keep: q, R: answer.slice(0, s + 1), lines: [3, 4] }); }
    end([`Kết quả: <b>${answer.slice(0, 10).join(", ")}${W0 > 10 ? "…" : ""}</b>.`, `The result: <b>${answer.slice(0, 10).join(", ")}${W0 > 10 ? "…" : ""}</b>.`], ["Có n − k + 1 cửa sổ, mỗi cửa sổ đếm rồi sắp xếp: <b>O(n · k log k)</b>.", "There are n − k + 1 windows, each counted and sorted: <b>O(n · k log k)</b>."], ["Xếp hạng theo hai tiêu chí thì so bằng <b>cặp (số lần, giá trị)</b>. Mảng dài như bài 3321 mới cần cập nhật dần.", "To rank by two rules, compare <b>pairs (count, value)</b>. Only long arrays, as in problem 3321, need updating step by step."], { R: answer, lines: [5] });
    return { answer, steps, A, k, x };
  },

  draw(st, g, { A, k, x }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kp = st.keep ? st.p.slice(0, st.keep).map((q) => q[0]) : [], inn = (i) => st.s !== undefined && i >= st.s && i < st.s + k; y += 4;
    const R = cells("a", A, (v, i) => (st.s === undefined ? "g0" : !inn(i) ? "line" : kp.includes(v) ? "g2#" : "g0"), { max: 48 });
    if (st.s !== undefined) g.box("wn", (R.X(st.s) + R.X(st.s + k - 1)) / 2, R.y, k * R.c + 2, R.h + 8, { t: "", r: 9, c: "g1", fill: "none", on: true, layer: 0 });
    if (st.p) { y += 6; const m = st.p.length; table("t", [st.p.map((q) => q[0]), st.p.map((q) => ["×" + q[1], "×" + q[1]])], (v, i, j) => (j < (st.keep || 0) ? (i ? "g2" : "g2#") : i ? "soft" : st.keep ? "line" : "g0"), { side: [["giá trị", "value"], ["số lần", "count"]], sw: 58, max: 52, h: 34 }); note("o", ["mạnh nhất đứng bên trái", "strongest on the left"], { size: 13.5 }); }
    if (st.R && st.R.length && !st.done) { note("rl", ["kết quả", "result"], { size: 13.5 }); chips("r", st.R, (v, i) => (st.keep && i === st.R.length - 1 ? "g2#" : "g2"), { min: 40 }); }
    if (st.done) ans(st.R.join(", "));
    g.text("floor", 0, y, "");
  },
};
