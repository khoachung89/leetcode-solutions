const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3233, Find the Count of Numbers Which Are Not Special. Divisors come in pairs, so an odd number of them means a perfect square, and exactly three means the square of a prime. Sieve the primes up to the root and take their squares away. Viewers play, pause, step or scrub, switch language, change speed and try random short ranges of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 38] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 16] },
    ex1: { name: ["Không có số đặc biệt nào", "No special number at all"], input: [10, 24] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 25); return [a, a + r(0, 40 - a)];
  },
  code: [
    ["sàng các số nguyên tố p tới √r", "sieve the primes p up to √r"],
    ["đặc biệt = 0", "special = 0"],
    ["với mỗi số nguyên tố p:", "for each prime p:"],
    ["    nếu l ≤ p² ≤ r:   đặc biệt += 1", "    if l ≤ p² ≤ r:   special += 1"],
    ["trả về (r − l + 1) − đặc biệt", "return (r − l + 1) − special"],
  ],

  record([l, r]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lim = Math.floor(Math.sqrt(r)), pr = Array(lim + 2).fill(true), S = [], sm = r <= 40; let k = 0; for (let p = 2; p <= lim; p++) if (pr[p]) { if (p * p >= l) { k++; if (sm) S.push(p * p); } for (let q = p * p; q <= lim; q += p) pr[q] = false; } const answer = r - l + 1 - k, dv = (x) => Array.from({ length: x - 1 }, (_, i) => i + 1).filter((d) => x % d === 0), ord = [];
    push(0, [`Đếm các số không đặc biệt từ ${num(l)} tới ${num(r)}`, `Count what is not special, ${numE(l)} to ${numE(r)}`], ["Số đặc biệt có <b>đúng hai</b> ước khác chính nó. Ví dụ 9 có 1 và 3.", "A special number has <b>exactly two</b> divisors besides itself. 9 has 1 and 3, for example."], {});
    push(0, [`Có ${num(answer)} số không đặc biệt`, `${numE(answer)} ${answer === 1 ? "is" : "are"} not special`], sm && S.length ? [`Số đặc biệt trong đoạn: <b>${S.join(", ")}</b>.`, `Special in this range: <b>${S.join(", ")}</b>.`] : [`Trong đoạn có ${num(k)} số đặc biệt.`, `The range holds ${numE(k)} special number${es(k)}.`], { S });
    push(1, ["Đếm ước của từng số?", "Count the divisors of every number?"], ["Đoạn có thể dài tới <b>một tỉ</b> số.", "The range may hold <b>a billion</b> numbers."], {});
    push(2, ["Ước đi theo cặp", "Divisors come in pairs"], ["Hai ước cộng chính nó là 3 ước, một số <b>lẻ</b>. Chỉ <b>số chính phương</b> q² mới có số ước lẻ.", "Two plus itself makes 3, an <b>odd</b> count. Only <b>perfect squares</b> q² have an odd count."], { sq: true, lines: [0] });
    if (sm) for (let q = 2; q <= lim; q++) { const x = q * q, D = dv(x), ok = D.length === 2, inr = x >= l; push(2, ok ? [`q = ${q} là số nguyên tố: ${x} đặc biệt`, `q = ${q} is prime: ${x} is special`] : [`q = ${q} không nguyên tố: ${x} thì không`, `q = ${q} is not prime: ${x} is not`], [`${x} có các ước ${D.join(", ")}.${ok ? (inr ? " <b>Trừ nó ra</b>." : ` Nhưng nó nhỏ hơn ${l}, <b>bỏ qua</b>.`) : " <b>Quá nhiều ước</b>."}`, `${x} has divisors ${D.join(", ")}.${ok ? (inr ? " <b>Take it out</b>." : ` But it is below ${l}, <b>so skip it</b>.`) : " <b>Too many</b>."}`], { sq: true, q, S: S.filter((v) => v <= x), lines: ok ? [2, 3] : [0] }); } else push(2, ["Sàng số nguyên tố tới √r", "Sieve the primes up to √r"], ["√r không quá <b>31.623</b>.", "√r is at most <b>31,623</b>."], { lines: [0, 1, 2, 3] });
    end([`${num(r - l + 1)} − ${num(k)} = <b>${num(answer)}</b>.`, `${numE(r - l + 1)} − ${numE(k)} = <b>${numE(answer)}</b>.`], ["Chỉ sàng tới √r: <b>O(√r log log r)</b>.", "The sieve stops at √r: <b>O(√r log log r)</b>."], ["Hỏi về <b>số lượng ước</b>? Hãy ghép cặp ước d và x / d.", "A question about <b>how many divisors</b>? Pair up d with x / d."], { S, lines: [4] });
    return { answer, steps, l, r, sm, lim };
  },

  draw(st, g, { l, r, sm, lim, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đoạn quá dài để vẽ)", "(range too long to draw)"]); else { const S = new Set(st.S || []), rows = []; for (let a = 1; a <= r; a += 8) rows.push(Array.from({ length: 8 }, (_, i) => (a + i <= r ? a + i : null))); table("t", rows, (v) => { const q = Math.round(Math.sqrt(v)), sq = st.sq && v > 1 && q * q === v; return S.has(v) ? "red!" : st.q && v === st.q * st.q ? "g1!" : sq ? (v < l ? "g3~" : "g3") : v < l ? "-" : st.done || st.part === 0 ? "g0" : ""; }, { max: 38, h: 28 }); if (st.sq && lim > 1) { note("n", ["q, với q² ≤ r:", "q, where q² ≤ r:"], { size: 13 }); chips("q", Array.from({ length: lim - 1 }, (_, i) => i + 2), (v) => { let p = true; for (let d = 2; d < v; d++) if (v % d === 0) p = false; return st.q && v <= st.q ? (p ? "red" : "") + (v === st.q ? "!" : "") : "g3"; }, { min: 32 }); } }
    if (st.done) ans([`${answer} số`, `${answer} number${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
