const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2762, Continuous Subarrays. A window stays good while its largest and smallest differ by at most 2. Two queues keep the largest and the smallest at their fronts, and every start inside the window gives one valid stretch. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 6, 4, 7, 6, 8, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 2, 4]] },
    ex1: { name: ["Cả mảng đều hợp lệ", "The whole array is valid"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 6))];
  },
  code: [
    ["hàng Lớn, hàng Bé = rỗng,     trái = 0,     tổng = 0", "queues Max, Min = empty,     left = 0,     total = 0"],
    ["với mỗi phải,     x = nums[phải]:", "for each right,     x = nums[right]:"],
    ["    bỏ khỏi đuôi Lớn các số ≤ x,   bỏ khỏi đuôi Bé các số ≥ x,   rồi thêm x vào cả hai", "    drop from the back of Max all ≤ x,   of Min all ≥ x,   then add x to both"],
    ["    chừng nào đầu Lớn − đầu Bé > 2:   trái += 1          (bỏ số đã ra khỏi cửa sổ)", "    while front of Max − front of Min > 2:   left += 1          (drop what left the window)"],
    ["    tổng += phải − trái + 1", "    total += right − left + 1"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v <= 60), X = [], N = [], T = []; let l = 0, c = 0, hx = 0, hn = 0; for (let q = 0; q < n; q++) { const x = A[q]; while (X.length > hx && A[X.at(-1)] <= x) X.pop(); X.push(q); while (N.length > hn && A[N.at(-1)] >= x) N.pop(); N.push(q); const o = l, d0 = A[X[hx]] - A[N[hn]]; while (A[X[hx]] - A[N[hn]] > 2) { l++; if (X[hx] < l) hx++; if (N[hn] < l) hn++; } c += q - l + 1; if (sm) T.push({ q, l, o, d0, c, X: X.slice(hx), N: N.slice(hn) }); } const answer = c;
    push(0, ["Đếm đoạn mà mọi cặp lệch ≤ 2", "Count stretches where all differ by ≤ 2"], ["Tức là trong đoạn, <b>số lớn nhất trừ số nhỏ nhất không quá 2</b>.", "That is, <b>the largest minus the smallest is at most 2</b>."], {});
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is 1" : `are ${numE(answer)}`}`], [`Trong tất cả ${num(n * (n + 1) / 2)} đoạn.`, `Out of ${numE(n * (n + 1) / 2)} stretches in all.`], {});
    push(1, ["Kéo dài từ mỗi điểm đầu?", "Extend from every start?"], ["Nếu các số gần bằng nhau thì tốn <b>O(n²)</b>.", "With nearly equal numbers this takes <b>O(n²)</b>."], {});
    push(2, ["Đoạn tốt thì đoạn con cũng tốt", "Parts of a good stretch are good"], ["Vậy điểm trái <b>chỉ đi sang phải</b>. Còn lại là biết ngay số lớn nhất và nhỏ nhất của cửa sổ.", "So the left edge <b>only moves right</b>. What remains is knowing the window's largest and smallest at once."], { lines: [0, 1] });
    T.forEach((t) => push(2, [`Thêm ${A[t.q]}: ${t.q - t.l + 1} đoạn mới`, `Add ${A[t.q]}: ${t.q - t.l + 1} new`], [`${t.l > t.o ? `Lệch ${t.d0} > 2 nên bỏ ${t.l - t.o} số bên trái. ` : ""}Giờ ${A[t.X[0]]} − ${A[t.N[0]]} = ${A[t.X[0]] - A[t.N[0]]}. Mọi điểm đầu trong cửa sổ đều được: <b>+${t.q - t.l + 1}</b>.`, `${t.l > t.o ? `The gap ${t.d0} > 2, so drop ${t.l - t.o} on the left. ` : ""}Now ${A[t.X[0]]} − ${A[t.N[0]]} = ${A[t.X[0]] - A[t.N[0]]}. Every start in the window works: <b>+${t.q - t.l + 1}</b>.`], { ...t, on: true, lines: t.l > t.o ? [1, 2, 3, 4] : [1, 2, 4] })); if (!sm) push(2, ["Trượt với hai hàng đợi", "Slide with two queues"], ["Đầu hàng luôn là số lớn nhất, nhỏ nhất.", "The fronts are always the largest and smallest."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> stretch${answer === 1 ? "" : "es"}.`], ["Mỗi số vào ra mỗi hàng một lần: <b>O(n)</b>.", "Each number enters and leaves each queue once: <b>O(n)</b>."], ["Lớn nhất, nhỏ nhất của <b>cửa sổ trượt</b>? Dùng hàng đợi đơn điệu.", "Largest or smallest of a <b>sliding window</b>? Use a monotonic queue."], { lines: [5] });
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const C = bars("a", A, 100, (_, i) => (st.on ? (i > st.q || i < st.l ? "-" : i === st.X[0] ? "g1!" : i === st.N[0] ? "g0!" : "g2") : ""), { max: 44, idx: true }); if (st.on) { g.line("w", C.X(st.l) - C.c / 2 + 3, y + 2, C.X(st.q) + C.c / 2 - 3, y + 2, { c: "g2", w: 3.4 }); y += 12; const h = 28, u = 32, x0 = 74, row = (k, L, lab, col) => { g.text("t" + k, x0 - 12, y + h / 2, lab, { size: 13, a: "end", bold: true, c: col }); L.forEach((i, q) => g.box(k + i, x0 + (q + 0.5) * (u + 4), y + h / 2, u, h - 4, { t: String(A[i]), size: 14, bold: true, ...look(col + (q ? "" : "!")) })); y += h + 2; }; row("X", st.X, ["lớn", "max"], "g1"); row("N", st.N, ["bé", "min"], "g0"); y += 2; chips("z", [[`+${st.q - st.l + 1}`, `+${st.q - st.l + 1}`], [`tổng: ${st.c}`, `total: ${st.c}`]], (_, i) => (i ? "g3" : "g2"), { size: 13 }); } }
    if (st.done) ans([`${out} đoạn`, `${outE} stretch${one ? "" : "es"}`]);
    g.text("floor", 0, y, "");
  },
};
