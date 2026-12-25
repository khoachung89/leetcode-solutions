const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1895, Largest Magic Square. Try the largest squares first and stop at the first magic one. Running totals along rows and columns give each line's sum with one subtraction. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[7, 1, 4, 5, 6], [2, 5, 1, 6, 4], [1, 5, 4, 3, 2], [1, 2, 7, 3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[5, 1, 3, 1], [9, 3, 3, 1], [1, 3, 3, 8]]] },
    ex1: { name: ["Chỉ có ô đơn", "Only single cells"], input: [[[1, 2], [3, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 5), t = r(2, 5); return [arr(m, () => arr(n, () => r(1, t)))];
  },
  code: [
    ["dồn tổng theo từng hàng và từng cột", "running totals along each row and each column"],
    ["với k từ nhỏ hơn giữa m và n,     giảm xuống 2:", "for k from min(m, n)     down to 2:"],
    ["    với mọi hình vuông cạnh k:", "    for every square of side k:"],
    ["        chuẩn = tổng hàng đầu của nó", "        target = sum of its first row"],
    ["        mọi hàng, cột, hai đường chéo bằng chuẩn:     trả về k", "        all rows, columns, both diagonals match:     return k"],
    ["trả về 1", "return 1"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, R = G.map((x) => x.reduce((a, v) => (a.push(a[a.length - 1] + v), a), [0])), C = Array.from({ length: m + 1 }, () => Array(n).fill(0)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) C[i + 1][j] = C[i][j] + G[i][j]; let answer = 1, hit = null, cnt = 0; const T = [], K0 = Math.min(m, n); for (let k = K0; k > 1 && !hit; k--) for (let r = 0; r + k <= m && !hit; r++) for (let c = 0; c + k <= n && !hit; c++) { const t = R[r][c + k] - R[r][c]; let ok = true; for (let i = r; i < r + k && ok; i++) if (R[i][c + k] - R[i][c] !== t) ok = false; for (let j = c; j < c + k && ok; j++) if (C[r + k][j] - C[r][j] !== t) ok = false; let d = 0, e = 0; for (let x = 0; x < k; x++) { d += G[r + x][c + x]; e += G[r + x][c + k - 1 - x]; } if (d !== t || e !== t) ok = false; cnt++; const z = { r, c, k, t, ok, d, e }; if (ok) { answer = k; hit = z; } if (T.length < 200) T.push(z); }
    const sm = m <= 6 && n <= 6 && Math.max(...G.flat()) <= 99, sq = (z) => ({ ...z, rs: Array.from({ length: z.k }, (_, i) => R[z.r + i][z.c + z.k] - R[z.r + i][z.c]), cs: Array.from({ length: z.k }, (_, j) => C[z.r + z.k][z.c + j] - C[z.r][z.c + j]) }), H = sm && hit ? sq(hit) : null;
    push(0, ["Hình vuông kì diệu lớn nhất", "The largest magic square"], ["Trong hình vuông, <b>mọi hàng, mọi cột và hai đường chéo</b> phải có cùng tổng. Cạnh lớn nhất là bao nhiêu?", "In the square, <b>every row, every column and both diagonals</b> must have the same sum. What is the largest side?"], {});
    push(0, [`Cạnh lớn nhất: ${answer}`, `The largest side: ${answer}`], hit ? [`Mọi tổng đều bằng ${num(hit.t)}.`, `Every sum equals ${numE(hit.t)}.`] : ["Một ô đơn lẻ luôn thoả mãn.", "A single cell always qualifies."], { S: H });
    push(1, ["Cộng lại từ đầu cho mỗi hình vuông?", "Add everything up for each square?"], ["Các hình vuông chồng lên nhau, nên <b>cùng một đoạn bị cộng lại nhiều lần</b>. Lưới 50 × 50 mất hàng trăm triệu phép cộng.", "Squares overlap, so <b>the same stretch gets added again and again</b>. A 50 × 50 grid needs hundreds of millions of additions."], {});
    push(2, ["Dồn tổng theo hàng và cột", "Running totals along rows and columns"], [n > 1 && sm ? `Hàng 0 dồn: ${R[0].join(", ")}. Tổng một đoạn chỉ là <b>một phép trừ</b>, ví dụ ${R[0][n]} − ${R[0][1]} = ${R[0][n] - R[0][1]}.` : "Tổng một đoạn chỉ là <b>một phép trừ</b>.", n > 1 && sm ? `Row 0 runs ${R[0].join(", ")}. Any stretch is <b>one subtraction</b>, such as ${R[0][n]} − ${R[0][1]} = ${R[0][n] - R[0][1]}.` : "The sum of a stretch is <b>one subtraction</b>."], { pr: sm && n > 1, lines: [0] });
    if (sm) { const show = T.length <= 9 ? T : [...T.slice(0, 5), ...T.slice(-3)]; show.forEach((z, x) => { if (T.length > 9 && x === 5) push(2, [`Bỏ qua ${T.length - 8} hình vuông nữa`, `${T.length - 8} more squares fail`], ["Cách kiểm tra y hệt.", "The check is just the same."], { lines: [2, 3] }); push(2, z.ok ? [`Cạnh ${z.k}: kì diệu!`, `Side ${z.k}: magic!`] : [`Cạnh ${z.k}: tổng lệch nhau`, `Side ${z.k}: the sums differ`], z.ok ? [`Mọi tổng bằng ${z.t}. Đi từ lớn xuống nên <b>dừng ngay</b>.`, `All sums are ${z.t}. We go from large to small, so <b>stop here</b>.`] : [`Lấy tổng hàng đầu <b>${z.t}</b> làm chuẩn. Có tổng khác là bỏ.`, `The first row’s sum, <b>${z.t}</b>, is the target. Any other sum rules it out.`], { S: sq(z), lines: z.ok ? [3, 4] : [2, 3, 4] }); }); } else push(2, ["Thử từ cạnh lớn nhất", "Start from the largest side"], [`Đã kiểm tra ${num(cnt)} hình vuông.`, `${numE(cnt)} square${es(cnt)} checked.`], { lines: [1, 2, 3, 4] });
    if (!hit) push(2, ["Không cạnh nào từ 2 trở lên", "Nothing of side 2 or more"], ["Một ô luôn là hình vuông kì diệu: trả về 1.", "One cell is always magic: return 1."], { one: true, lines: [5] });
    end([`Cạnh lớn nhất là <b>${answer}</b>.`, `The largest side is <b>${answer}</b>.`], ["Mỗi hình vuông kiểm tra trong O(k): <b>O(m · n · min(m, n)²)</b>.", "Each square takes O(k): <b>O(m · n · min(m, n)²)</b>."], ["Hỏi tổng nhiều đoạn chồng nhau? <b>Tổng dồn</b>. Hỏi lớn nhất? <b>Thử từ lớn xuống</b>.", "Sums over overlapping stretches? <b>Running totals</b>. Want the largest? <b>Try large first</b>."], { S: H, one: !hit, lines: [hit ? 4 : 5] });
    return { answer, steps, G: sm ? G : [], R0: sm ? R[0] : [], m, n, sm, answer };
  },

  draw(st, g, { G, R0, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(42, (W - 100) / n, 210 / m), x0 = W / 2 - (u * n) / 2, X = (j) => x0 + (j + 0.5) * u, y0 = y + 8, Y = (i) => y0 + (i + 0.5) * u, S = st.S, inn = (i, j) => S && i >= S.r && i < S.r + S.k && j >= S.c && j < S.c + S.k; G.forEach((A, i) => A.forEach((v, j) => { const q = inn(i, j), o = st.one && i === 0 && j === 0; g.box(`c${i}_${j}`, X(j), Y(i), u - 5, u - 5, { t: String(v), size: Math.min(17, u - 14), bold: q || o || !S, r: 5, c: q ? (S.ok ? "g2" : "g0") : o ? "g2" : S ? "line" : st.pr && i === 0 ? "g3" : "g0", fill: q || o || (st.pr && i === 0) ? "tint" : "pane" }); })); if (S) { g.box("sq", (X(S.c) + X(S.c + S.k - 1)) / 2, (Y(S.r) + Y(S.r + S.k - 1)) / 2, S.k * u, S.k * u, { t: "", r: 7, c: S.ok ? "g2" : "g1", fill: "none", on: true, layer: 0 }); const cl = (v) => (v === S.t ? "g2" : "red"), rx = x0 + n * u + 22, by = y0 + m * u + 16; S.rs.forEach((v, i) => g.text("rs" + i, rx, Y(S.r + i), String(v), { size: 15, bold: true, c: cl(v) })); S.cs.forEach((v, j) => g.text("cs" + j, X(S.c + j), by, String(v), { size: 15, bold: true, c: cl(v) })); g.text("d1", rx, by, `↘ ${S.d}`, { size: 14, bold: true, c: cl(S.d) }); g.text("d2", x0 - 22, by, `↙ ${S.e}`, { size: 14, bold: true, c: cl(S.e) }); } y = y0 + m * u + 32; if (st.pr) cells("pr", R0, () => "g3", { idx: false, max: 40, h: 30, size: 14 }); }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
