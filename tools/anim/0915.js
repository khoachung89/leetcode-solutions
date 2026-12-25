const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 915, Partition Array into Disjoint Intervals. Let the left part grow only when it is forced to. A number below the left part's largest cannot stand on the right, so the cut must move past it. Viewers play, pause, step or scrub, switch language, change speed and try random short rows that can be cut.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 6, 3, 7, 9, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 0, 3, 8, 6]] },
    ex1: { name: ["Cắt ngay sau số đầu", "Cut after the first"], input: [[1, 3, 2, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const n = r(2, 11), a = arr(n, (_) => 0).map((_, i) => r(0, 6) + (r(0, 1) ? i : 0)); for (let k = 1; k < n; k++) if (Math.max(...a.slice(0, k)) <= Math.min(...a.slice(k))) return [a]; }
  },
  code: [
    ["dài = 1,     trái = số đầu,     cao = số đầu", "len = 1,     left = first number,     top = first number"],
    ["với mỗi số x tiếp theo,     ở vị trí i:", "for each next number x,     at position i:"],
    ["    cao = lớn hơn của (cao, x)", "    top = max(top, x)"],
    ["    x < trái:     x buộc phải ở bên trái", "    x < left:     x has to be on the left side"],
    ["        dài = i + 1,     trái = cao", "        len = i + 1,     left = top"],
    ["trả về dài", "return len"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let lm = A[0], sm0 = A[0], len = 1; for (let i = 1; i < n; i++) { sm0 = Math.max(sm0, A[i]); const f = A[i] < lm, o = lm; if (f) { len = i + 1; lm = sm0; } S.push({ i, f, o, lm, sm: sm0, len }); } const answer = len, sm = n <= 13, g1 = (() => { let m = A[0], i = 1; while (i < n && A[i] < m) i++; return i; })(), mn = Math.min(...A.slice(answer));
    push(0, ["Cắt đôi: trái không lớn hơn phải", "Cut in two: left never above right"], ["Mọi số bên trái phải <b>nhỏ hơn hoặc bằng</b> mọi số bên phải. Phần trái ngắn nhất là bao nhiêu số? Đề bảo đảm cắt được.", "Every number on the left must be <b>at most</b> every number on the right. How short can the left part be? A cut always exists."], {});
    push(0, [`Phần trái ngắn nhất: ${num(answer)} số`, `The shortest left part: ${numE(answer)}`], [`Lớn nhất bên trái là ${num(lm)}, nhỏ nhất bên phải là ${num(mn)}.`, `Largest on the left is ${numE(lm)}, smallest on the right is ${numE(mn)}.`], { len: answer, lm });
    push(1, ["Cắt ngay khi gặp số đủ lớn?", "Cut at the first number large enough?"], g1 !== answer ? [`Cắt sau ${num(g1)} số, nhưng phía sau <b>vẫn còn số nhỏ hơn ${num(Math.max(...A.slice(0, g1)))}</b>. Sai. Còn thử từng chỗ rồi quét lại thì mất O(n²).`, `That cuts after ${numE(g1)}, but a number <b>below ${numE(Math.max(...A.slice(0, g1)))} comes later</b>. Wrong. Trying each cut and rescanning takes O(n²).`] : ["Lần này đúng, nhưng phía sau có thể còn số nhỏ hơn. Còn thử từng chỗ rồi quét lại thì mất O(n²).", "Right this time, but a smaller number may come later. Trying each cut and rescanning takes O(n²)."], { len: g1, lm: Math.max(...A.slice(0, g1)), bad: g1 !== answer ? 1 : 0 });
    push(2, ["Chỉ nới ra khi bị ép", "Grow only when forced"], ["Bắt đầu với phần trái chỉ có số đầu tiên. Gặp số <b>nhỏ hơn số lớn nhất bên trái</b> thì nó không thể đứng bên phải, nên phần trái phải kéo dài tới đó.", "Start with just the first number on the left. A number <b>below the left part's largest</b> cannot stand on the right, so the left part must stretch to it."], { len: 1, lm: A[0], k: 1, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.f ? [`${num(A[t.i])} < ${num(t.o)}: kéo phần trái tới đây`, `${numE(A[t.i])} < ${numE(t.o)}: stretch the left part`] : [`${num(A[t.i])} ≥ ${num(t.o)}: để yên`, `${numE(A[t.i])} ≥ ${numE(t.o)}: leave it`], t.f ? [`Phần trái dài <b>${t.len}</b>, số lớn nhất của nó giờ là <b>${num(t.lm)}</b>.`, `The left part has <b>${t.len}</b> numbers, its largest is now <b>${numE(t.lm)}</b>.`] : [`Có thể đứng bên phải. Lớn nhất từng thấy: ${num(t.sm)}.`, `It may stand on the right. Largest seen so far: ${numE(t.sm)}.`], { len: t.len, lm: t.lm, k: t.i + 1, u: t.i, lines: t.f ? [1, 2, 3, 4] : [1, 2] })); else push(2, ["Đi qua dãy một lần", "One walk over the row"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [1, 2, 3, 4] });
    end([`Phần trái có <b>${num(answer)}</b> số.`, `The left part has <b>${numE(answer)}</b> number${es(answer)}.`], ["Một lượt đi, ba biến: <b>O(n)</b>, nhớ O(1).", "One walk, three variables: <b>O(n)</b>, O(1) memory."], ["Muốn cái ngắn nhất thì bắt đầu từ <b>nhỏ nhất có thể</b> và chỉ nới ra khi <b>không còn cách nào khác</b>.", "To get the shortest, start <b>as small as possible</b> and grow only when <b>there is no other way</b>."], { len: answer, lm });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { y += 6; const y0 = y, H = 112, b = bars("a", A, H, (v, i) => (i < (st.len || 0) ? (st.bad ? "g1" : "g2") : st.bad && v < st.lm ? "red!" : st.k && i >= st.k ? "line" : st.len ? "g0" : "soft") + (st.u === i ? "!" : ""), { max: 46 }); if (st.len) { const yl = b.Y(st.lm), x1 = b.X(0) - b.c / 2 - 2, x2 = b.X(n - 1) + b.c / 2 + 2; g.line("lm", x1, yl, x2, yl, { c: st.bad ? "red" : "g1", w: 2, dash: true, layer: 2 }); if (st.len < n) g.line("ct", b.X(st.len - 0.5), y0 - 6, b.X(st.len - 0.5), y0 + H + 22, { c: "ink", w: 2.4, layer: 0 }); note("lg", [`trái: ${st.len} số, lớn nhất ${st.lm}`, `left: ${st.len} number${st.len === 1 ? "" : "s"}, largest ${st.lm}`], { size: 14, bold: true, c: st.bad ? "red" : "g2" }); } }
    if (st.done) ans([`${out} số`, `${outE} number${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
