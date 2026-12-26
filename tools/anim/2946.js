const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2946, Matrix Similarity After Cyclic Shifts. A row that looks the same after k cyclic shifts must repeat with period k, so compare every cell with the one k places further along instead of shifting. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 2 to 3 rows and 2 to 5 columns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 1, 2], [5, 5, 5, 5], [6, 3, 3, 6]], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 1, 2], [5, 5, 5, 5], [6, 3, 6, 3]], 2] },
    ex1: { name: ["Xoay trọn vòng", "Full turns"], input: [[[1, 2, 3], [4, 5, 6]], 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5), k = r(1, 12), d = k % n, good = Math.random() < .5; return [arr(r(2, 3), () => { const w = arr(n, () => r(1, 9)); if (good || r(0, 1)) for (let j = 0; j < n; j++) { let q = j, m = j; do { q = (q + d) % n; m = Math.min(m, q); } while (q !== j); w[j] = w[m]; } return w; }), k];
  },
  code: [
    "n = len(mat[0])",
    "k %= n",
    "for row in mat:",
    "    for j in range(n):",
    "        if row[j] != row[(j + k) % n]:",
    "            return False",
    "return True",
  ],

  record([M, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, k = K % n, S = []; let answer = true; for (let i = 0; i < m && answer; i++) { const bad = M[i].map((_, j) => j).filter((j) => M[i][j] !== M[i][(j + k) % n]); if (bad.length) answer = false; S.push({ i, bad }); }
    const T = M.map((w, i) => { const c = [...w]; for (let t = 0; t < K; t++) i % 2 ? c.unshift(c.pop()) : c.push(c.shift()); return c; }); if (T.every((w, i) => w.every((v, j) => v === M[i][j])) !== answer) throw new Error("period check differs from shifting");
    const diff = T.flatMap((w, i) => w.filter((v, j) => v !== M[i][j])).length;
    push(0, [`Xoay mỗi hàng ${num(K)} lần, có như cũ không?`, `Shift each row ${numE(K)} time${es(K)}: is it unchanged?`], ["Hàng chẵn (0, 2, …) xoay sang <b>trái</b>, hàng lẻ xoay sang <b>phải</b>. Số rơi khỏi mép thì quay về đầu kia.", "Even rows (0, 2, …) shift <b>left</b>, odd rows shift <b>right</b>. A number leaving one edge comes back at the other."], { M });
    push(0, answer ? ["Sau khi xoay: vẫn y như cũ, true", "After the shifts: unchanged, true"] : [`Sau khi xoay: ${num(diff)} ô khác đi, false`, `After the shifts: ${numE(diff)} cell${es(diff)} changed, false`], answer ? ["Mọi ô đều có lại đúng số ban đầu.", "Every cell holds its first number again."] : ["Ô đỏ là chỗ số mới <b>khác</b> số ban đầu.", "Red cells hold a number <b>different</b> from the first one."], { M: T, cmp: 1 });
    push(1, [`Xoay thật ${num(K)} lần?`, `Really shift ${numE(K)} time${es(K)}?`], [`${num(K)} lần × ${num(m * n)} ô = <b>${num(K * m * n)}</b> lần ghi số, chỉ để rồi so lại với ban đầu.`, `${numE(K)} time${es(K)} × ${numE(m * n)} cells = <b>${numE(K * m * n)}</b> writes, only to compare with the start again.`], { M });
    push(1, ["Không đổi nghĩa là lặp lại", "Unchanged means repeating"], ["Xoay k bước thì mỗi ô nhận số của <b>ô cách nó k chỗ</b>. Muốn không đổi, hai ô đó phải bằng nhau. Xoay trái hay phải cũng ra <b>cùng những cặp ô ấy</b>.", "After k steps each cell gets the number <b>k places away</b>. To stay unchanged the two must be equal. Left or right, they are <b>the same pairs of cells</b>."], { M });
    push(2, !k ? [`${num(K)} % ${num(n)} = 0: khỏi phải xoay`, `${numE(K)} % ${numE(n)} = 0: nothing left to shift`] : [`${num(K)} % ${num(n)} = ${num(k)}: chỉ cần xoay ${num(k)}`, `${numE(K)} % ${numE(n)} = ${numE(k)}: only ${numE(k)} step${es(k)} matter${k === 1 ? "s" : ""}`], [`Xoay đủ ${num(n)} bước là về chỗ cũ, nên bỏ hết các vòng trọn.`, `${numE(n)} steps bring a row back to the start, so full turns are dropped.`], { M, lines: [0, 1] });
    S.forEach(({ i, bad }) => { const j = bad[0], q = (j + k) % n; push(2, bad.length ? [`Hàng ${i}: ${M[i][j]} ≠ ${M[i][q]}, dừng`, `Row ${i}: ${M[i][j]} ≠ ${M[i][q]}, stop`] : [`Hàng ${i}: mọi cặp đều bằng nhau`, `Row ${i}: every pair is equal`], bad.length ? [`Cột ${j} và cột ${q} cách nhau ${num(k)} chỗ mà khác số. Hàng này sẽ đổi, trả về <b>false</b>.`, `Columns ${j} and ${q} are ${numE(k)} place${es(k)} apart but differ. This row will change, so return <b>false</b>.`] : k ? [`Mỗi ô bằng ô cách nó ${num(k)} chỗ, nên xoay xong hàng vẫn như cũ.`, `Each cell equals the one ${numE(k)} place${es(k)} further, so the shift changes nothing.`] : ["Không phải xoay bước nào, mỗi ô so với chính nó.", "There is nothing to shift, each cell meets itself."], { M, i, bad, lines: bad.length ? [2, 3, 4, 5] : [2, 3, 4] }); });
    end(answer ? ["Mọi hàng đều lặp theo chu kỳ: <b>true</b>.", "Every row repeats: <b>true</b>."] : [`Hàng ${S.at(-1).i} bị đổi: <b>false</b>.`, `Row ${S.at(-1).i} changes: <b>false</b>.`], [`Mỗi ô so một lần: <b>O(m × n)</b>, ở đây nhiều nhất ${num(m * n)} phép so, dù k lớn bao nhiêu.`, `One comparison per cell: <b>O(m × n)</b>, here at most ${numE(m * n)}, however large k is.`], ["Trước khi mô phỏng, hãy hỏi: “giống ban đầu” nghĩa là <b>tính chất gì</b> của dữ liệu? Ở đây là <b>lặp với chu kỳ k</b>.", "Before simulating, ask which <b>property</b> “same as the start” stands for. Here it is <b>repeating with period k</b>."], { M: T, cmp: 1, lines: [answer ? 6 : 5] });
    return { answer, steps, M0: M, n, k };
  },

  draw(st, g, { M0, n, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const i = st.i ?? -1;
    table("m", st.M, (v, a, b) => (st.cmp ? (v === M0[a][b] ? "g2" : "red#") : a === i ? "g1!" : a < i ? "g2" : "g0"), { max: 52, h: 38, side: st.M.map((_, a) => (a % 2 ? "→" : "←")) });
    if (i >= 0) { y += 8; note("p", [`trên: hàng ${i}   dưới: ô cách ${k} chỗ`, `top: row ${i}   below: the cell ${k} further`], { size: 13.5, c: "soft" });
    const a = cells("a", M0[i], (v, j) => (st.bad.includes(j) ? "red" : "g1"), { max: 52, h: 34, idx: false });
    cells("b", M0[i].map((_, j) => M0[i][(j + k) % n]), (v, j) => (st.bad.includes(j) ? "red#" : "g2#"), { max: 52, h: 34, idx: false }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
