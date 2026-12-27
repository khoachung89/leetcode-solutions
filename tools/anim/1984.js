const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1984, Minimum Difference Between Highest and Lowest of K Scores. After sorting, the best group of k scores is always k neighbours, so slide a window of length k and keep the smallest gap between its two ends. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 5 to 8 scores.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[20, 3, 9, 14, 8, 1, 11], 3] },
    ex1: { name: ["Chỉ chọn một học sinh", "Pick just one student"], input: [[9, 4, 7], 1] },
    ex2: { name: ["Phải chọn tất cả", "Everyone must be picked"], input: [[5, 1, 9], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 8); return [arr(n, () => r(0, 60)), r(2, 4)];
  },
  code: [
    "a = sorted(nums)",
    "best = infinity",
    "for i in range(len(a) - k + 1):",
    "    gap = a[i + k - 1] - a[i]",
    "    best = min(best, gap)",
    "return best",
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ord = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), a = ord.map((i) => A[i]), D = [], B = []; let b = 0;
    for (let i = 0; i + K <= n; i++) { D.push(a[i + K - 1] - a[i]); if (D[i] < D[b]) b = i; B.push(b); }
    const answer = D[b]; let plain = Infinity; for (const lo of A) { const g2 = A.filter((v) => v >= lo).sort((x, z) => x - z); if (g2.length >= K) plain = Math.min(plain, g2[K - 1] - lo); } if (plain !== answer) throw new Error("recorded run differs from brute force");
    let nb = Infinity, ni = 0; for (let i = 0; i + K <= n; i++) { const w = A.slice(i, i + K), d = Math.max(...w) - Math.min(...w); if (d < nb) { nb = d; ni = i; } }
    let C = 1; for (let i = 0; i < K; i++) C = C * (n - i) / (i + 1); C = Math.round(C); const grp = (f) => a.slice(b, b + K).slice(0, 8).map(f).join(", "), P = (v, x) => (v === 1 ? x : x + "s");
    push(0, K === 1 ? ["Chỉ chọn 1 điểm", "Pick just 1 score"] : [`Chọn ${num(K)} điểm sát nhau nhất`, `Pick the ${numE(K)} closest scores`], [`Trong ${num(n)} điểm, chọn đúng ${num(K)} điểm sao cho <b>cao nhất trừ thấp nhất</b> là nhỏ nhất.`, `Out of ${numE(n)} scores, pick exactly ${numE(K)} so that <b>highest minus lowest</b> is as small as possible.`], { w: -1, k: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [K === 1 ? "Một điểm thì cao nhất cũng là thấp nhất." : `Chọn ${grp(num)}: ${num(a[b + K - 1])} − ${num(a[b])} = <b>${num(answer)}</b>.`, K === 1 ? "With one score, the highest is also the lowest." : `Pick ${grp(numE)}: ${numE(a[b + K - 1])} − ${numE(a[b])} = <b>${numE(answer)}</b>.`], { w: -1, k: 0, pick: 1 });
    push(1, nb > answer ? [`Trượt ngay trên mảng gốc: ${num(nb)}, sai`, `Slide over the raw list: ${numE(nb)}, wrong`] : ["Thử mọi nhóm?", "Try every group?"], [(nb > answer ? `Các điểm gần nhau đang nằm <b>rải rác</b>. ` : "") + `Thử mọi nhóm: ở đây có ${num(C)} nhóm, nhưng với 1.000 điểm thì nhiều không đếm nổi.`, (nb > answer ? `Close scores are <b>scattered</b> around. ` : "") + `Trying every group: only ${numE(C)} here, but far too many with 1,000 scores.`], nb > answer ? { w: ni, k: 0, bad: 1 } : { w: -1, k: 0 });
    push(1, ["Sắp xếp thì nhóm tốt nhất nằm liền nhau", "Once sorted, the best group is together"], ["Nhóm nào bỏ qua một điểm ở giữa thì đổi một đầu lấy điểm đó: khoảng cách <b>không tăng</b>. Vậy chỉ cần xét các điểm <b>liền kề</b>.", "If a group skips a score in the middle, swap one end for it: the gap <b>never grows</b>. So only <b>neighbours</b> matter."], { w: -1, k: 0 });
    push(2, ["Sắp xếp tăng dần", "Sort in increasing order"], [`Giờ trượt một cửa sổ dài ${num(K)}, lấy đầu phải trừ đầu trái.`, `Now slide a window of length ${numE(K)}: right end minus left end.`], { s: 1, w: -1, k: 0, lines: [0, 1] });
    D.forEach((d, i) => { const up = B[i] === i; push(2, [`${num(a[i + K - 1])} − ${num(a[i])} = ${num(d)}`, `${numE(a[i + K - 1])} − ${numE(a[i])} = ${numE(d)}`], i === 0 ? [`Cửa sổ đầu tiên. Nhỏ nhất tới giờ: <b>${num(d)}</b>.`, `The first window. Smallest so far: <b>${numE(d)}</b>.`] : up ? [`Nhỏ hơn ${num(D[B[i - 1]])}: ghi lại <b>${num(d)}</b>.`, `Smaller than ${numE(D[B[i - 1]])}: keep <b>${numE(d)}</b>.`] : [`Không nhỏ hơn ${num(D[B[i]])}, giữ nguyên.`, `Not smaller than ${numE(D[B[i]])}, nothing changes.`], { s: 1, w: i, k: i + 1, b: B[i], lines: [2, 3, 4] }); });
    end([`Chênh lệch nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest difference: <b>${numE(answer)}</b>.`], ["Sắp xếp <b>O(n log n)</b>, trượt cửa sổ O(n).", "Sorting takes <b>O(n log n)</b>, the slide O(n)."], ["Chọn k số gần nhau nhất, thứ tự không quan trọng? <b>Sắp xếp rồi trượt cửa sổ</b>.", "Picking the k closest values, where order does not matter? <b>Sort, then slide a window</b>."], { s: 1, w: b, k: D.length, b, lines: [5] });
    return { answer, steps, n, K, A, ord, D, b0: b, at: ord.map((_, i) => ord.indexOf(i)), as: [num(answer), numE(answer)] };
  },

  draw(st, g, { n, K, A, ord, D, b0, at, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h", st.s ? ["đã sắp xếp", "sorted"] : ["thứ tự đề cho", "order as given"], { size: 13.5 }); y += 4;
    const c = Math.min(54, (W - 16) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, yy = y + 22, inW = (i) => st.w >= 0 && i >= st.w && i < st.w + K;
    A.forEach((v, i) => { const p = st.s ? at[i] : i, good = st.pick && at[i] >= b0 && at[i] < b0 + K; g.box("a" + i, X(p), yy, c - 6, 38, { t: String(v), size: 17, bold: true, r: 7, ...look(good || (st.done && inW(p)) ? "g2#" : inW(p) ? (st.bad ? "red" : p === st.w || p === st.w + K - 1 ? "g1#" : "g1") : "g0") }); });
    if (st.w >= 0) g.box("win", (X(st.w) + X(st.w + K - 1)) / 2, yy, K * c, 48, { t: "", r: 9, c: st.bad ? "red" : st.done ? "g2" : "g1", fill: "none", on: true, layer: 0 });
    y = yy + 34;
    if (st.s) { note("g", ["đầu phải − đầu trái, mỗi cửa sổ một số", "right end − left end, one per window"], { size: 13.5 }); D.forEach((d, i) => { if (i < st.k) g.box("d" + i, (X(i) + X(i + K - 1)) / 2, y + 18, c - 6, 32, { t: String(d), size: 16, bold: true, r: 7, ...look(i === st.b ? "g2#" : i === st.w ? "g1" : "line") }); }); y += 42; note("bb", st.k ? [`nhỏ nhất tới giờ: ${D[st.b]}`, `smallest so far: ${D[st.b]}`] : [" ", " "], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
