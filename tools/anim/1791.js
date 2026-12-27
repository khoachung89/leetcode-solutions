const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1791, Find Center of Star Graph. The center lies on every edge and every other vertex on just one, so the vertex shared by the first two edges is the center. Viewers play, pause, step or scrub, switch language, change speed and try random star graphs of 4 to 7 vertices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 5], [5, 2], [3, 5], [5, 6], [4, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 3], [4, 2]]] },
    ex1: { name: ["Chỉ có hai cạnh", "Only two edges"], input: [[[3, 1], [2, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 7), c = r(1, n), L = []; for (let v = 1; v <= n; v++) if (v !== c) L.splice(r(0, L.length), 0, r(0, 1) ? [c, v] : [v, c]); return [L];
  },
  code: [
    "a, b = edges[0]",
    "if a in edges[1]:",
    "    return a",
    "return b",
  ],

  record([E]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = E.length, n = m + 1, [a, b] = E[0], [p, q] = E[1], isA = a === p || a === q, answer = isA ? a : b;
    const deg = {}; E.flat().forEach((v) => { deg[v] = (deg[v] || 0) + 1; }); const plain = +Object.keys(deg).find((v) => deg[v] === m); if (answer !== plain) throw new Error("recorded run differs from counting degrees");
    const rest = m - 2;
    push(0, ["Đỉnh nào ở giữa ngôi sao?", "Which vertex is the center of the star?"], ["Một đỉnh <b>nối với mọi đỉnh khác</b>, ngoài ra không có cạnh nào nữa. Ta chỉ được cho danh sách cạnh.", "One vertex is <b>joined to all the others</b>, and there are no other edges. We are given only the list of edges."]);
    push(0, [`Tâm là đỉnh ${answer}`, `The center is vertex ${answer}`], [`Cả ${m} cạnh đều có đỉnh <b>${answer}</b>.`, `${m === 2 ? "Both" : "All " + m} edges contain vertex <b>${answer}</b>.`], { c: 1, all: 1, show: 1 });
    push(1, ["Đếm số cạnh của mọi đỉnh?", "Count the edges at every vertex?"], [`Đỉnh có ${m} cạnh là tâm. Đúng, nhưng phải đọc <b>cả ${m} cạnh</b> và giữ ${n} biến đếm. Với 100.000 đỉnh là 99.999 cạnh, thật ra không cần nhiều vậy.`, `The vertex with ${m} edges is the center. True, but this reads <b>${m === 2 ? "both" : "all " + m} edges</b> and keeps ${n} counters. With 100,000 vertices that is 99,999 edges, far more than needed.`], { deg: 1 });
    push(1, ["Tâm nằm trên mọi cạnh", "The center is on every edge"], ["Mỗi đỉnh khác chỉ nằm trên <b>đúng một</b> cạnh. Vậy đỉnh chung của <b>hai cạnh bất kỳ</b> chắc chắn là tâm. Hai cạnh đầu là đủ.", "Each other vertex is on <b>exactly one</b> edge. So the vertex shared by <b>any two edges</b> must be the center. The first two are enough."], { two: 1 });
    push(2, [`Cạnh đầu tiên: ${a} và ${b}`, `The first edge: ${a} and ${b}`], ["Tâm nằm trên cạnh này, nên chỉ còn <b>hai ứng viên</b>.", "The center is on this edge, so only <b>two candidates</b> remain."], { read: 1, cand: [a, b], lines: [0] });
    push(2, [`Cạnh thứ hai: ${p} và ${q}`, `The second edge: ${p} and ${q}`], [`Hỏi một câu: đỉnh <b>${a}</b> có nằm trên cạnh này không?`, `One question: is vertex <b>${a}</b> on this edge?`], { read: 2, cand: [a, b], ask: a, lines: [1] });
    push(2, isA ? [`Có: ${a} nằm trên cả hai cạnh`, `Yes: ${a} is on both edges`] : [`Không: vậy tâm là ${b}`, `No: so the center is ${b}`], isA ? [`${a} có mặt ở cả hai cạnh nên <b>${a}</b> là tâm. ${b} bị loại.`, `Since ${a} appears on both edges, <b>${a}</b> is the center. ${b} is ruled out.`] : [`${a} chỉ có trên cạnh đầu nên bị loại. Còn lại <b>${b}</b>, và nó có trên cả hai cạnh.`, `${a} is only on the first edge, so it is ruled out. That leaves <b>${b}</b>, which is on both edges.`], { read: 2, c: 1, out: isA ? b : a, lines: isA ? [1, 2] : [1, 3] });
    if (rest) push(2, [rest === 1 ? "Cạnh còn lại không cần đọc" : `${rest} cạnh còn lại không cần đọc`, rest === 1 ? "The last edge is never read" : `The other ${rest} edges are never read`], ["Đề đảm bảo đồ thị là hình sao, nên chúng cũng phải đi qua tâm.".replace("chúng", rest === 1 ? "cạnh đó" : "chúng"), `The graph is promised to be a star, so ${rest === 1 ? "it passes" : "they pass"} through the center too.`], { read: 2, c: 1, skip: 1, lines: isA ? [2] : [3] });
    end([`Tâm là <b>${answer}</b>.`, `The center is <b>${answer}</b>.`], ["Chỉ xem 4 số, đồ thị lớn bao nhiêu cũng vậy: <b>O(1)</b>.", "Only 4 numbers are looked at, whatever the size of the graph: <b>O(1)</b>."], ["Trước khi dùng thuật toán tổng quát, hãy hỏi đề <b>đảm bảo</b> điều gì. Bài 997 (tìm thẩm phán) không có đảm bảo này nên phải đếm.", "Before using a general algorithm, ask what the problem <b>guarantees</b>. Problem 997, the town judge, has no such promise, so there we must count."], { c: 1, all: 1, lines: isA ? [2] : [3] });
    return { answer, steps, E, n, deg };
  },

  draw(st, g, { E, n, deg, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const V = Object.keys(deg).map(Number), O = V.filter((v) => v !== answer), P = V.map((v) => { if (v === answer) return [.5, .5, v]; const t = -Math.PI / 2 + (O.indexOf(v) + .5) * 2 * Math.PI / O.length; return [.5 + .5 * Math.cos(t), .5 + .5 * Math.sin(t), v]; });
    const on = (j) => st.all || j < (st.read || 0) || (st.two && j < 2);
    graph("g", P, E.map(([u, v]) => [V.indexOf(u), V.indexOf(v)]), (i) => { const v = V[i]; return st.c && v === answer ? "g2#" : v === st.out ? "red" : st.cand && st.cand.includes(v) ? (v === st.ask ? "g1#" : "g1!") : "g0"; }, (j) => (st.all ? "g2" : on(j) ? "g1!" : st.read ? "line-" : "line"), { h: 210, w: Math.min(W - 16, 300) });
    note("l", ["danh sách cạnh", "list of edges"], { size: 13 });
    chips("e", E.map(([u, v]) => `${u} – ${v}`), (v, j) => (st.all ? "g2" : on(j) ? "g1!" : st.skip ? "line-" : st.read ? "line" : "g0"), { min: 54 });
    if (st.deg) { y += 4; table("d", [V, V.map((v) => deg[v])], (v, i, j) => (i ? (V[j] === answer ? "g2#" : "g0") : "line"), { side: [["đỉnh", "vertex"], ["số cạnh", "edges"]], sw: 58, max: 40 }); }
    if (st.done || st.show) ans([`tâm: ${answer}`, `center: ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
