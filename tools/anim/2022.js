const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2022, Convert 1D Array Into 2D Array. A flat array and a matrix filled row by row hold the same data. The element at index i goes to row i div n and column i mod n, and the only way to fail is a size that does not match. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of up to 12 numbers with a matching or a wrong size.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 1, 9, 3, 8], 2, 3] },
    ex1: { name: ["Không khớp kích thước", "Sizes do not match"], input: [[4, 7, 1, 9], 3, 2] },
    ex2: { name: ["Một cột duy nhất", "A single column"], input: [[5, 2, 8], 3, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 4), e = r(0, 4) ? 0 : 1; return [arr(Math.min(12, m * n) + e, () => r(1, 9)), m, m * n > 12 ? 3 : n];
  },
  code: [
    ["nếu m · n ≠ độ dài original: trả về [ ]", "if m · n ≠ length of original: return [ ]"],
    ["với i, v trong original:", "for i, v in original:"],
    ["    hàng = i div n,     cột = i mod n", "    row = i div n,     column = i mod n"],
    ["    kết quả[hàng][cột] = v", "    result[row][column] = v"],
    ["trả về kết quả", "return result"],
  ],

  record([A, m, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = A.length, ok = m * n === N; const answer = []; if (ok) for (let k = 0; k < N; k++) { const a = Math.floor(k / n); (answer[a] ||= [])[k % n] = A[k]; }
    if (ok && (answer.length !== m || answer.some((q) => q.length !== n) || answer.flat().join() !== A.join())) throw new Error("recorded run differs from the flat order");
    const none = { k: 0, now: -1 }, w = ok && m !== n ? A.findIndex((_, i) => Math.floor(i / m) !== Math.floor(i / n) || i % m !== i % n) : -1, each = N <= 8;
    push(0, [`Xếp ${num(N)} số vào ${num(m)} hàng, ${num(n)} cột`, `Lay ${numE(N)} number${es(N)} into ${numE(m)} row${es(m)} and ${numE(n)} column${es(n)}`], ["Giữ nguyên thứ tự, lấp từng <b>hàng</b> từ trái sang phải. Không vừa khít thì trả về ma trận rỗng.", "Keep the order and fill <b>row by row</b> from left to right. If it does not fit exactly, return an empty matrix."], none);
    push(0, ok ? ["Đáp án: vừa khít", "The answer: an exact fit"] : ["Đáp án: ma trận rỗng", "The answer: an empty matrix"], ok ? [`${num(m)} · ${num(n)} = <b>${num(N)}</b>, đúng bằng số phần tử.`, `${numE(m)} · ${numE(n)} = <b>${numE(N)}</b>, exactly the number of elements.`] : [`${num(m)} · ${num(n)} = <b>${num(m * n)}</b> ô, mà có ${num(N)} số.`, `${numE(m)} · ${numE(n)} = <b>${numE(m * n)}</b> cells, but there ${N === 1 ? "is" : "are"} ${numE(N)} number${es(N)}.`], { ...none, k: ok ? N : 0, show: 1 });
    push(1, ["Chia chỉ số cho số hàng?", "Divide the index by the number of rows?"], w >= 0 ? [`Số ở chỉ số ${w} sẽ vào hàng ${Math.floor(w / m)}, cột ${w % m}. Sai: mỗi hàng dài <b>${n}</b> ô, nên phải chia cho <b>số cột</b>.`, `The number at index ${w} would go to row ${Math.floor(w / m)}, column ${w % m}. Wrong: each row is <b>${n}</b> cell${es(n)} long, so divide by the <b>number of columns</b>.`] : ["Rất dễ nhầm. Một hàng dài bằng <b>số cột</b>, nên phải chia cho số cột chứ không phải số hàng.", "An easy slip. A row is as long as the <b>number of columns</b>, so divide by that, not by the number of rows."], { ...none, mark: w, wrong: w >= 0 ? [Math.floor(w / m), w % m] : null });
    push(1, ["Mảng và ma trận là cùng một dữ liệu", "The array and the matrix are the same data"], ["Chỉ số i vào <b>hàng i div n</b> (thương), <b>cột i mod n</b> (số dư). Chỉ hỏng khi số ô không khớp.", "Index i goes to <b>row i div n</b> (quotient), <b>column i mod n</b> (remainder). It only fails when the sizes differ."], none);
    push(2, ok ? ["Kiểm tra kích thước: khớp", "Check the size: it matches"] : ["Kiểm tra kích thước: không khớp", "Check the size: no match"], [`${num(m)} · ${num(n)} = ${num(m * n)} ô, có ${num(N)} số. ${ok ? "Bắt đầu xếp." : "Trả về ma trận rỗng <b>ngay</b>, không xếp gì."}`, `${numE(m)} · ${numE(n)} = ${numE(m * n)} cell${es(m * n)} for ${numE(N)} number${es(N)}. ${ok ? "Start filling." : "Return an empty matrix <b>at once</b>, nothing to fill."}`], { ...none, g: 1, no: !ok, lines: [0] });
    if (ok && each) A.forEach((v, i) => { const a = Math.floor(i / n), b = i % n; push(2, [`Chỉ số ${i}: hàng ${a}, cột ${b}`, `Index ${i}: row ${a}, column ${b}`], [`${i} chia ${n} được <b>${a}</b>, dư <b>${b}</b>. Số ${v} vào đó.`, `${i} divided by ${n} is <b>${a}</b>, remainder <b>${b}</b>. The number ${v} goes there.`], { k: i + 1, now: i, g: 1, lines: [1, 2, 3] }); });
    if (ok && !each && N <= 60) answer.forEach((q, a) => push(2, [`Hàng ${a}: chỉ số ${a * n} đến ${a * n + n - 1}`, `Row ${a}: indices ${a * n} to ${a * n + n - 1}`], [`Các chỉ số này chia ${n} đều được <b>${a}</b>; số dư chạy từ 0 đến ${n - 1}.`, `Divided by ${n}, all of these give <b>${a}</b>; the remainder runs from 0 to ${n - 1}.`], { k: (a + 1) * n, now: a * n, len: n, g: 1, lines: [1, 2, 3] }));
    end(ok ? [`Ma trận <b>${num(m)} hàng, ${num(n)} cột</b>.`, `A matrix of <b>${numE(m)} row${es(m)} and ${numE(n)} column${es(n)}</b>.`] : ["Không khớp: <b>ma trận rỗng</b>.", "No match: an <b>empty matrix</b>."], ["Mỗi phần tử được chép một lần: <b>O(m · n)</b>. Không khớp thì trả lời ngay trong O(1).", "Each element is copied once: <b>O(m · n)</b>. A mismatch is answered at once in O(1)."], ["Ô (r, c) nằm ở chỉ số <b>r · n + c</b>. Công thức này gặp lại mỗi khi cần đánh số các ô của một lưới.", "Cell (r, c) sits at index <b>r · n + c</b>. The formula returns whenever the cells of a grid need numbers."], { k: ok ? N : 0, now: -1, g: 1, no: !ok, lines: ok ? [4] : [0] });
    return { answer, steps, A, m, n, N };
  },

  draw(st, g, { A, m, n, N, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const z = st.len || 1, R = cells("a", A.map(String), (v, i) => (st.now >= 0 && i >= st.now && i < st.now + z ? "g1#" : i === st.mark ? "red#" : i < st.k ? "soft" : "g0"), { max: 46, h: 34 });
    y += 24; const c = Math.min(46, (W - 90) / n), h = 34, x0 = W / 2 - n * c / 2 + 14, X = (j) => x0 + (j + .5) * c, Y = (i) => y + 14 + (i + .5) * h;
    g.text("cl", x0 - 10, y - 2, ["cột", "col"], { size: 13, a: "end" }); for (let j = 0; j < n; j++) g.text("cj" + j, X(j), y - 2, String(j), { size: 13 });
    for (let i = 0; i < m; i++) { g.text("ri" + i, x0 - 10, Y(i), [`hàng ${i}`, `row ${i}`], { size: 13, a: "end" }); for (let j = 0; j < n; j++) { const p = i * n + j, on = p < st.k && p < N; g.box("e" + p, X(j), Y(i), c - 3, h - 3, { t: "", r: 5, layer: 0, ...look(st.no ? "red~" : st.wrong && st.wrong[0] === i && st.wrong[1] === j ? "red!" : st.mark === p ? "g2!" : "line~") }); if (on) g.box("v" + p, X(j), Y(i), c - 3, h - 3, { t: String(A[p]), size: 17, bold: true, r: 5, from: [R.X(p), R.y], ...look(st.now >= 0 && p >= st.now && p < st.now + z ? "g1#" : "g2") }); } }
    y += 14 + m * h + 8;
    if (st.wrong) note("w", st.wrong[0] < m && st.wrong[1] < n ? ["đỏ: ô tính sai, xanh ngọc: ô đúng", "red: the wrong cell, teal: the right one"] : ["ô tính sai nằm ngoài ma trận; xanh ngọc: ô đúng", "the wrong cell is outside; teal: the right one"], { size: 13 });
    if (st.done) ans("[" + answer.map((q) => "[" + q.join(", ") + "]").join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
