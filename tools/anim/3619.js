const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3619, Count Islands With Total Value Divisible by K. Every positive cell belongs to exactly one island, so scan once and flood each new island, adding its values as a remainder mod k. A remainder of zero counts. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 1, 0, 0, 3], [0, 5, 0, 2, 2], [0, 0, 0, 0, 0], [6, 0, 1, 2, 0], [4, 0, 0, 4, 0]], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 2, 1, 0, 0], [0, 5, 0, 0, 5], [0, 0, 1, 0, 0], [0, 1, 4, 7, 0], [0, 2, 0, 0, 8]], 5] },
    ex1: { name: ["Chạm góc không nối", "Corners do not connect"], input: [[[3, 0, 3, 0], [0, 3, 0, 3], [3, 0, 3, 0]], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 5), n = r(3, 6); return [arr(m, () => arr(n, () => (r(0, 1) ? r(1, 9) : 0))), r(2, 4)];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["với mỗi ô dương chưa thăm:", "for each positive unvisited cell:"],
    ["    loang ra cả đảo theo bốn hướng, đánh dấu từng ô", "    flood its island in four directions, marking cells"],
    ["    dư = tổng giá trị các ô   mod k", "    rem = sum of the cell values   mod k"],
    ["    nếu dư = 0:   đếm += 1", "    if rem = 0:   count += 1"],
    ["return đếm", "return count"],
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, id = G.map((q) => q.map(() => -1)), I = []; for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) { if (!G[a][b] || id[a][b] >= 0) continue; const c = [], S = [[a, b]]; id[a][b] = I.length; let s = 0; for (let h = 0; h < S.length; h++) { const [x, z] = S[h]; s += G[x][z]; c.push([x, z, s]); for (const [p, q] of [[x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]]) if (p >= 0 && q >= 0 && p < m && q < n && G[p][q] && id[p][q] < 0) { id[p][q] = I.length; S.push([p, q]); } } I.push({ c, s, ok: s % k === 0 }); } const answer = I.filter((q) => q.ok).length, ns = I.length; let cnt = 0;
    push(0, ["Các ô dương dính nhau là một đảo", "Touching positive cells form an island"], ["Dính theo bốn hướng: trên, dưới, trái, phải. <b>Chạm góc không tính</b>.", "Four directions: up, down, left, right. <b>Corners do not count</b>."], { v: ns, col: true });
    push(0, [`Đảo nào có tổng chia hết cho ${num(k)}?`, `Which islands have a sum divisible by ${numE(k)}?`], [`Có ${num(ns)} đảo, trong đó <b>${num(answer)}</b> đảo đạt.`, `There ${ns === 1 ? "is" : "are"} ${numE(ns)} island${es(ns)}, and <b>${numE(answer)}</b> qualif${answer === 1 ? "ies" : "y"}.`], { v: ns });
    push(1, ["Cộng từng ô rồi ghép sau?", "Add cells now, merge later?"], ["Một đảo có thể uốn khúc: hai phần tưởng rời <b>nối nhau ở phía dưới</b>.", "An island can bend: two parts that look apart may <b>join further down</b>."], { v: 0 });
    push(1, ["Loang bằng đệ quy?", "Flood with recursion?"], ["Đảo có thể dài 100.000 ô, đệ quy dễ <b>tràn ngăn xếp</b>. Dùng hàng đợi hoặc ngăn xếp tự quản.", "An island may have 100,000 cells and recursion can <b>overflow</b>. Use your own queue or stack."], { v: 0 });
    push(2, ["Quét lưới, gặp đảo mới thì loang", "Scan, and flood each new island"], ["Đánh dấu ô đã thăm nên mỗi đảo <b>chỉ tính một lần</b>.", "Visited cells are marked, so each island is <b>counted once</b>."], { v: 0, lines: [0, 1] });
    I.slice(0, 12).forEach((q, i) => { if (i === 0 && q.c.length <= 8) q.c.forEach(([x, z, s], h) => push(2, [`Đảo 1: thêm ô có số ${num(G[x][z])}`, `Island 1: add the cell with ${numE(G[x][z])}`], [`Tổng ${num(s)}, dư <b>${num(s % k)}</b>.`, `Sum ${numE(s)}, remainder <b>${numE(s % k)}</b>.`], { v: 0, cur: q.c.slice(0, h + 1), at: [x, z], s, cnt: 0, lines: [2, 3] })); if (q.ok) cnt++; push(2, [`Đảo ${i + 1}: tổng ${num(q.s)}`, `Island ${i + 1}: sum ${numE(q.s)}`], q.ok ? [`${num(q.s)} mod ${num(k)} = <b>0</b>: đếm thêm một.`, `${numE(q.s)} mod ${numE(k)} = <b>0</b>: count it.`] : [`${num(q.s)} mod ${num(k)} = <b>${num(q.s % k)}</b>: không đạt.`, `${numE(q.s)} mod ${numE(k)} = <b>${numE(q.s % k)}</b>: no.`], { v: i + 1, hi: i, s: q.s, cnt, lines: q.ok ? [2, 3, 4] : [2, 3] }); });
    end([`Có <b>${num(answer)}</b> đảo đạt.`, `<b>${numE(answer)}</b> island${es(answer)} qualif${answer === 1 ? "ies" : "y"}.`], ["Mỗi ô thăm một lần: <b>O(m · n)</b>.", "Each cell is visited once: <b>O(m · n)</b>."], ["Nhóm ô dính nhau? <b>Loang một lần</b>, vừa đi vừa cộng thứ cần tính.", "Groups of touching cells? <b>Flood once</b>, summing what you need along the way."], { v: ns, lines: [5] });
    return { answer, steps, G, k, m, n, id, I: I.slice(0, 40).map((q) => [q.s, q.ok]) };
  },

  draw(st, g, { G, k, m, n, id, I, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(48, (W - 10) / n, 260 / m), big = Math.max(...G.flat()) > 9999, X = (j) => W / 2 + (j - (n - 1) / 2) * c, y0 = y + c / 2 + 2, Y = (i) => y0 + i * c, cs = new Set((st.cur || []).map(([a, b]) => a * n + b)), co = ["g0", "g1", "g2", "g3", "g4"];
    const lk = (i, j) => { const d = id[i][j]; if (d < 0) return "-"; if (cs.has(i * n + j)) return "g1" + (st.at[0] === i && st.at[1] === j ? "!" : ""); if (d < st.v) return st.col ? co[d % 5] : I[d] && I[d][1] ? "g2" + (st.hi === d ? "!" : "") : "g1" + (st.hi === d ? "!" : ""); return ""; };
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const d = id[i][j]; if (d >= 0) { const s = look(lk(i, j)); if (j + 1 < n && id[i][j + 1] === d) g.line(`h${i}_${j}`, X(j) + c / 2 - 5, Y(i), X(j + 1) - c / 2 + 5, Y(i), { c: s.c, w: 5 }); if (i + 1 < m && id[i + 1][j] === d) g.line(`v${i}_${j}`, X(j), Y(i) + c / 2 - 5, X(j), Y(i + 1) - c / 2 + 5, { c: s.c, w: 5 }); } g.box(`g${i}_${j}`, X(j), Y(i), c - 8, c - 8, { t: G[i][j], size: big ? 10 : Math.min(17, c * .42), bold: d >= 0, r: 6, ...look(lk(i, j)) }); }
    y = y0 + (m - .5) * c + 8; if (!st.col && st.v) note("n", ["xanh: chia hết; cam: không", "green: divisible; orange: not"], { size: 13 }); if (st.s != null && !st.done) chips("z", [[`tổng: ${st.s}`, `sum: ${st.s}`], [`dư: ${st.s % k}`, `rem: ${st.s % k}`], [`đếm: ${st.cnt}`, `count: ${st.cnt}`]], (_, i) => (i === 2 ? "g4" : i === 1 && st.s % k === 0 ? "g2" : ""), { size: 14 });
    if (st.done) ans([`${answer} đảo`, `${answer} island${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
