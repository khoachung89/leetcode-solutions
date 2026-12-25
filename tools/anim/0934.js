const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 934, Shortest Bridge. Do not start from one shore cell at a time. Let the whole first island grow by one ring of water per round; the round that touches the other island tells the length. Viewers play, pause, step or scrub, switch language, change speed and try random small maps with exactly two islands.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0], [0, 0, 0, 1, 1, 1], [0, 0, 0, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, 0], [0, 0, 0], [0, 0, 1]]] },
    ex1: { name: ["Đảo nằm trong đảo", "An island inside a ring"], input: [[[1, 1, 1, 1, 1], [1, 0, 0, 0, 1], [1, 0, 1, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const n = r(2, 6), G = arr(n, () => arr(n, () => 0)); for (let k = 0; k < 2; k++) { let a = r(0, n - 1), b = r(0, n - 1); for (let q = r(1, n + 1); q--;) { G[a][b] = 1; const d = r(0, 3), x = a + [0, 0, 1, -1][d], z = b + [1, -1, 0, 0][d]; if (x >= 0 && z >= 0 && x < n && z < n) { a = x; b = z; } } } const s = G.map((w) => [...w]); let c = 0; const go = (a, b) => { if (a < 0 || b < 0 || a >= n || b >= n || !s[a][b]) return; s[a][b] = 0; go(a + 1, b); go(a - 1, b); go(a, b + 1); go(a, b - 1); }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (s[i][j]) { c++; go(i, j); } if (c === 2) return [G]; }
  },
  code: [
    ["tìm một ô đất,     loang ra để đánh dấu cả đảo thứ nhất", "find a land cell,     flood out to mark the whole first island"],
    ["hàng đợi = mọi ô của đảo thứ nhất,     số lớp = 0", "queue = all cells of that island,     rings = 0"],
    ["lặp lại từng lớp:", "repeat ring by ring:"],
    ["    từ mỗi ô trong lớp,     nhìn 4 ô kề", "    from every cell of the ring,     look at 4 neighbours"],
    ["    gặp đất chưa đánh dấu:     trả về số lớp", "    unmarked land:     return rings"],
    ["    nước thì đánh dấu,     cho vào lớp sau", "    water: mark it,     put it into the next ring"],
    ["    số lớp += 1", "    rings += 1"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, D = G.map((w) => w.map(() => -1)), pv = G.map((w) => w.map(() => null)), dr = [[1, 0], [-1, 0], [0, 1], [0, -1]]; let s0 = null; for (let i = 0; i < n && !s0; i++) for (let j = 0; j < n && !s0; j++) if (G[i][j]) s0 = [i, j]; let q = [s0]; D[s0[0]][s0[1]] = 0; for (let h = 0; h < q.length; h++) for (const [a, b] of dr) { const x = q[h][0] + a, z = q[h][1] + b; if (x >= 0 && z >= 0 && x < n && z < n && G[x][z] && D[x][z] < 0) { D[x][z] = 0; q.push([x, z]); } } const A = q, sA = A.length, sB = G.flat().reduce((s, v) => s + v, 0) - sA, C = []; let answer = -1, hit = null, L = 0; while (answer < 0 && q.length) { const nq = []; for (const [i, j] of q) { for (const [a, b] of dr) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= n || z >= n || D[x][z] >= 0) continue; if (G[x][z]) { if (answer < 0) { answer = L; hit = [x, z]; pv[x][z] = [i, j]; } continue; } D[x][z] = L + 1; pv[x][z] = [i, j]; nq.push([x, z]); } } if (answer < 0) { L++; C.push(nq.length); q = nq; } } const path = []; for (let c = pv[hit[0]][hit[1]]; c && D[c[0]][c[1]] > 0; c = pv[c[0]][c[1]]) path.push(c.join()); const sm = n <= 8;
    push(0, ["Cây cầu ngắn nhất nối hai đảo", "The shortest bridge between two islands"], [`Có đúng hai đảo, ${num(sA)} và ${num(sB)} ô. Phải lấp ít nhất bao nhiêu ô nước để chúng dính vào nhau?`, `There are exactly two islands, of ${numE(sA)} and ${numE(sB)} cell${es(sB)}. How few water cells must be filled to join them?`], { L: -1 });
    push(0, [`Lấp ${num(answer)} ô`, `Fill ${numE(answer)} cell${es(answer)}`], ["Các ô xanh lá là một cây cầu ngắn nhất.", "The green cells are one shortest bridge."], { L: -1, p: 1 });
    push(1, ["Dò từ từng ô của một đảo?", "Search from each cell of one island?"], [`Mỗi ô phải loang khắp bản đồ một lần: ${num(sA)} lần. Với bản đồ 100 × 100 thì có thể tới <b>hàng nghìn</b> lần loang.`, `Every cell needs its own flood over the map: ${numE(sA)} time${es(sA)}. On a 100 × 100 map that can be <b>thousands</b> of floods.`], { L: -1 });
    push(2, ["Cho cả đảo cùng lan ra", "Let the whole island spread"], ["Cầu bắt đầu từ ô nào cũng được. Vậy đánh dấu cả đảo thứ nhất làm <b>lớp 0</b>, rồi lan ra nước <b>từng lớp một</b>.", "The bridge may start anywhere. So mark the whole first island as <b>ring 0</b> and spread over the water <b>one ring at a time</b>."], { L: 0, lines: [0, 1] });
    if (sm) for (let l = 1; l <= answer; l++) push(2, [`Lớp ${l}: thêm ${C[l - 1]} ô nước`, `Ring ${l}: ${C[l - 1]} more water cell${es(C[l - 1])}`], l < answer ? ["Chưa chạm vào đảo kia.", "The other island is not touched yet."] : ["Lớp này nằm ngay sát đảo kia.", "This ring lies right beside the other island."], { L: l, u: l, lines: [2, 3, 5, 6] }); push(2, [`Chạm đảo kia sau ${num(answer)} lớp`, `The other island after ${numE(answer)} ring${es(answer)}`], [`Đi ngược lại: cầu dài <b>${num(answer)}</b> ô nước, mỗi lớp đúng một ô.`, `Going back: the bridge is <b>${numE(answer)}</b> water cell${es(answer)}, just one per ring.`], { L: answer, p: 1, x: 1, lines: [4] });
    end([`Lấp ít nhất <b>${num(answer)}</b> ô.`, `Fill at least <b>${numE(answer)}</b> cell${es(answer)}.`], ["Mỗi ô được xét một lần: <b>O(n²)</b>.", "Every cell is handled once: <b>O(n²)</b>."], ["Khoảng cách <b>từ một tập ô</b>? Cho cả tập vào hàng đợi cùng lúc rồi lan từng lớp.", "Distance <b>from a whole set</b>? Put all of it in the queue at once and spread by rings."], { L: answer, p: 1 });
    return { answer, steps, G: sm ? G : [], D: sm ? D : [], path, hit, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { G, D, path, hit, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(bản đồ quá lớn để vẽ)", "(map too large to draw)"]); else { const ps = new Set(st.p ? path : []); table("m", G.map((w, i) => w.map((v, j) => (v ? "" : D[i][j] > 0 && D[i][j] <= st.L ? String(D[i][j]) : ""))), (v, i, j) => { const A = G[i][j] && D[i][j] === 0, on = ps.has(i + "," + j); if (G[i][j]) return (st.L < 0 ? "g4#" : A ? "g1#" : "g4#") + (st.x && hit[0] === i && hit[1] === j ? "!" : ""); return on ? "g2!" : v === "" ? "g0" : +v === st.u ? "g1!" : "g1"; }, { max: 40, h: 36, size: 15 }); chips("lg", st.L < 0 ? [g.t(["đất", "land"]), g.t(["nước", "water"])] : [g.t(["đảo thứ nhất", "first island"]), g.t(["đảo kia", "the other"]), g.t(["nước", "water"])], (v, i) => (st.L < 0 ? ["g4#", "g0"] : ["g1#", "g4#", "g0"])[i], { size: 12.5, h: 24 }); }
    if (st.done) ans([`lấp ${out} ô`, `fill ${outE} cell${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
