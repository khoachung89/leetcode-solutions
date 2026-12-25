const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1237, Find Positive Integer Solution for a Given Equation. The hidden function grows in both directions, so its table is sorted by row and by column. Start at the smallest x and largest y: every call rules out a whole row or column. Viewers play, pause, step or scrub, switch language, change speed and try random hidden formulas and targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 5] },
    ex1: { name: ["Không có cặp nào", "No pair"], input: [6, 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9), r(1, 12)];
  },
  code: [
    ["x = 1,     y = 1000          (góc nhỏ nhất theo x, lớn nhất theo y)", "x = 1,     y = 1000          (the smallest x with the largest y)"],
    ["lặp khi x ≤ 1000 và y ≥ 1:", "while x ≤ 1000 and y ≥ 1:"],
    ["    f(x, y) < z:     x + 1          (cột x này hết hy vọng)", "    f(x, y) < z:     x + 1          (nothing left in this column)"],
    ["    f(x, y) > z:     y − 1          (hàng y này hết hy vọng)", "    f(x, y) > z:     y − 1          (nothing left in this row)"],
    ["    f(x, y) = z:     ghi lại (x, y),     x + 1,     y − 1", "    f(x, y) = z:     record (x, y),     x + 1,     y − 1"],
  ],

  record([id, z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = [null, (x, y) => x + y, (x, y) => x * y, (x, y) => x * x + y, (x, y) => x + y * y, (x, y) => x * x + y * y, (x, y) => (x + y) ** 2, (x, y) => x ** 3 + y ** 3, (x, y) => x * x * y, (x, y) => x * y * y][id], answer = []; let x = 1, y = 1000, calls = 0; while (x <= 1000 && y >= 1) { const v = F(x, y); calls++; if (v < z) x++; else if (v > z) y--; else { answer.push([x, y]); x++; y--; } } let m = 2; while (m < 200 && !(F(m, 1) > z && F(1, m) > z)) m++; const sm = m <= 8, T = [], R = []; if (sm) { x = 1; y = m; while (x <= m && y >= 1) { const v = F(x, y); T.push({ x, y, v, k: v < z ? 0 : v > z ? 1 : 2, a: answer.filter((p) => p[0] <= x && p[1] >= y).length }); if (v < z) x++; else if (v > z) y--; else { x++; y--; } } for (let q = m; q >= 1; q--) R.push(Array.from({ length: m }, (_, i) => F(i + 1, q))); } const P = answer.map((p) => `(${p.join(", ")})`).join(" "), PS = answer.length && answer.length <= 6 ? P : "";
    push(0, [`Tìm mọi cặp x, y để f(x, y) = ${num(z)}`, `Find all x, y with f(x, y) = ${numE(z)}`], ["Không được xem công thức của f, chỉ được <b>gọi</b> nó. Biết rằng f <b>luôn tăng</b> khi x hay y tăng. x, y từ 1 tới 1000.", "The formula of f is hidden; we may only <b>call</b> it. It <b>always grows</b> with x and with y. Both go from 1 to 1000."], { x: 0 });
    push(0, answer.length ? [`Có ${num(answer.length)} cặp`, `${numE(answer.length)} pair${es(answer.length)}`] : ["Không có cặp nào", "There is no pair"], answer.length ? [PS || "Xem các bước sau.", PS || "See the next steps."] : ["Trả về danh sách rỗng.", "Return an empty list."], { x: 0 });
    push(1, ["Gọi f cho mọi cặp?", "Call f for every pair?"], ["1000 × 1000 = <b>1 triệu</b> lần gọi, và chẳng dùng gì tới điều đã biết: f luôn tăng.", "1000 × 1000 = <b>1 million</b> calls, and it ignores what we know: f always grows."], { x: 0 });
    push(2, ["Bắt đầu ở góc trên bên trái", "Start in the top left corner"], ["Bảng này tăng dần khi <b>sang phải</b> và khi <b>lên trên</b>. Ở góc có x nhỏ nhất, y lớn nhất, so một lần là biết phải đi hướng nào.", "The table grows to the <b>right</b> and <b>upwards</b>. At the smallest x and largest y, one comparison tells which way to go."], { x: 1, y: m, lines: [0] });
    if (sm) { push(2, [`y từ 1000 giảm nhanh về ${m}`, `y drops from 1000 to ${m}`], [`f(1, y) lớn hơn ${z} suốt đoạn đó, nên mỗi lần gọi bỏ được một hàng.`, `f(1, y) stays above ${z} all that way, so each call removes a row.`], { x: 1, y: m, lines: [1, 3] }); T.forEach((t) => push(2, [`f(${t.x}, ${t.y}) = ${t.v} ${"<>="[t.k]} ${z}`, `f(${t.x}, ${t.y}) = ${t.v} ${"<>="[t.k]} ${z}`], [["Quá nhỏ. Mọi ô còn lại của cột này còn nhỏ hơn: <b>bỏ cột</b>, x tăng.", "Too small. What is left of this column is smaller still: <b>drop the column</b>, x grows."], ["Quá lớn. Mọi ô còn lại của hàng này còn lớn hơn: <b>bỏ hàng</b>, y giảm.", "Too large. What is left of this row is larger still: <b>drop the row</b>, y falls."], [`Đúng rồi, ghi (${t.x}, ${t.y}). Hàng và cột này không thể có thêm: bỏ cả hai.`, `Found (${t.x}, ${t.y}). This row and column cannot hold another: drop both.`]][t.k], { x: t.x, y: t.y, k: t.k, a: t.a, lines: [1, t.k + 2] })); } else push(2, ["Mỗi lần gọi bỏ một hàng hoặc một cột", "Each call drops a row or a column"], [`Tổng cộng ${num(calls)} lần gọi.`, `${numE(calls)} calls in all.`], { x: 0, lines: [1, 2, 3, 4] });
    end(answer.length ? [`<b>${num(answer.length)}</b> cặp${PS ? `: ${PS}` : ""}.`, `<b>${numE(answer.length)}</b> pair${es(answer.length)}${PS ? `: ${PS}` : ""}.`] : ["Không có cặp nào: <b>[]</b>.", "No pair: <b>[]</b>."], [`Nhiều nhất 2.000 lần gọi (ở đây ${num(calls)}): <b>O(X + Y)</b>.`, `At most 2,000 calls (${numE(calls)} here): <b>O(X + Y)</b>.`], ["Bảng tăng theo cả hai chiều? Đứng ở góc <b>một chiều nhỏ nhất, một chiều lớn nhất</b>.", "A table growing both ways? Stand in the corner that is <b>smallest one way and largest the other</b>."], { x: m + 1, y: 0, a: answer.length });
    return { answer, steps, R, T, m, z, sm, found: sm ? answer : [], cnt: answer.length, out: num(answer.length), outE: numE(answer.length), answer };
  },

  draw(st, g, { R, T, m, z, sm, found, cnt, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(the table is too large to draw)"]); else { const sw = 34, u = Math.min(42, (W - sw - 14) / m), x0 = sw + (W - sw - 10 - m * u) / 2, y0 = y + 22, h = 31, X = (i) => x0 + (i - 0.5) * u, Y = (q) => y0 + (m - q + 0.5) * h; g.text("ax", x0 - 16, y0 - 12, "y \\ x", { size: 12.5, c: "soft" }); for (let i = 1; i <= m; i++) { g.text("cx" + i, X(i), y0 - 12, String(i), { size: 13, c: st.x === i ? "g1" : "soft", bold: st.x === i }); g.text("cy" + i, x0 - 14, Y(i), String(i), { size: 13, c: st.y === i && st.x ? "g1" : "soft", bold: st.y === i && !!st.x }); } const seen = found.slice(0, st.a || 0); for (let q = 1; q <= m; q++) for (let i = 1; i <= m; i++) { const v = R[m - q][i - 1], cur = st.x === i && st.y === q, f = seen.some((p) => p[0] === i && p[1] === q), gone = st.x > 0 && (i < st.x || q > st.y); g.box("c" + i + "_" + q, X(i), Y(q), u - 3, h - 3, { t: String(v), size: v > 999 ? 11 : 13.5, bold: cur || f, r: 5, c: f ? "g2" : cur ? (st.k == null ? "g1" : st.k ? "red" : "g1") : gone ? "line" : "g0", fill: f || cur ? "tint" : gone ? "none" : "pane", on: cur, dim: gone && !f }); } y = y0 + m * h + 10; chips("fd", [`z = ${z}`, g.t(["tìm được ", "found "]) + (st.a || 0)], (v, i) => (i ? "g2" : "g3"), { size: 13.5, h: 26 }); }
    if (st.done) ans(cnt ? [`${out} cặp`, `${outE} pair${cnt === 1 ? "" : "s"}`] : "[]");
    g.text("floor", 0, y, "");
  },
};
