const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3618, Split Array by Prime Indices. The only question is which indexes are prime. A sieve crosses out the multiples once for the whole range, and then a single signed sum gives the difference. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, -2, 7, 1, 3, 6, -5, 2, 8, 0, 3, 9, 1, -4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 5, 7, 0]] },
    ex1: { name: ["Không có chỉ số nguyên tố", "No prime index"], input: [[1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(6, 14), () => r(-9, 9))];
  },
  code: [
    ["nguyên tố[i] = đúng với mọi i ≥ 2      (0 và 1 thì không)", "prime[i] = true for every i ≥ 2      (0 and 1 are not)"],
    ["với p = 2, 3, …   khi p · p < n:", "for p = 2, 3, …   while p · p < n:"],
    ["    nếu nguyên tố[p]:   gạch p², p² + p, p² + 2p, …", "    if prime[p]:   cross out p², p² + p, p² + 2p, …"],
    ["với mỗi chỉ số i:", "for each index i:"],
    ["    hiệu += nums[i] nếu nguyên tố[i],   ngược lại hiệu −= nums[i]", "    diff += nums[i] if prime[i],   otherwise diff −= nums[i]"],
    ["return |hiệu|", "return |diff|"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, pr = Array.from({ length: n }, (_, i) => i > 1), S = []; for (let p = 2; p * p < n; p++) if (pr[p]) { const x = []; for (let j = p * p; j < n; j += p) { if (pr[j]) x.push(j); pr[j] = false; } if (S.length < 12) S.push({ p, x, pr: n < 40 ? [...pr] : [] }); } let a = 0, b = 0; A.forEach((v, i) => { if (pr[i]) a += v; else b += v; }); const answer = Math.abs(a - b), p0 = Array.from({ length: n }, (_, i) => i > 1), np = pr.filter(Boolean).length, sg = (f, v) => (v < 0 ? "(" + f + ")" : f);
    push(0, ["Chia mảng theo chỉ số", "Split the array by index"], ["Số nào đứng ở <b>chỉ số nguyên tố</b> thì vào nhóm A, còn lại vào nhóm B.", "Values at a <b>prime index</b> go to group A, all others to group B."], { pr });
    push(0, ["Lấy hiệu hai tổng, bỏ dấu", "Take the difference, ignoring the sign"], [`|${num(a)} − ${sg(num(b), b)}| = <b>${num(answer)}</b>.`, `|${numE(a)} − ${sg(numE(b), b)}| = <b>${numE(answer)}</b>.`], { pr, sum: true });
    push(1, ["Nhìn giá trị hay nhìn chỉ số?", "The value or the index?"], ["Chỉ số! Số 7 ở chỉ số 4 vẫn <b>không</b> vào nhóm A. Và 0, 1 không phải số nguyên tố.", "The index! A value 7 at index 4 does <b>not</b> join group A. And 0 and 1 are not prime."], { pr });
    push(1, ["Chia thử từng chỉ số?", "Test each index by division?"], ["Chạy được, nhưng làm lại nhiều việc. Cần cả dải số thì <b>sàng một lần</b> nhanh hơn.", "It works but repeats effort. For a whole range, <b>one sieve</b> is faster."], {});
    push(2, ["Lúc đầu coi mọi chỉ số từ 2 là nguyên tố", "Assume every index from 2 is prime"], ["Rồi gạch dần các bội số.", "Then cross out multiples."], { pr: p0, lines: [0] });
    S.forEach((q) => push(2, [`Gạch các bội của ${q.p}`, `Cross out multiples of ${q.p}`], q.x.length ? [`Bắt đầu từ ${q.p}² = ${q.p * q.p}. ${q.x.length < 9 ? `Gạch thêm: <b>${q.x.join(", ")}</b>.` : `Gạch thêm ${num(q.x.length)} số.`}`, `Start at ${q.p}² = ${q.p * q.p}. ${q.x.length < 9 ? `Newly crossed: <b>${q.x.join(", ")}</b>.` : `${numE(q.x.length)} newly crossed.`}`] : ["Không gạch thêm số nào.", "Nothing new to cross."], { pr: q.pr, p: q.p, x: q.x, lines: [1, 2] }));
    push(2, ["Sàng xong", "The sieve is done"], [`Còn lại <b>${num(np)}</b> chỉ số nguyên tố.`, `<b>${numE(np)}</b> prime ind${np === 1 ? "ex" : "exes"} remain${np === 1 ? "s" : ""}.`], { pr, lines: [1] });
    push(2, ["Cộng nhóm A, trừ nhóm B", "Add group A, subtract group B"], [`Hiệu = ${num(a)} − ${sg(num(b), b)} = <b>${num(a - b)}</b>.`, `diff = ${numE(a)} − ${sg(numE(b), b)} = <b>${numE(a - b)}</b>.`], { pr, sum: true, lines: [3, 4] });
    end([`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], ["Sàng gần như tuyến tính: <b>O(n log log n)</b>.", "The sieve is nearly linear: <b>O(n log log n)</b>."], ["Cần biết số nguyên tố trong <b>cả một dải</b>? Dùng sàng.", "Need primes over <b>a whole range</b>? Use a sieve."], { pr, sum: true, lines: [5] });
    return { answer, steps, A, n, a, b };
  },

  draw(st, g, { A, n, a, b, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sg = (v) => (v < 0 ? "−" + -v : String(v)); if (n > 40) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const w = n <= 8 ? n : Math.min(n, Math.max(7, Math.ceil(n / 3))), big = Math.max(...A.map(Math.abs)) > 9999, pr = st.pr, x = st.x || []; for (let i = 0; i < n; i += w) { cells("a" + i, A.slice(i, i + w).concat(Array(i ? Math.max(0, w - (n - i)) : 0).fill(null)).map((v) => (v == null ? "" : sg(v))), (v, q) => { const j = i + q; return j >= n ? "-" : !pr ? "" : j === st.p ? "g0!" : x.includes(j) ? "red!" : pr[j] ? "g0" : j < 2 || !st.lines || true ? (st.x || (st.lines && st.lines[0] === 0) ? "" : "g1") : ""; }, { max: 44, h: 38, size: big ? 9 : 17, base: i }); y += 2; } 
    if (pr) note("n", st.x ? ["xanh: còn là nguyên tố; đỏ: vừa gạch", "blue: still prime; red: just crossed out"] : st.lines && st.lines[0] === 0 ? ["xanh: chỉ số có thể là nguyên tố", "blue: the index may be prime"] : ["xanh: nhóm A, chỉ số nguyên tố; cam: nhóm B", "blue: group A, prime index; orange: group B"], { size: 13 }); }
    if (st.sum) { chips("z", [[`tổng A: ${sg(a)}`, `sum A: ${sg(a)}`], [`tổng B: ${sg(b)}`, `sum B: ${sg(b)}`]], (_, i) => "g" + i); } if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
