const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2131, Longest Palindrome by Concatenating Two Letter Words. The result is made of two-letter blocks, and each block needs its mirror on the other side. So just count mirrored pairs, and let a single leftover double-letter word sit in the middle. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of two-letter words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ab", "gg", "ba", "cd", "gg", "tt", "gg", "ab"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["lc", "cl", "gg"]] },
    ex1: { name: ["Chỉ một chỗ ở giữa", "Only one place in the middle"], input: [["cc", "ll", "xx"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abc"[r(0, 2)] + "abc"[r(0, 2)])];
  },
  code: [
    ["đếm số lần xuất hiện của mỗi từ", "count each word"],
    ["từ xy với x < y:     thêm min(đếm[xy], đếm[yx]) cặp,     mỗi cặp dài 4", "a word xy with x < y:     add min(count[xy], count[yx]) pairs,     4 letters each"],
    ["từ xx:     thêm đếm[xx] / 2 cặp;     còn dư một từ thì có thể đứng giữa", "a word xx:     add count[xx] / 2 pairs;     a leftover may stand in the middle"],
    ["trả về độ dài,     cộng 2 nếu có từ đứng giữa", "return the length,     plus 2 if a word stands in the middle"],
  ],

  record([W0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); W0.forEach((w) => C.set(w, (C.get(w) || 0) + 1)); const sm = W0.length <= 14, rv = (w) => w[1] + w[0], L = [], T = [], used = []; let mid = null, len = 0; const take = (w, k) => { for (let i = 0; i < W0.length && k; i++) if (W0[i] === w && !used.includes(i)) { used.push(i); k--; } }; for (const [w, c] of C) { if (w[0] === w[1]) { const p = c >> 1, odd = c % 2 === 1, put = odd && mid === null; len += 4 * p; for (let z = 0; z < p && sm; z++) L.push(w); if (put) mid = w; if (sm) { take(w, 2 * p + (put ? 1 : 0)); T.push({ w, c, p, odd, put, db: true, L: [...L], mid, U: [...used], len: len + (mid ? 2 : 0) }); } } else if (w[0] < w[1] || !C.has(rv(w))) { const p = w[0] < w[1] ? Math.min(c, C.get(rv(w)) || 0) : 0; len += 4 * p; for (let z = 0; z < p && sm; z++) L.push(w); if (sm) { take(w, p); take(rv(w), p); T.push({ w, c, p, d: C.get(rv(w)) || 0, L: [...L], mid, U: [...used], len: len + (mid ? 2 : 0) }); } } } const answer = len + (mid ? 2 : 0), dbl = [...C].filter(([w, c]) => w[0] === w[1] && c % 2).length, F = sm ? { L: [...L], mid, U: [...used] } : {}, txt = sm ? L.join("") + (mid || "") + [...L].reverse().map(rv).join("") : "";
    push(0, ["Ghép từ hai chữ thành chuỗi đối xứng", "Join two-letter words into a palindrome"], ["Mỗi từ dùng nhiều nhất một lần, thứ tự tuỳ ý. Chuỗi đọc xuôi ngược như nhau, <b>dài nhất</b> có thể.", "Each word at most once, in any order. The string reads the same both ways, <b>as long as possible</b>."], {});
    push(0, [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], answer ? ["Mỗi từ bên trái có ảnh gương bên phải.", "Every word on the left has its mirror on the right."] : ["Không ghép được gì.", "Nothing can be built."], { ...F, fin: true });
    push(1, ["Từ như “gg” dùng được hết?", "Can all words like “gg” be used?"], dbl > 1 ? [`Có ${num(dbl)} loại từ hai chữ giống nhau bị dư một, nhưng <b>chính giữa chỉ có một chỗ</b>.`, `${numE(dbl)} double-letter words have a leftover, but <b>the middle has just one place</b>.`] : ["Không hẳn: chúng ghép với nhau từng đôi, còn <b>chính giữa chỉ có một chỗ</b>.", "Not always: they pair up among themselves, and <b>the middle has just one place</b>."], { hl: true });
    push(2, ["Chỉ là bài toán đếm", "It is only a counting problem"], ["Từ <b>xy</b> cần <b>yx</b> ở phía đối diện. Các cặp không ảnh hưởng nhau, nên lập được bao nhiêu cứ lập.", "A word <b>xy</b> needs <b>yx</b> on the opposite side. Pairs do not interfere, so make as many as possible."], { L: [], mid: null, U: [], lines: [0] });
    if (sm) T.slice(0, 12).forEach((t) => push(2, t.db ? [`${t.w}: có ${t.c}, lập ${t.p} cặp`, `${t.w}: ${t.c} there, ${t.p} pair${es(t.p)}`] : [`${t.w} và ${rv(t.w)}: ${t.p} cặp`, `${t.w} and ${rv(t.w)}: ${t.p} pair${es(t.p)}`], t.db ? (t.odd ? (t.put ? ["Còn dư một, cho <b>đứng giữa</b>.", "One is left over, it goes <b>in the middle</b>."] : ["Còn dư một, nhưng chỗ giữa <b>đã có từ khác</b>.", "One is left over, but the middle <b>is taken</b>."]) : ["Tự nó là ảnh gương của chính nó.", "It is its own mirror image."]) : [`Có ${t.c} và ${t.d}: lấy số nhỏ hơn.`, `There are ${t.c} and ${t.d}: take the smaller.`], { L: t.L, mid: t.mid, U: t.U, w: t.w, len: t.len, lines: [t.db ? 2 : 1] })); else push(2, ["Xét từng loại từ", "Go through the kinds of words"], ["Tối đa 26 × 26 loại.", "At most 26 × 26 kinds."], { lines: [1, 2] });
    end([`Dài nhất là <b>${num(answer)}</b>.`, `The longest is <b>${numE(answer)}</b>.`], ["Đếm một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Đối xứng? Nghĩ theo <b>cặp gương</b>, và một chỗ ở giữa.", "Symmetry? Think in <b>mirrored pairs</b> plus one middle place."], { ...F, fin: true, lines: [3] });
    return { answer, steps, W0: sm ? W0 : [], sm, txt, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { W0, sm, txt, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const U = st.U || []; chips("w", W0, (v, i) => { const w = W0[i], cur = st.w && (w === st.w || w === st.w[1] + st.w[0]); return U.includes(i) ? "g2" + (cur ? "!" : "") : cur ? "g1!" : st.hl && w[0] === w[1] ? "red" : st.fin ? "" : "g0"; }, { size: 16, h: 31, min: 40 }); if (st.L) { const Lw = st.L, m = Lw.length * 2 + (st.mid ? 1 : 0), all = Lw.concat(st.mid ? [st.mid] : [], [...Lw].reverse().map((w) => w[1] + w[0])); if (m) { const s = Math.min(50, (W - 10) / m), yc = y + 28; all.forEach((w, i) => { const d = Math.min(i, m - 1 - i), md = st.mid && i === (m - 1) / 2; g.box("p" + i, W / 2 + (i - (m - 1) / 2) * s, yc, s - 4, 38, { t: w, size: Math.min(18, s * 0.42), bold: true, r: 6, c: md ? "g1" : ["g0", "g3", "g4", "g2"][d % 4], fill: md ? "solid" : "tint" }); }); g.line("ms", W / 2, yc - 28, W / 2, yc + 28, { c: "soft", w: 1.6, dash: true, layer: 0 }); y = yc + 32; } } if (st.len != null) chips("l", [[`độ dài: ${st.len}`, `length: ${st.len}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
