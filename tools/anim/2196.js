const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2196, Create Binary Tree From Descriptions. A table from value to node makes every mention of a number point to the same node, so the links can come in any order. The root is the only parent that is nobody's child. Viewers play, pause, step or scrub, switch language, change speed and try random small trees described by links.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 2, 0], [9, 4, 1], [3, 6, 0], [3, 9, 1], [6, 8, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[20, 15, 1], [20, 17, 0], [50, 20, 1], [50, 80, 0], [80, 19, 1]]] },
    ex1: { name: ["Một đường thẳng", "A single line"], input: [[[4, 5, 1], [3, 4, 1], [2, 3, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8), V = arr(n, () => 0).map((_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [V[i], V[j]] = [V[j], V[i]]; } const free = [[V[0], 1], [V[0], 0]], D = []; for (let i = 1; i < n; i++) { const [p, l] = free.splice(r(0, free.length - 1), 1)[0]; D.push([p, V[i], l]); free.push([V[i], 1], [V[i], 0]); } for (let i = D.length - 1; i > 0; i--) { const j = r(0, i); [D[i], D[j]] = [D[j], D[i]]; } return [D];
  },
  code: [
    ["nút = bảng rỗng (giá trị → nút),     con = tập rỗng", "nodes = empty table (value → node),     kids = empty set"],
    ["với mỗi mô tả (cha, c, trái?):", "for each description (parent, c, left?):"],
    ["    lấy nút của cha và của c trong bảng,     chưa có thì tạo", "    look up the nodes of parent and c,     create the missing ones"],
    ["    gắn c vào bên trái hoặc bên phải của cha,     thêm c vào tập con", "    attach c to the left or right of parent,     add c to kids"],
    ["trả về giá trị cha không nằm trong tập con          (đó là gốc)", "return the parent that is not in kids          (that is the root)"],
  ],

  record([D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = new Map(), R = new Map(), kids = new Set(), seen = new Set(), T = [], sm = D.length <= 9 && Math.max(...D.flat()) < 1000; D.forEach(([p, c, l], i) => { const nw = [p, c].filter((v) => !seen.has(v)); seen.add(p); seen.add(c); (l ? L : R).set(p, c); kids.add(c); if (sm) T.push({ i, p, c, l, nw, N: [...seen], K: [...kids] }); }); const root = D.find((d) => !kids.has(d[0]))[0], answer = []; let q = [root]; while (q.length) { const v = q.shift(); answer.push(v); if (v !== null) q.push(L.get(v) ?? null, R.get(v) ?? null); } while (answer[answer.length - 1] === null) answer.pop(); const P = {}; if (sm) { let x = 0; const go = (v, d) => { if (v == null) return; go(L.get(v), d + 1); P[v] = [x++, d]; go(R.get(v), d + 1); }; go(root, 0); } const all = [...seen], nr = D.length, f0 = D[0][0];
    push(0, ["Dựng lại cây từ các liên kết", "Rebuild the tree from its links"], ["Mỗi mô tả nói: ai là <b>cha</b> của ai, bên <b>trái</b> hay bên <b>phải</b>. Thứ tự bất kỳ.", "Each description says who is the <b>parent</b> of whom, on the <b>left</b> or the <b>right</b>. In any order."], { k: 0 });
    push(0, [`Gốc là ${num(root)}`, `The root is ${numE(root)}`], [`Cây có ${num(all.length)} nút.`, `The tree has ${numE(all.length)} nodes.`], { k: nr, rt: root });
    push(1, ["Lấy cha đầu tiên làm gốc?", "Take the first parent as the root?"], f0 !== root ? [`Cha đầu tiên là ${num(f0)}, nhưng nó lại là <b>con của nút khác</b>. Lúc đầu chưa thể biết ai là gốc.`, `The first parent is ${numE(f0)}, but it is <b>somebody's child</b>. At the start nobody knows the root.`] : ["Lần này đúng, nhưng cha đầu tiên có thể là <b>con của nút khác</b>.", "Right this time, but the first parent may be <b>somebody's child</b>."], { k: nr, bad: f0 !== root ? f0 : null });
    push(2, ["Một bảng: giá trị → nút", "One table: value → node"], ["Gặp giá trị nào lần đầu thì tạo nút. Lần sau lấy <b>đúng nút đó</b> ra dùng. Thứ tự không còn quan trọng.", "The first mention creates the node, later ones reuse <b>that very node</b>. Order no longer matters."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${t.c} là con ${t.l ? "trái" : "phải"} của ${t.p}`, `${t.c} is the ${t.l ? "left" : "right"} child of ${t.p}`], [t.nw.length ? `Tạo nút mới: <b>${t.nw.join(", ")}</b>. Rồi nối.` : "Cả hai nút đã có trong bảng, <b>chỉ cần nối</b>.", t.nw.length ? `Create <b>${t.nw.join(", ")}</b>, then link.` : "Both nodes are in the table, <b>just link them</b>."], { k: t.i + 1, i: t.i, N: t.N, lines: [1, 2, 3] })); else push(2, ["Nối từng liên kết", "Attach every link"], ["Mỗi mô tả hai lần tra bảng.", "Two lookups per description."], { k: nr, lines: [1, 2, 3] });
    push(2, ["Ai không là con của ai?", "Who is nobody's child?"], [`Chỉ có <b>${num(root)}</b> chưa từng đứng ở vai con. Đó là gốc.`, `Only <b>${numE(root)}</b> never appears as a child. That is the root.`], { k: nr, rt: root, kd: true, lines: [4] });
    end([`Cây có gốc <b>${num(root)}</b>.`, `The tree is rooted at <b>${numE(root)}</b>.`], ["Mỗi mô tả O(1): <b>O(m)</b>.", "O(1) per description: <b>O(m)</b>."], ["Thứ tự lộn xộn? <b>Bảng “có thì lấy, chưa có thì tạo”</b>.", "Things in any order? <b>A get-or-create table</b>."], { k: nr, rt: root, lines: [4] });
    return { answer, steps, D: sm ? D : [], P, sm, r0: num(root), r1: numE(root) };
  },

  draw(st, g, { D, P, sm, r0, r1 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { chips("d", D.map(([p, c, l]) => [`${p} ${l ? "trái" : "phải"} ${c}`, `${p} ${l ? "left" : "right"} ${c}`]), (_, i) => (i === st.i ? "g3!" : i < st.k ? "g3" : ""), { size: 13.5, h: 26 }); const vs = Object.keys(P).map(Number), n = vs.length, mxd = Math.max(...vs.map((v) => P[v][1])), dx = Math.min(56, (W - 44) / Math.max(1, n - 1)), dy = Math.min(56, 230 / Math.max(1, mxd)), X = (v) => W / 2 + (P[v][0] - (n - 1) / 2) * dx, y0 = y + 26, Y = (v) => y0 + P[v][1] * dy, on = new Set(), ks = new Set(); D.slice(0, st.k).forEach(([p, c], i) => { on.add(p); on.add(c); ks.add(c); g.line("e" + i, X(p), Y(p), X(c), Y(c), { c: i === st.i ? "g1" : "soft", w: i === st.i ? 3.4 : 2 }); }); vs.forEach((v) => { if (!on.has(v)) return; const cur = st.i != null && (D[st.i][0] === v || D[st.i][1] === v), rt = st.rt === v, bd = st.bad === v; g.box("n" + v, X(v), Y(v), 34, 34, { t: String(v), size: v > 99 ? 12 : 15, bold: true, r: 17, c: rt ? "g2" : bd ? "red" : cur ? "g1" : "g0", fill: rt || bd ? "solid" : st.kd ? "pane" : cur ? "solid" : "pane", on: true }); }); y = y0 + mxd * dy + 28; if (st.kd) note("lg", ["xanh lá: không là con của ai", "green: nobody's child"], { size: 12.5, c: "g2" }); }
    if (st.done) ans([`gốc ${r0}`, `root ${r1}`]);
    g.text("floor", 0, y, "");
  },
};
