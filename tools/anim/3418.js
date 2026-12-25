const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3418, Maximum Amount of Money Robot Can Earn. The usual best path over a grid, but every cell keeps three records, for zero, one or two robbers already neutralized. Using the power moves you from one record to the next. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, -3, 4], [-5, 6, -2], [1, -4, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1, -1], [1, -2, 3], [2, -3, 4]]] },
    ex1: { name: ["Chỉ có kẻ cướp", "Nothing but robbers"], input: [[[-1, -2, -3, -4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 4); return [arr(r(2, 3), () => arr(n, () => r(-9, 9)))];
  },
  code: [
    ["với mỗi ô có giá trị v,   từ trên xuống, từ trái sang:", "for each cell with value v,   top to bottom, left to right:"],
    ["    trước[k] = max(trên[k], trái[k])   với k = 0, 1, 2     (k: số lần đã vô hiệu hóa)", "    prev[k] = max(above[k], left[k])   for k = 0, 1, 2     (k: robbers neutralized)"],
    ["    f[k] = trước[k] + v", "    f[k] = prev[k] + v"],
    ["    nếu v < 0 và k ≥ 1:   f[k] = max(f[k],   trước[k − 1])     (dùng quyền)", "    if v < 0 and k ≥ 1:   f[k] = max(f[k],   prev[k − 1])     (use the power)"],
    ["trả về max f[0], f[1], f[2] của ô cuối", "return the max of f[0], f[1], f[2] at the last cell"],
  ],

  record([C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = C.length, n = C[0].length, X = -Infinity, F = [], G = [], sm = m <= 4 && n <= 4 && Math.max(...C.flat().map(Math.abs)) <= 99, T = []; for (let i = 0; i < m; i++) { F.push([]); G.push([]); for (let j = 0; j < n; j++) { const v = C[i][j], st = !i && !j, pr = [0, 1, 2].map((k) => (st ? (k ? X : 0) : Math.max(i ? F[i - 1][j][k] : X, j ? F[i][j - 1][k] : X))), fr = (k) => (st ? null : i && F[i - 1][j][k] === pr[k] ? [i - 1, j, k] : [i, j - 1, k]), f = [], q = []; for (let k = 0; k < 3; k++) { let b = pr[k] + v, w = 0; if (v < 0 && k && pr[k - 1] > b) { b = pr[k - 1]; w = 1; } f.push(b); q.push([fr(k - w), w]); } F[i].push(f); G[i].push(q); if (sm) T.push({ i, j, v, pr, f, us: q.map((z) => z[1]) }); } } const la = F[m - 1][n - 1], answer = Math.max(...la), way = [], usd = []; if (sm) { let c = [m - 1, n - 1, la.indexOf(answer)]; while (c) { const [i, j, k] = c; way.push(i + "," + j); const [p, w] = G[i][j][k]; if (w) usd.push(i + "," + j); c = p; } } const vv = (x) => (x === X ? "–" : num(x)), ve = (x) => (x === X ? "–" : numE(x));
    push(0, ["Đi từ góc trên trái tới góc dưới phải", "Go from top-left to bottom-right"], ["Chỉ sang phải hoặc xuống. Ô âm là kẻ cướp, được <b>vô hiệu hóa tối đa 2</b> tên.", "Only right or down. Negative cells are robbers; you may <b>neutralize at most 2</b>."], {});
    push(0, [`Nhiều tiền nhất: ${num(answer)}`, `Most money: ${numE(answer)}`], sm ? [usd.length ? `Vô hiệu hóa ${num(usd.length)} kẻ cướp trên đường.` : "Không cần dùng quyền.", usd.length ? `Neutralizing ${numE(usd.length)} robber${es(usd.length)} on the way.` : "The power is not needed."] : ["Kết quả có thể âm.", "The result may be negative."], { way, usd });
    push(1, ["Tìm đường tốt nhất rồi mới bỏ hai tên?", "Best path first, then drop two robbers?"], ["Sai. Đường tốt nhất <b>phụ thuộc</b> vào việc dùng quyền ở đâu.", "Wrong. The best path <b>depends</b> on where the power is used."], {});
    push(1, ["Gặp tên đầu tiên là dùng quyền ngay?", "Use the power on the first robbers met?"], ["Phía sau có thể có <b>tên cướp nhiều hơn</b>.", "A <b>bigger robber</b> may be waiting later."], {});
    push(2, ["Mỗi ô nhớ ba số", "Each cell keeps three numbers"], ["Số tiền tốt nhất khi đã dùng <b>0, 1 hoặc 2</b> lần quyền.", "The best amount after using the power <b>0, 1 or 2</b> times."], { u: 0, lines: [0, 1] });
    T.forEach((t, x) => push(2, [`Ô giá trị ${num(t.v)}: ${t.f.map(vv).join("; ")}`, `Cell worth ${numE(t.v)}: ${t.f.map(ve).join("; ")}`], x === 0 ? (t.v < 0 ? ["Xuất phát. Trả tiền, hoặc <b>dùng quyền</b> để khỏi mất.", "The start. Pay, or <b>use the power</b> and lose nothing."] : ["Xuất phát, chưa dùng quyền lần nào.", "The start, with the power unused."]) : t.v < 0 ? [`Trước đó tốt nhất ${t.pr.map(vv).join("; ")}. Trừ ${num(-t.v)}, hoặc <b>lấy số bên trái</b> nếu dùng quyền.`, `Best before: ${t.pr.map(ve).join("; ")}. Lose ${numE(-t.v)}, or <b>take the number to the left</b> by using the power.`] : [`Trước đó tốt nhất ${t.pr.map(vv).join("; ")}. Cộng <b>${num(t.v)}</b> vào từng số.`, `Best before: ${t.pr.map(ve).join("; ")}. Add <b>${numE(t.v)}</b> to each.`], { u: x + 1, cur: [t.i, t.j], us: t.us, lines: t.v < 0 ? [1, 2, 3] : [1, 2] })); if (!sm) push(2, ["Điền từng ô", "Fill cell by cell"], ["Mỗi ô ba số, tính từ ô trên và ô trái.", "Three numbers per cell, from above and from the left."], { lines: [0, 1, 2, 3] });
    end([`Nhiều nhất: <b>${num(answer)}</b>.`, `The most: <b>${numE(answer)}</b>.`], ["Mỗi ô ba số: <b>O(m · n · 3)</b>.", "Three numbers per cell: <b>O(m · n · 3)</b>."], ["Có quyền dùng <b>tối đa k lần</b>? Thêm số lần đã dùng vào trạng thái.", "A power usable <b>at most k times</b>? Add the count used to the state."], { u: 99, way, usd, lines: [4] });
    return { answer, steps, C, m, n, sm, F: sm ? F.map((q) => q.map((c) => c.map((v) => (v === X ? null : v)))) : [] };
  },

  draw(st, g, { C, m, n, sm, F, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const c = Math.min(88, (W - 8) / n), h = 62, x0 = W / 2 - n * c / 2, y0 = y + 4, M = (v) => (v == null ? "–" : String(v).replace("-", "−")), wy = new Set(st.way || []), ud = new Set(st.usd || []), co = ["g0", "g1", "g3"]; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const q = i + "," + j, x = x0 + (j + .5) * c, v = y0 + (i + .5) * h, me = st.cur && st.cur[0] === i && st.cur[1] === j, on = i * n + j < (st.u ?? 0), nb = st.cur && ((st.cur[0] === i + 1 && st.cur[1] === j) || (st.cur[0] === i && st.cur[1] === j + 1)); g.box("c" + q, x, v, c - 6, h - 6, { t: "", r: 8, ...look(ud.has(q) ? "g3!" : wy.has(q) ? "g2!" : me ? "g4!" : nb ? "g4" : C[i][j] < 0 ? "red" : "") }); g.text("v" + q, x, v - (on ? 12 : 0), M(C[i][j]), { size: 18, bold: true, c: C[i][j] < 0 ? "red" : "ink" }); if (on) for (let k = 0; k < 3; k++) g.text(`k${q}_${k}`, x + (k - 1) * (c - 10) / 3, v + 13, M(F[i][j][k]), { size: me && st.us[k] ? 14.5 : 13, bold: true, c: co[k] }); } y = y0 + m * h + 6;
    note("n", ["ba số nhỏ: đã dùng quyền 0, 1, 2 lần", "small numbers: power used 0, 1, 2 times"], { size: 13 }); if (st.way && st.way.length) note("n2", ["tím: ô đã vô hiệu hóa kẻ cướp", "purple: a robber was neutralized here"], { size: 13 }); }
    if (st.done) ans([`${String(answer).replace("-", "−")}`, `${String(answer).replace("-", "−")}`]);
    g.text("floor", 0, y, "");
  },
};
