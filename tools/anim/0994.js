const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 994, Rotting Oranges. All rotten oranges spread at the same moment. So put every one of them into the first ring, then each new ring of the search is exactly one minute. Viewers play, pause, step or scrub, switch language, change speed and try random small crates of oranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1, 1, 1, 0], [1, 1, 0, 1, 1], [0, 1, 0, 0, 1], [1, 1, 1, 1, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]] },
    ex1: { name: ["Có quả không bao giờ thối", "One never rots"], input: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 6); return [arr(m, () => arr(n, () => (r(0, 6) === 0 ? 2 : r(0, 3) ? 1 : 0)))];
  },
  code: [
    ["lớp 0 = mọi quả đã thối,     tươi = số quả tươi", "ring 0 = all rotten oranges,     fresh = number of fresh ones"],
    ["trong khi lớp còn quả và tươi > 0:", "while the ring is not empty and fresh > 0:"],
    ["    lớp mới = các quả tươi kề lớp này,     cho chúng thối,     tươi giảm theo", "    new ring = fresh ones next to this ring,     they rot,     fresh goes down"],
    ["    phút + 1", "    minute + 1"],
    ["tươi = 0:     trả về phút", "fresh = 0:     return minutes"],
    ["còn quả tươi:     trả về −1", "some still fresh:     return −1"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, bfs = (src) => { const d = G.map((q) => q.map(() => -1)), L = []; let cur = src; src.forEach(([i, j]) => { d[i][j] = 0; }); let t = 0; while (cur.length) { const nx = []; for (const [i, j] of cur) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < m && z < n && G[x][z] === 1 && d[x][z] < 0) { d[x][z] = t + 1; nx.push([x, z]); } } if (nx.length) L.push(nx.length); cur = nx; t++; } return { d, L }; }, src = []; let fr = 0; G.forEach((q, i) => q.forEach((v, j) => { if (v === 2) src.push([i, j]); if (v === 1) fr++; })); const { d, L } = bfs(src), got = L.reduce((a, b) => a + b, 0), answer = got === fr ? L.length : -1, one = src.length > 1 ? bfs(src.slice(0, 1)) : null, ot = one ? one.L.length : 0, og = one ? one.L.reduce((a, b) => a + b, 0) : 0, sm = m <= 7 && n <= 8 && L.length <= 12;
    push(0, ["Bao nhiêu phút thì thối hết?", "How many minutes until all are rotten?"], [`${num(fr)} quả tươi, ${num(src.length)} quả thối (đậm). Mỗi phút, quả thối làm thối các quả tươi <b>kề cạnh</b>.`, `${numE(fr)} fresh orange${es(fr)}, ${numE(src.length)} rotten (dark). Each minute a rotten one spoils the fresh ones <b>right beside it</b>.`], { v: 0 });
    push(0, answer < 0 ? ["Không bao giờ hết: −1", "Never: −1"] : [`Sau ${num(answer)} phút`, `After ${numE(answer)} minute${es(answer)}`], answer < 0 ? [`${num(fr - got)} quả không bị lan tới.`, `${numE(fr - got)} of them cannot be reached.`] : ["Con số trên mỗi quả là phút nó bị thối.", "The number on each orange is the minute it rots."], { v: 99, f: 1 });
    push(1, ["Lan từ từng quả thối một?", "Spread from one rotten orange at a time?"], one && (ot !== answer || og !== got) ? [`Chỉ từ quả thối đầu tiên thì mất ${num(ot)} phút${og < got ? " mà còn không tới hết" : ""}: <b>sai</b>, vì mọi quả thối lan <b>cùng lúc</b>.`, `From the first rotten one alone it takes ${numE(ot)} minute${es(ot)}${og < got ? " and does not even reach all" : ""}: <b>wrong</b>, since all spread <b>at the same time</b>.`] : ["Mọi quả thối lan <b>cùng lúc</b>. Tính riêng từng quả rồi ghép lại thì vừa chậm vừa dễ sai.", "All rotten ones spread <b>at the same time</b>. Doing them one by one and combining is slow and easy to get wrong."], { v: 0 });
    push(2, ["Đưa tất cả vào lớp đầu tiên", "Put them all into the first ring"], ["Lan ra từng lớp như sóng, xuất phát từ mọi quả thối cùng một lúc. <b>Mỗi lớp là đúng một phút.</b>", "Spread ring by ring like waves, starting from every rotten orange at once. <b>Each ring is exactly one minute.</b>"], { v: 0, s: 1, lines: [0] });
    if (sm) { let lf = fr; L.forEach((c, k) => { lf -= c; push(2, [`Phút ${k + 1}: thêm ${c} quả thối`, `Minute ${k + 1}: ${c} more rotten`], [`Còn ${num(lf)} quả tươi.`, `${numE(lf)} fresh left.`], { v: k + 1, lines: [1, 2, 3] }); }); } else push(2, ["Lan từng lớp", "Ring by ring"], [`${num(L.length)} lớp.`, `${numE(L.length)} rings.`], { v: 99, lines: [1, 2, 3] });
    push(2, answer < 0 ? [`Còn ${num(fr - got)} quả tươi, không lan được nữa`, `${numE(fr - got)} still fresh, and no way on`] : ["Không còn quả tươi", "No fresh ones left"], answer < 0 ? ["Không quả thối nào kề chúng, và sẽ không bao giờ có.", "No rotten orange is beside them, and there never will be."] : [`Mất ${num(answer)} phút.`, `It took ${numE(answer)} minute${es(answer)}.`], { v: 99, f: 1, lines: [answer < 0 ? 5 : 4] });
    end([answer < 0 ? "<b>−1</b>: có quả không bao giờ thối." : `Sau <b>${num(answer)}</b> phút.`, answer < 0 ? "<b>−1</b>: some never rot." : `After <b>${numE(answer)}</b> minute${es(answer)}.`], ["Mỗi ô vào một lớp nhiều nhất một lần: <b>O(m · n)</b>.", "Each cell joins a ring at most once: <b>O(m · n)</b>."], ["Nhiều nguồn lan cùng lúc? <b>Cho tất cả vào hàng đợi từ đầu</b>, rồi lan như một nguồn.", "Many sources at once? <b>Queue them all at the start</b>, then spread as if from one."], { v: 99, f: 1 });
    return { answer, steps, G: sm ? G : [], d, m, n, sm, answer };
  },

  draw(st, g, { G, d, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(46, (W - 12) / n, 270 / m), X = (j) => W / 2 + (j - (n - 1) / 2) * u, y0 = y + u / 2, Y = (i) => y0 + i * u; G.forEach((q, i) => q.forEach((v, j) => { g.box("s" + i + "." + j, X(j), Y(i), u - 3, u - 3, { r: 6, c: "line", fill: "pane", layer: 0 }); if (!v) return; const t = d[i][j], rot = v === 2 || (st.v && t > 0 && t <= st.v), now = st.v && t === st.v, D = u - 11; g.box("o" + i + "." + j, X(j), Y(i), D, D, { t: rot ? String(v === 2 ? 0 : t) : st.f ? "✗" : "", size: Math.min(16, u * 0.4), bold: true, r: D / 2, c: rot ? (now ? "red" : "ink") : st.f ? "g2" : "g1", fill: rot ? "solid" : "tint", on: !!now || (st.s && v === 2) || (st.f && !rot) }); })); y = y0 + m * u - u / 2 + 6; if (!st.done) note("lg", ["số: phút bị thối; cam nhạt: còn tươi", "number: minute it rots; light: still fresh"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`${answer} phút`, `${answer} minute${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
