const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2135, Count Words Obtained After Adding a Letter. Since letters can be rearranged and never repeat, a word is just a set of letters. Go backwards, drop one letter of a target word and ask whether the rest is one of the starting sets. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["tea", "on", "ice"], ["seat", "ten", "coin", "not", "on"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ant", "act", "tack"], ["tack", "act", "acti"]] },
    ex1: { name: ["Bắt buộc phải thêm chữ", "Adding a letter is mandatory"], input: [["a"], ["a"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => { const p = ["a", "b", "c", "d", "e"]; for (let i = 4; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return p.slice(0, r(1, 4)).join(""); }; return [arr(r(1, 5), w), arr(r(1, 6), w)];
  },
  code: [
    ["tập = các từ xuất phát,     mỗi từ ghi thành tập chữ cái (26 bit)", "set = the start words,     each written as its set of letters (26 bits)"],
    ["với mỗi từ đích:", "for each target word:"],
    ["    với mỗi chữ của nó:     bỏ chữ đó ra", "    for each of its letters:     take that letter away"],
    ["        phần còn lại có trong tập:     đếm += 1,     sang từ kế tiếp", "        the rest is in the set:     count += 1,     go to the next word"],
    ["trả về đếm", "return count"],
  ],

  record([S, T0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mk = (w) => { let m = 0; for (const c of w) m |= 1 << (c.charCodeAt(0) - 97); return m; }, M1 = new Map(); S.forEach((w, i) => { const m = mk(w); if (!M1.has(m)) M1.set(m, i); }); const srt = (w) => [...w].sort().join(""), R = T0.map((w) => { const m = mk(w); for (let z = 0; z < w.length; z++) { const q = m ^ (1 << (w.charCodeAt(z) - 97)); if (M1.has(q)) return [z, M1.get(q)]; } return null; }), answer = R.filter(Boolean).length, sm = S.length <= 8 && T0.length <= 9 && Math.max(...S.concat(T0).map((w) => w.length)) <= 8, K = sm ? S.map(srt) : [], same = T0.findIndex((w, i) => !R[i] && M1.has(mk(w)));
    push(0, ["Từ đích nào tạo ra được?", "Which target words can be made?"], ["Lấy một từ xuất phát, <b>thêm đúng một chữ</b> chưa có, rồi sắp xếp lại tuỳ ý.", "Take a start word, <b>add exactly one</b> new letter, then rearrange freely."], { k: 0 });
    push(0, [`Tạo được ${num(answer)} từ`, `${numE(answer)} word${es(answer)} can be made`], ["Các từ có dấu ✓.", "The ones marked ✓."], { k: T0.length });
    push(1, ["Có sẵn trong danh sách xuất phát là được?", "Is being a start word enough?"], same >= 0 ? [`“${sm ? T0[same] : "…"}” có sẵn, nhưng <b>bắt buộc phải thêm</b> một chữ, nên không tính.`, `“${sm ? T0[same] : "…"}” is there already, but one letter <b>must be added</b>, so it does not count.`] : ["Không. <b>Bắt buộc phải thêm</b> đúng một chữ, rồi mới sắp xếp lại.", "No. Exactly one letter <b>must be added</b> before rearranging."], { k: 0, bd: same >= 0 ? same : null });
    push(2, ["Từ chỉ là một tập chữ cái", "A word is just a set of letters"], ["Được sắp xếp lại và không chữ nào lặp, nên thứ tự vô nghĩa. Ghi mỗi từ thành tập 26 bit (ở đây vẽ theo thứ tự ABC).", "Rearranging is free and letters never repeat, so order means nothing. Store each word as a 26-bit set (drawn in ABC order here)."], { k: 0, ky: true, lines: [0] });
    push(2, ["Đi ngược: bỏ bớt một chữ", "Go backwards: take one letter away"], ["Thêm chữ vào mọi từ xuất phát thì sinh ra rất nhiều. Bỏ từng chữ của từ đích chỉ <b>vài lần thử</b>.", "Adding letters to all start words creates a flood. Dropping letters of a target takes just <b>a few tries</b>."], { k: 0, ky: true, lines: [1, 2] });
    if (sm) T0.forEach((w, i) => { const q = R[i]; push(2, q ? [`${w}: được`, `${w}: yes`] : [`${w}: không`, `${w}: no`], q ? [`Bỏ <b>${w[q[0]]}</b> còn ${srt(w.slice(0, q[0]) + w.slice(q[0] + 1))}, chính là từ “${S[q[1]]}”.`, `Without <b>${w[q[0]]}</b> it is ${srt(w.slice(0, q[0]) + w.slice(q[0] + 1))}, the word “${S[q[1]]}”.`] : [`Thử bỏ từng chữ, phần còn lại <b>không có</b> trong tập.`, `Whichever letter goes, the rest is <b>not</b> in the set.`], { k: i + 1, i, z: q ? q[0] : null, s: q ? q[1] : null, ky: true, lines: q ? [1, 2, 3] : [1, 2] }); }); else push(2, ["Thử từng từ đích", "Try every target word"], ["Mỗi từ tối đa 26 lần tra tập.", "At most 26 lookups per word."], { lines: [1, 2, 3] });
    end([`Tạo được <b>${num(answer)}</b> từ.`, `<b>${numE(answer)}</b> word${es(answer)}.`], ["Mỗi từ đích tối đa 26 lần tra: <b>O(S + 26·T)</b>.", "At most 26 lookups per target: <b>O(S + 26·T)</b>."], ["Thứ tự vô nghĩa? Ghi thành <b>tập (bitmask)</b>. Khó đi xuôi thì đi ngược.", "Order means nothing? Use a <b>set (bitmask)</b>. Hard forwards? Go backwards."], { k: T0.length, lines: [4] });
    return { answer, steps, S: sm ? S : [], T0: sm ? T0 : [], K, R, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, T0, K, R, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { note("n1", st.ky ? ["từ xuất phát, ghi thành tập", "start words as sets"] : ["từ xuất phát", "start words"], { size: 13, c: "soft" }); chips("s", st.ky ? K : S, (_, i) => (i === st.s ? "g2!" : "g0"), { size: 15, h: 30, min: 40 }); note("n2", ["từ đích", "target words"], { size: 13, c: "soft" }); chips("t", T0.map((w, i) => (i < st.k ? `${w} ${R[i] ? "✓" : "✗"}` : w)), (_, i) => (st.bd === i ? "red!" : i < st.k ? (R[i] ? "g2" : "red") + (i === st.i ? "!" : "") : ""), { size: 15, h: 30, min: 40 }); if (st.i != null) { const w = [...T0[st.i]].map((c, i) => [c, i]).sort((a, b) => (a[0] < b[0] ? -1 : 1)), n = w.length, s = Math.min(40, (W - 20) / n), yc = y + 26; w.forEach(([c, i], j) => { const X = W / 2 + (j - (n - 1) / 2) * s, off = st.z === i; g.box("l" + j, X, yc + (off ? -6 : 0), s - 6, 36, { t: c, size: 18, bold: true, r: 6, c: off ? "g1" : st.z != null ? "g2" : "red", fill: off ? "none" : "tint", dash: off, on: st.z != null && !off }); if (off) g.line("x", X - 12, yc + 8, X + 12, yc - 20, { c: "g1", w: 2.6, layer: 2 }); }); y = yc + 30; } }
    if (st.done) ans([`${out} từ`, `${outE} word${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
