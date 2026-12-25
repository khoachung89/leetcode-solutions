const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2905, Find Indices With Index and Value Difference II. Fix the later place j. The allowed earlier places form a prefix that only grows, and the farthest value in it is always its smallest or its largest. So two remembered places are enough. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and small differences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 6, 4, 5, 1, 9], 2, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 1, 4, 1], 2, 4] },
    ex1: { name: ["Không có cặp nào", "There is no pair"], input: [[1, 2, 3], 2, 4] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 9)), r(0, 3), r(2, 7)];
  },
  code: [
    ["bé = 0,     lớn = 0          (vị trí của số nhỏ nhất và lớn nhất trong phần đầu)", "lo = 0,     hi = 0          (places of the smallest and largest in the prefix)"],
    ["với j từ dChỉSố đến hết:", "for j from indexDiff to the end:"],
    ["    thêm i = j − dChỉSố vào phần đầu,     cập nhật bé và lớn", "    add i = j − indexDiff to the prefix,     update lo and hi"],
    ["    nums[j] − nums[bé] ≥ dGiáTrị:   trả về [bé, j]", "    nums[j] − nums[lo] ≥ valueDiff:   return [lo, j]"],
    ["    nums[lớn] − nums[j] ≥ dGiáTrị:   trả về [lớn, j]", "    nums[hi] − nums[j] ≥ valueDiff:   return [hi, j]"],
    ["trả về [−1, −1]", "return [−1, −1]"],
  ],

  record([A, D, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => v < 10000), T = []; let lo = 0, hi = 0, answer = [-1, -1]; for (let j = D; j < n; j++) { const i = j - D; if (A[i] < A[lo]) lo = i; if (A[i] > A[hi]) hi = i; const a = A[j] - A[lo], b = A[hi] - A[j], w = a >= V ? lo : b >= V ? hi : -1; if (sm) T.push({ i, j, lo, hi, a, b, w }); if (w >= 0) { answer = [w, j]; break; } } const ok = answer[0] >= 0;
    push(0, ["Cách xa nhau về cả vị trí lẫn giá trị", "Far apart in place and in value"], [`Tìm i, j cách nhau ít nhất <b>${num(D)}</b> vị trí và chênh ít nhất <b>${num(V)}</b>. Cặp nào cũng được.`, `Find i and j at least <b>${numE(D)}</b> place${es(D)} apart that differ by at least <b>${numE(V)}</b>. Any pair will do.`], {});
    push(0, ok ? [`Vị trí ${num(answer[0])} và ${num(answer[1])}`, `Places ${numE(answer[0])} and ${numE(answer[1])}`] : ["Không có cặp nào", "There is no pair"], ok ? [`Giá trị ${num(A[answer[0]])} và ${num(A[answer[1]])} chênh <b>${num(Math.abs(A[answer[0]] - A[answer[1]]))}</b>.`, `Values ${numE(A[answer[0]])} and ${numE(A[answer[1]])} differ by <b>${numE(Math.abs(A[answer[0]] - A[answer[1]]))}</b>.`] : ["Trả về <b>[−1, −1]</b>.", "Return <b>[−1, −1]</b>."], { R: answer });
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["100.000 số có 5 tỉ cặp: <b>O(n²)</b>.", "100,000 numbers have 5 billion pairs: <b>O(n²)</b>."], {});
    push(2, ["Cố định vị trí sau j", "Fix the later place j"], [`Các vị trí trước dùng được là <b>0 .. j − ${num(D)}</b>. Xa nums[j] nhất luôn là số <b>nhỏ nhất</b> hoặc <b>lớn nhất</b> trong đó.`, `Usable earlier places are <b>0 .. j − ${numE(D)}</b>. The farthest from nums[j] is always the <b>smallest</b> or the <b>largest</b> there.`], { lines: [0] });
    T.forEach((t) => push(2, t.w >= 0 ? [`j = ${t.j}: tìm thấy`, `j = ${t.j}: found`] : [`j = ${t.j}: chưa đủ xa`, `j = ${t.j}: not far enough`], [`So ${A[t.j]} với nhỏ nhất ${A[t.lo]} và lớn nhất ${A[t.hi]}: chênh nhiều nhất <b>${Math.max(t.a, t.b)}</b>${t.w >= 0 ? ` ≥ ${V}` : ` < ${V}`}.`, `Compare ${A[t.j]} with the smallest ${A[t.lo]} and largest ${A[t.hi]}: at most <b>${Math.max(t.a, t.b)}</b>${t.w >= 0 ? ` ≥ ${V}` : ` < ${V}`}.`], { ...t, on: true, lines: t.w < 0 ? [1, 2] : t.a >= V ? [1, 2, 3] : [1, 2, 4] })); if (!T.length) push(2, sm ? ["Không có j nào đủ xa", "No j is far enough"] : ["Đi một lượt với hai chỉ số", "One pass with two places"], sm ? ["Mảng ngắn hơn khoảng cách yêu cầu.", "The array is shorter than the required distance."] : ["Phần đầu chỉ thêm một phần tử mỗi bước.", "The prefix gains one element per step."], { lines: [1, 2] });
    end(ok ? [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`] : ["Trả về <b>[−1, −1]</b>.", "Return <b>[−1, −1]</b>."], ["Mỗi j hai phép so: <b>O(n)</b>.", "Two comparisons per j: <b>O(n)</b>."], ["Cần thứ <b>xa nhất</b>? Chỉ cần nhớ hai đầu: nhỏ nhất và lớn nhất.", "Need the <b>farthest</b>? Remember just the extremes: smallest and largest."], { R: answer, lines: [ok ? (A[answer[1]] - A[answer[0]] >= V ? 3 : 4) : 5] });
    return { answer, steps, A, D, V, sm, ok, answer };
  },

  draw(st, g, { A, D, V, sm, ok, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const C = bars("a", A, 104, (_, i) => (st.on ? (i === st.j ? "g1!" : i === st.w ? "g2#" : i === st.lo || i === st.hi ? "g0!" : i <= st.i ? "g0" : i < st.j ? "-" : "") : st.R && ok ? (st.R.includes(i) ? "g2!" : "-") : ""), { max: 48, idx: true }); if (st.on) { g.line("pr", C.X(0) - C.c / 2 + 4, y + 2, C.X(st.i) + C.c / 2 - 4, y + 2, { c: "g0", w: 3.2 }); y += 10; note("pn", ["vạch xanh: các vị trí trước được phép; cam: j", "blue line: allowed earlier places; orange: j"], { size: 12.5 }); } }
    chips("z", [[`cách ≥ ${D} vị trí`, `≥ ${D} places apart`], [`chênh ≥ ${V}`, `differ by ≥ ${V}`]], () => "soft", { size: 13 });
    if (st.done) ans(ok ? `[${answer.join(", ")}]` : "[−1, −1]");
    g.text("floor", 0, y, "");
  },
};
