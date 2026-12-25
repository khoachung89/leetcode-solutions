const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2017, Grid Game. With two rows, the first robot's path is fixed by the column where it turns down. What remains is a strip above on the right and a strip below on the left, and the second robot can take only the larger. Viewers play, pause, step or scrub, switch language, change speed and try random two-row grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[8, 6, 3, 5, 4], [8, 1, 7, 1, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 5, 4], [1, 5, 1]]] },
    ex1: { name: ["Một cột", "One column"], input: [[[5], [7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [[arr(n, () => r(1, 9)), arr(n, () => r(1, 9))]];
  },
  code: [
    ["trên = tổng hàng trên,     dưới = 0,     nhỏ nhất = vô cùng", "top = sum of the top row,     bottom = 0,     best = infinity"],
    ["với mỗi cột c          (robot 1 rẽ xuống ở đây):", "for each column c          (robot 1 turns down here):"],
    ["    trên −= grid[0][c]          (còn lại bên phải c)", "    top −= grid[0][c]          (what is left to the right)"],
    ["    nhỏ nhất = min(nhỏ nhất,   max(trên, dưới))", "    best = min(best,   max(top, bottom))"],
    ["    dưới += grid[1][c]          (còn lại bên trái cột sau)", "    bottom += grid[1][c]          (left of the next column)"],
    ["trả về nhỏ nhất", "return best"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G[0].length, T = [], sum = (a) => a.reduce((x, z) => x + z, 0); let tp = sum(G[0]), bt = 0, best = Infinity, bc = 0, own = -1, oc = 0, pre = 0, suf = sum(G[1]); for (let c = 0; c < n; c++) { tp -= G[0][c]; pre += G[0][c]; const m = Math.max(tp, bt), o = pre + suf; if (o > own) { own = o; oc = c; } T.push({ c, tp, bt, m, up: m < best }); if (m < best) { best = m; bc = c; } T[c].best = best; bt += G[1][c]; suf -= G[1][c]; } const answer = best, sm = n <= 8 && Math.max(...G[0], ...G[1]) <= 9999, bad = T[oc].m > answer;
    push(0, ["Hai robot nhặt điểm", "Two robots collect points"], ["Cả hai đi từ góc trên trái tới góc dưới phải, chỉ sang phải hoặc xuống. Robot 1 đi trước và nhặt sạch đường đi của nó, muốn robot 2 <b>được ít nhất</b>.", "Both go from the top left to the bottom right, only right or down. Robot 1 goes first, clears its path, and wants robot 2 <b>to get as little as possible</b>."], {});
    push(0, [`Robot 2 được ${num(answer)}`, `Robot 2 gets ${numE(answer)}`], [`Khi robot 1 rẽ xuống ở cột ${num(bc)}.`, `When robot 1 turns down in column ${numE(bc)}.`], { c: bc, z: true });
    push(1, ["Robot 1 cứ nhặt nhiều nhất?", "Robot 1 just grabs the most?"], bad ? [`Nó được ${num(own)}, nhưng để lại cho robot 2 tới <b>${num(T[oc].m)}</b>. Mục tiêu là <b>làm đối thủ được ít</b>, không phải mình được nhiều.`, `It gets ${numE(own)} but leaves robot 2 <b>${numE(T[oc].m)}</b>. The aim is <b>a poor opponent</b>, not a rich self.`] : ["Lần này trùng, nhưng mục tiêu là <b>làm đối thủ được ít</b>, không phải mình được nhiều.", "It agrees this time, but the aim is <b>a poor opponent</b>, not a rich self."], { c: oc, z: true, bad });
    push(2, ["Chỉ có n đường đi", "There are only n paths"], ["Hai hàng nên chỉ rẽ xuống <b>đúng một lần</b>. Sau đó còn hai dải: trên bên phải, dưới bên trái. Robot 2 cũng chỉ lấy được <b>một dải</b>.", "With two rows a robot turns down <b>exactly once</b>. Two strips remain: top right, bottom left. Robot 2 can take only <b>one of them</b>."], { lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Rẽ ở cột ${t.c}: max(${t.tp}, ${t.bt}) = ${t.m}`, `Turn in column ${t.c}: max(${t.tp}, ${t.bt}) = ${t.m}`], t.up ? ["<b>Ít nhất</b> tới giờ cho robot 2.", "The <b>least</b> so far for robot 2."] : [`Không hơn ${t.best}.`, `No better than ${t.best}.`], { c: t.c, z: true, b: t.best, up: t.up, s: [t.tp, t.bt], lines: [2, 3] })); else push(2, ["Dịch cột rẽ sang phải", "Move the turning column right"], ["Hai tổng cập nhật ngay bằng một phép cộng, một phép trừ.", "Both sums update with one addition and one subtraction."], { lines: [2, 3, 4] });
    end([`Robot 2 được <b>${num(answer)}</b>.`, `Robot 2 gets <b>${numE(answer)}</b>.`], ["Một lượt qua các cột: <b>O(n)</b>. Tổng có thể vượt 32 bit.", "One pass over the columns: <b>O(n)</b>. Sums may exceed 32 bits."], ["Đối đầu? Tối ưu <b>phần còn lại tốt nhất của đối thủ</b>, đừng tham cho mình.", "Facing an opponent? Optimise <b>their best remainder</b>, not your own gain."], { c: bc, z: true, lines: [5] });
    return { answer, steps, G: sm ? G : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { G, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const s = Math.min(54, (W - 12) / n), X = (j) => W / 2 + (j - (n - 1) / 2) * s, y0 = y + 26, Y = (i) => y0 + 26 + i * 52, c = st.c, big = G.flat().some((v) => v > 999); for (let j = 0; j < n; j++) g.text("h" + j, X(j), y0 - 8, String(j), { size: 11.5, c: j === c ? "g0" : "soft", bold: j === c }); G.forEach((row, i) => row.forEach((v, j) => { const p = c != null && (i === 0 ? j <= c : j >= c), tk = st.s ? (st.s[0] >= st.s[1] ? 0 : 1) : null; const k = c == null ? "line" : p ? "g0" : i === 0 ? "g1" : "g3"; g.box(`g${i}_${j}`, X(j), Y(i), s - 5, 44, { t: String(v), size: big ? 11.5 : 17, bold: true, r: 6, c: st.bad && p ? "red" : k, fill: c == null ? "pane" : p ? "none" : "tint", ink: p ? "soft" : "ink", dash: p, on: !p && st.s != null && tk === i && st.s[i] > 0 }); })); if (c != null) { const col = st.bad ? "red" : "g0"; const o = 14, vx = X(c) + Math.min(16, s / 2 - 7); g.line("p1", X(0), Y(0) + o, vx, Y(0) + o, { c: col, w: 4, layer: 2 }); g.line("p2", vx, Y(0) + o, vx, Y(1) + o, { c: col, w: 4, layer: 2, arrow: c === n - 1 }); if (c < n - 1) g.line("p3", vx, Y(1) + o, X(n - 1), Y(1) + o, { c: col, w: 4, layer: 2, arrow: true }); } y = Y(1) + 34; if (st.s) chips("c", [[`trên: ${st.s[0]}`, `top: ${st.s[0]}`], [`dưới: ${st.s[1]}`, `bottom: ${st.s[1]}`], [`ít nhất: ${st.b}`, `least: ${st.b}`]], (v, i) => (i === 2 ? "g2" + (st.up ? "!" : "") : i ? "g3" : "g1") + (i < 2 && st.s[i] === Math.max(...st.s) ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`robot 2: ${out}`, `robot 2: ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
