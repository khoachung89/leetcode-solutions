const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3001, Minimum Moves to Capture The Queen. The rook can always do it in two moves, so the only question is whether one move is enough. Check the rook's two lines and the bishop's two diagonals, and see if the other piece stands in the way. Viewers play, pause, step or scrub, switch language, change speed and try random random chess positions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 2, 2, 5, 2, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 1, 8, 8, 2, 3] },
    ex1: { name: ["Ăn được ngay", "Captured at once"], input: [5, 3, 3, 4, 5, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(); while (S.size < 3) S.add(r(1, 8) + "," + r(1, 8)); return [...S].flatMap((p) => p.split(",").map(Number));
  },
  code: [
    ["xe cùng hàng hoặc cùng cột với hậu,     tượng không chen giữa:   trả về 1", "rook shares a row or column with the queen,     bishop not between:   return 1"],
    ["tượng cùng đường chéo với hậu,     xe không chen giữa:   trả về 1", "bishop shares a diagonal with the queen,     rook not between:   return 1"],
    ["còn lại:   trả về 2          (xe luôn làm được trong hai nước)", "otherwise:   return 2          (the rook can always do it in two)"],
  ],

  record([a, b, c, d, e, f]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = [a, b], K = [c, d], Q = [e, f], sg = Math.sign, rk = (p, q) => p[0] === q[0] || p[1] === q[1], bs = (p, q) => Math.abs(p[0] - q[0]) === Math.abs(p[1] - q[1]), same = (p, q) => p[0] === q[0] && p[1] === q[1], path = (p, q) => { const L = [], u = sg(q[0] - p[0]), v = sg(q[1] - p[1]); let i = p[0] + u, j = p[1] + v; while (i !== q[0] || j !== q[1]) { L.push([i, j]); i += u; j += v; } return L; }, free = (p, q, X) => path(p, q).every((s) => !X.some((x) => same(x, s)));
    const T = [], ck = (w, p, o, on, nv, ne) => { if (!on) { T.push({ w, st: 0, nv, ne }); return false; } const L = path(p, Q), blk = L.some((s) => same(s, o)); T.push({ w, st: blk ? 1 : 2, L, nv, ne }); return !blk; };
    const hit = ck("R", R, K, a === e, "cùng hàng", "row") || ck("R", R, K, b === f, "cùng cột", "column") || ck("B", K, R, c - d === e - f, "chéo xuôi", "falling diagonal") || ck("B", K, R, c + d === e + f, "chéo ngược", "rising diagonal"); const answer = hit ? 1 : 2; let plan = null;
    if (hit) { const w = T.at(-1).w; plan = [[w, w === "R" ? R : K, Q]]; } else { const sq = []; for (let i = 1; i <= 8; i++) for (let j = 1; j <= 8; j++) sq.push([i, j]); for (const s of sq) { if (plan || same(s, K) || same(s, Q) || same(s, R)) continue; if (rk(R, s) && free(R, s, [K, Q]) && rk(s, Q) && free(s, Q, [K])) plan = [["R", R, s], ["R", s, Q]]; } let bl = 0; if (!plan) for (const s of sq) { if (same(s, K) || same(s, Q) || same(s, R)) continue; if (Math.abs(s[0] - K[0]) > bl && Math.abs(s[0] - K[0]) < 4 && bs(K, s) && free(K, s, [R, Q]) && rk(R, Q) && free(R, Q, [s])) { bl = Math.abs(s[0] - K[0]); plan = [["B", K, s], ["R", R, Q]]; } } }
    const vn = { R: "Xe", B: "Tượng" }, en = { R: "Rook", B: "Bishop" };
    push(0, ["Xe và tượng trắng, hậu đen đứng yên", "White rook and bishop, a still black queen"], ["Trắng cần ít nhất mấy nước để <b>ăn được hậu</b>?", "How few moves does White need to <b>capture the queen</b>?"], {});
    push(0, [`Cần ${answer} nước`, `It takes ${answer} move${es(answer)}`], ["Mũi tên là các nước đi; ô nét đứt là chỗ cũ của tượng nếu nó tránh ra.", "The arrows show the moves; a dashed square is where the bishop stood if it stepped aside."], { plan });
    push(1, ["Tìm kiếm trên mọi thế cờ?", "Search over all positions?"], ["Đúng nhưng nặng. Hỏi trước: đáp án <b>lớn nhất</b> là bao nhiêu?", "It works but is heavy. First ask: how <b>large</b> can the answer be?"], {});
    push(2, ["Hai nước luôn đủ", "Two moves are always enough"], ["Nước 1 xe sang hàng hoặc cột của hậu, nước 2 ăn. Vậy đáp án chỉ là <b>1 hoặc 2</b>.", "Move 1: the rook reaches the queen's row or column. Move 2: capture. So it is <b>1 or 2</b>."], { lines: [2] });
    T.forEach((t) => push(2, [`${vn[t.w]}, ${t.nv}: ${["không cùng đường", "bị chặn", "ăn được"][t.st]}`, `${en[t.w]}, ${t.ne}: ${["not on it", "blocked", "it can capture"][t.st]}`], t.st === 0 ? [`${vn[t.w]} và hậu không ở trên một đường như vậy.`, `The ${en[t.w].toLowerCase()} and the queen share no such line.`] : t.st === 1 ? [`${t.w === "R" ? "Tượng" : "Xe"} đứng <b>chen giữa</b> trên đúng đường ấy.`, `The ${t.w === "R" ? "bishop" : "rook"} stands <b>in between</b> on that very line.`] : ["Đường trống: <b>một nước</b> là xong.", "The way is clear: <b>one move</b> does it."], { w: t.w, s: t.st, L: t.L || [], ck: true, lines: [t.w === "R" ? 0 : 1] }));
    if (!hit) push(2, ["Không ăn ngay được: hai nước", "No instant capture: two moves"], plan[0][0] === "B" ? ["Tượng tránh ra, rồi xe ăn hậu.", "The bishop steps aside, then the rook captures."] : ["Xe đi một nước, nước sau ăn hậu.", "The rook makes one move and captures next."], { plan, lines: [2] });
    end([`Cần <b>${answer}</b> nước.`, `It takes <b>${answer}</b> move${es(answer)}.`], ["Vài phép so sánh: <b>O(1)</b>.", "A few comparisons: <b>O(1)</b>."], ["Tìm <b>chặn trên</b> của đáp án trước: bài có thể chỉ còn một câu hỏi có hay không.", "Find an <b>upper bound</b> first: the task may shrink to one yes or no question."], { plan, lines: [answer === 1 ? (T.at(-1).w === "R" ? 0 : 1) : 2] });
    return { answer, steps, R, K, Q, answer };
  },

  draw(st, g, { R, K, Q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mv = st.plan && st.plan.length > 1 && st.plan[0][0] === "B", K1 = mv ? st.plan[0][2] : K, pc = (i, j) => (R[0] === i && R[1] === j ? "R" : K1[0] === i && K1[1] === j ? "B" : Q[0] === i && Q[1] === j ? "Q" : ""), nm = { R: ["X", "R"], B: ["T", "B"], Q: ["H", "Q"] }, onL = (i, j) => st.L && st.L.some((s) => s[0] === i && s[1] === j); const G = table("t", Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => { const p = pc(i + 1, j + 1); return p ? g.t(nm[p]) : ""; })), (v, i, j) => { const p = pc(i + 1, j + 1); return p === "R" ? "g0#" : p === "B" ? "g3#" : p === "Q" ? "red#" : mv && K[0] === i + 1 && K[1] === j + 1 ? "g3~" : onL(i + 1, j + 1) ? (st.s === 2 ? "g2!" : "g1!") : (i + j) % 2 ? "soft" : ""; }, { top: [1, 2, 3, 4, 5, 6, 7, 8], side: [1, 2, 3, 4, 5, 6, 7, 8], sw: 16, max: 33, h: 30, size: 15 });
    if (st.plan) st.plan.forEach(([w, p, q], z) => { const x1 = G.X(p[1] - 1), y1 = G.Y(p[0] - 1), x2 = G.X(q[1] - 1), y2 = G.Y(q[0] - 1), e = 15 / Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)); g.line("m" + z, x1 + (x2 - x1) * e, y1 + (y2 - y1) * e, x2 - (x2 - x1) * e, y2 - (y2 - y1) * e, { c: w === "R" ? "g0" : "g3", w: 3.2, arrow: true, layer: 2 }); });
    chips("c", [["X = xe", "R = rook"], ["T = tượng", "B = bishop"], ["H = hậu", "Q = queen"]], (_, i) => ["g0", "g3", "red"][i], { size: 13 });
    if (st.done) ans([`${answer} nước`, `${answer} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
