const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1905, Count Sub Islands. An island is connected, so it lies inside one island of the first grid as soon as none of its cells falls in water there. Flood each island completely, even after a bad cell. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1,1,0,1,1],[0,1,1,0,1],[1,1,1,0,0],[0,0,1,1,1]], [[1,1,0,0,1],[0,1,0,1,1],[1,0,0,0,0],[0,1,1,1,0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1,1,1,0,0],[0,1,1,1,1],[0,0,0,0,0],[1,0,0,0,0],[1,1,0,1,1]], [[1,1,1,0,0],[0,0,1,1,1],[0,1,0,0,0],[1,0,1,1,0],[0,1,0,1,0]]] },
    ex1: { name: ["Không đảo nào đạt", "No island qualifies"], input: [[[1,1,1],[1,0,1],[1,1,1]], [[1,1,1],[1,1,1],[1,1,1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 5), f = (p) => arr(m, () => arr(n, () => (r(0, 9) < p ? 1 : 0))); return [f(7), f(5)];
  },
  code: [
    ["với mỗi ô đất chưa tô của lưới 2:", "for each unflooded land cell of grid 2:"],
    ["    đạt = đúng", "    inside = true"],
    ["    loang hết hòn đảo chứa ô đó:", "    flood its whole island:"],
    ["        ô là nước ở lưới 1:     đạt = sai          (vẫn loang tiếp)", "        a cell is water in grid 1:     inside = false          (keep flooding)"],
    ["    đạt:     đếm + 1", "    inside:     count + 1"],
    ["trả về đếm", "return count"],
  ],

  record([A, B0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = B0.length, n = B0[0].length, run = (stop) => { const B = B0.map((R) => R.slice()), I = []; let c = 0; for (let r = 0; r < m; r++) for (let q = 0; q < n; q++) { if (!B[r][q]) continue; let ok = true; const S = [[r, q]], C = []; B[r][q] = 0; while (S.length) { const [i, j] = S.pop(); C.push([i, j]); if (!A[i][j]) { ok = false; if (stop) { S.forEach(([x, z]) => { B[x][z] = 1; }); break; } } for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < m && z < n && B[x][z]) { B[x][z] = 0; S.push([x, z]); } } } if (ok) c++; I.push({ C, ok }); } return { c, I }; }; const R0 = run(false), answer = R0.c, bad = run(true), I = R0.I, sm = m <= 6 && n <= 6, ID = B0.map((R) => R.map(() => -1)); I.forEach((o, k) => o.C.forEach(([i, j]) => { ID[i][j] = k; })); const xt = bad.I.find((o) => o.ok && !I[ID[o.C[0][0]][o.C[0][1]]].ok); let cn = 0;
    push(0, ["Đảo của lưới 2 nằm trọn trong lưới 1", "Islands of grid 2 fully inside grid 1"], ["Đảo là nhóm ô đất liền nhau theo 4 hướng. Đếm các đảo của <b>lưới 2</b> mà mọi ô cũng là đất ở <b>lưới 1</b>.", "An island is a group of land cells joined in 4 directions. Count the islands of <b>grid 2</b> whose every cell is also land in <b>grid 1</b>."], { k: 0 });
    push(0, [`Có ${num(answer)} đảo`, `${numE(answer)} island${es(answer)}`], [`Lưới 2 có tất cả ${num(I.length)} đảo.`, `Grid 2 has ${numE(I.length)} island${es(I.length)} in all.`], { k: I.length });
    push(1, ["Gặp ô xấu thì bỏ dở?", "Give up at a bad cell?"], xt && bad.c > answer ? [`Đếm ra <b>${num(bad.c)}</b>, sai: phần còn lại của đảo chưa được tô nên <b>bị đếm như một đảo mới</b>.`, `That counts <b>${numE(bad.c)}</b>, which is wrong: the rest of the island stays unflooded and is <b>counted as a new one</b>.`] : ["Nếu dừng giữa chừng, phần còn lại của đảo chưa được tô có thể <b>bị đếm như một đảo mới</b>.", "Stopping halfway leaves the rest unflooded, and it may be <b>counted as a new island</b>."], { k: 0, xt: xt && bad.c > answer && sm ? xt.C : null });
    push(2, ["Không cần tìm đảo ở lưới 1", "No need to find islands in grid 1"], ["Đảo ở lưới 2 liền nhau, nên nếu mọi ô đều là đất ở lưới 1 thì chúng <b>tự thuộc cùng một đảo</b>.", "An island of grid 2 is connected, so if all its cells are land in grid 1 they <b>share one island</b> there."], { k: 0, lines: [0, 1] });
    if (sm) I.forEach((o, k) => { if (o.ok) cn++; const w = o.C.filter(([i, j]) => !A[i][j]).length; push(2, o.ok ? [`Đảo ${k + 1}: đạt`, `Island ${k + 1}: inside`] : [`Đảo ${k + 1}: không đạt`, `Island ${k + 1}: not inside`], o.ok ? [`Cả ${o.C.length} ô đều là đất ở lưới 1.`, `All ${o.C.length} cell${es(o.C.length)} ${o.C.length === 1 ? "is" : "are"} land in grid 1.`] : [`Có ${w} ô rơi vào nước ở lưới 1. Vẫn <b>loang hết đảo</b> rồi mới bỏ.`, `${w} cell${es(w)} ${w === 1 ? "falls" : "fall"} in water in grid 1. <b>Finish flooding</b> before dropping it.`], { k: k + 1, now: k, cn, lines: o.ok ? [2, 4] : [2, 3] }); }); else push(2, ["Loang từng đảo", "Flood island by island"], ["Mỗi ô được tô một lần.", "Every cell is flooded once."], { k: I.length, lines: [2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đảo nằm trọn.`, `<b>${numE(answer)}</b> island${es(answer)} lie${answer === 1 ? "s" : ""} fully inside.`], ["Mỗi ô được tô nhiều nhất một lần: <b>O(m · n)</b>.", "Each cell is flooded at most once: <b>O(m · n)</b>."], ["Loang thì <b>loang cho hết</b> rồi mới kết luận, đừng dừng giữa chừng.", "When flooding, <b>finish the whole region</b> before judging it."], { k: I.length, lines: [5] });
    return { answer, steps, A: sm ? A : [], B: sm ? B0 : [], ID: sm ? ID : [], ok: I.map((o) => o.ok), m, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, ID, ok, m, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grids too large to draw)"]); else { const u = Math.min(34, (W - 32) / (2 * n), 200 / m), y0 = y + 26, xs = [W / 2 - 11 - n * u, W / 2 + 11], xt = new Set((st.xt || []).map((p) => p.join())); [["lưới 1", "grid 1"], ["lưới 2", "grid 2"]].forEach((t, q) => g.text("t" + q, xs[q] + (n * u) / 2, y + 12, t, { size: 14, bold: true, c: "soft" })); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const k = ID[i][j], seen = k >= 0 && k < st.k, now = st.now === k && k >= 0, x = xt.has(i + "," + j), Y = y0 + (i + 0.5) * u, X = xs[0] + (j + 0.5) * u, X2 = xs[1] + (j + 0.5) * u, c = x ? "g3" : seen ? (ok[k] ? "g2" : "red") : "g0"; const hit = (now || x) && B[i][j]; g.box(`a${i}_${j}`, X, Y, u - 3, u - 3, { t: hit ? (A[i][j] ? "✓" : "✗") : "", size: Math.min(15, u - 9), bold: true, r: 4, c: hit ? (A[i][j] ? "g2" : "red") : A[i][j] ? "g4" : "line", fill: hit || A[i][j] ? "tint" : "pane", on: hit }); g.box(`b${i}_${j}`, X2, Y, u - 3, u - 3, { t: B[i][j] && seen && !st.xt ? String(k + 1) : "", size: Math.min(15, u - 9), bold: true, r: 4, c: B[i][j] ? c : "line", fill: B[i][j] ? "tint" : "pane", on: now || x }); } y = y0 + m * u + 10; if (st.cn != null) chips("c", [[`đếm: ${st.cn}`, `count: ${st.cn}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
