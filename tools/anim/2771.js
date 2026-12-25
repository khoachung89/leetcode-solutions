const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2771, Longest Non-decreasing Subarray From Two Arrays. A run can continue if the value chosen now is not below the value chosen just before, and there were only two choices there. So keep two lengths, one for each array's value at this place. Viewers play, pause, step or scrub, switch language, change speed and try random two short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 6, 3, 8, 2, 9], [2, 4, 3, 7, 5, 6, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 1], [2, 2, 3, 4]] },
    ex1: { name: ["Luôn giảm", "Always falling"], input: [[3, 2, 1], [3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 9))];
  },
  code: [
    ["dài1 = dài2 = tốt = 1", "len1 = len2 = best = 1"],
    ["với i từ 1 đến hết,     với từng giá trị v là nums1[i],   nums2[i]:", "for i from 1 to the end,     for each value v of nums1[i],   nums2[i]:"],
    ["    v ≥ nums1[i − 1]:   nối được, dài dài1 + 1", "    v ≥ nums1[i − 1]:   it can continue, len1 + 1"],
    ["    v ≥ nums2[i − 1]:   nối được, dài dài2 + 1", "    v ≥ nums2[i − 1]:   it can continue, len2 + 1"],
    ["    lấy số lớn hơn;   không nối được thì 1", "    take the larger;   1 if neither works"],
    ["trả về tốt", "return best"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [A, B], sm = n <= 8 && [...A, ...B].every((v) => v < 1000), L = [[1], [1]], P = [[-1], [-1]]; let answer = 1, W1 = [0, 0]; let e = [1, 1]; for (let i = 1; i < n; i++) { const w = [1, 1]; for (const r of [0, 1]) { let p = -1; for (const q of [0, 1]) if (V[q][i - 1] <= V[r][i] && e[q] + 1 > w[r]) { w[r] = e[q] + 1; p = q; } if (sm) { L[r].push(w[r]); P[r].push(p); } if (w[r] > answer) { answer = w[r]; W1 = [r, i]; } } e = w; } const path = []; if (sm) { let [r, i] = W1; while (r >= 0) { path.unshift([r, i]); r = P[r][i]; i--; } } const run = (X) => { let b = 1, c = 1; for (let i = 1; i < n; i++) { c = X[i] >= X[i - 1] ? c + 1 : 1; b = Math.max(b, c); } return b; }, one = Math.max(run(A), run(B));
    push(0, ["Ở mỗi vị trí chọn một trong hai số", "At each place choose one of two values"], ["Dựng một mảng mới sao cho có đoạn liền nhau <b>không giảm dài nhất</b>.", "Build a new array with the <b>longest non-decreasing stretch</b>."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], sm ? [`Chọn <b>${path.map(([r, i]) => V[r][i]).join(", ")}</b>.`, `Choose <b>${path.map(([r, i]) => V[r][i]).join(", ")}</b>.`] : ["Được đổi qua lại giữa hai mảng.", "Switching between the arrays is allowed."], { path });
    push(1, ["Chỉ dùng một mảng?", "Stick to a single array?"], one < answer ? [`Chỉ được <b>${num(one)}</b>, vì không đổi qua lại.`, `That gives only <b>${numE(one)}</b>, with no switching.`] : ["Ở đây thì đủ, nhưng thường <b>đổi qua lại</b> sẽ dài hơn. Thử hết thì có 2ⁿ cách.", "Enough here, but <b>switching</b> is often longer. Trying all means 2ⁿ ways."], {});
    push(2, ["Quá khứ chỉ có hai khả năng", "The past has just two forms"], ["Muốn nối tiếp chỉ cần biết <b>số vừa chọn ngay trước</b>. Nó là một trong hai số.", "To continue we need only <b>the value chosen just before</b>, one of two."], sm ? { k: 1, lines: [0] } : { lines: [0] });
    if (sm) for (let i = 1; i < n; i++) { const d = (r, en) => { const p = P[r][i]; return p < 0 ? (en ? `${V[r][i]} starts anew: 1` : `${V[r][i]} bắt đầu lại: 1`) : en ? `${V[r][i]} follows ${V[p][i - 1]}: <b>${L[r][i]}</b>` : `${V[r][i]} nối sau ${V[p][i - 1]}: <b>${L[r][i]}</b>`; }; push(2, [`Vị trí ${i}: chọn ${A[i]} hay ${B[i]}`, `Place ${i}: choose ${A[i]} or ${B[i]}`], [`${d(0)}; ${d(1)}.`, `${d(0, 1)}; ${d(1, 1)}.`], { k: i + 1, i, lines: [1, 2, 3, 4] }); } else push(2, ["Cập nhật hai độ dài", "Update both lengths"], ["Mỗi vị trí bốn phép so sánh.", "Four comparisons per place."], { lines: [1, 2, 3, 4] });
    end([`Đoạn dài nhất: <b>${num(answer)}</b>.`, `The longest stretch: <b>${numE(answer)}</b>.`], ["Mỗi vị trí vài phép so: <b>O(n)</b>.", "A few comparisons per place: <b>O(n)</b>."], ["Đoạn liền nhau <b>kết thúc ở i</b>, giữ một độ dài cho mỗi lựa chọn.", "A stretch <b>ending at i</b>: keep one length per choice."], { path, k: sm ? n : 0, lines: [5] });
    return { answer, steps, V, L, P, sm, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { V, L, P, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const c = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i + 0.5 - n / 2) * c, w = c - 15, on = (r, i) => st.path && st.path.some((e) => e[0] === r && e[1] === i), y0 = y, YY = [y0 + 16, y0 + 74], lk = (r, i) => (st.path ? (on(r, i) ? "g2!" : "-") : st.i != null ? (i === st.i ? "g1!" : i === st.i - 1 ? "g0" : i > st.i ? "-" : "") : r ? "g3" : "g0"); [0, 1].forEach((r) => { V[r].forEach((v, i) => g.box(`v${r}_${i}`, X(i), YY[r], w, 30, { t: String(v), size: 15, bold: true, ...look(lk(r, i)) })); }); const ar = (k, p, r, i, col) => g.line(k, X(i - 1) + w / 2 + 1, YY[p], X(i) - w / 2 - 1, YY[r], { c: col, w: 2.6, arrow: true }); if (st.path) st.path.forEach(([r, i], q) => { if (q) ar(`a${r}_${i}`, st.path[q - 1][0], r, i, "g2"); }); else if (st.i != null) [0, 1].forEach((r) => { if (P[r][st.i] >= 0) ar(`a${r}_${st.i}`, P[r][st.i], r, st.i, "g1"); }); y = YY[1] + 24; if (st.k) { note("ln", ["độ dài khi chọn số ở mảng 1, mảng 2:", "length when choosing from array 1, array 2:"], { size: 12.5 }); [0, 1].forEach((r) => { for (let i = 0; i < n; i++) { const s = i < st.k; g.box(`l${r}_${i}`, X(i), y + 13, w, 24, { t: s ? String(L[r][i]) : "", size: 13, ...look(!s ? "~" : on(r, i) ? "g2" : i === st.i ? "g1" : "") }); } y += 28; }); y += 4; } }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
