const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2685, Count the Number of Complete Components. Points are put round a circle, group by group. A group is complete exactly when its lines number v(v − 1)/2, so counting points and lines is enough. In an incomplete group the missing lines appear dashed in red. Viewers play, pause, step or scrub, switch language, change speed and try random small graphs of a few groups.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, [[0, 3], [3, 5], [0, 5], [0, 7], [5, 7], [1, 4], [4, 6], [1, 6], [2, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, [[0, 1], [0, 2], [1, 2], [3, 4], [3, 5]]] },
    ex1: { name: ["Không có cạnh nào", "No edges at all"], input: [3, []] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8), c = arr(n, () => r(0, 2)), E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (c[i] === c[j] && r(0, 9) < 8) E.push([i, j]); return [n, E];
  },
  code: [
    ["gộp hai đầu của mỗi cạnh vào một nhóm", "join the two ends of each edge into one group"],
    ["với mỗi nhóm:   đếm v đỉnh và e cạnh", "for each group:   count v points and e edges"],
    ["    e = v × (v − 1) / 2:   đáp án += 1          (đủ mọi cặp)", "    e = v × (v − 1) / 2:   answer += 1          (every pair is there)"],
    ["trả về đáp án", "return answer"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const p = Array.from({ length: n }, (_, i) => i), f = (x) => (p[x] === x ? x : (p[x] = f(p[x]))); for (const [a, b] of E) { const x = f(a), z = f(b); if (x !== z) p[Math.max(x, z)] = Math.min(x, z); } const Gp = []; for (let i = 0; i < n; i++) if (f(i) === i) Gp.push(Array.from({ length: n }, (_, q) => q).filter((q) => f(q) === i)); const hs = new Set(E.map(([a, b]) => a < b ? `${a},${b}` : `${b},${a}`)); const I = Gp.map((c) => { const e = E.filter(([a]) => f(a) === c[0]).length, v = c.length, ms = []; c.forEach((a, i) => c.slice(i + 1).forEach((b) => { if (!hs.has(`${a},${b}`)) ms.push([a, b]); })); return { c, v, e, need: v * (v - 1) / 2, ok: e === v * (v - 1) / 2, ms }; }); const answer = I.filter((x) => x.ok).length, sm = n <= 10;
    push(0, ["Nhóm nào nối đủ mọi cặp?", "Which groups have every pair joined?"], ["Các đỉnh đi tới nhau được là một nhóm. Đếm nhóm mà <b>mọi cặp</b> đều có cạnh nối thẳng.", "Points that can reach each other form a group. Count the groups where <b>every pair</b> has a direct line."], {});
    push(0, [`Có ${answer} nhóm đầy đủ`, `${answer} complete group${es(answer)}`], ["Đỉnh đứng <b>một mình</b> cũng tính là đầy đủ.", "A point <b>alone</b> counts as complete."], { all: true });
    push(1, ["Kiểm tra từng cặp đỉnh?", "Check every pair of points?"], [`Cần tra cạnh cho <b>${num(I.reduce((s, x) => s + x.need, 0))}</b> cặp. Có cách chỉ cần đếm.`, `It means looking up <b>${numE(I.reduce((s, x) => s + x.need, 0))}</b> pair${es(I.reduce((s, x) => s + x.need, 0))}. Counting alone is enough.`], {});
    push(2, ["Chỉ cần đếm số cạnh", "Just count the lines"], ["v đỉnh có <b>v(v − 1)/2</b> cặp. Không có cạnh lặp, nên đủ số cạnh là <b>đủ mọi cặp</b>.", "v points have <b>v(v − 1)/2</b> pairs. No line repeats, so enough lines means <b>every pair</b>."], { k: 0, col: true, lines: [0] });
    if (sm) I.forEach((x, i) => push(2, [`Nhóm ${x.c.join(", ")}: ${x.ok ? "đầy đủ" : "thiếu"}`, `Group ${x.c.join(", ")}: ${x.ok ? "complete" : "not complete"}`], x.v === 1 ? ["1 đỉnh cần <b>0</b> cạnh: luôn đủ.", "1 point needs <b>0</b> lines: always complete."] : [`${x.v} đỉnh cần ${x.need} cạnh, có <b>${x.e}</b>${x.ok ? "" : `, thiếu ${x.need - x.e}`}.`, `${x.v} points need ${x.need} line${es(x.need)}, there ${x.e === 1 ? "is" : "are"} <b>${x.e}</b>${x.ok ? "" : `, ${x.need - x.e} missing`}.`], { k: i + 1, cur: i, lines: x.ok ? [1, 2] : [1] })); else push(2, ["Đếm cho từng nhóm", "Count for each group"], ["Cộng đỉnh và cạnh vào nhóm của chúng.", "Add points and lines to their group."], { lines: [1, 2] });
    end([`Số nhóm đầy đủ: <b>${answer}</b>.`, `Complete groups: <b>${answer}</b>.`], ["Mỗi đỉnh, mỗi cạnh một lần: <b>O(n + e)</b>.", "Each point and line once: <b>O(n + e)</b>."], ["\"Đủ mọi cặp\"? So <b>số lượng</b> với mức tối đa.", "\"Every pair\"? Compare the <b>count</b> with the maximum."], { all: true, lines: [3] });
    return { answer, steps, N0: n, E, sm, I: sm ? I : null, answer };
  },

  draw(st, g, { N0, E, sm, I, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đồ thị quá lớn để vẽ)", "(graph too large to draw)"]); else { const at = {}, P = [], gi = {}; let q = 0; I.forEach((x, i) => x.c.forEach((v) => { gi[v] = i; const a = 2 * Math.PI * (q++ + 0.5) / N0 - Math.PI / 2; P[v] = [N0 === 1 ? 0.5 : 0.5 + 0.36 * Math.cos(a), N0 === 1 ? 0.5 : 0.5 + 0.5 * Math.sin(a), String(v)]; })); const done = (i) => st.all || (st.k != null && i < st.k), ms = st.cur != null ? I[st.cur].ms : []; const EE = [...E, ...ms]; graph("e", P, EE, (v) => (st.col ? ["g0", "g1", "g3", "g4"][gi[v] % 4] : done(gi[v]) ? (I[gi[v]].ok ? "g2" : "red") + (gi[v] === st.cur ? "!" : "") : ""), (i) => (i >= E.length ? "red~" : done(gi[E[i][0]]) && gi[E[i][0]] === st.cur ? (I[st.cur].ok ? "g2" : "ink") : ""), { h: 190, w: Math.min(W, 320) }); if (st.all || st.k) chips("z", I.slice(0, st.all ? I.length : st.k).map((x) => `${x.e} / ${x.need} ${x.ok ? "✓" : "✗"}`), (_, i) => (I[i].ok ? "g2" : "red") + (i === st.cur ? "!" : ""), { size: 13, h: 26 }); else note("n", st.col ? ["mỗi màu là một nhóm", "each colour is a group"] : " ", { size: 12.5 }); }
    if (st.done) ans([`${answer} nhóm`, `${answer} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
