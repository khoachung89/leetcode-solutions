const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3933, Largest Local Values in a Matrix II. A square without its four corners is just two overlapping rectangles, and a 2D prefix table of larger cells tells at once whether anything bigger is inside. Viewers play, pause, step or scrub, switch language, change speed and try random grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 1, 0, 0, 0], [0, 2, 0, 0, 3, 0], [0, 0, 0, 0, 0, 0], [1, 0, 1, 0, 0, 0], [0, 0, 2, 0, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [3, 4]]] },
    ex1: { name: ["Bốn góc không tính", "Corners do not count"], input: [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5), m = r(1, 6); return [arr(n, () => arr(m, () => (r(0, 2) ? 0 : r(1, 4))))];
  },
  code: [
    ["gom các ô khác 0 theo giá trị x", "group the nonzero cells by value x"],
    ["với mỗi giá trị x:", "for each value x:"],
    ["    dựng tổng tiền tố 2D của các ô > x", "    build a 2D prefix table of the cells > x"],
    ["    với mỗi ô (r, c) có giá trị x:", "    for each cell (r, c) holding x:"],
    ["        hình cao:   hàng r ± x,  cột c ± (x − 1)", "        tall box:   rows r ± x,  columns c ± (x − 1)"],
    ["        hình rộng:   hàng r ± (x − 1),  cột c ± x", "        wide box:   rows r ± (x − 1),  columns c ± x"],
    ["        nếu cả hai có 0 ô lớn hơn:   đếm += 1", "        if both hold 0 larger cells:   count += 1"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = A[0].length, inR = (r0, c0, x, i, j) => Math.abs(i - r0) <= x && Math.abs(j - c0) <= x && !(Math.abs(i - r0) === x && Math.abs(j - c0) === x), L = []; let cnt = 0; A.forEach((q, i) => q.forEach((x, j) => { if (!x) return; const big = [], corner = []; for (let a = Math.max(0, i - x); a <= Math.min(n - 1, i + x); a++) for (let b = Math.max(0, j - x); b <= Math.min(m - 1, j + x); b++) if (A[a][b] > x) (inR(i, j, x, a, b) ? big : corner).push([a, b]); L.push({ i, j, x, big, corner, ok: !big.length }); })); L.sort((a, b) => a.x - b.x); L.forEach((l) => { if (l.ok) cnt++; l.c = cnt; });
    const answer = cnt, ex = L.find((l) => l.corner.length && l.ok), eg = ex || L[0], X = [...new Set(L.map((l) => l.x))], bad = L.find((l) => !l.ok);
    push(0, ["Giá trị cũng là tầm nhìn", "The value is also the reach"], [eg ? `Ô mang số ${eg.x} nhìn xa <b>${eg.x}</b> hàng và <b>${eg.x}</b> cột về mọi phía, trừ đúng bốn góc.` : "Ô mang số x nhìn xa x hàng và x cột, trừ bốn góc. Ở đây toàn số 0.", eg ? `A cell holding ${eg.x} looks <b>${eg.x}</b> row${es(eg.x)} and <b>${eg.x}</b> column${es(eg.x)} every way, except the four exact corners.` : "A cell holding x looks x rows and columns every way, except the corners. Here all are 0."], eg ? { at: [eg.i, eg.j, eg.x] } : {});
    push(0, ["Đếm các ô không thấy ai lớn hơn", "Count cells that see nothing larger"], [`Có <b>${answer}</b> ô như vậy${bad ? `. Ô ${bad.x} ở hàng ${bad.i}, cột ${bad.j} thì thấy số lớn hơn` : ""}.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b>${bad ? `. The ${bad.x} at row ${bad.i}, column ${bad.j} does see a larger one` : ""}.`], { ok: L.length });
    push(1, ["Xét cả hình vuông?", "Look at the whole square?"], ex ? [`Ô ${ex.x} ở hàng ${ex.i}, cột ${ex.j} có số lớn hơn ở <b>đúng góc</b>, nhưng góc không tính. Nó vẫn được đếm.`, `The ${ex.x} at row ${ex.i}, column ${ex.j} has a larger number at <b>an exact corner</b>, which does not count. It still qualifies.`] : ["<b>Bốn góc không tính</b>. Quên điều này thì sẽ loại nhầm ô.", "<b>The four corners do not count</b>. Forgetting this rejects cells by mistake."], ex ? { at: [ex.i, ex.j, ex.x] } : {});
    push(1, ["Mỗi ô nhìn hết vùng của nó?", "Scan the area of every cell?"], ["40.000 ô, mỗi vùng tới 160.000 ô: <b>hơn 6 tỉ</b> bước.", "40,000 cells with areas of up to 160,000: <b>over 6 billion</b> steps."], {});
    push(2, ["Bỏ bốn góc: hai hình chữ nhật chồng nhau", "No corners: two overlapping rectangles"], ["Một hình <b>cao</b> bớt một cột mỗi bên, một hình <b>rộng</b> bớt một hàng mỗi bên. Hợp lại đúng là vùng cần xét.", "A <b>tall</b> box missing a column on each side and a <b>wide</b> box missing a row. Together they are exactly the area."], eg ? { at: [eg.i, eg.j, eg.x], two: true, lines: [4, 5] } : { lines: [4, 5] });
    push(2, ["Đếm ô lớn hơn bằng tổng tiền tố", "Count larger cells with prefix sums"], X.length ? [`Mỗi giá trị khác nhau (${X.join(", ")}) dựng một bảng. Sau đó mỗi hình chữ nhật <b>hỏi một lần là biết</b>.`, `One table for each different value (${X.join(", ")}). Then each rectangle needs <b>a single look-up</b>.`] : ["Không có ô khác 0 nào, nên không phải dựng bảng nào.", "There are no nonzero cells, so no table is needed."], { lines: [0, 1, 2] });
    L.slice(0, 9).forEach((l, k) => push(2, [`Số ${l.x} ở (${l.i}, ${l.j}): ${l.ok ? "được đếm" : "bị loại"}`, `The ${l.x} at (${l.i}, ${l.j}): ${l.ok ? "counts" : "rejected"}`], l.ok ? [`Trong vùng có <b>0</b> ô lớn hơn ${l.x}${l.corner.length ? ", ô lớn hơn nằm đúng ở góc nên bỏ qua" : ""}. Đã đếm ${l.c}.`, `<b>0</b> cells above ${l.x} in the area${l.corner.length ? "; a larger one sits on a corner and is ignored" : ""}. Counted ${l.c}.`] : [`Trong vùng có <b>${l.big.length}</b> ô lớn hơn ${l.x}. Vẫn là ${l.c}.`, `<b>${l.big.length}</b> cell${es(l.big.length)} above ${l.x} in the area. Still ${l.c}.`], { at: [l.i, l.j, l.x], big: l.big, ok: k, bad: !l.ok, c: l.c, lines: l.ok ? [3, 4, 5, 6] : [3, 4, 5] }));
    end([`Có <b>${answer}</b> ô thỏa mãn.`, `<b>${answer}</b> cell${es(answer)} qualif${answer === 1 ? "ies" : "y"}.`], ["Nhiều nhất 200 bảng × 40.000 ô: <b>8 triệu</b> bước.", "At most 200 tables × 40,000 cells: <b>8 million</b> steps."], ["Đổi \"có ai lớn hơn không?\" thành <b>\"đếm được mấy ô lớn hơn?\"</b> để dùng tổng tiền tố.", "Turn \"is anyone larger?\" into <b>\"how many are larger?\"</b> so prefix sums apply."], { ok: L.length, lines: [7] });
    return { answer, steps, A, n, m, L };
  },

  draw(st, g, { A, n, m, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const t = st.at, N = (q) => Array.from({ length: q }, (_, i) => i), seen = (i, j) => { const k = L.findIndex((l) => l.i === i && l.j === j); return k >= 0 && k < (st.ok || 0) ? L[k] : null; };
    table("g", A.map((q) => q.map((v) => v || "")), (v, i, j) => { if (t) { const a = Math.abs(i - t[0]), b = Math.abs(j - t[1]), x = t[2]; if (!a && !b) return st.bad ? "red!" : "g2!"; if (a === x && b === x) return "~"; if (a <= x && b <= x) { if (st.big && st.big.some(([p, q]) => p === i && q === j)) return "red!"; return st.two ? (a === x ? "g0" : b === x ? "g1" : "g3") : "g0"; } return "-"; } const s = seen(i, j); return s ? (s.ok ? "g2" : "red") : ""; }, { top: N(m), side: N(n), sw: 20, max: 50, h: 40 });
    note("n", st.two ? ["xanh, cam: riêng một hình; tím: cả hai", "blue, orange: one box only; purple: both"] : t ? ["xanh: vùng xét; nét đứt: góc, không tính", "blue: the area; dashed: corners, ignored"] : ["ô trống là số 0", "blank cells are 0"], { size: 13 });
    if (st.c !== undefined) chips("c", [[`đã đếm ${st.c}`, `counted ${st.c}`]], () => (st.bad ? "" : "g2")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
