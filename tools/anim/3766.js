const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3766, Minimum Operations to Make Binary Palindrome. Binary palindromes are rare, since the first half decides the rest. Write them all down once in order, then each number only compares its two neighbours in that list. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 20, 12, 38]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4]] },
    ex1: { name: ["Đã đối xứng sẵn", "Already palindromes"], input: [[3, 5, 9, 15, 17]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(1, 70))];
  },
  code: [
    ["ds = [0]", "pals = [0]"],
    ["với độ dài L = 1, 2, 3, …:", "for length L = 1, 2, 3, …:"],
    ["    với mỗi nửa đầu h có ⌈L / 2⌉ bit, bắt đầu bằng 1:", "    for each first half h of ⌈L / 2⌉ bits starting with 1:"],
    ["        thêm vào ds:  h ghép với phần soi gương của nó", "        append to pals:  h followed by its mirror image"],
    ["với mỗi số x:", "for each number x:"],
    ["    i = vị trí đầu tiên có ds[i] ≥ x  (tìm nhị phân)", "    i = first place with pals[i] ≥ x  (binary search)"],
    ["    kết quả = min(ds[i] − x,  x − ds[i − 1])", "    result = min(pals[i] − x,  x − pals[i − 1])"],
    ["return các kết quả", "return all results"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [0], E = [0], top = Math.max(...A); for (let L = 1; P.at(-1) < top; L++) { const h = (L + 1) >> 1; for (let v = 1 << (h - 1); v < 1 << h; v++) { const s = v.toString(2); P.push(parseInt(s + [...(L % 2 ? s.slice(0, -1) : s)].reverse().join(""), 2)); } E.push(P.length); } const Q = A.map((x) => { let a = 0, b = P.length; while (a < b) { const m = (a + b) >> 1; P[m] >= x ? (b = m) : (a = m + 1); } const up = P[a], lo = a ? P[a - 1] : null; return { x, i: a, up, lo, r: Math.min(up - x, lo === null ? Infinity : x - lo) }; }), answer = Q.map((q) => q.r), bi = (v) => v.toString(2), f = Q.find((q) => q.r) || Q[0];
    push(0, ["Đọc xuôi ngược như nhau", "The same read backwards"], [`Tăng hoặc giảm 1 mỗi bước, đến khi dạng <b>nhị phân</b> của số đối xứng. Ví dụ ${f.x} = ${bi(f.x)}${f.r ? "" : ", đã đối xứng"}.`, `Add or subtract 1 per step until the <b>binary</b> form is a palindrome. For instance ${f.x} = ${bi(f.x)}${f.r ? "" : ", already one"}.`], { q: Q.indexOf(f) });
    push(0, [`Kết quả: ${answer.slice(0, 10).join(", ")}${answer.length > 10 ? ", …" : ""}`, `Result: ${answer.slice(0, 10).join(", ")}${answer.length > 10 ? ", …" : ""}`], ["Mỗi số trả về <b>số bước ít nhất</b> của riêng nó.", "Each number gets <b>its own minimum</b>."], { t: A.length });
    push(1, ["Thử x ± 1, x ± 2, …?", "Try x ± 1, x ± 2, …?"], ["Số đối xứng thưa dần: số L bit thì hai số liền nhau cách cỡ <b>2^(L/2)</b>.", "Palindromes thin out: with L bits, neighbours lie about <b>2^(L/2)</b> apart."], { q: Q.indexOf(f) });
    push(1, ["Chỉ tìm về một phía?", "Search one side only?"], ["Không đủ: số gần nhất có thể ở <b>dưới</b> hoặc <b>trên</b> x.", "Not enough: the nearest may lie <b>below</b> or <b>above</b> x."], { q: Q.indexOf(f) });
    push(2, ["Nửa đầu quyết định nửa sau", "The first half decides the second"], ["Chọn nửa đầu rồi <b>soi gương</b> là ra số đối xứng, nên chúng <b>rất ít</b>.", "Pick the first half and <b>mirror</b> it. So there are <b>very few</b> palindromes."], { pn: 1, lines: [0] });
    for (let L = 1; L < Math.min(E.length, 6); L++) push(2, [`Độ dài ${L} bit: ${E[L] - (L > 1 ? E[L - 1] : 1)} số`, `Length ${L} bit${es(L)}: ${E[L] - (L > 1 ? E[L - 1] : 1)} number${es(E[L] - (L > 1 ? E[L - 1] : 1))}`], [`<b>${P.slice(L > 1 ? E[L - 1] : 1, E[L]).map((v) => `${bi(v)} = ${v}`).join(", ")}</b>.`, `<b>${P.slice(L > 1 ? E[L - 1] : 1, E[L]).map((v) => `${bi(v)} = ${v}`).join(", ")}</b>.`], { pn: E[L], L, pf: L > 1 ? E[L - 1] : 1, lines: [1, 2, 3] });
    if (E.length > 6) push(2, ["Cứ thế với các độ dài lớn hơn", "And so on for longer lengths"], [`Đủ tới khi có số ≥ ${top}: <b>${P.length}</b> số, <b>đã theo thứ tự tăng</b>.`, `Until one is ≥ ${top}: <b>${P.length}</b> numbers, <b>already in increasing order</b>.`], { pn: P.length, lines: [1, 2, 3] });
    Q.slice(0, 9).forEach((q, j) => push(2, q.up === q.x ? [`${q.x} = ${bi(q.x)}`, `${q.x} = ${bi(q.x)}`] : [`${q.x} nằm giữa ${q.lo} và ${q.up}`, `${q.x} lies between ${q.lo} and ${q.up}`], q.up === q.x ? ["Có sẵn trong danh sách: <b>0</b> bước.", "It is in the list: <b>0</b> steps."] : [`Xuống ${q.x} − ${q.lo} = ${q.x - q.lo}, lên ${q.up} − ${q.x} = ${q.up - q.x}. Chọn <b>${q.r}</b>.`, `Down ${q.x} − ${q.lo} = ${q.x - q.lo}, up ${q.up} − ${q.x} = ${q.up - q.x}. Take <b>${q.r}</b>.`], { q: j, t: j + 1, lines: [4, 5, 6] }));
    end([`<b>[${answer.slice(0, 12).join(", ")}${answer.length > 12 ? ", …" : ""}]</b>`, `<b>[${answer.slice(0, 12).join(", ")}${answer.length > 12 ? ", …" : ""}]</b>`], ["Lập danh sách một lần, mỗi số <b>một lần tìm nhị phân</b>.", "Build the list once, then <b>one binary search</b> per number."], ["Số đặc biệt mà hiếm? <b>Sinh sẵn tất cả</b> rồi tra.", "Special numbers that are rare? <b>Generate them all</b>, then look up."], { t: A.length, lines: [7] });
    return { answer, steps, A, P, Q, n: A.length };
  },

  draw(st, g, { A, P, Q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bi = (v) => v.toString(2); note("an", ["mảng nums", "nums"], { size: 13 }); cells("a", A.slice(0, 9), (v, i) => (i === st.q ? "g0!" : i < (st.t || 0) ? "g0" : ""), { max: 48, h: 34, idx: false });
    if (st.pn) { note("pn", ["danh sách số đối xứng", "the list of palindromes"], { size: 13 }); chips("p", P.slice(0, Math.min(st.pn, 26)).concat(st.pn > 26 ? ["…"] : []), (v, i) => (st.pf != null && i >= st.pf ? "g2!" : "g2"), { size: 13, h: 25, min: 30 }); if (st.L) { const L = st.L, F = P.slice(st.pf, st.pn), m = Math.min(F.length, 4), pr = Math.min(m, 2), cc = Math.min(26, ((W - 10) / pr - 16) / L), hf = (L + 1) >> 1; note("mn", ["cam: nửa đầu; tím: phần soi gương", "orange: first half; purple: mirror"], { size: 13 }); F.slice(0, m).forEach((v, q) => [...bi(v)].forEach((b, a) => g.box(`m${q}_${a}`, W / 2 + (q % 2 - (pr - 1) / 2) * (L * cc + 16) + (a - (L - 1) / 2) * cc, y + 16 + (q >> 1) * 33, cc - 3, 26, { t: b, size: Math.min(15, cc * 0.7), bold: true, r: 4, ...look(a < hf ? "g1" : "g3") }))); y += 36 + (m > 2 ? 33 : 0); } }
    if (st.q != null) { const q = Q[st.q], same = q.up === q.x, R = same ? [[q.x, ["số x", "x"], "g2!"]] : [[q.up, ["trên", "above"], q.up - q.x === q.r ? "g2!" : "g2"], [q.x, ["số x", "x"], "g0!"], [q.lo, ["dưới", "below"], q.x - q.lo === q.r ? "g2!" : "g2"]], L = Math.max(...R.map((o) => bi(o[0]).length)), c = Math.min(30, (W - 150) / L), x0 = 78 + (W - 150 - c * L) / 2; y += 4; R.forEach(([v, lb, l], r) => { const yy = y + 17 + r * 36, s = bi(v); g.text("rl" + r, 38, yy, [`${lb[0]}: ${v}`, `${lb[1]}: ${v}`], { size: 14, bold: true }); [...s].forEach((b, a) => g.box(`b${r}_${a}`, x0 + (L - s.length + a + 0.5) * c, yy, c - 4, 28, { t: b, size: Math.min(16, c * 0.7), bold: true, r: 5, ...look(l.replace("!", v === q.x || Math.abs(v - q.x) === q.r ? "!" : "")) })); if (v !== q.x || same) g.text("d" + r, W - 36, yy, [`${Math.abs(v - q.x)} bước`, `${Math.abs(v - q.x)} step${Math.abs(v - q.x) === 1 ? "" : "s"}`], { size: 14, bold: Math.abs(v - q.x) === q.r, c: Math.abs(v - q.x) === q.r ? "g2" : undefined }); }); y += R.length * 36 + 4; }
    if (st.t) { note("rn", ["kết quả", "results"], { size: 13 }); cells("z", A.slice(0, 9).map((_, i) => (i < st.t ? answer[i] : "")), (v, i) => (i >= st.t ? "~" : i === st.q ? "g2!" : "g2"), { max: 48, h: 32, idx: false }); }
    if (st.done) ans("[" + answer.slice(0, 9).join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
