const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1020, Number of Enclaves. Turn the question round: instead of asking each cell whether it can get out, walk in from all land cells on the edge at once. What is never reached is trapped. Viewers play, pause, step or scrub, switch language, change speed and try random small maps of land and water.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 1, 0, 0, 0], [0, 1, 1, 0, 1, 1], [0, 0, 1, 0, 0, 0], [0, 0, 0, 0, 1, 0], [0, 1, 0, 1, 1, 0], [0, 0, 0, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]] },
    ex1: { name: ["Ai cũng ra được", "Everyone gets out"], input: [[[0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 6), n = r(1, 7); return [arr(m, () => arr(n, () => (r(0, 2) ? 0 : 1)))];
  },
  code: [
    ["bắt đầu từ mọi ô đất ở mép lưới cùng lúc", "start from all land cells on the edge at once"],
    ["loang sang các ô đất kề cạnh,     đánh dấu ô nào tới được", "spread to land cells next to them,     marking each one reached"],
    ["trả về số ô đất chưa được đánh dấu", "return the number of land cells not marked"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, d = G.map((q) => q.map(() => 0)), L = []; let cur = [], lv = 1; G.forEach((q, i) => q.forEach((v, j) => { if (v && (!i || !j || i === m - 1 || j === n - 1)) { d[i][j] = 1; cur.push([i, j]); } })); while (cur.length) { L.push(cur.length); const nx = []; for (const [i, j] of cur) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < m && z < n && G[x][z] && !d[x][z]) { d[x][z] = lv + 1; nx.push([x, z]); } } cur = nx; lv++; } const land = G.flat().filter(Boolean).length, out = L.reduce((a, b) => a + b, 0), answer = land - out, sm = m <= 8 && n <= 9 && L.length <= 10;
    push(0, ["Bao nhiêu ô đất không thoát ra được?", "How many land cells are trapped?"], ["Từ một ô đất chỉ được bước sang <b>ô đất kề cạnh</b>. Đếm những ô không cách nào đi ra khỏi mép lưới.", "From a land cell you may only step to <b>land right next to it</b>. Count the cells from which the edge can never be left."], { v: 0 });
    push(0, [`${num(answer)} ô bị kẹt`, `${numE(answer)} cell${es(answer)} trapped`], [`Trong ${num(land)} ô đất, ${num(out)} ô ra được.`, `Of ${numE(land)} land cell${es(land)}, ${numE(out)} can get out.`], { v: 99, f: 1 });
    push(1, ["Thử từng ô đất một?", "Test every land cell?"], [`Mỗi ô lại phải tìm đường ra, có khi đi hết cả lưới. Với ${num(m * n)} ô thì tới ${num((m * n) ** 2)} bước, và lưới 500 × 500 thì vô vọng.`, `Each needs its own search, maybe over the whole grid. With ${numE(m * n)} cell${es(m * n)} that is up to ${numE((m * n) ** 2)} steps, and a 500 × 500 grid is hopeless.`], { v: 0 });
    push(2, ["Đi ngược từ ngoài vào", "Walk in from outside"], ["Đường đi hai chiều: ô nào <b>ra được</b> thì cũng <b>đi vào được</b> từ một ô đất ở mép. Vậy loang một lần từ mọi ô ở mép.", "Ways work in both directions: a cell that <b>gets out</b> can be <b>reached from</b> a land cell on the edge. So spread once from all edge cells."], { v: 0 });
    if (sm && L.length) L.forEach((c, k) => push(2, [k ? `Vòng ${k}: thêm ${c} ô` : `${c} ô đất ở mép`, k ? `Round ${k}: ${c} more cell${es(c)}` : `${c} land cell${es(c)} on the edge`], k ? [k === L.length - 1 ? "Không còn ô nào để loang tới nữa." : "Sang ô đất kề cạnh chưa đánh dấu.", k === L.length - 1 ? "Nothing further can be reached." : "On to unmarked land next door."] : ["Những ô này ra được ngay.", "These get out at once."], { v: k + 1, lines: k ? [1] : [0] })); else push(2, L.length ? ["Loang từ mép vào", "Spread in from the edge"] : ["Mép không có ô đất nào", "No land on the edge"], [`Tới được ${num(out)} ô.`, `${numE(out)} cells are reached.`], { v: 99, lines: [0, 1] });
    push(2, [`Còn lại ${num(land)} − ${num(out)} = ${num(answer)} ô`, `Left over: ${numE(land)} − ${numE(out)} = ${numE(answer)}`], ["Ô đất chưa đánh dấu là ô bị kẹt.", "Unmarked land is trapped."], { v: 99, f: 1, lines: [2] });
    end([`Có <b>${num(answer)}</b> ô đất bị kẹt.`, `<b>${numE(answer)}</b> land cell${answer === 1 ? " is" : "s are"} trapped.`], ["Mỗi ô đánh dấu nhiều nhất một lần: <b>O(m · n)</b>.", "Each cell is marked at most once: <b>O(m · n)</b>."], ["Nhiều ô cùng hỏi \"tới được đích không?\" Hãy <b>đi ngược từ đích</b>, một lần cho tất cả.", "Many cells ask \"can I reach the goal?\" <b>Walk back from the goal</b>, once for all."], { v: 99, f: 1 });
    return { answer, steps, G: sm ? G : [], d, m, n, sm, answer };
  },

  draw(st, g, { G, d, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { table("gr", G.map((q, i) => q.map((v, j) => (!v ? "" : st.v && d[i][j] && d[i][j] <= st.v ? "✓" : st.f ? "✗" : ""))), (v, i, j) => { if (!G[i][j]) return "line"; const x = d[i][j]; if (st.v && x && x <= st.v) return "g2" + (x === st.v ? "!" : ""); return st.f ? "red!" : "g4"; }, { max: 42, h: Math.min(38, 260 / m), size: 16 }); y += 4; if (!st.done) note("lg", st.f ? ["đỏ: ô đất bị kẹt; xanh: ra được", "red: trapped land; green: gets out"] : ["ô màu: đất; ô trống: nước", "coloured: land; empty: water"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${answer} ô bị kẹt`, `${answer} trapped`]);
    g.text("floor", 0, y, "");
  },
};
