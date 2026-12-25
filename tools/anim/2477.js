const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2477, Minimum Fuel Cost to Report to the Capital. Look at one road at a time. Everyone living below it must cross it, so it needs that many people divided by the seats, rounded up. Add this over all roads, counting from the leaves. Viewers play, pause, step or scrub, switch language, change speed and try random small trees of cities.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [0, 6]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 1], [3, 2], [1, 0], [0, 4], [0, 5], [4, 6]], 2] },
    ex1: { name: ["Không đi chung được", "No road is shared"], input: [[[0, 1], [0, 2], [0, 3]], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 9), e = []; for (let i = 1; i < n; i++) e.push([r(Math.max(0, i - 3), i - 1), i]); return [e, r(1, 4)];
  },
  code: [
    ["duyệt cây từ thủ đô 0,   ghi cha và thứ tự gặp", "walk the tree from capital 0,   noting parents and visiting order"],
    ["người[u] = 1 với mọi thành phố", "people[u] = 1 for every city"],
    ["theo thứ tự ngược lại,   với mỗi u ≠ 0:          (con trước,   cha sau)", "in reverse order,   for each u ≠ 0:          (children before parents)"],
    ["    xăng += người[u] / ghế,   làm tròn lên          (số xe qua đường u → cha)", "    fuel += people[u] / seats,   rounded up          (cars on the road u → parent)"],
    ["    người[cha của u] += người[u]", "    people[parent of u] += people[u]"],
    ["trả về xăng", "return fuel"],
  ],

  record([R, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = R.length + 1, adj = Array.from({ length: n }, () => []); R.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); }); const par = Array(n).fill(-1), dep = Array(n).fill(0), ord = [0], seen = Array(n).fill(false); seen[0] = true; for (let h = 0; h < ord.length; h++) for (const v of adj[ord[h]]) if (!seen[v]) { seen[v] = true; par[v] = ord[h]; dep[v] = dep[ord[h]] + 1; ord.push(v); } const sz = Array(n).fill(1), cars = Array(n).fill(0), T = []; let answer = 0; for (let i = n - 1; i > 0; i--) { const u = ord[i]; cars[u] = Math.ceil(sz[u] / k); answer += cars[u]; sz[par[u]] += sz[u]; T.push({ u, s: sz[u], c: cars[u], a: answer, D: ord.slice(i) }); } const alone = dep.reduce((a, b) => a + b, 0), leaf = adj.filter((a, i) => (i ? a.length === 1 : !a.length)).length, sm = n <= 10 && leaf <= 7 && Math.max(...dep) <= 5;
    push(0, ["Mọi thành phố cử người về thủ đô", "Every city sends one person to the capital"], [`Xe có <b>${num(k)}</b> chỗ, được đổi xe ở bất kỳ đâu. Mỗi xe qua một con đường tốn 1 lít. Tốn ít nhất bao nhiêu?`, `Cars have <b>${numE(k)}</b> seat${es(k)}, and people may switch cars anywhere. Each car burns 1 litre per road. What is the least?`], {});
    push(0, [`Ít nhất ${num(answer)} lít`, `At least ${numE(answer)} litre${es(answer)}`], ["Số trên đường là số xe chạy qua đó.", "The number on a road is how many cars cross it."], { D: ord.slice(1) });
    push(1, ["Ai cũng tự lái xe về?", "Everyone drives alone?"], alone > answer ? [`Tốn <b>${num(alone)}</b> lít. Còn tính xem ai đi xe nào thì có quá nhiều cách.`, `That burns <b>${numE(alone)}</b> litres. And deciding who rides with whom has far too many options.`] : ["Lần này không tốn hơn, nhưng thường đi chung sẽ lợi. Còn tính ai đi xe nào thì có quá nhiều cách.", "It costs no more here, but sharing usually helps. And deciding who rides with whom has far too many options."], {});
    push(2, ["Đừng nhìn từng người, nhìn từng đường", "Look at roads, not at people"], ["Ai ở <b>phía dưới</b> một con đường cũng phải đi qua nó. Gom họ lại rồi xếp đầy xe.", "Everybody <b>below</b> a road must cross it. Gather them there and fill the cars."], { lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Đường ${t.u} → ${par[t.u]}: ${t.s} người, ${t.c} xe`, `Road ${t.u} → ${par[t.u]}: ${t.s} person${t.s === 1 ? "" : "s"}, ${t.c} car${es(t.c)}`.replace("persons", "people")], [`${t.s} người, mỗi xe ${num(k)} chỗ. Tổng xăng: <b>${t.a}</b>.`, `${t.s} to carry, ${numE(k)} per car. Fuel so far: <b>${t.a}</b>.`], { D: t.D, u: t.u, sz: true, lines: [2, 3, 4] })); else push(2, ["Cộng người từ lá lên gốc", "Add people from the leaves up"], ["Mỗi đường cần số người chia số ghế, làm tròn lên.", "Each road needs people over seats, rounded up."], { lines: [2, 3, 4] });
    if (n === 1) push(2, ["Chỉ có thủ đô", "Only the capital"], ["Không ai phải đi.", "Nobody has to travel."], { lines: [5] });
    end([`Tổng xăng: <b>${num(answer)}</b> lít.`, `Total fuel: <b>${numE(answer)}</b> litre${es(answer)}.`], ["Mỗi thành phố và con đường xét một lần: <b>O(n)</b>.", "Each city and road is handled once: <b>O(n)</b>."], ["Trên cây, thử hỏi <b>mỗi cạnh được đi qua mấy lần</b>.", "On a tree, ask <b>how often each edge is crossed</b>."], { D: ord.slice(1), sz: true, lines: [5] });
    return { answer, steps, par, n, sz0: sz, cars, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { par, n, sz0, cars, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const D = st.D || [], T = tree("t", par, (i) => (i === 0 ? "g2!" : i === st.u ? "g1!" : D.includes(i) ? "g0" : ""), { r: 14, dy: 50, gap: 56, e: (i) => (i === st.u ? "g1!" : D.includes(i) ? "g0" : ""), sub: null }); D.forEach((i) => { if (i === 0) return; const xm = (T.X(i) + T.X(par[i])) / 2, ym = (T.Y(i) + T.Y(par[i])) / 2; g.box("c" + i, xm, ym, 20, 18, { t: String(cars[i]), size: 13, bold: true, r: 5, c: i === st.u ? "g1" : "g0", fill: "solid", layer: 2 }); if (st.sz) g.text("z" + i, T.X(i) + 24, T.Y(i) - 9, "×" + sz0[i], { size: 12, bold: true, c: i === st.u ? "g1" : "soft" }); }); note("lg", st.sz ? ["ô trên đường: số xe, ×: số người gom ở đó", "box on a road: cars, ×: people gathered there"] : st.D ? ["ô trên đường: số xe", "box on a road: number of cars"] : ["xanh lá: thủ đô", "green: the capital"], { size: 12.5 }); }
    if (st.done) ans([`${out} lít`, `${outE} litre${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
