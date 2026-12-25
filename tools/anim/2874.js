const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2874, Maximum Value of an Ordered Triplet II. Every number plays all three parts in turn: first the multiplier, then the one subtracted, then the largest. Two remembered values, the largest drop and the largest number, are all it takes. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 9, 3, 7, 1, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[12, 6, 1, 2, 7]] },
    ex1: { name: ["Tăng dần: không có gì", "Increasing: nothing to gain"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 12))];
  },
  code: [
    ["tốt = 0,     hiệu = 0,     lớn = 0", "best = 0,     drop = 0,     max = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    x là số thứ ba:   tốt = max(tốt,   hiệu × x)", "    x as the third:   best = max(best,   drop × x)"],
    ["    x là số thứ hai:   hiệu = max(hiệu,   lớn − x)", "    x as the second:   drop = max(drop,   max − x)"],
    ["    x là số thứ nhất:   lớn = max(lớn,   x)", "    x as the first:   max = max(max,   x)"],
    ["trả về tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && A.every((v) => v < 1000), T = []; let best = 0, mi = -1, d = 0, dp = null, W1 = null; for (let k = 0; k < n; k++) { const x = A[k], v = d * x, up = v > best, od = d, odp = dp; if (up) { best = v; W1 = [...dp, k]; } const nd = mi < 0 ? 0 : A[mi] - x, du = nd > d; if (du) { d = nd; dp = [mi, k]; } const om = mi, mu = mi < 0 || x > A[mi]; if (mu) mi = k; if (sm) T.push({ k, v, up, od, odp, du, d, dp, mu, om, m: A[mi], b: best }); } const answer = best;
    push(0, ["(số thứ nhất − số thứ hai) × số thứ ba", "(first − second) × third"], ["Ba số theo đúng thứ tự trong mảng. Tìm giá trị <b>lớn nhất</b>, thấp nhất là 0.", "Three numbers in array order. Find the <b>largest</b> value, at least 0."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], W1 ? [`(${num(A[W1[0]])} − ${num(A[W1[1]])}) × ${num(A[W1[2]])} = <b>${num(answer)}</b>.`, `(${numE(A[W1[0]])} − ${numE(A[W1[1]])}) × ${numE(A[W1[2]])} = <b>${numE(answer)}</b>.`] : ["Mọi hiệu đều không dương: trả về <b>0</b>.", "No difference is positive: return <b>0</b>."], { W1 });
    push(1, ["Thử mọi bộ ba?", "Try every triplet?"], ["100.000 số cho khoảng <b>10¹⁵</b> phép tính.", "100,000 numbers mean about <b>10¹⁵</b> operations."], {});
    push(2, ["Cố định số thứ ba", "Fix the third number"], ["Trước nó chỉ cần <b>hiệu lớn nhất</b>. Muốn có hiệu lớn nhất chỉ cần <b>số lớn nhất</b> đã gặp.", "Before it we need only the <b>largest drop</b>. For that we need only the <b>largest number</b> seen."], { lines: [0] });
    T.forEach((t) => { const x = A[t.k], c = [], e = []; if (t.up) { c.push(`Nhân: ${t.od} × ${x} = <b>${t.v}</b>, tốt nhất`); e.push(`Multiply: ${t.od} × ${x} = <b>${t.v}</b>, the best`); } else if (t.od) { c.push(`Nhân: ${t.od} × ${x} = ${t.v}, không hơn`); e.push(`Multiply: ${t.od} × ${x} = ${t.v}, no gain`); } if (t.du) { c.push(`hiệu mới ${A[t.om]} − ${x} = <b>${t.d}</b>`); e.push(`new drop ${A[t.om]} − ${x} = <b>${t.d}</b>`); } if (t.mu) { c.push(`số lớn nhất mới <b>${x}</b>`); e.push(`new largest <b>${x}</b>`); } const cap = (s) => s && s[0].toUpperCase() + s.slice(1); push(2, [`x = ${x}`, `x = ${x}`], c.length ? [cap(c.join("; ")) + ".", cap(e.join("; ")) + "."] : ["Không thay đổi gì.", "Nothing changes."], { ...t, on: true, lines: [1, ...(t.up || t.od ? [2] : []), ...(t.du ? [3] : []), ...(t.mu ? [4] : [])] }); }); if (!sm) push(2, ["Mỗi số đóng cả ba vai", "Each number plays all three parts"], ["Theo thứ tự: thứ ba, thứ hai, thứ nhất.", "In this order: third, second, first."], { lines: [1, 2, 3, 4] });
    end([`Giá trị lớn nhất: <b>${num(answer)}</b>.`, `The largest value: <b>${numE(answer)}</b>.`], ["Một lượt, ba biến: <b>O(n)</b>.", "One pass, three variables: <b>O(n)</b>."], ["Cập nhật <b>từ sau ra trước</b> để một số không đóng hai vai cùng lúc.", "Update <b>from last to first</b> so no number plays two parts at once."], { W1, lines: [5] });
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { bars("a", A, 110, (_, i) => { if (!st.on) return st.W1 ? (i === st.W1[0] ? "g0!" : i === st.W1[1] ? "g1!" : i === st.W1[2] ? "g2!" : "-") : ""; if (i === st.k) return st.up ? "g2!" : "g3!"; if (i > st.k) return "-"; return st.odp && i === st.odp[0] ? "g0!" : st.odp && i === st.odp[1] ? "g1!" : ""; }, { max: 48, idx: true }); if (st.on) chips("z", [[`hiệu lớn nhất: ${st.d}`, `largest drop: ${st.d}`], [`lớn nhất: ${st.m}`, `max: ${st.m}`], [`tốt: ${st.b}`, `best: ${st.b}`]], (_, i) => (i === 0 ? (st.du ? "g1!" : "g1") : i === 1 ? (st.mu ? "g0!" : "g0") : st.up ? "g2!" : "g2"), { size: 13 }); note("nn", ["xanh: thứ nhất; cam: thứ hai; lục: thứ ba", "blue: first; orange: second; green: third"], { size: 12.5 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
