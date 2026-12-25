const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1519, Number of Nodes in the Sub-Tree With the Same Label. Keep one shared counter per letter while walking the tree. The nodes finished between entering a node and leaving it are exactly its subtree, so the answer is the counter on leaving minus the counter on entering. Viewers play, pause, step or scrub, switch language, change speed and try random small labelled trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], "aababab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7, [[0, 1], [0, 2], [1, 4], [1, 5], [2, 3], [2, 6]], "abaedcd"] },
    ex1: { name: ["Toàn chữ b", "All the letter b"], input: [4, [[0, 1], [1, 2], [0, 3]], "bbbb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), E = []; for (let i = 1; i < n; i++) { const p = r(0, i - 1); E.push(r(0, 1) ? [p, i] : [i, p]); } return [n, E, arr(n, () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["đếm[chữ] = 0 cho mọi chữ          (dùng chung cho cả cây)", "count[letter] = 0 for every letter          (shared by the whole tree)"],
    ["đi từ gốc xuống.     Lúc vào đỉnh v:     nhớ lúc vào[v] = đếm[chữ của v]", "walk down from the root.     On entering v:     before[v] = count[letter of v]"],
    ["    đi hết các con của v", "    visit all children of v"],
    ["    lúc rời v:     đếm[chữ của v] + 1", "    on leaving v:     count[letter of v] + 1"],
    ["        đáp án[v] = đếm[chữ của v] − lúc vào[v]", "        answer[v] = count[letter of v] − before[v]"],
    ["trả về đáp án", "return answer"],
  ],

  record([n, E, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const adj = Array.from({ length: n }, () => []); E.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); }); const par = Array(n).fill(-1), cnt = {}, bef = Array(n).fill(0), answer = Array(n).fill(0), K = [...new Set(S)].sort(), sm = n <= 9, T = [], stk = [0], seen = Array(n).fill(false), G = []; K.forEach((c) => { cnt[c] = 0; }); const snap = () => K.map((c) => cnt[c]); while (stk.length) { const v = stk.pop(); if (v >= 0) { seen[v] = true; bef[v] = cnt[S[v]]; const ch = adj[v].filter((u) => !seen[u]).sort((a, b) => a - b); ch.forEach((u) => { par[u] = v; }); stk.push(~v); for (let q = ch.length - 1; q >= 0; q--) stk.push(ch[q]); if (sm && ch.length) T.push({ v, en: 1, C: snap() }); else if (sm) G.push(v); } else { const u = ~v; cnt[S[u]]++; answer[u] = cnt[S[u]] - bef[u]; if (sm) T.push({ v: u, en: 0, leaf: G.includes(u), C: snap(), now: cnt[S[u]] }); } }
    const bad = answer.findIndex((a, i) => sm && bef[i] > 0), txt = n <= 12 ? answer.join(", ") : "…", st0 = Array(sm ? n : 0).fill(0), wide = sm && Math.max(...par.map((_, i) => { let d = 0; for (let q = i; q > 0; q = par[q]) d++; return d; })) <= 6;
    push(0, ["Trùng chữ trong cây con", "Same letter within the subtree"], ["Mỗi đỉnh mang một chữ. Với từng đỉnh, đếm xem <b>trong cây con của nó</b> (kể cả nó) có mấy đỉnh cùng chữ với nó.", "Each node carries a letter. For every node, count the nodes <b>in its subtree</b> (itself included) with the same letter."], { s: st0 });
    push(0, ["Đáp án cho từng đỉnh", "The answer for each node"], [n <= 12 ? `[${txt}], theo số thứ tự đỉnh 0, 1, 2, …` : "Con số dưới mỗi đỉnh.", n <= 12 ? `[${txt}], by node number 0, 1, 2, …` : "The number below each node."], { s: st0.map(() => 2) });
    push(1, ["Mỗi đỉnh duyệt lại cây con?", "Walk every subtree again?"], ["Cây là một đường thẳng 100.000 đỉnh thì phải thăm khoảng <b>5 tỉ</b> lượt.", "On a chain of 100,000 nodes that means about <b>5 billion</b> visits."], { s: st0 });
    push(2, ["So lúc vào với lúc rời", "Compare entering with leaving"], ["Dùng <b>một bộ đếm chung</b>, tăng khi rời một đỉnh. Từ lúc vào v tới lúc rời v, chỉ có <b>cây con của v</b> được đếm thêm.", "Use <b>one shared counter</b>, raised on leaving a node. Between entering v and leaving it, only <b>v's subtree</b> gets counted."], { s: st0, C: K.map(() => 0), lines: [0] });
    if (sm) { const s = [...st0]; T.forEach((t) => { const c = S[t.v]; if (t.en) { s[t.v] = 1; push(2, [`Vào đỉnh ${t.v}, chữ ${c}`, `Enter node ${t.v}, letter ${c}`], [`Lúc này đã đếm được <b>${bef[t.v]}</b> chữ ${c}. Nhớ lại số đó.`, `So far <b>${bef[t.v]}</b> letter${bef[t.v] === 1 ? "" : "s"} ${c} counted. Remember that.`], { s: [...s], v: t.v, C: t.C, h: K.indexOf(c), lines: [1, 2] }); } else { s[t.v] = 2; push(2, t.leaf ? [`Lá ${t.v}, chữ ${c}: vào rồi rời ngay`, `Leaf ${t.v}, letter ${c}: in and out`] : [`Rời đỉnh ${t.v}, chữ ${c}`, `Leave node ${t.v}, letter ${c}`], [`Đếm chính nó, chữ ${c} thành ${t.now}. Trừ lúc vào: ${t.now} − ${bef[t.v]} = <b>${answer[t.v]}</b>.`, `Count itself: ${c} is now ${t.now}. Minus on entering: ${t.now} − ${bef[t.v]} = <b>${answer[t.v]}</b>.`], { s: [...s], v: t.v, C: t.C, h: K.indexOf(c), lines: t.leaf ? [1, 3, 4] : [3, 4] }); } }); } else push(2, ["Đi hết cây một lượt", "Walk the tree once"], ["Mỗi đỉnh vào một lần, rời một lần.", "Each node is entered once and left once."], { s: st0, lines: [1, 2, 3, 4] });
    end([n <= 12 ? `<b>[${txt}]</b>` : `Đủ ${num(n)} đáp án.`, n <= 12 ? `<b>[${txt}]</b>` : `All ${numE(n)} answers.`], ["Mỗi đỉnh vào và rời một lần: <b>O(n)</b>.", "Each node is entered and left once: <b>O(n)</b>."], ["Muốn biết <b>một phần</b> đóng góp bao nhiêu? Đo trước, đo sau, rồi trừ.", "How much did <b>one part</b> add? Measure before, measure after, subtract."], { s: st0.map(() => 2), lines: [5] });
    return { answer, steps, par: sm ? par : [], S: sm ? S : "", K, bef: sm ? bef : [], n, sm, txt, answer };
  },

  draw(st, g, { par, S, K, bef, n, sm, txt, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const CL = ["g0", "g1", "g3", "g4", "g2", "soft"], col = (i) => CL[Math.min(5, K.indexOf(S[i]))]; tree("t", par, (i) => col(i) + (st.v === i ? "!" : st.s[i] || !st.C ? "" : "-"), { t: (i) => S[i], r: 17, size: 17, dy: 62, gap: 76, sub: (i) => (st.s[i] === 1 ? g.t([`vào: ${bef[i]}`, `in: ${bef[i]}`]) : st.s[i] === 2 ? String(answer[i]) : null) }); if (st.C) chips("kc", st.C.map((c, i) => `${K[i]}: ${c}`), (v, i) => CL[Math.min(5, i)] + (st.h === i ? "!" : ""), { size: 15, h: 31 }); }
    if (st.done) ans([txt.length < 34 ? txt : "✓", txt.length < 34 ? txt : "✓"]);
    g.text("floor", 0, y, "");
  },
};
