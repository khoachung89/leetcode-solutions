const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3304, Find the K-th Character in String Game I. The second half of the word is always a shifted copy of the first. Trace position k back through the halves: every jump out of a new half adds one letter shift, one per 1 bit of k - 1. Viewers play, pause, step or scrub, switch language, change speed and try random k from 2 to 32.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5] },
    ex1: { name: ["Luôn ở nửa mới", "Always in the new half"], input: [16] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 32)];
  },
  code: [
    "shifts = bin(k - 1).count(\"1\")",
    "return chr(ord(\"a\") + shifts % 26)",
  ],

  record([k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let word = [0]; while (word.length < k) word = [...word, ...word.map((v) => (v + 1) % 26)]; const T = Math.log2(word.length), ch = (v) => String.fromCharCode(97 + v), p0 = k - 1, full = word.map(ch), naive = ch(p0 % 26); let p = p0, s = 0; const path = [p0], bits = [];
    push(0, ["Từ tự dài gấp đôi", "The word keeps doubling"], ["Bắt đầu với “a”. Mỗi lượt nối thêm một <b>bản sao</b>, trong đó mỗi chữ <b>dời lên một bậc</b>: a, ab, abbc, abbcbccd…", "Start with “a”. Each round appends a <b>copy</b> with every letter <b>moved up by one</b>: a, ab, abbc, abbcbccd…"], { n: Math.min(8, full.length) });
    push(0, [`Chữ thứ ${k} là “${full[p0]}”`, `Letter number ${k} is “${full[p0]}”`], [`Đề đếm từ 1, nên đó là <b>vị trí ${p0}</b> khi đếm từ 0.`, `The problem counts from 1, so this is <b>position ${p0}</b> counting from 0.`], { n: full.length, hit: p0 });
    push(1, [`Dựng cả từ: ${num(full.length)} chữ`, `Build the whole word: ${numE(full.length)} letter${es(full.length)}`], [`Để lấy một chữ mà phải dựng cả từ. Bài khó hơn (3307) có k tới <b>10¹⁴</b>, không dựng nổi.`, `The whole word just to read one letter. The harder version (3307) has k up to <b>10¹⁴</b>, far too long to build.`], { n: full.length });
    push(1, ["Lần ngược về chữ “a” đầu tiên", "Trace back to the first “a”"], ["Chữ ở <b>nửa mới</b> là chữ ở nửa cũ dời lên <b>một bậc</b>. Cứ lùi về nửa cũ và đếm số lần dời.", "A letter in the <b>new half</b> is a letter of the old half moved up <b>once</b>. Keep stepping back and count the moves."], { n: full.length });
    push(2, [`Đứng ở vị trí ${p0}, dời 0 lần`, `Stand at position ${p0}, 0 moves`], [`Viết ${p0} dưới dạng nhị phân. Mỗi bit cho biết vị trí nằm ở <b>nửa mới (1)</b> hay <b>nửa cũ (0)</b>.`, `Write ${p0} in binary. Each bit says whether we are in the <b>new half (1)</b> or the <b>old half (0)</b>.`], { n: full.length, p, s, path: [...path], t: T, lines: [0] });
    for (let t = T - 1; t >= 0; t--) { const h = 2 ** t, up = p >= h, was = p; if (up) { p -= h; s++; path.push(p); } push(2, up ? [`Vị trí ${was} ở nửa mới: lùi về ${p}`, `Position ${was} is in the new half: back to ${p}`] : [`Vị trí ${was} ở nửa cũ: đứng yên`, `Position ${was} is in the old half: stay`], up ? [`${was} − ${h} = ${p}, bit ${h} là 1. Đã dời <b>${s}</b> lần.`, `${was} − ${h} = ${p}, bit ${h} is 1. Moves so far: <b>${s}</b>.`] : [`${was} nhỏ hơn ${h}, bit ${h} là 0. Vẫn <b>${s}</b> lần.`, `${was} is below ${h}, bit ${h} is 0. Still <b>${s}</b>.`], { n: full.length, p, s, path: [...path], h, t, was, up, lines: [0] }); }
    const answer = ch(s % 26); if (answer !== full[p0]) throw new Error("differs from the built word");
    push(2, [`“a” dời ${s} bậc là “${answer}”`, `“a” moved up ${s} is “${answer}”`], ["Số lần dời chính là <b>số bit 1 của k − 1</b>.", "The number of moves is <b>the count of 1 bits in k − 1</b>."], { n: full.length, p: 0, s, path: [...path], t: 0, all: 1, lines: [1] });
    end([`Chữ thứ ${k} là <b>${answer}</b>.`, `Letter number ${k} is <b>${answer}</b>.`], ["Chỉ đếm bit: <b>O(log k)</b> thời gian, <b>O(1)</b> bộ nhớ. Dựng từ thì mất O(k).", "Just count bits: <b>O(log k)</b> time, <b>O(1)</b> memory. Building the word takes O(k)."], ["Chuỗi tự <b>nhân đôi</b> thì nghĩ tới <b>nhị phân của vị trí</b>. Bài 779 và 1545 cũng lần ngược như vậy.", "When a string <b>doubles itself</b>, think of the <b>position in binary</b>. Problems 779 and 1545 trace back the same way."], { n: full.length, hit: p0, s, path: [...path], t: 0, all: 1, lines: [1] });
    return { answer, steps, full, T, p0 };
  },

  draw(st, g, { full, T, p0, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = Math.min(st.n, 32), rows = []; for (let i = 0; i < L; i += 8) rows.push(full.slice(i, Math.min(L, i + 8))); y += 4;
    const R = table("w", rows, (v, i, j) => { const q = i * 8 + j; if (q === st.hit) return "g2#"; if (st.path && !st.done) { if (st.up && q === st.was) return "g1!"; if (q === st.p) return "g3#"; if (st.h) return q >= 2 * st.h ? "line" : q >= st.h ? "g1" : "g0"; return st.path.includes(q) ? "g3" : "soft"; } return st.path && st.path.includes(q) ? "g3" : "soft"; }, { top: Array.from({ length: Math.min(8, L) }, (_, j) => String(j)), side: rows.map((_, i) => "+" + i * 8), sw: 34, max: 42, h: 34 });
    if (st.h) { y += 2; chips("l", [["nửa cũ", "old half"], ["nửa mới", "new half"]], (v, i) => (i ? "g1" : "g0"), { size: 13.5, h: 26, min: 76 }); }
    if (st.path && T) { y += 6; const C = Array.from({ length: T }, (_, j) => 2 ** (T - 1 - j)); table("b", [C.map((c) => (p0 & c ? 1 : 0))], (v, i, j) => { const t = T - 1 - j; return st.h && t === st.t ? (v ? "g1#" : "g0#") : t >= st.t ? (v ? "g1" : "g0") : "line"; }, { top: C.map(String), side: [`k − 1 = ${p0}`], sw: 82, max: 42, h: 34 }); }
    if (st.path && !st.done) { const m = st.s; y += 2; chips("c", Array.from({ length: m + 1 }, (_, i) => String.fromCharCode(97 + i)), (v, i) => (i === m ? "g2#" : "g2"), { size: 17, min: 34 }); }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
