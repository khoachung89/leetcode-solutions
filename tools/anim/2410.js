const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2410, Maximum Matching of Players With Trainers. Sort both sides. The weakest trainer either takes the weakest waiting player or can take nobody at all, so two pointers walking forward give the most pairs. Viewers play, pause, step or scrub, switch language, change speed and try random small teams.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 5, 6], [9, 4, 2, 5, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 7, 9], [8, 2, 5, 8]] },
    ex1: { name: ["Huấn luyện viên quá yếu", "The trainer is too weak"], input: [[5], [4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 15)), arr(r(1, 7), () => r(1, 15))];
  },
  code: [
    ["sắp xếp cầu thủ và huấn luyện viên tăng dần", "sort players and trainers in ascending order"],
    ["i = 0          (cầu thủ yếu nhất còn chờ)", "i = 0          (the weakest player still waiting)"],
    ["với mỗi huấn luyện viên t:", "for each trainer t:"],
    ["    còn cầu thủ và cầu thủ i ≤ t:   ghép,     i += 1", "    a player waits and player i ≤ t:   match,     i += 1"],
    ["    không thì:   t không nhận được ai,   bỏ qua", "    otherwise:   t can take nobody,   skip"],
    ["trả về i", "return i"],
  ],

  record([P0, T0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [...P0].sort((a, b) => a - b), Q = [...T0].sort((a, b) => a - b), m = P.length, n = Q.length, L = [], S = []; let i = 0; Q.forEach((t, j) => { const wait = i < m, ok = wait && P[i] <= t; if (ok) { L.push([i, j]); i++; } if (n <= 9 && m <= 9) S.push({ j, ok, wait, i: ok ? i - 1 : i, k: L.length }); }); const answer = i, sm = m <= 9 && n <= 9 && [...P, ...Q].every((v) => v < 1000); const G = []; if (sm) { const u = Array(n).fill(false); P0.forEach((p, a) => { const b = T0.findIndex((t, z) => !u[z] && t >= p); if (b >= 0) { u[b] = true; G.push([a, b]); } }); }
    push(0, ["Ghép cầu thủ với huấn luyện viên", "Match players with trainers"], ["Huấn luyện viên có sức chứa t nhận được cầu thủ năng lực <b>không quá t</b>. Mỗi người chỉ ghép một lần.", "A trainer of capacity t can take a player of ability <b>at most t</b>. Everyone is matched at most once."], { raw: true });
    push(0, [`Nhiều nhất ${num(answer)} cặp`, `At most ${numE(answer)} pair${es(answer)}`], ["Chỉ cần đếm số cặp.", "Only the number of pairs matters."], { L });
    push(1, ["Gặp ai vừa thì ghép luôn?", "Take the first trainer that fits?"], sm && G.length < answer ? [`Chỉ được <b>${G.length}</b> cặp: người mạnh bị dùng cho cầu thủ yếu mất rồi.`, `That gives just <b>${G.length}</b> pair${es(G.length)}: strong trainers get used up on weak players.`] : ["Dễ phí huấn luyện viên mạnh cho cầu thủ yếu. Còn thử mọi cách ghép thì quá nhiều.", "It may waste strong trainers on weak players. And trying every matching is far too much."], sm && G.length < answer ? { raw: true, L: G, bad: true } : { raw: true });
    push(2, ["Sắp xếp, xét người yếu trước", "Sort, and start with the weakest"], ["Huấn luyện viên yếu nhất mà không nhận nổi <b>cầu thủ yếu nhất</b> thì không nhận nổi ai. Nhận được thì ghép ngay.", "If the weakest trainer cannot take the <b>weakest player</b>, it can take nobody. Otherwise match them at once."], { L: [], lines: [0, 1] });
    if (sm) S.forEach((s) => push(2, s.ok ? [`${Q[s.j]} nhận ${P[s.i]}`, `${Q[s.j]} takes ${P[s.i]}`] : s.wait ? [`${Q[s.j]} không nhận nổi ${P[s.i]}`, `${Q[s.j]} cannot take ${P[s.i]}`] : [`${Q[s.j]}: không còn cầu thủ nào`, `${Q[s.j]}: no player is left`], s.ok ? [`Đã có <b>${s.k}</b> cặp.`, `<b>${s.k}</b> pair${es(s.k)} so far.`] : s.wait ? ["Mọi cầu thủ khác còn mạnh hơn nữa: <b>bỏ qua</b>.", "All other players are even stronger: <b>skip</b>."] : ["Ai cũng đã được ghép.", "Everyone is already matched."], { L: L.slice(0, s.k), j: s.j, i: s.wait ? s.i : -1, ok: s.ok, lines: s.ok ? [2, 3] : [2, 4] })); else push(2, ["Hai con trỏ cùng đi tới", "Two pointers moving forward"], ["Mỗi huấn luyện viên một phép so.", "One comparison per trainer."], { lines: [2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> cặp.`, `At most <b>${numE(answer)}</b> pair${es(answer)}.`], ["Sắp xếp rồi đi một lượt: <b>O(n log n + m log m)</b>.", "Sort, then one pass: <b>O(n log n + m log m)</b>."], ["Ghép theo ngưỡng? <b>Sắp xếp hai bên</b> rồi dùng hai con trỏ.", "Matching by a threshold? <b>Sort both sides</b> and use two pointers."], { L, lines: [5] });
    return { answer, steps, P0: sm ? P0 : [], T0: sm ? T0 : [], P: sm ? P : [], Q: sm ? Q : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P0, T0, P, Q, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều người để vẽ)", "(too many people to draw)"]); else { const A = st.raw ? P0 : P, B = st.raw ? T0 : Q, L = st.L || [], pa = L.map((l) => l[0]), pb = L.map((l) => l[1]), cu = st.j != null, c = st.bad ? "red" : "g2"; note("a", ["cầu thủ (năng lực)", "players (ability)"], { size: 12.5 }); const C = cells("p", A, (_, i) => (cu && i === st.i ? (st.ok ? "g2!" : "red!") : pa.includes(i) ? c : "g0"), { max: 44, idx: false }), ya = C.y + C.h / 2; y += 46; const D = cells("t", B, (_, j) => (cu && j === st.j ? (st.ok ? "g2!" : "red!") : pb.includes(j) ? c : cu && j < st.j ? "-" : "g1"), { max: 44, idx: false }), yb = D.y - D.h / 2; L.forEach(([i, j], k) => g.line("l" + k, C.X(i), ya + 2, D.X(j), yb - 2, { c, w: cu && k === L.length - 1 && st.ok ? 3.6 : 2.4 })); if (cu && !st.ok && st.i >= 0) g.line("x", C.X(st.i), ya + 2, D.X(st.j), yb - 2, { c: "red", w: 2.4, dash: true }); note("b2", ["huấn luyện viên (sức chứa)", "trainers (capacity)"], { size: 12.5 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
