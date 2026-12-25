const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1456, Maximum Number of Vowels in a Substring of Given Length. Neighboring windows share all but two letters. When the window slides one step, only the letter that enters and the letter that leaves can change the vowel count. Viewers play, pause, step or scrub, switch language, change speed and try random lowercase words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["tomatoes", 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abciiidef", 3] },
    ex1: { name: ["Không có nguyên âm", "No vowels"], input: ["bcdfg", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10); return [arr(n, () => "aeioubcdt"[r(0, 8)]).join(""), r(1, n)];
  },
  code: [
    ["đếm = số nguyên âm trong k chữ đầu,     tốt nhất = đếm", "count = vowels in the first k letters,     best = count"],
    ["trượt cửa sổ sang phải từng bước:", "slide the window right one step at a time:"],
    ["    chữ mới vào là nguyên âm:     đếm + 1", "    the letter coming in is a vowel:     count + 1"],
    ["    chữ cũ ra là nguyên âm:     đếm − 1", "    the letter going out is a vowel:     count − 1"],
    ["    tốt nhất = max(tốt nhất, đếm)", "    best = max(best, count)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = (c) => "aeiou".includes(c), T = [], sm = n <= 11; let c = 0, answer = 0, bl = 0; for (let i = 0; i < n; i++) { if (V(s[i])) c++; if (i >= k && V(s[i - k])) c--; if (i >= k - 1) { const up = c > answer || i === k - 1; if (up) { answer = c; bl = i - k + 1; } if (sm) T.push({ l: i - k + 1, c, b: answer, up }); } } const wk = (n - k + 1) * k;
    push(0, [`Cửa sổ ${num(k)} chữ nhiều nguyên âm nhất`, `The ${numE(k)}-letter window with most vowels`], [`Trong mọi đoạn liền dài đúng <b>${num(k)}</b>, đoạn nhiều nguyên âm (a, e, i, o, u) nhất có mấy nguyên âm?`, `Among all stretches of exactly <b>${numE(k)}</b> letters, what is the most vowels (a, e, i, o, u) one can hold?`], {});
    push(0, [`Nhiều nhất ${num(answer)}`, `${numE(answer)} at most`], answer ? [sm ? `Ví dụ đoạn "${s.slice(bl, bl + k)}".` : "Ở đoạn tốt nhất.", sm ? `For example in "${s.slice(bl, bl + k)}".` : "In the best stretch."] : ["Chuỗi không có nguyên âm nào.", "The string has no vowel."], { l: bl, up: 1 });
    push(1, ["Đếm lại từng cửa sổ?", "Recount every window?"], [`Phải đọc ${num(wk)} chữ cho chuỗi ${num(n)} chữ. Với 100.000 chữ và k = 50.000 thì tới <b>2,5 tỉ</b> lần đọc.`, `That reads ${numE(wk)} letter${es(wk)} for a string of ${numE(n)}. With 100,000 letters and k = 50,000 it is <b>2.5 billion</b> reads.`], {});
    push(2, ["Hai cửa sổ liền nhau gần như y hệt", "Neighboring windows are almost the same"], ["Trượt một bước thì chỉ <b>một chữ vào</b> và <b>một chữ ra</b>. Chỉ cần sửa số đếm theo hai chữ đó.", "One step brings <b>one letter in</b> and <b>one letter out</b>. Adjust the count for just those two."], { lines: [0, 1] });
    if (sm) T.forEach((t) => { const a = s[t.l + k - 1], z = t.l ? s[t.l - 1] : ""; push(2, t.l ? [`Thêm ${a}, bớt ${z}: ${t.c}`, `Add ${a}, drop ${z}: ${t.c}`] : [`Cửa sổ đầu: ${t.c} nguyên âm`, `First window: ${t.c} vowel${es(t.c)}`], t.l ? [`${a} ${V(a) ? "là nguyên âm: <b>+1</b>" : "là phụ âm"}. ${z} ${V(z) ? "là nguyên âm: <b>−1</b>" : "là phụ âm"}. Tốt nhất ${t.b}.`, `${a} is ${V(a) ? "a vowel: <b>+1</b>" : "a consonant"}. ${z} is ${V(z) ? "a vowel: <b>−1</b>" : "a consonant"}. Best ${t.b}.`] : ["Chỉ lần đầu mới phải đếm cả cửa sổ.", "Only the first window is counted in full."], { l: t.l, c: t.c, b: t.b, up: t.up, sl: t.l > 0, lines: t.l ? [1, ...(V(a) ? [2] : []), ...(V(z) ? [3] : []), 4] : [0] }); }); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Mỗi chữ vào một lần, ra một lần.", "Each letter enters once and leaves once."], { lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b>`, `<b>${numE(answer)}</b>`], ["Mỗi chữ vào và ra một lần: <b>O(n)</b>.", "Each letter enters and leaves once: <b>O(n)</b>."], ["Mọi đoạn dài cố định? <b>Trượt</b> và chỉ tính phần vừa vào, vừa ra.", "Every stretch of a fixed length? <b>Slide</b> and count only what enters and leaves."], { l: bl, up: 1, b: answer, lines: [5] });
    return { answer, steps, s: sm ? s : "", n, k, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, k, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(44, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 26, w = st.l != null, V = (c) => "aeiou".includes(c); if (w) g.box("win", (X(st.l) + X(st.l + k - 1)) / 2, y0, k * u, 50, { t: "", r: 10, c: st.up ? "g2" : "g1", fill: "none", layer: 0, edge: 2.5 }); [...s].forEach((c, i) => { const inn = w && i >= st.l && i < st.l + k, v = V(c); g.box("s" + i, X(i), y0, u - 8, 38, { t: c, size: 18, bold: v, r: 7, c: v ? (inn ? (st.up ? "g2" : "g1") : "g0") : "line", fill: v ? "tint" : "pane", dim: w && !inn && !(st.sl && i === st.l - 1) }); }); y = y0 + 28; if (st.sl) { g.text("out", X(st.l - 1), y + 9, ["ra", "out"], { size: 13.5, bold: true, c: "red" }); g.text("inn", X(st.l + k - 1), y + 9, ["vào", "in"], { size: 13.5, bold: true, c: "g2" }); } y += 22; if (st.c != null) chips("sc", [g.t(["đang có: ", "now: "]) + st.c, g.t(["tốt nhất: ", "best: "]) + st.b], (v, i) => (i ? "g2" : "g1"), { size: 15, h: 31 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
