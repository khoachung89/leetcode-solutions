const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2817, Minimum Absolute Difference Between Elements With Constraint. Fix the right end. The allowed partners on the left only grow, one per step, so keep them in sorted order. The best partner is always one of the two neighbours in that order. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small distance.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 3, 14, 6, 7, 20, 11], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 2, 4], 2] },
    ex1: { name: ["Chỉ một cặp đủ xa", "Only one pair is far enough"], input: [[1, 2, 3, 4], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8); return [arr(n, () => r(1, 25)), r(1, Math.min(4, n - 1))];
  },
  code: [
    ["x = 0:   trả về 0          (ghép với chính nó)", "x = 0:   return 0          (a number with itself)"],
    ["tập = rỗng, luôn giữ thứ tự tăng dần,     tốt = ∞", "set = empty, always kept sorted,     best = ∞"],
    ["với j từ x đến hết:", "for j from x to the end:"],
    ["    thêm nums[j − x] vào tập          (từ giờ đủ xa)", "    insert nums[j − x] into the set          (far enough from now on)"],
    ["    a = số lớn nhất ≤ nums[j],     b = số nhỏ nhất > nums[j]          (trong tập)", "    a = largest ≤ nums[j],     b = smallest > nums[j]          (in the set)"],
    ["    tốt = min(tốt,   nums[j] − a,   b − nums[j])", "    best = min(best,   nums[j] − a,   b − nums[j])"],
    ["trả về tốt", "return best"],
  ],

  record([A, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 1000), S = [], T = []; let answer = x === 0 ? 0 : Infinity, W1 = null; if (x) for (let j = x; j < n; j++) { const v = A[j - x]; let lo = 0, hi = S.length; while (lo < hi) { const q = Math.floor((lo + hi) / 2); if (S[q][0] < v) lo = q + 1; else hi = q; } S.splice(lo, 0, [v, j - x]); let a = 0, z = S.length; while (a < z) { const q = Math.floor((a + z) / 2); if (S[q][0] <= A[j]) a = q + 1; else z = q; } const L = a ? S[a - 1] : null, R = a < S.length ? S[a] : null, dl = L ? A[j] - L[0] : Infinity, dr = R ? R[0] - A[j] : Infinity, d = Math.min(dl, dr), up = d < answer; if (up) { answer = d; W1 = [dl <= dr ? L[1] : R[1], j]; } if (sm) T.push({ j, p: a, L, R, dl, dr, d, up, S: S.map((e) => e[0]), b: answer }); } const Z = [...A].map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]); let near = null; for (let i = 1; i < n; i++) if (!near || Z[i][0] - Z[i - 1][0] < near[0]) near = [Z[i][0] - Z[i - 1][0], Z[i - 1][1], Z[i][1]]; const tr = near && x && near[0] < answer;
    push(0, [`Hai số gần nhau nhất, cách ≥ ${num(x)} vị trí`, `Closest two values, ≥ ${numE(x)} place${es(x)} apart`], ["Tìm <b>hiệu nhỏ nhất</b> giữa hai số đứng đủ xa nhau trong mảng.", "Find the <b>smallest difference</b> between two numbers far enough apart in the array."], {});
    push(0, [`Hiệu nhỏ nhất là ${num(answer)}`, `The smallest difference is ${numE(answer)}`], W1 ? [`Giữa <b>${num(A[W1[0]])}</b> và <b>${num(A[W1[1]])}</b>, cách nhau ${num(W1[1] - W1[0])} vị trí.`, `Between <b>${numE(A[W1[0]])}</b> and <b>${numE(A[W1[1]])}</b>, ${numE(W1[1] - W1[0])} place${es(W1[1] - W1[0])} apart.`] : ["Được ghép một số với <b>chính nó</b>.", "A number may pair with <b>itself</b>."], { W1 });
    push(1, ["Sắp xếp rồi so hai số kề nhau?", "Sort, then compare neighbours?"], tr ? [`${num(A[near[1]])} và ${num(A[near[2]])} gần nhau nhất, nhưng chỉ cách <b>${num(Math.abs(near[1] - near[2]))}</b> vị trí: không được tính.`, `${numE(A[near[1]])} and ${numE(A[near[2]])} are closest, but only <b>${numE(Math.abs(near[1] - near[2]))}</b> place${es(Math.abs(near[1] - near[2]))} apart: not allowed.`] : ["Sắp xếp làm mất <b>vị trí ban đầu</b>, có thể chọn nhầm hai số đứng quá gần.", "Sorting loses the <b>original places</b> and may pick two that stand too close."], { bad: tr ? [near[1], near[2]] : null });
    push(2, ["Cố định đầu bên phải", "Fix the right end"], [`Mỗi bước sang phải có thêm <b>đúng một số</b> ở bên trái trở nên đủ xa. Giữ các số đó theo thứ tự.`, `Each step to the right makes <b>exactly one more</b> number on the left far enough. Keep those sorted.`], { lines: x ? [1, 2, 3] : [0] });
    T.forEach((t) => push(2, [`Xét ${A[t.j]}: gần nhất cách ${t.d}`, `Take ${A[t.j]}: nearest is ${t.d} away`], [`Thêm ${A[t.j - x]}. ${t.L ? `Bên dưới là ${t.L[0]}, hiệu ${t.dl}` : "Bên dưới không có"}; ${t.R ? `bên trên là ${t.R[0]}, hiệu ${t.dr}` : "bên trên không có"}.${t.up ? " <b>Tốt nhất</b>." : ""}`, `Insert ${A[t.j - x]}. ${t.L ? `Below is ${t.L[0]}, difference ${t.dl}` : "Nothing below"}; ${t.R ? `above is ${t.R[0]}, difference ${t.dr}` : "nothing above"}.${t.up ? " <b>The best</b>." : ""}`], { ...t, dl: 0, dr: 0, on: true, lines: [2, 3, 4, 5] })); if (!T.length) push(2, x ? ["Đi từ trái sang với tập có thứ tự", "Sweep with a sorted set"] : ["x = 0: xong ngay", "x = 0: done at once"], x ? ["Mỗi số chỉ so với hai hàng xóm trong tập.", "Each number meets only two neighbours in the set."] : ["Hiệu của một số với chính nó là 0.", "A number minus itself is 0."], { lines: x ? [2, 3, 4, 5] : [0] });
    end([`Hiệu nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest difference: <b>${numE(answer)}</b>.`], ["Mỗi lần thêm và tìm tốn log n: <b>O(n log n)</b>.", "Each insert and search costs log n: <b>O(n log n)</b>."], ["Cần giá trị <b>gần nhất</b> trong một tập đang lớn dần? Dùng tập có thứ tự.", "Need the <b>nearest value</b> in a growing set? Use a sorted set."], { W1, lines: [x ? 6 : 0] });
    return { answer, steps, A, x, sm, out: num(answer), outE: numE(answer), xv: num(x), xE: numE(x) };
  },

  draw(st, g, { A, x, sm, out, outE, xv, xE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { cells("a", A, (_, i) => (st.on ? (i === st.j ? "g1!" : (st.L && i === st.L[1]) || (st.R && i === st.R[1]) ? "g2!" : i <= st.j - x ? "g0" : i < st.j ? "red~" : "-") : st.W1 ? (st.W1.includes(i) ? "g2!" : "-") : st.bad ? (st.bad.includes(i) ? "red!" : "-") : ""), { max: 46 }); if (st.on) { note("sn", ["các số đủ xa, đã sắp, và chỗ của số đang xét:", "far enough, sorted, with the current number in place:"], { size: 12.5 }); const Q = [...st.S.slice(0, st.p), A[st.j], ...st.S.slice(st.p)]; cells("s", Q, (_, i) => (i === st.p ? "g1!" : i === st.p - 1 || i === st.p + 1 ? "g2!" : "g0"), { max: 42, idx: false, h: 30 }); } }
    chips("z", [[`cách ≥ ${xv}`, `≥ ${xE} apart`], ...(st.on ? [[`tốt nhất: ${st.b}`, `best: ${st.b}`]] : [])], (_, i) => (i ? (st.up ? "g3!" : "g3") : "soft"), { size: 13 });
    if (st.done) ans([`hiệu ${out}`, `difference ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
