const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3552, Grid Teleportation Traversal. Steps cost 1 and teleports cost 0, so expand by distance. The first time a letter is reached is the best moment to use it, so each letter fires once and the used set never enters the state. Viewers play, pause, step or scrub, switch language, change speed and try random grids with portals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[".#A..", "A#.#B", "..##.", "#B..."]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["A..", ".A.", "..."]] },
    ex1: { name: ["Không có cổng", "No portals"], input: [[".#...", ".#.#.", "...#."]] },
    ex2: { name: ["Bị chặn", "Blocked"], input: [[".#", "#."]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 4), n = r(3, 5), G = arr(m, () => arr(n, () => { const q = r(0, 9); return q < 5 ? "." : q < 8 ? "#" : "AB"[r(0, 1)]; })); if (G[0][0] === "#") G[0][0] = "."; if (G[m - 1][n - 1] === "#") G[m - 1][n - 1] = "."; return [G.map((q) => q.join(""))];
  },
  code: [
    ["xa[góc trên trái] = 0,   hàng đợi hai đầu = [ô đó]", "dist[top-left] = 0,   double-ended queue = [that cell]"],
    ["khi hàng đợi còn:   lấy ô ở đầu,   nếu là đích:   return xa", "while the queue has cells:   take the front one,   if it is the goal:   return its dist"],
    ["    ô có chữ chưa dùng:   mọi ô cùng chữ nhận cùng khoảng cách,   vào ĐẦU hàng", "its letter is unused:   all cells with that letter get the same dist,   join the FRONT"],
    ["    mỗi ô kề không phải tường:   khoảng cách + 1,   vào CUỐI hàng", "    each neighbor that is no wall:   dist + 1,   join the BACK"],
    ["return −1", "return −1"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, D = Array(m * n).fill(-1), P = Array(m * n).fill(null), por = {}, at = (c) => G[Math.floor(c / n)][c % n]; for (let c = 0; c < m * n; c++) if (/[A-Z]/.test(at(c))) (por[at(c)] = por[at(c)] || []).push(c); D[0] = 0; const used = new Set(), T = []; let fr = [0], d = 0, answer = -1; const end0 = m * n - 1; while (fr.length && answer < 0) { const la = [...fr], fire = []; for (let h = 0; h < la.length; h++) { const c = la[h], ch = at(c); if (/[A-Z]/.test(ch) && !used.has(ch)) { used.add(ch); const to = []; for (const q of por[ch]) if (D[q] < 0) { D[q] = d; P[q] = [c, 1]; la.push(q); to.push(q); } fire.push([ch, c, to]); } } if (D[end0] >= 0) answer = d; if (T.length < 20 && m * n <= 30) T.push({ d, la, fire, D: [...D], dn: answer >= 0 }); if (answer >= 0) break; const nx = []; for (const c of la) { const x = Math.floor(c / n), z = c % n; for (const [a, b] of [[x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]]) { if (a < 0 || b < 0 || a >= m || b >= n || G[a][b] === "#") continue; const q = a * n + b; if (D[q] < 0) { D[q] = d + 1; P[q] = [c, 0]; nx.push(q); } } } fr = nx; d++; } const way = []; if (answer >= 0) for (let c = end0; P[c]; c = P[c][0]) way.unshift([P[c][0], c, P[c][1]]); const ut = way.filter((q) => q[2]).length;
    push(0, ["Đi từ góc trên trái tới góc dưới phải", "From the top-left to the bottom-right"], ["Mỗi bước sang ô kề tốn 1. Đứng ở một chữ thì được <b>nhảy miễn phí</b> tới ô cùng chữ, mỗi chữ dùng một lần.", "A step to a neighbor costs 1. On a letter you may <b>jump free</b> to the same letter, once per letter."], {});
    push(0, answer < 0 ? ["Ở đây không tới được", "Here the goal is unreachable"] : [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : ut ? ["Nét đứt là cú nhảy qua cổng, <b>không tốn bước</b>.", "Dashed lines are portal jumps, <b>costing nothing</b>."] : ["Không cần dùng cổng nào.", "No portal is needed."], { way });
    push(1, ["Nhớ những chữ đã dùng?", "Remember which letters are used?"], ["26 chữ là <b>2 mũ 26</b> tập khác nhau cho mỗi ô.", "26 letters mean <b>2 to the 26</b> sets for each cell."], {});
    push(1, ["Để dành cổng tới lúc cần?", "Save a portal for later?"], ["Không có lợi. Lần đầu chạm tới chữ đó đã là <b>sớm nhất</b>, dùng muộn hơn chỉ xa hơn.", "No use. The first time a letter is reached is <b>the earliest</b>; later only means farther."], {});
    push(2, ["Lan theo khoảng cách", "Spread by distance"], ["Nhảy tốn 0 nên ô cùng chữ thuộc <b>cùng một lớp</b>. Mỗi chữ chỉ bắn một lần.", "A jump costs 0, so cells with the same letter are in <b>the same layer</b>. Each letter fires once."], { D: Array(m * n).fill(-1), la: [], fire: [], lines: [0] });
    T.slice(0, 16).forEach((t) => push(2, [`Khoảng cách ${t.d}: ${t.la.length} ô`, `Distance ${t.d}: ${t.la.length} cell${es(t.la.length)}`], t.dn ? ["Đích nằm trong lớp này, <b>dừng</b>.", "The goal is in this layer, so <b>stop</b>."] : t.fire.length ? [`Dùng cổng <b>${t.fire.map((q) => q[0]).join(", ")}</b>: ô cùng chữ có luôn khoảng cách ${t.d}.`, `Portal <b>${t.fire.map((q) => q[0]).join(", ")}</b> fires: its cells get distance ${t.d} at once.`] : ["Đi tiếp sang các ô kề.", "Continue to the neighbors."], { D: t.D, la: t.la, fire: t.fire, d: t.d, lines: t.fire.length ? [1, 2, 3] : [1, 3] }));
    if (answer < 0) push(2, ["Không còn ô nào để đi", "No cell left to visit"], ["Đích chưa được chạm tới.", "The goal was never reached."], { D: [...D], la: [], fire: [], lines: [4] });
    end(answer < 0 ? ["Không tới được: <b>−1</b>.", "Unreachable: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi ô vào hàng đợi vài lần, mỗi chữ bắn một lần: <b>O(m · n)</b>.", "Each cell queues a few times, each letter fires once: <b>O(m · n)</b>."], ["Cạnh chỉ nặng 0 và 1? Dùng <b>hàng đợi hai đầu</b> thay cho heap.", "Only weights 0 and 1? Use a <b>double-ended queue</b> instead of a heap."], { way, D: [...D], la: [], fire: [], lines: [answer < 0 ? 4 : 1] });
    return { answer, steps, G, m, n };
  },

  draw(st, g, { G, m, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (m * n > 30) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const c = Math.min(56, (W - 10) / n), y0 = y + 2, X = (d) => W / 2 + (d % n - (n - 1) / 2) * c, Y = (d) => y0 + (Math.floor(d / n) + .5) * c, on = new Set((st.way || []).flatMap((q) => [q[0], q[1]])); for (let d = 0; d < m * n; d++) { const ch = G[Math.floor(d / n)][d % n], v = st.D ? st.D[d] : -1, let1 = /[A-Z]/.test(ch), num1 = st.D && v >= 0; g.box("g" + d, X(d), Y(d), c - 5, c - 5, { r: 6, t: ch === "#" ? "" : num1 ? v : let1 && !st.way ? ch : "", size: 18, bold: true, ...look(ch === "#" ? "soft#" : on.has(d) ? "g2!" : st.la && st.la.includes(d) ? "g1!" : num1 ? "g0" : let1 ? "g3" : d === m * n - 1 ? "g2" : "") }); if (let1 && (num1 || st.way)) g.text("l" + d, X(d) - c / 2 + 12, Y(d) - c / 2 + 12, ch, { size: 13, bold: true, c: "g3" }); }
    const ln = (key, a, b, p, col) => { const dx = X(b) - X(a), dy = Y(b) - Y(a), L = Math.hypot(dx, dy), o = p ? 14 : 13; g.line(key, X(a) + dx / L * o, Y(a) + dy / L * o, X(b) - dx / L * o, Y(b) - dy / L * o, { c: p ? "g3" : col, w: 3, arrow: true, dash: p, layer: 2 }); }; if (st.way) st.way.forEach(([a, b, p], i) => ln("w" + i, a, b, p, "g2")); else (st.fire || []).forEach(([, a, to], i) => to.forEach((b, j) => ln(`f${i}_${j}`, a, b, 1)));
    y = y0 + m * c + 6; note("n", st.D ? ["số: số bước ít nhất; cam: lớp đang xét", "number: fewest steps; orange: this layer"] : ["tím: cổng; xám: tường", "purple: portals; gray: walls"], { size: 13 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer} bước`, `${answer} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
