const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2572, Count the Number of Square-Free Subsets. Each prime may appear at most once in the product, so chosen numbers cannot share a prime. Keep, for every product made so far, how many ways lead to it (product: ways); a new number joins only products without a common prime. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers with repeats.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6, 3, 4, 5, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 4, 4, 5]] },
    ex1: { name: ["Không số nào dùng được", "Nothing can be used"], input: [[4, 8, 9, 16, 25]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => [1, 2, 3, 4, 5, 6, 7, 10, 12][r(0, 8)])];
  },
  code: [
    ["cách = {tích 1: 1 cách}", "ways = {product 1: 1 way}"],
    ["với mỗi giá trị x từ 2 đến 30,   có c bản:", "for each value x from 2 to 30,   with c copies:"],
    ["    x chia hết cho một p²:   bỏ x          (như 4, 8, 9, 12, …)", "    x is divisible by some p²:   drop x          (like 4, 8, 9, 12, …)"],
    ["    với mỗi tích t đã có,   không chung số nguyên tố với x:", "    for each product t so far,   sharing no prime with x:"],
    ["        cách[t × x] += cách[t] × c          (chọn một trong c bản)", "        ways[t × x] += ways[t] × c          (pick one of the c copies)"],
    ["tổng × 2 cho mỗi số 1,     trừ đi 1 tập rỗng", "double the sum for each 1,     then subtract the empty set"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007, C = Array(31).fill(0); A.forEach((v) => C[v]++); const gc = (a, b) => (b ? gc(b, a % b) : a), PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], sq = (x) => PR.some((p) => x % (p * p) === 0); let M0 = new Map([[1, 1]]); const T = []; for (let x = 2; x <= 30; x++) if (C[x]) { if (sq(x)) { T.push({ x, c: C[x], bad: true, L: null }); continue; } const N0 = new Map(M0), nw = []; for (const [t, v] of M0) if (gc(t, x) === 1) { N0.set(t * x, ((N0.get(t * x) || 0) + v * C[x]) % MD); nw.push(t * x); } M0 = N0; T.push({ x, c: C[x], nw, L: M0.size <= 16 ? [...M0].sort((a, b) => a[0] - b[0]) : null }); } let tot = 0; for (const v of M0.values()) tot = (tot + v) % MD; const s0 = tot; for (let q = 0; q < C[1]; q++) tot = tot * 2 % MD; const answer = (tot - 1 + MD) % MD, sm = A.length <= 11 && M0.size <= 16, Lf = sm ? [...M0].sort((a, b) => a[0] - b[0]) : null;
    push(0, ["Tích không chứa bình phương", "Products without a square factor"], ["Đếm các cách chọn (ít nhất một số) mà tích <b>không chia hết</b> cho 4, 9, 25, 49, …", "Count the choices (at least one number) whose product is <b>not divisible</b> by 4, 9, 25, 49, …"], {});
    push(0, [`Có ${num(answer)} cách chọn`, `${numE(answer)} choice${es(answer)}`], ["Hai số giống nhau ở hai vị trí là <b>hai lựa chọn khác nhau</b>.", "Equal numbers at two positions are <b>two different choices</b>."], { col: true });
    push(1, ["Thử hết các cách chọn?", "Try every choice?"], [`Có <b>2ⁿ</b> cách, n tới 1.000. Không thể.`, `There are <b>2ⁿ</b>, with n up to 1,000. Impossible.`], {});
    push(2, ["Mỗi số nguyên tố dùng một lần", "Each prime at most once"], ["Số như 4 hay 12 đã chứa 2 × 2: <b>bỏ ngay</b>. Hai số được chọn <b>không chung</b> số nguyên tố nào.", "Numbers like 4 or 12 already hold 2 × 2: <b>drop them</b>. Two chosen numbers <b>share no prime</b>."], { col: true, L: [[1, 1]], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.bad ? [`Số ${t.x}: bỏ`, `${t.x}: dropped`] : [`Thêm số ${t.x}${t.c > 1 ? ` (có ${t.c} bản)` : ""}`, `Add ${t.x}${t.c > 1 ? ` (${t.c} copies)` : ""}`], t.bad ? ["Nó chia hết cho một bình phương.", "It is divisible by a square."] : [`Ghép với mỗi tích không chung số nguyên tố${t.c > 1 ? `, nhân <b>${t.c}</b> cách chọn bản` : ""}. ${t.nw.length} tích được cập nhật.`, `Join each product sharing no prime${t.c > 1 ? `, times <b>${t.c}</b> ways to pick a copy` : ""}. ${t.nw.length} product${es(t.nw.length)} updated.`], { col: true, x: t.x, bad: t.bad, L: t.L, nw: t.nw || [], lines: t.bad ? [1, 2] : [1, 3, 4] })); else push(2, ["Xét từng giá trị 2 … 30", "Go through the values 2 … 30"], ["Nhiều nhất 10 số nguyên tố nên chỉ <b>1.024</b> trạng thái.", "Only 10 primes, so at most <b>1,024</b> states."], { lines: [1, 2, 3, 4] });
    { let ls = Lf; push(2, ["Số 1 ghép vào đâu cũng được", "A 1 fits anywhere"], C[1] ? [`Tổng ${num(s0)}, nhân đôi cho mỗi số 1 (${num(C[1])} số), trừ tập rỗng: <b>${num(answer)}</b>.`, `Sum ${numE(s0)}, doubled for each 1 (${numE(C[1])} of them), minus the empty set: <b>${numE(answer)}</b>.`] : [`Không có số 1. Tổng ${num(s0)}, trừ tập rỗng: <b>${num(answer)}</b>.`, `No 1 here. Sum ${numE(s0)}, minus the empty set: <b>${numE(answer)}</b>.`], { col: true, x: 1, L: ls, nw: [], lines: [5] }); }
    end([`Có <b>${num(answer)}</b> cách chọn.`, `<b>${numE(answer)}</b> choice${es(answer)}.`], ["29 giá trị × 2¹⁰ trạng thái: gần như <b>O(n)</b>.", "29 values × 2¹⁰ states: practically <b>O(n)</b>."], ["Giá trị nhỏ? Ít số nguyên tố, nên nhớ <b>tập số nguyên tố đã dùng</b>.", "Small values? Few primes, so remember <b>the set of primes used</b>."], { col: true, L: Lf, nw: [], lines: [5] });
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const sq = (x) => [4, 9, 25].some((p) => x % p === 0); cells("a", A, (v) => (!st.col ? "" : v === st.x ? (st.bad ? "red!" : "g1!") : sq(v) ? "red-" : v === 1 ? "g4" : "g0"), { max: 44, idx: false }); if (st.L) { note("n", ["tích đã tạo: số cách", "products made: ways"], { size: 12.5 }); chips("L", st.L.map((q) => `${q[0]}: ${q[1]}`), (_, i) => ((st.nw || []).includes(st.L[i][0]) ? "g2!" : "g3"), { size: 13.5, h: 27, min: 40 }); } else if (st.bad) note("n", ["có thừa số bình phương", "it holds a square factor"], { size: 12.5 }); }
    if (st.done) ans([`${out} cách`, `${outE} choice${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
