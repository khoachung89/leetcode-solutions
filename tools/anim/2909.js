const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2909, Minimum Sum of Mountain Triplets II. Fix the peak. The best partners are simply the smallest value on its left and the smallest on its right; both come from running minimums, so each peak is checked in one step. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 7, 5, 9, 3, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 6, 1, 5, 3]] },
    ex1: { name: ["Không có đỉnh nào", "No peak at all"], input: [[6, 5, 4, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 9))];
  },
  code: [
    ["phải[i] = số nhỏ nhất từ vị trí i đến cuối          (đi từ phải sang)", "right[i] = smallest from place i to the end          (going from the right)"],
    ["trái = nums[0],     tốt = ∞", "left = nums[0],     best = ∞"],
    ["với mỗi đỉnh j từ 1 đến n − 2:", "for each peak j from 1 to n − 2:"],
    ["    trái < nums[j] và phải[j + 1] < nums[j]:   tốt = min(tốt,   trái + nums[j] + phải[j + 1])", "    left < nums[j] and right[j + 1] < nums[j]:   best = min(best,   left + nums[j] + right[j + 1])"],
    ["    trái = min(trái, nums[j])", "    left = min(left, nums[j])"],
    ["trả về tốt,     hoặc −1", "return best,     or −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = Array(n + 1).fill(Infinity), sm = n <= 11 && A.every((v) => v < 10000), T = []; for (let i = n - 1; i >= 0; i--) S[i] = Math.min(A[i], S[i + 1]); let best = Infinity, W1 = null, p = 0; const R = S.slice(0, n), L = []; for (let j = 0; j < n; j++) { L.push(j ? A[p] : null); if (j && j < n - 1) { const q = A.indexOf(S[j + 1], j + 1), ok = A[p] < A[j] && A[q] < A[j], t = A[p] + A[j] + A[q], up = ok && t < best; if (up) { best = t; W1 = [p, j, q]; } if (sm) T.push({ j, p, q, ok, t, up, b: best === Infinity ? null : best }); } if (A[j] < A[p]) p = j; } const answer = best === Infinity ? -1 : best;
    push(0, ["Bộ ba hình núi có tổng nhỏ nhất", "The cheapest mountain triplet"], ["Ba vị trí i < j < k, số giữa <b>lớn hơn hẳn</b> hai số hai bên.", "Three places i < j < k with the middle <b>strictly larger</b> than both sides."], {});
    push(0, answer < 0 ? ["Không có bộ nào", "There is none"] : [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], answer < 0 ? ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."] : [`${W1.map((i) => num(A[i])).join(" + ")} = <b>${num(answer)}</b>.`, `${W1.map((i) => numE(A[i])).join(" + ")} = <b>${numE(answer)}</b>.`], { W1 });
    push(1, ["Với mỗi đỉnh, quét lại hai bên?", "Rescan both sides for each peak?"], ["Tốn <b>O(n²)</b>, quá chậm với 100.000 số.", "That is <b>O(n²)</b>, too slow for 100,000 numbers."], {});
    push(2, ["Cố định đỉnh, lấy nhỏ nhất mỗi bên", "Fix the peak, take each side's minimum"], ["Tính trước <b>nhỏ nhất tính từ mỗi vị trí đến cuối</b>, đi từ phải sang. Bên trái chỉ cần một biến.", "Compute the <b>minimum from each place to the end</b>, going right to left. The left side needs one variable."], { R: sm ? R : null, lines: [0, 1] });
    T.forEach((t) => push(2, t.ok ? [`Đỉnh ${A[t.j]}: tổng ${t.t}`, `Peak ${A[t.j]}: sum ${t.t}`] : [`Đỉnh ${A[t.j]}: không phải núi`, `Peak ${A[t.j]}: not a mountain`], t.ok ? [`${A[t.p]} + ${A[t.j]} + ${A[t.q]} = <b>${t.t}</b>${t.up ? ", nhỏ nhất đến giờ" : ""}.`, `${A[t.p]} + ${A[t.j]} + ${A[t.q]} = <b>${t.t}</b>${t.up ? ", the smallest so far" : ""}.`] : [`Nhỏ nhất bên ${A[t.p] >= A[t.j] ? `trái là ${A[t.p]}` : `phải là ${A[t.q]}`}, <b>không nhỏ hơn</b> ${A[t.j]}.`, `The smallest on the ${A[t.p] >= A[t.j] ? `left is ${A[t.p]}` : `right is ${A[t.q]}`}, <b>not below</b> ${A[t.j]}.`], { R, ...t, on: true, lines: [2, 3, 4] })); if (!sm) push(2, ["Mỗi đỉnh kiểm tra một lần", "Each peak takes one check"], ["Nhỏ nhất bên trái cập nhật dần khi đi.", "The left minimum is updated on the way."], { lines: [2, 3, 4] });
    end(answer < 0 ? ["Không có bộ ba nào: <b>−1</b>.", "There is no triplet: <b>−1</b>."] : [`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest sum: <b>${numE(answer)}</b>.`], ["Hai lượt đi qua mảng: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Bộ ba i < j < k? Cố định <b>số giữa</b>, hai bên tách rời nhau.", "A triplet i < j < k? Fix the <b>middle</b>; the two sides come apart."], { W1, lines: [5] });
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer), bad: answer < 0 };
  },

  draw(st, g, { A, sm, out, outE, bad }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { bars("a", A, 104, (_, i) => (st.on ? (i === st.j ? (st.ok ? "g1!" : "red!") : i === st.p ? "g0!" : i === st.q ? "g2!" : "") : st.W1 ? (i === st.W1[1] ? "g1!" : st.W1.includes(i) ? "g2!" : "-") : ""), { max: 48, idx: true }); if (st.R) { note("rn", ["nhỏ nhất từ đây đến cuối:", "smallest from here to the end:"], { size: 13 }); cells("r", st.R, (_, i) => (st.on ? (i === st.j + 1 ? "g2!" : i <= st.j ? "-" : "g2") : "g2"), { max: 48, h: 30, idx: false }); } if (st.on) chips("z", [[`nhỏ nhất bên trái: ${A[st.p]}`, `left minimum: ${A[st.p]}`], [`tốt nhất: ${st.b == null ? "chưa có" : st.b}`, `best: ${st.b == null ? "none" : st.b}`]], (_, i) => (i ? "g4" : "g0"), { size: 13 }); }
    if (st.done) ans(bad ? "−1" : [`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
