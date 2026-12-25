const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3923, Minimum Generations to Target Point. All coordinates stay between 0 and 6, so at most 343 points can ever exist; simulate one generation at a time and stop when the target appears or nothing new is born. Viewers play, pause, step or scrub, switch language, change speed and try random points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 0], [6, 4, 2], [2, 6, 5]], [2, 1, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 0], [5, 5, 5]], [1, 1, 1]] },
    ex1: { name: ["Không bao giờ tới", "Never reached"], input: [[[0, 0, 0], [1, 1, 1]], [1, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = () => [r(0, 6), r(0, 6), r(0, 6)], P = []; const k = r(1, 4); while (P.length < k) { const q = p(); if (!P.some((z) => String(z) === String(q))) P.push(q); } return [P, r(0, 2) ? p() : P[0].map((v, i) => (v + P.at(-1)[i]) >> 1)];
  },
  code: [
    ["có = tập các điểm ban đầu,  k = 0", "have = set of the starting points,  k = 0"],
    ["khi đích chưa có:", "while the target is missing:"],
    ["    mới = trung điểm (làm tròn xuống) của mọi cặp điểm, chưa có", "    fresh = floored midpoints of all pairs, not yet present"],
    ["    nếu mới rỗng:   return −1", "    if fresh is empty:   return −1"],
    ["    thêm mới vào có,   k += 1", "    add fresh to have,   k += 1"],
    ["return k", "return k"],
  ],

  record([P, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const key = (p) => p.join(","), G = new Map(P.map((p) => [key(p), 0])), goal = key(T), log = []; let k = 0, answer = -1, how = null, stuck = false; while (true) { if (G.has(goal)) { answer = k; break; } const L = [...G.keys()].map((s) => s.split(",").map(Number)), nw = new Map(); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const c = key(L[i].map((v, t) => (v + L[j][t]) >> 1)); if (!G.has(c) && !nw.has(c)) nw.set(c, [L[i], L[j]]); } if (!nw.size) { stuck = true; break; } k++; for (const c of nw.keys()) G.set(c, k); const eg = nw.has(goal) ? goal : [...nw.keys()][0]; log.push({ k, add: nw.size, size: G.size, eg, by: nw.get(eg), hit: nw.has(goal) }); }
    const D = [...G].map(([s, g]) => [...s.split(",").map(Number), g]), pt = (p) => `(${Array.isArray(p) ? p.join(", ") : p.split(",").join(", ")})`;
    push(0, ["Hai điểm sinh ra một trung điểm", "Two points give birth to their midpoint"], [`Có ${P.length} điểm trong không gian. Mỗi thế hệ, <b>mọi cặp điểm</b> sinh ra trung điểm, làm tròn xuống từng tọa độ.`, `There ${P.length === 1 ? "is 1 point" : `are ${P.length} points`} in space. Each generation, <b>every pair</b> creates its midpoint, each coordinate rounded down.`], { k: 0 });
    push(0, [`Khi nào có điểm ${pt(T)}?`, `When does ${pt(T)} appear?`], answer < 0 ? ["Không bao giờ: đáp án là <b>−1</b>.", "Never: the answer is <b>−1</b>."] : [`Sau <b>${answer}</b> thế hệ.`, `After <b>${answer}</b> generation${es(answer)}.`], { k: 0 });
    push(1, ["Số điểm bùng nổ?", "Will the points explode?"], ["Nghe thì đáng sợ, nhưng trung bình của hai số trong 0..6 <b>vẫn nằm trong 0..6</b>. Nhiều nhất chỉ có 7 × 7 × 7 = 343 điểm.", "It sounds scary, but the average of two numbers in 0..6 <b>stays in 0..6</b>. There can be at most 7 × 7 × 7 = 343 points."], { k: 0 });
    push(1, ["Điểm mới dùng được ngay?", "Can newborns be used at once?"], ["Không. Mọi điểm mới xuất hiện <b>cùng lúc</b>, tới thế hệ sau mới được ghép cặp.", "No. All new points appear <b>together</b> and only pair up in the next generation."], { k: 0 });
    push(2, ["Cứ mô phỏng từng thế hệ", "Simulate generation by generation"], ["Mỗi hình vuông nhỏ là một lớp độ cao z. <b>Không gian nhỏ thì cứ làm thẳng</b>.", "Each small square is one layer of height z. <b>When the space is small, just do it</b>."], { k: 0, lines: [0] });
    if (!answer) push(2, ["Đích đã có sẵn", "The target is already there"], ["Không cần thế hệ nào: <b>0</b>.", "No generation needed: <b>0</b>."], { k: 0, lines: [1, 5] });
    log.slice(0, 8).forEach((l) => push(2, [`Thế hệ ${l.k}: thêm ${l.add} điểm`, `Generation ${l.k}: ${l.add} new point${es(l.add)}`], [`${pt(l.by[0])} và ${pt(l.by[1])} sinh ra <b>${pt(l.eg)}</b>. ${l.hit ? "<b>Đúng là đích!</b>" : `Giờ có ${l.size} điểm, chưa thấy đích.`}`, `${pt(l.by[0])} and ${pt(l.by[1])} create <b>${pt(l.eg)}</b>. ${l.hit ? "<b>That is the target!</b>" : `Now ${l.size} points, no target yet.`}`], { k: l.k, by: l.by, eg: l.eg.split(",").map(Number), lines: l.hit ? [2, 4] : [1, 2, 4] }));
    if (stuck) push(2, ["Không sinh thêm điểm nào", "Nothing new is born"], [G.size < 2 ? "Chỉ có một điểm, không có cặp nào. <b>Dừng lại</b>." : "Mọi trung điểm đều đã có. Các thế hệ sau cũng y như vậy, nên <b>dừng lại</b>.", G.size < 2 ? "There is just one point and no pair. <b>Stop</b>." : "Every midpoint already exists. Later generations would be the same, so <b>stop</b>."], { k, lines: [2, 3] });
    end([answer < 0 ? "Đích không bao giờ xuất hiện: <b>−1</b>." : `Đích xuất hiện sau <b>${answer}</b> thế hệ.`, answer < 0 ? "The target never appears: <b>−1</b>." : `The target appears after <b>${answer}</b> generation${es(answer)}.`], ["Nhiều nhất 343 điểm, tức <b>dưới 60.000</b> cặp mỗi thế hệ.", "At most 343 points, that is <b>under 60,000</b> pairs per generation."], ["Trước khi sợ bùng nổ, hãy đếm <b>có tối đa bao nhiêu trạng thái</b>.", "Before fearing an explosion, count <b>how many states can exist</b>."], { k, lines: [answer < 0 ? 3 : 5] });
    return { answer, steps, P, T, D };
  },

  draw(st, g, { P, T, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const s = Math.min(70, (W - 30) / 4), c = s / 7, C = ["ink", "g0", "g1", "g3", "g4", "g2"], pos = (z) => { const q = z < 4 ? z : z - 4, m = z < 4 ? 4 : 3; return [W / 2 + (q - (m - 1) / 2) * (s + 7), y0 + (z < 4 ? 0 : s + 24)]; }, y0 = y + 18, at = (p) => { const [a, b] = pos(p[2]); return [a - s / 2 + (p[0] + .5) * c, b + s - (p[1] + .5) * c]; };
    for (let z = 0; z < 7; z++) { const [a, b] = pos(z); g.box("L" + z, a, b + s / 2, s, s, { c: "line", fill: "pane", r: 4 }); g.text("z" + z, a, b - 8, `z = ${z}`, { size: 12.5, c: z === T[2] ? "red" : "soft", bold: z === T[2] }); }
    { const [a, b] = at(T); g.box("goal", a, b, c + 3, c + 3, { c: "red", fill: "none", r: 3, on: true, layer: 2 }); }
    D.forEach((p) => { if (p[3] > st.k) return; const [a, b] = at(p), nw = p[3] === st.k && st.k; g.box("p" + p.slice(0, 3).join("_"), a, b, nw ? 8 : 6.5, nw ? 8 : 6.5, { r: 4, c: C[p[3] % 6] === "ink" ? "soft" : C[p[3] % 6], fill: "solid" }); });
    if (st.by) st.by.forEach((p, i) => { const [a, b] = at(p); g.box("by" + i, a, b, c + 3, c + 3, { c: "g0", fill: "none", r: 3, on: true, layer: 2 }); });
    y = y0 + 2 * s + 30; note("n", ["ô đỏ: đích; ô xanh: cặp vừa ghép", "red box: target; blue boxes: the pair"], { size: 13 }); const now = D.filter((p) => p[3] <= st.k).length; chips("k", [[`thế hệ ${st.k}`, `generation ${st.k}`], [`${now} điểm`, `${now} point${now === 1 ? "" : "s"}`]], (v, i) => (i ? "g0" : "g3")); if (st.done) ans([`đáp án ${answer}`.replace("-", "−"), `answer ${answer}`.replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
