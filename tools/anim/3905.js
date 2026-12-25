const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3905, Multi Source Flood Fill. All sources spread at once, which is a multi-source BFS. Queue the largest colour first and every wave stays sorted, so the first colour to reach a cell is the right one. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 5, [[0, 0, 3], [3, 1, 5], [1, 4, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 3, [[0, 0, 1], [2, 2, 2]]] },
    ex1: { name: ["Một hàng", "One row"], input: [1, 6, [[0, 0, 2], [0, 5, 8], [0, 2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 5), m = r(1, 6), P = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) P.push([i, j]); P.sort(() => r(0, 1) - .5); return [n, m, P.slice(0, r(1, Math.min(4, n * m))).map(([i, j]) => [i, j, r(1, 9)])];
  },
  code: [
    ["xếp nguồn theo màu giảm dần", "sort the sources by colour, largest first"],
    ["tô các nguồn,  đưa hết vào hàng đợi theo thứ tự đó", "paint the sources and queue them all in that order"],
    ["khi hàng đợi còn ô:   lấy ô đầu tiên ra", "while the queue is not empty:   take the front cell"],
    ["    với mỗi ô kề cạnh còn trống:", "    for each empty cell next to it:"],
    ["        tô cùng màu,  đưa vào cuối hàng đợi", "        paint it the same colour, add it to the back"],
    ["return lưới", "return the grid"],
  ],

  record([n, m, S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = Array.from({ length: n }, () => Array(m).fill(0)), dist = G.map((r) => r.map(() => -1)), src = [...S].sort((a, b) => b[2] - a[2]), log = []; let wave = []; for (const [r, c, v] of src) { G[r][c] = v; dist[r][c] = 0; wave.push([r, c]); }
    const first = wave.map(([r, c]) => G[r][c]), near = (r, c) => [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => a >= 0 && a < n && b >= 0 && b < m);
    while (true) { const nx = [], fight = []; for (const [r, c] of wave) for (const [a, b] of near(r, c)) if (!G[a][b]) { G[a][b] = G[r][c]; dist[a][b] = log.length + 1; nx.push([a, b]); } if (!nx.length) break; for (const [a, b] of nx) { const cs = [...new Set(near(a, b).filter(([x, y]) => dist[x][y] === log.length).map(([x, y]) => G[x][y]))]; if (cs.length > 1) fight.push([a, b, cs.sort((x, y) => y - x)]); } log.push({ nx, q: nx.map(([a, b]) => G[a][b]), fight }); wave = nx; }
    const answer = G, T = log.length, un = (a) => { const o = []; a.forEach((v) => { if (o.at(-1)?.[0] === v) o.at(-1)[1]++; else o.push([v, 1]); }); return o; }, qs = (a) => un(a).map(([v, k]) => k > 1 ? `${v}×${k}` : `${v}`), f = log.flatMap((l, i) => l.fight.map((x) => [...x, i + 1]))[0], many = S.length > 1;
    push(0, ["Màu loang ra ô kề cạnh", "Colours spread to neighbours"], [`Có ${S.length} ô được tô sẵn. Mỗi bước, <b>mọi ô có màu cùng lúc</b> tô sang các ô trống bên cạnh.`, `${S.length} cell${es(S.length)} ${many ? "start" : "starts"} painted. At each step <b>all coloured cells at once</b> paint the empty cells beside them.`], { t: 0 });
    push(0, ["Nhiều màu tới cùng lúc?", "Several colours at the same time?"], ["Ô đó lấy <b>màu có số lớn nhất</b>. Trả về lưới khi không còn ô trống.", "The cell takes <b>the largest colour</b>. Return the grid once nothing is empty."], { t: T, wv: false });
    push(1, ["Quét cả lưới mỗi bước?", "Scan the whole grid every step?"], ["Lưới dài 100.000 ô có thể cần 100.000 bước: <b>10 tỉ</b> lần nhìn.", "A grid 100,000 cells long may take 100,000 steps: <b>10 billion</b> looks."], { t: 0 });
    push(1, ["Màu lớn hơn luôn thắng?", "Does the larger colour always win?"], ["Chỉ khi tới <b>cùng bước</b>. Tới muộn hơn thì ô đã có màu, không đổi nữa.", "Only when they arrive at <b>the same step</b>. A late colour finds the cell already painted."], { t: Math.min(1, T) });
    push(2, ["Cho mọi nguồn vào hàng đợi", "Queue every source"], [`Xếp <b>màu lớn trước</b>: ${qs(first).join(", ")}.`, `<b>Largest colour first</b>: ${qs(first).join(", ")}.`], { t: 0, q: qs(first), lines: [0, 1] });
    log.slice(0, 8).forEach((l, i) => { const w = l.fight[0]; push(2, [`Đợt ${i + 1}: tô thêm ${l.nx.length} ô`, `Wave ${i + 1}: ${l.nx.length} more cell${es(l.nx.length)}`], w ? [`Ô (${w[0]}, ${w[1]}) bị các màu ${w[2].join(", ")} chạm tới. Màu <b>${w[2][0]}</b> đứng trước trong hàng đợi nên tô trước.`, `Cell (${w[0]}, ${w[1]}) is reached by colours ${w[2].join(", ")}. Colour <b>${w[2][0]}</b> is ahead in the queue and paints it first.`] : [`Không có tranh chấp. Hàng đợi vẫn xếp <b>màu lớn trước</b>.`, `No conflict. The queue still has <b>larger colours first</b>.`], { t: i + 1, q: qs(l.q), hot: w && [w[0], w[1]], lines: [2, 3, 4] }); });
    if (!T) push(2, ["Không còn ô trống", "No empty cell"], ["Mọi ô đã có màu từ đầu, <b>xong ngay</b>.", "Every cell is painted from the start: <b>done at once</b>."], { t: 0, lines: [2] });
    end([`Lưới đầy sau <b>${T}</b> bước.`, `The grid is full after <b>${T}</b> step${es(T)}.`], ["Mỗi ô vào hàng đợi <b>đúng một lần</b>, cộng một lần sắp các nguồn.", "Each cell enters the queue <b>exactly once</b>, plus one sort of the sources."], ["Lan ra từ nhiều nơi cùng lúc? <b>Đưa tất cả vào hàng đợi từ đầu</b>, xếp theo thứ tự ưu tiên.", "Spreading from many places at once? <b>Queue them all at the start</b>, in priority order."], { t: T, wv: false, lines: [5] });
    return { answer, steps, n, m, G, dist, T, cs: src.map((s) => s[2]) };
  },

  draw(st, g, { n, m, G, dist, T, cs }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g1", "g2", "g3", "g4"], U = [...new Set(cs)], K = (v) => pal[U.indexOf(+v) % 5];
    y = 8; table("t", G.map((r, i) => r.map((v, j) => (dist[i][j] <= st.t ? v : ""))), (v, i, j) => (v === "" ? "" : dist[i][j] === 0 ? K(v) + "#" : K(v) + (st.hot && st.hot[0] === i && st.hot[1] === j ? "!" : st.wv !== false && st.t && dist[i][j] === st.t ? "~" : "")), { max: 46, h: 34 });
    note("n", ["ô đậm: nguồn; viền đứt: vừa tô", "solid: a source; dashed: just painted"], { size: 13 }); chips("w", [[`bước ${st.t}`, `step ${st.t}`]], () => "");
    if (st.q) { note("qn", ["hàng đợi (màu × số ô)", "queue (colour × cells)"], { size: 13 }); chips("q", st.q, (v) => K(String(v).split("×")[0]), { size: 14 }); }
    if (st.done) ans([`đầy sau ${T} bước`, `full after ${T} step${T === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
