const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2186, Minimum Number of Steps to Make Two Strings Anagram II. Order does not matter, only how many of each letter there are. Letters can only be added, so each one costs exactly the difference of its two counts. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cocoa", "cacti"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcode", "coats"] },
    ex1: { name: ["Đã là đảo chữ sẵn", "Already anagrams"], input: ["night", "thing"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abcdef"[r(0, 5)]).join(""), arr(r(1, 9), () => "abcdef"[r(0, 5)]).join("")];
  },
  code: [
    ["lệch = 26 số 0", "diff = 26 zeros"],
    ["mỗi chữ trong s:   lệch[chữ] += 1", "each letter in s:   diff[letter] += 1"],
    ["mỗi chữ trong t:   lệch[chữ] −= 1", "each letter in t:   diff[letter] −= 1"],
    ["trả về tổng của |lệch[chữ]|", "return the sum of |diff[letter]|"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); [...s].forEach((c) => { if (!C.has(c)) C.set(c, [0, 0]); C.get(c)[0]++; }); [...t].forEach((c) => { if (!C.has(c)) C.set(c, [0, 0]); C.get(c)[1]++; }); const L = [...C].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([c, v]) => [c, v[0], v[1]]), answer = L.reduce((a, v) => a + Math.abs(v[1] - v[2]), 0), sm = L.length <= 11 && Math.max(...L.flatMap((v) => [v[1], v[2]])) <= 6 && s.length + t.length <= 30, ld = Math.abs(s.length - t.length), m = L.length;
    push(0, ["Biến hai chuỗi thành đảo chữ", "Turn two words into anagrams"], ["Mỗi bước <b>thêm một chữ</b> vào cuối một trong hai chuỗi. Cuối cùng hai bên phải có cùng số lượng mỗi chữ.", "Each step <b>adds one letter</b> to either word. In the end both need the same number of every letter."], { w: true });
    push(0, [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} step${es(answer)}`], answer ? ["Ô viền đứt là chữ thêm vào.", "Dashed tiles are the added letters."] : ["Hai bên đã cân bằng.", "Both sides already match."], { k: m, add: true });
    push(1, ["Chỉ so độ dài?", "Compare only the lengths?"], ld !== answer ? [`Độ dài lệch <b>${num(ld)}</b>, nhưng cần ${num(answer)} bước. Phải so <b>từng chữ cái</b>.`, `The lengths differ by <b>${numE(ld)}</b>, but ${numE(answer)} step${es(answer)} are needed. Compare <b>letter by letter</b>.`] : ["Lần này trùng, nhưng cùng độ dài vẫn có thể khác chữ.", "It agrees here, but equal lengths can still hide different letters."], { w: true });
    push(2, ["Chỉ đếm số lượng từng chữ", "Just count every letter"], ["Thứ tự không quan trọng. Đếm chữ của s ở <b>trên</b>, chữ của t ở <b>dưới</b>.", "Order is irrelevant. Letters of s go <b>above</b>, letters of t <b>below</b>."], { k: 0, lines: [0, 1, 2] });
    if (sm) { let tt = 0; const ml = L.map((v, i) => [v, i]), dd = ml.filter(([v]) => v[1] !== v[2]); dd.forEach(([v, i]) => { const d = Math.abs(v[1] - v[2]); tt += d; push(2, [`Chữ ${v[0]}: thêm ${d}`, `Letter ${v[0]}: add ${d}`], [`s có ${v[1]}, t có ${v[2]}. Chỉ được thêm nên phải thêm vào ${v[1] < v[2] ? "s" : "t"}. Tổng <b>${tt}</b>.`, `s has ${v[1]}, t has ${v[2]}. We can only add, so add to ${v[1] < v[2] ? "s" : "t"}. Total <b>${tt}</b>.`], { k: 0, D: dd.slice(0, dd.findIndex((q) => q[1] === i) + 1).map((q) => q[1]), i, add: true, tt, lines: [3] }); }); if (dd.length < m) push(2, [`${m - dd.length} chữ đã cân bằng`, `${m - dd.length} letter${es(m - dd.length)} already match`], ["Thêm vào cả hai bên chỉ <b>tốn bước vô ích</b>.", "Adding to both sides would only <b>waste steps</b>."], { k: m, add: true, tt, lines: [3] }); } else push(2, ["Cộng độ lệch của từng chữ", "Add up the differences"], ["Các chữ cái không ảnh hưởng nhau.", "Letters do not affect each other."], { lines: [3] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `At least <b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi chữ đếm một lần: <b>O(|s| + |t|)</b>.", "Each letter counted once: <b>O(|s| + |t|)</b>."], ["Đảo chữ? Chỉ so <b>bảng đếm</b>.", "Anagrams? Compare <b>counts</b> only."], { k: m, add: true, lines: [3] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", L: sm ? L : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, t, L, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(words too long to draw)"]); else if (st.w) { const row = (k, w, Y, c) => { const q = Math.min(34, (W - 46) / Math.max(s.length, t.length)); g.text("l" + k, 20, Y, k, { size: 16, bold: true, c }); [...w].forEach((ch, i) => g.box(k + i, 46 + (i + 0.5) * q, Y, q - 5, 32, { t: ch, size: 17, bold: true, r: 6, c, fill: "tint" })); }; row("s", s, y + 22, "g0"); row("t", t, y + 66, "g1"); y += 92; } else { const m = L.length, cw = Math.min(36, (W - 40) / m), up = Math.max(...L.map((v) => Math.max(v[1], v[2]))), h = 25, x0 = W / 2 + 10 - (cw * m) / 2, mid = y + 12 + up * h + 16; g.text("ls", x0 - 14, mid - 16 - h / 2, "s", { size: 16, bold: true, c: "g0" }); g.text("lt", x0 - 14, mid + 16 + h / 2, "t", { size: 16, bold: true, c: "g1" }); L.forEach(([c, a, b], i) => { const X = x0 + (i + 0.5) * cw, done = i < st.k || (st.D && st.D.includes(i)), cur = st.i === i; g.text("c" + i, X, mid, c, { size: 17, bold: true, c: cur ? "red" : "ink" }); for (let z = 0; z < Math.max(a, b); z++) { if (z < a || (st.add && done)) g.box(`u${i}_${z}`, X, mid - 16 - (z + 0.5) * h, cw - 6, h - 4, { t: z < a ? "" : "+", size: 14, bold: true, r: 4, c: z < a ? "g0" : "g2", fill: z < a ? "solid" : "tint", dash: z >= a, on: z >= a && cur }); if (z < b || (st.add && done)) g.box(`w${i}_${z}`, X, mid + 16 + (z + 0.5) * h, cw - 6, h - 4, { t: z < b ? "" : "+", size: 14, bold: true, r: 4, c: z < b ? "g1" : "g2", fill: z < b ? "solid" : "tint", dash: z >= b, on: z >= b && cur }); } }); y = mid + 16 + up * h + 10; if (st.tt != null) chips("t", [[`tổng: ${st.tt}`, `total: ${st.tt}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} bước`, `${outE} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
