const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3442, Maximum Difference Between Even and Odd Frequency I. The two choices are independent, so take the largest odd frequency and the smallest even one, never counting a letter that is absent. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 6 to 14 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["babacbabadbabc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaaaabbc"] },
    ex1: { name: ["Hiệu là số âm", "A negative difference"], input: ["abbbbcc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const m = r(2, 5), s = arr(r(6, 14), () => "abcde"[r(0, m - 1)]), c = [..."abcde"].map((x) => s.filter((v) => v === x).length).filter(Boolean); if (c.some((v) => v % 2) && c.some((v) => v % 2 === 0)) return [s.join("")]; }
  },
  code: [
    "freq = Counter(s).values()",
    "max_odd = max(v for v in freq if v % 2 == 1)",
    "min_even = min(v for v in freq if v % 2 == 0)",
    "return max_odd - min_even",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...new Set(s)].sort(), C = L.map((c) => [...s].filter((x) => x === c).length), S = []; let hi = -1, lo = -1; C.forEach((v, i) => { const odd = v % 2 === 1; let up = false; if (odd && (hi < 0 || v > C[hi])) { hi = i; up = true; } if (!odd && (lo < 0 || v < C[lo])) { lo = i; up = true; } S.push({ i, v, odd, up, hi, lo }); });
    const answer = C[hi] - C[lo]; let plain = -Infinity; for (const a of C) for (const b of C) if (a % 2 && b % 2 === 0) plain = Math.max(plain, a - b); if (plain !== answer) throw new Error("recorded run differs from trying every pair");
    const mx = Math.max(...C), mn = Math.min(...C), mi = C.indexOf(mx), ni = C.indexOf(mn), wrong = mx % 2 === 0 || mn % 2 === 1, d = (f) => `${f(C[hi])} − ${f(C[lo])} = <b>${f(answer)}</b>`, fin = { cnt: 1, i: C.length, hi, lo };
    push(0, ["Số lần lẻ trừ số lần chẵn", "An odd count minus an even count"], ["Chọn một chữ xuất hiện <b>số lần lẻ</b> và một chữ <b>có mặt</b> với <b>số lần chẵn</b>, để hiệu lẻ trừ chẵn <b>lớn nhất</b>.", "Pick a letter with an <b>odd count</b> and a letter that is <b>present</b> with an <b>even count</b>, so that odd minus even is <b>largest</b>."], { i: -1, hi: -1, lo: -1 });
    push(0, [`Hiệu lớn nhất: ${num(answer)}`, `The largest difference: ${numE(answer)}`], [`Chữ ${L[hi]} có ${num(C[hi])} lần, chữ ${L[lo]} có ${num(C[lo])} lần: ${d(num)}.`, `The letter ${L[hi]} appears ${numE(C[hi])} time${es(C[hi])} and ${L[lo]} appears ${numE(C[lo])} times: ${d(numE)}.`], fin);
    push(1, [`Lấy nhiều nhất trừ ít nhất: ${num(mx - mn)}?`, `Most minus least: ${numE(mx - mn)}?`], wrong ? [`Chữ ${L[mi]} có ${num(mx)} lần, chữ ${L[ni]} có ${num(mn)} lần, nhưng ${mx % 2 === 0 ? `${num(mx)} <b>không lẻ</b>` : ""}${mx % 2 === 0 && mn % 2 ? " và " : ""}${mn % 2 ? `${num(mn)} <b>không chẵn</b>` : ""}. Không được chọn vậy.`, `${L[mi]} appears ${numE(mx)} time${es(mx)} and ${L[ni]} appears ${numE(mn)} time${es(mn)}, but ${mx % 2 === 0 ? `${numE(mx)} is <b>not odd</b>` : ""}${mx % 2 === 0 && mn % 2 ? " and " : ""}${mn % 2 ? `${numE(mn)} is <b>not even</b>` : ""}. That choice is not allowed.`] : ["Ở đây tình cờ đúng, vì số nhiều nhất lẻ và số ít nhất chẵn. Thường thì không được như vậy.", "It happens to work here, since the largest count is odd and the smallest is even. Usually it is not so."], { cnt: 1, i: -1, hi: -1, lo: -1, wrong: wrong ? [mi, ni] : [] });
    push(1, ["Hai lựa chọn không dính gì nhau", "The two choices are independent"], ["Hiệu lớn nhất khi số bị trừ <b>lớn nhất có thể</b> và số trừ <b>nhỏ nhất có thể</b>. Tìm riêng từng số, không cần thử mọi cặp.", "The difference is largest when the first number is <b>as large as possible</b> and the second <b>as small as possible</b>. Find each alone, no need to try all pairs."], { cnt: 1, i: -1, hi: -1, lo: -1 });
    push(2, ["Đếm từng chữ", "Count each letter"], ["Chữ <b>vắng mặt</b> có 0 lần, mà 0 cũng là số chẵn. Đề không cho chọn nó, nên chỉ ghi những chữ có trong chuỗi.", "An <b>absent</b> letter has count 0, and 0 is even. It may not be chosen, so list only the letters in the string."], { cnt: 1, i: -1, hi: -1, lo: -1, run: 1, lines: [0] });
    S.forEach((q) => { const c = L[q.i]; push(2, q.odd ? [`Chữ ${c}: ${num(q.v)} lần, lẻ`, `Letter ${c}: ${numE(q.v)} time${es(q.v)}, odd`] : [`Chữ ${c}: ${num(q.v)} lần, chẵn`, `Letter ${c}: ${numE(q.v)} times, even`], q.odd ? [q.up ? `Số lẻ lớn nhất giờ là <b>${num(q.v)}</b>.` : `Không lớn hơn ${num(C[q.hi])}, bỏ qua.`, q.up ? `The largest odd count is now <b>${numE(q.v)}</b>.` : `Not larger than ${numE(C[q.hi])}, skip it.`] : [q.up ? `Số chẵn nhỏ nhất giờ là <b>${num(q.v)}</b>.` : `Không nhỏ hơn ${num(C[q.lo])}, bỏ qua.`, q.up ? `The smallest even count is now <b>${numE(q.v)}</b>.` : `Not smaller than ${numE(C[q.lo])}, skip it.`], { cnt: 1, i: q.i, hi: q.hi, lo: q.lo, run: 1, lines: [q.odd ? 1 : 2] }); });
    push(2, ["Trừ hai số vừa tìm được", "Subtract the two"], [`${d(num)}.`, `${d(numE)}.`], { ...fin, run: 1, lines: [3] });
    end([`Hiệu lớn nhất là <b>${num(answer)}</b>.${answer < 0 ? " Đáp án có thể âm." : ""}`, `The largest difference is <b>${numE(answer)}</b>.${answer < 0 ? " The answer may be negative." : ""}`], ["Một lượt đếm, rồi xem tối đa 26 chữ: <b>O(n)</b>.", "One pass to count, then at most 26 letters: <b>O(n)</b>."], ["Tối đa hóa a − b mà a và b <b>chọn độc lập</b>? Lấy a lớn nhất, b nhỏ nhất. Đừng quên loại chữ có 0 lần.", "Maximising a − b with a and b <b>chosen independently</b>? Take the largest a and the smallest b. And leave out the zero counts."], { ...fin, run: 1 });
    return { answer, steps, s, L, C, as: num(answer) };
  },

  draw(st, g, { s, L, C, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("s", [...s], () => "g0", { max: 40, h: 32, idx: false }); y += 8;
    if (st.cnt) { const B = bars("b", C, 90, (v, i) => (st.wrong && st.wrong.includes(i) ? "red" : i === st.hi ? "g2#" : i === st.lo ? "g3#" : i === st.i ? "g1" : i < st.i ? "soft" : "g0"), { max: 58 }); L.forEach((c, i) => { g.text("lt" + i, B.X(i), y + 6, c, { size: 16, bold: true, c: i === st.i ? "g1" : "ink" }); }); y += 20; note("ax", ["số lần xuất hiện của mỗi chữ", "how often each letter appears"], { size: 13.5, c: "soft" }); }
    if (st.run || st.hi >= 0) chips("c", [[`lẻ lớn nhất: ${st.hi < 0 ? "?" : C[st.hi]}`, `largest odd: ${st.hi < 0 ? "?" : C[st.hi]}`], [`chẵn nhỏ nhất: ${st.lo < 0 ? "?" : C[st.lo]}`, `smallest even: ${st.lo < 0 ? "?" : C[st.lo]}`]], (v, i) => ((i ? st.lo : st.hi) < 0 ? "line" : i ? "g3#" : "g2#"), { size: 14 });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
