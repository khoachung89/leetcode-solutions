const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3589, Count Prime-Gap Balanced Subarrays. Fix the right end. The gap rule allows every start from some left border on, and needing two primes means starting no later than the second-to-last prime, so the good starts are one stretch. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 6, 5, 2, 9, 7, 5, 8], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5, 7], 3] },
    ex1: { name: ["Không có số nguyên tố", "No primes at all"], input: [[4, 6, 8, 9], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => [2, 3, 5, 7, 11, 4, 6, 1, 3, 5][r(0, 9)]), r(0, 6)];
  },
  code: [
    ["trái = 0,   tổng = 0", "left = 0,   total = 0"],
    ["với phải = 0 … n − 1:", "for right = 0 … n − 1:"],
    ["    nếu nums[phải] nguyên tố:   nhì = cuối,   cuối = phải", "    if nums[right] is prime:   second = last,   last = right"],
    ["        khi (nguyên tố lớn nhất − nhỏ nhất trong cửa sổ) > k:   trái += 1", "        while (largest − smallest prime in the window) > k:   left += 1"],
    ["    nếu nhì ≥ trái:   tổng += nhì − trái + 1", "    if second ≥ left:   total += second − left + 1"],
    ["return tổng", "return total"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = Math.max(...A), ip = Array(M + 1).fill(true); ip[0] = false; if (M >= 1) ip[1] = false; for (let p = 2; p * p <= M; p++) if (ip[p]) for (let j = p * p; j <= M; j += p) ip[j] = false; const pr = A.map((v) => ip[v]), X = [], N = [], T = []; let l = 0, la = -1, se = -1, s = 0; for (let q = 0; q < n; q++) { const l0 = l; if (pr[q]) { se = la; la = q; while (X.length && A[X.at(-1)] <= A[q]) X.pop(); X.push(q); while (N.length && A[N.at(-1)] >= A[q]) N.pop(); N.push(q); while (A[X[0]] - A[N[0]] > k) { l++; if (X[0] < l) X.shift(); if (N[0] < l) N.shift(); } } const ad = se >= l ? se - l + 1 : 0; s += ad; if (T.length < 18) T.push({ q, l, l0, se, ad, s, hi: X.length ? A[X[0]] : null, lo: N.length ? A[N[0]] : null }); } const answer = s, np = pr.filter(Boolean).length, ex = T.find((t) => t.ad);
    push(0, ["Đếm các đoạn có số nguyên tố gần nhau", "Count blocks whose primes are close"], [`Đoạn phải có <b>ít nhất hai số nguyên tố</b>, và số nguyên tố lớn nhất trừ nhỏ nhất <b>không quá ${num(k)}</b>.`, `A block needs <b>at least two primes</b>, with largest prime minus smallest <b>at most ${numE(k)}</b>.`], {});
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ex ? [`Ví dụ đoạn từ vị trí ${ex.se} tới ${ex.q}.`, `For example, positions ${ex.se} to ${ex.q}.`] : ["Không đoạn nào thỏa.", "No block qualifies."], ex ? { l: ex.se, q: ex.q } : {});
    push(1, ["Xét mọi đoạn?", "Check every block?"], ["Có tới <b>1,25 tỉ</b> đoạn khi n = 50.000.", "There are up to <b>1.25 billion</b> blocks for n = 50,000."], {});
    push(1, ["Số không nguyên tố có vướng gì không?", "Do the other numbers matter?"], ["Không ảnh hưởng hiệu, nhưng vẫn làm ra <b>đoạn khác nhau</b>, nên phải đếm vị trí.", "They do not change the gap but still make <b>different blocks</b>, so positions must be counted."], {});
    push(2, ["Cố định đầu phải", "Fix the right end"], ["Kéo đầu trái ra xa chỉ thêm số nguyên tố, hiệu <b>chỉ tăng</b>. Vậy các đầu trái tốt nằm liền nhau.", "Moving the left end out only adds primes, so the gap <b>only grows</b>. The good starts form one stretch."], { t: 0, lines: [0] });
    T.forEach((t) => { const mv = t.l > t.l0; push(2, [`Đầu phải ${t.q}, số ${num(A[t.q])}: thêm ${t.ad}`, `Right end ${t.q}, value ${numE(A[t.q])}: ${t.ad} more`], [`${mv ? `Hiệu quá lớn, trái dời tới ${t.l}. ` : ""}${t.ad ? `Bắt đầu được từ ${t.l} tới ${t.se}: <b>${t.ad}</b> đoạn.` : "Cửa sổ chưa có đủ hai số nguyên tố."}`, `${mv ? `The gap is too big, left moves to ${t.l}. ` : ""}${t.ad ? `Starts from ${t.l} to ${t.se}: <b>${t.ad}</b> block${es(t.ad)}.` : "The window lacks two primes."}`], { q: t.q, l: t.l, se: t.se, ad: t.ad, hi: t.hi, lo: t.lo, s: num(t.s), lines: [1, ...(pr[t.q] ? [2] : []), ...(mv ? [3] : []), ...(t.ad ? [4] : [])] }); });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> block${es(answer)}.`], ["Hai đầu chỉ tiến, max và min lấy từ hai hàng đợi đơn điệu: <b>O(n)</b>.", "Both ends only advance, with max and min from two monotonic queues: <b>O(n)</b>."], ["Hai điều kiện? Mỗi điều kiện cho một <b>khoảng đầu trái</b>, rồi lấy phần chung.", "Two conditions? Each gives a <b>range of starts</b>; take the overlap."], { lines: [5] });
    return { answer, steps, A, k, n, pr };
  },

  draw(st, g, { A, k, n, pr, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const on = st.q != null, mc = Math.min(48, (W - 10) / n), big = Math.max(...A) > 999; y += 4; const q = cells("a", A, (v, i) => { const inn = on && i >= st.l && i <= st.q; return (pr[i] ? "g3" : "") + (on && !inn ? "-" : i === st.q ? "!" : ""); }, { max: mc, h: 40, size: big ? 10 : 17 });
    if (on) { g.box("win", (q.X(st.l) + q.X(st.q)) / 2, q.y, q.X(st.q) - q.X(st.l) + mc - 1, 47, { r: 9, fill: "none", c: "g1", on: true, layer: 2 }); } y += 6;
    if (st.ad != null) { const c2 = Math.min(mc, (W - 10) / n); if (st.ad) { for (let i = st.l; i <= st.se; i++) { g.line("st" + i, q.X(i), y + 16, q.X(i), y + 3, { c: "g2", w: 3, arrow: true }); } g.text("sl", Math.max(74, Math.min(W - 74, (q.X(st.l) + q.X(st.se)) / 2)), y + 28, ["đầu trái tốt", "good starts"], { size: 13, bold: true, c: "g2" }); } y += 40; chips("z", [[`hiệu: ${st.hi == null || st.lo == null ? "0" : st.hi - st.lo} ≤ ${k}`, `gap: ${st.hi == null || st.lo == null ? "0" : st.hi - st.lo} ≤ ${k}`], [`tổng: ${st.s}`, `total: ${st.s}`]], (_, i) => (i ? "g4" : "g3")); } note("n", ["tím: số nguyên tố; khung cam: cửa sổ", "purple: primes; orange frame: the window"], { size: 13 }); }
    if (st.done) ans([`${answer} đoạn`, `${answer} block${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
