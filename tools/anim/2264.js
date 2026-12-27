const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2264, Largest 3-Same-Digit Number in String. Look at every three digits in a row, keep only those made of one repeated digit, and remember the largest. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings with runs of equal digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["3330777955"] },
    ex1: { name: ["Chỉ có 000", "Only 000"], input: ["2300019"] },
    ex2: { name: ["Không có bộ ba", "No triple"], input: ["42352338"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = ""; while (s.length < 7) s += String(r(0, 9)).repeat(r(1, 4)); return [s.slice(0, 11)];
  },
  code: [
    "best = \"\"",
    "for i in range(len(num) - 2):",
    "    if num[i] == num[i + 1] == num[i + 2]:",
    "        if num[i] * 3 > best:",
    "            best = num[i] * 3",
    "return best",
  ],

  record([S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, T = []; let best = "", bi = -1; for (let i = 0; i + 2 < n; i++) { const t = S.slice(i, i + 3), same = t[0] === t[1] && t[1] === t[2], up = same && t > best, was = best; if (up) { best = t; bi = i; } T.push({ i, t, same, up, was, best, bi }); }
    const answer = best, trip = T.filter((q) => q.same), big = T.reduce((a, q) => (q.t > a.t ? q : a)), first = trip[0];
    { let w = ""; for (let d = 9; d >= 0 && !w; d--) if (S.includes(String(d).repeat(3))) w = String(d).repeat(3); if (w !== answer) throw new Error("differs from trying 999 down to 000"); }
    push(0, ["Ba chữ số giống nhau, lớn nhất", "Three equal digits, as large as possible"], ["Tìm <b>ba chữ số liền nhau và giống nhau</b> có giá trị lớn nhất. Không có thì trả về chuỗi rỗng.", "Find <b>three equal digits in a row</b> with the largest value. If there are none, return an empty string."], { i: -1, b: -1 });
    push(0, answer ? [`Đáp án: ${answer}`, `The answer: ${answer}`] : ["Đáp án: chuỗi rỗng", "The answer: an empty string"], answer ? [trip.length > 1 ? `Có ${trip.length} chỗ đủ ba số giống nhau, <b>${answer}</b> là lớn nhất.` : `Chỉ có một chỗ đủ ba số giống nhau: <b>${answer}</b>.`, trip.length > 1 ? `Three equal digits occur in ${trip.length} places; <b>${answer}</b> is the largest.` : `Three equal digits occur in only one place: <b>${answer}</b>.`] : ["Không chỗ nào có đủ ba số giống nhau.", "No place has three equal digits."], { i: -1, b: bi });
    push(1, first && first.t !== answer ? ["Gặp bộ ba đầu tiên rồi dừng?", "Stop at the first triple?"] : big.t !== answer ? ["Lấy luôn ba chữ số lớn nhất?", "Take the largest three digits?"] : ["Gặp bộ ba đầu tiên rồi dừng?", "Stop at the first triple?"], first && first.t !== answer ? [`Bộ ba đầu tiên là <b>${first.t}</b>, còn phía sau có ${answer} lớn hơn. Phải xem <b>hết chuỗi</b>.`, `The first triple is <b>${first.t}</b>, but ${answer} comes later and is larger. Read <b>the whole string</b>.`] : big.t !== answer ? [`Ba chữ số liền nhau lớn nhất là <b>${big.t}</b>, nhưng chúng <b>không giống nhau</b>.`, `The largest three digits in a row are <b>${big.t}</b>, but they are <b>not all equal</b>.`] : ["Ở đây thì trúng, nhưng với 3337770 sẽ sai: bộ ba lớn hơn có thể nằm <b>phía sau</b>.", "It works here, but fails on 3337770: a larger triple may come <b>later</b>."], { i: first && first.t !== answer ? first.i : big.t !== answer ? big.i : -1, bad: 1, b: -1 });
    push(1, ["Bộ ba nào có chữ số lớn hơn thì thắng", "The larger digit wins"], ["Các bộ ba đều dài 3, nên so thẳng với nhau được. Lúc đầu để <b>rỗng</b>, đừng để 0: <b>000</b> cũng là đáp án hợp lệ.", "All triples have length 3, so they compare directly. Start with <b>nothing</b>, not with 0: <b>000</b> is a valid answer too."], { i: -1, b: -1, k: "", lines: [0] });
    T.forEach((q) => push(2, q.same ? (q.up ? [`${q.t}: giữ lại`, `${q.t}: keep it`] : [`${q.t}: không lớn hơn ${q.was}`, `${q.t}: not larger than ${q.was}`]) : [`${q.t}: không giống nhau`, `${q.t}: not all equal`], q.same ? (q.up ? [q.was ? `${q.t} lớn hơn ${q.was}.` : "Đây là bộ ba đầu tiên.", q.was ? `${q.t} is larger than ${q.was}.` : "This is the first triple."] : ["Giữ nguyên bộ ba đang có.", "Keep the one we have."]) : [q.t[0] === q.t[1] ? `Hai số đầu giống nhau, nhưng ${q.t[2]} khác.` : `${q.t[0]} khác ${q.t[1]}.`, q.t[0] === q.t[1] ? `The first two match, but ${q.t[2]} is different.` : `${q.t[0]} is not ${q.t[1]}.`], { i: q.i, b: q.bi, k: q.best, bad: q.same ? 0 : 1, same: q.same, lines: q.same ? (q.up ? [1, 2, 3, 4] : [1, 2, 3]) : [1, 2] }));
    end(answer ? [`Bộ ba lớn nhất: <b>${answer}</b>.`, `The largest triple: <b>${answer}</b>.`] : ["Không có bộ ba nào: trả về <b>chuỗi rỗng</b>.", "There is no triple: return <b>an empty string</b>."], ["Mỗi chỗ chỉ nhìn 3 chữ số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each place looks at 3 digits: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Khi tìm lớn nhất, giá trị khởi đầu phải <b>nhỏ hơn mọi đáp án hợp lệ</b>. Ở đây 0 là không đủ, vì 000 cũng tính.", "When looking for a maximum, start from something <b>below every valid answer</b>. Here 0 will not do, because 000 counts."], { i: -1, b: bi, k: best, lines: [5] });
    return { answer, steps, S };
  },

  draw(st, g, { S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const inn = (a, i) => a >= 0 && i >= a && i < a + 3, R = cells("d", [...S], (v, i) => (inn(st.i, i) ? (st.bad ? "red#" : "g2#") : inn(st.b, i) ? "g2" : "g0"), { max: 44, h: 40 });
    if (st.i >= 0) g.box("fr", R.X(st.i + 1), R.y, 3 * R.c + 2, 49, { t: "", r: 9, c: st.bad ? "red" : "g2", fill: "none", on: true, layer: 0 });
    y += 8;
    if (st.k !== undefined && !st.done) { note("h", ["lớn nhất tới giờ", "largest so far"], { size: 13.5 }); g.box("k", W / 2, y + 20, 84, 34, { t: st.k || g.t(["(rỗng)", "(empty)"]), size: st.k ? 19 : 14, bold: true, r: 8, c: st.k ? "g2" : "line", fill: st.k ? "tint" : "pane", ink: "ink" }); y += 44; }
    if (st.done) ans(answer || ["(chuỗi rỗng)", "(empty string)"]);
    g.text("floor", 0, y, "");
  },
};
