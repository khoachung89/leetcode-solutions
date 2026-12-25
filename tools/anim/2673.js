const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2673, Make Costs of Paths Equal in a Binary Tree. Work from the bottom up. Two siblings share all of the path above them, so the cheaper one is raised by exactly their gap. The small number under a node is the path cost from it down to any leaf. Viewers play, pause, step or scrub, switch language, change speed and try random perfect trees with 3, 7 or 15 nodes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [15, [1, 2, 3, 1, 2, 4, 1, 3, 2, 1, 5, 2, 2, 6, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7, [1, 5, 2, 2, 3, 3, 1]] },
    ex1: { name: ["Đã bằng nhau", "Already equal"], input: [3, [5, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = [3, 7, 7, 15][r(0, 3)]; return [n, arr(n, () => r(1, 9))];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với i đi từ nút cha cuối cùng về gốc:", "for i from the last parent back to the root:"],
    ["    a, b = chi phí đường đi từ con trái,   con phải xuống lá", "    a, b = path cost from the left,   the right child to a leaf"],
    ["    tổng += | a − b |          (nâng bên rẻ hơn)", "    total += | a − b |          (raise the cheaper side)"],
    ["    đường[i] = chi phí[i] + max(a,   b)", "    path[i] = cost[i] + max(a,   b)"],
    ["trả về tổng", "return total"],
  ],

  record([n, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const c = [0, ...C], path = [0, ...C], half = (n - 1) / 2, sm = n <= 15, T = []; let answer = 0; const now = [...C], inc = Array(n).fill(0); for (let i = half; i >= 1; i--) { const a = path[2 * i], b = path[2 * i + 1], d = Math.abs(a - b); answer += d; if (d && sm) { const w = a < b ? 2 * i : 2 * i + 1; now[w - 1] += d; inc[w - 1] = d; } path[i] = c[i] + Math.max(a, b); if (sm) T.push({ i, a, b, d, tot: answer, now: [...now], inc: [...inc] }); }
    const full = [0, ...C]; for (let i = 2; i <= n; i++) full[i] += full[i >> 1]; const lv = full.slice(half + 1), mx = lv.reduce((x, v) => Math.max(x, v), 0), naive = lv.reduce((s, v) => s + mx - v, 0);
    push(0, ["Mọi đường từ gốc tới lá bằng nhau", "Make all root-to-leaf paths equal"], ["Mỗi thao tác <b>tăng một nút thêm 1</b>. Dùng ít thao tác nhất.", "Each step <b>adds 1 to one node</b>. Use as few as possible."], {});
    push(0, [`Cần ${num(answer)} thao tác`, `${numE(answer)} step${es(answer)} needed`], answer ? ["Số cam là các nút được tăng.", "Orange nodes are the ones raised."] : ["Mọi đường đã bằng nhau.", "All paths are equal already."], { now: sm ? now : null, inc: sm ? inc : null, k: 0 });
    push(1, ["Chỉ tăng ở các lá?", "Raise only the leaves?"], [`Đường đắt nhất là ${num(mx)}. Nâng từng lá cho bằng tốn <b>${num(naive)}</b>${naive > answer ? `, hơn ${num(answer)}` : ""}.`, `The dearest path costs ${numE(mx)}. Raising each leaf to it takes <b>${numE(naive)}</b>${naive > answer ? `, more than ${numE(answer)}` : ""}.`], { leaf: true });
    push(2, ["Tăng càng cao càng lợi", "Raise as high up as possible"], ["Tăng nút cha là tăng <b>cả hai con</b> cùng lúc. Nên với hai anh em chỉ bù đúng <b>phần chênh</b>.", "Raising a parent raises <b>both children</b> at once. So siblings only make up <b>their gap</b>."], { k: half + 1, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [t.d ? `Hai con: ${t.a} và ${t.b}, tăng ${t.d}` : `Hai con cùng là ${t.a}`, t.d ? `Children: ${t.a} and ${t.b}, add ${t.d}` : `Both children: ${t.a}`], [t.d ? `Tổng <b>${t.tot}</b>. Đường từ nút này xuống lá tốn ${path[t.i]}.` : `Không phải tăng. Đường từ nút này tốn ${path[t.i]}.`, t.d ? `Total <b>${t.tot}</b>. The path from this node down costs ${path[t.i]}.` : `Nothing to add. The path from this node costs ${path[t.i]}.`], { k: t.i, cur: t.i - 1, now: t.now, inc: t.inc, lines: t.d ? [2, 3, 4] : [2, 4] })); else push(2, ["Đi từ dưới lên gốc", "Go up to the root"], ["Mỗi nút cha gộp hai con thành một.", "Each parent merges its two children into one."], { lines: [1, 2, 3, 4] });
    end([`Ít nhất: <b>${num(answer)}</b> thao tác.`, `Fewest: <b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi nút cha xử lý một lần: <b>O(n)</b>.", "Each parent is handled once: <b>O(n)</b>."], ["Tăng ở trên giúp cả nhánh? <b>Tham lam từ lá lên</b>, chỉ bù phần chênh.", "Raising high helps a whole branch? <b>Greedy from the leaves up</b>, only making up gaps."], { now: sm ? now : null, inc: sm ? inc : null, k: 1, lines: [5] });
    return { answer, steps, n, C, sm, path: sm ? path.slice(1) : null, half, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, C, sm, path, half, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const v = st.now || C, inc = st.inc || [], par = C.map((_, i) => (i ? (i - 1) >> 1 : -1)); tree("t", par, (i) => (i === st.cur ? "g2!" : inc[i] ? (st.cur != null && (i === 2 * st.cur + 1 || i === 2 * st.cur + 2) ? "g1!" : "g1") : st.cur != null && (i === 2 * st.cur + 1 || i === 2 * st.cur + 2) ? "g0!" : st.leaf && i >= half ? "red" : ""), { t: (i) => String(v[i]), sub: (i) => (st.k && (i + 1 >= st.k || i >= half) ? String(path[i] + (inc[i] || 0)) : ""), r: n > 7 ? 13 : 16 }); note("n", st.k ? ["số nhỏ: chi phí từ nút đó xuống lá", "small number: cost from there to a leaf"] : ["số trong nút: chi phí của nút", "number in a node: its cost"], { size: 12.5 }); }
    if (st.done) ans([`${out} thao tác`, `${outE} step${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
