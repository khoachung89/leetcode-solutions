const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1139, Largest 1-Bordered Square. Store at every cell how many 1s in a row end there from the left and from above. Then all four sides of any square are checked by reading just three corners. Viewers play, pause, step or scrub, switch language, change speed and try random small 0/1 grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1, 0, 0], [1, 1, 1, 1, 1], [0, 1, 0, 0, 1], [1, 1, 1, 0, 1], [1, 1, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]] },
    ex1: { name: ["Viền bị thủng", "A broken border"], input: [[[1, 1, 1, 1], [1, 0, 0, 1], [1, 0, 0, 1], [1, 1, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); return [arr(r(1, 5), () => arr(n, () => (r(0, 4) ? 1 : 0)))];
  },
  code: [
    ["trái[i][j] = số ô 1 liền nhau kết thúc ở (i, j), tính từ bên trái sang", "left[i][j] = 1s in a row ending at (i, j), coming from the left"],
    ["trên[i][j] = số ô 1 liền nhau kết thúc ở (i, j), tính từ trên xuống", "up[i][j] = 1s in a row ending at (i, j), coming from above"],
    ["coi (i, j) là góc dưới phải,     thử k từ min(trái, trên) giảm xuống,     chỉ khi k > tốt nhất:", "take (i, j) as the bottom-right corner,     try k from min(left, up) downwards,     only while k > best:"],
    ["    cạnh trái đủ:     trên[góc dưới trái] ≥ k", "    left side is fine:     up[bottom-left corner] ≥ k"],
    ["    cạnh trên đủ:     trái[góc trên phải] ≥ k          → tốt nhất = k", "    top side is fine:     left[top-right corner] ≥ k          → best = k"],
    ["trả về tốt nhất × tốt nhất", "return best × best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, L = A.map((x) => x.map(() => 0)), U = A.map((x) => x.map(() => 0)), T = []; let b = 0, bs = null; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { if (!A[i][j]) continue; L[i][j] = (j ? L[i][j - 1] : 0) + 1; U[i][j] = (i ? U[i - 1][j] : 0) + 1; let k = Math.min(L[i][j], U[i][j]); while (k > b) { const u = U[i][j - k + 1], l = L[i - k + 1][j], ok = u >= k && l >= k; T.push({ i, j, k, u, l, ok, b: ok ? k : b }); if (ok) { b = k; bs = [i, j, k]; break; } k--; } } const answer = b * b, sm = m <= 7 && n <= 7, sh = T.length <= 11 ? T : T.filter((t, q) => t.ok || (T[q + 1] && T[q + 1].ok)).slice(-10);
    push(0, ["Hình vuông lớn nhất có viền toàn số 1", "The largest square with a border of 1s"], ["Chỉ <b>bốn cạnh viền</b> phải là 1, bên trong là gì cũng được. Trả về số ô của hình vuông.", "Only the <b>four sides</b> must be 1s; the inside may be anything. Return its number of cells."], {});
    push(0, [`${num(answer)} ô`, `${numE(answer)} cell${es(answer)}`], [b ? `Cạnh ${num(b)}.` : "Không có ô 1 nào.", b ? `Side ${numE(b)}.` : "There is no 1 at all."], bs && sm ? { sq: bs, g: 1 } : {});
    push(1, ["Với mỗi hình vuông, đi hết bốn cạnh?", "Walk along all four sides of every square?"], ["Cùng một đoạn viền bị đếm đi đếm lại ở rất nhiều hình vuông. Lưới 100 × 100 mất hàng <b>chục triệu</b> bước.", "The same bit of border is counted again for many squares. A 100 × 100 grid takes <b>tens of millions</b> of steps."], {});
    push(2, ["Ghi sẵn độ dài dãy số 1 ở mỗi ô", "Store the run length at every cell"], ["← là số ô 1 liền nhau tới đây <b>từ bên trái</b>, ↑ là <b>từ trên xuống</b>. Nhờ đó biết ngay một cạnh có đủ dài không.", "← counts the 1s in a row reaching here <b>from the left</b>, ↑ <b>from above</b>. So we know at once if a side is long enough."], { v: 1, lines: [0, 1] });
    if (sm) { sh.forEach((t) => push(2, t.ok ? [`Góc (${t.i}, ${t.j}), cạnh ${t.k}: được`, `Corner (${t.i}, ${t.j}), side ${t.k}: works`] : [`Góc (${t.i}, ${t.j}), cạnh ${t.k}: hỏng`, `Corner (${t.i}, ${t.j}), side ${t.k}: fails`], t.k === 1 ? ["Một ô 1 cũng là hình vuông cạnh 1.", "A single 1 is a square of side 1."] : t.ok ? [`Góc dưới trái có ↑${t.u} ≥ ${t.k}, góc trên phải có ←${t.l} ≥ ${t.k}. <b>Tốt nhất: ${t.k}</b>.`, `Bottom-left has ↑${t.u} ≥ ${t.k}, top-right has ←${t.l} ≥ ${t.k}. <b>Best: ${t.k}</b>.`] : [`${t.u < t.k ? `Góc dưới trái chỉ có ↑${t.u}` : `Góc trên phải chỉ có ←${t.l}`} &lt; ${t.k}: cạnh ${t.u < t.k ? "trái" : "trên"} bị thủng.`, `${t.u < t.k ? `Bottom-left has just ↑${t.u}` : `Top-right has just ←${t.l}`} &lt; ${t.k}: the ${t.u < t.k ? "left" : "top"} side is broken.`], { v: 1, sq: [t.i, t.j, t.k], g: t.ok ? 1 : 0, t, lines: [2, 3, 4] })); if (!T.length) push(2, ["Không có góc nào để thử", "No corner to try"], ["Kết quả là 0.", "The answer is 0."], { v: 1, lines: [2] }); else push(2, ["Các góc còn lại không thể hơn", "The other corners cannot do better"], [`Ở đó min(←, ↑) ≤ ${num(b)}, khỏi cần thử.`, `There min(←, ↑) ≤ ${numE(b)}, so nothing to try.`], { v: 1, sq: bs, g: 1, lines: [2] }); } else push(2, ["Thử từng góc dưới phải", "Try each bottom-right corner"], [`Tốt nhất: cạnh ${num(b)}.`, `Best: side ${numE(b)}.`], { v: 1, lines: [2, 3, 4] });
    end([`${num(b)} × ${num(b)} = <b>${num(answer)}</b>.`, `${numE(b)} × ${numE(b)} = <b>${numE(answer)}</b>.`], ["Mỗi ô thử vài cạnh, mỗi lần O(1): <b>O(m · n · min(m, n))</b>.", "A few sides per cell, O(1) each: <b>O(m · n · min(m, n))</b>."], ["Cùng một đoạn bị <b>kiểm tra nhiều lần</b>? Tính sẵn độ dài dãy rồi đọc lại.", "Is the same stretch <b>checked many times</b>? Precompute run lengths and just read them."], bs && sm ? { v: 1, sq: bs, g: 1, lines: [5] } : { v: 1, lines: [5] });
    return { answer, steps, A: sm ? A : [[0]], L, U, m, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, L, U, m, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(the grid is too large to draw)"]); else { const c = Math.min(50, (W - 14) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 6, X = (j) => x0 + (j + 0.5) * c, Y = (i) => y0 + (i + 0.5) * c, q = st.sq, inB = (i, j) => { if (!q) return false; const [a, b, k] = q; return i <= a && i > a - k && j <= b && j > b - k && (i === a || j === b || i === a - k + 1 || j === b - k + 1); }; A.forEach((row, i) => row.forEach((v, j) => { const e = inB(i, j); g.box("c" + i + "_" + j, X(j), Y(i), c - 4, c - 4, { t: v && !st.v ? "1" : !v ? "0" : "", size: 16, bold: !!v, r: 6, c: e ? (!v ? "red" : st.g ? "g2" : "g1") : v ? "g0" : "line", fill: v || e ? "tint" : "pane" }); if (v && st.v) { g.text("l" + i + "_" + j, X(j), Y(i) - c * 0.17, "←" + L[i][j], { size: Math.min(13.5, c * 0.29), bold: e, c: "ink" }); g.text("u" + i + "_" + j, X(j), Y(i) + c * 0.2, "↑" + U[i][j], { size: Math.min(13.5, c * 0.29), bold: e, c: "ink" }); } })); if (q) { const [a, b, k] = q; g.box("sq", X(b) - ((k - 1) * c) / 2, Y(a) - ((k - 1) * c) / 2, k * c + 1, k * c + 1, { t: "", r: 8, c: st.g ? "g2" : "red", fill: "none", on: true, layer: 2 }); if (st.t && k > 1) { g.box("k1", X(b - k + 1), Y(a), c - 4, c - 4, { t: "", r: 6, c: st.t.u >= k ? "g2" : "red", fill: "none", on: true, layer: 2 }); g.box("k2", X(b), Y(a - k + 1), c - 4, c - 4, { t: "", r: 6, c: st.t.l >= k ? "g2" : "red", fill: "none", on: true, layer: 2 }); } } y = y0 + m * c + 8; if (st.t && !st.done) chips("bs", [g.t(["cạnh tốt nhất ", "best side "]) + st.t.b], () => "g2", { size: 13.5, h: 26 }); }
    if (st.done) ans([`${out} ô`, `${outE} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
