const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1302, Deepest Leaves Sum. Go level by level and start the sum afresh on every level. When there is no next level, the sum just made belongs to the deepest one. Viewers play, pause, step or scrub, switch language, change speed and try random small trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 1, null, 5, 3, null, null, 6, null, null, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, null, 6, 7, null, null, null, null, 8]] },
    ex1: { name: ["Chỉ có gốc", "Only the root"], input: [[42]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 11), out = [r(1, 9)]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 2) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(r(1, 9)); k++; open++; } } } return [out];
  },
  code: [
    ["tầng = [gốc]", "level = [root]"],
    ["lặp khi tầng còn nút:", "while the level has nodes:"],
    ["    tổng = cộng các nút của tầng này          (ghi đè, không cộng dồn)", "    sum = add this level's nodes          (overwrite, do not accumulate)"],
    ["    tầng = tất cả con của chúng", "    level = all their children"],
    ["trả về tổng", "return sum"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, lvs = Array.from({ length: D }, (_, d) => N.map((t, i) => i).filter((i) => N[i].d === d)), sm = n <= 13 && D <= 6, sum = lvs.map((x) => x.reduce((a, i) => a + N[i].v, 0)), answer = sum[D - 1], lf = N.map((t, i) => i).filter((i) => N[i].l < 0 && N[i].r < 0), lsum = lf.reduce((a, i) => a + N[i].v, 0), sh = lf.filter((i) => N[i].d < D - 1);
    push(0, ["Cộng các nút ở tầng sâu nhất", "Add the nodes on the deepest level"], ["Tầng sâu nhất là tầng <b>xa gốc nhất</b>. Chỉ cộng các nút của tầng đó.", "The deepest level is the one <b>farthest from the root</b>. Only its nodes count."], {});
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], [sm ? `Tầng ${D}: ${lvs[D - 1].map((i) => N[i].v).join(" + ")} = ${answer}.` : `Tầng ${num(D)}.`, sm ? `Level ${D}: ${lvs[D - 1].map((i) => N[i].v).join(" + ")} = ${answer}.` : `Level ${numE(D)}.`], { hi: lvs[D - 1] });
    push(1, ["Cộng hết các lá?", "Add all the leaves?"], sh.length ? [`Ra ${num(lsum)}, <b>sai</b>. ${sm ? `Lá ${sh.map((i) => N[i].v).join(", ")}` : "Có lá"} nằm ở tầng <b>nông hơn</b>.`, `That gives ${numE(lsum)}, <b>wrong</b>. ${sm ? `Leaf ${sh.map((i) => N[i].v).join(", ")}` : "Some leaves"} sit${sm && sh.length === 1 ? "s" : ""} on a <b>higher level</b>.`] : ["Lần này thì đúng, nhưng lá có thể nằm ở tầng <b>nông hơn</b>.", "It works here, but a leaf may sit on a <b>higher level</b>."], { bd: sh, hi: lvs[D - 1] });
    push(2, ["Đi từng tầng, tổng tính lại từ đầu", "Level by level, a fresh sum each time"], ["Không cần biết trước cây sâu bao nhiêu. Cứ <b>ghi đè</b> tổng ở mỗi tầng; hết tầng thì số còn lại là đáp án.", "No need to know the depth in advance. <b>Overwrite</b> the sum on each level; when levels run out, what remains is the answer."], { lines: [0] });
    if (sm) lvs.forEach((x, d) => push(2, [`Tầng ${d + 1}: tổng ${sum[d]}`, `Level ${d + 1}: sum ${sum[d]}`], d === D - 1 ? ["Không còn con nào bên dưới: đây là <b>tầng cuối</b>.", "No children below: this is the <b>last level</b>."] : [`${x.map((i) => N[i].v).join(" + ")}${x.length > 1 ? ` = ${sum[d]}` : ""}. Còn tầng dưới nên tổng này sẽ bị thay.`, `${x.map((i) => N[i].v).join(" + ")}${x.length > 1 ? ` = ${sum[d]}` : ""}. There is a level below, so this sum will be replaced.`], { hi: x, d, s: sum[d], la: d === D - 1 ? 1 : 0, lines: [2, 3] })); else push(2, ["Lần lượt từng tầng", "One level after another"], ["Mỗi nút cộng một lần.", "Each node is added once."], { lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi nút một lần: <b>O(n)</b>.", "Each node once: <b>O(n)</b>."], ["Hỏi về \"tầng\"? Nghĩ ngay tới <b>duyệt theo tầng</b> (BFS).", "A question about levels? Think of <b>level-order traversal</b> (BFS)."], { hi: lvs[D - 1], lines: [4] });
    return { answer, steps, N: sm ? N : [], rk, n, D, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, rk, n, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 28) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(11, Math.min(16, cw / 2 - 1)), y0 = y + r + 5, Y = (d) => y0 + d * 50, hi = new Set(st.hi || []), bd = new Set(st.bd || []); if (st.d != null) g.box("lv", W / 2, Y(st.d), Math.min(W - 6, n * cw + 14), 2 * r + 9, { t: "", r: 10, c: st.la ? "g2" : "g0", fill: "pane", layer: 0 }); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: "soft", w: 2 }); }); N.forEach((t, i) => { const h = hi.has(i), old = st.d != null && t.d < st.d; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: t.v > 99 ? 12 : Math.min(16, r + 2), bold: true, r, c: bd.has(i) ? "red" : h ? (st.d != null && !st.la ? "g1" : "g2") : old ? "line" : "g0", fill: old && !h ? "pane" : "tint", on: h || bd.has(i) }); }); y = Y(D - 1) + r + 12; if (st.s != null) chips("s", [g.t(["tổng tầng này: ", "this level: "]) + st.s], () => (st.la ? "g2" : "g1"), { size: 15, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
