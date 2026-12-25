const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1937, Maximum Number of Points with Cost. The cost of moving sideways is paid one point per column, so a running best simply loses 1 at each step. One sweep from the left and one from the right replace checking every previous column. Viewers play, pause, step or scrub, switch language, change speed and try random small grids of points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 0, 3, 9], [9, 7, 4, 7, 4], [8, 1, 1, 6, 9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [1, 5, 1], [3, 1, 1]]] },
    ex1: { name: ["Đi xa không đáng", "Not worth the walk"], input: [[[10, 0, 0, 0, 0], [0, 0, 0, 0, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 6); return [arr(m, () => arr(n, () => r(0, 9)))];
  },
  code: [
    ["trước = hàng đầu tiên", "prev = the first row"],
    ["với mỗi hàng tiếp theo:", "for each next row:"],
    ["    trái[c] = lớn hơn giữa trái[c − 1] − 1 và trước[c]          (quét sang phải)", "    left[c] = max(left[c − 1] − 1, prev[c])          (sweep right)"],
    ["    phải[c] = lớn hơn giữa phải[c + 1] − 1 và trước[c]          (quét sang trái)", "    right[c] = max(right[c + 1] − 1, prev[c])          (sweep left)"],
    ["    trước[c] = điểm[c] + lớn hơn giữa trái[c] và phải[c]", "    prev[c] = points[c] + max(left[c], right[c])"],
    ["trả về số lớn nhất trong trước", "return the largest in prev"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, sm = m <= 5 && n <= 7 && Math.max(...G.map((R) => Math.max(...R))) <= 99, S = [], F = []; let p = G[0].slice(); const D = [p]; for (let i = 1; i < m; i++) { const L = p.slice(), R = p.slice(), l = p.map((_, c) => c), r = p.map((_, c) => c); for (let c = 1; c < n; c++) if (L[c - 1] - 1 > L[c]) { L[c] = L[c - 1] - 1; l[c] = l[c - 1]; } for (let c = n - 2; c >= 0; c--) if (R[c + 1] - 1 > R[c]) { R[c] = R[c + 1] - 1; r[c] = r[c + 1]; } const q = G[i].map((v, c) => v + Math.max(L[c], R[c])); F.push(q.map((_, c) => (L[c] >= R[c] ? l[c] : r[c]))); if (sm) S.push({ i, p, L, R, q }); p = q; D.push(q); } let answer = p[0], at = 0; p.forEach((v, c) => { if (v > answer) { answer = v; at = c; } }); const P = Array(m); P[m - 1] = at; for (let i = m - 1; i > 0; i--) P[i - 1] = F[i - 1][P[i]];
    const gr = G.map((R) => R.reduce((b, v, c) => (v > R[b] ? c : b), 0)), tot = (Q) => Q.reduce((a, c, i) => a + G[i][c] - (i ? Math.abs(c - Q[i - 1]) : 0), 0), gs = tot(gr), pay = P.reduce((a, c, i) => a + (i ? Math.abs(c - P[i - 1]) : 0), 0);
    push(0, ["Mỗi hàng chọn một ô", "Pick one cell per row"], ["Cộng điểm các ô đã chọn. Từ hàng này xuống hàng kế, lệch bao nhiêu cột thì <b>trừ bấy nhiêu điểm</b>. Tổng lớn nhất?", "Add up the picked cells. From one row to the next, each column of shift <b>costs one point</b>. The largest total?"], {});
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `The largest total: ${numE(answer)}`], [pay ? `Các ô được chọn cộng lại ${num(answer + pay)}, trừ ${num(pay)} điểm di chuyển.` : "Không mất điểm di chuyển nào.", pay ? `The cells add up to ${numE(answer + pay)}, minus ${numE(pay)} for moving.` : "Nothing is lost on moving."], { P: sm ? P : null });
    push(1, ["Hàng nào cũng lấy ô lớn nhất?", "Take the largest in every row?"], gs < answer ? [`Chỉ được <b>${num(gs)}</b>, kém ${num(answer)}: đi ngang <b>mất quá nhiều điểm</b>.`, `Only <b>${numE(gs)}</b>, below ${numE(answer)}: walking sideways <b>costs too much</b>.`] : ["Ở đây vẫn đúng, nhưng khi các ô lớn nằm xa nhau thì đi ngang <b>mất quá nhiều điểm</b>.", "It works here, but when the big cells lie far apart, walking <b>costs too much</b>."], { P: sm ? gr : null, bad: gs < answer });
    push(2, ["Mỗi cột giữ tổng tốt nhất", "Each column keeps its best total"], ["“Trước” là tổng tốt nhất khi dừng ở từng cột của hàng vừa xong. Ban đầu là <b>hàng đầu tiên</b>.", "“Prev” is the best total ending in each column of the row just done. It starts as <b>the first row</b>."], { r: 0, T: sm ? [D[0]] : null, lines: [0] });
    if (sm) S.forEach((s) => { const x = s.i === 1;
    push(2, [`Hàng ${s.i + 1}: quét từ trái`, `Row ${s.i + 1}: sweep from the left`], [x ? "Giá trị tốt nhất đi sang phải, <b>mỗi bước mất 1 điểm</b>. Gặp số lớn hơn thì thay." : "Mỗi bước sang phải mất 1 điểm.", x ? "The best value walks right and <b>loses 1 per step</b>. A larger number replaces it." : "Every step right costs 1."], { r: s.i, T: [s.p, s.L], sw: 1, lines: [1, 2] });
    push(2, [`Hàng ${s.i + 1}: quét từ phải`, `Row ${s.i + 1}: sweep from the right`], [x ? "Làm y hệt theo chiều ngược lại." : "Mỗi bước sang trái mất 1 điểm.", x ? "Exactly the same the other way." : "Every step left costs 1."], { r: s.i, T: [s.p, s.L, s.R], sw: 2, lines: [3] });
    push(2, [`Hàng ${s.i + 1}: cộng điểm`, `Row ${s.i + 1}: add the points`], [`Mỗi cột: điểm của ô + số lớn hơn trong hai số vừa quét. Cột 0: ${G[s.i][0]} + ${Math.max(s.L[0], s.R[0])} = ${s.q[0]}.`, `Each column: its points + the larger of the two sweeps. Column 0: ${G[s.i][0]} + ${Math.max(s.L[0], s.R[0])} = ${s.q[0]}.`], { r: s.i, T: [s.p, s.L, s.R, s.q], sw: 3, lines: [4] }); }); else push(2, ["Quét hai chiều mỗi hàng", "Two sweeps per row"], ["Mỗi bước đi mất 1 điểm.", "Every step costs 1."], { lines: [1, 2, 3, 4] });
    end([`Tổng điểm lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Mỗi hàng quét ba lượt: <b>O(m · n)</b>, thêm O(n) bộ nhớ.", "Three sweeps per row: <b>O(m · n)</b>, with O(n) extra memory."], ["Gặp |a − b| trong công thức? <b>Tách hai phía</b> trái và phải, mỗi phía thành một lượt quét.", "|a − b| in the formula? <b>Split left from right</b>; each side becomes one sweep."], { P: sm ? P : null, lines: [5] });
    return { answer, steps, G: sm ? G : [], n, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { G, n, m, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const sd = 62, u = Math.min(44, (W - sd - 14) / n), x0 = (W - sd - u * n) / 2 + sd, X = (c) => x0 + (c + 0.5) * u, rh = 32, y0 = y + 6; const row = (key, vals, yy, lb, look, h) => { g.text(key + "s", x0 - 34, yy, lb, { size: 13, c: "soft" }); vals.forEach((v, c) => { const q = look(c, v); g.box(key + c, X(c), yy, u - 5, h, { t: String(v), size: 15, bold: true, r: 5, c: q ? q[0] : "line", fill: q ? "tint" : "pane", on: q ? q[1] : false }); }); }; G.forEach((R, i) => row("g" + i + "_", R, y0 + (i + 0.5) * rh, [`hàng ${i + 1}`, `row ${i + 1}`], (c) => (st.P && st.P[i] === c ? [st.bad ? "red" : "g2", true] : st.r === i ? ["g1", false] : null), 25)); if (st.P) for (let i = 1; i < m; i++) { const a = st.P[i - 1], b = st.P[i]; g.line("p" + i, X(a), y0 + (i - 0.5) * rh + 13, X(b), y0 + (i + 0.5) * rh - 13, { c: st.bad ? "red" : "g2", w: 2.6, layer: 2 }); } y = y0 + m * rh + 14; if (st.T) { const nm = [["trước", "prev"], ["trái", "left"], ["phải", "right"], ["mới", "new"]], cl = ["g0", "g3", "g4", "g2"]; st.T.forEach((v, k) => row("t" + k + "_", v, y + 14 + k * 32, nm[k], (c) => [cl[k], st.sw === 3 && (k === 1 || k === 2) ? (k === 1 ? st.T[1][c] >= st.T[2][c] : st.T[2][c] > st.T[1][c]) : st.sw && k < st.sw && k ? false : k === st.sw], 26)); y += st.T.length * 32 + 4; } if (st.P && !st.done) { const co = st.P.map((c, i) => (i ? Math.abs(c - st.P[i - 1]) : 0)), sum = st.P.reduce((a, c, i) => a + G[i][c], 0), pay = co.reduce((a, b) => a + b, 0); chips("c", [[`${sum} − ${pay} = ${sum - pay}`, `${sum} − ${pay} = ${sum - pay}`]], () => (st.bad ? "red" : "g2"), { size: 15, h: 29 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
