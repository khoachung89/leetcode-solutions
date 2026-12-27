const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1967, Number of Strings That Appear as Substrings in Word. Each pattern is one separate question: does it appear in the word as consecutive letters? Count the yes answers, repeated patterns included. Viewers play, pause, step or scrub, switch language, change speed and try random words of 5 to 9 letters with 4 patterns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cab", "cage", "ab", "bag", "ab"], "cabbage"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["a", "abc", "bc", "d"], "abc"] },
    ex1: { name: ["Không mẫu nào có", "No pattern appears"], input: [["abcd", "cb", "ba"], "abc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 9), w = arr(n, () => "abc"[r(0, 2)]).join(""), sub = () => { const m = r(2, 4), a = r(0, n - m); return w.slice(a, a + m); }; return [arr(4, (i) => { const t = r(0, 2); if (t === 0 || i === 0) return sub(); if (t === 1) { const a = r(0, n - 4); return w[a] + w.slice(a + 2, a + 4); } return arr(r(2, 3), () => "abcd"[r(0, 3)]).join(""); }), w];
  },
  code: [
    "count = 0",
    "for p in patterns:",
    "    if p in word:",
    "        count += 1",
    "return count",
  ],

  record([Q, w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, seq = (p) => { const pos = []; let i = 0; for (const c of p) { const j = w.indexOf(c, i); if (j < 0) return null; pos.push(j); i = j + 1; } return pos; };
    const S = []; let c = 0; Q.forEach((p) => { const m = p.length; let at = -1, bs = 0, bl = -1; for (let i = 0; i + m <= n && at < 0; i++) { let k = 0; while (k < m && w[i + k] === p[k]) k++; if (k === m) at = i; if (k > bl) { bl = k; bs = i; } } if (at >= 0) c++; S.push({ p, ok: at >= 0, at: at >= 0 ? at : bs, bl, long: m > n, c }); });
    const answer = c; if (Q.filter((p) => w.includes(p)).length !== answer) throw new Error("recorded run differs from includes");
    const R = S.map((q) => q.ok), ti = S.findIndex((q) => !q.ok && seq(q.p)), t = ti >= 0 ? S[ti] : null, dup = Q.find((p, i) => Q.indexOf(p) !== i && w.includes(p)), sh = (s) => (s.length > 14 ? s.slice(0, 14) + "…" : s), line = (a, m) => Array.from({ length: m }, (_, i) => a + i);
    push(0, [`Bao nhiêu mẫu nằm trong "${sh(w)}"?`, `How many patterns are inside "${sh(w)}"?`], ["Đếm các mẫu xuất hiện <b>liền mạch</b> ở đâu đó trong từ. Mẫu bị lặp thì đếm <b>từng lần một</b>.", "Count the patterns that appear as <b>consecutive</b> letters somewhere in the word. A repeated pattern counts <b>every time</b>."], { k: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [`${num(answer)} trong ${num(Q.length)} mẫu có mặt trong từ.` + (dup ? ` "${sh(dup)}" có hai lần, đếm cả hai.` : ""), `${numE(answer)} of the ${numE(Q.length)} pattern${es(Q.length)} ${answer === 1 ? "is" : "are"} in the word.` + (dup ? ` "${sh(dup)}" is listed more than once, and each one counts.` : "")].map((s) => s.replace("có hai lần, đếm cả hai", "có nhiều lần, đếm từng lần")), { k: Q.length });
    push(1, t ? [`"${sh(t.p)}" có đủ chữ, nhưng rời nhau`, `"${sh(t.p)}" has its letters, but apart`] : ["Đủ chữ là đủ?", "Is having the letters enough?"], [t ? "Dò từng chữ theo thứ tự thì tìm thấy hết, dễ đếm nhầm. Nhưng giữa chúng <b>có chữ chen vào</b>, nên không tính." : "Không: các chữ phải <b>đứng liền nhau</b>, đúng thứ tự. Nhặt chữ rải rác là đếm nhầm.", t ? "Hunting letter by letter in order finds them all, so it is easy to count by mistake. But <b>other letters come between</b>, so it does not count." : "No: the letters must stand <b>side by side</b>, in order. Picking scattered letters counts wrongly."], t ? { k: 0, pi: ti, pos: seq(t.p), bad: 1 } : { k: 0 });
    push(1, ["Mỗi mẫu là một câu hỏi riêng", "Each pattern is its own question"], ["Trượt mẫu dọc theo từ, tìm chỗ <b>khớp cả đoạn</b>. Mọi độ dài chỉ tới 100, nên dùng thẳng phép <b>p in word</b> là đủ nhanh.", "Slide the pattern along the word until <b>the whole piece matches</b>. Lengths are at most 100, so plain <b>p in word</b> is fast enough."], { k: 0 });
    S.forEach((q, i) => push(2, [`"${sh(q.p)}": ${q.ok ? "có" : "không"}`, `"${sh(q.p)}": ${q.ok ? "yes" : "no"}`], q.ok ? [`Khớp cả đoạn từ vị trí ${q.at}. Đếm được <b>${num(q.c)}</b>.`, `The whole piece matches from position ${q.at}. The count is <b>${numE(q.c)}</b>.`] : q.long ? ["Mẫu dài hơn cả từ, không thể nằm trong.", "The pattern is longer than the word, so it cannot fit."] : [q.bl ? `Chỗ khớp dài nhất cũng chỉ được ${num(q.bl)} chữ đầu. Vẫn là ${num(q.c)}.` : `Trượt hết mà chữ đầu cũng không khớp chỗ nào. Vẫn là ${num(q.c)}.`, q.bl ? `The best try matches only the first ${q.bl === 1 ? "letter" : numE(q.bl) + " letters"}. The count stays ${numE(q.c)}.` : `Not even the first letter matches anywhere it fits. The count stays ${numE(q.c)}.`], { k: i + 1, pi: i, pos: q.long ? null : line(q.at, q.p.length), bl: q.bl, ok: q.ok, long: q.long, lines: q.ok ? [1, 2, 3] : [1, 2] }));
    end([`<b>${num(answer)}</b> mẫu là chuỗi con của từ.`, `<b>${numE(answer)}</b> pattern${es(answer)} appear${answer === 1 ? "s" : ""} in the word.`], ["Mỗi mẫu tối đa O(|từ| · |mẫu|). Cả 100 mẫu dài nhất cũng chỉ <b>khoảng 10⁶ phép so</b>.", "Each pattern costs at most O(|word| · |pattern|). Even 100 patterns of full length need only <b>about 10⁶ comparisons</b>."], ["<b>Chuỗi con</b> phải liền nhau, <b>dãy con</b> thì được nhảy cóc. Khi có rất nhiều mẫu dài, dùng Aho-Corasick.", "A <b>substring</b> is consecutive, a <b>subsequence</b> may skip. With very many long patterns, use Aho-Corasick."], { k: Q.length, lines: [4] });
    return { answer, steps, Q, w, S, R, as: num(answer) };
  },

  draw(st, g, { Q, w, S, R, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("l1", ["từ", "word"], { size: 13.5 }); const hit = new Set(st.pos || []), good = (i) => hit.has(i) && (st.ok || st.bad || w[i] === Q[st.pi][i - st.pos[0]] && i - st.pos[0] < st.bl), q = cells("w", [...w], (v, i) => (!hit.has(i) ? "line" : st.ok ? "g2" : good(i) ? "g1" : "red"), { max: 44, h: 38 }), py = y + 16;
    if (st.pos) st.pos.forEach((x, j) => { const bad = !st.bad && !st.ok && j >= st.bl; if (!bad || j === st.bl || true) g.box("p" + st.pi + "_" + j, q.X(x), py, q.c - 5, 34, { t: Q[st.pi][j], size: 17, bold: true, r: 7, ...look(st.ok ? "g2#" : bad ? (j === st.bl ? "red#" : "line-") : "g1#") }); });
    else if (st.long) g.text("lg", W / 2, py, g.t(["dài hơn cả từ", "longer than the word"]), { size: 14.5, bold: true, c: "red" });
    y += 40; note("l2", ["các mẫu", "patterns"], { size: 13.5 }); chips("q", Q, (v, i) => (i < st.k ? (R[i] ? "g2" : "red") : i === st.pi ? "g1" : "line") + (i === st.pi ? "!" : ""), { min: 44, h: 32, size: 16 });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
