const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1624, Largest Substring Between Two Equal Characters. For one letter, the widest pair is its first and its last place. So remember only where each letter was first seen. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacda"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abca"] },
    ex1: { name: ["Không chữ nào lặp", "No repeated letter"], input: ["cbzxy"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    "first, best = {}, -1",
    "for i, c in enumerate(s):",
    "    if c in first:",
    "        best = max(best, i - first[c] - 1)",
    "    else:",
    "        first[c] = i",
    "return best",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, F = {}, S = [], toy = n <= 11; let best = -1, at = null; [...s].forEach((c, i) => { const seen = c in F, w = seen ? i - F[c] - 1 : -1, up = w > best; if (!seen) F[c] = i; if (up) { best = w; at = [F[c], i]; } S.push({ i, c, seen, w, up, best, F: { ...F } }); });
    const answer = best; { let v = -1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (s[i] === s[j]) v = Math.max(v, j - i - 1); if (v !== answer) throw new Error("differs from trying every pair"); }
    const L = {}; let nb = -1, na = null; [...s].forEach((c, i) => { if (c in L && i - L[c] - 1 > nb) { nb = i - L[c] - 1; na = [L[c], i]; } L[c] = i; }); const bad = nb !== answer, N = (v, f) => f(v).replace("-", "−");
    push(0, ["Đoạn dài nhất kẹp giữa hai chữ giống nhau", "The longest stretch between two equal letters"], ["Hai chữ ở hai đầu <b>không được tính</b>. Không chữ nào lặp lại thì trả về −1.", "The two end letters <b>do not count</b>. If no letter repeats, return −1."], {});
    push(0, answer < 0 ? ["Không chữ nào lặp lại: −1", "No letter repeats: −1"] : [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`], answer < 0 ? ["Không có cặp nào để kẹp.", "There is no pair to stand between."] : [`Giữa hai chữ “${s[at[0]]}” ở vị trí ${num(at[0])} và ${num(at[1])}.`, `Between the “${s[at[0]]}” at ${numE(at[0])} and the one at ${numE(at[1])}.`], answer < 0 ? {} : { at });
    push(1, ["So với lần gặp gần nhất?", "Compare with the latest sighting?"], bad ? [`Chỉ được <b>${num(nb)}</b>. Lần gặp gần nhất cho đoạn <b>ngắn</b>, còn ta cần đoạn dài.`, `That finds only <b>${numE(nb)}</b>. The latest sighting gives a <b>short</b> stretch, and we want a long one.`] : ["Ở đây không sao, nhưng với “aba…a” thì hỏng: phải so với lần <b>đầu tiên</b>. Còn thử mọi cặp thì O(n²).", "It does no harm here, but “aba…a” fails: compare with the <b>first</b> one. Trying every pair is O(n²)."], bad ? { at: na, bad: true } : {});
    push(1, ["Chỉ nhớ nơi gặp lần đầu", "Remember only the first place"], ["Đoạn xa nhất của một chữ luôn bắt đầu từ <b>lần xuất hiện đầu tiên</b>. Ghi rồi thì không sửa nữa.", "A letter's widest stretch always starts at its <b>first appearance</b>. Once noted, it is never changed."]);
    if (toy) S.forEach((e) => push(2, e.seen ? [`“${e.c}” đã gặp ở ${num(F[e.c])}: ở giữa có ${num(e.w)}`, `“${e.c}” was first at ${numE(F[e.c])}: ${numE(e.w)} between`] : [`“${e.c}” gặp lần đầu: ghi ${num(e.i)}`, `“${e.c}” is new: note ${numE(e.i)}`], e.seen ? [`${num(e.i)} − ${num(F[e.c])} − 1 = ${num(e.w)}. ${e.up ? `Kỷ lục mới: <b>${num(e.best)}</b>.` : `Kỷ lục vẫn là ${num(e.best)}.`}`, `${numE(e.i)} − ${numE(F[e.c])} − 1 = ${numE(e.w)}. ${e.up ? `A new best: <b>${numE(e.best)}</b>.` : `The best is still ${numE(e.best)}.`}`] : ["Chưa có cặp nào cho chữ này.", "No pair for this letter yet."], { i: e.i, now: e.seen ? [F[e.c], e.i] : null, F: e.F, best: e.best, lines: e.seen ? [1, 2, 3] : [1, 2, 4, 5] }));
    else push(2, ["Đi qua từng chữ", "Go through the letters"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { lines: [1, 2, 3, 4, 5] });
    end([`<b>${N(answer, num)}</b>.`, `<b>${N(answer, numE)}</b>.`], ["Mỗi chữ tra một lần: <b>O(n)</b>, bảng có nhiều nhất 26 ô.", "One lookup per letter: <b>O(n)</b>, with a table of at most 26 entries."], ["Cần khoảng cách <b>xa nhất</b>: nhớ lần <b>đầu tiên</b>. Cần <b>gần nhất</b>: nhớ lần <b>cuối cùng</b>, như bài 219.", "For the <b>farthest</b> pair remember the <b>first</b> place. For the <b>nearest</b>, remember the <b>latest</b>, as in problem 219."], answer < 0 ? {} : { at });
    return { answer, steps, s, n, toy };
  },

  draw(st, g, { s, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(string too long to draw)"]); else {
      y += 44; const p = st.at || st.now, k = st.bad ? "red" : st.at ? "g2" : "g1", R = cells("a", [...s], (c, i) => (p && (i === p[0] || i === p[1]) ? k + "#" : p && i > p[0] && i < p[1] ? k : i === st.i ? "g1#" : st.i !== undefined && i > st.i ? "line" : "g0"), { h: 38, max: 50 });
      if (p) { g.line("p", R.X(p[0]), R.y - 24, R.X(p[1]), R.y - 24, { c: k, w: 2.4, bend: 12 + 3 * (p[1] - p[0]) }); }
      y += 8;
      if (st.F) { note("h", ["gặp lần đầu ở", "first seen at"], { size: 13 }); chips("f", Object.entries(st.F).map(([c, i]) => c + ": " + i), (v, i) => (v[0] === s[st.i] ? "g1#" : "g3"), { size: 14.5, h: 28, min: 46 }); note("b", [`kỷ lục: ${String(st.best).replace("-", "−")}`, `best: ${String(st.best).replace("-", "−")}`], { size: 15, bold: true, c: "g2" }); } else if (!st.done) y += 74;
    }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
