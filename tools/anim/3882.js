const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3882, Minimum XOR Path in a Grid. XOR is not monotone, so the smallest value at a cell may be the wrong one to keep. All values fit under 1024, so keep every reachable value at every cell. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 6, 3], [5, 2, 7], [4, 3, 6]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 4]]] },
    ex1: { name: ["Một hàng", "One row"], input: [[[2, 7, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 3), n = r(1, 3); return [Array.from({ length: m }, () => arr(n, () => r(0, 7)))];
  },
  code: [
    ["tập[0][0] = { grid[0][0] }", "set[0][0] = { grid[0][0] }"],
    ["với mỗi ô (i, j), đi từ trên xuống, trái sang phải:", "for each cell (i, j), top to bottom, left to right:"],
    ["    với mỗi x trong tập ô trên và tập ô trái:", "    for each x in the set above and the set to the left:"],
    ["        thêm  x XOR grid[i][j]  vào tập[i][j]", "        add  x XOR grid[i][j]  to set[i][j]"],
    ["return số nhỏ nhất trong tập ô cuối", "return the smallest number in the last cell's set"],
  ],

  record([G]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, S = G.map((r) => r.map(() => new Set())), lo = G.map((r) => r.map(() => 0)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const v = G[i][j], c = []; if (!i && !j) { S[0][0].add(v); lo[0][0] = v; continue; } if (i) { c.push(lo[i - 1][j] ^ v); S[i - 1][j].forEach((x) => S[i][j].add(x ^ v)); } if (j) { c.push(lo[i][j - 1] ^ v); S[i][j - 1].forEach((x) => S[i][j].add(x ^ v)); } lo[i][j] = Math.min(...c); }
    const T = S.map((r) => r.map((s) => [...s].sort((a, b) => a - b))), answer = T[m - 1][n - 1][0], bad = lo[m - 1][n - 1], path = []; { let i = m - 1, j = n - 1, x = answer; while (true) { path.unshift([i, j]); if (!i && !j) break; x ^= G[i][j]; if (i && S[i - 1][j].has(x)) i--; else j--; } }
    const vs = path.map(([i, j]) => G[i][j]), ex = vs.length < 8 ? vs.join(" XOR ") : "", big = m * n > 12, sh = (a) => a.slice(0, 8).join(", ") + (a.length > 8 ? ", …" : "");
    push(0, ["Đi sang phải hoặc xuống dưới", "Move right or down"], ["Từ góc trên trái tới góc dưới phải. Giá của đường đi là <b>XOR mọi số</b> trên đường.", "From the top left to the bottom right corner. A path costs <b>the XOR of all its numbers</b>."], {});
    push(0, [`Giá nhỏ nhất là ${answer}`, `The cheapest path costs ${answer}`], ex && vs.length > 1 ? [`${ex} = <b>${answer}</b>.`, `${ex} = <b>${answer}</b>.`] : [`Đáp án là <b>${answer}</b>.`, `The answer is <b>${answer}</b>.`], { path: true });
    push(1, ["Mỗi ô chỉ giữ giá nhỏ nhất?", "Keep only the smallest value per cell?"], bad !== answer ? [`Làm vậy ở đây ra <b>${bad}</b>, sai. Với XOR, số lớn lúc này có thể thành <b>số nhỏ</b> ở ô sau.`, `That gives <b>${bad}</b> here, which is wrong. With XOR a large value now may turn <b>small</b> at the next cell.`] : ["Có thể sai: 6 nhỏ hơn 7, nhưng gặp ô mang số 7 thì 6 thành 1 còn <b>7 thành 0</b>.", "It can fail: 6 is less than 7, but at a cell holding 7 the 6 becomes 1 while <b>7 becomes 0</b>."], {});
    push(1, ["Thử mọi đường đi?", "Try every path?"], ["Lưới 31 × 31 đã có hơn <b>10¹⁷</b> đường.", "A 31 × 31 grid already has over <b>10¹⁷</b> paths."], {});
    push(2, ["Có bao nhiêu giá trị khác nhau?", "How many different values exist?"], ["Mọi số nhỏ hơn 1024 nên XOR <b>cũng nhỏ hơn 1024</b>. Vậy giữ hết mọi giá trị là được.", "Every number is below 1024, so any XOR <b>is below 1024 too</b>. We can afford to keep them all."], { k: 1, lines: [0] });
    if (!big) for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { if (!i && !j) continue; const v = G[i][j], src = [i ? T[i - 1][j] : null, j ? T[i][j - 1] : null].filter(Boolean), all = [...new Set(src.flat())].sort((a, b) => a - b); push(2, [`Ô (${i}, ${j}) mang số ${v}`, `Cell (${i}, ${j}) holds ${v}`], [`Tới được từ ${src.length > 1 ? "trên và trái" : i ? "trên" : "trái"}: {${sh(all)}}. XOR với ${v} thành <b>{${sh(T[i][j])}}</b>.`, `Arriving from ${src.length > 1 ? "above and the left" : i ? "above" : "the left"}: {${sh(all)}}. XOR with ${v} gives <b>{${sh(T[i][j])}}</b>.`], { k: i * n + j + 1, at: [i, j], lines: [2, 3] }); }
    end([`Nhỏ nhất ở ô cuối: <b>${answer}</b>.`, `The smallest in the last cell: <b>${answer}</b>.`], ["1000 ô × 1024 giá trị: khoảng <b>1 triệu</b> bước.", "1000 cells × 1024 values: about <b>1 million</b> steps."], ["Không so được cái nào tốt hơn? Nếu số giá trị ít, <b>giữ tất cả</b>.", "Cannot tell which value is better? If there are few of them, <b>keep them all</b>."], { k: m * n, path: true, lines: [4] });
    return { answer, steps, G, T, path, m, n };
  },

  draw(st, g, { G, T, path, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const on = (i, j) => path.some((p) => p[0] === i && p[1] === j), hot = (i, j) => st.at && st.at[0] === i && st.at[1] === j, fr = (i, j) => st.at && ((st.at[0] === i + 1 && st.at[1] === j) || (st.at[0] === i && st.at[1] === j + 1));
    note("gn", ["lưới số", "the grid"], { size: 13 }); table("g", G, (v, i, j) => (hot(i, j) ? "g3!" : st.path && on(i, j) ? "g2!" : ""), { max: 46, h: 32 });
    if (st.k) { note("tn", ["các giá trị XOR tới được ở mỗi ô", "XOR values reachable at each cell"], { size: 13 }); table("t", T.map((r, i) => r.map((s, j) => (i * n + j < st.k ? s.join(" ") : ""))), (v, i, j) => (hot(i, j) ? "g3!" : fr(i, j) ? "g1!" : v === "" ? "" : st.path && i === m - 1 && j === n - 1 ? "g2!" : "g0"), { max: 104, h: 32, size: 14 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
