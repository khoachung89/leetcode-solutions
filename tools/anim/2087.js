const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2087, Minimum Cost Homecoming of a Robot in a Grid. A step's cost depends only on the row or the column it enters. Every route must enter each row and column in between at least once, and the straight route enters each exactly once. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0], [1, 4], [2, 6, 4, 9], [3, 5, 1, 7, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0], [2, 3], [5, 4, 3], [8, 2, 6, 7]] },
    ex1: { name: ["Đi ngược lên trái", "Up and to the left"], input: [[2, 3], [0, 0], [1, 2, 3], [4, 5, 6, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 5), n = r(1, 6); return [[r(0, m - 1), r(0, n - 1)], [r(0, m - 1), r(0, n - 1)], arr(m, () => r(0, 9)), arr(n, () => r(0, 9))];
  },
  code: [
    ["chi phí = 0,     (r, c) = ô xuất phát", "cost = 0,     (r, c) = start"],
    ["khi r ≠ hàng nhà:     r tiến một hàng về phía nhà,     chi phí += rowCosts[r]", "while r ≠ home row:     r steps one row towards home,     cost += rowCosts[r]"],
    ["khi c ≠ cột nhà:     c tiến một cột về phía nhà,     chi phí += colCosts[c]", "while c ≠ home column:     c steps one column towards home,     cost += colCosts[c]"],
    ["trả về chi phí", "return cost"],
  ],

  record([S, H, R, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = R.length, n = C.length, P = [[S[0], S[1], 0, 0]]; let [a, b] = S, answer = 0; while (a !== H[0]) { a += H[0] > a ? 1 : -1; answer += R[a]; P.push([a, b, answer, 0]); } while (b !== H[1]) { b += H[1] > b ? 1 : -1; answer += C[b]; P.push([a, b, answer, 1]); } const sm = m <= 6 && n <= 7 && Math.max(...R, ...C) <= 99, K = P.length - 1, nr = Math.abs(S[0] - H[0]), nc = Math.abs(S[1] - H[1]);
    const sr = R.length, need = { r: R.map((_, i) => i !== S[0] && (i - S[0]) * (i - H[0]) <= 0), c: C.map((_, j) => j !== S[1] && (j - S[1]) * (j - H[1]) <= 0) };
    push(0, ["Robot về nhà", "The robot goes home"], ["Bước dọc vào hàng r tốn giá bên trái hàng đó. Bước ngang vào cột c tốn giá trên đầu cột. Về nhà rẻ nhất hết bao nhiêu?", "A vertical step into row r costs the price at its left. A sideways step into column c costs the price on top. What is the cheapest way home?"], { k: 0 });
    push(0, [`Rẻ nhất là ${num(answer)}`, `The cheapest is ${numE(answer)}`], K ? ["Đi thẳng một mạch, không vòng.", "Go straight, with no detour."] : ["Đang ở nhà sẵn.", "It is home already."], { k: K });
    push(1, ["Tìm đường ngắn nhất trên lưới?", "Shortest path over the grid?"], [`Dijkstra cho đáp án đúng, nhưng lưới có thể tới ${num(100000)} × ${num(100000)} ô: <b>không chạy nổi</b>.`, `Dijkstra is correct, but the grid may have ${numE(100000)} × ${numE(100000)} squares: <b>far too many</b>.`], { k: 0 });
    push(2, ["Khoản nào không tránh được?", "Which costs are unavoidable?"], K ? [`Đường nào cũng phải bước vào ${num(nr)} hàng và ${num(nc)} cột tô màu <b>ít nhất một lần</b>. Đi vòng chỉ tốn thêm.`, `Any route enters the ${numE(nr)} coloured row${es(nr)} and ${numE(nc)} column${es(nc)} <b>at least once</b>. Detours only add cost.`] : ["Không phải vào hàng hay cột nào.", "No row or column has to be entered."], { k: 0, need: true });
    push(2, ["Đi thẳng trả mỗi khoản đúng một lần", "Going straight pays each exactly once"], ["Vậy đường dọc rồi ngang (hay ngược lại) là <b>rẻ nhất</b>.", "So down then across (or the other way) is <b>the cheapest</b>."], { k: 0, need: true, c: 0, lines: [0] });
    if (sm) for (let i = 1; i <= K; i++) { const [x, z, t, d] = P[i], v = d ? C[z] : R[x]; push(2, d ? [`Sang cột ${z}: + ${v}`, `Into column ${z}: + ${v}`] : [`Vào hàng ${x}: + ${v}`, `Into row ${x}: + ${v}`], [`Tổng cộng ${t}.`, `Total ${t}.`], { k: i, need: true, c: t, on: d ? "c" + z : "r" + x, lines: [d ? 2 : 1] }); } else push(2, ["Cộng giá các hàng, rồi các cột", "Add up the rows, then the columns"], ["Không đụng tới lưới, chỉ hai dãy giá.", "No grid needed, only the two price lists."], { k: K, lines: [1, 2] });
    end([`Rẻ nhất là <b>${num(answer)}</b>.`, `The cheapest is <b>${numE(answer)}</b>.`], ["Cộng qua các hàng và cột ở giữa: <b>O(m + n)</b>.", "Add over the rows and columns between: <b>O(m + n)</b>."], ["Trước khi lấy Dijkstra, xem giá có <b>tách được từng chiều</b> không.", "Before reaching for Dijkstra, see whether the cost <b>splits by dimension</b>."], { k: K, need: true, lines: [3] });
    return { answer, steps, S, H, R: sm ? R : [], C: sm ? C : [], P: sm ? P : [], need: sm ? need : null, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { S, H, R, C, P, need, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const m = R.length, n = C.length, s = Math.min(42, (W - 50) / n), x0 = W / 2 - (n * s + 40) / 2 + 40, y0 = y + 38, X = (j) => x0 + (j + 0.5) * s, Y = (i) => y0 + (i + 0.5) * s, hot = (on, k) => on ? { c: "g1", fill: st.on === k ? "solid" : "tint", on: st.on === k } : { c: "line", fill: "pane" }; C.forEach((v, j) => g.box("c" + j, X(j), y0 - 20, s - 8, 25, { t: String(v), size: 14, bold: true, r: 5, ...hot(st.need && need.c[j], "c" + j) })); R.forEach((v, i) => g.box("r" + i, x0 - 22, Y(i), 32, Math.min(27, s - 8), { t: String(v), size: 14, bold: true, r: 5, ...hot(st.need && need.r[i], "r" + i) })); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const h = i === H[0] && j === H[1]; g.box(`g${i}_${j}`, X(j), Y(i), s - 2, s - 2, { t: "", r: 4, c: h ? "g2" : "line", fill: h ? "tint" : "pane", layer: 0 }); } for (let i = 1; i <= st.k; i++) g.line("p" + i, X(P[i - 1][1]), Y(P[i - 1][0]), X(P[i][1]), Y(P[i][0]), { c: "g0", w: 4, layer: 1 }); const at = P[st.k], hm = at[0] === H[0] && at[1] === H[1]; if (!hm) g.text("hm", X(H[1]), Y(H[0]), ["nhà", "home"], { size: 13, bold: true, c: "g2" }); if (st.k) g.box("st", X(S[1]), Y(S[0]), 12, 12, { t: "", r: 6, c: "g0", fill: "solid" }); g.box("ro", X(at[1]), Y(at[0]), 26, 26, { t: "R", size: 15, bold: true, r: 13, c: hm ? "g2" : "g0", fill: "solid", layer: 2 }); y = y0 + m * s + 10; if (st.c != null) chips("k", [[`chi phí: ${st.c}`, `cost: ${st.c}`]], () => "g1", { size: 14, h: 27 }); }
    if (st.done) ans([`chi phí ${out}`, `cost ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
