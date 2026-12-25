const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2527, Find Xor-Beauty of Array. Equal values cancel under XOR. A table that mirrors across its diagonal loses everything off the diagonal. Mirror twice, and only the numbers themselves are left. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 5, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4]] },
    ex1: { name: ["Hai số giống nhau", "Two equal numbers"], input: [[5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(1, 31))];
  },
  code: [
    ["đổi chỗ i và j:   giá trị không đổi,   nên các bộ i ≠ j tự triệt tiêu", "swap i and j:   same value,   so triples with i ≠ j cancel"],
    ["còn lại i = j:   A[i] AND A[k]", "left with i = j:   A[i] AND A[k]"],
    ["đổi chỗ i và k:   giá trị không đổi,   nên i ≠ k cũng triệt tiêu", "swap i and k:   same value,   so i ≠ k cancel too"],
    ["còn lại i = k:   chính là A[i]", "left with i = k:   just A[i]"],
    ["kết quả = 0", "result = 0"],
    ["với mỗi x:   kết quả = kết quả XOR x", "for each x:   result = result XOR x"],
    ["trả về kết quả", "return result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 5 && A.every((v) => v < 1000), answer = A.reduce((a, b) => (a ^ b) >>> 0, 0);
    const t1 = (k) => A.map((a) => A.map((b) => (a | b) & A[k])), t2 = A.map((a) => A.map((b) => a & b)), pairs = (n * (n - 1)) / 2;
    push(0, ["XOR của mọi bộ ba", "XOR over all triples"], ["Với mọi bộ (i, j, k), kể cả trùng nhau, tính <b>(A[i] OR A[j]) AND A[k]</b> rồi XOR tất cả.", "For every (i, j, k), repeats allowed, take <b>(A[i] OR A[j]) AND A[k]</b>, then XOR them all."], {});
    push(0, [`Kết quả là ${num(answer)}`, `The result is ${numE(answer)}`], n < 40 ? [`Có ${n} × ${n} × ${n} = <b>${num(n ** 3)}</b> bộ ba.`, `There ${n === 1 ? "is" : "are"} ${n} × ${n} × ${n} = <b>${numE(n ** 3)}</b> triple${es(n)}.`] : ["Số bộ ba là n³.", "There are n³ triples."], {});
    push(1, ["Tính hết các bộ ba?", "Compute every triple?"], ["n = 100.000 thì có <b>10¹⁵</b> bộ. Phải tìm cái gì đó <b>tự mất đi</b>.", "With n = 100,000 there are <b>10¹⁵</b> triples. Something must <b>cancel out</b>."], {});
    push(2, ["Hai giá trị bằng nhau thì mất", "Two equal values vanish"], ["<b>x XOR x = 0</b>. Vậy hãy tìm các bộ ba cho giá trị giống nhau.", "<b>x XOR x = 0</b>. So look for triples that give the same value."], {});
    if (sm) for (let k = 0; k < Math.min(n, 2); k++) push(2, [`Giữ k = ${k} (số ${A[k]})`, `Fix k = ${k} (number ${A[k]})`], n > 1 ? [k ? "Lần nào cũng đối xứng: chỉ còn <b>đường chéo</b> i = j." : "Bảng <b>đối xứng</b> qua đường chéo: ô (i, j) bằng ô (j, i), nên cặp nào cũng triệt tiêu.", k ? "It mirrors every time: only the <b>diagonal</b> i = j is left." : "The table <b>mirrors</b> across the diagonal: (i, j) equals (j, i), so each pair cancels."] : ["Chỉ có một ô, nằm trên đường chéo.", "Just one cell, on the diagonal."], { tb: t1(k), nm: [`(A[i] OR A[j]) AND ${A[k]}`, `(A[i] OR A[j]) AND ${A[k]}`], cr: ["hàng: A[i], cột: A[j]", "rows: A[i], columns: A[j]"], lines: [0] }); else push(2, ["Đổi chỗ i và j", "Swap i and j"], ["Giá trị như cũ, nên mọi bộ có i ≠ j triệt tiêu.", "Same value, so all triples with i ≠ j cancel."], { lines: [0] });
    push(2, ["Còn A[i] AND A[k]", "Left with A[i] AND A[k]"], ["Khi i = j thì A[i] OR A[i] là <b>chính A[i]</b>. Bảng i, k này <b>lại đối xứng</b>.", "With i = j, A[i] OR A[i] is <b>just A[i]</b>. This i, k table <b>mirrors again</b>."], sm ? { tb: t2, nm: ["A[i] AND A[k]", "A[i] AND A[k]"], cr: ["hàng: A[i], cột: A[k]", "rows: A[i], columns: A[k]"], lines: [1, 2] } : { lines: [1, 2] });
    push(2, ["Đường chéo là chính mảng A", "The diagonal is A itself"], [`A[i] AND A[i] = A[i]. Chỉ cần XOR các số lại${sm && n > 1 ? `: <b>${A.join(" XOR ")} = ${answer}</b>` : ""}.`, `A[i] AND A[i] = A[i]. Just XOR the numbers${sm && n > 1 ? `: <b>${A.join(" XOR ")} = ${answer}</b>` : ""}.`], { bits: true, lines: [3, 4, 5] });
    end([`Kết quả: <b>${num(answer)}</b>.`, `The result: <b>${numE(answer)}</b>.`], ["Một lượt XOR: <b>O(n)</b>, thay vì O(n³).", "One XOR pass: <b>O(n)</b> instead of O(n³)."], ["Tổng XOR trên các cặp có tính <b>đối xứng</b>? Phần lớn tự triệt tiêu.", "XOR over <b>symmetric</b> pairs? Most of it cancels."], { bits: true, lines: [6] });
    return { answer, steps, A, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else if (st.bits) { const B = Math.max(3, ...A.map((v) => v.toString(2).length)), bt = (v) => [...v.toString(2).padStart(B, "0")]; table("bt", [...A, answer].map(bt), (v, i) => (i === n ? (v === "1" ? "g2!" : "") : v === "1" ? "g0" : ""), { side: [...A, answer].map(String), sw: 34, max: 34, h: 26, size: 14 }); note("bn", ["hàng cuối: cột nào có lẻ số 1 thì là 1", "last row: 1 where a column has an odd count of 1s"], { size: 12.5 }); } else if (st.tb) { note("nm", st.nm, { size: 13.5, bold: true }); const cl = ["g1", "g3", "g4", "g0", "soft"]; let q = 0; const col = {}; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { col[i + "," + j] = col[j + "," + i] = cl[q++ % 5]; } const C = table("t", st.tb.map((r0) => r0.map(String)), (_, i, j) => (i === j ? "g2!" : col[i + "," + j] + "~"), { top: A.map(String), side: A.map(String), sw: 30, max: 46, h: 33, size: 15 }); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) g.line(`x${i}_${j}`, C.X(j) - C.c / 2 + 6, C.Y(i) + 10, C.X(j) + C.c / 2 - 6, C.Y(i) - 10, { c: "soft", w: 1.4, layer: 2 }); note("cr", st.cr, { size: 12.5 }); note("cr2", n > 1 ? ["cùng màu: hai ô bằng nhau, triệt tiêu", "same color: two equal cells, they cancel"] : " ", { size: 12.5 }); } else cells("a", A, () => "g0", { max: 48 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
