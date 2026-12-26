const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 289, Game of Life. All cells change at the same moment, so the old state must stay readable. Each cell keeps two bits, the old state in the low one and the new state in the high one, and one last pass drops the old. Viewers play, pause, step or scrub, switch language, change speed and try random grids from 2 by 2 up to 5 by 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1, 0], [1, 1, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]] },
    ex1: { name: ["Thanh ba ô", "A bar of three"], input: [[[0, 1, 0], [0, 1, 0], [0, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 5); return [arr(m, () => arr(n, () => (r(0, 9) < 4 ? 1 : 0)))];
  },
  code: [
    ["với mỗi ô:", "for each cell:"],
    ["    sống = số hàng xóm có bit thấp bằng 1          (trạng thái cũ)", "    live = neighbours whose low bit is 1          (old state)"],
    ["    nếu sống = 3,     hoặc sống = 2 và ô đang sống:", "    if live = 3,     or live = 2 and the cell is alive:"],
    ["        bật bit cao của ô          (thế hệ sau nó sống)", "        turn on the cell's high bit          (alive next time)"],
    ["với mỗi ô:     ô = bit cao          (dịch phải một bit)", "for each cell:     cell = high bit          (shift right by one)"],
  ],

  record([B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = B.length, n = B[0].length, nb = (G, i, j) => { let c = 0; for (let a = Math.max(0, i - 1); a <= Math.min(m - 1, i + 1); a++) for (let b = Math.max(0, j - 1); b <= Math.min(n - 1, j + 1); b++) if ((a !== i || b !== j) && G[a][b] & 1) c++; return c; }, C = B.map((R, i) => R.map((_, j) => nb(B, i, j))), nx = (v, c) => (c === 3 || (c === 2 && v) ? 1 : 0), answer = B.map((R, i) => R.map((v, j) => nx(v, C[i][j]))), W0 = B.map((R) => [...R]), sm = m <= 5 && n <= 6; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) W0[i][j] = nx(W0[i][j], nb(W0, i, j)); const bad = []; W0.forEach((R, i) => R.forEach((v, j) => { if (v !== answer[i][j]) bad.push(i + "_" + j); })); const ty = [["few", (v, c) => v && c < 2, ["Quá ít hàng xóm: chết", "Too few neighbours: it dies"], (c) => [`Ô sống này chỉ có <b>${c}</b> hàng xóm sống.`, `This living cell has only <b>${c}</b> living neighbour${es(c)}.`]], ["stay", (v, c) => v && (c === 2 || c === 3), ["Vừa đủ: sống tiếp", "Just right: it lives on"], (c) => [`Ô sống có <b>${c}</b> hàng xóm sống. Bật bit cao.`, `A living cell with <b>${c}</b> living neighbours. Turn on the high bit.`]], ["many", (v, c) => v && c > 3, ["Quá đông: chết", "Too crowded: it dies"], (c) => [`Ô sống có tới <b>${c}</b> hàng xóm sống.`, `A living cell with <b>${c}</b> living neighbours.`]], ["born", (v, c) => !v && c === 3, ["Ô chết sống lại", "A dead cell comes alive"], () => ["Đúng <b>3</b> hàng xóm sống. Bật bit cao.", "Exactly <b>3</b> living neighbours. Turn on the high bit."]]], EX = []; ty.forEach(([, f, tt, tx]) => { for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (f(B[i][j], C[i][j])) { EX.push({ i, j, tt, tx: tx(C[i][j]) }); return; } }); EX.sort((a, b) => a.i - b.i || a.j - b.j); const lv = (G) => G.flat().reduce((a, b) => a + b, 0);
    push(0, ["Thế hệ tiếp theo của lưới ô sống", "The next generation of a grid of cells"], ["Ô sống ở lại khi có 2 hoặc 3 hàng xóm sống (tính cả đường chéo); ô chết sống lại khi có đúng 3. <b>Mọi ô đổi cùng lúc</b>, ghi ngay trên lưới.", "A living cell stays with 2 or 3 living neighbours (diagonals count); a dead one comes alive with exactly 3. <b>All cells change at once</b>, written into the same grid."], { G: B });
    push(0, ["Lưới của thế hệ sau", "The grid of the next generation"], [`Còn ${num(lv(answer))} ô sống (trước đó ${num(lv(B))}).`, `${numE(lv(answer))} living cell${es(lv(answer))} (it was ${numE(lv(B))}).`], { G: answer });
    push(1, ["Tính ô nào ghi đè luôn ô đó?", "Overwrite each cell as we go?"], bad.length ? [`<b>${num(bad.length)}</b> ô sai: các ô sau đếm nhầm <b>trạng thái mới</b> của hàng xóm. Chép ra lưới thứ hai thì đúng nhưng tốn bộ nhớ.`, `<b>${numE(bad.length)}</b> cell${es(bad.length)} go wrong: later cells count the <b>new state</b> of their neighbours. A second grid would work but costs memory.`] : ["Lưới này tình cờ vẫn đúng. Thường thì các ô sau đếm nhầm <b>trạng thái mới</b> của hàng xóm.", "This grid happens to survive it. Usually later cells count the <b>new state</b> of their neighbours."], { G: W0, bad });
    push(2, ["Cất hai trạng thái trong một ô", "Keep two states in one cell"], ["Bit thấp (bên phải) là trạng thái <b>cũ</b>, bit cao (bên trái) là trạng thái <b>mới</b>. Lúc đếm chỉ đọc bit thấp nên ghi trước không làm rối ai.", "The low bit (right) is the <b>old</b> state, the high bit (left) the <b>new</b> one. Counting reads the low bit only, so early writing disturbs nobody."], { G: B, b: 1, k: 0 });
    if (sm) EX.forEach((e) => push(2, e.tt, e.tx, { G: B, b: 1, k: e.i * n + e.j + 1, at: [e.i, e.j], lines: answer[e.i][e.j] ? [0, 1, 2, 3] : [0, 1, 2] }));
    push(2, ["Xong lượt đầu, ô nào cũng có hai bit", "After the first pass each cell has two bits"], ["11: sống và sống tiếp. 01: đang sống, sẽ chết. 10: đang chết, sẽ sống. 00: chết và vẫn chết.", "11: alive and stays. 01: alive, will die. 10: dead, will live. 00: dead and stays dead."], { G: B, b: 1, k: m * n, lines: [0, 1, 2, 3] });
    push(2, ["Bỏ bit cũ, giữ bit mới", "Drop the old bit, keep the new"], ["Dịch phải một bit: mọi ô chuyển sang thế hệ sau <b>cùng lúc</b>.", "Shift right by one: all cells move to the next generation <b>together</b>."], { G: answer, lines: [4] });
    end([`Thế hệ sau có <b>${num(lv(answer))}</b> ô sống.`, `The next generation has <b>${numE(lv(answer))}</b> living cell${es(lv(answer))}.`], ["Mỗi ô xem 8 hàng xóm: <b>O(m · n)</b>, không cần lưới phụ.", "Each cell looks at 8 neighbours: <b>O(m · n)</b>, with no second grid."], ["Muốn sửa tại chỗ mà vẫn cần giá trị cũ: tìm <b>chỗ trống trong chính ô đó</b> để cất giá trị mới.", "To edit in place while old values are needed, find <b>spare room inside the cell</b> for the new one."], { G: answer });
    return { answer, steps, m, n, sm, C, N: answer, lv: lv(answer), answer };
  },

  draw(st, g, { m, n, sm, C, N, lv }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const u = Math.min(50, (W - 10) / n), x0 = (W - n * u) / 2, X = (j) => x0 + (j + 0.5) * u, y1 = y + 4, Y = (i) => y1 + (i + 0.5) * u, bad = new Set(st.bad || []), A = st.at; st.G.forEach((R, i) => R.forEach((v, j) => { const id = i * n + j, dn = st.b && id < st.k, near = A && Math.abs(A[0] - i) <= 1 && Math.abs(A[1] - j) <= 1, me = A && A[0] === i && A[1] === j, w = bad.has(i + "_" + j), t = st.b ? (dn ? N[i][j] : 0) + "" + v : v ? "1" : ""; g.box("c" + i + "_" + j, X(j), Y(i), u - 4, u - 4, { t, size: 16, bold: true, r: 6, c: w ? "red" : me ? "g1" : v ? "g0" : "soft", fill: v ? "solid" : w || me ? "tint" : "pane", on: me || w }); if (dn && N[i][j]) g.box("d" + i + "_" + j, X(j) + u / 2 - 8, Y(i) - u / 2 + 8, 11, 11, { t: "", r: 5.5, c: "g2", fill: "solid", edge: "pane" }); })); if (A) { const a = Math.max(0, A[0] - 1), b = Math.min(m - 1, A[0] + 1), c = Math.max(0, A[1] - 1), d = Math.min(n - 1, A[1] + 1); g.box("fr", (X(c) + X(d)) / 2, (Y(a) + Y(b)) / 2, (d - c + 1) * u, (b - a + 1) * u, { t: "", r: 8, c: "g1", fill: "none", on: true, layer: 2 }); } y = Y(m - 1) + u / 2 + 6; note("lg", A ? [`${C[A[0]][A[1]]} hàng xóm sống trong khung`, `${C[A[0]][A[1]]} living in the frame around it`] : st.b && st.k ? ["chấm lục: thế hệ sau sẽ sống", "green dot: alive in the next generation"] : [" ", " "], { size: 13, c: A ? "g1" : "g2", bold: !!A }); }
    if (st.done) ans([`${lv} ô sống`, `${lv} living`]);
    g.text("floor", 0, y, "");
  },
};
