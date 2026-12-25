const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3305, Count of Substrings Containing Every Vowel and K Consonants I. With short words every pair of ends could be tried, but a window does it in one pass. For each end, find how many starts give at least k consonants and how many give at least k + 1; the gap is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["uaeicoubae", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aeiou", 0] },
    ex1: { name: ["Thiếu một nguyên âm", "A vowel is missing"], input: ["aeioqq", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const v = "aeiou".split("").sort(() => Math.random() - .5), n = r(2, 5); for (let i = 0; i < n; i++) v.splice(r(0, v.length), 0, "aeioubcd"[r(0, 7)]); return [v.join(""), r(0, 2)];
  },
  code: [
    ["đếm ít nhất(k):", "at least(k):"],
    ["    với mỗi chỗ kết thúc:", "    for each end:"],
    ["        đủ 5 nguyên âm và ≥ k phụ âm:   trái += 1, lặp lại", "        all 5 vowels and ≥ k consonants:   left += 1, repeat"],
    ["        tổng += trái          (các chỗ bắt đầu 0 … trái − 1 đều đạt)", "        total += left          (starts 0 … left − 1 all qualify)"],
    ["đáp án = ít nhất(k) − ít nhất(k + 1)", "answer = at least(k) − at least(k + 1)"],
  ],

  record([w, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, V = "aeiou", isv = (c) => V.includes(c), run = (z) => { const C = [0, 0, 0, 0, 0], L = new Int32Array(n); let ds = 0, co = 0, l = 0, tot = 0; for (let i = 0; i < n; i++) { const q = V.indexOf(w[i]); if (q < 0) co++; else if (!C[q]++) ds++; while (ds === 5 && co >= z) { const e = V.indexOf(w[l]); if (e < 0) co--; else if (!--C[e]) ds--; l++; } L[i] = l; tot += l; } return [L, tot]; }; const [L1, t1] = run(k), [L2, t2] = run(k + 1), answer = t1 - t2, sm = n <= 12; let f = -1; for (let i = 0; i < n && f < 0; i++) if (L1[i] > L2[i]) f = i;
    push(0, [`Đủ 5 nguyên âm, đúng ${num(k)} phụ âm`, `All 5 vowels, exactly ${numE(k)} consonant${es(k)}`], ["Đếm các <b>chuỗi con liên tiếp</b> như vậy. Nguyên âm: a, e, i, o, u.", "Count the <b>contiguous pieces</b> like that. The vowels are a, e, i, o, u."], {});
    push(0, [`Có ${num(answer)} chuỗi con`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], f >= 0 ? [sm ? `Ví dụ “<b>${w.slice(L1[f] - 1, f + 1)}</b>”.` : "Rất nhiều chuỗi con đạt.", sm ? `For example “<b>${w.slice(L1[f] - 1, f + 1)}</b>”.` : "Many pieces qualify."] : ["Không chuỗi con nào đạt.", "No piece qualifies."], f >= 0 ? { ex: [L1[f] - 1, f] } : {});
    push(1, ["Thử mọi cặp đầu cuối?", "Try every start and end?"], ["Từ dài nhiều nhất 250 nên <b>O(n²) vẫn kịp</b>. Nhưng có cách chỉ quét <b>một lượt</b>.", "Words have at most 250 letters, so <b>O(n²) is fine</b>. Still, <b>one sweep</b> is enough."], {});
    push(1, ["Trượt cửa sổ với “đúng k”?", "Slide a window for “exactly k”?"], ["Bỏ chữ đầu có khi vẫn đạt, có khi hỏng. <b>Không biết khi nào nên co lại</b>.", "Dropping the first letter sometimes keeps it valid, sometimes not. <b>No clear time to shrink</b>."], {});
    push(2, ["“Ít nhất k” thì dễ", "“At least k” is easy"], ["Bắt đầu <b>sớm hơn</b> thì chỉ có thêm chữ, nên vẫn đạt. Các chỗ bắt đầu đạt luôn là một đoạn từ 0.", "Starting <b>earlier</b> only adds letters, so it still works. Valid starts always form a run from 0."], { lines: [0] });
    push(2, ["Đúng k = ít nhất k − ít nhất k + 1", "Exactly k = at least k − at least k + 1"], ["Với mỗi chỗ kết thúc, làm <b>hai cửa sổ</b> cùng lúc rồi trừ.", "For every end, run <b>two windows</b> side by side and subtract."], { lines: [4] });
    if (sm) { let a = 0, b = 0; if (n > 4) push(2, ["Bốn chữ đầu chưa thể đủ", "The first four letters cannot do"], ["Phải có ít nhất 5 chữ mới đủ 5 nguyên âm.", "At least 5 letters are needed for 5 vowels."], { i: 3, p: 0, q: 0, a, b, lines: [1] }); for (let i = 4; i < n; i++) { a += L1[i]; b += L2[i]; push(2, [`Kết thúc ở ${i} (“${w[i]}”): thêm ${num(L1[i] - L2[i])}`, `Ending at ${i} (“${w[i]}”): ${numE(L1[i] - L2[i])} more`], [`Ít nhất ${num(k)}: ${num(L1[i])} chỗ bắt đầu. Ít nhất ${num(k + 1)}: ${num(L2[i])}. Hiệu là <b>${num(L1[i] - L2[i])}</b>.`, `At least ${numE(k)}: ${numE(L1[i])} start${es(L1[i])}. At least ${numE(k + 1)}: ${numE(L2[i])}. The difference is <b>${numE(L1[i] - L2[i])}</b>.`], { i, p: L1[i], q: L2[i], a, b, lines: [1, 2, 3, 4] }); } } else push(2, ["Hai lượt trượt", "Two sweeps"], ["Trong mỗi lượt, đầu trái chỉ tiến.", "In each sweep the left end only moves forward."], { lines: [1, 2, 3, 4] });
    end([`${num(t1)} − ${num(t2)} = <b>${num(answer)}</b> chuỗi con.`, `${numE(t1)} − ${numE(t2)} = <b>${numE(answer)}</b> piece${es(answer)}.`], ["Hai lượt, mỗi con trỏ chỉ tiến: <b>O(n)</b>.", "Two sweeps with pointers that only advance: <b>O(n)</b>."], ["“Đúng k” khó trượt? Lấy <b>ít nhất k trừ ít nhất k + 1</b>.", "“Exactly k” hard to slide? Take <b>at least k minus at least k + 1</b>."], f >= 0 ? { ex: [L1[f] - 1, f], lines: [4] } : { lines: [4] });
    return { answer, steps, w, k, n, sm };
  },

  draw(st, g, { w, k, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(word too long to draw)"]); else { const iv = (c) => "aeiou".includes(c), X = cells("w", [...w], (c, i) => { const b = iv(c) ? "g1" : "g3"; if (st.ex) return i >= st.ex[0] && i <= st.ex[1] ? b + "!" : "-"; if (st.i != null) return i > st.i ? "-" : b + (i === st.i ? "!" : ""); return b; }, { max: 40, h: 34 }); note("n", ["cam: nguyên âm; tím: phụ âm", "orange: vowels; purple: consonants"], { size: 13 });
    if (st.i != null) { note("sn", ["chỗ bắt đầu nào đạt?", "which starts qualify?"], { size: 13 }); for (let i = 0; i < n; i++) g.box("s" + i, X.X(i), y + 13, X.c, 24, { t: i <= st.i ? i : "", size: 13, bold: true, r: 5, ...look(i < st.q ? "g0" : i < st.p ? "g2#" : "-") }); y += 32; note("sl", [`xanh lá: đúng ${k} phụ âm; xanh dương: nhiều hơn`, `green: exactly ${k}; blue: more consonants`], { size: 13 }); chips("z", [[`≥ ${k}: ${st.a}`, `≥ ${k}: ${st.a}`], [`≥ ${k + 1}: ${st.b}`, `≥ ${k + 1}: ${st.b}`], [`hiệu: ${st.a - st.b}`, `gap: ${st.a - st.b}`]], (_, i) => ["", "g0", "g2"][i], { size: 14 }); } }
    if (st.done) ans([`${answer} chuỗi con`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
