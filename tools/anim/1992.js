const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1992, Find All Groups of Farmland. Every group is a full rectangle, so no flood fill is needed. A square is a top-left corner when nothing is planted above it or to its left, and from there two straight walks give the opposite corner. Viewers play, pause, step or scrub, switch language, change speed and try random small fields.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 0, 1, 0], [1, 1, 0, 1, 0], [0, 0, 1, 0, 0], [1, 0, 0, 1, 1], [1, 0, 0, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0, 0], [0, 1, 1], [0, 1, 1]]] },
    ex1: { name: ["Kín cả ruộng", "The whole field"], input: [[[1, 1], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 6), G = arr(m, () => Array(n).fill(0)); for (let q = 12; q--;) { const a = r(0, m - 1), b = r(0, n - 1), c = Math.min(m - 1, a + r(0, 2)), d = Math.min(n - 1, b + r(0, 2)); let ok = true; for (let i = a; i <= c; i++) for (let j = b; j <= d; j++) for (const [x, z] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) if ((G[i + x] || [])[j + z]) ok = false; if (ok) for (let i = a; i <= c; i++) for (let j = b; j <= d; j++) G[i][j] = 1; } return [G];
  },
  code: [
    ["với mỗi ô (i, j) là đất trồng:", "for each planted square (i, j):"],
    ["    ô trên hoặc ô trái cũng là đất trồng:   bỏ qua", "skip it   if the square above or to the left is planted too"],
    ["    từ góc đó đi xuống tới khi hết đất:     hàng cuối r", "    from that corner walk down while planted:     last row r"],
    ["    đi sang phải tới khi hết đất:     cột cuối c", "    walk right while planted:     last column c"],
    ["    ghi nhóm   [i, j, r, c]", "    record the group   [i, j, r, c]"],
    ["trả về mọi nhóm", "return all groups"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, answer = []; let ones = 0, sk = null; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { if (!G[i][j]) continue; ones++; if ((i && G[i - 1][j]) || (j && G[i][j - 1])) { if (!sk) sk = [i, j]; continue; } let a = i, b = j; while (a + 1 < m && G[a + 1][j]) a++; while (b + 1 < n && G[i][b + 1]) b++; answer.push([i, j, a, b]); } const k = answer.length, sm = m <= 7 && n <= 8 && k <= 12;
    push(0, ["Tìm các thửa ruộng", "Find the plots of farmland"], ["Ô xanh là đất trồng. Mỗi nhóm luôn là một <b>hình chữ nhật đặc</b>, các nhóm không chạm cạnh nhau. Ghi góc trên trái và góc dưới phải của từng nhóm.", "Green squares are farmland. Every group is a <b>full rectangle</b>, and groups never share an edge. Give the top left and bottom right corner of each."], { k: 0 });
    push(0, [`Có ${num(k)} thửa`, `There ${k === 1 ? "is" : "are"} ${numE(k)}`], ["Mỗi thửa một màu.", "One colour per plot."], { k });
    push(1, ["Loang như đếm đảo?", "Flood fill, as for islands?"], ["Đúng, nhưng phải đánh dấu ô đã thăm và giữ hàng đợi. Đề đã hứa <b>hình chữ nhật đặc</b>, nên không cần.", "Correct, but it needs visited marks and a queue. The task promises <b>full rectangles</b>, so there is no need."], { k: 0 });
    push(2, ["Ô nào là góc trên trái?", "Which squares are top left corners?"], ["Là đất trồng, mà <b>phía trên và bên trái đều không</b>. Mỗi thửa có đúng một ô như vậy.", "Planted, with <b>nothing planted above or to the left</b>. Each plot has exactly one."], { k: 0, co: true, lines: [0, 1] });
    if (sm) { answer.forEach(([i, j, a, b], z) => { push(2, [`Góc (${i}, ${j}): đi xuống và sang phải`, `Corner (${i}, ${j}): walk down and right`], [`Xuống tới hàng ${a}, sang tới cột ${b}: thửa [${i}, ${j}, ${a}, ${b}].`, `Down to row ${a}, right to column ${b}: plot [${i}, ${j}, ${a}, ${b}].`], { k: z + 1, cur: z, lines: [2, 3, 4] }); if (z === 0 && sk && a + b > i + j) push(2, [`Ô (${sk[0]}, ${sk[1]}): bỏ qua`, `Square (${sk[0]}, ${sk[1]}): skip`], [sk[0] && G[sk[0] - 1][sk[1]] ? "Phía trên cũng là đất trồng, nên thửa này đã ghi rồi." : "Bên trái cũng là đất trồng, nên thửa này đã ghi rồi.", sk[0] && G[sk[0] - 1][sk[1]] ? "The one above is planted, so this plot is already recorded." : "The one to the left is planted, so this plot is already recorded."], { k: z + 1, sk, lines: [1] }); }); if (!k) push(2, ["Không có đất trồng", "No farmland"], ["Không ghi gì.", "Nothing to record."], { k: 0, lines: [0] }); } else push(2, ["Mỗi góc hai lần đi thẳng", "Two straight walks per corner"], ["Tổng số bước không quá số ô đất trồng.", "The steps never exceed the planted squares."], { k, lines: [2, 3, 4] });
    end([`Có <b>${num(k)}</b> thửa.`, `<b>${numE(k)}</b> plot${es(k)}.`], ["Mỗi ô xem một lần: <b>O(m × n)</b>, không cần bộ nhớ phụ.", "Each square once: <b>O(m × n)</b>, no extra memory."], ["Đề hứa <b>hình dạng đặc biệt</b>? Chỉ cần tìm góc, khỏi loang.", "A <b>special shape</b> is promised? Find the corner, no flood fill."], { k, lines: [5] });
    return { answer, steps, G: sm ? G : [], sm, k0: k, L: sm ? answer : [], out: num(k), outE: numE(k), answer };
  },

  draw(st, g, { G, sm, k0, L, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(ruộng quá lớn để vẽ)", "(field too large to draw)"]); else { const m = G.length, n = G[0].length, s = Math.min(46, (W - 30) / n, 240 / m), X = (j) => W / 2 + 8 + (j - (n - 1) / 2) * s, y0 = y + 22, Y = (i) => y0 + (i + 0.5) * s, cl = ["g0", "g1", "g3", "g4", "red", "g2"]; for (let j = 0; j < n; j++) g.text("h" + j, X(j), y0 - 9, String(j), { size: 11.5, c: "soft" }); for (let i = 0; i < m; i++) g.text("v" + i, X(0) - s / 2 - 10, Y(i), String(i), { size: 11.5, c: "soft" }); G.forEach((row, i) => row.forEach((v, j) => { const z = L.findIndex((q) => i >= q[0] && i <= q[2] && j >= q[1] && j <= q[3]), on = z >= 0 && z < st.k, co = st.co && z >= 0 && L[z][0] === i && L[z][1] === j, sk = st.sk && st.sk[0] === i && st.sk[1] === j; g.box(`q${i}_${j}`, X(j), Y(i), s - 3, s - 3, { t: "", r: 4, c: !v ? "line" : on ? cl[z % 6] : "g2", fill: !v ? "none" : co || sk ? "solid" : "tint", on: co || sk, layer: 0 }); })); L.slice(0, st.k).forEach(([i, j, a, b], z) => { const cur = st.cur === z; g.box("o" + z, (X(j) + X(b)) / 2, (Y(i) + Y(a)) / 2, (b - j + 1) * s, (a - i + 1) * s, { t: "", r: 6, c: cl[z % 6], fill: "none", on: true, layer: 1 }); if (cur) { g.box("c" + z, X(j), Y(i), 11, 11, { t: "", r: 5.5, c: cl[z % 6], fill: "solid", layer: 2 }); if (a > i) g.line("dn", X(j), Y(i) + 6, X(j), Y(a), { c: cl[z % 6], w: 3.4, arrow: true, layer: 2 }); if (b > j) g.line("rt", X(j) + 6, Y(i), X(b), Y(i), { c: cl[z % 6], w: 3.4, arrow: true, layer: 2 }); } }); y = y0 + m * s + 12; if (st.k && (st.part >= 2)) chips("l", L.slice(0, st.k).map((q) => `[${q.join(", ")}]`), (_, z) => cl[z % 6] + (st.cur === z ? "!" : ""), { size: 13, h: 26 }); }
    if (st.done) ans([`${out} thửa`, `${outE} plot${k0 === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
