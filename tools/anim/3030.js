const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3030, Find the Grid of Region Average. Instead of asking which regions hold a pixel, let every valid 3 by 3 window hand its average to its nine cells. Each cell then only divides its total by its count. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of gray levels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 6, 7, 10], [8, 9, 10, 10], [11, 12, 13, 10], [12, 12, 20, 11]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[10, 20, 30], [15, 25, 35], [20, 30, 40], [25, 35, 45]], 12] },
    ex1: { name: ["Không vùng nào hợp lệ", "No valid region"], input: [[[5, 6, 7], [8, 9, 10], [11, 12, 13]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 4), n = r(3, 5), b = r(5, 40); return [arr(m, () => arr(n, () => b + r(0, 6) + (r(1, 14) === 1 ? 9 : 0))), r(5, 7)];
  },
  code: [
    ["tổng = 0,     lần = 0 ở mọi ô", "total = 0,     count = 0 in every cell"],
    ["với mỗi cửa sổ 3 × 3:", "for each 3 × 3 window:"],
    ["    có hai ô kề cạnh chênh nhau hơn ngưỡng:   bỏ qua", "    two adjacent cells differ by more than the threshold:   skip"],
    ["    tb = ⌊tổng 9 ô / 9⌋", "    avg = ⌊sum of 9 cells / 9⌋"],
    ["    ở cả 9 ô:   tổng += tb,     lần += 1", "    in all 9 cells:   total += avg,     count += 1"],
    ["mỗi ô:   ⌊tổng / lần⌋,     hoặc giữ nguyên khi lần = 0", "each cell:   ⌊total / count⌋,     or unchanged when count = 0"],
  ],

  record([G, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 6 && n <= 6, S = G.map((w) => w.map(() => 0)), C = G.map((w) => w.map(() => 0)), T = []; const look2 = () => S.map((w, i) => w.map((v, j) => (C[i][j] ? `${v}/${C[i][j]}` : "–"))); let ok = 0; for (let a = 0; a + 2 < m; a++) for (let b = 0; b + 2 < n; b++) { let bad = null, s = 0; for (let i = a; i < a + 3 && !bad; i++) for (let j = b; j < b + 3 && !bad; j++) { if (i < a + 2 && Math.abs(G[i][j] - G[i + 1][j]) > K) bad = [i, j, i + 1, j]; else if (j < b + 2 && Math.abs(G[i][j] - G[i][j + 1]) > K) bad = [i, j, i, j + 1]; } let v = 0; if (!bad) { ok++; for (let i = a; i < a + 3; i++) for (let j = b; j < b + 3; j++) s += G[i][j]; v = Math.floor(s / 9); for (let i = a; i < a + 3; i++) for (let j = b; j < b + 3; j++) { S[i][j] += v; C[i][j]++; } } if (sm) T.push({ a, b, bad, s, v, N: look2() }); } const answer = G.map((w, i) => w.map((v, j) => (C[i][j] ? Math.floor(S[i][j] / C[i][j]) : v)));
    push(0, ["Làm mờ ảnh theo các vùng 3 × 3", "Blur the image by 3 × 3 regions"], [`Cửa sổ 3 × 3 là <b>vùng</b> nếu mọi cặp ô kề cạnh chênh nhau ≤ <b>${K}</b>.`, `A 3 × 3 window is a <b>region</b> if all adjacent cells differ by at most <b>${K}</b>.`], {});
    push(0, ["Mỗi ô thành trung bình các vùng của nó", "Each cell averages its regions"], [`Có <b>${num(ok)}</b> vùng. Ô không thuộc vùng nào giữ nguyên.`, `There ${ok === 1 ? "is" : "are"} <b>${numE(ok)}</b> region${es(ok)}. A cell in none stays as it is.`], { res: true });
    push(1, ["Với mỗi ô, đi tìm các vùng chứa nó?", "Look for the regions of each cell?"], ["Một vùng bị kiểm lại tới <b>9 lần</b>, và code rối.", "A region would be checked up to <b>9 times</b>, with messy code."], {});
    push(2, ["Đảo lại: vùng phát giá trị cho ô", "Turn it around: regions give out values"], ["Mỗi ô nhớ <b>tổng</b> và <b>số lần</b> nhận.", "Each cell keeps a <b>total</b> and a <b>count</b>."], { N: sm ? G.map((w) => w.map(() => "–")) : null, lines: [0] });
    T.forEach((t) => push(2, t.bad ? ["Không phải vùng", "Not a region"] : [`Là vùng: trung bình ${t.v}`, `A region: average ${t.v}`], t.bad ? [`${G[t.bad[0]][t.bad[1]]} và ${G[t.bad[2]][t.bad[3]]} chênh <b>${Math.abs(G[t.bad[0]][t.bad[1]] - G[t.bad[2]][t.bad[3]])}</b> > ${K}. Bỏ qua.`, `${G[t.bad[0]][t.bad[1]]} and ${G[t.bad[2]][t.bad[3]]} differ by <b>${Math.abs(G[t.bad[0]][t.bad[1]] - G[t.bad[2]][t.bad[3]])}</b> > ${K}. Skip.`] : [`⌊${t.s} / 9⌋ = <b>${t.v}</b>, cộng vào cả 9 ô.`, `⌊${t.s} / 9⌋ = <b>${t.v}</b>, added to all 9 cells.`], { ...t, lines: t.bad ? [1, 2] : [1, 3, 4] })); if (!sm) push(2, ["Xét từng cửa sổ", "Check each window"], ["Mỗi cửa sổ: 12 cặp kề và 9 ô.", "Each window: 12 adjacent pairs and 9 cells."], { lines: [1, 2, 3, 4] });
    push(2, ["Chia tổng cho số lần", "Divide totals by counts"], ["Làm tròn xuống. Ô chưa nhận gì thì <b>giữ nguyên</b>.", "Round down. A cell that got nothing <b>stays</b>."], { N: sm ? look2() : null, res: true, lines: [5] });
    end([`Đã có ảnh mới từ <b>${num(ok)}</b> vùng.`, `The new image uses <b>${numE(ok)}</b> region${es(ok)}.`], ["Mỗi cửa sổ tốn hằng số: <b>O(m × n)</b>.", "Constant work per window: <b>O(m × n)</b>."], ["Hỏi \"ai <b>chứa</b> tôi?\" khó thì đảo lại: người chứa <b>phát</b> cho tôi.", "If \"who <b>holds</b> me?\" is hard, flip it: let the holders <b>hand out</b>."], { res: true, lines: [5] });
    return { answer, steps, G, K, sm, C, answer };
  },

  draw(st, g, { G, K, sm, C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(ảnh quá lớn để vẽ)", "(image too large to draw)"]); else { const o = { max: 44, h: 28, size: 15 }, on = st.a != null, inn = (i, j) => on && i >= st.a && i < st.a + 3 && j >= st.b && j < st.b + 3, bd = (i, j) => st.bad && ((st.bad[0] === i && st.bad[1] === j) || (st.bad[2] === i && st.bad[3] === j)); note("gn", ["ảnh gốc:", "original image:"], { size: 13 }); table("t", G, (_, i, j) => (bd(i, j) ? "red#" : inn(i, j) ? (st.bad ? "red" : "g1!") : ""), o); if (st.N) { note("nn", ["tổng / số lần của mỗi ô:", "total / count of each cell:"], { size: 13 }); table("n", st.N, (v, i, j) => (inn(i, j) && !st.bad ? "g0!" : v === "–" ? "-" : "g0"), { max: 48, h: 26, size: 13 }); } if (st.res) { note("rn", ["ảnh mới:", "new image:"], { size: 13 }); table("r", answer, (_, i, j) => (C[i][j] ? "g2" : ""), o); } chips("z", [[`ngưỡng: ${K}`, `threshold: ${K}`]], () => "soft", { size: 13 }); }
    if (st.done && !sm) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
