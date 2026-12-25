const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3529, Count Cells in Overlapping Horizontal and Vertical Substrings. Reading by rows and reading by columns are just two ways to flatten the grid into a string. Find the pattern in each string, mark what it covers, and count the cells marked twice. Viewers play, pause, step or scrub, switch language, change speed and try random letter grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["a", "b", "a", "c", "a"], ["b", "a", "c", "b", "a"], ["a", "c", "a", "b", "a"], ["b", "a", "b", "a", "c"]], "aba"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["a", "a", "c", "c"], ["b", "b", "b", "c"], ["a", "a", "b", "a"], ["c", "a", "a", "c"], ["a", "a", "b", "a"]], "abaca"] },
    ex1: { name: ["Phủ kín", "All covered"], input: [[["x", "y", "x"], ["y", "x", "y"], ["x", "y", "x"]], "xyx"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4); return [arr(r(2, 4), () => arr(n, () => "aab"[r(0, 2)])), ["ab", "aa", "aba", "ba", "aab"][r(0, 4)]];
  },
  code: [
    ["chuỗi ngang = nối các hàng,   chuỗi dọc = nối các cột", "row string = rows joined,   column string = columns joined"],
    ["với mỗi chuỗi:", "for each string:"],
    ["    tìm mọi chỗ khớp mẫu bằng KMP", "    find every match of the pattern with KMP"],
    ["    mỗi chỗ khớp:   +1 ở đầu,   −1 ngay sau cuối", "    for each match:   +1 at its start,   −1 right after its end"],
    ["    cộng dồn:   tổng dương nghĩa là được phủ", "    running sum:   positive means covered"],
    ["đếm ô (r, c) được phủ ở cả r · n + c và c · m + r", "count cells (r, c) covered at both r · n + c and c · m + r"],
  ],

  record([A, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, L = m * n, p = P.length, S = [A.map((q) => q.join("")).join(""), Array.from({ length: n }, (_, c) => A.map((q) => q[c]).join("")).join("")], F = Array(p).fill(0); for (let i = 1, k = 0; i < p; i++) { while (k && P[i] !== P[k]) k = F[k - 1]; if (P[i] === P[k]) k++; F[i] = k; }
    const M = S.map((s) => { const o = []; let k = 0; for (let i = 0; i < L; i++) { while (k && s[i] !== P[k]) k = F[k - 1]; if (s[i] === P[k]) k++; if (k === p) { o.push(i - p + 1); k = F[k - 1]; } } return o; }), CV = M.map((o) => { const d = Array(L + 1).fill(0); o.forEach((i) => { d[i]++; d[i + p]--; }); let q = 0; return d.slice(0, L).map((v) => (q += v) > 0); }); let answer = 0; for (let a = 0; a < m; a++) for (let c = 0; c < n; c++) if (CV[0][a * n + c] && CV[1][c * m + a]) answer++; const all = [M[0].length, M[1].length], cnt = CV.map((v) => v.filter((q) => q).length);
    push(0, [`Tìm mẫu “${P}” theo hai cách đọc`, `Find “${P}” in two reading orders`], ["Đọc <b>theo hàng</b> thì hết hàng đọc tiếp hàng dưới. Đọc <b>theo cột</b> thì hết cột sang cột bên phải.", "<b>By rows</b>, reading goes on into the next row. <b>By columns</b>, into the next column."], { a: [0, 0] });
    push(0, [`${num(answer)} ô được phủ theo cả hai cách`, `${numE(answer)} cell${es(answer)} covered both ways`], ["Xanh dương: theo hàng. Cam: theo cột. <b>Xanh lá: cả hai</b>.", "Blue: by rows. Orange: by columns. <b>Green: both</b>."], { a: all });
    push(1, ["So mẫu ở từng vị trí?", "Compare the pattern at every position?"], ["Lưới và mẫu cùng dài thì tới khoảng <b>2,5 tỉ</b> phép so.", "With a long grid and a long pattern that is up to about <b>2.5 billion</b> comparisons."], { a: [0, 0] });
    push(1, ["Tô từng ô của mỗi chỗ khớp?", "Paint every cell of every match?"], ["Các chỗ khớp có thể <b>chồng lên nhau</b> rất dày, tô lại nhiều lần cũng chậm như vậy.", "Matches may <b>overlap</b> heavily, and repainting them is just as slow."], { a: [0, 0] });
    [0, 1].forEach((d) => { const base = (i) => (d ? [all[0], i] : [i, 0]); push(2, d ? ["Trải lưới theo cột", "Flatten by columns"] : ["Trải lưới theo hàng", "Flatten by rows"], d ? [`Ô (r, c) nằm ở vị trí <b>c · ${m} + r</b>.`, `Cell (r, c) sits at position <b>c · ${m} + r</b>.`] : [`Ô (r, c) nằm ở vị trí <b>r · ${n} + c</b>.`, `Cell (r, c) sits at position <b>r · ${n} + c</b>.`], { d, a: base(0), lines: [0, 1] }); if (!M[d].length) push(2, ["Không khớp chỗ nào", "No match"], ["Vậy không ô nào được phủ theo cách đọc này.", "So this reading covers no cell."], { d, a: base(0), lines: [2] }); M[d].slice(0, 6).forEach((i, k) => push(2, [`Khớp ở vị trí ${i} tới ${i + p - 1}`, `Match at positions ${i} to ${i + p - 1}`], k && i < M[d][k - 1] + p ? ["<b>Chồng</b> lên chỗ khớp trước. KMP vẫn tìm ra vì không bỏ phần đã khớp.", "It <b>overlaps</b> the previous match. KMP still finds it, keeping the matched part."] : (d ? Math.floor(i / m) !== Math.floor((i + p - 1) / m) : Math.floor(i / n) !== Math.floor((i + p - 1) / n)) ? [`Chỗ khớp này <b>vắt sang ${d ? "cột" : "hàng"} kế tiếp</b>, vẫn hợp lệ.`, `This match <b>wraps into the next ${d ? "column" : "row"}</b>, which is allowed.`] : [`Ghi +1 ở ${i} và −1 ở ${i + p}.`, `Write +1 at ${i} and −1 at ${i + p}.`], { d, a: base(k + 1), cur: i, lines: [2, 3] })); if (M[d].length > 6) push(2, ["Các chỗ khớp còn lại", "The remaining matches"], [`Tất cả <b>${num(M[d].length)}</b> chỗ khớp.`, `<b>${numE(M[d].length)}</b> matches in all.`], { d, a: base(M[d].length), lines: [2, 3] }); push(2, [`Theo ${d ? "cột" : "hàng"} phủ ${num(cnt[d])} ô`, `By ${d ? "columns" : "rows"}: ${numE(cnt[d])} cell${es(cnt[d])} covered`], ["Cộng dồn các +1 và −1, chỗ nào tổng dương là <b>được phủ</b>.", "Add up the +1 and −1 marks; a positive sum means <b>covered</b>."], { d, a: base(M[d].length), lines: [4] }); });
    push(2, ["Đếm ô được phủ cả hai cách", "Count cells covered both ways"], ["Đổi (r, c) ra hai vị trí rồi kiểm tra <b>cả hai</b>.", "Turn (r, c) into its two positions and check <b>both</b>."], { a: all, lines: [5] });
    end([`Có <b>${num(answer)}</b> ô.`, `<b>${numE(answer)}</b> cell${es(answer)}.`], ["Hai lần so khớp KMP: <b>O(m · n + độ dài mẫu)</b>.", "Two KMP passes: <b>O(m · n + pattern length)</b>."], ["Đường đọc trong lưới có <b>thứ tự cố định</b>? Trải ra thành chuỗi.", "A reading path with a <b>fixed order</b> in a grid? Flatten it into a string."], { a: all, lines: [5] });
    return { answer, steps, A, S, M, m, n, p };
  },

  draw(st, g, { A, S, M, m, n, p, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (m * n > 25) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const cov = (d, i) => M[d].slice(0, st.a[d]).some((q) => q <= i && i < q + p), c = Math.min(46, (W - 30) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 4, pos = (d, a, b) => (d ? b * m + a : a * n + b), hit = (i) => st.cur != null && i >= st.cur && i < st.cur + p; for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) { const h = cov(0, a * n + b), v = cov(1, b * m + a), on = st.d != null && hit(pos(st.d, a, b)); g.box(`c${a}_${b}`, x0 + (b + .5) * c, y0 + (a + .5) * c, c - 5, c - 5, { t: A[a][b], size: 18, bold: true, r: 7, ...look((h && v ? "g2" : h ? "g0" : v ? "g1" : "") + (on ? "!" : "")) }); } y = y0 + m * c + 6;
    if (st.d != null) { note("s", st.d ? ["đọc theo cột:", "read by columns:"] : ["đọc theo hàng:", "read by rows:"], { size: 13 }); const s = [...S[st.d]]; cells("t", s, (v, i) => (cov(st.d, i) ? (st.d ? "g1" : "g0") : "") + (hit(i) ? "!" : ""), { max: 26, h: 26, size: 13 }); } else note("n", ["xanh dương: hàng, cam: cột, xanh lá: cả hai", "blue: rows, orange: columns, green: both"], { size: 13 }); }
    if (st.done) ans([`${answer} ô`, `${answer} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
