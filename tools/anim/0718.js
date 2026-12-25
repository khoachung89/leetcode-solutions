const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 718, Maximum Length of Repeated Subarray. Fix where the common run ends. Equal numbers extend the run that ended one step earlier in both lists, the cell up and to the left; different numbers give 0. The largest cell is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random two lists of up to eight small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 5, 1, 2], [1, 2, 5, 4, 1, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2, 1], [3, 2, 1, 4, 7]] },
    ex1: { name: ["Không có gì chung", "Nothing in common"], input: [[1, 2], [3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(2, 4); return [arr(r(1, 7), () => r(1, k)), arr(r(1, 8), () => r(1, k))];
  },
  code: [
    ["bảng toàn số 0,     tốt nhất = 0", "table full of 0,     best = 0"],
    ["với mỗi a[i],     với mỗi b[j]:", "for each a[i],     for each b[j]:"],
    ["    bằng nhau:     ô = ô chéo trên bên trái + 1", "    equal:     cell = the cell up-left + 1"],
    ["    khác nhau:     ô = 0", "    different:     cell = 0"],
    ["    tốt nhất = max(tốt nhất, ô)", "    best = max(best, cell)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = B.length, T = [], S = []; let answer = 0, at = null; const C = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)); let cmp = 0; A.forEach((a, i) => { const w = Array(m).fill(0); let nb = 0; B.forEach((b, j) => { C[i + 1][j + 1] = a === b ? C[i][j] + 1 : Math.max(C[i][j + 1], C[i + 1][j]); if (a === b) { w[j] = (i && j ? T[i - 1][j - 1] : 0) + 1; if (w[j] > answer) { answer = w[j]; at = [i, j]; nb = 1; } } }); T.push(w); S.push({ i, best: answer, nb, eq: w.filter(Boolean).length, mx: Math.max(...w) }); }); const lcs = C[n][m], sm = n <= 8 && m <= 9 && [...A, ...B].every((v) => v < 1000), run = at ? A.slice(at[0] - answer + 1, at[0] + 1) : [];
    push(0, ["Đoạn liền giống nhau dài nhất", "The longest equal run"], ["Hàng dọc bên trái là dãy thứ nhất, hàng ngang trên cùng là dãy thứ hai. Tìm đoạn <b>liền nhau</b> dài nhất có mặt trong cả hai dãy.", "The first list stands on the left, the second along the top. Find the longest <b>unbroken</b> run that occurs in both."], { i: -1 });
    push(0, answer ? [`Dài nhất là ${num(answer)}`, `The longest has ${numE(answer)}`] : ["Không có gì chung", "Nothing in common"], answer ? [sm ? `Đoạn ${run.join(", ")}.` : "Hai dãy có chung đoạn đó.", sm ? `The run ${run.join(", ")}.` : "Both lists hold it."] : ["Đáp án là 0.", "The answer is 0."], { i: -1, hl: 1 });
    push(1, ["Từ mỗi cặp vị trí, dò tiếp cho tới khi khác?", "From every pair of places, walk until they differ?"], [`Có ${num(n * m)} cặp điểm bắt đầu, mỗi cặp dò lại những so sánh <b>đã làm rồi</b>: tới n³ bước.${lcs !== answer ? ` Còn cho phép bỏ qua số (dãy con chung) thì ra ${num(lcs)}, <b>không phải đoạn liền</b>.` : ""}`, `There are ${numE(n * m)} starting pairs, each repeating comparisons <b>already made</b>: up to n³ steps.${lcs !== answer ? ` And allowing gaps (a common subsequence) gives ${numE(lcs)}, which is <b>not an unbroken run</b>.` : ""}`], { i: -1 });
    push(2, ["Hỏi đoạn chung kết thúc ở đây dài bao nhiêu", "Ask how long the run ending here is"], ["Hai số <b>khác nhau</b>: 0. Hai số <b>bằng nhau</b>: lấy đoạn kết thúc ngay trước ở cả hai dãy, tức <b>ô chéo trên bên trái</b>, rồi cộng 1.", "Two <b>different</b> numbers: 0. Two <b>equal</b> ones: take the run that ended just before in both lists, the <b>cell up and to the left</b>, and add 1."], { i: -1, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Hàng ${A[t.i]}: ${t.eq ? `${t.eq} chỗ bằng nhau` : "không chỗ nào bằng"}`, `Row ${A[t.i]}: ${t.eq ? `${t.eq} match${t.eq > 1 ? "es" : ""}` : "no match"}`], t.eq ? [t.nb ? `Có đoạn dài <b>${t.mx}</b>, dài nhất tới giờ.` : `Dài nhất ở hàng này là ${t.mx}, không hơn ${t.best}.`, t.nb ? `A run of <b>${t.mx}</b>, the longest so far.` : `The longest in this row is ${t.mx}, not more than ${t.best}.`] : ["Cả hàng là 0.", "The whole row is 0."], { i: t.i, best: t.best, lines: t.eq ? [1, 2, 3, 4] : [1, 3] })); else push(2, ["Điền từng hàng", "Fill row by row"], [`${num(n)} × ${num(m)} ô.`, `${numE(n)} × ${numE(m)} cells.`], { i: n - 1, best: answer, lines: [1, 2, 3, 4] });
    end([`Đoạn dài nhất: <b>${num(answer)}</b>.`, `The longest run: <b>${numE(answer)}</b>.`], ["Mỗi ô một phép so sánh: <b>O(m · n)</b>. Chỉ cần giữ một hàng.", "One comparison per cell: <b>O(m · n)</b>. One row is enough to keep."], ["Đoạn phải <b>liền nhau</b> thì cố định <b>điểm cuối</b>: khớp thì nối dài, không khớp thì về 0.", "For <b>unbroken</b> runs fix the <b>end</b>: a match extends, a mismatch resets to 0."], { i: n - 1, best: answer, hl: 1 });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], T: sm ? T : [], at, sm, answer };
  },

  draw(st, g, { A, B, T, at, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const on = (i, j) => st.hl && at && i <= at[0] && i > at[0] - answer && at[0] - i === at[1] - j, n = A.length, m = B.length, u = Math.min(38, (W - 44) / m), h = Math.min(33, u), x0 = (W - 36 - m * u) / 2 + 36, t0 = y + 52, X = (j) => x0 + (j + 0.5) * u, Y = (i) => t0 + (i + 0.5) * h; B.forEach((b, j) => { const z = st.hl && at && j <= at[1] && j > at[1] - answer; g.box("b" + j, X(j), y + 22, u - 5, h - 4, { t: String(b), size: 15, bold: true, r: 6, c: z ? "g2" : "g0", fill: "tint", on: z }); }); A.forEach((a, i) => { const z = (st.hl && at && i <= at[0] && i > at[0] - answer) || (st.i === i && !st.done), hz = st.i === i && !st.done; g.box("a" + i, x0 - 24, Y(i), Math.min(32, u - 5), h - 4, { t: String(a), size: 15, bold: true, r: 6, c: hz ? "g1" : z ? "g2" : "g0", fill: "tint", on: z }); B.forEach((b, j) => { const v = T[i][j], s = i <= st.i, cur = i === st.i && !st.done, w = on(i, j); g.box("c" + i + "_" + j, X(j), Y(i), u - 5, h - 4, { t: s ? String(v) : "", size: 14.5, bold: v > 0, r: 5, c: w ? "g2" : s && v ? (cur ? "g1" : "g3") : "line", fill: w || (s && v) ? "tint" : "pane", on: w || (cur && v > 0) }); if (s && v > 1) g.line("d" + i + "_" + j, X(j - 1) + u * 0.24, Y(i - 1) + h * 0.3, X(j) - u * 0.3, Y(i) - h * 0.3, { c: w ? "g2" : cur ? "g1" : "g3", w: 2.4, layer: 2 }); }); }); y = t0 + n * h + 6; note("bs", st.best != null ? [`tốt nhất: ${st.best}`, `best: ${st.best}`] : [" ", " "], { size: 14, bold: true }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
