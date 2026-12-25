const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3026, Maximum Good Subarray Sum. Fix the right end. The left end must hold a value exactly k away, and the best of those has the smallest running total before it. So keep one number per value: its smallest total before. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with some negatives.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -3, 2, 5, 4, -6, 3], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 3, 2, 4, 5], 3] },
    ex1: { name: ["Đáp án là số âm", "The answer is negative"], input: [[-1, -2, -3, -4], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(-5, 7)), r(1, 4)];
  },
  code: [
    ["tổng = 0,     nhỏ[v] = chưa có với mọi giá trị v", "sum = 0,     low[v] = none for every value v"],
    ["với mỗi số v:", "for each number v:"],
    ["    nhỏ[v] = min(nhỏ[v], tổng)          (tổng ngay trước nó)", "    low[v] = min(low[v], sum)          (the total just before it)"],
    ["    tổng += v", "    sum += v"],
    ["    đầu trái là v − k hoặc v + k:   thử tổng − nhỏ[đầu trái]", "    left end is v − k or v + k:   try sum − low[left end]"],
    ["trả về số lớn nhất đã thử,     hoặc 0 nếu không có", "return the largest tried,     or 0 if there was none"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 12 && A.every((v) => Math.abs(v) < 1000) && k < 1000, M = new Map(), at = new Map(), T = [], PX = [0]; let s = 0, best = null, B = null; for (let j = 0; j < n; j++) { const v = A[j]; let nw = false; if (!M.has(v) || s < M.get(v)) { M.set(v, s); at.set(v, j); nw = true; } const b = s; s += v; if (sm) PX.push(s); const tr = []; for (const q of [v - k, v + k]) if (M.has(q)) { const c = s - M.get(q); tr.push([q, M.get(q), c, at.get(q)]); if (best === null || c > best) { best = c; B = [at.get(q), j]; } } if (sm) T.push({ j, v, b, nw, s, tr, px: PX.slice(0, j + 2), M: [...M], best, B }); } const answer = best === null ? 0 : best;
    push(0, [`Hai đầu chênh nhau đúng ${num(k)}`, `Ends exactly ${numE(k)} apart`], ["Trong các đoạn liền như vậy, tìm <b>tổng lớn nhất</b>.", "Among such blocks, find the <b>largest sum</b>."], {});
    push(0, best === null ? ["Không có đoạn nào", "There is no such block"] : [`Tổng lớn nhất là ${num(answer)}`, `The largest sum is ${numE(answer)}`], best === null ? ["Đáp án là <b>0</b>.", "The answer is <b>0</b>."] : [`Đoạn từ <b>${num(A[B[0]])}</b> đến <b>${num(A[B[1]])}</b>.`, `The block runs from <b>${numE(A[B[0]])}</b> to <b>${numE(A[B[1]])}</b>.`], { B, fin: true });
    push(1, ["Thử mọi cặp đầu trái, đầu phải?", "Try every pair of ends?"], ["Dãy dài 100.000 thì có 5 tỉ cặp: <b>O(n²)</b>.", "For 100,000 numbers that is 5 billion pairs: <b>O(n²)</b>."], {});
    push(2, ["Tổng đoạn = hiệu hai tổng dồn", "Block sum = difference of running sums"], ["Cố định đầu phải: muốn lớn nhất thì tổng <b>trước đầu trái</b> phải nhỏ nhất.", "With the right end fixed, the total <b>before the left end</b> should be smallest."], { px: [0], M: [], lines: [0] });
    T.forEach((t) => push(2, [`Đầu phải ${num(t.v)}: tổng dồn ${num(t.s)}`, `Right end ${numE(t.v)}: running sum ${numE(t.s)}`], t.tr.length ? [`Đầu trái ${t.tr.map((q) => `${num(q[0])}: ${num(t.s)} − ${q[1] < 0 ? `(${num(q[1])})` : num(q[1])} = <b>${num(q[2])}</b>`).join("; ")}.`, `Left end ${t.tr.map((q) => `${numE(q[0])}: ${numE(t.s)} − ${q[1] < 0 ? `(${numE(q[1])})` : numE(q[1])} = <b>${numE(q[2])}</b>`).join("; ")}.`] : [`Chưa gặp ${num(t.v - k)} hay ${num(t.v + k)}.${t.nw ? ` Nhớ nhỏ[${num(t.v)}] = <b>${num(t.b)}</b>.` : ""}`, `Neither ${numE(t.v - k)} nor ${numE(t.v + k)} seen.${t.nw ? ` Keep low[${numE(t.v)}] = <b>${numE(t.b)}</b>.` : ""}`], { ...t, on: true, lines: t.tr.length ? [1, 2, 3, 4] : [1, 2, 3] })); if (!sm) push(2, ["Đi một lượt, hỏi bảng hai lần mỗi số", "One pass, two lookups per number"], ["Mỗi giá trị chỉ nhớ một số.", "One stored number per value."], { lines: [1, 2, 3, 4] });
    end(best === null ? ["Không có đoạn nào: <b>0</b>.", "There is no such block: <b>0</b>."] : [`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["Một lượt với bảng băm: <b>O(n)</b>.", "One pass with a hash map: <b>O(n)</b>."], ["Đáp án có thể <b>âm</b>: đừng khởi tạo bằng 0, hãy phân biệt \"chưa có\".", "The answer may be <b>negative</b>: do not start from 0, keep a \"none yet\"."], { B, fin: true, lines: [5] });
    return { answer, steps, A, k, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { const mn = (v) => String(v).replace("-", "−"), n = A.length, c0 = Math.min(42, (W - 14) / (n + 1)); cells("a", A.map(mn), (_, i) => (st.fin ? (st.B ? (i === st.B[0] || i === st.B[1] ? "g2!" : i > st.B[0] && i < st.B[1] ? "g2" : "-") : "") : st.on ? (i === st.j ? "g1!" : st.tr.some((q) => q[3] === i) ? "g3!" : i > st.j ? "-" : "") : ""), { max: c0 }); if (st.px) { note("pn", ["tổng dồn (trước số đầu, rồi sau mỗi số):", "running sum (before all, then after each):"], { size: 12.5 }); cells("p", Array.from({ length: n + 1 }, (_, i) => (i < st.px.length ? mn(st.px[i]) : "")), (v, i) => (v === "" ? "-" : st.on && i === st.j + 1 ? "g1!" : st.on && st.tr.some((q) => q[3] === i) ? "g3!" : ""), { max: c0, h: 26, size: 15, idx: false }); note("mn", ["nhỏ nhất ngay trước mỗi giá trị:", "smallest total before each value:"], { size: 13 }); if (st.M.length) chips("m", st.M.map(([a, b]) => `${mn(a)}: ${mn(b)}`), (_, i) => (st.on && st.tr.some((q) => q[0] === st.M[i][0]) ? "g3!" : st.on && st.nw && st.M[i][0] === st.v ? "g1!" : "g0"), { size: 13, min: 42 }); } chips("z", [[`k = ${k}`, `k = ${k}`], ...(st.on ? [st.best === null ? ["lớn nhất: chưa có", "largest: none"] : [`lớn nhất: ${mn(st.best)}`, `largest: ${mn(st.best)}`]] : [])], (_, i) => (i ? "g2" : "soft"), { size: 13 }); }
    if (st.done) ans([`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
