const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3164, Find the Number of Good Pairs II. Divide the first list by k and count the quotients. Then for each distinct b walk over its multiples b, 2b, 3b and add up the counts there, which takes a harmonic number of steps in total. Viewers play, pause, step or scrub, switch language, change speed and try random two short lists and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 6, 24, 9, 18, 5, 12], [2, 3, 2, 1], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4, 12], [2, 4], 3] },
    ex1: { name: ["Không số nào chia hết cho k", "Nothing divisible by k"], input: [[5, 7], [1, 2], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 4); return [arr(r(3, 7), () => (r(0, 4) ? k * r(1, 10) : r(1, 30))), arr(r(2, 5), () => r(1, 5)), k];
  },
  code: [
    ["với mỗi a trong mảng 1 mà chia hết cho k:   đếm[a / k] += 1", "for each a in list 1 divisible by k:   count[a / k] += 1"],
    ["cặp = 0", "pairs = 0"],
    ["với mỗi giá trị b khác nhau trong mảng 2,   xuất hiện t lần:", "for each distinct b in list 2,   appearing t times:"],
    ["    gộp = đếm[b] + đếm[2b] + đếm[3b] + …", "    hits = count[b] + count[2b] + count[3b] + …"],
    ["    cặp += gộp × t", "    pairs += hits × t"],
    ["trả về cặp", "return pairs"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Q = A.map((a) => (a % k === 0 ? a / k : 0)), M = Q.reduce((a, b) => Math.max(a, b), 0), C = new Uint32Array(M + 1), cb = new Map(), sm = A.length <= 9 && B.length <= 7 && M <= 12 && A.every((a) => a < 1000); for (const q of Q) if (q) C[q]++; for (const b of B) cb.set(b, (cb.get(b) || 0) + 1); const T = []; let answer = 0; for (const [b, t] of cb) { let h = 0; for (let x = b; x <= M; x += b) h += C[x]; answer += h * t; if (sm) T.push({ b, t, h, a: answer }); }
    push(0, [`a phải chia hết cho b × ${num(k)}`, `a must be divisible by b × ${numE(k)}`], ["Lấy a ở mảng 1, b ở mảng 2. Đếm số cặp <b>chia hết</b>.", "Take a from list 1 and b from list 2. Count the pairs <b>that divide</b>."], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} pair${es(answer)}`], ["Các số trùng nhau vẫn được tính riêng.", "Equal numbers count separately."], {});
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["Mỗi mảng tới 100.000 số: <b>10 tỉ</b> cặp.", "Each list has up to 100,000 numbers: <b>10 billion</b> pairs."], {});
    push(2, [`Chia mảng 1 cho ${num(k)} trước`, `Divide list 1 by ${numE(k)} first`], [`Số nào không chia hết cho ${num(k)} thì <b>bỏ luôn</b>. Còn lại chỉ cần: thương là bội của b.`, `Numbers not divisible by ${numE(k)} <b>are out</b>. What is left: the quotient must be a multiple of b.`], { q: true, lines: [0, 1] });
    T.forEach((t) => push(2, [`b = ${t.b}: xem các bội của ${t.b}`, `b = ${t.b}: visit the multiples of ${t.b}`], [`Có ${num(t.h)} số ở các bội.${t.t > 1 ? ` b xuất hiện ${t.t} lần: ${t.h} × ${t.t}.` : ""} <b>Thêm ${num(t.h * t.t)}</b> cặp.`, `The multiples hold ${numE(t.h)}.${t.t > 1 ? ` This b appears ${t.t} times: ${t.h} × ${t.t}.` : ""} <b>Add ${numE(t.h * t.t)}</b>.`], { ...t, q: true, lines: [2, 3, 4] })); if (!sm) push(2, ["Với mỗi b, nhảy qua các bội", "For each b, hop over its multiples"], ["Tổng số bước cỡ M ln M.", "About M ln M hops in total."], { lines: [2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], ["M/1 + M/2 + M/3 + … bước: <b>O(n + m + M log M)</b>.", "M/1 + M/2 + M/3 + … hops: <b>O(n + m + M log M)</b>."], ["Hỏi về ước số? Thử <b>đi theo các bội</b> thay vì phân tích ước.", "A question on divisors? Try <b>walking the multiples</b> instead."], { q: true, a: answer, lines: [5] });
    return { answer, steps, A, B, k, Q: sm ? Q : [], M, C: sm ? [...C] : [], sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, B, k, Q, M, C, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const hit = (q) => st.b && q && q % st.b === 0; note("n1", ["mảng 1:", "list 1:"], { size: 13 }); cells("a", A, (_, i) => (st.q ? (Q[i] ? (hit(Q[i]) ? "g2!" : "g0") : "red-") : ""), { max: 42, h: 32, idx: false }); if (st.q) { note("nq", [`chia cho ${k}:`, `divided by ${k}:`], { size: 13 }); cells("q", Q.map((q) => q || "✗"), (_, i) => (Q[i] ? (hit(Q[i]) ? "g2!" : "g0") : "red-"), { max: 42, h: 26, idx: false }); } note("n2", ["mảng 2:", "list 2:"], { size: 13 }); cells("b", B, (v) => (st.b ? (v === st.b ? "g1!" : "-") : "g1"), { max: 42, h: 32, idx: false }); if (st.q && M) { note("nc", ["có bao nhiêu thương bằng 1, 2, 3, …:", "how many quotients equal 1, 2, 3, …:"], { size: 13 }); const u = Math.min(32, (W - 6) / M), y1 = y + 13; for (let x = 1; x <= M; x++) { const X = W / 2 + (x - (M + 1) / 2) * u; g.box("c" + x, X, y1, u - 4, 26, { t: C[x] || "", size: 15, bold: true, r: 5, ...look(hit(x) ? (C[x] ? "g2!" : "g2~") : C[x] ? "g0" : "") }); g.text("cx" + x, X, y1 + 22, x, { size: 11.5, c: hit(x) ? "ink" : "soft", bold: hit(x) }); } y = y1 + 34; } if (st.a != null) chips("z", [[`số cặp: ${st.a}`, `pairs: ${st.a}`]], () => "g4"); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
