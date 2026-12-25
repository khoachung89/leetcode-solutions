const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2192, All Ancestors of a Node in a Directed Acyclic Graph. Turn the question around. Instead of asking who reaches v, start from every node a in order and write a on the list of everything it reaches, so the lists come out sorted by themselves. Viewers play, pause, step or scrub, switch language, change speed and try random small directed graphs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[4, 1], [4, 3], [0, 3], [1, 2], [3, 2], [3, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [8, [[0, 3], [0, 4], [1, 3], [2, 4], [2, 7], [3, 5], [3, 6], [3, 7], [4, 6]]] },
    ex1: { name: ["Một chuỗi đi lùi", "A chain going back"], input: [4, [[3, 2], [2, 1], [1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7), p = arr(n, () => 0).map((_, i) => i), E = []; for (let i = n - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!r(0, 2)) E.push([p[i], p[j]]); return [n, E];
  },
  code: [
    ["kết quả = n danh sách rỗng", "result = n empty lists"],
    ["với a = 0, 1, …, n − 1:", "for a = 0, 1, …, n − 1:"],
    ["    đi từ a theo các cạnh,     mỗi đỉnh chỉ thăm một lần", "    walk from a along the edges,     visiting each node once"],
    ["    mỗi đỉnh v tới được:     thêm a vào kết quả[v]", "    every node v reached:     append a to result[v]"],
    ["trả về kết quả", "return result"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = Array.from({ length: n }, () => []); E.forEach(([u, v]) => G[u].push(v)); const answer = Array.from({ length: n }, () => []), sm = n <= 8 && E.length <= 16, T = []; for (let a = 0; a < n; a++) { const s = new Uint8Array(n); s[a] = 1; const q = [a], h = []; while (q.length) { const u = q.pop(); for (const v of G[u]) if (!s[v]) { s[v] = 1; answer[v].push(a); h.push(v); q.push(v); } } if (sm) T.push({ a, h: h.sort((x, y) => x - y), L: answer.map((x) => [...x]) }); } const dp = Array.from({ length: n }, () => []); E.forEach(([u, v]) => dp[v].push(u)); let bv = -1; answer.forEach((x, v) => { if (x.length > dp[v].length && (bv < 0 || x.length > answer[bv].length)) bv = v; }); let P = []; if (sm) { const dg = Array(n).fill(0), od = []; E.forEach((e) => dg[e[1]]++); const q = dg.map((d, i) => (d ? -1 : i)).filter((i) => i >= 0); while (q.length) { const u = q.shift(); od.push(u); G[u].forEach((v) => { if (!--dg[v]) q.push(v); }); } P = Array(n); od.forEach((v, i) => { const t = -Math.PI * 0.75 + (2 * Math.PI * i) / n; P[v] = n === 1 ? [0.5, 0.5] : [0.5 + 0.46 * Math.cos(t), 0.5 + 0.48 * Math.sin(t)]; }); } const L0 = answer.map(() => []), tt = answer.reduce((s, x) => s + x.length, 0);
    push(0, ["Tổ tiên của mỗi đỉnh", "The ancestors of every node"], ["u là tổ tiên của v nếu đi theo mũi tên từ u <b>tới được</b> v. Liệt kê theo thứ tự tăng dần.", "u is an ancestor of v if the arrows lead <b>from u to v</b>. List them in ascending order."], { L: sm ? L0 : null });
    push(0, ["Danh sách của từng đỉnh", "One list per node"], [`Tổng cộng ${num(tt)} tổ tiên được ghi.`, `${numE(tt)} entries in total.`], { L: sm ? answer : null });
    push(1, ["Chỉ lấy cha trực tiếp?", "Only the direct parents?"], bv >= 0 ? [`Đỉnh ${num(bv)} có ${num(dp[bv].length)} cha trực tiếp nhưng <b>${num(answer[bv].length)}</b> tổ tiên. Ông bà cũng tính.`, `Node ${numE(bv)} has ${numE(dp[bv].length)} direct parent${es(dp[bv].length)} but <b>${numE(answer[bv].length)}</b> ancestors. Grandparents count too.`] : ["Lần này trùng, nhưng nói chung cha của cha <b>cũng là tổ tiên</b>.", "It agrees here, but parents of parents <b>count too</b>."], { L: sm ? L0 : null, src: bv >= 0 && sm ? null : null, h: bv >= 0 && sm ? answer[bv] : [], tg: bv >= 0 ? bv : null });
    push(2, ["Hỏi ngược lại: a tới được ai?", "Ask it backwards: whom does a reach?"], ["Đi từ a, tới đỉnh nào thì ghi a vào danh sách đỉnh đó. Lần lượt a = 0, 1, 2… nên danh sách <b>tự tăng dần</b>.", "Walk from a and write a on every list it reaches. With a = 0, 1, 2… the lists are <b>sorted by themselves</b>."], { L: sm ? L0 : null, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Đi từ ${t.a}`, `Walk from ${t.a}`], t.h.length ? [`Tới được <b>${t.h.join(", ")}</b>: ghi ${t.a} vào các danh sách đó.`, `It reaches <b>${t.h.join(", ")}</b>: write ${t.a} on their lists.`] : ["Không tới được đỉnh nào.", "It reaches nobody."], { L: t.L, src: t.a, h: t.h, lines: [1, 2, 3] })); else push(2, ["Lần lượt từng đỉnh", "Every node in turn"], ["Mỗi lượt đi một vòng đồ thị.", "One walk over the graph each."], { lines: [1, 2, 3] });
    end(["Mọi danh sách đã đủ và đúng thứ tự.", "All lists are complete and sorted."], ["n lần duyệt đồ thị: <b>O(n·(n + m))</b>.", "n walks over the graph: <b>O(n·(n + m))</b>."], ["Khó hỏi xuôi? <b>Đổi vai</b> nguồn và đích.", "Hard to ask forwards? <b>Swap</b> source and target."], { L: sm ? answer : null, lines: [4] });
    return { answer, steps, n, E: sm ? E : [], P, sm };
  },

  draw(st, g, { n, E, P, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đồ thị quá lớn để vẽ)", "(graph too large to draw)"]); else { const h = st.h || [], hit = (i) => h.includes(i), on = (u) => st.src === u || (st.src != null && hit(u)), tgt = (u) => st.tg != null && (hit(u) || u === st.tg); graph("g", P.map(([a, b], i) => [a, b, String(i)]), E, (i) => (i === st.src ? "g1#" : i === st.tg ? "red#" : st.src != null && hit(i) ? "g2!" : st.tg != null && hit(i) ? "g3!" : "g0"), (j) => (on(E[j][0]) ? "g1!" : tgt(E[j][0]) && tgt(E[j][1]) ? "g3!" : "soft"), { arrow: true, h: 200, w: Math.min(W - 60, 290), r: 17 }); if (st.L) chips("l", st.L.map((x, v) => `${v}: ${x.length ? x.join(", ") : "–"}`), (_, v) => (st.src != null && hit(v) ? "g2!" : v === st.tg ? "red!" : st.L[v].length ? "g2" : ""), { size: 13.5, h: 27 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
