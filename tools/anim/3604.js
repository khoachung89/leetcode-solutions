const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3604, Minimum Time to Reach Destination in Directed Graph. Waiting is free, so arriving earlier is never worse. Keep only the earliest arrival at each node, and Dijkstra still works: wait until the edge opens, cross it, or skip it once closed. Viewers play, pause, step or scrub, switch language, change speed and try random networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [[0, 1, 0, 3], [0, 2, 2, 5], [1, 2, 0, 0], [1, 3, 8, 9], [2, 3, 5, 6], [2, 4, 0, 1], [3, 4, 4, 9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 1, 0, 3], [1, 3, 7, 8], [0, 2, 1, 5], [2, 3, 4, 7]]] },
    ex1: { name: ["Cạnh đóng mất rồi", "The edge has closed"], input: [3, [[0, 1, 0, 0], [1, 2, 0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 6), e = []; for (let a = 0; a + 1 < n; a++) for (let b = a + 1; b < n && b < a + 3; b++) if (r(0, 9) < 8) { const s = r(0, 6); e.push([a, b, s, s + r(0, 5)]); } return [n, e];
  },
  code: [
    ["tới[0] = 0,   đưa (0, đỉnh 0) vào heap", "arrive[0] = 0,   push (0, node 0) into a heap"],
    ["khi heap còn:   lấy (t, u) sớm nhất", "while the heap has items:   pop the earliest (t, u)"],
    ["    nếu u = n − 1:   return t", "    if u = n − 1:   return t"],
    ["    với mỗi cạnh u → v mở trong [s, e]:", "    for each edge u → v open during [s, e]:"],
    ["        nếu t > e:   đã đóng, bỏ qua", "        if t > e:   closed, skip"],
    ["        tới[v] = min(tới[v],   max(t, s) + 1)", "        arrive[v] = min(arrive[v],   max(t, s) + 1)"],
    ["return −1", "return −1"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = Array(n).fill(Infinity), dn = Array(n).fill(false), pe = Array(n).fill(null), ad = Array.from({ length: n }, () => []); E.forEach(([u, v, s, e], j) => ad[u].push([v, s, e, j])); D[0] = 0; const T = [], sp = () => ({ d: D.map((x) => (x === Infinity ? null : x)), pe: pe.map((x) => x && [...x]), dn: [...dn] }), t0 = sp(); let answer = -1; for (;;) { let u = -1; for (let i = 0; i < n; i++) if (!dn[i] && D[i] < Infinity && (u < 0 || D[i] < D[u])) u = i; if (u < 0) break; dn[u] = true; if (u === n - 1) { answer = D[u]; T.push({ u, goal: true, up: [], cl: [], ...sp() }); break; } const up = [], cl = []; ad[u].forEach(([v, s, e, j]) => { if (D[u] > e) { cl.push(j); return; } const a = Math.max(D[u], s) + 1; if (a < D[v]) { D[v] = a; pe[v] = [u, j]; up.push([v, a, s > D[u] ? s : null]); } }); T.push({ u, up, cl, ...sp() }); } const way = []; if (answer >= 0) for (let v = n - 1; pe[v]; v = pe[v][0]) way.unshift([v, ...pe[v]]); const lt = T.at(-1);
    push(0, ["Mỗi cạnh chỉ mở một lúc", "Each edge opens for a while"], ["Số trên cạnh là khoảng thời gian <b>được bước vào</b>. Đi qua mất 1, và được <b>đứng chờ</b> thoải mái.", "The label on an edge is when you <b>may enter</b> it. Crossing takes 1, and <b>waiting</b> is free."], {});
    push(0, answer < 0 ? ["Ở đây không tới được", "Here the end is unreachable"] : [`Sớm nhất tới đích lúc ${num(answer)}`, `The earliest arrival is ${numE(answer)}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`Đi ${[0, ...way.map((q) => q[0])].join(" → ")}.`, `Go ${[0, ...way.map((q) => q[0])].join(" → ")}.`], { way });
    push(1, ["Xét từng cặp (đỉnh, thời điểm)?", "Track every (node, time) pair?"], ["Thời điểm có thể tới <b>một tỉ</b>. Không liệt kê nổi.", "Times go up to <b>a billion</b>. Too many to list."], {});
    push(1, ["Tới sớm quá có thiệt không?", "Can arriving early hurt?"], ["Không. Tới sớm thì cứ <b>đứng chờ</b>, làm được mọi thứ người tới muộn làm.", "No. Arrive early and <b>wait</b>: you can copy anything a late arrival does."], {});
    push(2, ["Chỉ nhớ lúc tới sớm nhất", "Remember only the earliest arrival"], ["Vậy đây là bài đường ngắn nhất: luôn xử lý đỉnh <b>tới sớm nhất</b> đang chờ.", "So this is a shortest path: always process the waiting node with the <b>earliest arrival</b>."], { ...t0, lines: [0, 1] });
    T.slice(0, 12).forEach((t) => push(2, t.goal ? [`Tới đích lúc ${num(D[t.u])}`, `At the goal at time ${numE(D[t.u])}`] : [`Ở đỉnh ${t.u} lúc ${num(D[t.u])}`, `At node ${t.u}, time ${numE(D[t.u])}`], t.goal ? ["Đỉnh sớm nhất đang chờ là đích, <b>dừng</b>.", "The earliest waiting node is the goal, so <b>stop</b>."] : [(t.up.length ? t.up.map(([v, a, w]) => (w != null ? `Chờ tới ${num(w)}, tới đỉnh ${v} lúc <b>${num(a)}</b>` : `Đi ngay, tới đỉnh ${v} lúc <b>${num(a)}</b>`)).join(". ") + "." : "Không đỉnh nào được sớm hơn.") + (t.cl.length ? ` ${t.cl.length} cạnh đã đóng.` : ""), (t.up.length ? t.up.map(([v, a, w]) => (w != null ? `Wait until ${numE(w)}, reach node ${v} at <b>${numE(a)}</b>` : `Go now, reach node ${v} at <b>${numE(a)}</b>`)).join(". ") + "." : "No node gets an earlier time.") + (t.cl.length ? ` ${t.cl.length} edge${es(t.cl.length)} already closed.` : "")], { ...t, up: t.up.map((q) => q[0]), lines: t.goal ? [1, 2] : t.cl.length ? [1, 3, 4, 5] : [1, 3, 5] }));
    if (answer < 0) push(2, ["Không còn đỉnh nào", "No node left"], ["Đích chưa bao giờ được chạm tới.", "The goal was never reached."], { d: lt.d, pe: lt.pe, dn: lt.dn, up: [], cl: [], lines: [6] });
    end(answer < 0 ? ["Không tới được: <b>−1</b>.", "Unreachable: <b>−1</b>."] : [`Sớm nhất: <b>${num(answer)}</b>.`, `Earliest: <b>${numE(answer)}</b>.`], ["Như Dijkstra thường: <b>O((n + E) log E)</b>.", "Same as ordinary Dijkstra: <b>O((n + E) log E)</b>."], ["Giá cạnh đổi theo thời gian? Dijkstra vẫn đúng nếu <b>đi sớm không bao giờ tới muộn hơn</b>.", "Costs change over time? Dijkstra holds if <b>leaving earlier never arrives later</b>."], { way, d: lt.d, pe: lt.pe, dn: lt.dn, lines: [answer < 0 ? 6 : 2] });
    return { answer, steps, n, E };
  },

  draw(st, g, { n, E, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const P = [0, [[.5, .5]], [[0, .5], [1, .5]], [[0, .5], [.5, 0], [1, .8]], [[0, .5], [.5, 0], [.5, 1], [1, .5]], [[0, .4], [.5, 0], [.3, 1], [1, .1], [.88, 1]], [[0, .4], [.36, 0], [.22, 1], [.78, 0], [.64, 1], [1, .6]]][n], kd = {}; if (st.pe && !st.way) st.pe.forEach((q, v) => { if (q) kd[q[1]] = st.up && st.up.includes(v) ? "g1!" : "g2"; }); if (st.way) st.way.forEach((q) => { kd[q[2]] = "g2!"; }); (st.cl || []).forEach((j) => { kd[j] = "red!~"; });
    if (!P) note("b", ["(quá nhiều đỉnh để vẽ)", "(too many nodes to draw)"]); else { y = 12; const G = graph("g", P, E.map(([u, v]) => [u, v]), (i) => (i === st.u ? "g0!" : st.way ? (i === 0 || st.way.some((q) => q[0] === i) ? "g2!" : "") : st.up && st.up.includes(i) ? "g1!" : st.dn && st.dn[i] ? "g2" : ""), (j) => kd[j] || "", { arrow: true, h: 200, w: Math.min(W - 40, 400) }); E.forEach(([u, v, s, e], j) => { const c = look(kd[j] || "").c; g.box("w" + j, (G.X(u) + G.X(v)) / 2, (G.Y(u) + G.Y(v)) / 2, `${s}–${e}`.length * 7.4 + 8, 18, { t: `${s}–${e}`, size: 12.5, bold: true, r: 5, layer: 2, edge: 0, ink: c === "line" ? "soft" : c }); }); y += 4; }
    if (st.cl && st.cl.length) note("cn", ["nét đứt đỏ: cạnh đã đóng", "dashed red: already closed"], { size: 13 });
    if (st.d) { note("dn", ["lúc tới sớm nhất của mỗi đỉnh", "earliest arrival at each node"], { size: 13 }); cells("d", st.d.map((v) => (v == null ? "?" : v)), (v, i) => (i === st.u ? "g0!" : st.up && st.up.includes(i) ? "g1!" : st.dn[i] ? "g2" : ""), { h: 34, max: 52, size: 16 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`lúc ${answer}`, `time ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
