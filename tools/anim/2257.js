const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2257, Count Unguarded Cells in the Grid. Do not follow each guard. Sweep every row and column in four directions while carrying one yes or no, a guard switches it on, a wall switches it off, and an empty cell is seen while it is on. Viewers play, pause, step or scrub, switch language, change speed and try random small grids with guards and walls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 5, [[1, 1], [3, 4]], [[1, 3], [2, 1], [3, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 6, [[0, 0], [1, 1], [2, 3]], [[0, 1], [2, 2], [1, 4]]] },
    ex1: { name: ["Bị tường vây kín", "Walled in on all sides"], input: [3, 3, [[1, 1]], [[0, 1], [1, 0], [2, 1], [1, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(1, 5), n = r(m === 1 ? 2 : 1, 5), q = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) q.push([i, j]); for (let i = q.length - 1; i > 0; i--) { const j = r(0, i); [q[i], q[j]] = [q[j], q[i]]; } const a = r(1, Math.min(3, q.length)), b = Math.min(q.length - a, r(0, 5)); return [m, n, q.slice(0, a), q.slice(a, a + b)];
  },
  code: [
    ["đặt lính gác và tường lên lưới", "put guards and walls on the grid"],
    ["với mỗi hàng theo hai chiều,   mỗi cột theo hai chiều:     nhìn = tắt", "for each row both ways,   each column both ways:     seeing = off"],
    ["    gặp lính gác:   nhìn = bật;     gặp tường:   nhìn = tắt", "    a guard:   seeing = on;     a wall:   seeing = off"],
    ["    ô trống mà nhìn đang bật:   đánh dấu bị thấy", "    an empty cell while seeing is on:   mark it as seen"],
    ["trả về số ô trống chưa bị đánh dấu", "return the number of unmarked empty cells"],
  ],

  record([m, n, Q, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const K = Array.from({ length: m }, () => Array(n).fill(0)); Q.forEach(([a, b]) => { K[a][b] = 1; }); V.forEach(([a, b]) => { K[a][b] = 2; }); const sm = m <= 7 && n <= 7, T = [], cp = () => (sm ? K.map((q) => [...q]) : null), sw = (L) => { let on = false; const nw = []; for (const [a, b] of L) { const v = K[a][b]; if (v === 1) on = true; else if (v === 2) on = false; else if (on && v === 0) { K[a][b] = 3; nw.push(a * n + b); } } return nw; }, row = (i) => Array.from({ length: n }, (_, j) => [i, j]), col = (j) => Array.from({ length: m }, (_, i) => [i, j]); const K0 = cp(); for (let i = 0; i < m; i++) { const nw = sw(row(i)); if (sm) T.push({ d: "→", i, nw, K: cp() }); } [["←", () => { const q = []; for (let i = 0; i < m; i++) q.push(...sw(row(i).reverse())); return q; }], ["↓", () => { const q = []; for (let j = 0; j < n; j++) q.push(...sw(col(j))); return q; }], ["↑", () => { const q = []; for (let j = 0; j < n; j++) q.push(...sw(col(j).reverse())); return q; }]].forEach(([d, f]) => { const nw = f(); if (sm) T.push({ d, nw, K: cp() }); }); const answer = K.reduce((a, q) => a + q.filter((v) => v === 0).length, 0), KF = cp(), nx = { "←": ["từ phải sang trái", "right to left"], "↓": ["từ trên xuống", "top to bottom"], "↑": ["từ dưới lên", "bottom to top"] }, em = m * n - Q.length - V.length;
    push(0, ["Ô nào không ai canh?", "Which cells are not guarded?"], ["Lính gác (★) nhìn thẳng <b>bốn hướng</b> cho tới khi bị tường hoặc lính khác chắn.", "A guard (★) looks straight in <b>four directions</b> until a wall or another guard blocks the view."], { K: K0 });
    push(0, [`Có ${num(answer)} ô không ai thấy`, `${numE(answer)} cell${es(answer)} unseen`], [`Trong ${num(em)} ô trống.`, `Out of ${numE(em)} empty cell${es(em)}.`], { K: KF, fin: true });
    push(1, ["Đi theo tia nhìn của từng lính?", "Follow every guard's view?"], ["Được, nhưng nhiều lính cùng nhìn dọc một hành lang dài thì <b>đi lại cùng một chỗ</b> rất nhiều lần.", "It works, but many guards along one long corridor make us <b>walk the same cells</b> over and over."], { K: K0 });
    push(2, ["Quét cả hàng với một công tắc", "Sweep a line with one switch"], ["Mỗi ô chỉ cần biết <b>vật chắn gần nhất phía sau</b>: là lính thì bị thấy, là tường thì không.", "A cell only needs <b>the nearest thing behind it</b>: a guard means seen, a wall means not."], { K: K0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.d === "→" ? [`Hàng ${t.i}, từ trái sang phải`, `Row ${t.i}, left to right`] : [`Quét ${nx[t.d][0]}`, `Sweep ${nx[t.d][1]}`], t.nw.length ? [`Thêm <b>${t.nw.length}</b> ô bị thấy.`, `<b>${t.nw.length}</b> more cell${es(t.nw.length)} seen.`] : ["Không thêm ô nào.", "No new cell."], { K: t.K, d: t.d, nw: t.nw, r0: t.i ?? null, lines: [1, 2, 3] })); else push(2, ["Bốn lượt quét", "Four sweeps"], ["Mỗi ô chỉ bị chạm bốn lần.", "Each cell is touched four times."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> ô không ai thấy.`, `<b>${numE(answer)}</b> cell${es(answer)} unseen.`], ["Bốn lượt qua lưới: <b>O(m·n)</b>.", "Four passes over the grid: <b>O(m·n)</b>."], ["Nhiều tia trùng nhau? <b>Quét theo hàng và cột</b>, mang theo trạng thái.", "Many overlapping rays? <b>Sweep lines</b> and carry a state."], { K: KF, fin: true, lines: [4] });
    return { answer, steps, m, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { m, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const s = Math.min(46, (W - 40) / n, 260 / m), x0 = W / 2 - (s * n) / 2, X = (j) => x0 + (j + 0.5) * s, yt = y + s / 2 + 2, Y = (i) => yt + i * s, nw = st.nw || []; for (let i = 0; i < m; i++) { if (st.r0 === i) g.text("rw", x0 - 11, Y(i), "→", { size: 17, bold: true, c: "g1" }); for (let j = 0; j < n; j++) { const v = st.K[i][j], q = nw.includes(i * n + j); g.box(`c${i}_${j}`, X(j), Y(i), s - 4, s - 4, { t: v === 1 ? "★" : q ? st.d : "", size: v === 1 ? 19 : 18, bold: true, r: 5, c: v === 1 ? "g0" : v === 2 ? "soft" : v === 3 ? "g1" : st.fin ? "g2" : "line", fill: v === 2 || v === 1 ? "solid" : v === 3 ? "tint" : st.fin ? "tint" : "pane", on: q || (st.fin && v === 0) }); } } y = yt + (m - 1) * s + s / 2 + 6; note("lg", ["★ lính gác, xám: tường, cam: bị thấy", "★ guard, grey: wall, orange: seen"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} ô`, `${outE} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
