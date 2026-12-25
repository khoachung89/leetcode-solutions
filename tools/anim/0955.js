const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 955, Delete Columns to Make Sorted II. Two neighbouring rows are settled for good by the first kept column where they differ. A column has to go only if it puts an unsettled pair in the wrong order. Viewers play, pause, step or scrub, switch language, change speed and try random small blocks of letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["acad", "abbc", "baab", "baca"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ca", "bb", "ac"]] },
    ex1: { name: ["Phải xóa hết", "All must go"], input: [["zyx", "wvu", "tsr"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 6); return [arr(r(1, 6), () => arr(m, () => "abc"[r(0, 2)]).join(""))];
  },
  code: [
    ["mọi cặp hàng kề nhau:     chưa phân định", "every pair of neighbouring rows:     not settled"],
    ["với mỗi cột từ trái sang:", "for each column from the left:"],
    ["    có cặp chưa phân định mà chữ trên > chữ dưới:     xóa cột", "    an unsettled pair has upper letter > lower letter:     delete the column"],
    ["    không thì giữ cột,     cặp nào có chữ trên < chữ dưới:     đã phân định", "    else keep it,     and pairs with upper < lower:     are settled"],
    ["trả về số cột đã xóa", "return the number of deleted columns"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = A[0].length, s = Array(Math.max(0, n - 1)).fill(false), S = [], D = []; for (let c = 0; c < m; c++) { const bad = [], nw = [], ig = []; for (let i = 0; i + 1 < n; i++) { const a = A[i][c], b = A[i + 1][c]; if (a > b) (s[i] ? ig : bad).push(i); else if (a < b && !s[i]) nw.push(i); } const p = [...s]; if (bad.length) D.push(c); else nw.forEach((i) => { s[i] = true; }); S.push({ c, bad, nw, ig, s: [...s], d: [...D], p }); } const answer = D.length, sm = n <= 8 && m <= 9, ow = [...Array(m).keys()].filter((c) => A.some((w, i) => i && A[i - 1][c] > w[c])), fin = A.map((w) => [...w].filter((_, c) => !D.includes(c)).join("")), z = Array(Math.max(0, n - 1)).fill(false);
    push(0, ["Xóa cột để các hàng xếp đúng thứ tự", "Delete columns so the rows are in order"], ["Xóa một cột là xóa chữ đó ở <b>mọi hàng</b>. Xóa ít cột nhất để đọc từ trên xuống, các hàng theo thứ tự từ điển.", "Deleting a column removes that letter from <b>every row</b>. Delete as few as possible so the rows read in dictionary order."], { k: 0, d: [] });
    push(0, [`Xóa ít nhất ${num(answer)} cột`, `Delete at least ${numE(answer)} column${es(answer)}`], [sm ? (fin[0] ? `Còn lại: ${fin.join(", ")}.` : "Không còn cột nào.") : "Xem các bước sau.", sm ? (fin[0] ? `What remains: ${fin.join(", ")}.` : "No column remains.") : "See the next steps."], { k: m, d: D });
    push(1, ["Xóa mọi cột không xếp đúng thứ tự?", "Delete every column out of order?"], ow.length > answer ? [`Vậy là xóa ${num(ow.length)} cột, <b>quá nhiều</b>. Hai hàng đã hơn kém nhau ở cột trước thì cột sau không quan trọng nữa.`, `That deletes ${numE(ow.length)}, <b>too many</b>. Once two rows differ in an earlier column, later ones do not matter for them.`] : [`Lần này cũng ra ${num(ow.length)}. Nhưng hai hàng đã hơn kém nhau ở cột trước thì cột sau không quan trọng nữa, nên thường xóa thừa.`, `It gives ${numE(ow.length)} here too. But once two rows differ earlier, later columns do not matter for them, so it often deletes too many.`], { k: m, d: ow, wr: 1 });
    push(2, ["Nhớ cặp hàng nào đã phân định", "Remember which pairs are settled"], ["Đi từ trái sang. Cột đầu tiên được giữ mà hàng trên <b>nhỏ hơn</b> hàng dưới sẽ phân định cặp đó <b>mãi mãi</b> (dấu ✓).", "Go from the left. The first kept column where the upper row is <b>smaller</b> settles that pair <b>for good</b> (a ✓)."], { k: 0, d: [], s: z, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.bad.length ? [`Cột ${t.c + 1}: xóa`, `Column ${t.c + 1}: delete`] : [`Cột ${t.c + 1}: giữ`, `Column ${t.c + 1}: keep`], t.bad.length ? [`Hàng ${t.bad[0] + 1} và ${t.bad[0] + 2} chưa phân định mà <b>${A[t.bad[0]][t.c]} > ${A[t.bad[0] + 1][t.c]}</b>. Giữ lại là sai ngay.`, `Rows ${t.bad[0] + 1} and ${t.bad[0] + 2} are not settled and <b>${A[t.bad[0]][t.c]} > ${A[t.bad[0] + 1][t.c]}</b>. Keeping it breaks the order.`] : [`${t.ig.length ? `Có chỗ ${A[t.ig[0]][t.c]} > ${A[t.ig[0] + 1][t.c]} nhưng cặp đó <b>đã phân định</b>. ` : "Không cặp nào bị ngược. "}${t.nw.length ? `Phân định thêm ${t.nw.length} cặp.` : "Không phân định thêm cặp nào."}`, `${t.ig.length ? `There is ${A[t.ig[0]][t.c]} > ${A[t.ig[0] + 1][t.c]}, but that pair is <b>already settled</b>. ` : "No pair is out of order. "}${t.nw.length ? `${t.nw.length} more pair${es(t.nw.length)} settled.` : "Nothing new is settled."}`], { k: t.c + 1, u: t.c, d: t.d, s: t.s, bad: t.bad, nw: t.bad.length ? [] : t.nw, lines: t.bad.length ? [1, 2] : [1, 3] })); else push(2, ["Xét từng cột từ trái sang", "Take the columns from the left"], [`${num(m)} cột.`, `${numE(m)} columns.`], { k: 0, d: [], lines: [1, 2, 3] });
    end([`Xóa ít nhất <b>${num(answer)}</b> cột.`, `Delete at least <b>${numE(answer)}</b> column${es(answer)}.`], ["Nhìn mỗi ô một lần: <b>O(n · m)</b>.", "Each letter is seen once: <b>O(n · m)</b>."], ["Giữ được thì cứ giữ: giữ một cột <b>không bao giờ gây hại</b>, chỉ phân định thêm.", "Keep whenever you can: a kept column <b>never hurts</b>, it only settles more."], { k: m, d: D });
    return { answer, steps, A: sm ? A : [], n, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, m, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(khối chữ quá lớn để vẽ)", "(block too large to draw)"]); else { const u = Math.min(44, (W - 70) / m), h = 36, x0 = W / 2 - (m * u) / 2 - 8, X = (c) => x0 + (c + 0.5) * u, y0 = y + 38, Y = (i) => y0 + i * h; for (let c = 0; c < m; c++) { const dl = st.d.includes(c), kp = !dl && c < st.k; g.text("h" + c, X(c), y + 10, dl ? "✗" : kp ? "✓" : String(c + 1), { size: dl || kp ? 15 : 12.5, bold: dl || kp, c: dl ? "red" : kp ? "g2" : "soft" }); if (st.u === c) g.box("cu", X(c), y0 + ((n - 1) * h) / 2, u - 1, n * h + 2, { r: 8, c: dl ? "red" : "g2", fill: "none", layer: 0, on: true }); } A.forEach((w, i) => [...w].forEach((ch, c) => { const dl = st.d.includes(c), kp = !dl && c < st.k, bb = st.u === c && st.bad && (st.bad.includes(i) || st.bad.includes(i - 1)), nn = st.u === c && st.nw && (st.nw.includes(i) || st.nw.includes(i - 1)); g.box("c" + i + "_" + c, X(c), Y(i), u - 7, h - 7, { t: ch, size: 16, bold: true, r: 6, c: bb ? "red" : dl ? "line" : nn ? "g2" : kp ? "g2" : "soft", ink: dl && !bb ? "soft" : undefined, fill: bb || nn ? "tint" : kp ? "tint" : "pane", dash: dl, on: bb || nn }); })); if (st.s) st.s.forEach((v, i) => { const xr = x0 + m * u + 10, ym = (Y(i) + Y(i + 1)) / 2, b = st.bad && st.bad.includes(i); g.line("b" + i, xr, Y(i) + 5, xr, Y(i + 1) - 5, { c: v ? "g2" : b ? "red" : "line", w: 3 }); g.text("m" + i, xr + 13, ym, v ? "✓" : b ? "✗" : "?", { size: 15, bold: true, c: v ? "g2" : b ? "red" : "soft" }); }); y = Y(n - 1) + h / 2 + 8; }
    if (st.done) ans([`xóa ${out} cột`, `delete ${outE} column${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
