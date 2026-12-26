const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 378, Kth Smallest Element in a Sorted Matrix. Search for the value instead of the place. How many entries are at most v is counted by one staircase walk, and halving finds the smallest v that has at least k of them. Viewers play, pause, step or scrub, switch language, change speed and try random sorted grids of side 3 to 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8] },
    ex1: { name: ["Toàn số bằng nhau", "All equal"], input: [[[2, 2, 2], [2, 2, 2], [2, 2, 2]], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 5), M = arr(n, () => arr(n, () => 0)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) M[i][j] = i + j ? Math.max(i ? M[i - 1][j] : -99, j ? M[i][j - 1] : -99) + r(0, 3) : r(-3, 5); return [M, r(1, n * n)];
  },
  code: [
    ["thấp = số nhỏ nhất,     cao = số lớn nhất", "lo = smallest entry,     hi = largest entry"],
    ["khi thấp < cao:", "while lo < hi:"],
    ["    v = chính giữa (làm tròn xuống)", "    v = the middle (rounded down)"],
    ["    đếm số ô ≤ v:     đi bậc thang từ góc dưới trái", "    count entries ≤ v:     staircase walk from the bottom left"],
    ["        ô ≤ v:     cộng cả đoạn cột phía trên nó, sang phải;     không thì đi lên", "        entry ≤ v:     add its whole column part above, go right;     else go up"],
    ["    đếm được ≥ k:     cao = v;     không thì:     thấp = v + 1", "    count ≥ k:     hi = v;     otherwise:     lo = v + 1"],
    ["trả về thấp", "return lo"],
  ],

  record([M, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, S = [], sm = n <= 6, cnt = (v) => { let c = 0, i = n - 1, j = 0; const p = [[i, j]]; while (i >= 0 && j < n) { if (M[i][j] <= v) { c += i + 1; j++; } else i--; if (i >= 0 && j < n) p.push([i, j]); } return [c, p]; }; let lo = M[0][0], hi = M[n - 1][n - 1]; while (lo < hi) { const v = Math.floor((lo + hi) / 2), [c, p] = cnt(v), a = lo, b = hi; if (c >= k) hi = v; else lo = v + 1; S.push({ v, c, p, a, b, lo, hi }); } const answer = lo, all = sm ? M.flat().sort((a, b) => a - b) : [], nv = M[Math.floor((k - 1) / n)][(k - 1) % n];
    push(0, [`Số nhỏ thứ ${num(k)} trong bảng`, `Entry number ${numE(k)} in order of size`], [`Mỗi hàng và mỗi cột đều <b>không giảm</b>. Nếu xếp hết ${num(n * n)} số thành một dãy tăng thì số thứ ${num(k)} là số nào?`, `Each row and each column <b>never falls</b>. If all ${numE(n * n)} entries were lined up in order, which would be number ${numE(k)}?`], { k: -1 });
    push(0, [`Đó là ${num(answer)}`, `It is ${numE(answer)}`], [sm ? `${all.map((v, i) => (i === k - 1 ? `<b>${num(v)}</b>` : num(v))).join(", ")}.` : "Số trùng nhau tính riêng.", sm ? `${all.map((v, i) => (i === k - 1 ? `<b>${numE(v)}</b>` : numE(v))).join(", ")}.` : "Equal numbers count separately."], { k: -1, v: answer, fi: 1 });
    push(1, ["Đọc từng hàng tới ô thứ k?", "Read row by row up to entry k?"], nv !== answer ? [`Ô ấy là <b>${num(nv)}</b>, sai: đầu hàng dưới có thể nhỏ hơn cuối hàng trên. Còn trải ra rồi sắp xếp thì tốn <b>O(n²) bộ nhớ</b>.`, `That entry is <b>${numE(nv)}</b>, which is wrong: a lower row may start below the end of the row above. Flattening and sorting takes <b>O(n²) memory</b>.`] : ["Ở đây tình cờ đúng, nhưng đầu hàng dưới có thể nhỏ hơn cuối hàng trên. Còn trải ra rồi sắp xếp thì tốn <b>O(n²) bộ nhớ</b>.", "It happens to work here, but a lower row may start below the end of the row above. Flattening and sorting takes <b>O(n²) memory</b>."], { k: -1, bad: nv !== answer ? [Math.floor((k - 1) / n), (k - 1) % n] : null });
    push(2, ["Tìm giá trị, đừng tìm vị trí", "Look for the value, not the place"], [`Hỏi: <b>có bao nhiêu ô ≤ v?</b> v càng lớn thì đếm càng nhiều, nên <b>chia đôi theo giá trị</b>, tìm v nhỏ nhất có ít nhất ${num(k)} ô.`, `Ask: <b>how many entries are ≤ v?</b> A larger v never counts fewer, so <b>halve the range of values</b> and find the smallest v with at least ${numE(k)}.`], { k: -1, rg: [M[0][0], M[n - 1][n - 1]], lines: [0] });
    if (sm) S.forEach((t, q) => push(2, [`v = ${num(t.v)}: đếm được ${t.c} ${t.c >= k ? "≥" : "<"} ${k}`, `v = ${numE(t.v)}: count ${t.c} ${t.c >= k ? "≥" : "<"} ${k}`], [`${q ? "" : "Đường bậc thang tách ô ≤ v với ô > v, chỉ đi lên hoặc sang phải. "}${t.c >= k ? `Đủ rồi: đáp án <b>≤ ${num(t.v)}</b>.` : `Còn thiếu: đáp án <b>> ${num(t.v)}</b>.`} Còn từ ${num(t.lo)} tới ${num(t.hi)}.`, `${q ? "" : "The staircase separates entries ≤ v from entries > v, going only up or right. "}${t.c >= k ? `Enough: the answer is <b>≤ ${numE(t.v)}</b>.` : `Too few: the answer is <b>> ${numE(t.v)}</b>.`} Left: ${numE(t.lo)} to ${numE(t.hi)}.`], { k: q, v: t.v, rg: [t.lo, t.hi], lines: [2, 3, 4, 5] })); else push(2, ["Chia đôi khoảng giá trị", "Halve the range of values"], [`${num(S.length)} lần đếm, mỗi lần nhiều nhất ${num(2 * n)} bước.`, `${numE(S.length)} counts of at most ${numE(2 * n)} steps each.`], { k: -1, lines: [1, 2, 3, 4, 5] });
    push(2, [`Chỉ còn một giá trị: ${num(answer)}`, `One value is left: ${numE(answer)}`], ["Nó <b>chắc chắn có trong bảng</b>: nếu không, v − 1 cũng đếm được từng ấy ô và đã nhỏ hơn.", "It is <b>certainly in the grid</b>: otherwise v − 1 would count just as many and be smaller."], { k: -1, v: answer, rg: [answer, answer], fi: 1, lines: [6] });
    end([`Số thứ ${num(k)} là <b>${num(answer)}</b>.`, `Entry number ${numE(k)} is <b>${numE(answer)}</b>.`], ["Khoảng 32 lần chia đôi, mỗi lần O(n): <b>O(n · log khoảng giá trị)</b>, thêm O(1) bộ nhớ.", "About 32 halvings of O(n) each: <b>O(n · log of the value range)</b>, O(1) extra memory."], ["Khó tìm vị trí nhưng dễ <b>đếm bao nhiêu số ≤ v</b>: tìm nhị phân trên giá trị.", "If the place is hard to find but <b>counting how many are ≤ v</b> is easy, binary search the value."], { k: -1, v: answer, fi: 1 });
    return { answer, steps, M: sm ? M : [], S: sm ? S : [], n, sm, L: M[0][0], H: M[n - 1][n - 1], as: num(answer), answer };
  },

  draw(st, g, { M, S, n, sm, L, H, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const c = Math.min(50, (W - 20) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 6, X = (j) => x0 + (j + 0.5) * c, Y = (i) => y0 + (i + 0.5) * c, t = S[st.k]; M.forEach((w, i) => w.forEach((v, j) => { const le = st.v != null && v <= st.v, eq = st.fi && v === answer, bd = st.bad && st.bad[0] === i && st.bad[1] === j; g.box("m" + i + "_" + j, X(j), Y(i), c - 5, c - 5, { t: mi(v), size: Math.max(12, Math.min(18, c * 0.38)), bold: true, r: 6, c: bd ? "red" : eq ? "g2" : le ? "g0" : "soft", fill: eq || bd ? "solid" : le ? "tint" : "pane" }); })); if (t) { const p = t.p; for (let q = 1; q < p.length; q++) g.line("st" + q, X(p[q - 1][1]) + c * 0.33, Y(p[q - 1][0]) + c * 0.33, X(p[q][1]) + c * 0.33, Y(p[q][0]) + c * 0.33, { c: "g1", w: 2.6, layer: 2 }); p.forEach((z, q) => g.box("sd" + q, X(z[1]) + c * 0.33, Y(z[0]) + c * 0.33, 8, 8, { t: "", r: 4, c: "g1", fill: "solid", layer: 2 })); } y = y0 + n * c + 14; const x1 = 30, x2 = W - 30, V = (v) => (H === L ? W / 2 : x1 + ((v - L) / (H - L)) * (x2 - x1)); if (st.rg) { const yy = y + 22; g.line("ax", x1, yy, x2, yy, { c: "line", w: 5 }); g.line("rg", V(st.rg[0]), yy, Math.max(V(st.rg[1]), V(st.rg[0]) + 0.1), yy, { c: "g2", w: 7 }); g.box("ra", V(st.rg[0]), yy, 12, 12, { t: "", r: 6, c: "g2", fill: "solid" }); g.box("rb", V(st.rg[1]), yy, 12, 12, { t: "", r: 6, c: "g2", fill: "solid" }); const one = st.rg[0] === st.rg[1], close = V(st.rg[1]) - V(st.rg[0]) < 34; if (one) g.text("ta", V(st.rg[0]), yy + 20, mi(st.rg[0]), { size: 14, bold: true, c: "g2" }); else { g.text("ta", V(st.rg[0]) - (close ? 10 : 0), yy + 20, mi(st.rg[0]), { size: 14, bold: true, c: "g2" }); g.text("tb", V(st.rg[1]) + (close ? 10 : 0), yy + 20, mi(st.rg[1]), { size: 14, bold: true, c: "g2" }); } if (t) { g.text("tv", V(t.v), yy - 15, "▼", { size: 12, c: "g1" }); g.text("tw", V(t.v) - 13, yy - 17, "v", { size: 14, bold: true, c: "g1" }); } } y += 52; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
