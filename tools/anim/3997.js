const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3997, Count Dominant Nodes in a Binary Tree. Each node only needs one number from each child, the largest value below it, so one bottom-up walk both counts the dominant nodes and passes the maximum on. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 2, 4, 7, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 1, 2]] },
    ex1: { name: ["Bằng nhau vẫn tính", "Ties count"], input: [[4, 4, 4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(1, 12))];
  },
  code: [
    ["lớn_nhất(nút):", "largest(node):"],
    ["    nếu không có nút:   return 0", "    if there is no node:   return 0"],
    ["    dưới = max(lớn_nhất(con trái), lớn_nhất(con phải))", "    below = max(largest(left), largest(right))"],
    ["    nếu nút.val ≥ dưới:   đếm += 1", "    if node.val ≥ below:   count += 1"],
    ["    return max(nút.val, dưới)", "    return max(node.val, below)"],
    ["lớn_nhất(gốc);   return đếm", "largest(root);   return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = [], log = []; let c = 0; const go = (i) => { if (i >= n) return 0; const l = go(2 * i + 1), q = go(2 * i + 2), below = Math.max(l, q), ok = A[i] >= below; if (ok) c++; M[i] = Math.max(A[i], below); log.push({ i, l, q, below, ok, c, leaf: 2 * i + 1 >= n, one: 2 * i + 2 >= n }); return M[i]; }; go(0);
    const answer = c, OK = log.filter((l) => l.ok).map((l) => l.i), no = log.find((l) => !l.ok), trap = log.find((l) => !l.leaf && !l.ok && A[l.i] >= Math.max(A[2 * l.i + 1], A[2 * l.i + 2] ?? 0));
    push(0, ["Nút trội: không ai bên dưới lớn hơn", "Dominant: nothing below is larger"], ["Một nút là <b>trội</b> khi giá trị của nó bằng số lớn nhất trong cả cây con của nó. Bằng nhau vẫn tính.", "A node is <b>dominant</b> when its value equals the largest in its own subtree. Ties count."], {});
    push(0, ["Đếm các nút trội", "Count the dominant nodes"], [`Có <b>${answer}</b> nút trội (xanh)${no ? `. Nút ${num(A[no.i])} thì không, vì bên dưới có ${num(no.below)}` : ""}.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> dominant node${es(answer)} (green)${no ? `. The ${numE(A[no.i])} is not, since ${numE(no.below)} lies below it` : ""}.`], { ok: OK });
    push(1, ["Chỉ so với hai con?", "Compare with the two children only?"], trap ? [`Nút ${num(A[trap.i])} không thua con nào, nhưng sâu hơn còn có <b>${num(trap.below)}</b>. Phải xét cả cây con.`, `The ${numE(A[trap.i])} beats both children, yet <b>${numE(trap.below)}</b> hides deeper down. The whole subtree matters.`] : ["Chưa đủ: số lớn hơn có thể nằm <b>sâu hơn hai con</b>. Phải xét cả cây con.", "Not enough: a larger value may hide <b>deeper than the children</b>. The whole subtree matters."], trap ? { hot: trap.i } : {});
    push(1, ["Mỗi nút duyệt lại cả cây con?", "Scan the subtree again for each node?"], ["Nút ở dưới sâu bị ghé <b>nhiều lần</b>, mỗi lần cho một tổ tiên của nó.", "Deep nodes get visited <b>again and again</b>, once for every ancestor."], {});
    push(2, ["Mỗi con chỉ báo lên một số", "Each child reports one number"], ["Nút chỉ cần biết <b>số lớn nhất</b> ở mỗi bên. Vậy đi từ dưới lên, con báo cho cha.", "A node only needs <b>the largest value</b> on each side. So go bottom-up and let children report."], { k: -1, lines: [0, 1] });
    log.slice(0, 11).forEach((l, k) => push(2, [`Nút ${num(A[l.i])}: ${l.ok ? "trội" : "không trội"}`, `Node ${numE(A[l.i])}: ${l.ok ? "dominant" : "not dominant"}`], l.leaf ? [`Lá thì bên dưới không có gì, <b>luôn trội</b>. Báo lên ${num(M[l.i])}.`, `A leaf has nothing below, so it is <b>always dominant</b>. It reports ${numE(M[l.i])}.`] : [`Bên dưới lớn nhất là ${l.one ? num(l.l) : `max(${num(l.l)}, ${num(l.q)}) = ${num(l.below)}`}. ${num(A[l.i])} ${l.ok ? "≥" : "<"} ${num(l.below)}, nên <b>${l.ok ? "trội" : "không trội"}</b>. Báo lên ${num(M[l.i])}.`, `The largest below is ${l.one ? numE(l.l) : `max(${numE(l.l)}, ${numE(l.q)}) = ${numE(l.below)}`}. ${numE(A[l.i])} ${l.ok ? "≥" : "<"} ${numE(l.below)}, so it is <b>${l.ok ? "dominant" : "not dominant"}</b>. It reports ${numE(M[l.i])}.`], { k, c: l.c, lines: l.leaf ? [1, 3, 4] : [2, 3, 4] }));
    end([`Có <b>${answer}</b> nút trội.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> dominant node${es(answer)}.`], ["Mỗi nút được ghé <b>đúng một lần</b>.", "Each node is visited <b>exactly once</b>."], ["Câu hỏi về cả cây con: hãy hỏi <b>mỗi con cần báo lên con số nào</b>.", "For questions about a whole subtree, ask <b>which number each child should report</b>."], { ok: OK, k: n - 1, lines: [5] });
    return { answer, steps, A, M, log, n };
  },

  draw(st, g, { A, M, log, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const dp = (i) => Math.floor(Math.log2(i + 1)), D = Math.max(1, dp(n - 1)), pos = A.map((v, i) => { const d = dp(i), q = i + 1 - 2 ** d; return [(q + .5) / 2 ** d, d / D, v]; }), E = A.map((_, i) => [(i - 1) >> 1, i]).slice(1), seen = (i) => st.k !== undefined && log.findIndex((l) => l.i === i) <= st.k, cur = st.k >= 0 && !st.done ? log[st.k].i : -1;
    const top = y, G = graph("t", pos, E, (i) => (st.hot === i ? "red!" : st.ok && !st.done ? (st.ok.includes(i) ? "g2" : "") : i === cur ? (log[st.k].ok ? "g2!" : "red!") : seen(i) ? (log.find((l) => l.i === i).ok ? "g2" : "red") : ""), (j) => (cur >= 0 && E[j][0] === cur ? "g1!" : ""), { h: 62 * D + 34, w: Math.min(W - 10, 420), r: 17 });
    if (st.k !== undefined) { A.forEach((v, i) => { if (seen(i)) g.box("m" + i, G.X(i), G.Y(i) + 27, String(M[i]).length * 8 + 10, 18, { t: M[i], size: 13, bold: true, r: 5, layer: 2, c: "g1", ink: "ink", fill: "tint" }); }); y += 18; note("mn", ["số cam: lớn nhất trong cây con", "orange: largest in the subtree"], { size: 13 }); }
    if (st.c !== undefined) chips("c", [[`đã đếm ${st.c}`, `counted ${st.c}`]], () => "g2");
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
