const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2924, Find Champion II. A team is beaten as soon as one arrow points at it. Mark those teams; without cycles, a single unbeaten team must be stronger than all others, and two unbeaten teams mean no champion. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of teams and arrows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[2, 0], [2, 1], [0, 3], [1, 3], [3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 2], [1, 3], [1, 2]]] },
    ex1: { name: ["Không có trận nào", "No arrows at all"], input: [2, []] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6), p = arr(n, () => 0).map((_, i) => i); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } const E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r(1, 5) < 3) E.push([p[i], p[j]]); return [n, E];
  },
  code: [
    ["thua[v] = sai với mọi đội", "beaten[v] = false for every team"],
    ["với mỗi mũi tên u → v:   thua[v] = đúng", "for each arrow u → v:   beaten[v] = true"],
    ["chỉ còn đúng một đội chưa thua:   trả về đội ấy", "exactly one team is not beaten:   return it"],
    ["ngược lại:   trả về −1", "otherwise:   return −1"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = Array(n).fill(false), sm = n <= 8 && E.length <= 14, T = []; E.forEach(([u, v], i) => { const f = B[v]; B[v] = true; if (sm) T.push({ e: i, u, v, f, B: [...B] }); }); const U = []; B.forEach((b, i) => { if (!b) U.push(i); }); const answer = U.length === 1 ? U[0] : -1, li = U.length > 8 ? U.slice(0, 8).join(", ") + ", …" : U.join(", ");
    push(0, ["Ai là nhà vô địch duy nhất?", "Who is the only champion?"], ["Mũi tên u → v: đội u <b>mạnh hơn</b> v. Vô địch là đội không bị ai mạnh hơn.", "An arrow u → v means u is <b>stronger</b> than v. The champion has nobody above it."], {});
    push(0, answer >= 0 ? [`Đội ${answer}`, `Team ${answer}`] : ["Không có đội duy nhất", "There is no single one"], answer >= 0 ? ["Không mũi tên nào chỉ vào nó.", "No arrow points at it."] : [`Các đội <b>${li}</b> đều chưa thua ai: trả về <b>−1</b>.`, `Teams <b>${li}</b> are all unbeaten: return <b>−1</b>.`], { B: [...B], fin: true });
    push(1, ["Từ mỗi đội đi thử tới mọi đội?", "Walk from each team to all others?"], ["Đúng nhưng thừa: <b>O(n · (n + m))</b>.", "It works but is wasteful: <b>O(n · (n + m))</b>."], {});
    push(2, ["Có mũi tên chỉ vào là đã thua", "An incoming arrow means beaten"], ["Chỉ cần <b>đánh dấu đầu nhọn</b> của mỗi mũi tên.", "Just <b>mark the tip</b> of every arrow."], { B: Array(n).fill(false), lines: [0] });
    const TT = T.length > 9 ? [...T.slice(0, 7), ...T.slice(-1)] : T;
    TT.forEach((t) => push(2, [`${t.u} → ${t.v}: đội ${t.v} thua`, `${t.u} → ${t.v}: team ${t.v} is beaten`], t.f ? ["Đã đánh dấu từ trước.", "It was marked already."] : [`Đánh dấu đội <b>${t.v}</b>.`, `Mark team <b>${t.v}</b>.`], { ...t, lines: [1] })); if (!sm) push(2, ["Đi qua mọi mũi tên", "Go over all arrows"], [`${num(E.length)} mũi tên.`, `${numE(E.length)} arrows.`], { lines: [1] });
    push(2, U.length === 1 ? ["Chỉ còn một đội chưa thua", "Just one team is unbeaten"] : [`Còn ${num(U.length)} đội chưa thua`, `${numE(U.length)} teams are unbeaten`], U.length === 1 ? ["Không có vòng tròn, nên đi <b>ngược mũi tên</b> từ đội nào cũng về tới nó.", "There are no cycles, so walking <b>back along arrows</b> from any team ends at it."] : ["Không đội nào trong số đó mạnh hơn đội kia.", "None of them is stronger than another."], { B: [...B], fin: true, lines: [U.length === 1 ? 2 : 3] });
    end(answer >= 0 ? [`Vô địch: đội <b>${answer}</b>.`, `The champion: team <b>${answer}</b>.`] : ["Không có vô địch duy nhất: <b>−1</b>.", "No single champion: <b>−1</b>."], ["Một lượt mũi tên, một lượt đội: <b>O(n + m)</b>.", "One pass over arrows, one over teams: <b>O(n + m)</b>."], ["Trong đồ thị không vòng, hãy nhìn các đỉnh <b>không có mũi tên đi vào</b>.", "In a graph without cycles look at nodes with <b>no incoming arrow</b>."], { B: [...B], fin: true, lines: [answer >= 0 ? 2 : 3] });
    return { answer, steps, n, E, sm, answer };
  },

  draw(st, g, { n, E, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(quá nhiều đội để vẽ)", "(too many teams to draw)"]); if (st.B && n <= 20) chips("t", st.B.map((_, i) => i), (_, i) => (st.B[i] ? "red-" : "g2!"), { size: 13 }); } else { const P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [n === 1 ? .5 : .5 + Math.cos(a) * .5, n === 1 ? .5 : .5 + Math.sin(a) * .5, i]; }); graph("t", P, E, (i) => (!st.B ? "" : st.B[i] ? (st.v === i ? "red!" : "red") : st.fin ? "g2#" : st.u === i ? "g0!" : ""), (j) => (st.e === j ? "g1!" : st.e != null && j > st.e ? "-" : ""), { arrow: true, h: 200, w: Math.min(W - 40, 270), r: 17 }); if (st.B) chips("z", [["đỏ: đã thua", "red: beaten"], [`chưa thua: ${st.B.filter((b) => !b).length}`, `unbeaten: ${st.B.filter((b) => !b).length}`]], (_, i) => (i ? "g2" : "red"), { size: 13 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`đội ${answer}`, `team ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
