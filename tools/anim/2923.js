const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2923, Find Champion I. Every comparison rules out the losing team for good, so keep one candidate, let each next team challenge it, and n − 1 comparisons are enough. Viewers play, pause, step or scrub, switch language, change speed and try random tournaments of 3 to 6 teams.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 1, 0, 0], [1, 0, 1, 0, 0], [0, 0, 0, 0, 0], [1, 1, 1, 0, 1], [1, 1, 1, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 1], [1, 0, 1], [0, 0, 0]]] },
    ex1: { name: ["Đội 0 mạnh nhất", "Team 0 is the strongest"], input: [[[0, 1, 1, 1], [0, 0, 1, 1], [0, 0, 0, 1], [0, 0, 0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), p = arr(n, (i) => i).sort(() => Math.random() - .5); return [arr(n, (i) => arr(n, (j) => (p[i] > p[j] ? 1 : 0)))];
  },
  code: [
    "cand = 0",
    "for i in range(1, len(grid)):",
    "    if grid[i][cand] == 1:",
    "        cand = i",
    "return cand",
  ],

  record([G]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, S = []; let c = 0; for (let i = 1; i < n; i++) { const old = c, win = G[i][c] === 1; if (win) c = i; S.push({ i, old, win, c }); }
    const answer = c, plain = G.findIndex((w) => w.reduce((s, v) => s + v, 0) === n - 1); if (plain !== answer) throw new Error("elimination differs from checking every row");
    push(0, ["Đội nào không thua ai?", "Which team is beaten by nobody?"], ["Ô ở hàng i, cột j là <b>1</b> nếu đội i mạnh hơn đội j. Tìm đội vô địch: <b>không đội nào mạnh hơn</b> nó.", "The cell at row i, column j is <b>1</b> when team i is stronger than team j. Find the champion: <b>no team is stronger</b>."], { start: 1 });
    push(0, [`Vô địch: đội ${answer}`, `The champion: team ${answer}`], [`Hàng ${answer} toàn số 1, cột ${answer} toàn số 0: thắng hết, không thua ai.`, `Row ${answer} is all 1s and column ${answer} is all 0s: it beats everyone and loses to no one.`], { win: 1 });
    push(1, ["Xem trọn hàng của từng đội?", "Read every team's whole row?"], [`${n} đội, mỗi đội ${n - 1} ô: tới <b>${n * (n - 1)}</b> ô, tức là <b>O(n²)</b>. Nhiều phép so chỉ hỏi lại về đội <b>đã thua rồi</b>.`, `${n} teams with ${n - 1} cells each: up to <b>${n * (n - 1)}</b> cells, <b>O(n²)</b>. Many of them ask about teams that <b>have already lost</b>.`], { start: 1, full: 1 });
    push(1, ["Mỗi trận loại hẳn một đội", "Each comparison removes one team"], [`Đội thua <b>không thể</b> là vô địch nữa. Có ${n} đội, loại ${n - 1} đội là xong: chỉ cần <b>${n - 1}</b> lần so.`, `The loser <b>can no longer</b> be the champion. With ${n} teams, removing ${n - 1} is enough: only <b>${n - 1}</b> comparison${es(n - 1)}.`], { start: 1 });
    push(2, ["Đội 0 giữ ghế trước", "Team 0 takes the seat first"], ["Ứng viên đầu tiên là ai cũng được. Các đội sau lần lượt <b>thách đấu</b>.", "Any team can be the first candidate. The others <b>challenge</b> it one by one."], { c: 0, i: 0, lines: [0] });
    S.forEach((q) => push(2, q.win ? [`Đội ${q.i} thắng đội ${q.old}: đổi ghế`, `Team ${q.i} beats team ${q.old}: new candidate`] : [`Đội ${q.i} thua đội ${q.old}: giữ nguyên`, `Team ${q.i} loses to team ${q.old}: no change`], q.win ? [`Hàng ${q.i}, cột ${q.old} là <b>1</b>. Đội ${q.old} bị loại, ứng viên mới là đội <b>${q.i}</b>.`, `Row ${q.i}, column ${q.old} is <b>1</b>. Team ${q.old} is out, and the candidate is now team <b>${q.i}</b>.`] : [`Hàng ${q.i}, cột ${q.old} là <b>0</b>. Đội ${q.i} bị loại, ứng viên vẫn là đội <b>${q.old}</b>.`, `Row ${q.i}, column ${q.old} is <b>0</b>. Team ${q.i} is out, and the candidate is still team <b>${q.old}</b>.`], { c: q.c, i: q.i, cell: [q.i, q.old], out: q.win ? q.old : q.i, lines: q.win ? [1, 2, 3] : [1, 2] }));
    end([`Đội vô địch: <b>${answer}</b>.`, `The champion is team <b>${answer}</b>.`], [`Chỉ ${n - 1} lần so: <b>O(n)</b> thời gian, O(1) bộ nhớ.`, `Only ${n - 1} comparison${es(n - 1)}: <b>O(n)</b> time, O(1) memory.`], ["Mỗi phép so loại chắc một ứng viên? Giữ <b>một ứng viên</b> và cho thách đấu dần, như bài 277 và bài 169.", "Does each comparison rule out one candidate? Keep <b>one candidate</b> and let the rest challenge it, as in problems 277 and 169."], { win: 1, lines: [4] });
    return { answer, steps, G, n };
  },

  draw(st, g, { G, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 9) note("big", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else {
    note("h", st.part === 2 ? ["xanh ngọc: ứng viên, đỏ: vừa bị loại", "teal: candidate, red: just ruled out"] : ["các đội", "the teams"], { size: 13, c: "soft" });
    cells("t", G.map((_, i) => i), (v, i) => (st.win ? (i === answer ? "g2#" : "line-") : st.start ? "g0" : i === st.c ? "g2#" : i === st.out ? "red#" : i < st.i ? "line-" : "g0"), { max: 46, h: 34, idx: false });
    y += 4; table("g", G.map((w, i) => w.map((v, j) => (i === j ? "·" : v))), (v, i, j) => { if (i === j) return "line-"; if (st.win) return i === answer ? "g2#" : j === answer ? "g2" : "line-"; if (st.cell) return i === st.cell[0] && j === st.cell[1] ? "g1#" : "line"; return st.full ? "g1" : v ? "g0" : "line"; }, { max: 46, h: 36, top: G.map((_, j) => j), side: G.map((_, i) => i) });
    if (st.part === 2) note("n", [`ứng viên: đội ${st.c}`, `candidate: team ${st.c}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans([`đội ${answer}`, `team ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
