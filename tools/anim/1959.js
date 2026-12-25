const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1959, Minimum Total Space Wasted With K Resizing Operations. Resizing k times cuts the timeline into at most k + 1 blocks, and each block is best served by its own maximum. The least waste is then a table over the end of the last block and the number of blocks. Viewers play, pause, step or scrub, switch language, change speed and try random needs over time and values of k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 2, 6, 5, 11, 4], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 20, 15, 30, 20], 2] },
    ex1: { name: ["Không được đổi", "No resizing"], input: [[4, 1, 3, 2], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7); return [arr(n, () => r(1, 12)), r(0, Math.min(3, n - 1))];
  },
  code: [
    ["tốt[i][s] = lãng phí ít nhất cho i thời điểm đầu, dùng s khối", "best[i][s] = least waste for the first i moments with s blocks"],
    ["tốt[0][0] = 0,     còn lại = ∞", "best[0][0] = 0,     the rest = ∞"],
    ["với mỗi i,     khối cuối bắt đầu từ l = i − 1 lùi về 0:", "for each i,     last block starting at l = i − 1 down to 0:"],
    ["    phí = lớn nhất × (i − l) − tổng          (của khối l…i−1)", "    waste = max × (i − l) − sum          (of block l…i−1)"],
    ["    tốt[i][s] = nhỏ hơn giữa nó và tốt[l][s − 1] + phí", "    best[i][s] = min(itself, best[l][s − 1] + waste)"],
    ["trả về nhỏ nhất trong tốt[n][1 … k + 1]", "return the smallest of best[n][1 … k + 1]"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, K = k + 1, cost = (l, i) => { let m = 0, t = 0; for (let x = l; x < i; x++) { m = Math.max(m, A[x]); t += A[x]; } return m * (i - l) - t; };
    const D = Array.from({ length: K + 1 }, () => Array(n + 1).fill(Infinity)), F = Array.from({ length: K + 1 }, () => Array(n + 1).fill(-1)); D[0][0] = 0; for (let i = 1; i <= n; i++) { let m = 0, t = 0; for (let l = i - 1; l >= 0; l--) { m = Math.max(m, A[l]); t += A[l]; const c = m * (i - l) - t; for (let s = 1; s <= K; s++) if (D[s - 1][l] + c < D[s][i]) { D[s][i] = D[s - 1][l] + c; F[s][i] = l; } } }
    let bs = 1; for (let s = 1; s <= K; s++) if (D[s][n] < D[bs][n]) bs = s; const answer = D[bs][n], cuts = (s, i) => { const o = []; while (s > 0) { o.unshift([F[s][i], i]); i = F[s][i]; s--; } return o; }, best = cuts(bs, n), sm = n <= 8 && K <= 5 && Math.max(...A) <= 99, tot = (B) => B.reduce((x, [l, i]) => x + cost(l, i), 0);
    const df = A.slice(1).map((v, i) => [Math.abs(v - A[i]), i + 1]).sort((x, y) => y[0] - x[0]).slice(0, k).map((x) => x[1]).sort((x, y) => x - y), gb = []; { let p = 0; for (const c of [...df, n]) { gb.push([p, c]); p = c; } } const gw = tot(gb), tb = (row) => D.slice(1).map((R, s) => R.slice(1).map((v, i) => (s + 1 > row ? "" : v === Infinity ? "–" : v)));
    push(0, ["Chỗ chứa đủ mà ít thừa nhất", "Enough room with the least to spare"], [`Mỗi thời điểm cần chứa ngần ấy phần tử. Được đổi dung lượng nhiều nhất <b>${num(k)}</b> lần. Tổng chỗ trống ít nhất là bao nhiêu?`, `Each moment needs that much room. We may change the capacity at most <b>${numE(k)}</b> time${es(k)}. What is the least total empty space?`], {});
    push(0, [`Lãng phí ít nhất: ${num(answer)}`, `The least waste: ${numE(answer)}`], [`Chia thành ${num(best.length)} khối, mỗi khối một dung lượng.`, `Cut into ${numE(best.length)} block${es(best.length)}, each with one capacity.`], { B: best });
    push(1, ["Đổi ở chỗ nhảy mạnh nhất?", "Resize at the biggest jumps?"], !k ? ["Ở đây không được đổi lần nào, đành lấy số lớn nhất từ đầu.", "No resizing here, so we must take the maximum from the start."] : gw > answer ? [`Lãng phí <b>${num(gw)}</b>, trong khi ít nhất là ${num(answer)}. Một khối dài mà chênh nhỏ <b>cũng tốn nhiều</b>.`, `That wastes <b>${numE(gw)}</b>, while ${numE(answer)} is possible. A long block with small gaps <b>also costs a lot</b>.`] : [`Ở đây may mà đúng (${num(gw)}), nhưng khối dài với chênh lệch nhỏ <b>cũng có thể tốn nhiều</b>.`, `Lucky here (${numE(gw)}), but a long block with small gaps <b>can also cost a lot</b>.`], { B: gb, bad: gw > answer });
    push(2, ["Đổi k lần là cắt thành k + 1 khối", "k resizes cut into k + 1 blocks"], ["Trong một khối, dung lượng tốt nhất là <b>số lớn nhất của khối</b>. Nhỏ hơn thì thiếu, lớn hơn thì chỉ thừa thêm.", "Within a block the best capacity is <b>the block’s maximum</b>. Less is too small, more is only waste."], { B: best, lines: [0, 3] });
    if (sm) { push(2, ["Hàng 1: chỉ một khối", "Row 1: a single block"], [`Ô thứ i là lãng phí khi <b>một khối</b> phủ hết i thời điểm đầu.`, "Cell i is the waste when <b>one block</b> covers the first i moments."], { T: tb(1), row: 0, B: [[0, n]], lines: [1, 2, 3] });
    for (let s = 2; s <= K; s++) { const i = n, L = []; for (let l = s - 1; l < i; l++) L.push([l, D[s - 1][l] + cost(l, i)]); const l = F[s][i]; push(2, [`Hàng ${s}: thử khối cuối cho đủ i = ${i}`, `Row ${s}: try last blocks for i = ${i}`], [`Tốt nhất: ${D[s - 1][l]} cho ${l} thời điểm đầu, cộng khối cuối phí ${cost(l, i)}, được <b>${D[s][i]}</b>.`, `Best: ${D[s - 1][l]} for the first ${l}, plus a last block wasting ${cost(l, i)}, giving <b>${D[s][i]}</b>.`], { T: tb(s), row: s - 1, at: [s - 1, i - 1], fr: [s - 2, l - 1], B: cuts(s, i), lines: [2, 3, 4] }); } } else push(2, ["Lập bảng", "Fill the table"], ["Mỗi ô thử mọi khối cuối.", "Each cell tries every last block."], { lines: [2, 3, 4] });
    push(2, ["Lấy số nhỏ nhất ở cột cuối", "Smallest in the last column"], [`Dùng ${num(bs)} khối: lãng phí <b>${num(answer)}</b>.`, `With ${numE(bs)} block${es(bs)}: waste <b>${numE(answer)}</b>.`], { T: sm ? tb(K) : null, at: [bs - 1, n - 1], B: best, lines: [5] });
    end([`Lãng phí ít nhất là <b>${num(answer)}</b>.`, `The least waste is <b>${numE(answer)}</b>.`], ["Mỗi ô thử mọi điểm đầu khối cuối: <b>O(n² · k)</b>.", "Each cell tries every start of the last block: <b>O(n² · k)</b>."], ["“Đổi nhiều nhất k lần” thường nghĩa là <b>cắt thành k + 1 đoạn</b>.", "“Change at most k times” often means <b>cut into k + 1 pieces</b>."], { B: best, lines: [5] });
    return { answer, steps, n, sm, A: sm ? A : [], out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, sm, A, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const mx = Math.max(...A), H = st.T ? 78 : 112, s = Math.min(46, (W - 46) / n), x0 = 22, X = (i) => (W + x0) / 2 + (i - (n - 1) / 2) * s, yb = y + 22 + H, hh = (v) => (v / mx) * H; A.forEach((v, i) => { g.box("b" + i, X(i), yb - hh(v) / 2, s - 1, hh(v), { t: "", r: 2, c: "g0", fill: "tint" }); g.text("t" + i, X(i), yb + 13, String(v), { size: 15, bold: true }); }); if (st.B) st.B.forEach(([l, i], q) => { const m = Math.max(...A.slice(l, i)), c = st.bad ? "red" : ["g2", "g1", "g3", "g4"][q % 4]; for (let x = l; x < i; x++) if (A[x] < m) g.box("w" + x, X(x), yb - (hh(m) + hh(A[x])) / 2, s - 1, hh(m) - hh(A[x]), { t: hh(m) - hh(A[x]) > 16 ? String(m - A[x]) : "", size: 13, bold: true, r: 2, c, fill: "tint", dash: true }); g.line("c" + q, X(l) - s / 2 + 1, yb - hh(m), X(i - 1) + s / 2 - 1, yb - hh(m), { c, w: 3.4, layer: 2 }); g.text("m" + q, (X(l) + X(i - 1)) / 2, yb - hh(m) - 11, String(m), { size: 13, bold: true, c }); }); y = yb + 28; }
    if (st.T) table("t", st.T, (v, i, j) => (st.at && st.at[0] === i && st.at[1] === j ? "g2#" : st.fr && st.fr[0] === i && st.fr[1] === j ? "g1!" : v === "" ? "line" : v === "–" ? "soft" : st.row === i ? "g3" : ""), { top: A.map((_, i) => i + 1), side: st.T.map((_, i) => [`${i + 1} khối`, `${i + 1} bl.`]), sw: 48, max: 36, h: 27, size: 14 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
