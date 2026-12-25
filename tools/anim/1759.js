const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1759, Count Number of Homogenous Substrings. The number of one-letter substrings ending at a position equals the length of the current run of equal letters. Add up those run lengths in one pass. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbcccaa"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["xy"] },
    ex1: { name: ["Cả chuỗi một chữ", "One letter throughout"], input: ["zzzzz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => "aab"[r(0, 2)]).join("")];
  },
  code: [
    ["tổng = 0,     dài = 0", "sum = 0,     run = 0"],
    ["với từng vị trí i:", "for each position i:"],
    ["    s[i] = s[i − 1]:     dài + 1", "    s[i] = s[i − 1]:     run + 1"],
    ["    ngược lại:     dài = 1", "    otherwise:     run = 1"],
    ["    tổng + dài          (các chuỗi con kết thúc ở i)", "    sum + run          (the substrings ending at i)"],
    ["trả về tổng mod 1.000.000.007", "return sum mod 1,000,000,007"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, R = [], T = []; let tot = 0, q = 0; for (let i = 0; i < n; i++) { q = i && s[i] === s[i - 1] ? q + 1 : 1; tot += q; if (sm) { R.push(q); T.push({ i, q, tot }); } } const answer = tot % 1000000007, all = (n * (n + 1)) / 2;
    push(0, ["Đếm chuỗi con chỉ có một loại chữ", "Count substrings of a single letter"], ["Chuỗi con là đoạn liền nhau. Có bao nhiêu đoạn mà <b>mọi chữ đều giống nhau</b>? Ở chỗ khác nhau thì tính riêng.", "A substring is a contiguous stretch. How many have <b>all letters equal</b>? Different positions count separately."], { k: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `There are ${numE(answer)}`], sm ? ["Mỗi ô vuông là một đoạn, xếp trên chữ cuối của nó.", "Each square is one such stretch, stacked over its last letter."] : [`Chuỗi dài ${num(n)} chữ.`, `The string has ${numE(n)} letters.`], { k: n });
    push(1, ["Thử mọi đoạn?", "Test every stretch?"], [`Có ${num(all)} đoạn, mà chỉ ${num(tot)} đoạn đạt. Với 100.000 chữ là <b>5 tỉ</b> đoạn, lại còn phải kiểm tra từng đoạn.`, `There are ${numE(all)} stretch${all === 1 ? "" : "es"}, only ${numE(tot)} of them good. For 100,000 letters that is <b>5 billion</b>, each needing a check.`], { k: 0 });
    push(2, ["Đứng ở i, nhìn lui về trái", "Stand at i and look left"], ["Đoạn kết thúc ở i có thể bắt đầu ở <b>bất cứ chữ nào giống nó</b> liền trước. Vậy số đoạn đúng bằng <b>độ dài khối</b> tính tới i.", "A stretch ending at i may start at <b>any equal letter</b> right before it. So their number is <b>the run length</b> up to i."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Chữ ${s[t.i]}: thêm ${t.q}, tổng ${t.tot}`, `Letter ${s[t.i]}: ${t.q} more, total ${t.tot}`], t.q > 1 ? [`Giống chữ trước, khối dài <b>${t.q}</b>.`, `Same as before, the run is <b>${t.q}</b> long.`] : [t.i ? "Khác chữ trước, khối mới dài <b>1</b>." : "Chữ đầu tiên, khối dài <b>1</b>.", t.i ? "Different from before, a new run of <b>1</b>." : "The first letter, a run of <b>1</b>."], { k: t.i + 1, i: t.i, q: t.q, tot: t.tot, lines: [1, t.q > 1 ? 2 : 3, 4] })); else push(2, ["Một lượt từ trái sang phải", "One pass, left to right"], ["Mỗi chữ một phép so và một phép cộng.", "One comparison and one addition per letter."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn${tot >= 1000000007 ? " (đã lấy dư)" : ""}.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>${tot >= 1000000007 ? " (after the modulo)" : ""}.`], ["Một lượt: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b>, memory <b>O(1)</b>."], ["Đếm chuỗi con? Đếm <b>theo chỗ kết thúc</b> rồi cộng lại, không sót không trùng.", "Counting substrings? Count <b>by where they end</b> and add up: none missed, none twice."], { k: n, lines: [5] });
    return { answer, steps, s: sm ? s : "", R, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, R, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const mr = Math.max(...R), u = Math.min(42, (W - 12) / n), h = Math.min(26, 120 / mr), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 12 + mr * h, C = ["g0", "g1", "g3", "g4"], grp = []; let gg = -1; R.forEach((q) => { if (q === 1) gg++; grp.push(gg); }); s.split("").forEach((c, i) => { const col = C[grp[i] % 4], now = st.i === i; for (let q = 0; q < R[i]; q++) if (i < st.k) g.box(`q${i}_${q}`, X(i), yb - (q + 0.5) * h, u - 6, h - 4, { t: "", r: 4, c: col, fill: now ? "solid" : "tint" }); g.box("s" + i, X(i), yb + 22, u - 5, 34, { t: c, size: 18, bold: true, r: 6, c: i < st.k || !st.k ? col : "line", fill: i < st.k || !st.k ? "tint" : "pane", on: now }); }); g.line("ax", X(0) - u / 2, yb, X(n - 1) + u / 2, yb, { c: "soft", w: 1.5 }); y = yb + 50; if (st.i != null) { chips("e", Array.from({ length: Math.min(6, st.q) }, (_, q) => (q === 5 ? "…" : s[st.i].repeat(q + 1))), () => C[grp[st.i] % 4], { size: 14, h: 26 }); chips("t", [[`tổng: ${st.tot}`, `sum: ${st.tot}`]], () => "g2", { size: 14, h: 26 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
