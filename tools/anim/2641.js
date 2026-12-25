const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2641, Cousins in Binary Tree II. Cousins are everyone on the level except your own family. So take the sum of the whole level and subtract the children of your own parent. Viewers play, pause, step or scrub, switch language, change speed and try random binary trees up to four levels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 9, 1, 10, null, 7, 2, null, 3, 6, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 9, 1, 10, null, 7]] },
    ex1: { name: ["Không ai có anh em họ", "Nobody has cousins"], input: [[3, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set([0]); for (let i = 1; i < 15; i++) if (S.has((i - 1) >> 1) && r(0, 9) < 7) S.add(i); const out = [], Q = [0]; while (Q.length) { const i = Q.shift(); if (!S.has(i)) { out.push(null); continue; } out.push(r(1, 12)); if (i < 7) Q.push(2 * i + 1, 2 * i + 2); } while (out.at(-1) === null) out.pop(); return [out];
  },
  code: [
    ["gốc = 0,     tầng = [gốc]", "root = 0,     level = [root]"],
    ["chừng nào tầng còn nút:", "while the level has nodes:"],
    ["    S = tổng các con của mọi nút trong tầng", "S = sum of all children of this level's nodes"],
    ["    với mỗi nút p:   ruột = tổng các con của p", "    for each node p:   own = sum of p's children"],
    ["        mỗi con của p nhận S − ruột", "        each child of p becomes S − own"],
    ["    tầng = tất cả các con", "level = all the children"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: A[0], h: 0, d: 0, ix: 0 }]; for (let q = 0, i = 1; q < N.length && i < A.length; q++) for (const sd of [1, 2]) { if (i < A.length) { if (A[i] != null) N.push({ v: A[i], h: 2 * N[q].h + sd, d: N[q].d + 1, ix: i, p: q }); i++; } }
    const answer = [...A]; answer[0] = 0; const LV = []; N.forEach((o) => { if (o.d) LV[o.d] = (LV[o.d] || 0) + o.v; }); const fam = N.map(() => 0); N.forEach((o) => { if (o.d) fam[o.p] += o.v; }); N.forEach((o) => { o.w = o.d ? LV[o.d] - fam[o.p] : 0; answer[o.ix] = o.w; }); const D = N[N.length - 1].d, sm = N.length <= 15 && D <= 3;
    const mxl = N.length > 1 ? N.find((o) => o.w > 0) : null;
    push(0, ["Thay mỗi nút bằng tổng anh em họ", "Replace each node by its cousins' sum"], ["Anh em họ là các nút <b>cùng tầng</b> nhưng <b>khác cha</b>.", "Cousins are nodes <b>on the same level</b> with <b>a different parent</b>."], {});
    push(0, ["Cây sau khi thay", "The tree afterwards"], mxl ? ["Gốc và hai con của nó luôn thành <b>0</b>.", "The root and its two children always become <b>0</b>."] : ["Không ai có anh em họ nên tất cả thành <b>0</b>.", "Nobody has cousins, so all become <b>0</b>."], { k: D, all: true });
    push(1, ["Mỗi nút tự cộng anh em họ?", "Let each node add its cousins?"], ["Nút nào cũng đi qua cả tầng: tầng rộng w tốn <b>w²</b>, tệ nhất O(n²).", "Every node walks its whole level: width w costs <b>w²</b>, O(n²) at worst."], {});
    push(2, ["Lấy cả tầng trừ nhà mình", "The whole level minus my family"], ["Anh em họ = <b>tổng cả tầng</b> − <b>các con của cha mình</b>. Gốc thì bằng 0.", "Cousins = <b>sum of the level</b> − <b>my parent's children</b>. The root becomes 0."], { k: 0, lines: [0] });
    if (sm) for (let d = 1; d <= D; d++) { push(2, [`Tầng ${d}: tổng là ${LV[d]}`, `Level ${d}: the sum is ${LV[d]}`], [`${N.filter((o) => o.d === d).map((o) => o.v).join(" + ")} = <b>${LV[d]}</b>. Tính trước rồi mới thay.`, `${N.filter((o) => o.d === d).map((o) => o.v).join(" + ")} = <b>${LV[d]}</b>. Read first, overwrite later.`], { k: d - 1, lv: d, S: LV[d], lines: [1, 2] }); const ps = [...new Set(N.filter((o) => o.d === d).map((o) => o.p))]; ps.forEach((p, z) => { const ks = N.map((o, i) => i).filter((i) => N[i].p === p && N[i].d === d); push(2, [`Con của nút ${N[p].v}: ${LV[d]} − ${fam[p]} = ${LV[d] - fam[p]}`, `Children of ${N[p].v}: ${LV[d]} − ${fam[p]} = ${LV[d] - fam[p]}`], ks.length > 1 ? [`Hai anh em ruột cộng lại là ${fam[p]}, nhận <b>cùng một số</b>.`, `These two siblings add up to ${fam[p]} and get <b>the same number</b>.`] : ["Con một, chỉ trừ chính nó.", "An only child: subtract just itself."], { k: d - 1, lv: d, S: LV[d], p, ks, up: Math.max(...ks), lines: [3, 4] }); }); } else push(2, ["Đi từng tầng", "Go level by level"], ["Đọc tổng trước, thay sau.", "Read the sum first, overwrite later."], { lines: [1, 2, 3, 4, 5] });
    end(["Mọi nút đã được thay.", "Every node is replaced."], ["Mỗi nút đọc và ghi vài lần: <b>O(n)</b>.", "Each node is read and written a few times: <b>O(n)</b>."], ["Tổng \"mọi thứ trừ nhà mình\"? Lấy <b>tổng chung trừ phần riêng</b>.", "A sum of \"all but my own\"? <b>Total minus own part</b>."], { k: D, all: true });
    return { answer, steps, N: sm ? N : [], D, sm };
  },

  draw(st, g, { N, D, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const DD = Math.max(1, D), P = N.map((o) => { const q = o.h + 1 - 2 ** o.d, nw = st.k != null && (o.d <= st.k || (o.d === st.lv && st.up != null && N.indexOf(o) <= st.up)); return [(q + .5) / 2 ** o.d, o.d / DD, nw ? o.w : o.v]; }), E = N.map((o, i) => [o.p, i]).slice(1), isn = (i) => st.k != null && (N[i].d <= st.k || (N[i].d === st.lv && st.up != null && i <= st.up)), G = graph("t", P, E, (i) => ((st.ks || []).includes(i) ? "g2!" : i === st.p ? "g1!" : isn(i) ? "g2" : N[i].d === st.lv ? "g3" : ""), (j) => (st.p === E[j][0] ? "g1!" : ""), { h: 58 * DD + 32, w: Math.min(W - 6, 440), r: 15 }); y += 2; if (st.S != null) chips("s", [[`tổng tầng: ${st.S}`, `level sum: ${st.S}`]], () => (st.p == null ? "g3!" : "g3"), { size: 13 }); else note("n", st.k != null ? ["xanh lá: giá trị mới", "green: new values"] : ["các giá trị ban đầu", "the original values"], { size: 12.5 }); }
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
