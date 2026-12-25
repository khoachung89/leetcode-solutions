const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1292, Maximum Side Length of a Square with Sum Less than or Equal to Threshold. No number is negative, so a smaller square inside a good one is good too. At each corner only ask whether the record can be beaten by one; prefix sums answer that at once. Viewers play, pause, step or scrub, switch language, change speed and try random small grids and thresholds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 2, 1, 1], [3, 1, 1, 2], [4, 1, 0, 1], [1, 2, 1, 6]], 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 3, 2, 4, 3, 2], [1, 1, 3, 2, 4, 3, 2], [1, 1, 3, 2, 4, 3, 2]], 4] },
    ex1: { name: ["Ô nào cũng quá lớn", "Every cell is too large"], input: [[[2, 2, 2], [2, 2, 2]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 4); return [arr(m, () => arr(n, () => r(0, 6))), r(0, 25)];
  },
  code: [
    ["P = bảng tổng từ góc trên trái,     kỷ lục = 0", "P = table of sums from the top-left corner,     best = 0"],
    ["với mỗi ô (i, j) coi là góc dưới phải:", "for each cell (i, j) as the bottom-right corner:"],
    ["    k = kỷ lục + 1,     hình vuông k × k còn nằm trong bảng", "    k = best + 1,     if the k × k square stays inside"],
    ["    tổng của nó (bốn lần tra P) ≤ ngưỡng:     kỷ lục = k", "    its sum (four lookups in P) ≤ threshold:     best = k"],
    ["trả về kỷ lục", "return best"],
  ],

  record([G, th]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, P = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)), T = []; let answer = 0, bq = null; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) { P[i][j] = G[i - 1][j - 1] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1]; const k = answer + 1; if (i < k || j < k) continue; const s = P[i][j] - P[i - k][j] - P[i][j - k] + P[i - k][j - k], ok = s <= th; if (ok) { answer = k; bq = [i - k, j - k, k]; } if (T.length < 200) T.push({ q: [i - k, j - k, k], s, ok, b: answer }); } const sm = m <= 5 && n <= 7 && G.every((r) => r.every((v) => v < 1000)); let U = T; if (T.length > 12) { const g = T.map((t, i) => i).filter((i) => T[i].ok), keep = new Set([...g, 0, 1, T.length - 1]); for (let i = 0; i < T.length && keep.size < 10; i++) keep.add(i); U = [...keep].sort((a, b) => a - b).map((i) => T[i]); } const mk = Math.min(m, n), all = Array.from({ length: mk }, (_, k) => (m - k) * (n - k)).reduce((a, b) => a + b, 0);
    push(0, [`Hình vuông lớn nhất có tổng không quá ${num(th)}`, `Largest square with sum at most ${numE(th)}`], ["Tìm <b>cạnh dài nhất</b> của một hình vuông trong bảng mà tổng các số không vượt ngưỡng. Không số nào âm.", "Find the <b>longest side</b> of a square in the grid whose sum stays within the threshold. No number is negative."], {});
    push(0, [`Cạnh ${num(answer)}`, `Side ${numE(answer)}`], answer ? ["Hình vuông được tô.", "The colored square."] : ["Ngay cả một ô cũng quá lớn.", "Even a single cell is too large."], { q: bq, ok: true });
    push(1, ["Thử mọi hình vuông rồi cộng lại?", "Try every square and add it up?"], [`Ở đây có ${num(all)} hình vuông. Bảng 300 × 300 thì khoảng <b>9 triệu</b>, mỗi cái lại cộng tới 90.000 số.`, `Here there are ${numE(all)} squares. A 300 × 300 grid has about <b>9 million</b>, each with up to 90,000 numbers.`], {});
    push(2, ["Bảng tổng: mỗi hình vuông bốn lần tra", "A table of sums: four lookups per square"], ["Tổng = cả khối − phần trên − phần trái + góc bị trừ hai lần. Hình to hay nhỏ cũng nhanh như nhau.", "Sum = whole block − upper part − left part + the corner taken twice. Large or small, it is equally fast."], { lines: [0] });
    push(2, ["Chỉ hỏi: có hơn kỷ lục 1 không?", "Only ask: can we beat the record by 1?"], ["Hình vuông lớn đạt thì <b>hình nhỏ bên trong cũng đạt</b>. Nên ở mỗi góc chỉ cần thử đúng cạnh <b>kỷ lục + 1</b>.", "If a big square is fine, <b>the smaller ones inside are too</b>. So at each corner try only side <b>record + 1</b>."], { lines: [1, 2] });
    if (sm) { let pb = 0; U.forEach((t, z) => { push(2, t.ok ? [`Cạnh ${t.q[2]}: tổng ${t.s} ≤ ${th}`, `Side ${t.q[2]}: sum ${t.s} ≤ ${th}`] : [`Cạnh ${t.q[2]}: tổng ${t.s} > ${th}`, `Side ${t.q[2]}: sum ${t.s} > ${th}`], t.ok ? [`<b>Kỷ lục mới: ${t.b}</b>. Từ giờ chỉ thử cạnh ${t.b + 1}.`, `<b>New record: ${t.b}</b>. From now on try only side ${t.b + 1}.`] : ["Không đạt, đi tiếp.", "Too much, move on."], { q: t.q, ok: t.ok, b: t.b, lines: t.ok ? [2, 3] : [2] }); pb = t.b; }); } else push(2, ["Đi qua từng góc", "Go through the corners"], ["Mỗi góc một lần thử.", "One try per corner."], { lines: [1, 2, 3] });
    end([`Cạnh <b>${num(answer)}</b>.`, `Side <b>${numE(answer)}</b>.`], ["Mỗi ô một lần thử, bốn lần tra: <b>O(m · n)</b>.", "One try per cell, four lookups: <b>O(m · n)</b>."], ["Lớn đạt thì nhỏ cũng đạt? Chỉ cần thử <b>vượt kỷ lục thêm 1</b>.", "If large works, small works? Only try to <b>beat the record by 1</b>."], { q: bq, ok: true, lines: [4] });
    return { answer, steps, G: sm ? G : [], m, n, th, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { G, m, n, th, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(46, (W - 16) / n), x0 = W / 2 - (n * u) / 2, y0 = y + 6, q = st.q, c = st.ok ? "g2" : "red"; G.forEach((row, i) => row.forEach((v, j) => { const inq = q && i >= q[0] && i < q[0] + q[2] && j >= q[1] && j < q[1] + q[2]; g.box("c" + i + "_" + j, x0 + (j + 0.5) * u, y0 + (i + 0.5) * u, u - 5, u - 5, { t: String(v), size: v > 99 ? 13 : 16.5, bold: true, r: 7, c: inq ? c : "g0", fill: inq ? "tint" : "pane" }); })); if (q) g.box("q", x0 + (q[1] + q[2] / 2) * u, y0 + (q[0] + q[2] / 2) * u, q[2] * u + 1, q[2] * u + 1, { t: "", r: 9, c, fill: "none", on: true, layer: 2 }); y = y0 + m * u + 8; if (st.b != null) chips("b", [g.t(["kỷ lục: ", "record: "]) + st.b], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([`cạnh ${out}`, `side ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
