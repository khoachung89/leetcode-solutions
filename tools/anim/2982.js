const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2982, Find Longest Special Substring That Occurs Thrice II. Three copies of a one-letter block must sit in that letter's longest runs. With runs a ≥ b ≥ c there are only three ways: all in the longest, two and one, or one in each. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of a few letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaaabbaaabaa"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaaa"] },
    ex1: { name: ["Không có gì gặp ba lần", "Nothing appears three times"], input: ["abcdef"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = ""; while (s.length < r(5, 11)) s += "ab"[r(0, 1)].repeat(r(1, 5)); return [s.slice(0, 13)];
  },
  code: [
    ["chia chuỗi thành các đoạn cùng chữ", "split the string into runs of one letter"],
    ["với mỗi chữ,     lấy ba đoạn dài nhất a ≥ b ≥ c          (thiếu thì là 0)", "for each letter,     take its three longest runs a ≥ b ≥ c          (0 if missing)"],
    ["    cả ba bản trong đoạn dài nhất:   a − 2", "    all three copies in the longest:   a − 2"],
    ["    hai bản trong đoạn dài nhất,   một trong đoạn nhì:   min(a − 1, b)", "    two in the longest,   one in the second:   min(a − 1, b)"],
    ["    mỗi đoạn một bản:   c", "    one copy in each:   c"],
    ["trả về số lớn nhất,     hoặc −1 nếu không dương", "return the largest,     or −1 if it is not positive"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 16, RN = []; for (let i = 0; i < n; ) { let j = i; while (j < n && s[j] === s[i]) j++; RN.push([s[i], i, j - i]); i = j; } const U = [...new Set(s)].sort(), T = []; let best = 0, W1 = null; for (const c of U) { const L = RN.filter((q) => q[0] === c).sort((p, q) => q[2] - p[2] || p[1] - q[1]).slice(0, 3), [a, b, d] = [0, 1, 2].map((i) => (L[i] ? L[i][2] : 0)), o = [a - 2, Math.min(a - 1, b), d], v = Math.max(0, ...o), z = v ? o.indexOf(v) : -1; const at = z < 0 ? [] : z === 0 ? [0, 1, 2].map((q) => L[0][1] + q) : z === 1 ? [L[0][1], L[0][1] + 1, L[1][1]] : [L[0][1], L[1][1], L[2][1]]; const up = v > best; if (up) { best = v; W1 = { ch: c, v, at }; } T.push({ ch: c, L, abc: [a, b, d], o: o.map((q) => Math.max(0, q)), v, z, at, up, m: best }); } const answer = best || -1;
    const wd = answer > 0 ? (answer <= 10 ? W1.ch.repeat(answer) : `${W1.ch} × ${answer}`) : "";
    push(0, ["Khối một chữ gặp ít nhất ba lần", "A one-letter block met three times"], ["Tìm khối <b>dài nhất</b>. Các lần gặp được phép chồng nhau.", "Find the <b>longest</b> one. Its copies may overlap."], {});
    push(0, answer > 0 ? [`Dài nhất là ${num(answer)}`, `The longest has length ${numE(answer)}`] : ["Không có khối nào", "There is none"], answer > 0 ? [`Khối <b>${wd}</b>, ba lần gặp ở các hàng dưới.`, `The block <b>${wd}</b>; the rows below show three copies.`] : ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."], { W1 });
    push(1, ["Đếm mọi khối, mọi độ dài?", "Count every block of every length?"], ["Chuỗi tới 500.000 chữ: <b>O(n²)</b> là quá chậm.", "With 500,000 letters <b>O(n²)</b> is far too slow."], {});
    push(2, ["Chia thành các đoạn cùng chữ", "Split into runs of one letter"], [`Có <b>${num(RN.length)}</b> đoạn. Mỗi bản nằm trọn trong một đoạn, và chỉ <b>ba đoạn dài nhất</b> của mỗi chữ là đáng kể.`, `There ${RN.length === 1 ? "is" : "are"} <b>${numE(RN.length)}</b> run${es(RN.length)}. A copy lies inside one run, and only the <b>three longest</b> per letter matter.`], { rn: true, lines: [0, 1] });
    const TT = T.length > 7 ? [...T.slice(0, 5), T.at(-1)] : T;
    TT.forEach((t) => push(2, [`Chữ ${t.ch}: ba đoạn dài ${t.abc.map((v) => num(v)).join(", ")}`, `Letter ${t.ch}: runs of ${t.abc.map((v) => numE(v)).join(", ")}`], t.z < 0 ? ["Không cách nào đủ ba bản.", "No way gives three copies."] : [[`Tốt nhất: cả ba bản trong đoạn dài nhất, dài <b>${num(t.v)}</b>.`, `Best: all three inside the longest run, length <b>${numE(t.v)}</b>.`], [`Tốt nhất: hai bản trong đoạn nhất, một trong đoạn nhì, dài <b>${num(t.v)}</b>.`, `Best: two in the longest, one in the second, length <b>${numE(t.v)}</b>.`], [`Tốt nhất: mỗi đoạn một bản, dài <b>${num(t.v)}</b>.`, `Best: one copy in each run, length <b>${numE(t.v)}</b>.`]][t.z], { ch: t.ch, o: t.o, z: t.z, W1: t.z < 0 ? null : { ch: t.ch, v: t.v, at: t.at }, m: t.m, lines: t.z < 0 ? [1, 2, 3, 4] : [1, 2 + t.z] }));
    end(answer > 0 ? [`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`] : ["Không có khối nào gặp ba lần: <b>−1</b>.", "No block appears three times: <b>−1</b>."], ["Một lượt chia đoạn: <b>O(n)</b>.", "One pass over the runs: <b>O(n)</b>."], ["Cần <b>ba bản</b> thì chỉ <b>ba đoạn dài nhất</b> đáng nhớ.", "Need <b>three copies</b>? Only the <b>three longest</b> runs are worth keeping."], { W1, lines: [5] });
    return { answer, steps, s, sm, n, U, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, sm, n, U, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const co = ["g0", "g1", "g3", "g4"], cl = (c) => co[U.indexOf(c) % 4], w = st.W1; if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { cells("a", [...s], (c) => (st.ch ? (c === st.ch ? cl(c) : "-") : st.rn ? cl(c) : ""), { max: 38 }); if (w) { note("wn", ["ba bản:", "three copies:"], { size: 13 }); table("w", w.at.map((p) => Array.from({ length: n }, (_, i) => (i >= p && i < p + w.v ? w.ch : ""))), (v) => (v ? "g2!" : "-"), { max: Math.min(38, (W - 14) / n), h: 25, size: 14 }); } }
    if (st.o) { note("on", ["ba cách đặt:", "three ways to place them:"], { size: 13 }); chips("o", [[`a − 2 = ${st.o[0]}`, `a − 2 = ${st.o[0]}`], [`min(a − 1, b) = ${st.o[1]}`, `min(a − 1, b) = ${st.o[1]}`], [`c = ${st.o[2]}`, `c = ${st.o[2]}`]], (_, i) => (i === st.z ? "g2!" : ""), { size: 13 }); chips("m", [[`dài nhất: ${st.m}`, `longest: ${st.m}`]], () => "g4", { size: 13 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
