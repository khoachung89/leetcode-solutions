const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1931, Painting a Grid With Three Different Colors. Every legal column becomes one state, and ways flow from each column pattern to the patterns that may stand next to it. Viewers play, pause, step or scrub, switch language, change speed and try random grid sizes. It reads like a column by column counting visualizer.",
  samples: {
    main: { name: ["Lưới 2 × 3", "A 2 × 3 grid"], input: [2, 3] },
    three: { name: ["Lưới 3 × 3", "A 3 × 3 grid"], input: [3, 3] },
    one: { name: ["Một ô", "One cell"], input: [1, 1] },
  },
  random() { const m = 1 + Math.floor(Math.random() * 3); return [m, m === 3 ? 2 + Math.floor(Math.random() * 2) : 2 + Math.floor(Math.random() * 3)]; },
  code: [
    ["cột = mọi cách tô m ô, hai ô kề khác màu", "columns = colourings of m cells, neighbours differ"],
    ["kề[a] = các cột khác a ở mọi hàng", "next[a] = columns that differ from a in every row"],
    ["cách[a] = 1 cho mọi cột a", "ways[a] = 1 for every column a"],
    ["lặp n − 1 lần:", "repeat n − 1 times:"],
    ["    mới[a] = tổng cách[b], b trong kề[a]", "    new[a] = sum of ways[b] for b in next[a]"],
    ["return tổng cách[a]  (lấy dư 10⁹ + 7)", "return sum of ways[a]  (modulo 10⁹ + 7)"],
  ],

  record([m, n]) {
    const M = 1000000007, C = []; const go = (c) => { if (c.length === m) { C.push(c); return; } for (let k = 0; k < 3; k++) if (c.at(-1) !== k) go([...c, k]); }; go([]); const N = C.map((a) => C.map((_, j) => j).filter((j) => a.every((v, i) => v !== C[j][i]))), small = m <= 3 && n <= 4, L = []; let w = C.map(() => 1); if (small) L.push(w); for (let j = 1; j < n; j++) { w = N.map((l) => l.reduce((s, b) => (s + w[b]) % M, 0)); if (small) L.push(w); } const ans = w.reduce((a, b) => (a + b) % M, 0);
    if (m * n <= 9) { const G = Array(m * n).fill(-1); let z = 0; const go = (i) => { if (i === m * n) { z++; return; } for (let k = 0; k < 3; k++) if (!(i % m && G[i - 1] === k) && !(i >= m && G[i - m] === k)) { G[i] = k; go(i + 1); } }; go(0); if (z !== ans) throw new Error("painting every grid disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), S = small ? { u: 0 } : {}, k = C.length;
    push(0, ["Tô lưới bằng ba màu", "Paint a grid in three colours"], [`Tô kín lưới ${m} hàng, ${n} cột bằng ba màu sao cho <b>hai ô cạnh nhau luôn khác màu</b>. Có mấy cách?`, `Fill a grid of ${m} ${m === 1 ? "row" : "rows"} and ${n} ${n === 1 ? "column" : "columns"} with three colours so that <b>touching cells always differ</b>. How many ways?`], S);
    push(1, ["Thử mọi cách tô?", "Try every painting?"], ["Lưới lớn nhất có <b>5 hàng, 1000 cột</b>. Không thể liệt kê từng cách tô.", "The largest grid has <b>5 rows and 1000 columns</b>. Its paintings cannot be listed."], S);
    push(2, ["Mỗi cột là một mẫu", "Each column is a pattern"], [`Hàng thì ít, cột thì nhiều, nên đi <b>theo cột</b>. Một cột ${m} ô chỉ có <b>${k} mẫu</b> hợp lệ${small ? ", vẽ bên dưới" : ""}.`, `Rows are few and columns many, so go <b>column by column</b>. A column of ${m} ${m === 1 ? "cell" : "cells"} has just <b>${k} legal patterns</b>${small ? ", drawn below" : ""}.`], { ...S, lines: [0] });
    if (small) { push(2, ["Cột 1", "Column 1"], ["Cột đầu muốn chọn mẫu nào cũng được: mỗi mẫu <b>một cách</b>.", "The first column may take any pattern: <b>one way</b> each."], { u: 1, lines: [2] }); for (let j = 1; j < n; j++) { const a = (j * 2 + 1) % k, nb = N[a]; push(2, [`Cột ${j + 1}`, `Column ${j + 1}`], [`Mẫu viền đậm chỉ đứng cạnh được <b>${nb.length} mẫu</b> khác nó ở mọi hàng. Cộng số cách của các mẫu đó. Mẫu nào cũng làm vậy.`, `The outlined pattern can only follow <b>${nb.length} ${nb.length === 1 ? "pattern" : "patterns"}</b> that differ in every row. Add up their ways. Every pattern does the same.`], { u: j + 1, a, nb, calc: [{ t: `${nb.map((b) => L[j - 1][b]).join(" + ")} = ${L[j][a]}`, c: "g2" }], lines: [1, 3, 4] }); } }
    else push(2, ["Đi qua từng cột", "Walk the columns"], ["Số cách của một mẫu ở cột mới là <b>tổng số cách của các mẫu đứng cạnh được</b> ở cột trước.", "The ways of a pattern in a new column are <b>the sum over patterns that may stand beside it</b>."], { lines: [1, 2, 3, 4] });
    const F = small ? { u: n, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], [small ? `Cộng cả hàng của cột cuối: <b>${f(ans)}</b> cách tô.` : `Cộng mọi mẫu ở cột cuối, lấy dư 10⁹ + 7: <b>${f(ans)}</b>.`, small ? `Add up the last column's row: <b>${e(ans)}</b> paintings.` : `Add all patterns of the last column, modulo 10⁹ + 7: <b>${e(ans)}</b>.`], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Năm hàng có <b>48 mẫu</b>. Mỗi cột cộng nhiều nhất 48 × 48 lần, nhân 1000 cột.", "Five rows give <b>48 patterns</b>. Each column takes at most 48 × 48 additions, times 1000 columns."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Lưới <b>một chiều rất ngắn</b>? Coi cả lát cắt ngắn là một trạng thái, rồi đi dọc theo chiều dài.", "A grid with <b>one very short side</b>? Treat a whole short slice as one state and walk along the long side."], F);
    return { answer: ans, steps, C, L, m, n, small };
  },

  draw(st, g, { C, L, m, n, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`lưới ${m} × ${n}`, `a ${m} × ${n} grid`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const k = C.length, lab = side ? 80 : 46, v = Math.min(52, (W - lab - 2) / k), x0 = W / 2 - (lab + k * v) / 2 + lab, h = 24, K = ["g1", "g0", "g3"], X = (i) => x0 + (i + 0.5) * v; g.text("pl", x0 - 6, 20 + ((m - 1) * h) / 2, ["mẫu", "pattern"].map((t, i) => (i && !side ? "form" : t)), { size: 14, a: "end" }); C.forEach((c, i) => { const me = i === st.a, nb = st.nb?.includes(i), dim = !!st.nb && !me && !nb; c.forEach((q, r) => g.box(`k${i}-${r}`, X(i), 20 + r * h, Math.min(24, v - 5), h - 2, { c: K[q], fill: "solid", dim, r: 3, layer: 1 })); if (me || nb) g.box("fr" + i, X(i), 20 + ((m - 1) * h) / 2, Math.min(33, v), m * h + 6, { c: me ? "g2" : "ink", fill: "none", on: me, dash: !me, r: 5, layer: 0 }); });
    const y0 = 20 + m * h + 24; for (let j = 0; j < n; j++) { g.text("cl" + j, x0 - 6, y0 + j * 38, [`cột ${j + 1}`, side ? `column ${j + 1}` : `col ${j + 1}`], { size: 14, a: "end", bold: j === st.u - 1, c: j === st.u - 1 ? "ink" : "soft" }); C.forEach((_, i) => { const d = j < st.u, me = j === st.u - 1 && i === st.a, s = j === st.u - 2 && st.nb?.includes(i), fin = st.end && j === n - 1; g.box(`c${j}-${i}`, X(i), y0 + j * 38, v - 4, 31, { t: d ? String(L[j][i]) : "", size: v < 30 ? 14 : 16, bold: true, c: !d ? "line" : me || fin ? "g2" : s ? "g1" : "g0", fill: me || s || fin ? "tint" : "pane", on: me, dim: !d, r: 5 }); }); } g.text("cap", W / 2, y0 + n * 38, st.nb ? ["nét đứt: các mẫu đứng cạnh được", "dashed: patterns that may stand beside it"] : ["mỗi số: mấy cách tô tới cột đó", "each number: paintings up to that column"], { size: 14 }); g.text("floor", 0, y0 + n * 38 + 14, "");
  },
};
