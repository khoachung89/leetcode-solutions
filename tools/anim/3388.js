const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3388, Count Beautiful Splits in an Array. Every piece is a stretch of the same array, so being a prefix is just a question of how long two starting points agree. Tabulate that agreement once, from the bottom right, and each split is two lookups. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 1, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 1]] },
    ex1: { name: ["Không có cách nào", "No split works"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 2))];
  },
  code: [
    ["giống[p][q] = số phần tử giống nhau liên tiếp kể từ p và kể từ q", "same[p][q] = how many items agree in a row from p and from q"],
    ["    A[p] = A[q]:   giống[p][q] = giống[p+1][q+1] + 1,     khác nhau: 0", "    A[p] = A[q]:   same[p][q] = same[p+1][q+1] + 1,     else 0"],
    ["với mỗi cặp chỗ cắt i < j:", "for each pair of cuts i < j:"],
    ["    ① = (i ≤ j − i)   và   giống[0][i] ≥ i          (đoạn 1 mở đầu đoạn 2)", "    ① = (i ≤ j − i)   and   same[0][i] ≥ i          (piece 1 begins piece 2)"],
    ["    ② = (j − i ≤ n − j)   và   giống[i][j] ≥ j − i          (đoạn 2 mở đầu đoạn 3)", "    ② = (j − i ≤ n − j)   and   same[i][j] ≥ j − i          (piece 2 begins piece 3)"],
    ["    ① hoặc ②:   đếm += 1", "    ① or ②:   count += 1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(n + 1)); for (let p = n - 1; p >= 0; p--) for (let q = n - 1; q > p; q--) if (A[p] === A[q]) L[p][q] = L[p + 1][q + 1] + 1; let answer = 0; const sm = n <= 7, T = []; for (let i = 1; i < n; i++) for (let j = i + 1; j < n; j++) { const a = i <= j - i && L[0][i] >= i, b = j - i <= n - j && L[i][j] >= j - i; if (a || b) answer++; if (sm) T.push({ i, j, a, b, c: answer }); }
    const Z = sm ? L.slice(0, n).map((w, p) => A.map((_, q) => (q > p ? w[q] : null))) : [], F = T.find((t) => t.a || t.b); let B = null; if (sm) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) if (!B || Z[p][q] > Z[B[0]][B[1]]) B = [p, q];
    push(0, ["Cắt mảng thành ba đoạn", "Cut the array into three pieces"], ["Cách cắt <b>đẹp</b> khi đoạn 1 mở đầu đoạn 2, <b>hoặc</b> đoạn 2 mở đầu đoạn 3.", "A split is <b>beautiful</b> when piece 1 begins piece 2, <b>or</b> piece 2 begins piece 3."], {});
    push(0, [`Có ${num(answer)} cách cắt đẹp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} beautiful split${es(answer)}`], F ? [F.a ? "Ví dụ: đoạn xanh dương nằm ngay đầu đoạn cam." : "Ví dụ: đoạn cam nằm ngay đầu đoạn tím.", F.a ? "For example, the blue piece begins the orange one." : "For example, the orange piece begins the purple one."] : ["Không cách cắt nào thỏa cả.", "No split qualifies."], F ? { i: F.i, j: F.j } : {});
    push(1, ["So từng phần tử cho mỗi cách cắt?", "Compare item by item for each split?"], ["n² cách cắt, mỗi cách so tới n phần tử: <b>n³</b>.", "n² splits, each comparing up to n items: <b>n³</b>."], {});
    push(2, ["Chỉ cần biết hai chỗ giống nhau bao lâu", "Only ask how long two places agree"], ["Các đoạn đều nằm trong <b>cùng một mảng</b>, nên lập bảng “giống nhau mấy phần tử kể từ p và q”.", "All pieces lie in <b>the same array</b>, so tabulate how many items agree from p and from q."], { lines: [0] });
    if (sm && B) { const [p, q] = B, z = Z[p][q]; push(2, z ? [`Từ ${p} và từ ${q}: giống ${num(z)}`, `From ${p} and from ${q}: ${numE(z)} agree`] : ["Không cặp nào giống nhau", "No pair agrees"], z ? [`Hai số bằng nhau, nên lấy <b>ô chéo dưới bên phải + 1</b>.`, "The two numbers match, so take <b>the cell diagonally below right + 1</b>."] : ["Mọi ô trong bảng đều bằng 0.", "Every cell of the table is 0."], { tb: true, hi: [p, q], lines: [1] }); }
    T.forEach((t) => { const l1 = t.i, l2 = t.j - t.i, l3 = n - t.j; push(2, t.a || t.b ? [`Cắt ở ${t.i} và ${t.j}: đẹp`, `Cut at ${t.i} and ${t.j}: beautiful`] : [`Cắt ở ${t.i} và ${t.j}: không`, `Cut at ${t.i} and ${t.j}: no`], t.a ? [`①: giống[0][${t.i}] = ${num(L[0][t.i])} ≥ ${num(l1)}. <b>Đoạn 1 mở đầu đoạn 2</b>.`, `①: same[0][${t.i}] = ${numE(L[0][t.i])} ≥ ${numE(l1)}. <b>Piece 1 begins piece 2</b>.`] : t.b ? [`②: giống[${t.i}][${t.j}] = ${num(L[t.i][t.j])} ≥ ${num(l2)}. <b>Đoạn 2 mở đầu đoạn 3</b>.`, `②: same[${t.i}][${t.j}] = ${numE(L[t.i][t.j])} ≥ ${numE(l2)}. <b>Piece 2 begins piece 3</b>.`] : [`${l1 > l2 ? "① đoạn 1 quá dài" : `① ${num(L[0][t.i])} < ${num(l1)}`}; ${l2 > l3 ? "② đoạn 2 quá dài" : `② ${num(L[t.i][t.j])} < ${num(l2)}`}.`, `${l1 > l2 ? "① piece 1 is too long" : `① ${numE(L[0][t.i])} < ${numE(l1)}`}; ${l2 > l3 ? "② piece 2 is too long" : `② ${numE(L[t.i][t.j])} < ${numE(l2)}`}.`], { ...t, tb: true, sp: true, lines: t.a || t.b ? [2, 3, 4, 5] : [2, 3, 4] }); }); if (!sm || !T.length) push(2, ["Xét mọi cặp chỗ cắt", "Go through every pair of cuts"], [T.length || !sm ? "Mỗi cặp chỉ cần tra bảng hai lần." : "Mảng quá ngắn để cắt thành ba đoạn.", T.length || !sm ? "Each pair takes just two lookups." : "The array is too short to make three pieces."], { lines: [2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> cách cắt đẹp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> beautiful split${es(answer)}.`], ["Lập bảng và tra bảng đều <b>O(n²)</b>.", "Building and using the table are both <b>O(n²)</b>."], ["So hai đoạn của cùng một mảng? <b>Tính trước</b> hai chỗ giống nhau bao lâu.", "Comparing pieces of one array? <b>Precompute</b> how long two places agree."], F ? { i: F.i, j: F.j } : {});
    return { answer, steps, A, Z, n, sm };
  },

  draw(st, g, { A, Z, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const X = cells("a", A, (_, q) => st.i != null ? (q < st.i ? "g0!" : q < st.j ? "g1!" : "g3!") : st.hi && (q === st.hi[0] || q === st.hi[1]) ? "g2!" : "", { max: 44, h: 36 }); if (st.i != null) [st.i, st.j].forEach((v, k) => { const x = (X.X(v - 1) + X.X(v)) / 2; g.line("c" + k, x, X.y - 25, x, X.y + 25, { c: "ink", w: 2.5, dash: true, layer: 2 }); });
    if (st.tb) { note("tn", ["giống nhau mấy phần tử kể từ p (hàng), q (cột):", "how many agree from p (row) and q (column):"], { size: 12.5 }); const rows = Z.slice(0, n - 1).map((w) => w.slice(1)); table("t", rows, (v, p, k) => { const q = k + 1; if (st.hi) return p === st.hi[0] && q === st.hi[1] ? "g2!" : p === st.hi[0] + 1 && q === st.hi[1] + 1 ? "g4!" : v ? "g4" : ""; if (p === 0 && q === st.i) return st.a ? "g2#" : "g0!"; if (p === st.i && q === st.j) return st.b ? "g2#" : "g1!"; return v ? "g4" : ""; }, { top: A.slice(1).map((_, k) => k + 1), side: A.slice(0, n - 1).map((_, p) => p), sw: 24, max: 34, h: 27, size: 14 }); }
    if (st.sp) chips("z", [["① " + (st.a ? "✓" : "✗"), "① " + (st.a ? "✓" : "✗")], ["② " + (st.b ? "✓" : "✗"), "② " + (st.b ? "✓" : "✗")], [`đếm: ${st.c}`, `count: ${st.c}`]], (_, k) => (k === 2 ? "g4" : (k ? st.b : st.a) ? "g2" : "red"), { size: 14 }); }
    if (st.done) ans([`${answer} cách`, `${answer} split${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
