const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1443, Minimum Time to Collect All Apples in a Tree. Think about edges, not routes. The edge above a node must be walked exactly twice when there is an apple somewhere below it, and never otherwise. So count such nodes from the bottom up. Viewers play, pause, step or scrub, switch language, change speed and try random small trees with apples.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], [false, false, false, true, true, true, false]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7, [[0, 1], [0, 2], [1, 4], [1, 5], [2, 3], [2, 6]], [false, false, true, false, true, true, false]] },
    ex1: { name: ["Không có quả táo nào", "No apples"], input: [4, [[0, 1], [0, 2], [2, 3]], [false, false, false, false]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), E = []; for (let i = 1; i < n; i++) { const p = r(0, i - 1); E.push([p, i]); } return [n, E, arr(n, () => r(0, 2) === 0)];
  },
  code: [
    ["lấy 0 làm gốc,     tìm cha của mỗi đỉnh", "root the tree at 0,     find each node's parent"],
    ["cần[v] = v có táo,     tổng = 0", "need[v] = v has an apple,     total = 0"],
    ["xét các đỉnh từ dưới lên trên:", "go through the nodes from the bottom up:"],
    ["    v khác gốc và cần[v]:", "    v is not the root and need[v]:"],
    ["        tổng + 2          (đi xuống rồi đi lên)", "        total + 2          (down and back up)"],
    ["        cần[cha của v] = đúng", "        need[parent of v] = true"],
    ["trả về tổng", "return total"],
  ],

  record([n, E, H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ad = Array.from({ length: n }, () => []); E.forEach(([a, b]) => { ad[a].push(b); ad[b].push(a); }); const par = Array(n).fill(-1), O = [0], sn = Array(n).fill(false), dp = Array(n).fill(0); sn[0] = true; for (let i = 0; i < O.length; i++) ad[O[i]].forEach((w) => { if (!sn[w]) { sn[w] = true; par[w] = O[i]; dp[w] = dp[O[i]] + 1; O.push(w); } }); const nd = [...H], sm = n <= 9, T = []; let answer = 0; for (let q = n - 1; q > 0; q--) { const v = O[q], y1 = nd[v]; if (y1) { answer += 2; nd[par[v]] = true; } if (sm) T.push({ v, p: par[v], y: y1, own: H[v], t: answer, dn: O.slice(q) }); } const ap = H.filter(Boolean).length, sep = H.reduce((s, h, i) => s + (h ? 2 * dp[i] : 0), 0), s = (v) => `${num(v)} giây`, sE = (v) => `${numE(v)} second${es(v)}`;
    push(0, ["Hái hết táo rồi quay về", "Pick every apple and come back"], ["Xuất phát từ <b>đỉnh 0</b>, mỗi cạnh đi mất 1 giây. Hái hết táo (đỉnh màu đỏ) rồi <b>về lại đỉnh 0</b>, nhanh nhất mất bao lâu?", "Start at <b>node 0</b>; each edge takes 1 second. Pick every apple (red nodes) and <b>return to node 0</b>. What is the shortest time?"], {});
    push(0, [s(answer).replace(/^./, (c) => c.toUpperCase()), sE(answer)], answer ? [`Phải đi qua ${num(answer / 2)} cạnh, mỗi cạnh hai lượt.`, `${numE(answer / 2)} edge${es(answer / 2)} must be walked, each twice.`] : ["Không phải đi đâu cả.", "There is nowhere to go."], { all: 1 });
    push(1, ["Hái từng quả rồi về?", "Fetch each apple separately?"], sep > answer ? [`Mỗi quả một chuyến đi về thì mất <b>${num(sep)}</b> giây, vì đi lại những cạnh chung nhiều lần.`, `One round trip per apple takes <b>${numE(sep)}</b> seconds, walking shared edges again and again.`] : ["Nếu nhiều quả nằm chung một nhánh thì sẽ <b>đi lại các cạnh chung</b> nhiều lần.", "When apples share a branch, the <b>shared edges get walked</b> again and again."], {});
    push(2, ["Hỏi từng cạnh: có phải đi không?", "Ask each edge: must it be walked?"], ["Bên dưới một cạnh <b>có táo</b> thì phải đi xuống và đi lên: đúng <b>2 lượt</b>. Không có táo thì không bao giờ cần đi.", "If there is an apple <b>below an edge</b>, it must be walked down and back up: exactly <b>2 times</b>. With no apple below, never."], { t: 0, dn: [], lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.y ? [`Đỉnh ${t.v}: cần đi cạnh ${t.p} – ${t.v}`, `Node ${t.v}: edge ${t.p} – ${t.v} is needed`] : [`Đỉnh ${t.v}: không cần`, `Node ${t.v}: not needed`], t.y ? [`${t.own ? `Đỉnh ${t.v} có táo.` : `Bên dưới đỉnh ${t.v} có táo.`} Cộng 2 giây, và đỉnh ${t.p} cũng cần tới.`, `${t.own ? `Node ${t.v} has an apple.` : `There is an apple below node ${t.v}.`} Add 2 seconds, and node ${t.p} is needed too.`] : ["Ở đó và bên dưới đều không có táo.", "No apple there or anywhere below."], { v: t.v, p: t.p, y: t.y, t: t.t, dn: t.dn, lines: t.y ? [2, 3, 4, 5] : [2, 3] })); else push(2, ["Đi từ lá lên gốc", "Go from the leaves to the root"], ["Mỗi đỉnh báo cho cha biết bên dưới có táo không.", "Each node tells its parent whether there is an apple below."], { lines: [2, 3, 4, 5] });
    end([`<b>${num(answer)}</b> giây.`, `<b>${numE(answer)}</b> second${es(answer)}.`], ["Mỗi đỉnh và mỗi cạnh vài lần: <b>O(n)</b>.", "Each node and edge a few times: <b>O(n)</b>."], ["Đường đi trong cây rối quá? Đếm <b>phần đóng góp của từng cạnh</b> thay vì vẽ lộ trình.", "Routes in a tree too messy? Count <b>what each edge contributes</b> instead of drawing the route."], { all: 1, lines: [6] });
    return { answer, steps, par: sm ? par : [], H: sm ? H : [], nd: sm ? nd : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { par, H, nd, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const dn = new Set(st.all ? par.map((_, i) => i) : st.dn || []), on = (i) => i > 0 && dn.has(i) && nd[i], no = (i) => dn.has(i) && !nd[i]; const { X, Y } = tree("t", par, (i) => (H[i] ? "red" : no(i) && par[i] >= 0 ? "-" : on(i) ? "g2" : i === 0 ? "g0" : "") + (st.v === i ? "!" : ""), { r: 17, dy: 62, gap: 78, e: (i) => (on(i) ? "g2!" : no(i) ? "~-" : "") }); par.forEach((p, i) => { if (on(i)) g.box("w" + i, (X(p) + X(i)) / 2, (Y(p) + Y(i)) / 2, 27, 18, { t: "×2", size: 13, bold: true, r: 5, c: "g2", fill: "solid", layer: 2 }); }); note("lg", ["đỏ: có táo", "red: has an apple"], { size: 13 }); if (st.t != null) chips("sc", [g.t(["tổng: ", "total: "]) + st.t], () => "g2", { size: 15.5, h: 31 }); }
    if (st.done) ans([`${out} giây`, `${outE} s`]);
    g.text("floor", 0, y, "");
  },
};
