const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1738, Find Kth Largest XOR Coordinate Value. The xor of a corner rectangle is built from three smaller ones already known. The shared part is counted twice and cancels itself, so xor it in once more. Then pick the k-th largest. Viewers play, pause, step or scrub, switch language, change speed and try random small matrices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[5, 2, 3], [1, 6, 4], [7, 1, 2]], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[5, 2], [1, 6]], 2] },
    ex1: { name: ["Chỉ một hàng", "A single row"], input: [[[1, 2, 3]], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 3), n = r(1, 4); return [arr(m, () => arr(n, () => r(0, 9))), r(1, m * n)];
  },
  code: [
    ["với từng ô (i, j):", "for each cell (i, j):"],
    ["    T[i][j] = trên xor trái xor chéo xor ô này          (ngoài bảng thì là 0)", "    T[i][j] = above xor left xor diagonal xor this cell          (outside is 0)"],
    ["xếp mọi giá trị của T giảm dần", "sort all values of T in decreasing order"],
    ["trả về giá trị thứ k", "return the k-th value"],
  ],

  record([Z, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Z.length, n = Z[0].length, P = Z.map((q) => q.map(() => 0)), at = (i, j) => (i < 0 || j < 0 ? 0 : P[i][j]), sm = m <= 4 && n <= 4 && m * n <= 12 && Math.max(...Z.flat()) <= 999, T = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { P[i][j] = at(i - 1, j) ^ at(i, j - 1) ^ at(i - 1, j - 1) ^ Z[i][j]; if (sm) T.push({ i, j, u: at(i - 1, j), l: at(i, j - 1), d: at(i - 1, j - 1), v: P[i][j] }); } const S = P.flat().sort((a, b) => b - a), answer = S[k - 1], tie = S.filter((v) => v === answer).length;
    push(0, ["Giá trị lớn thứ k", "The k-th largest value"], [`Giá trị của một ô = xor của <b>cả hình chữ nhật từ góc trên trái tới ô đó</b>. Tìm giá trị lớn thứ <b>${num(k)}</b>.`, `A cell's value = xor of <b>the whole rectangle from the top-left corner to it</b>. Find value number <b>${numE(k)}</b> from the top.`], { q: 0, ex: sm ? [m - 1, n - 1] : null });
    push(0, [`Đáp án là ${num(answer)}`, `The answer is ${numE(answer)}`], sm ? [`Xếp giảm dần: ${S.join(", ")}.`, `In decreasing order: ${S.join(", ")}.`] : [`Có ${num(m * n)} giá trị.`, `There are ${numE(m * n)} values.`], { q: m * n, so: true });
    push(1, ["Xor lại cả hình chữ nhật cho mỗi ô?", "Xor the rectangle afresh per cell?"], ["Ô cuối phải đọc lại <b>cả bảng</b>. Bảng 1000 × 1000 thì khoảng 250 tỉ phép tính.", "The last cell rereads <b>the whole table</b>. For 1000 × 1000 that is about 250 billion operations."], { q: 0, ex: sm ? [m - 1, n - 1] : null, bad: true });
    push(2, ["Ghép từ ba hình đã biết", "Combine three known rectangles"], ["<b>Trên</b> và <b>trái</b> chồng nhau ở phần <b>chéo</b>. Phần đó bị xor hai lần nên mất, phải xor thêm một lần nữa.", "<b>Above</b> and <b>left</b> overlap in the <b>diagonal</b> part. Xored twice, it vanishes, so xor it once more."], { q: 0, ov: sm && m > 1 && n > 1 ? [m - 1, n - 1] : null, lines: [0, 1] });
    if (sm) T.forEach((t, x) => push(2, [`Ô (${t.i}, ${t.j}): ${t.v}`, `Cell (${t.i}, ${t.j}): ${t.v}`], t.i && t.j ? [`${t.u} xor ${t.l} xor ${t.d} xor ${Z[t.i][t.j]} = <b>${t.v}</b>.`, `${t.u} xor ${t.l} xor ${t.d} xor ${Z[t.i][t.j]} = <b>${t.v}</b>.`] : t.i || t.j ? [`${t.i ? "Trên" : "Trái"} ${t.i ? t.u : t.l} xor ${Z[t.i][t.j]} = <b>${t.v}</b>.`, `${t.i ? "Above" : "Left"} ${t.i ? t.u : t.l} xor ${Z[t.i][t.j]} = <b>${t.v}</b>.`] : ["Chỉ có một ô, giữ nguyên.", "Just one cell, copy it."], { q: x + 1, c: [t.i, t.j], lines: [0, 1] })); else push(2, ["Mỗi ô ba phép xor", "Three xors per cell"], ["Đi từ trên xuống, từ trái sang.", "Top to bottom, left to right."], { q: m * n, lines: [0, 1] });
    push(2, ["Xếp giảm dần rồi đếm tới k", "Sort and count to k"], [`Giá trị thứ ${num(k)} là <b>${num(answer)}</b>.${tie > 1 ? " Số trùng vẫn tính riêng." : ""}`, `Value number ${numE(k)} is <b>${numE(answer)}</b>.${tie > 1 ? " Equal values count separately." : ""}`], { q: m * n, so: true, lines: [2, 3] });
    end([`Giá trị lớn thứ ${num(k)}: <b>${num(answer)}</b>.`, `Value number ${numE(k)}: <b>${numE(answer)}</b>.`], ["Dựng bảng O(mn), sắp xếp: <b>O(mn log mn)</b>.", "Table in O(mn), then sorting: <b>O(mn log mn)</b>."], ["Hình chữ nhật từ góc? <b>Trên + trái − chéo</b>. Với xor thì trừ cũng chính là xor.", "Corner rectangles? <b>Above + left − diagonal</b>. With xor, subtracting is xor too."], { q: m * n, so: true, lines: [3] });
    return { answer, steps, Z: sm ? Z : [], P: sm ? P : [], S: sm ? S : [], m, n, k, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { Z, P, S, m, n, k, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const mid = 26, u = Math.min(42, (W - 12 - mid) / (2 * n)), h = 36, xa = W / 2 - mid / 2 - n * u, xb = W / 2 + mid / 2, y0 = y + 24, ca = (i, j) => { if (st.ex) return i <= st.ex[0] && j <= st.ex[1] ? (st.bad ? "red" : "g1") : ""; if (st.ov) { const [a, b] = st.ov; return i < a && j < b ? "red" : i < a ? "g0" : j < b ? "g3" : "g1!"; } if (st.c) return i === st.c[0] && j === st.c[1] ? "g1!" : i <= st.c[0] && j <= st.c[1] ? "g1" : ""; return ""; }; g.text("ta", xa + (n * u) / 2, y0 - 14, ["bảng cho trước", "given"], { size: 13, c: "soft" }); g.text("tb", xb + (n * u) / 2, y0 - 14, ["bảng T", "table T"], { size: 13, c: "soft" }); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const s1 = look(ca(i, j)), sn = i * n + j < st.q, cb = !sn ? "line~" : st.c ? (i === st.c[0] && j === st.c[1] ? "g1!" : i === st.c[0] - 1 && j === st.c[1] ? "g0!" : i === st.c[0] && j === st.c[1] - 1 ? "g3!" : i === st.c[0] - 1 && j === st.c[1] - 1 ? "red!" : "g2") : "g2"; g.box(`a${i}_${j}`, xa + (j + 0.5) * u, y0 + (i + 0.5) * h, u - 4, h - 4, { t: String(Z[i][j]), size: 16, bold: true, r: 5, ...s1 }); g.box(`t${i}_${j}`, xb + (j + 0.5) * u, y0 + (i + 0.5) * h, u - 4, h - 4, { t: sn ? String(P[i][j]) : "", size: 16, bold: true, r: 5, ...look(cb) }); } y = y0 + m * h + 10; if (st.so) cells("s", S, (v, i) => (i === k - 1 ? "g2#" : i < k ? "g2" : ""), { base: 1, max: 34, h: 30, size: 16 }); else if (st.ov) chips("lg", [["trên", "above"], ["trái", "left"], ["cả hai", "both"]], (v, i) => ["g0", "g3", "red"][i], { size: 13, h: 24 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
