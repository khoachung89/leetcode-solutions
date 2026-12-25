const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2857, Count Pairs of Points With Distance k. k is small, so the distance splits in only k + 1 ways, and each split names exactly one partner cell. On the grid, a new point lights up its partner cells and counts the earlier points sitting there. Viewers play, pause, step or scrub, switch language, change speed and try random a few points with coordinates up to 7 and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 1], [3, 3], [2, 2], [5, 1], [1, 1], [1, 2]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [4, 2], [1, 3], [5, 2]], 5] },
    ex1: { name: ["Các điểm trùng nhau", "Points on the same spot"], input: [[[1, 3], [1, 3], [1, 3], [1, 3], [1, 3]], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => [r(0, 5), r(0, 5)]), r(0, 6)];
  },
  code: [
    ["đã gặp = bảng rỗng (điểm → số lần),     tổng = 0", "seen = empty map (point → count),     total = 0"],
    ["với mỗi điểm (x, y):", "for each point (x, y):"],
    ["    với a = 0, 1, …, k:", "    for a = 0, 1, …, k:"],
    ["        tổng += đã gặp[ (x XOR a,   y XOR (k − a)) ]", "        total += seen[ (x XOR a,   y XOR (k − a)) ]"],
    ["    đã gặp[(x, y)] += 1", "    seen[(x, y)] += 1"],
    ["trả về tổng", "return total"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mx = Math.max(k, ...A.flat()), N = 2 ** Math.max(1, mx.toString(2).length), sm = n <= 8 && N <= 8, H = new Map(), T = []; let c = 0; A.forEach(([x, z], i) => { let add = 0; const P = []; for (let a = 0; a <= k; a++) { const q = `${x ^ a},${z ^ (k - a)}`, h = H.get(q) || 0; add += h; P.push([q, h, a]); } c += add; if (sm) T.push({ i, P, add, c }); H.set(`${x},${z}`, (H.get(`${x},${z}`) || 0) + 1); }); const answer = c, [x0, z0] = A[0], [x1, z1] = A[1] || A[0];
    push(0, [`Đếm cặp điểm cách nhau ${num(k)}`, `Count pairs at distance ${numE(k)}`], ["Khoảng cách là (x₁ XOR x₂) + (y₁ XOR y₂), <b>không phải</b> khoảng cách thường.", "The distance is (x₁ XOR x₂) + (y₁ XOR y₂), <b>not</b> the usual one."], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is 1 pair" : `are ${numE(answer)} pairs`}`], [`Ví dụ (${x0}, ${z0}) và (${x1}, ${z1}): ${num(x0 ^ x1)} + ${num(z0 ^ z1)} = <b>${num((x0 ^ x1) + (z0 ^ z1))}</b>.`, `For example (${x0}, ${z0}) and (${x1}, ${z1}): ${numE(x0 ^ x1)} + ${numE(z0 ^ z1)} = <b>${numE((x0 ^ x1) + (z0 ^ z1))}</b>.`], {});
    push(1, ["Xét mọi cặp?", "Check every pair?"], ["50.000 điểm: hơn <b>1 tỉ</b> cặp.", "50,000 points: over <b>1 billion</b> pairs."], {});
    push(2, [`${num(k)} chỉ tách được ${num(k + 1)} cách`, `${numE(k)} splits in only ${numE(k + 1)} way${es(k + 1)}`], [`${num(k)} = a + (${num(k)} − a). Mỗi cách cho <b>đúng một ô bạn</b>: (x XOR a, y XOR (${num(k)} − a)).`, `${numE(k)} = a + (${numE(k)} − a). Each gives <b>exactly one partner cell</b>: (x XOR a, y XOR (${numE(k)} − a)).`], { lines: [0, 2, 3] });
    T.forEach((t) => push(2, [`Điểm (${A[t.i].join(", ")}): ${t.add ? `thêm ${t.add} cặp` : "chưa có bạn"}`, `Point (${A[t.i].join(", ")}): ${t.add ? `${t.add} new pair${es(t.add)}` : "no partner yet"}`], t.add ? [`Trong ${k + 1} ô bạn có <b>${t.add}</b> điểm đã gặp. Tổng ${t.c}.`, `Its ${k + 1} partner cell${es(k + 1)} hold${k ? "" : "s"} <b>${t.add}</b> earlier point${es(t.add)}. Total ${t.c}.`] : [`${k + 1} ô bạn đều <b>trống</b>.`, `${k ? `All ${k + 1} partner cells are` : "Its partner cell is"} <b>empty</b>.`], { ...t, on: true, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Tra các ô bạn trong bảng", "Look up the partner cells"], ["Chỉ đếm điểm đã gặp trước nên mỗi cặp tính một lần.", "Only earlier points count, so each pair counts once."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp.`, `<b>${numE(answer)}</b> pair${es(answer)}.`], ["n điểm, mỗi điểm k + 1 lần tra: <b>O(n × k)</b>.", "n points, k + 1 lookups each: <b>O(n × k)</b>."], ["Thấy một giới hạn <b>rất nhỏ</b> trong đề? Thử duyệt hết theo nó.", "A <b>very small</b> limit in the statement? Try looping over it."], { lines: [5] });
    return { answer, steps, A, k, N, sm, out: num(answer), outE: numE(answer), ans1: answer };
  },

  draw(st, g, { A, k, N, sm, out, outE, ans1 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tọa độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const P = st.on ? new Map(st.P.map((p) => [p[0], p])) : new Map(), cnt = (c, z) => A.filter((p, i) => p[0] === c && p[1] === z && (!st.on || i < st.i)).length, R = Array.from({ length: N }, (_, a) => Array.from({ length: N }, (_, b) => { const q = cnt(b, N - 1 - a); return q ? (q > 1 ? `●${q}` : "●") : ""; })); table("t", R, (v, a, b) => { const z = N - 1 - a, me = st.on && A[st.i][0] === b && A[st.i][1] === z, p = P.get(`${b},${z}`); return p ? (p[1] ? "g2!" : me ? "g1!" : "g0") : me ? "g1!" : v ? (st.on ? "ink" : "g3") : "-"; }, { side: R.map((_, a) => (N - 1 - a ? String(N - 1 - a) : "y = 0")), sw: 40, max: 34, h: 26, size: 13, top: R.map((_, b) => (b ? String(b) : "x = 0")) }); if (st.on) chips("z", [["cam: điểm đang xét", "orange: this point"], ["xanh: ô bạn", "blue: partner"], [`tổng: ${st.c}`, `total: ${st.c}`]], (_, i) => ["g1", "g0", "g2"][i], { size: 12.5 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${ans1 === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
