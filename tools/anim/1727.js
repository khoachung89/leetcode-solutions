const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1727, Largest Submatrix With Rearrangements. Fix the bottom row of the rectangle. Each column then counts only by how many ones stand on top of each other there, and since columns move freely, put the tallest side by side. Viewers play, pause, step or scrub, switch language, change speed and try random small 0/1 tables.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 1, 0, 1], [1, 1, 1, 0, 1], [0, 1, 1, 0, 1], [1, 0, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 1], [1, 1, 1], [1, 0, 1]]] },
    ex1: { name: ["Chỉ một hàng", "A single row"], input: [[[1, 0, 1, 0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(r(1, 5), () => arr(n, () => (r(0, 9) < 6 ? 1 : 0)))];
  },
  code: [
    ["cao[c] = 0 với mọi cột", "height[c] = 0 for every column"],
    ["với mỗi hàng     (làm đáy của hình):", "for each row     (as the bottom of the rectangle):"],
    ["    ô là 1:     cao[c] + 1,     ô là 0:     cao[c] = 0", "    cell is 1:     height[c] + 1,     cell is 0:     height[c] = 0"],
    ["    xếp các cột cao nhất đứng trước", "    put the tallest columns first"],
    ["    lớn nhất = max(cao thứ k × k)     với k = 1, 2, …", "    best = max(k-th height × k)     for k = 1, 2, …"],
    ["trả về lớn nhất", "return best"],
  ],

  record([Z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Z.length, n = Z[0].length, H = Array(n).fill(0), sm = m <= 6 && n <= 7, T = []; let answer = 0, win = null; for (let i = 0; i < m; i++) { for (let c = 0; c < n; c++) H[c] = Z[i][c] ? H[c] + 1 : 0; const O = H.map((_, c) => c).sort((a, b) => H[b] - H[a] || a - b); let b = 0, bk = 0; O.forEach((c, k) => { const v = H[c] * (k + 1); if (v > b) { b = v; bk = k + 1; } }); const up = b > answer; if (up) answer = b; const e = { i, h: H.slice(), o: O.slice(), b, bk, bh: bk ? H[O[bk - 1]] : 0, up, best: answer }; if (up) win = e; if (sm) T.push(e); } let fx = 0; if (sm) for (let a = 0; a < m; a++) for (let c = 0; c < n; c++) for (let b = a; b < m; b++) for (let d = c; d < n; d++) { let ok = true; for (let i = a; i <= b && ok; i++) for (let j = c; j <= d; j++) if (!Z[i][j]) { ok = false; break; } if (ok) fx = Math.max(fx, (b - a + 1) * (d - c + 1)); } const id = Array.from({ length: n }, (_, c) => c), W0 = win ? { o: win.o, rc: [win.i, win.bh, win.bk] } : { o: id };
    push(0, ["Đổi chỗ các cột tùy ý", "Rearrange the columns freely"], ["Được xếp lại <b>thứ tự các cột</b>. Hình chữ nhật toàn số 1 lớn nhất có diện tích bao nhiêu?", "The <b>order of columns</b> may be changed. How large is the biggest rectangle of all ones?"], { o: id });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], win ? [`Cao ${num(win.bh)}, rộng ${num(win.bk)}.`, `${numE(win.bh)} high and ${numE(win.bk)} wide.`] : ["Không có số 1 nào.", "There are no ones."], sm ? W0 : {});
    push(1, ["Giữ nguyên thứ tự cột?", "Keep the columns in place?"], sm && fx < answer ? [`Không đổi chỗ thì chỉ được <b>${num(fx)}</b>. Còn thử mọi thứ tự thì có <b>n!</b> cách.`, `Without moving we get only <b>${numE(fx)}</b>. Trying every order means <b>n!</b> ways.`] : ["Thử mọi thứ tự cột thì có <b>n!</b> cách, quá nhiều.", "Trying every column order means <b>n!</b> ways, far too many."], { o: id });
    push(2, ["Chọn hàng đáy, đếm chiều cao cột", "Fix the bottom row, count heights"], ["Đổi cột không làm đổi <b>số các số 1 chồng liền nhau</b> tính từ đáy lên. Cột tự do nên cứ <b>xếp cột cao đứng cạnh nhau</b>.", "Moving columns keeps <b>how many ones are stacked</b> up from the bottom. As columns are free, <b>put the tall ones together</b>."], { o: id, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Đáy ở hàng ${t.i}: ${t.bh} × ${t.bk} = ${t.b}`, `Bottom row ${t.i}: ${t.bh} × ${t.bk} = ${t.b}`], [`Chiều cao xếp giảm dần: ${t.o.map((c) => t.h[c]).join(", ")}. ${t.up ? "<b>Tốt hơn trước</b>." : "Không hơn."}`, `Heights in decreasing order: ${t.o.map((c) => t.h[c]).join(", ")}. ${t.up ? "<b>Better than before</b>." : "No improvement."}`], { o: t.o, i: t.i, h: t.h, rc: [t.i, t.bh, t.bk], best: t.best, up: t.up, lines: [1, 2, 3, 4] })); else push(2, ["Lần lượt mỗi hàng làm đáy", "Each row as the bottom in turn"], ["Cập nhật chiều cao rồi sắp xếp.", "Update the heights, then sort."], { lines: [1, 2, 3, 4] });
    end([`Diện tích lớn nhất là <b>${num(answer)}</b>.`, `The largest area is <b>${numE(answer)}</b>.`], ["Mỗi hàng sắp xếp một lần: <b>O(m · n log n)</b>.", "One sort per row: <b>O(m · n log n)</b>."], ["Được <b>tự do đổi chỗ</b>? Thường nghĩa là chỉ cần <b>sắp xếp</b>.", "<b>Free to reorder</b>? That usually means <b>sorting</b> is enough."], sm ? { ...W0, lines: [5] } : { lines: [5] });
    return { answer, steps, Z: sm ? Z : [], m, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { Z, m, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const u = Math.min(46, (W - 20) / n), h = Math.min(36, 190 / m), X = (k) => W / 2 + (k - (n - 1) / 2) * u, y0 = y + 6, Yr = (i) => y0 + (i + 0.5) * h; const pos = []; st.o.forEach((c, k) => { pos[c] = k; }); Z.forEach((q, i) => q.forEach((v, c) => { const k = pos[c], [bi, bh, bk] = st.rc || [-1, 0, 0], inr = i <= bi && i > bi - bh && k < bk, stack = st.h && i <= st.i && i > st.i - st.h[c], late = st.i != null && i > st.i; g.box(`c${i}_${c}`, X(k), Yr(i), u - 4, h - 4, { t: String(v), size: Math.min(17, h * 0.5), bold: v === 1, r: 5, c: inr ? "g2" : stack ? "g1" : v ? "g0" : "line", fill: inr ? "solid" : v ? "tint" : "pane", dim: late }); })); y = y0 + m * h + 4; if (st.h) { st.o.forEach((c, k) => g.text("h" + c, X(k), y + 9, String(st.h[c]), { size: 15, bold: true, c: k < st.rc[2] ? "g2" : "soft" })); y += 24; chips("b", [[`lớn nhất: ${st.best}`, `best: ${st.best}`]], () => (st.up ? "g2#" : "g2"), { size: 14, h: 27 }); } else y += 6; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
