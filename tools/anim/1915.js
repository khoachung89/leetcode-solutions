const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1915, Number of Wonderful Substrings. Each prefix is described only by which letters it holds an odd number of times. Two prefixes that match, or differ in a single letter, enclose a good substring. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacbc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aba"] },
    ex1: { name: ["Mọi chữ giống nhau", "All the same letter"], input: ["jjjj"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 4); return [arr(r(1, 8), () => "abcdefghij"[r(0, k - 1)]).join("")];
  },
  code: [
    ["đếm[rỗng] = 1,     m = 0          (m: chữ nào đang lẻ, mỗi chữ 1 bit)", "count[empty] = 1,     m = 0          (m: which letters are odd, 1 bit each)"],
    ["với mỗi chữ c trong từ:", "for each letter c in the word:"],
    ["    m = m XOR bit(c)          (chẵn thành lẻ, lẻ thành chẵn)", "    m = m XOR bit(c)          (even to odd, odd to even)"],
    ["    tổng + đếm[m]          (mọi chữ chẵn)", "    total + count[m]          (all even)"],
    ["    với 10 chữ x:     tổng + đếm[m XOR bit(x)]          (chỉ x lẻ)", "    for the 10 letters x:     total + count[m XOR bit(x)]          (only x odd)"],
    ["    đếm[m] + 1", "    count[m] + 1"],
  ],

  record([w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, cnt = Array(1024).fill(0), P = [0], T = [], L = [...new Set(w)].sort(); cnt[0] = 1; let m = 0, answer = 0; const sm = n <= 9 && L.length <= 5, one = (v) => v !== 0 && (v & (v - 1)) === 0; for (let i = 0; i < n; i++) { m ^= 1 << (w.charCodeAt(i) - 97); let q = cnt[m], o = 0; for (let j = 0; j < 10; j++) o += cnt[m ^ (1 << j)]; answer += q + o; cnt[m]++; if (sm) { P.push(m); T.push({ i, q, o, tot: answer, eq: P.slice(0, -1).map((x, k) => (x === m ? k : -1)).filter((k) => k >= 0), df: P.slice(0, -1).map((x, k) => (one(x ^ m) ? k : -1)).filter((k) => k >= 0) }); } }
    const B = P.map((v) => L.map((c) => (v >> (c.charCodeAt(0) - 97)) & 1)), od = (v) => { const o = L.filter((c) => (v >> (c.charCodeAt(0) - 97)) & 1); return o; };
    push(0, ["Nhiều nhất một chữ lẻ lần", "At most one letter an odd number of times"], ["Đếm các chuỗi con mà <b>nhiều nhất một chữ</b> xuất hiện số lẻ lần. Mọi chữ khác phải xuất hiện chẵn lần.", "Count the substrings where <b>at most one letter</b> appears an odd number of times. All others must appear an even number."], { k: -1 });
    push(0, [`Có ${num(answer)} chuỗi con`, `${numE(answer)} substring${es(answer)}`], ["Cùng nội dung nhưng khác chỗ vẫn tính riêng.", "Equal text at different places counts separately."], { k: -1 });
    push(1, ["Đếm chữ trong từng chuỗi con?", "Count letters in every substring?"], ["Từ dài 10⁵ chữ thì có khoảng <b>5 tỉ</b> chuỗi con. Mà ta đâu cần biết mấy lần, chỉ cần <b>chẵn hay lẻ</b>.", "A word of 10⁵ letters has about <b>5 billion</b> substrings. And we don’t need the counts, only <b>even or odd</b>."], { k: -1 });
    push(2, ["Mỗi tiền tố ghi chữ nào đang lẻ", "Each prefix notes which letters are odd"], ["Cột đầu là tiền tố rỗng: không chữ nào lẻ. Thêm một chữ thì <b>đúng một ô đổi</b> 0 thành 1 hoặc ngược lại.", "The first column is the empty prefix: nothing is odd. Adding a letter <b>flips exactly one cell</b>."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Thêm chữ ${w[t.i]}: cộng ${t.q + t.o}`, `Add ${w[t.i]}: ${t.q + t.o} more`], [t.i === 0 ? `Cột trước <b>giống hệt</b>, hoặc <b>khác đúng một ô</b>, cho một chuỗi con tốt: ${t.q} + ${t.o}.` : `${t.q} cột giống hệt, ${t.o} cột khác đúng một ô.`, t.i === 0 ? `An earlier column that is <b>identical</b>, or <b>differs in one cell</b>, gives a good substring: ${t.q} + ${t.o}.` : `${t.q} identical column${es(t.q)}, ${t.o} differing in one cell.`], { k: t.i + 1, eq: t.eq, df: t.df, tot: t.tot, lines: [1, 2, 3, 4, 5] })); else push(2, ["Cộng dồn qua từng chữ", "Add up letter by letter"], ["Mỗi chữ hỏi bảng đếm 11 lần.", "Each letter asks the count table 11 times."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> chuỗi con thoả mãn.`, `<b>${numE(answer)}</b> substring${es(answer)} qualify.`.replace(answer === 1 ? "qualify" : "\u0000", "qualifies")], ["Mỗi chữ tra 11 lần: <b>O(11 · n)</b>, bảng đếm 1.024 ô.", "11 look-ups per letter: <b>O(11 · n)</b>, with a table of 1,024 cells."], ["Chỉ cần chẵn lẻ của một đoạn? <b>XOR hai tiền tố</b>, như tổng tiền tố.", "Only parity matters over a range? <b>XOR two prefixes</b>, just like prefix sums."], { k: sm ? n : -1, lines: [3, 4] });
    return { answer, steps, w: w.slice(0, 9), n, sm, L, B, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { w, n, sm, L, B, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(word too long to draw)"]); else { const u = Math.min(38, (W - 50) / (n + 1)), x0 = W / 2 - ((n + 1) * u) / 2 + 12, X = (j) => x0 + (j + 0.5) * u, yw = y + 22, rh = 27; [...w].forEach((c, i) => g.box("w" + i, X(i + 1), yw, u - 6, 30, { t: c, size: 17, bold: true, r: 6, c: st.k === i + 1 && st.part === 2 ? "g1" : "g0", fill: "tint", on: st.k === i + 1 && st.part === 2 })); y = yw + 24; if (st.k >= 0) { const y1 = y + 8; L.forEach((c, r) => g.text("l" + r, x0 - 13, y1 + (r + 0.5) * rh, c, { size: 15, bold: true, c: "soft" })); B.slice(0, st.k + 1).forEach((v, j) => { const now = j === st.k && st.eq, e = st.eq && st.eq.includes(j), d = st.df && st.df.includes(j); v.forEach((b, r) => { const flip = d && b !== B[st.k][r]; g.box(`b${j}_${r}`, X(j), y1 + (r + 0.5) * rh, u - 8, rh - 5, { t: String(b), size: 15, bold: b === 1 || flip, r: 4, c: now ? "g1" : e ? "g2" : flip ? "g3" : b ? "ink" : "line", fill: now || e || flip ? "tint" : "pane", on: flip }); }); if (now || e || d) g.box("f" + j, X(j), y1 + (L.length * rh) / 2, u - 1, L.length * rh + 4, { t: "", r: 6, c: now ? "g1" : e ? "g2" : "g3", fill: "none", layer: 0 }); }); y = y1 + L.length * rh + 10; if (st.tot != null) { chips("q", [[`giống hệt: ${st.eq.length}`, `identical: ${st.eq.length}`], [`khác một ô: ${st.df.length}`, `one cell off: ${st.df.length}`]], (v, i) => (i ? "g3" : "g2"), { size: 14, h: 27 }); chips("t", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g0", { size: 14, h: 27 }); } } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
