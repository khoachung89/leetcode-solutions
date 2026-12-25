const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2661, First Completely Painted Row or Column. Look up once where each number sits. Every paint raises one row counter and one column counter; the first counter to reach full gives the answer. Viewers play, pause, step or scrub, switch language, change speed and try random a small grid and a random painting order.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 10, 3, 8, 1, 12, 7, 6, 2, 4, 11, 9], [[3, 2, 5, 9], [1, 10, 6, 11], [8, 7, 12, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 8, 7, 4, 1, 3, 5, 6, 9], [[3, 2, 5], [1, 4, 6], [8, 7, 9]]] },
    ex1: { name: ["Chỉ có một cột", "One column only"], input: [[3, 1, 2], [[1], [2], [3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 5), sh = () => { const a = arr(m * n, () => 0).map((_, i) => i + 1); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }, z = sh(); return [sh(), arr(m, () => 0).map((_, i) => z.slice(i * n, i * n + n))];
  },
  code: [
    ["chỗ[v] = (hàng, cột) của số v trong bảng", "place[v] = (row, column) of the number v in the grid"],
    ["với i từ 0:   v = thứ tự[i]", "for i from 0:   v = order[i]"],
    ["    (h, c) = chỗ[v]", "    (r, c) = place[v]"],
    ["    đếm hàng h += 1,     đếm cột c += 1", "    count row r += 1,     count column c += 1"],
    ["    hàng h đủ n ô hoặc cột c đủ m ô:   trả về i", "    row r has n cells or column c has m cells:   return i"],
  ],

  record([Q, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, at = [], R = Array(m).fill(0), C = Array(n).fill(0), sm = m <= 5 && n <= 6, L = []; A.forEach((q, i) => q.forEach((v, j) => { at[v] = [i, j]; })); let answer = -1, full = null; for (let i = 0; i < Q.length; i++) { const [a, b] = at[Q[i]]; R[a]++; C[b]++; const fr = R[a] === n, fc = C[b] === m; if (sm) L.push({ i, a, b, R: [...R], C: [...C], fr, fc, ok: fr || fc }); if (fr || fc) { answer = i; full = fr ? ["r", a] : ["c", b]; break; } }
    const fin = sm ? L[L.length - 1] : {}, wh = full[0] === "r" ? [`hàng ${full[1]}`, `row ${full[1]}`] : [`cột ${full[1]}`, `column ${full[1]}`];
    push(0, ["Khi nào kín một hàng hoặc cột?", "When is a row or column full?"], ["Tô các ô theo <b>thứ tự số</b> đã cho. Tìm lần tô đầu tiên làm kín một hàng hay một cột.", "Paint cells in the <b>given order of numbers</b>. Find the first paint that fills a row or a column."], {});
    push(0, [`Ở vị trí ${num(answer)} của thứ tự`, `At position ${numE(answer)} of the order`], [`Tô số ${num(Q[answer])} thì <b>${wh[0]}</b> kín (vị trí đếm từ 0).`, `Painting ${numE(Q[answer])} fills <b>${wh[1]}</b> (positions start at 0).`], sm ? { ...fin } : {});
    push(1, ["Mỗi lần tô, tìm rồi soát?", "Search and scan each time?"], ["Tìm ô chứa số đó rồi xem lại cả hàng, cả cột: tốn <b>O((m · n)²)</b>.", "Finding the cell, then rescanning its row and column, costs <b>O((m · n)²)</b>."], {});
    push(2, ["Ghi sẵn chỗ của từng số", "Note where each number is"], ["Rồi đếm số ô đã tô ở <b>mỗi hàng, mỗi cột</b>. Mỗi lần tô chỉ tăng hai bộ đếm.", "Then count painted cells in <b>each row and column</b>. A paint raises just two counters."], sm ? { i: -1, R: R.map(() => 0), C: C.map(() => 0), lines: [0] } : { lines: [0] });
    L.forEach((l) => push(2, l.ok ? [`Tô ${Q[l.i]}: ${wh[0]} đã kín!`, `Paint ${Q[l.i]}: ${wh[1]} is full!`] : [`Tô ${Q[l.i]}: hàng ${l.a}, cột ${l.b}`, `Paint ${Q[l.i]}: row ${l.a}, column ${l.b}`], [`Hàng ${l.a} có <b>${l.R[l.a]}/${n}</b>, cột ${l.b} có <b>${l.C[l.b]}/${m}</b>.`, `Row ${l.a} has <b>${l.R[l.a]}/${n}</b>, column ${l.b} has <b>${l.C[l.b]}/${m}</b>.`], { ...l, lines: l.ok ? [1, 2, 3, 4] : [1, 2, 3] })); if (!L.length) push(2, ["Tô và đếm", "Paint and count"], ["Dừng ở bộ đếm đầu tiên đầy.", "Stop at the first full counter."], { lines: [1, 2, 3, 4] });
    end([`Vị trí đầu tiên: <b>${num(answer)}</b>.`, `The first position: <b>${numE(answer)}</b>.`], ["Đọc bảng một lần, tô mỗi ô một lần: <b>O(m · n)</b>.", "Read the grid once, paint each cell once: <b>O(m · n)</b>."], ["Hỏi mãi \"số này ở đâu\"? Lập <b>bảng tra ngược</b> một lần.", "Always asking \"where is this number\"? Build a <b>reverse lookup</b> once."], { ...fin, lines: [4] });
    return { answer, steps, Q, A, sm, m, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { Q, A, sm, m, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const pos = {}; Q.forEach((v, i) => { pos[v] = i; }); const i0 = st.i == null ? -1 : st.i, rows = A.map((q, i) => [...q, st.R ? `${st.R[i]}/${n}` : ""]); rows.push([...A[0].map((_, j) => (st.C ? `${st.C[j]}/${m}` : "")), null]); const C = table("t", rows, (v, i, j) => { if (i === m || j === n) { const c = i === m ? st.C && st.C[j] : st.R && st.R[i], full = c === (i === m ? m : n); return v === "" ? "~" : full ? "g2#" : (i === m ? j === st.b : i === st.a) ? "g1" : ""; } const on = pos[v] <= i0; return !on ? "" : pos[v] === i0 ? "g1!" : (st.fr && i === st.a) || (st.fc && j === st.b) ? "g2!" : "g0"; }, { max: 46, h: 32, size: 14 }); note("n", ["ô ngoài cùng: số ô đã tô của hàng, cột", "outer cells: painted count of the row, column"], { size: 12.5 }); chips("q", Q, (_, i) => (i === i0 ? "g1!" : i < i0 ? "g0" : "-"), { size: 12.5, h: 24, min: 24 }); }
    if (st.done) ans([`vị trí ${out}`, `position ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
