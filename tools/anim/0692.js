const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 692, Top K Frequent Words. Count every word once, then sort with two rules at the same time: more often comes first, and on a tie the alphabet decides. The first k are the answer. Viewers play, pause, step or scrub, switch language, change speed and try random up to fourteen words out of a small vocabulary.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["tea", "jam", "egg", "tea", "bun", "egg", "jam", "tea", "egg", "bun", "ham"], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["i", "love", "leetcode", "i", "love", "coding"], 2] },
    ex1: { name: ["Từ này là phần đầu của từ kia", "One word begins another"], input: [["aaa", "aa", "a", "aa"], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const D = ["ant", "bee", "cat", "cow", "dog", "eel", "fly"].slice(0, r(1, 7)), w = arr(r(1, 14), () => D[r(0, D.length - 1)]); return [w, r(1, new Set(w).size)];
  },
  code: [
    ["đếm mỗi từ xuất hiện bao nhiêu lần", "count how often each word occurs"],
    ["so hai từ a và b:", "to compare words a and b:"],
    ["    khác số lần:     nhiều hơn đứng trước", "    different counts:     the larger goes first"],
    ["    bằng số lần:     theo bảng chữ cái", "    equal counts:     alphabetical order"],
    ["sắp theo cách so đó,     lấy k từ đầu", "sort by this rule,     take the first k"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = {}, D = []; A.forEach((w) => { if (!(w in C)) { C[w] = 0; D.push(w); } C[w]++; }); const m = D.length, n = A.length, by = D.slice().sort((a, b) => C[b] - C[a]), so = D.slice().sort((a, b) => C[b] - C[a] || (a < b ? -1 : 1)), answer = so.slice(0, k), nv = by.slice(0, k), bad = nv.join() !== answer.join(), sm = m <= 8 && n <= 18 && D.every((w) => w.length <= 9), I = (o) => D.map((w) => o.indexOf(w)), part = (q) => { const c = {}; A.slice(0, q).forEach((w) => { c[w] = (c[w] || 0) + 1; }); return D.map((w) => c[w] || 0); }, full = D.map((w) => C[w]), Q = n > 5 ? [Math.ceil(n / 3), Math.ceil((2 * n) / 3), n] : [n], id = D.map((_, i) => i), ls = (o) => o.slice(0, 8).join(", ") + (o.length > 8 ? ", …" : "");
    push(0, [`${num(k)} từ gặp nhiều nhất`, `The ${numE(k)} most frequent word${es(k)}`], ["Xếp từ nhiều xuống ít. Hai từ gặp <b>số lần như nhau</b> thì từ đứng trước trong bảng chữ cái lên trước.", "Ordered from most to least. Words that occur <b>equally often</b> go in alphabetical order."], { c: D.map(() => 0), p: id, r: 0 });
    push(0, [`Đáp án: ${ls(answer)}`, `The answer: ${ls(answer)}`], [`Có ${num(m)} từ khác nhau trong ${num(n)} từ.`, `There ${m === 1 ? "is" : "are"} ${numE(m)} different word${es(m)} among ${numE(n)}.`], { c: full, p: I(so), r: 0, tk: k });
    push(1, ["Chỉ sắp theo số lần?", "Sort by count alone?"], bad ? [`Ra ${ls(nv)}: <b>sai</b>. Các từ bằng nhau về số lần đứng theo thứ tự tình cờ. Còn đếm lại từ đầu cho từng từ thì tốn n² bước.`, `That gives ${ls(nv)}: <b>wrong</b>. Words with equal counts end up in a random order. And recounting for every word takes n² steps.`] : ["Ở đây may mắn đúng, nhưng các từ bằng nhau về số lần đứng theo thứ tự tình cờ. Còn đếm lại từ đầu cho từng từ thì tốn n² bước.", "Lucky here, but words with equal counts end up in a random order. And recounting for every word takes n² steps."], { c: full, p: I(by), r: 0, tk: k, bad: bad ? 1 : 0 });
    push(2, ["Đếm trước, rồi sắp với hai luật", "Count first, then sort by two rules"], ["Đi một lượt để đếm. Sau đó so hai từ bằng <b>số lần trước</b>, chỉ khi bằng nhau mới so <b>chữ cái</b>. Hai luật ngược chiều: số lần giảm dần, chữ cái tăng dần.", "One pass to count. Then compare two words by <b>count first</b>, and only on a tie by <b>letters</b>. The rules run opposite ways: counts go down, letters go up."], { c: D.map(() => 0), p: id, r: 0, lines: [0] });
    if (sm) Q.forEach((q, i) => push(2, [`Đếm ${q === n ? "xong" : `tới từ thứ ${q}`}`, q === n ? "Counting is done" : `Count up to word ${q}`], [q === n ? "Mỗi thanh là số lần gặp." : "Gặp từ nào thì thanh của từ đó dài thêm.", q === n ? "Each bar shows how often a word occurs." : "Whenever a word appears, its bar grows."], { c: part(q), p: id, r: q, lines: [0] })); else push(2, ["Đếm một lượt", "Count in one pass"], [`${num(n)} từ.`, `${numE(n)} words.`], { c: full, p: id, r: n, lines: [0] });
    push(2, ["Sắp theo số lần", "Sort by count"], ["Nhiều hơn lên trên.", "More often goes higher."], { c: full, p: I(by), r: n, lines: [1, 2] });
    push(2, ["Bằng nhau thì theo chữ cái", "Break ties by letters"], [by.join() !== so.join() ? "Các từ cùng số lần đổi chỗ cho đúng thứ tự." : "Ở đây đã đúng thứ tự sẵn.", by.join() !== so.join() ? "Words with equal counts swap into order." : "Here they are in order already."], { c: full, p: I(so), r: n, lines: [1, 3] });
    push(2, [`Lấy ${num(k)} từ đầu`, `Take the first ${numE(k)}`], [ls(answer) + ".", ls(answer) + "."], { c: full, p: I(so), r: n, tk: k, lines: [4] });
    end([`<b>${ls(answer)}</b>.`, `<b>${ls(answer)}</b>.`], ["Đếm rồi sắp m từ khác nhau: <b>O(n + m log m)</b>.", "Count, then sort the m different words: <b>O(n + m log m)</b>."], ["Hai tiêu chí ngược chiều: <b>so tiêu chí chính trước, bằng nhau mới tới tiêu chí phụ</b>.", "Two criteria in opposite directions: <b>compare the main one first, the other only on a tie</b>."], { c: full, p: I(so), r: n, tk: k });
    return { answer, steps, A: sm ? A : [], D: sm ? D : [], full, sm, k, ls: ls(answer), answer };
  },

  draw(st, g, { A, D, full, sm, k, ls }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const G = ["g0", "g1", "g2", "g3", "g4", "soft", "ink", "red"]; chips("a", A, (v, i) => (i < st.r || !st.r ? G[D.indexOf(v)] : ""), { size: 12.5, h: 24 }); y += 8; const lw = Math.max(...D.map((w) => w.length)) * 8.5 + 20, mx = Math.max(...full), x0 = 8 + lw, bw = W - x0 - 34, rh = 32, t0 = y + 14; D.forEach((w, i) => { const cy = t0 + st.p[i] * rh, c = st.c[i], tk = st.tk && st.p[i] < st.tk, col = tk ? (st.bad ? "red" : "g2") : G[i], L = Math.max(3, (c / mx) * bw), off = st.tk && !tk; g.text("w" + i, x0 - 8, cy, w, { size: 14.5, bold: true, a: "end", c: tk ? col : off ? "soft" : "ink" }); g.box("b" + i, x0 + L / 2, cy, L, 20, { r: 5, c: col, fill: tk ? "solid" : "tint", dim: off }); if (c) g.text("n" + i, x0 + L + 8, cy, String(c), { size: 14, bold: true, a: "start", c: tk ? col : "soft" }); }); if (st.tk && st.tk < D.length) g.line("kk", 8, t0 + (st.tk - 0.5) * rh, W - 8, t0 + (st.tk - 0.5) * rh, { c: "soft", w: 1.6, dash: true }); y = t0 + D.length * rh - 8; }
    if (st.done) ans(ls);
    g.text("floor", 0, y, "");
  },
};
