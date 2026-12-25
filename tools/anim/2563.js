const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2563, Count the Number of Fair Pairs. The table lists all pair sums of the sorted array; they grow to the right and downward. Counting sums up to a limit is a staircase walk with two pointers. Do it for the upper limit and for lower − 1, then subtract. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 6, 2, 5], 5, 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 7, 4, 4, 5], 3, 6] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[-1, 0, 1], -1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(-2, 9); return [arr(r(2, 6), () => r(-3, 8)), a, a + r(0, 5)];
  },
  code: [
    ["sắp A tăng dần", "sort A"],
    ["đếm(X):     (số cặp có tổng ≤ X)", "count(X):     (pairs with sum ≤ X)"],
    ["    i = đầu,   j = cuối;     chừng nào i < j:", "    i = first,   j = last;     while i < j:"],
    ["        A[i] + A[j] ≤ X:   cộng j − i,     i += 1", "        A[i] + A[j] ≤ X:   add j − i,     i += 1"],
    ["        ngược lại:   j −= 1", "        otherwise:   j −= 1"],
    ["trả về đếm(trên) − đếm(dưới − 1)", "return count(upper) − count(lower − 1)"],
  ],

  record([A, lo, hi]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, sm = n <= 7 && S.every((v) => Math.abs(v) < 1000), run = (X, keep) => { let i = 0, j = n - 1, c = 0; const T = [], G = []; while (i < j) { const s = S[i] + S[j], ok = s <= X, a = i, b = j; if (ok) { c += j - i; if (keep) for (let q = i + 1; q <= j; q++) G.push(`${i},${q}`); i++; } else j--; if (keep) T.push({ i: a, j: b, s, ok, c, G: [...G] }); } return { c, T, G }; }, U = run(hi, sm), Lw = run(lo - 1, sm), answer = U.c - Lw.c;
    push(0, [`Cặp có tổng từ ${num(lo)} đến ${num(hi)}`, `Pairs with a sum from ${numE(lo)} to ${numE(hi)}`], ["Có bao nhiêu cặp vị trí mà tổng hai số nằm <b>trong khoảng này</b>?", "How many pairs of positions have a sum <b>in this range</b>?"], { raw: true });
    push(0, [`Có ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], ["Bảng ghi tổng của mọi cặp, xanh lá là các tổng trong khoảng.", "The table shows every pair sum; green ones are in range."], { fin: true });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Có <b>${num(n * (n - 1) / 2)}</b> cặp ở đây, nhưng n = 100.000 thì gần 5 tỉ.`, `There ${n === 2 ? "is" : "are"} <b>${numE(n * (n - 1) / 2)}</b> pair${es(n * (n - 1) / 2)} here, but almost 5 billion for n = 100,000.`], { tb: true });
    push(2, ["Sắp xếp, rồi trừ hai lần đếm", "Sort, then subtract two counts"], [`Số cặp trong khoảng = <b>(tổng ≤ ${num(hi)}) − (tổng ≤ ${num(lo - 1)})</b>.`, `Pairs in range = <b>(sum ≤ ${numE(hi)}) − (sum ≤ ${numE(lo - 1)})</b>.`], { tb: true, lines: [0, 5] });
    if (sm) [[U, hi, 0], [Lw, lo - 1, 1]].forEach(([R, X, w]) => R.T.forEach((t) => push(2, [`${num(S[t.i])} + ${S[t.j] < 0 ? `(${num(S[t.j])})` : num(S[t.j])} = ${num(t.s)} ${t.ok ? "≤" : ">"} ${num(X)}`, `${num(S[t.i])} + ${S[t.j] < 0 ? `(${num(S[t.j])})` : num(S[t.j])} = ${num(t.s)} ${t.ok ? "≤" : ">"} ${num(X)}`], t.ok ? [`Mọi số từ vị trí ${t.i + 1} đến ${t.j} đều ghép được với ${num(S[t.i])}: thêm <b>${t.j - t.i}</b>.`, `Everything from position ${t.i + 1} to ${t.j} fits with ${num(S[t.i])}: add <b>${t.j - t.i}</b>.`] : [`${num(S[t.j])} quá lớn với cả số nhỏ nhất còn lại: bỏ cột này.`, `${num(S[t.j])} is too big even for the smallest left: drop the column.`], { tb: true, ...t, w, X, u: w ? U.c : null, lines: t.ok ? [1, 2, 3] : [1, 2, 4] }))); else push(2, ["Hai con trỏ, hai lần", "Two pointers, twice"], ["Mỗi lần chỉ đi n bước.", "Each count takes n steps."], { lines: [1, 2, 3, 4] });
    push(2, ["Trừ đi", "Subtract"], [`${num(U.c)} − ${num(Lw.c)} = <b>${num(answer)}</b>.`, `${numE(U.c)} − ${numE(Lw.c)} = <b>${numE(answer)}</b>.`], { fin: true, lines: [5] });
    end([`Số cặp: <b>${num(answer)}</b>.`, `Pairs: <b>${numE(answer)}</b>.`], ["Sắp xếp và hai lượt quét: <b>O(n log n)</b>.", "A sort and two sweeps: <b>O(n log n)</b>."], ["Đếm trong một khoảng? <b>Lấy \"≤ trên\" trừ \"≤ dưới − 1\"</b>.", "Counting in a range? <b>\"≤ upper\" minus \"≤ lower − 1\"</b>."], { fin: true, lines: [5] });
    return { answer, steps, A, S, n, lo, hi, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, n, lo, hi, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else if (st.raw || n < 2) cells("a", A.map(f), () => "", { max: 44 }); else { const G = new Set(st.G || []), R = []; for (let i = 0; i < n - 1; i++) R.push(S.map((v, j) => (j > i ? f(S[i] + v) : null))); table("t", R, (_, i, j) => { const s = S[i] + S[j]; if (st.fin) return s >= lo && s <= hi ? "g2" : "-"; if (st.i == null) return ""; if (i === st.i && j === st.j) return st.ok ? "g1!" : "red!"; if (i === st.i && st.ok && j <= st.j) return "g1"; return G.has(`${i},${j}`) ? "g0" : !st.ok && j === st.j ? "red-" : j > st.j ? "-" : ""; }, { top: S.map(f), side: S.slice(0, n - 1).map(f), sw: 30, max: 44, h: 29, size: 14 }); if (st.X != null) chips("z", [[`tổng ≤ ${f(st.X)}: ${st.c}`, `sum ≤ ${f(st.X)}: ${st.c}`], ...(st.u != null ? [[`tổng ≤ ${f(hi)}: ${st.u}`, `sum ≤ ${f(hi)}: ${st.u}`]] : [])], (_, i) => (i ? "" : st.ok ? "g0!" : "g0"), { size: 13 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
