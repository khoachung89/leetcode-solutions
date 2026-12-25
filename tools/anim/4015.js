const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4015, Weighted Sum of a Tree. The weight of a node needs the height of the whole tree, so the tree is walked twice: level by level to learn the depths, then once more to add value times weight. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 3, 0, 0, 3, 1], [5, 2, 3, 1, 4, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 0, 0, 0, 2, 2], [5, 2, 3, 1, 4, 6]] },
    ex1: { name: ["Một chuỗi dài", "A long chain"], input: [[-1, 0, 1, 2], [1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), o = Array.from({ length: n }, (_, i) => i), par = Array(n).fill(-1); for (let i = n - 1; i > 1; i--) { const j = r(1, i); [o[i], o[j]] = [o[j], o[i]]; } for (let i = 1; i < n; i++) par[o[i]] = o[r(0, i - 1)]; return [par, arr(n, () => r(1, 20))];
  },
  code: [
    ["con[] = danh sách con, dựng từ mảng parent", "children[] = lists built from the parent array"],
    ["sâu[0] = 1;   hàng đợi = [0]", "depth[0] = 1;   queue = [0]"],
    ["với mỗi u lấy ra từ hàng đợi, mỗi con v của u:", "for each u from the queue, each child v of u:"],
    ["    sâu[v] = sâu[u] + 1;   cho v vào hàng đợi", "    depth[v] = depth[u] + 1;   push v into the queue"],
    ["h = max(sâu)", "h = max(depth)"],
    ["return tổng của nums[i] · (h − sâu[i] + 1)", "return the sum of nums[i] · (h − depth[i] + 1)"],
  ],

  record([F, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = F.length, kids = F.map(() => []), dep = Array(n).fill(0); F.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); dep[0] = 1; const Q = [0]; for (const u of Q) for (const v of kids[u]) { dep[v] = dep[u] + 1; Q.push(v); }
    const h = Math.max(...dep), answer = A.reduce((s, v, i) => s + v * (h - dep[i] + 1), 0), L = Array.from({ length: h }, (_, d) => Q.filter((u) => dep[u] === d + 1)), late = F.findIndex((p, i) => p > i), sum = (d) => L[d].reduce((s, u) => s + A[u], 0);
    push(0, ["Càng gần gốc càng nặng", "Nearer the root weighs more"], [`Cây cao <b>${h}</b> tầng. Gốc được nhân ${h}, mỗi tầng xuống dưới bớt 1, tầng dưới cùng nhân 1.`, `The tree has <b>${h}</b> level${es(h)}. The root counts ${h} time${es(h)}, one less for each level down, and the lowest counts once.`], { w: h });
    push(0, ["Cộng giá trị nhân trọng số", "Add value times weight"], [`Tổng cần tìm là <b>${num(answer)}</b>.`, `The total is <b>${numE(answer)}</b>.`], { w: h });
    push(1, ["Vừa đi vừa cộng luôn?", "Add while walking down?"], ["Đứng ở gốc chưa biết phải nhân mấy: trọng số phụ thuộc <b>chiều cao cả cây</b>, chỉ biết sau khi thấy hết.", "At the root we do not know the multiplier yet: it depends on <b>the height of the whole tree</b>, known only at the end."], {});
    push(1, ["Tính độ sâu theo số thứ tự?", "Fill depths in index order?"], late > 0 ? [`Nút ${late} có cha là nút ${F[late]}, số <b>lớn hơn</b> nó. Đi theo số thứ tự thì cha còn chưa có độ sâu.`, `Node ${late} has parent ${F[late]}, a <b>larger</b> label. In index order the parent has no depth yet.`] : ["Đề không hứa cha có số nhỏ hơn con. Đi theo số thứ tự có thể <b>gặp con trước cha</b>.", "Nothing promises that a parent has a smaller label. Index order may <b>meet a child before its parent</b>."], { hot: late > 0 ? [late, F[late]] : undefined });
    push(2, ["Lượt 1: đi từng tầng từ gốc", "Pass 1: level by level from the root"], ["Dựng danh sách con rồi loang từ gốc. Mỗi con <b>sâu hơn cha 1 tầng</b>.", "Build the lists of children and spread from the root. Every child is <b>one level deeper</b>."], { up: 0, lines: [0, 1] });
    L.slice(0, 7).forEach((q, d) => push(2, [`Tầng ${d + 1}: ${q.length} nút`, `Level ${d + 1}: ${q.length} node${es(q.length)}`], [`Các nút ${q.slice(0, 9).join(", ")} có độ sâu <b>${d + 1}</b>.`, `Node${es(q.length)} ${q.slice(0, 9).join(", ")} ${q.length === 1 ? "has" : "have"} depth <b>${d + 1}</b>.`], { up: d + 1, lines: d ? [2, 3] : [1] }));
    push(2, [`Cao nhất là ${h} tầng`, `The height is ${h}`], [`Giờ mới biết trọng số: tầng d được nhân <b>${h} − d + 1</b>.`, `Only now are the weights known: level d counts <b>${h} − d + 1</b> times.`], { up: h, w: h, lines: [4] });
    let run = 0; L.slice(0, 7).forEach((q, d) => { run += sum(d) * (h - d); push(2, [`Lượt 2: tầng ${d + 1} nhân ${h - d}`, `Pass 2: level ${d + 1} times ${h - d}`], [`(${q.map((u) => A[u]).slice(0, 9).join(" + ")}) × ${h - d} = <b>${num(sum(d) * (h - d))}</b>. Tổng dồn ${num(run)}.`, `(${q.map((u) => A[u]).slice(0, 9).join(" + ")}) × ${h - d} = <b>${numE(sum(d) * (h - d))}</b>. Running total ${numE(run)}.`], { w: h, lev: d + 1, run, lines: [5] }); });
    end([`Tổng có trọng số là <b>${num(answer)}</b>.`, `The weighted sum is <b>${numE(answer)}</b>.`], ["Hai lượt qua cây: mỗi nút được ghé <b>hai lần</b>.", "Two passes over the tree: each node is visited <b>twice</b>."], ["Cần một con số chỉ biết ở cuối? <b>Đi hai lượt</b>: một lượt đo, một lượt cộng.", "Need a number known only at the end? <b>Make two passes</b>: one to measure, one to add."], { w: h, lines: [5] });
    return { answer, steps, F, A, dep, h };
  },

  draw(st, g, { F, A, dep, h, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("n", st.w ? ["trong nút: giá trị; dưới nút: nhân mấy", "inside: value; below: how many times"] : st.up !== undefined ? ["trong nút: giá trị; dưới nút: độ sâu", "inside: value; below: depth"] : ["trong nút: giá trị; dưới nút: số thứ tự", "inside: value; below: label"], { size: 13 });
    tree("t", F, (i) => (st.hot && st.hot.includes(i) ? "red!" : st.lev ? (dep[i] === st.lev ? "g1!" : dep[i] < st.lev ? "g2" : "") : st.up !== undefined && !st.w ? (dep[i] === st.up ? "g0!" : dep[i] < st.up ? "g0" : "") : st.done ? "g2" : ""), { t: (i) => A[i], sub: (i) => (st.w ? `×${h - dep[i] + 1}` : st.up !== undefined ? (dep[i] <= st.up ? String(dep[i]) : "?") : `#${i}`), dy: 60, subc: st.w ? "g1" : "soft", r: 17 });
    if (st.run !== undefined) chips("r", [[`tổng dồn ${st.run}`, `running total ${st.run}`]], () => (st.run === answer ? "g2" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
