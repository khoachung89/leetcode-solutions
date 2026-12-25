const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2850, Minimum Moves to Spread Stones Over Grid. Stones never block each other, so moving one costs just rows plus columns. What remains is a matching: each spare stone goes to one empty cell. With at most eight of them, every assignment can be tried. Viewers play, pause, step or scrub, switch language, change speed and try random 3 × 3 boards holding nine stones, with up to three empty cells.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1, 0], [0, 2, 0], [2, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 0], [1, 1, 1], [1, 2, 1]]] },
    ex1: { name: ["Hai ô có ba viên", "Two cells with three stones"], input: [[[1, 3, 0], [1, 0, 0], [1, 0, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const G = arr(9, () => 1), c = arr(9, () => 0).map((_, i) => i).sort(() => Math.random() - 0.5), m = r(1, 3); for (let i = 0; i < m; i++) { G[c[i]] = 0; G[c[r(3, 8)]]++; } return [[G.slice(0, 3), G.slice(3, 6), G.slice(6)]];
  },
  code: [
    ["trống = các ô có 0 viên", "empty = cells with 0 stones"],
    ["thừa = mỗi viên dư một mục          (ô có x viên dư x − 1)", "spare = one entry per extra stone          (a cell with x stones has x − 1)"],
    ["thử(i, phí):     ghép viên thừa thứ i với từng ô trống còn lại", "try(i, cost):     give spare stone i each remaining empty cell"],
    ["    phí += |chênh hàng| + |chênh cột|", "    cost += |row gap| + |column gap|"],
    ["    hết viên:   tốt = min(tốt, phí)", "    no stones left:   best = min(best, cost)"],
    ["trả về tốt", "return best"],
  ],

  record([G]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = [], X = []; G.forEach((q, i) => q.forEach((v, j) => { if (!v) E.push([i, j]); for (let a = 1; a < v; a++) X.push([i, j]); })); const m = E.length, D = X.map((a) => E.map((b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]))), dp = new Array(1 << m).fill(Infinity), pr = []; dp[0] = 0; for (let s = 0; s < 1 << m; s++) { let i = 0; for (let j = 0; j < m; j++) i += (s >> j) & 1; if (i < m) for (let j = 0; j < m; j++) if (!((s >> j) & 1)) { const q = s | (1 << j); if (dp[s] + D[i][j] < dp[q]) { dp[q] = dp[s] + D[i][j]; pr[q] = j; } } } const answer = dp[(1 << m) - 1], bp = []; for (let s = (1 << m) - 1; s; s ^= 1 << pr[s]) bp.unshift(pr[s]); const P = [], seen = new Set(), go = (p) => { if (p.length === m) { const k = X.map((a, i) => `${a}>${p[i]}`).sort().join(); if (!seen.has(k)) { seen.add(k); P.push([...p]); } return; } for (let j = 0; j < m; j++) if (!p.includes(j)) go([...p, j]); }; if (m && m <= 4) go([]); const cs = (p) => p.reduce((a, j, i) => a + D[i][j], 0), gr = []; X.forEach((_, i) => { let b = -1; for (let j = 0; j < m; j++) if (!gr.includes(j) && (b < 0 || D[i][j] < D[i][b])) b = j; gr.push(b); });
    push(0, ["Rải đá để mỗi ô có đúng một viên", "Spread stones: one per cell"], ["Mỗi nước chuyển một viên sang <b>ô kề cạnh</b>. Ít nhất mấy nước?", "Each move carries one stone to a <b>side neighbour</b>. How few moves?"], {});
    push(0, [`Ít nhất ${answer} nước`, `At least ${answer} move${es(answer)}`], m ? [`Có <b>${m}</b> ô trống và ${m} viên dư.`, `There ${m === 1 ? "is" : "are"} <b>${m}</b> empty cell${es(m)} and ${m} spare stone${es(m)}.`] : ["Mỗi ô đã có đúng một viên.", "Every cell already has one."], { p: bp });
    push(1, ["Viên nào cũng tới ô trống gần nhất?", "Each stone to its nearest empty cell?"], cs(gr) > answer ? [`Lần lượt chọn gần nhất tốn <b>${cs(gr)}</b>, hơn ${answer}: viên cuối phải đi rất xa.`, `Nearest first costs <b>${cs(gr)}</b>, more than ${answer}: the last stone must travel far.`] : ["Ở đây thì ổn, nhưng viên cuối có thể <b>phải đi rất xa</b>.", "Fine here, but the last stone may <b>have to travel far</b>."], { p: gr, bad: cs(gr) > answer });
    push(2, ["Các viên đá không cản nhau", "Stones never block each other"], ["Một ô chứa bao nhiêu viên cũng được, nên mỗi viên tốn đúng <b>số hàng + số cột</b> phải đi.", "A cell holds any number of stones, so each trip costs exactly <b>rows + columns</b>."], { lines: [0, 1, 3] });
    if (P.length && P.length <= 8) { let b = Infinity; P.forEach((p, i) => { const c = cs(p), up = c < b; if (up) b = c; push(2, [`Cách ghép ${i + 1}: ${c} nước`, `Assignment ${i + 1}: ${c} moves`], up ? [`${p.map((j, a) => D[a][j]).join(" + ")} = <b>${c}</b>, tốt nhất đến giờ.`, `${p.map((j, a) => D[a][j]).join(" + ")} = <b>${c}</b>, the best so far.`] : [`${p.map((j, a) => D[a][j]).join(" + ")} = ${c}, không hơn ${b}.`, `${p.map((j, a) => D[a][j]).join(" + ")} = ${c}, no better than ${b}.`], { p, b, lines: [2, 3, 4] }); }); } else push(2, m ? ["Thử mọi cách ghép", "Try every assignment"] : ["Không có viên nào dư", "No spare stones"], m ? ["Nhiều nhất <b>8! = 40.320</b> cách; dừng sớm khi phí đã vượt cách tốt nhất.", "At most <b>8! = 40,320</b>; stop early once the cost passes the best."] : ["Không cần đi nước nào.", "No moves are needed."], { p: bp, lines: [2, 3, 4] });
    end([`Ít nhất <b>${answer}</b> nước.`, `At least <b>${answer}</b> move${es(answer)}.`], ["Nhiều nhất 8 ô trống: <b>O(8!)</b>, coi như hằng số.", "At most 8 empty cells: <b>O(8!)</b>, a constant."], ["Mỗi thứ nhận đúng một chỗ, chi phí độc lập? Đó là <b>ghép cặp rẻ nhất</b>.", "Each item takes one place at its own price? That is a <b>cheapest matching</b>."], { p: bp, lines: [5] });
    return { answer, steps, G, E, X, D, answer };
  },

  draw(st, g, { G, E, X, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = 62, x0 = W / 2 - 1.5 * c, y0 = y, PX = (b) => x0 + (b + 0.5) * c, PY = (a) => y0 + (a + 0.5) * c; G.forEach((q, i) => q.forEach((v, j) => { g.box(`c${i}_${j}`, PX(j), PY(i), c - 5, c - 5, look(v === 0 ? "g1~" : v > 1 ? "g0" : "")); for (let a = 0; a < v; a++) { const w = Math.min(4, v), col = a % 3, rw = Math.floor(a / 3), n = Math.min(3, v), nr = Math.ceil(v / 3); g.box(`s${i}_${j}_${a}`, PX(j) + (col - (n - 1) / 2) * 15, PY(i) + (rw - (nr - 1) / 2) * 15, 12, 12, { r: 12, ...look(a ? "g3#" : "soft") }); } })); y = y0 + 3 * c + 4;
    if (st.p) { const u = {}; st.p.forEach((j, i) => { const a = X[i], b = E[j], k = a.join(), o = (u[k] = (u[k] || 0) + 1), dx = b[1] - a[1], dy = b[0] - a[0], L = Math.hypot(dx, dy); g.line("m" + i, PX(a[1]) + (dx / L) * 12, PY(a[0]) + (dy / L) * 12, PX(b[1]) - (dx / L) * 8, PY(b[0]) - (dy / L) * 8, { c: st.bad && D[i][j] === Math.max(...st.p.map((q, z) => D[z][q])) ? "red" : "g2", w: 3, arrow: true, layer: 2, bend: 9 }); }); }
    chips("z", [["tím: viên dư", "purple: spare"], ...(st.p ? [[`tốn ${st.p.reduce((s, j, i) => s + D[i][j], 0)}`, `cost ${st.p.reduce((s, j, i) => s + D[i][j], 0)}`]] : []), ...(st.b != null ? [[`tốt nhất ${st.b}`, `best ${st.b}`]] : [])], (_, i) => (i === 0 ? "g3" : i === 1 ? (st.bad ? "red" : "g1") : "g2"), { size: 13 });
    if (st.done) ans([`${answer} nước`, `${answer} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
