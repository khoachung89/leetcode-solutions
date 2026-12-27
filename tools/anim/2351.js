const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2351, First Letter to Appear Twice. Read from left to right and mark every letter in a set of 26 bits. The first letter that is already marked is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 10 letters with a repeat.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abccbaacz"] },
    ex1: { name: ["Lồng vào nhau", "One inside the other"], input: ["abba"] },
    ex2: { name: ["Lặp ở cuối", "A repeat at the end"], input: ["abcdd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 9), () => String.fromCharCode(97 + r(0, 7))); A.push(A[r(0, A.length - 1)]); return [A.join("")];
  },
  code: [
    "seen = 0",
    "for ch in s:",
    "    bit = 1 << (ord(ch) - 97)",
    "    if seen & bit:",
    "        return ch",
    "    seen |= bit",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, naive = [...s].find((c) => s.indexOf(c) !== s.lastIndexOf(c)), second = (c) => s.indexOf(c, s.indexOf(c) + 1), rep = [...new Set(s)].filter((c) => second(c) > 0), plain = rep.reduce((a, c) => (second(c) < second(a) ? c : a)), p = [s.indexOf(plain), second(plain)], q = [s.indexOf(naive), second(naive)];
    push(0, ["Chữ nào lặp lại sớm nhất?", "Which letter repeats first?"], ["Tìm chữ có <b>lần xuất hiện thứ hai</b> đến sớm nhất khi đọc từ trái sang phải. Luôn có ít nhất một chữ lặp lại.", "Reading from left to right, find the letter whose <b>second appearance</b> comes first. At least one letter always repeats."], { i: -1 });
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], [`Lần thứ hai của ${plain} ở vị trí <b>${p[1]}</b>, trước mọi chữ khác.`, `The second ${plain} is at position <b>${p[1]}</b>, before the second of any other letter.`], { i: -1, arc: p, good: true });
    push(1, ["Lấy chữ đầu tiên có lặp?", "Take the first letter that has a repeat?"], naive !== plain ? [`Chữ ${naive} đứng trước và có lặp, nhưng lần thứ hai của nó tận vị trí <b>${q[1]}</b>. Chữ ${plain} đã lặp ở vị trí ${p[1]} rồi.`, `Letter ${naive} comes first and does repeat, but its second appearance is only at <b>${q[1]}</b>. Letter ${plain} has already repeated at ${p[1]}.`] : ["Ở ví dụ này thì trùng đáp án, nhưng với “abba” sẽ ra a, trong khi <b>b</b> lặp lại trước.", "It happens to match here, but for “abba” it gives a, while <b>b</b> repeats earlier."], { i: -1, arc: q, bad: naive !== plain });
    push(1, ["Chỉ cần hỏi: chữ này gặp chưa?", "Just ask: have we met this letter?"], ["Vị trí đầu tiên trả lời “rồi” chính là lần thứ hai sớm nhất, <b>dừng ngay</b> ở đó. Chỉ có 26 chữ nên 26 bit là đủ để nhớ.", "The first position that answers “yes” is the earliest second appearance, so <b>stop there</b>. With 26 letters, 26 bits are enough to remember them."], { i: -1, bits: true });
    push(2, ["Bắt đầu: chưa gặp chữ nào", "Start: no letter met yet"], ["Cả 26 bit đều bằng 0.", "All 26 bits are 0."], { i: -1, seen: "", lines: [0] });
    let seen = 0, had = "", answer = ""; for (let i = 0; i < n; i++) { const c = s[i], b = 1 << c.charCodeAt(0) - 97; if (seen & b) { answer = c; push(2, [`${c} đã gặp rồi: dừng`, `${c} was met before: stop`], [`Bit của ${c} đã bật từ vị trí ${s.indexOf(c)}. Trả về <b>${c}</b>${i < n - 1 ? ", không cần đọc tiếp" : ""}.`, `The bit of ${c} has been on since position ${s.indexOf(c)}. Return <b>${c}</b>${i < n - 1 ? " without reading on" : ""}.`], { i, seen: had, arc: [s.indexOf(c), i], good: true, lines: [1, 2, 3, 4] }); break; } seen |= b; had += c; push(2, [`${c} chưa gặp: bật bit của ${c}`, `${c} is new: turn its bit on`], [`Đã nhớ ${had.length} chữ.`, `${had.length} letter${es(had.length)} remembered.`], { i, seen: had, lines: [1, 2, 3, 5] }); }
    if (answer !== plain) throw new Error("recorded run differs from comparing the second positions");
    end([`Chữ lặp lại sớm nhất là <b>${answer}</b>.`, `The first letter to appear twice is <b>${answer}</b>.`], ["Đọc nhiều nhất 27 chữ là chắc chắn gặp lặp: <b>O(n)</b>. Bộ nhớ chỉ một số nguyên, <b>O(1)</b>.", "After at most 27 letters a repeat is certain: <b>O(n)</b>. Memory is a single integer, <b>O(1)</b>."], ["“Đã gặp chưa?” là việc của <b>tập hợp</b>. Khi chỉ có vài chục khả năng thì một số nguyên dùng làm tập bit là đủ.", "“Have we met it?” is a job for a <b>set</b>. With only a few dozen possible items, one integer used as a bit set will do."], { i: p[1], seen: had, arc: p, good: true });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 34; const A = st.arc, R = cells("a", [...s], (v, i) => (A && A.includes(i) ? (st.good ? "g2#" : "red#") : i === st.i ? "g1#" : st.part === 2 && i > st.i || st.done && i > st.i ? "line" : "g0"), { max: 46 });
    if (A) { const top = R.y - R.h / 2 - 3; g.line("arc", R.X(A[0]), top, R.X(A[1]), top, { c: st.good ? "g2" : "red", w: 2.4, bend: 18 }); }
    if (st.part < 2 && !st.bits) { g.text("floor", 0, y + 99, ""); return; }
    y += 4; note("bl", ["26 bit, mỗi chữ một bit", "26 bits, one for each letter"], { size: 13.5 });
    const L = [..."abcdefghijklmnopqrstuvwxyz"], S = st.seen || "", cur = st.i >= 0 && !st.done ? s[st.i] : ""; table("b", [L.slice(0, 13), L.slice(13)], (v) => (st.good && st.part >= 2 && v === answer ? "g2#" : v === cur ? "g1#" : S.includes(v) ? "g0#" : "line"), { max: 34, h: 32 });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
