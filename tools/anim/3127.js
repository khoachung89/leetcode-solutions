const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3127, Make a Square with the Same Color. A 3 by 3 board has only four 2 by 2 blocks. One change is enough exactly when a block does not hold two black and two white cells. Viewers play, pause, step or scrub, switch language, change speed and try random boards of black and white cells.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["B", "W", "B"], ["W", "B", "W"], ["B", "W", "W"]]] },
    ex1: { name: ["Bàn cờ, không được", "A checkerboard, impossible"], input: [[["W", "B", "W"], ["B", "W", "B"], ["W", "B", "W"]]] },
    ex2: { name: ["Có sẵn khối một màu", "A block already in one colour"], input: [[["B", "W", "W"], ["W", "B", "B"], ["W", "B", "B"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(0, 1), G = arr(3, (i) => arr(3, (j) => "BW"[(i + j + a) % 2])); for (let k = r(0, 2); k > 0; k--) G[r(0, 2)][r(0, 2)] = "BW"[r(0, 1)]; return [G];
  },
  code: [
    "def canMakeSquare(self, grid):",
    "    for i in range(2):",
    "        for j in range(2):",
    "            cells = [(i, j), (i, j + 1), (i + 1, j), (i + 1, j + 1)]",
    "            black = sum(grid[r][c] == \"B\" for r, c in cells)",
    "            if black != 2:",
    "                return True",
    "    return False",
  ],

  record([G]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const at = (q) => [[q >> 1, q & 1], [q >> 1, (q & 1) + 1], [(q >> 1) + 1, q & 1], [(q >> 1) + 1, (q & 1) + 1]];
    const C = [0, 1, 2, 3].map((q) => at(q).filter(([i, j]) => G[i][j] === "B").length), hit = C.findIndex((v) => v !== 2), answer = hit >= 0, last = answer ? hit : 3;
    const solid = (H) => [0, 1, 2, 3].some((q) => new Set(at(q).map(([i, j]) => H[i][j])).size === 1);
    let plain = solid(G); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const H = G.map((x) => [...x]); H[i][j] = H[i][j] === "B" ? "W" : "B"; if (solid(H)) plain = true; }
    if (plain !== answer) throw new Error("recorded run differs from trying every change");
    const odd = answer && C[hit] % 4 ? at(hit).find(([i, j]) => G[i][j] === (C[hit] === 1 ? "B" : "W")) : null;
    const nb = [["trên trái", "top left"], ["trên phải", "top right"], ["dưới trái", "bottom left"], ["dưới phải", "bottom right"]];
    const kq = answer ? (odd ? [`Đổi một ô trong khối ${nb[hit][0]} là xong.`, `Change one cell in the ${nb[hit][1]} block and it is done.`] : [`Khối ${nb[hit][0]} đã cùng một màu, không cần đổi.`, `The ${nb[hit][1]} block is already one colour, nothing to change.`]) : ["Khối nào cũng có 2 đen và 2 trắng, phải đổi <b>hai</b> ô.", "Every block has 2 black and 2 white cells, so it takes <b>two</b> changes."];
    push(0, ["Tạo một khối 2 × 2 cùng màu", "Make a 2 × 2 block of one colour"], ["B là đen (vẽ màu tím), W là trắng. Được đổi màu <b>nhiều nhất một ô</b>. Có tạo được khối 2 × 2 cùng màu không?", "B is black (drawn in purple), W is white. You may change <b>at most one cell</b>. Can some 2 × 2 block become one colour?"], { k: 0 });
    push(0, answer ? ["Đáp án: được", "The answer: yes"] : ["Đáp án: không được", "The answer: no"], kq, { k: 0, fr: answer ? hit : -1, odd: true });
    push(1, ["Thử đổi từng ô một?", "Try changing every cell?"], ["9 cách đổi, cộng cả không đổi là 10 bảng. Mỗi bảng xem 4 khối: tới <b>40</b> lần kiểm tra, mà phần lớn lặp lại y hệt.", "9 changes plus no change make 10 boards. With 4 blocks each, that is up to <b>40</b> checks, most of them repeats."], { k: 0 });
    push(1, ["Chỉ có 4 khối, đếm ô đen", "Only 4 blocks: count the black cells"], ["0 hay 4 ô đen: đã cùng màu. 1 hay 3: đổi ô lẻ loi. Chỉ <b>đúng 2</b> là không cứu được. Vậy tìm khối có số ô đen <b>khác 2</b>.", "0 or 4 black: already one colour. 1 or 3: change the odd one out. Only <b>exactly 2</b> is hopeless. So look for a count <b>other than 2</b>."], { k: 0, cnt: true });
    push(2, ["Xét khối trên trái trước", "Start with the top left block"], ["Lần lượt: trên trái, trên phải, dưới trái, dưới phải.", "In order: top left, top right, bottom left, bottom right."], { k: 0, cnt: true, fr: 0, lines: [1, 2] });
    for (let q = 0; q <= last; q++) { const v = C[q], ok = v !== 2; push(2, ok ? [`Khối ${nb[q][0]}: ${v} ô đen, được`, `The ${nb[q][1]} block: ${v} black, yes`] : [`Khối ${nb[q][0]}: 2 đen, 2 trắng`, `The ${nb[q][1]} block: 2 black, 2 white`], ok ? [v % 4 ? `Chỉ một ô ${v === 1 ? "đen" : "trắng"} lẻ loi, đổi nó là xong. Dừng.` : "Bốn ô đã cùng màu. Dừng.", v % 4 ? `Just one ${v === 1 ? "black" : "white"} cell is the odd one out, change it. Stop.` : "All four are already the same. Stop."] : [`Phải đổi hai ô, <b>không được</b>. ${q < 3 ? "Sang khối kế tiếp." : "Hết khối để thử."}`, `It needs two changes, <b>not allowed</b>. ${q < 3 ? "On to the next block." : "No blocks left."}`], { k: q + 1, cnt: true, fr: q, odd: ok, lines: ok ? [3, 4, 5, 6] : [3, 4, 5] }); }
    end(answer ? [`${kq[0]} <b>true</b>.`, `${kq[1]} <b>true</b>.`] : ["Cả bốn khối đều 2 đen 2 trắng: <b>false</b>.", "All four blocks are 2 black and 2 white: <b>false</b>."], ["Luôn chỉ 4 khối, mỗi khối 4 ô: <b>O(1)</b>.", "Always 4 blocks of 4 cells: <b>O(1)</b>."], ["Đừng mô phỏng từng lần đổi. <b>Đếm</b> xem còn thiếu bao nhiêu lần đổi, rồi so với số lần cho phép.", "Do not simulate each change. <b>Count</b> how many changes are needed and compare with what is allowed."], { k: last + 1, cnt: true, fr: answer ? hit : -1, odd: true, lines: answer ? [6] : [7] });
    return { answer, steps, G, C, odd, nb };
  },

  draw(st, g, { G, C, odd, nb, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const T = table("c", G, (v) => (v === "B" ? "g3" : "line"), { max: 54, h: 54, size: 20 });
    if (st.fr >= 0) g.box("fr", (T.X(st.fr & 1) + T.X((st.fr & 1) + 1)) / 2, (T.Y(st.fr >> 1) + T.Y((st.fr >> 1) + 1)) / 2, 110, 110, { t: "", r: 10, c: st.k > st.fr || !st.cnt ? (C[st.fr] === 2 ? "red" : "g2") : "g1", fill: "none", on: true, layer: 2 });
    if (st.odd && odd) g.box("od", T.X(odd[1]), T.Y(odd[0]), 38, 38, { t: "", r: 19, c: "g1", fill: "none", on: true, layer: 2 });
    y += 8;
    if (st.cnt) {
      note("h", ["số ô đen của từng khối", "black cells in each block"], { size: 14 });
      const c = Math.min(92, (W - 8) / 4), X = (i) => W / 2 + (i - 1.5) * c;
      C.forEach((v, q) => { const seen = q < st.k; g.box("k" + q, X(q), y + 18, 44, 34, { t: seen ? v : "?", size: 18, bold: true, r: 7, ...look(!seen ? (q === st.fr ? "g1" : "line") : v === 2 ? "red" : "g2#") }); g.text("kt" + q, X(q), y + 46, nb[q], { size: 12.5 }); });
      y += 60;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
