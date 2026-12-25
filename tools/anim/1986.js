const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1986, Minimum Number of Work Sessions to Finish the Tasks. No greedy rule is safe, but with at most 14 tasks there are only 16384 sets of finished tasks. For each set keep the fewest sessions and then the least time used in the last one. Viewers play, pause, step or scrub, switch language, change speed and try random short task lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 3, 2, 2, 2], 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 3, 1, 1], 8] },
    ex1: { name: ["Vừa một phiên", "Exactly one session"], input: [[1, 2, 3, 4, 5], 15] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const T = arr(r(1, 7), () => r(1, 8)); return [T, Math.max(...T) + r(0, 5)];
  },
  code: [
    ["tốt[tập rỗng] = (1 phiên,   đã dùng 0 giờ)", "best[empty set] = (1 session,   0 hours used)"],
    ["với mỗi tập việc đã làm,     mỗi việc i chưa làm:", "for each set of finished tasks,     each task i not in it:"],
    ["    còn chỗ:     (phiên,   dùng + t[i])", "    it fits:     (sessions,   used + t[i])"],
    ["    không thì:     (phiên + 1,   t[i])", "    otherwise:     (sessions + 1,   t[i])"],
    ["    giữ cặp nhỏ hơn cho tập mới:     ít phiên trước,     rồi dùng ít giờ", "    keep the smaller pair for the new set:     fewer sessions first,     then less time used"],
    ["trả về số phiên của tập đầy đủ", "return the sessions of the full set"],
  ],

  record([T, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, F = 1 << n, C = new Int32Array(F).fill(99), U = new Int32Array(F), L = new Int32Array(F).fill(-1); C[0] = 1; for (let m = 0; m < F; m++) for (let i = 0; i < n; i++) if (!((m >> i) & 1)) { const f = U[m] + T[i] <= K, c = f ? C[m] : C[m] + 1, u = f ? U[m] + T[i] : T[i], q = m | (1 << i); if (c < C[q] || (c === C[q] && u < U[q])) { C[q] = c; U[q] = u; L[q] = i; } } const answer = C[F - 1], od = []; for (let m = F - 1; m; m ^= 1 << L[m]) od.push(L[m]); od.reverse(); const Sx = [[]]; let us = 0; od.forEach((i) => { if (us + T[i] > K) { Sx.push([]); us = 0; } us += T[i]; Sx[Sx.length - 1].push(i); }); const G = []; T.map((_, i) => i).sort((a, b) => T[b] - T[a]).forEach((i) => { let q = G.find((g) => g.reduce((a, j) => a + T[j], 0) + T[i] <= K); if (!q) { q = []; G.push(q); } q.push(i); }); const bad = G.length > answer;
    push(0, ["Chia việc vào các phiên", "Split tasks into sessions"], [`Mỗi việc phải làm trọn trong một phiên, mỗi phiên tối đa <b>${num(K)} giờ</b>. Ít nhất bao nhiêu phiên?`, `Every task must be finished within one session of at most <b>${numE(K)} hour${es(K)}</b>. What is the fewest sessions?`], { G: [] });
    push(0, [`Ít nhất ${num(answer)} phiên`, `At least ${numE(answer)}`], ["Mỗi hàng là một phiên.", "Each row is a session."], { G: Sx });
    push(1, ["Việc dài trước, nhét vào chỗ trống đầu tiên?", "Longest first, into the first gap?"], bad ? [`Ra <b>${num(G.length)}</b> phiên, thừa ${num(G.length - answer)}. Bài này không có cách tham lam nào luôn đúng.`, `That takes <b>${numE(G.length)}</b> sessions, ${numE(G.length - answer)} too many. No greedy rule always works here.`] : ["Lần này đúng, nhưng có bộ việc khiến nó thừa một phiên. Không có cách tham lam nào luôn đúng.", "Right this time, but some lists make it waste a session. No greedy rule always works."], { G, bad });
    push(2, [`Tối đa 14 việc: thử mọi tập`, "At most 14 tasks: try every set"], [`Ở đây có 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[n] || "¹" + "⁰¹²³⁴"[n - 10]} = ${num(F)} tập việc đã làm. Mỗi tập chỉ nhớ <b>(số phiên, giờ đã dùng ở phiên cuối)</b>.`, `Here 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[n] || "¹" + "⁰¹²³⁴"[n - 10]} = ${numE(F)} sets of finished tasks. Each remembers only <b>(sessions, time used in the last one)</b>.`], { G: [], dn: 0, c: [1, 0], lines: [0] });
    push(2, ["Cặp nào tốt hơn?", "Which pair is better?"], ["Ít phiên hơn luôn tốt hơn. Bằng số phiên thì <b>phiên cuối càng trống càng tốt</b>.", "Fewer sessions always win. On a tie, <b>the emptier the last session, the better</b>."], { G: [], dn: 0, c: [1, 0], lines: [4] });
    { const cur = [[]]; let m = 0, u = 0; od.forEach((i, z) => { const f = u + T[i] <= K; if (!f) { cur.push([]); u = 0; } u += T[i]; cur[cur.length - 1].push(i); m |= 1 << i; const k = z + 1; push(2, f ? [`Thêm việc ${T[i]} giờ: còn chỗ`, `Add the ${T[i]}-hour task: it fits`] : [`Thêm việc ${T[i]} giờ: mở phiên mới`, `Add the ${T[i]}-hour task: a new session`], [`Tốt nhất cho tập ${k} việc này là (${C[m]}, ${U[m]})${k > 1 ? `, chọn trong ${k} cách để việc nào làm cuối` : ""}.`, `The best for this set of ${k} is (${C[m]}, ${U[m]})${k > 1 ? `, out of ${k} choices for the last task` : ""}.`], { G: cur.map((q) => q.slice()), dn: m, i, c: [C[m], U[m]], lines: [1, f ? 2 : 3, 4] }); }); }
    end([`Ít nhất <b>${num(answer)}</b> phiên.`, `At least <b>${numE(answer)}</b> session${es(answer)}.`], ["Mỗi tập thử n việc: <b>O(2ⁿ × n)</b>, khoảng 230 nghìn bước khi n = 14.", "n tasks for each set: <b>O(2ⁿ × n)</b>, about 230 thousand steps for n = 14."], ["Xếp thùng với n nhỏ? <b>Quy hoạch động trên tập con</b>, nhớ cặp (số thùng, chỗ đã dùng).", "Bin packing with small n? <b>DP over subsets</b>, storing (bins, space used)."], { G: Sx, dn: F - 1, c: [answer, U[F - 1]], lines: [5] });
    return { answer, steps, T, K, n, rows: Math.max(G.length, Sx.length), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { T, K, n, rows, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cl = ["g0", "g1", "g3", "g4", "g2"], col = (i) => cl[i % 5]; const s = Math.min(42, (W - 8) / n), used = new Set(st.G.flat()); T.forEach((v, i) => { const on = used.has(i), X = W / 2 + (i - (n - 1) / 2) * s; g.box("t" + i, X, y + 18, s - 5, 32, { t: String(v), size: s < 28 ? 12 : 16, bold: true, r: 6, c: on ? "soft" : col(i), fill: on ? "none" : "tint", dash: on, on: st.i === i, ink: on ? "soft" : "ink" }); if (st.dn != null) g.text("m" + i, X, y + 44, (st.dn >> i) & 1 ? "1" : "0", { size: 13, bold: !!((st.dn >> i) & 1), c: (st.dn >> i) & 1 ? "g2" : "soft" }); }); y += 58; const lw = 26, u = Math.min(30, (W - lw - 12) / K), x0 = W / 2 - (lw + u * K) / 2 + lw; for (let q = 0; q < rows; q++) { const Yr = y + 16 + q * 36, L = st.G[q]; g.text("l" + q, x0 - 16, Yr, String(q + 1), { size: 14, bold: true, c: L ? (st.bad ? "red" : "ink") : "soft" }); g.box("f" + q, x0 + (K * u) / 2, Yr, K * u, 30, { t: "", r: 4, c: L && st.bad ? "red" : L ? "ink" : "line", fill: "none", dash: !L, layer: 0 }); let a = 0; (L || []).forEach((i) => { g.box("b" + i, x0 + (a + T[i] / 2) * u, Yr, T[i] * u - 3, 25, { t: String(T[i]), size: u * T[i] < 20 ? 11.5 : 15, bold: true, r: 4, c: st.bad ? "red" : col(i), fill: st.i === i ? "solid" : "tint", on: st.i === i }); a += T[i]; }); } y += rows * 36 + 8; if (st.c) chips("c", [[`phiên: ${st.c[0]}`, `sessions: ${st.c[0]}`], [`phiên cuối dùng: ${st.c[1]} / ${K}`, `last one used: ${st.c[1]} / ${K}`]], (v, i) => (i ? "g1" : "g2"), { size: 13.5, h: 27 });
    if (st.done) ans([`${out} phiên`, `${outE} session${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
