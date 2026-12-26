const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 334, Increasing Triplet Subsequence. Going left to right two memories are enough. One is the smallest number so far, the other the smallest number that already has something smaller before it, and anything above the second completes the triple. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[20, 26, 10, 12, 5, 13]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 5, 0, 4, 6]] },
    ex1: { name: ["Không có bộ ba", "No triple"], input: [[5, 8, 3, 6, 1, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 20))];
  },
  code: [
    ["nhỏ = ∞,     giữa = ∞", "small = ∞,     mid = ∞"],
    ["với mỗi số x,     từ trái sang phải:", "for each number x,     left to right:"],
    ["    nếu x ≤ nhỏ:     nhỏ = x", "    if x ≤ small:     small = x"],
    ["    không thì nếu x ≤ giữa:     giữa = x          (trước nó đã có số nhỏ hơn)", "    else if x ≤ mid:     mid = x          (something smaller came before it)"],
    ["    không thì:     trả về true          (x > giữa > một số trước đó)", "    else:     return true          (x > mid > an earlier number)"],
    ["trả về false", "return false"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let f = -1, s = -1, sf = -1, hit = -1; for (let i = 0; i < n; i++) { const x = A[i]; if (f < 0 || x <= A[f]) { const o = f; f = i; S.push({ i, t: 0, f, s, sf, o }); } else if (s < 0 || x <= A[s]) { const o = s; s = i; sf = f; S.push({ i, t: 1, f, s, sf, o }); } else { hit = i; S.push({ i, t: 2, f, s, sf }); break; } } const answer = hit >= 0, tr = answer ? [sf, s, hit] : [], sm = n <= 11 && Math.min(...A) >= 0 && Math.max(...A) <= 99; if (answer && !(sf < s && s < hit && A[sf] < A[s] && A[s] < A[hit])) throw new Error("triple"); let c3 = -1; for (let i = 0; i + 2 < n && c3 < 0; i++) if (A[i] < A[i + 1] && A[i + 1] < A[i + 2]) c3 = i; const T = (f) => tr.map((i) => f(A[i])).join(" < ");
    push(0, ["Có ba số tăng dần không?", "Are there three increasing numbers?"], ["Tìm ba số theo thứ tự trái sang phải mà <b>số sau lớn hơn số trước</b>, không cần đứng liền nhau. Chỉ một lượt duyệt, gần như không tốn bộ nhớ.", "Find three numbers, left to right, <b>each larger than the one before</b>; they need not be adjacent. One pass, almost no memory."], {});
    push(0, answer ? [`Có: ${T(num)}`, `Yes: ${T(numE)}`] : ["Ở đây không có", "Not here"], answer ? ["Ba cột màu lục.", "The three green bars."] : ["Mọi cặp tăng dần đều không có số nào lớn hơn đứng sau.", "No increasing pair has a larger number after it."], { tr });
    push(1, answer && c3 < 0 ? ["Chỉ xem ba số liền nhau?", "Only look at three in a row?"] : ["Thử mọi bộ ba?", "Try every triple?"], answer && c3 < 0 ? ["Không có ba số <b>liền nhau</b> nào tăng dần, nhưng bộ ba vẫn có. Còn thử mọi bộ ba thì tốn <b>O(n³)</b>.", "No three <b>adjacent</b> numbers increase, yet a triple exists. Trying every triple would cost <b>O(n³)</b>."] : ["Đúng nhưng tốn <b>O(n³)</b>: 500.000 số thì không bao giờ xong.", "Correct but <b>O(n³)</b>: with 500,000 numbers it never ends."], {});
    push(2, ["Chỉ cần nhớ hai số", "Two memories are enough"], ["<b>nhỏ</b>: số nhỏ nhất đã gặp. <b>giữa</b>: số nhỏ nhất mà <b>trước nó đã có số nhỏ hơn</b>. Cả hai càng thấp, số sau càng dễ vượt.", "<b>small</b>: the smallest so far. <b>mid</b>: the smallest that <b>already has something smaller before it</b>. The lower they are, the easier to beat."], { f: -1, s: -1, lines: [0] });
    if (sm) S.forEach((q) => { const x = A[q.i], back = q.t === 0 && q.s >= 0; push(2, q.t === 0 ? [`${num(x)}: nhỏ nhất tới giờ`, `${numE(x)}: the smallest so far`] : q.t === 1 ? [`${num(x)} > ${num(A[q.f])}: làm số giữa`, `${numE(x)} > ${numE(A[q.f])}: becomes mid`] : [`${num(x)} > ${num(A[q.s])}: đủ bộ ba!`, `${numE(x)} > ${numE(A[q.s])}: a triple!`], q.t === 0 ? (back ? [`nhỏ = ${num(x)} đứng <b>sau</b> giữa = ${num(A[q.s])}, nhưng không sao: trước ${num(A[q.s])} vẫn <b>đã có</b> ${num(A[q.sf])}.`, `small = ${numE(x)} comes <b>after</b> mid = ${numE(A[q.s])}, but that is fine: ${numE(A[q.sf])} <b>already came</b> before ${numE(A[q.s])}.`] : [`nhỏ = <b>${num(x)}</b>.`, `small = <b>${numE(x)}</b>.`]) : q.t === 1 ? [`giữa = <b>${num(x)}</b>${q.o >= 0 && A[q.o] > x ? `, thấp hơn ${num(A[q.o])} nên dễ vượt hơn` : ""}. Số nào lớn hơn ${num(x)} là đủ bộ ba.`, `mid = <b>${numE(x)}</b>${q.o >= 0 && A[q.o] > x ? `, lower than ${numE(A[q.o])} and easier to beat` : ""}. Anything above ${numE(x)} completes a triple.`] : [`${T(num)}. Dừng ngay.`, `${T(numE)}. Stop at once.`], { i: q.i, f: q.f, s: q.s, tr: q.t === 2 ? tr : [], lines: [1, 2 + q.t] }); }); else push(2, ["Đi hết mảng", "Go through the array"], [`${num(n)} số.`, `${numE(n)} numbers.`], { f, s, lines: [1, 2, 3, 4] });
    if (!answer) push(2, ["Hết mảng mà chưa số nào vượt “giữa”", "The end, and nothing beat mid"], ["Vậy không có bộ ba nào.", "So there is no triple."], { i: n, f, s, lines: [5] });
    end(answer ? [`<b>Có</b>: ${T(num)}.`, `<b>Yes</b>: ${T(numE)}.`] : ["<b>Không</b> có bộ ba tăng dần.", "<b>No</b> increasing triple."], ["Một lượt, hai biến: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, two variables: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Đây là bài <b>dãy tăng dài nhất</b> thu gọn: luôn giữ đuôi nhỏ nhất cho mỗi độ dài.", "This is <b>longest increasing subsequence</b> in miniature: keep the lowest tail for each length."], { tr });
    return { answer, steps, A, n, sm, answer };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else { const u = Math.min(48, (W - 66) / n), x0 = (W - 54 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, hi = Math.max(...A), H = 140, h = (v) => 8 + (v / Math.max(1, hi)) * (H - 8), yb = y + H + 26, tr = new Set(st.tr || []), lx = x0 + n * u; A.forEach((v, i) => { const cur = st.i === i, c = tr.has(i) ? "g2" : i === st.f ? "g0" : i === st.s ? "g3" : cur ? "g1" : "soft", far = st.f != null && !st.done && (st.i == null || i > st.i); g.box("b" + i, X(i), yb - h(v) / 2, u * 0.64, h(v), { t: "", r: 4, c, fill: tr.has(i) || cur ? "solid" : "tint", dash: far }); g.text("t" + i, X(i), yb - h(v) - 11, String(v), { size: 14, bold: true, c: c === "soft" ? "ink" : c }); g.text("d" + i, X(i), yb + 13, String(i), { size: 12, c: "soft" }); }); [["f", "g0", ["nhỏ", "small"]], ["s", "g3", ["giữa", "mid"]]].forEach(([k, c, t], q) => { if (!(st[k] >= 0)) return; const v = h(A[st[k]]), L = yb - v; g.line("l" + k, X(st[k]) + u * 0.32, L, lx + 4, L, { c, w: 2, dash: true, layer: 2 }); const o = st.f >= 0 && st.s >= 0 ? h(A[st.f]) : null, L2 = q === 0 && st.s >= 0 ? Math.max(L, yb - h(A[st.s]) + 15) : L; g.text("n" + k, lx + 8, Math.min(L2, yb - 2), g.t(t), { size: 13, bold: true, c, a: "start" }); }); y = yb + 28; }
    if (st.done) ans(answer ? ["Có", "Yes"] : ["Không", "No"]);
    g.text("floor", 0, y, "");
  },
};
