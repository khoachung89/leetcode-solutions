const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1162, As Far from Land as Possible. Let all land cells spread at the same time. Each water cell is reached first by its nearest land, so the last ring reached is the farthest water. Viewers play, pause, step or scrub, switch language, change speed and try random small square maps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 1], [0, 0, 0, 0, 0], [0, 1, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0, 1], [0, 0, 0], [1, 0, 1]]] },
    ex1: { name: ["Đất ở một góc", "Land in one corner"], input: [[[1, 0, 0], [0, 0, 0], [0, 0, 0]]] },
    ex2: { name: ["Không có đất", "No land"], input: [[[0, 0], [0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6), q = r(1, 8); return [arr(n, () => arr(n, () => (r(0, q) ? 0 : 1)))];
  },
  code: [
    ["mọi ô đất vào hàng đợi với khoảng cách 0", "all land cells enter the queue with distance 0"],
    ["không có đất,     hoặc không có nước:     trả về −1", "no land,     or no water:     return −1"],
    ["lấy ô ra khỏi hàng đợi,     với mỗi ô kề chưa tới:", "take a cell from the queue,     for each neighbour not reached yet:"],
    ["    khoảng cách = của ô này + 1,     vào hàng đợi", "    distance = this cell's + 1,     add it to the queue"],
    ["trả về khoảng cách của ô cuối cùng", "return the distance of the last cell"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = A.map((x) => x.map((v) => (v ? 0 : -1))), ls = []; A.forEach((x, i) => x.forEach((v, j) => { if (v) ls.push([i, j]); })); const bad = !ls.length || ls.length === n * n, LV = [ls]; let cur = ls; while (cur.length && !bad) { const nx = []; for (const [a, b] of cur) for (const [c, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = a + c, z = b + d; if (x >= 0 && x < n && z >= 0 && z < n && D[x][z] < 0) { D[x][z] = D[a][b] + 1; nx.push([x, z]); } } if (nx.length) LV.push(nx); cur = nx; } const mx = LV.length - 1, answer = bad ? -1 : mx, sm = n <= 9, far = bad ? null : LV[mx];
    push(0, ["Ô nước nào xa đất nhất?", "Which water cell is farthest from land?"], ["1 là đất, 0 là nước. Với mỗi ô nước, lấy khoảng cách tới <b>đất gần nhất</b> (đi 4 hướng). Tìm giá trị <b>lớn nhất</b>.", "1 is land, 0 is water. For each water cell take the distance to its <b>nearest land</b> (4 directions). Find the <b>largest</b>."], { d: 0 });
    push(0, bad ? ["Trả về −1", "Return −1"] : [`Xa nhất là ${num(answer)}`, `The farthest is ${numE(answer)}`], bad ? [ls.length ? "Không có ô nước nào." : "Không có ô đất nào.", ls.length ? "There is no water." : "There is no land."] : [far.length === 1 ? `Ở ô (${far[0].join(", ")}).` : `Có ${num(far.length)} ô như vậy.`, far.length === 1 ? `At cell (${far[0].join(", ")}).` : `${numE(far.length)} cells are that far.`], { d: 0, f: bad ? 0 : 1 });
    push(1, ["Từ mỗi ô nước, đi tìm đất?", "Search for land from each water cell?"], [`Mỗi ô nước loang ra cả lưới: với lưới 100 × 100 là tới <b>100 triệu</b> bước.`, `Every water cell floods the whole grid: up to <b>100 million</b> steps on a 100 × 100 map.`], { d: 0 });
    push(2, ["Đảo lại: đất loang ra nước", "Turn it round: let the land spread"], ["<b>Mọi ô đất cùng loang một lúc</b>. Ô nước bị chạm lần đầu ở bước nào thì đất gần nhất cách nó bấy nhiêu.", "<b>All land cells spread together</b>. The step at which a water cell is first touched is its distance to the nearest land."], { d: 0, z: 1, lines: [0] });
    if (bad) push(2, ls.length ? ["Không có nước", "There is no water"] : ["Không có đất để loang", "There is no land to spread from"], ["Trả về −1.", "Return −1."], { d: 0, lines: [1] }); else if (mx <= 12) for (let q = 1; q <= mx; q++) push(2, [`Bước ${q}: thêm ${LV[q].length} ô`, `Step ${q}: ${LV[q].length} more cell${es(LV[q].length)}`], [q === mx ? "Hết nước. Đây là các ô <b>xa đất nhất</b>." : `Các ô này cách đất gần nhất ${q} bước.`, q === mx ? "No water is left. These are the <b>farthest</b> cells." : `These are ${q} step${es(q)} from the nearest land.`], { d: q, z: 1, cu: 1, lines: q === mx ? [2, 3, 4] : [2, 3] }); else push(2, ["Loang từng vòng", "Spread ring by ring"], [`Sau ${num(mx)} bước thì hết nước.`, `After ${numE(mx)} steps no water is left.`], { d: mx, z: 1, lines: [2, 3, 4] });
    end(bad ? ["Kết quả: <b>−1</b>.", "The answer: <b>−1</b>."] : [`Xa nhất: <b>${num(answer)}</b>.`, `The farthest: <b>${numE(answer)}</b>.`], ["Mỗi ô vào hàng đợi một lần: <b>O(n²)</b>.", "Each cell enters the queue once: <b>O(n²)</b>."], ["\"Gần nguồn nào nhất?\" cho mọi ô: cho <b>mọi nguồn xuất phát cùng lúc</b>.", "\"Which source is nearest?\" for every cell: start from <b>all sources at once</b>."], { d: bad ? 0 : mx, z: 1, f: bad ? 0 : 1 });
    return { answer, steps, A: sm ? A : [[0]], D, mx, sm, bad, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, D, mx, sm, bad, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(the grid is too large to draw)"]); else { const n = A.length, c = Math.min(46, (W - 14) / n), x0 = W / 2 - (n * c) / 2, y0 = y + 4, C = ["g0", "g3", "g1"]; A.forEach((row, i) => row.forEach((v, j) => { const d = D[i][j], sh = st.z && d >= 0 && d <= st.d, cu = st.cu && d === st.d, far = st.f && d === mx && !bad; g.box("c" + i + "_" + j, x0 + (j + 0.5) * c, y0 + (i + 0.5) * c, c - 4, c - 4, { t: v ? (sh && !bad ? "0" : "") : sh ? String(d) : "", size: 16, bold: true, r: 7, c: v ? "g4" : far ? "g2" : sh ? C[d % 3] : "g0", fill: v ? "solid" : sh || far ? "tint" : "pane", on: !!cu || !!far }); })); y = y0 + n * c + 10; chips("lg", [g.t(["đất", "land"]), g.t(["nước", "water"])], (v, i) => (i ? "g0" : "g4#"), { size: 13, h: 25 }); }
    if (st.done) ans(bad ? "−1" : [`cách ${out}`, `distance ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
