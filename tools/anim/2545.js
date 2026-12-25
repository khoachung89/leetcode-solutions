const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2545, Sort the Students by Their Kth Score. Rows move as whole blocks, and a single number decides where each goes: the one in column k. Sort by that key. Here the rows slide into place, the largest key first. Viewers play, pause, step or scrub, switch language, change speed and try random small score tables with distinct numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[12, 5, 30], [8, 41, 7], [25, 16, 3], [2, 33, 19]], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[10, 6, 9, 1], [7, 5, 11, 2], [4, 8, 3, 15]], 2] },
    ex1: { name: ["Đã đúng thứ tự", "Already in order"], input: [[[1, 9], [2, 8], [3, 7]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 5), P = arr(m * n, () => 0).map((_, i) => 2 * i + 1); for (let i = P.length - 1; i > 0; i--) { const j = r(0, i); [P[i], P[j]] = [P[j], P[i]]; } return [arr(m, () => 0).map((_, i) => P.slice(i * n, i * n + n)), r(0, n - 1)];
  },
  code: [
    ["khoá của một hàng = điểm ở cột k", "key of a row = its score in column k"],
    ["sắp các hàng theo khoá,     giảm dần          (cả hàng đi cùng nhau)", "sort the rows by key,     decreasing          (whole rows move)"],
    ["trả về các hàng", "return the rows"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, od = A.map((_, i) => i).sort((a, b) => A[b][k] - A[a][k]), answer = od.map((i) => [...A[i]]), sm = m <= 6 && n <= 6 && A.every((q) => q.every((v) => v < 1000)), P0 = A.map((_, i) => i), T = []; if (sm) { let cur = [...P0]; od.forEach((i, z) => { const f = cur.indexOf(i); cur = [...cur.slice(0, z), i, ...cur.slice(z).filter((q) => q !== i)]; T.push({ i, z, f, L: [...cur] }); }); }
    push(0, [`Xếp học sinh theo kỳ thi ${num(k)}`, `Rank students by exam ${numE(k)}`], [`Mỗi hàng là điểm của một học sinh. Sắp các hàng để điểm ở <b>cột ${num(k)}</b> giảm dần.`, `Each row is one student. Order the rows so that <b>column ${numE(k)}</b> goes down.`], { L: P0 });
    push(0, ["Kết quả", "The result"], ["Từng hàng vẫn <b>còn nguyên</b>, chỉ đổi chỗ.", "Every row stays <b>intact</b>; only its place changes."], { L: od, all: true });
    push(1, ["Chỉ sắp riêng cột đó?", "Sort just that column?"], ["Vậy thì điểm của người này <b>lẫn sang người khác</b>.", "Then one student's score would <b>end up with another</b>."], { L: P0, col: true });
    push(2, ["Một con số quyết định", "One number decides"], [`Khoá của mỗi hàng là số ở <b>cột ${num(k)}</b>. Các khoá đều khác nhau nên không có hoà.`, `The key of a row is its number in <b>column ${numE(k)}</b>. All keys differ, so there are no ties.`], { L: P0, key: true, z: -1, lines: [0] });
    T.forEach((t) => push(2, [`Khoá ${num(A[t.i][k])} lên hàng ${t.z}`, `Key ${numE(A[t.i][k])} goes to row ${t.z}`], t.f === t.z ? ["Đang ở đúng chỗ.", "It is already in place."] : [`Là khoá lớn nhất còn lại, <b>cả hàng</b> chuyển từ chỗ ${t.f} lên.`, `The largest key left; <b>the whole row</b> moves up from place ${t.f}.`], { L: t.L, key: true, z: t.z, cur: t.i, lines: [1] })); if (!T.length) push(2, ["Sắp theo khoá", "Sort by key"], ["Dùng hàm sắp xếp có sẵn với khoá này.", "Use the built-in sort with this key."], { lines: [1] });
    end([`Đã sắp <b>${num(m)}</b> hàng.`, `<b>${numE(m)}</b> row${es(m)} sorted.`], ["m hàng, mỗi lần so chỉ đọc một ô: <b>O(m log m)</b>.", "m rows, one cell read per comparison: <b>O(m log m)</b>."], ["Sắp cả khối dữ liệu? Hỏi ngay: <b>khoá là gì, chiều nào</b>.", "Sorting whole records? Ask first: <b>which key, which direction</b>."], { L: od, all: true, lines: [2] });
    return { answer, steps, A, k0: k, m, n, sm };
  },

  draw(st, g, { A, k0, m, n, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const cw = Math.min(46, (W - 70) / n), x0 = W / 2 - cw * n / 2 + 12, X = (j) => x0 + cw * (j + 0.5), h = 38, top = y + 22; for (let j = 0; j < n; j++) g.text("h" + j, X(j), top - 12, String(j), { size: 12.5, c: j === k0 ? "g1" : "soft", bold: j === k0 }); g.box("kc", X(k0), top + h * m / 2, cw + 1, h * m + 2, { c: "g1", fill: "tint", r: 6, layer: 0 }); st.L.forEach((o, p) => { const yy = top + h * (p + 0.5), dn = st.all || (st.z != null && p <= st.z); A[o].forEach((v, j) => g.box(`r${o}_${j}`, X(j), yy, cw - 6, 31, { t: String(v), size: 14.5, bold: true, r: 6, c: j === k0 ? (st.col ? "red" : "g1") : dn ? "g2" : "g0", fill: j === k0 || dn ? "tint" : "pane", on: o === st.cur || (st.col && j === k0) })); g.text("n" + o, x0 - 9, yy, g.t([`HS ${o}`, `St ${o}`]), { size: 12, c: "soft", a: "end" }); }); y = top + h * m + 8; }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
