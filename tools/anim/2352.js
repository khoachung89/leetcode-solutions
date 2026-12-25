const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2352, Equal Row and Column Pairs. Turn every row into one key and count how often each key appears. Then read each column from top to bottom, look its key up, and add that count. Viewers play, pause, step or scrub, switch language, change speed and try random small square grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4, 1, 2], [4, 3, 4, 6], [1, 4, 1, 2], [2, 6, 8, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 2, 1], [1, 7, 6], [2, 7, 7]]] },
    ex1: { name: ["Ghép số không có dấu cách", "Joining without a separator"], input: [[[11, 1], [1, 11]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 4), k = r(2, 3), q = arr(n, () => arr(n, () => r(1, k))); if (n > 1 && r(0, 1)) for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) q[i][j] = q[j][i]; return [q];
  },
  code: [
    ["đếm = bảng rỗng", "count = empty table"],
    ["với mỗi hàng:     đếm[các số của hàng] += 1", "for each row:     count[numbers of the row] += 1"],
    ["cặp = 0", "pairs = 0"],
    ["với mỗi cột, đọc từ trên xuống:     cặp += đếm[các số của cột]          (không có thì 0)", "for each column, read top to bottom:     pairs += count[numbers of the column]          (0 if missing)"],
    ["trả về cặp", "return pairs"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, key = (a) => a.join(","), C = new Map(), RT = [], CT = [], sm = n <= 6; G.forEach((q, i) => { const k = key(q); C.set(k, (C.get(k) || 0) + 1); if (sm) RT.push({ i, k, D: [...C] }); }); let t = 0; const hit = []; for (let j = 0; j < n; j++) { const k = key(G.map((q) => q[j])), c = C.get(k) || 0; t += c; hit.push(c); if (sm) CT.push({ j, k, c, t, rows: G.map((q, i) => (key(q) === k ? i : -1)).filter((i) => i >= 0) }); } const answer = t, fj = hit.findIndex((c) => c > 0), sp = (k) => k.replaceAll(",", " ");
    push(0, ["Hàng nào giống hệt cột nào?", "Which rows equal which columns?"], ["Hàng đọc từ trái sang phải, cột đọc từ trên xuống. Đếm số <b>cặp giống hệt nhau</b>.", "Read rows left to right and columns top to bottom. Count the pairs that are <b>exactly equal</b>."], {});
    push(0, [`Có ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], fj >= 0 && sm ? [`Ví dụ cột ${fj} giống hàng ${CT[fj].rows.join(" và ")}: <b>${sp(CT[fj].k)}</b>.`, `For example column ${fj} equals row ${CT[fj].rows.join(" and ")}: <b>${sp(CT[fj].k)}</b>.`] : ["Hai hàng giống nhau thì tính thành hai cặp.", "Two equal rows make two pairs."], fj >= 0 && sm ? { j: fj, rows: CT[fj].rows } : {});
    push(1, ["So từng hàng với từng cột?", "Compare each row with each column?"], [`Có ${num(n * n)} cặp, mỗi cặp so ${num(n)} số: <b>${num(n ** 3)}</b> phép. Hàng giống nhau cũng bị so đi so lại.`, `${numE(n * n)} pair${es(n * n)} of ${numE(n)} number${es(n)}: <b>${numE(n ** 3)}</b> checks. Equal rows are compared again and again.`], {});
    push(2, ["Mỗi hàng thành một khoá", "Each row becomes a key"], ["Đếm xem mỗi khoá xuất hiện <b>mấy lần</b>. Phải có dấu cách giữa các số, để 1 11 khác 11 1.", "Count <b>how often</b> each key appears. Keep a gap between numbers so that 1 11 differs from 11 1."], { D: [], lines: [0] });
    if (sm) { RT.forEach((q) => push(2, [`Hàng ${q.i}: ${sp(q.k)}`, `Row ${q.i}: ${sp(q.k)}`], q.D.find((d) => d[0] === q.k)[1] > 1 ? ["Khoá này đã có, tăng số đếm.", "This key is known, so its count goes up."] : ["Khoá mới.", "A new key."], { D: q.D, r: q.i, hk: q.k, lines: [1] })); const D = [...C]; CT.forEach((q) => push(2, [`Cột ${q.j}: ${sp(q.k)}`, `Column ${q.j}: ${sp(q.k)}`], q.c ? [`Có <b>${q.c}</b> hàng giống hệt. Tổng: <b>${q.t}</b>.`, `<b>${q.c}</b> equal row${es(q.c)}. Total: <b>${q.t}</b>.`] : [`Không có hàng nào như vậy. Tổng vẫn ${q.t}.`, `No such row. The total stays ${q.t}.`], { D, j: q.j, rows: q.rows, hk: q.c ? q.k : null, t: q.t, lines: [2, 3] })); }
    else push(2, ["Tra từng cột trong bảng", "Look up every column"], ["Mỗi cột cộng thêm số hàng có cùng khoá.", "Each column adds the number of rows with its key."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cặp giống nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> equal pair${es(answer)}.`], ["Đọc mỗi ô hai lần: <b>O(n²)</b>.", "Every cell is read twice: <b>O(n²)</b>."], ["Hỏi có bao nhiêu cái <b>giống X</b>? Biến thành khoá rồi tra bảng đếm.", "How many are <b>equal to X</b>? Make a key and look it up."], { D: sm ? [...C] : [], lines: [4] });
    return { answer, steps, G: sm ? G : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { G, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const T = table("g", G, (v, i, j) => { const c = st.j === j, q = st.r === i || (st.rows && st.rows.includes(i)); return c && q ? "g3!" : c ? "g1!" : q ? "g2!" : ""; }, { top: G.map((_, j) => String(j)), side: G.map((_, i) => String(i)), sw: 22, max: 44, h: 32 }); y += 4; if (st.D) { note("l", ["khoá của hàng × số lần", "row key × count"], { size: 13, c: "soft" }); if (st.D.length) chips("d", st.D.map(([k, c]) => `${k.replaceAll(",", " ")}  ×${c}`), (_, i) => (st.hk === st.D[i][0] ? "g2!" : "g0"), { size: 13.5, h: 26 }); else chips("d", [["trống", "empty"]], () => "-", { size: 13.5, h: 26 }); } if (st.t != null) chips("t", [[`cặp: ${st.t}`, `pairs: ${st.t}`]], () => "g4", { size: 13.5, h: 26 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
