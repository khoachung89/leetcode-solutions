const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1814, Count Nice Pairs in an Array. Move the terms so each side has one index: x minus its reverse. A nice pair is then just two equal keys, counted with a table. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[42, 13, 97, 11, 64, 24]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[42, 11, 1, 97]] },
    ex1: { name: ["Chỉ có một số", "Just one number"], input: [[0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 1) ? r(10, 60) : r(0, 130))];
  },
  code: [
    ["đếm = bảng rỗng,     cặp = 0", "count = empty map,     pairs = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    khóa = x − viết ngược(x)", "    key = x − reverse(x)"],
    ["    cặp + đếm[khóa]          (ghép với mọi số trước cùng khóa)", "    pairs + count[key]          (pair with every earlier equal key)"],
    ["    đếm[khóa] + 1", "    count[key] + 1"],
    ["trả về cặp mod 1.000.000.007", "return pairs mod 1,000,000,007"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, rev = (x) => +String(x).split("").reverse().join(""), K = A.map((x) => x - rev(x)), M = new Map(), sm = n <= 9 && Math.max(...A) <= 99999, T = []; let tot = 0; for (let i = 0; i < n; i++) { const c = M.get(K[i]) || 0; tot += c; M.set(K[i], c + 1); if (sm) T.push({ c, tot }); } const answer = tot % 1000000007, D = [...new Set(K)], pr = []; if (sm) for (let j = 0; j < n; j++) for (let i = 0; i < j; i++) if (K[i] === K[j]) pr.push([i, j]); const u = pr.length ? pr[0] : n > 1 ? [0, 1] : null, tab = (q) => D.map((d) => [d, K.slice(0, q).filter((x) => x === d).length]).filter((x) => x[1]);
    push(0, ["Đếm các cặp đẹp", "Count the nice pairs"], ["Cặp (x, y) là đẹp nếu <b>x + ngược(y) = y + ngược(x)</b>, trong đó ngược(42) = 24. Có bao nhiêu cặp?", "The pair (x, y) is nice if <b>x + rev(y) = y + rev(x)</b>, where rev(42) = 24. How many are there?"], { rows: 1 });
    push(0, [`Có ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], sm && pr.length ? [`Ví dụ ${A[u[0]]} và ${A[u[1]]}: ${A[u[0]]} + ${rev(A[u[1]])} = ${A[u[1]]} + ${rev(A[u[0]])} = ${A[u[0]] + rev(A[u[1]])}.`, `For example ${A[u[0]]} and ${A[u[1]]}: ${A[u[0]]} + ${rev(A[u[1]])} = ${A[u[1]]} + ${rev(A[u[0]])} = ${A[u[0]] + rev(A[u[1]])}.`] : [answer ? "Đếm trên cả mảng." : "Không có cặp nào.", answer ? "Counted over the whole array." : "There is no such pair."], { rows: 2, arcs: pr });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Có ${num((n * (n - 1)) / 2)} cặp phải thử. Với 100.000 số thì là gần <b>5 tỉ</b> cặp.`, `That is ${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)} to test. With 100,000 numbers, nearly <b>5 billion</b>.`], { rows: 1, all: true });
    push(2, ["Chuyển vế để tách x và y", "Rearrange to separate x and y"], ["<b>x − ngược(x) = y − ngược(y)</b>. Mỗi số có một <b>khóa</b> riêng, và cặp đẹp là <b>hai khóa bằng nhau</b>.", "<b>x − rev(x) = y − rev(y)</b>. Each number gets its own <b>key</b>, and a nice pair is <b>two equal keys</b>."], { rows: 3, lines: [0, 2] });
    if (sm) A.forEach((x, i) => push(2, [`Khóa của ${x}: ${num(K[i])}`, `Key of ${x}: ${numE(K[i])}`], T[i].c ? [`Đã có <b>${T[i].c}</b> số cùng khóa ở trước, thêm ${T[i].c} cặp. Tổng ${T[i].tot}.`, `<b>${T[i].c}</b> earlier number${es(T[i].c)} share${T[i].c === 1 ? "s" : ""} it, adding ${T[i].c}. Total ${T[i].tot}.`] : ["Chưa gặp khóa này. Ghi vào bảng.", "This key is new. Put it in the table."], { rows: 3, i, tab: tab(i + 1), arcs: pr.filter((p) => p[1] === i), tot: T[i].tot, lines: [2, 3, 4] })); else push(2, ["Đi qua mảng một lượt", "One pass over the array"], ["Mỗi số tra bảng một lần.", "One lookup per number."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp đẹp${tot >= 1000000007 ? " (đã lấy dư)" : ""}.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> nice pair${es(answer)}${tot >= 1000000007 ? " (after the modulo)" : ""}.`], ["Một lượt, mỗi số tra bảng một lần: <b>O(n)</b>.", "One pass, one lookup per number: <b>O(n)</b>."], ["Điều kiện trộn hai chỉ số? <b>Chuyển vế</b> để mỗi bên một chỉ số, rồi đếm khóa bằng nhau.", "A condition mixing two indices? <b>Rearrange</b> it to one index per side, then count equal keys."], { rows: 3, arcs: pr, lines: [5] });
    return { answer, steps, A: sm ? A : [], R: sm ? A.map(rev) : [], K: sm ? K : [], D: sm ? D : [], sm, n, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, R, K, D, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const CC = ["g0", "g1", "g3", "g4", "g2"], col = (k) => CC[D.indexOf(k) % 5], neg = (v) => String(v).replace("-", "−"), top = 58, y0 = y; y += top; const fs = Math.max(...A) > 999 ? 12 : 15, q = table("t", [A, R, K].slice(0, st.rows), (v, i, j) => { const c = col(K[j]), sh = st.rows === 3 && (st.i == null || j <= st.i); return i === 2 ? (sh ? (st.i === j ? c + "!" : c) : "line-") : st.i === j ? c + "!" : st.i != null && j > st.i ? "-" : ""; }, { side: ["x", ["ngược", "reverse"], ["khóa", "key"]], sw: 56, max: 46, h: 30, size: fs }); (st.all ? A.flatMap((_, i) => A.slice(i + 1).map((_, j) => [i, i + 1 + j])) : st.arcs || []).forEach(([a, b]) => { g.line(`a${a}_${b}`, q.X(a), y0 + top - 2, q.X(b), y0 + top - 2, { c: st.all ? "red" : col(K[a]), w: st.all ? 1.2 : 2.6, bend: 16 + 34 * ((b - a) / Math.max(1, n - 1)) }); }); if (st.tab) { y += 4; chips("k", st.tab.map(([k, c]) => [`khóa ${neg(k)}: ${c}`, `key ${neg(k)}: ${c}`]), (v, i) => (st.tab[i][0] === K[st.i] ? col(st.tab[i][0]) + "!" : col(st.tab[i][0])), { size: 14, h: 27 }); chips("s", [[`số cặp: ${st.tot}`, `pairs: ${st.tot}`]], () => "g2", { size: 14, h: 27 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
