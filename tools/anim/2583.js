const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2583, Kth Largest Sum in a Binary Tree. Two separate jobs: walk the tree one level at a time and add up each level, then sort those sums and take number k. Viewers play, pause, step or scrub, switch language, change speed and try random binary trees up to four levels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 9, 7, null, 8, 2, 1, 4, null, 5], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 8, 9, 2, 1, 3, 7, 4, 6], 2] },
    ex1: { name: ["Không đủ tầng", "Too few levels"], input: [[7], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set([0]); for (let i = 1; i < 15; i++) if (S.has((i - 1) >> 1) && r(0, 9) < 7) S.add(i); const out = [], Q = [0]; while (Q.length) { const i = Q.shift(); if (!S.has(i)) { out.push(null); continue; } out.push(r(1, 12)); if (i < 7) Q.push(2 * i + 1, 2 * i + 2); } while (out.at(-1) === null) out.pop(); return [out, r(1, Math.min(S.size, 4))];
  },
  code: [
    ["tổng = [],     tầng = [gốc]", "sums = [],     level = [root]"],
    ["chừng nào tầng còn nút:", "while the level has nodes:"],
    ["    ghi tổng các nút của tầng", "    append the sum of its nodes"],
    ["    tầng = mọi con của các nút đó", "    level = all children of those nodes"],
    ["ít hơn k tổng:   trả về −1", "fewer than k sums:   return −1"],
    ["sắp giảm dần,     trả về tổng thứ k", "sort in decreasing order,     return number k"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: A[0], h: 0, d: 0 }]; for (let q = 0, i = 1; q < N.length && i < A.length; q++) for (const sd of [1, 2]) { if (i < A.length) { if (A[i] != null) N.push({ v: A[i], h: 2 * N[q].h + sd, d: N[q].d + 1, p: q }); i++; } }
    const LV = []; N.forEach((o) => { LV[o.d] = (LV[o.d] || 0) + o.v; }); const D = LV.length - 1, S = [...LV].sort((a, b) => b - a), answer = k <= S.length ? S[k - 1] : -1, hit = LV.indexOf(answer), sm = N.length <= 15 && D <= 3 && LV.every((v) => v < 10000);
    push(0, [`Tổng tầng lớn thứ ${num(k)}`, `Level sum number ${numE(k)} from the top`], ["Cộng các nút trên <b>từng tầng</b> của cây, rồi xếp các tổng từ lớn xuống nhỏ.", "Add the nodes on <b>each level</b> of the tree, then rank the sums from large to small."], {});
    push(0, answer < 0 ? [`Chỉ có ${num(S.length)} tầng: −1`, `Only ${numE(S.length)} level${es(S.length)}: −1`] : [`Đáp án là ${num(answer)}`, `The answer is ${numE(answer)}`], answer < 0 ? [`Không có tổng thứ ${num(k)}.`, `There is no sum number ${numE(k)}.`] : [`Là tổng của tầng ${num(hit)} (gốc là tầng 0).`, `It is the sum of level ${numE(hit)} (the root is level 0).`], { k: D, hit });
    push(1, ["Tầng càng sâu tổng càng lớn?", "Deeper levels have larger sums?"], ["Không chắc: tầng sâu có thể <b>thiếu nút</b> hoặc toàn số nhỏ. Phải tính hết.", "Not always: a deep level may <b>miss nodes</b> or hold small numbers. Compute them all."], {});
    push(2, ["Đi theo từng tầng", "Walk level by level"], ["Hàng đợi luôn chứa <b>đúng một tầng</b>. Cộng nó lại rồi thay bằng các con.", "The queue always holds <b>exactly one level</b>. Add it up, then replace it by the children."], { k: -1, lines: [0] });
    if (sm) LV.forEach((v, d) => { const X = N.filter((o) => o.d === d).map((o) => o.v); push(2, [`Tầng ${d}: tổng ${v}`, `Level ${d}: sum ${v}`], X.length > 1 ? [`${X.join(" + ")} = <b>${v}</b>.`, `${X.join(" + ")} = <b>${v}</b>.`] : [d ? "Chỉ có một nút." : "Tầng đầu chỉ có gốc.", d ? "Just one node." : "The first level is only the root."], { k: d, cur: d, lines: [1, 2, 3] }); }); else push(2, ["Cộng từng tầng", "Add up each level"], [`Có <b>${num(D + 1)}</b> tầng.`, `There ${D ? "are" : "is"} <b>${numE(D + 1)}</b> level${es(D + 1)}.`], { lines: [1, 2, 3] });
    push(2, answer < 0 ? ["Không đủ tầng", "Not enough levels"] : [`Sắp giảm dần, lấy số thứ ${num(k)}`, `Sort, take number ${numE(k)}`], answer < 0 ? [`Có ${num(S.length)} tổng, cần thứ ${num(k)}: trả về <b>−1</b>.`, `There ${S.length > 1 ? "are" : "is"} ${numE(S.length)}, but number ${numE(k)} is asked: <b>−1</b>.`] : [`Các tổng bằng nhau vẫn <b>tính riêng</b>. Được <b>${num(answer)}</b>.`, `Equal sums still <b>count separately</b>. We get <b>${numE(answer)}</b>.`], { k: D, so: true, hit, lines: answer < 0 ? [4] : [5] });
    end(answer < 0 ? ["Đáp án: <b>−1</b>.", "The answer: <b>−1</b>."] : [`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], ["Đi hết cây rồi sắp L tổng: <b>O(n + L log L)</b>.", "Visit the tree, sort L sums: <b>O(n + L log L)</b>."], ["\"Theo từng tầng\"? <b>Duyệt theo chiều rộng</b>, mỗi vòng đúng một tầng.", "\"Level by level\"? <b>Breadth-first search</b>, one level per round."], { k: D, so: true, hit, lines: answer < 0 ? [4] : [5] });
    return { answer, steps, N: sm ? N : [], LV, S, k0: k, D, sm, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { N, LV, S, k0, D, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const DD = Math.max(1, D), k = st.k == null ? -1 : st.k, ww = Math.min(W - 76, 400), cx = W / 2 - 32, P = N.map((o) => { const q = o.h + 1 - 2 ** o.d; return [(q + .5) / 2 ** o.d, o.d / DD, o.v]; }), E = N.map((o, i) => [o.p, i]).slice(1), G = graph("t", P, E, (i) => (N[i].d === st.cur ? "g1!" : N[i].d === st.hit ? "g2!" : N[i].d <= k ? "g0" : ""), () => "", { h: 54 * DD + 32, w: ww, x: cx, r: D > 2 ? 12.5 : 15 }), Y = (d) => G.Y(N.findIndex((o) => o.d === d)); LV.forEach((v, d) => { if (d <= k) g.box("s" + d, cx + ww / 2 + 32, Y(d), 50, 25, { t: `= ${v}`, size: 13.5, bold: true, r: 6, c: d === st.cur ? "g1" : d === st.hit ? "g2" : "g0", on: d === st.cur || d === st.hit, fill: "tint" }); }); y += 4; if (st.so) { note("n", ["các tổng, từ lớn đến nhỏ:", "the sums, from large to small:"], { size: 12.5 }); chips("r", S, (_, i) => (i === k0 - 1 ? "g2!" : ""), { size: 14, h: 28, min: 34 }); } }
    if (st.done) ans(answer < 0 ? "−1" : [out, outE]);
    g.text("floor", 0, y, "");
  },
};
