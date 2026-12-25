const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2559, Count Vowel Strings in Ranges. Whether a word is good never depends on the query, so turn words into 0 or 1 once and keep running counts. A query is then a single subtraction. Viewers play, pause, step or scrub, switch language, change speed and try random short word lists with a few queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ace", "bee", "io", "ox", "era", "a", "sea"], [[0, 4], [2, 5], [3, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["aba", "bcb", "ece", "aa", "e"], [[0, 2], [1, 4], [1, 1]]] },
    ex1: { name: ["Mọi từ đều đẹp", "Every word is good"], input: [["a", "e", "i"], [[0, 2], [0, 1], [2, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7); return [arr(n, () => ["ace", "io", "bee", "ox", "era", "a", "cat", "ode", "tie", "abe", "it"][r(0, 10)]), arr(r(1, 4), () => { const a = r(0, n - 1); return [a, r(a, n - 1)]; })];
  },
  code: [
    ["dồn[0] = 0", "run[0] = 0"],
    ["với mỗi từ thứ i:", "for each word number i:"],
    ["    đẹp = chữ đầu và chữ cuối đều là nguyên âm", "    good = first and last letters are both vowels"],
    ["    dồn[i + 1] = dồn[i] + (1 nếu đẹp)", "    run[i + 1] = run[i] + (1 if good)"],
    ["với mỗi câu hỏi (l, r):   trả lời dồn[r + 1] − dồn[l]", "for each query (l, r):   answer run[r + 1] − run[l]"],
  ],

  record([w, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, V = "aeiou", F = w.map((x) => (V.includes(x[0]) && V.includes(x[x.length - 1]) ? 1 : 0)), P = [0]; F.forEach((f, i) => P.push(P[i] + f)); const answer = Q.map(([l, r1]) => P[r1 + 1] - P[l]), sm = n <= 8 && w.every((x) => x.length <= 5) && Q.length <= 6, tt = P[n];
    push(0, ["Đếm từ đẹp trong từng đoạn", "Count good words in ranges"], ["Từ đẹp có <b>chữ đầu và chữ cuối</b> đều là nguyên âm (a, e, i, o, u). Mỗi câu hỏi cho một đoạn vị trí.", "A good word has a vowel (a, e, i, o, u) as <b>both first and last letter</b>. Each query gives a range of positions."], {});
    push(0, [`Có ${num(tt)} từ đẹp`, `${numE(tt)} good word${es(tt)}`], ["Từ chỉ có <b>một chữ</b> thì chữ đầu cũng là chữ cuối.", "In a <b>one-letter</b> word the first letter is also the last."], { f: true });
    push(1, ["Mỗi câu đếm lại từ đầu?", "Count again for each query?"], ["Tốn <b>O(n · q)</b>, tới 10¹⁰ phép kiểm tra.", "That costs <b>O(n · q)</b>, up to 10¹⁰ checks."], {});
    push(2, ["Từ nào đẹp thì luôn đẹp", "A good word is always good"], ["Không phụ thuộc câu hỏi, nên đổi thành <b>0 hoặc 1</b> một lần.", "It does not depend on the query, so turn it into <b>0 or 1</b> once."], { f: true, k: 0, lines: [0, 1, 2] });
    push(2, ["Cộng dồn các số 1", "Add up the ones"], [`dồn[i] là số từ đẹp trong <b>i từ đầu tiên</b>.`, `run[i] is the number of good words among <b>the first i</b>.`], { f: true, k: n, lines: [3] });
    if (sm) Q.forEach(([l, r1], q) => push(2, [`Đoạn ${l} … ${r1}: ${P[r1 + 1]} − ${P[l]} = ${answer[q]}`, `Range ${l} … ${r1}: ${P[r1 + 1]} − ${P[l]} = ${answer[q]}`], [`Số từ đẹp đến hết ${r1}, trừ đi số từ đẹp <b>trước ${l}</b>.`, `Good words up to ${r1}, minus those <b>before ${l}</b>.`], { f: true, k: n, q, l, r1, lines: [4] })); else push(2, ["Mỗi câu một phép trừ", "One subtraction per query"], ["Không phải duyệt lại từ nào.", "No word is visited again."], { lines: [4] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : ["Mọi câu hỏi đã có đáp án.", "Every query is answered."], ["Cộng dồn một lượt, mỗi câu O(1): <b>O(n + q)</b>.", "One pass, then O(1) per query: <b>O(n + q)</b>."], ["Nhiều câu hỏi về đoạn trên mảng cố định? <b>Tổng dồn</b>.", "Many range questions on a fixed array? <b>Running sums</b>."], { f: true, k: n, q: 99, lines: [4] });
    return { answer, steps, w, Q, F, P, n, sm, answer };
  },

  draw(st, g, { w, Q, F, P, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const inn = (i) => st.l != null && i >= st.l && i <= st.r1, sw = 34, cw = Math.min(46, (W - 14 - sw * 2) / n), x0 = W / 2 - cw * n / 2 + 8, X = (i) => x0 + cw * i, y1 = y + 18; w.forEach((x, i) => { const c = st.l != null && !inn(i); g.box("w" + i, X(i) + cw / 2, y1, cw - 4, 30, { t: x, size: 13.5, bold: true, r: 6, c: st.f && F[i] ? "g2" : "soft", fill: st.f && F[i] ? "tint" : "pane", on: inn(i), dim: c }); g.text("i" + i, X(i) + cw / 2, y1 + 25, String(i), { size: 11.5, c: "soft" }); }); y = y1 + 36; if (st.f && st.k != null) { const y2 = y + 14; F.forEach((v, i) => g.box("f" + i, X(i) + cw / 2, y2, cw - 4, 26, { t: String(v), size: 14, bold: true, r: 6, c: v ? "g2" : "soft", fill: v ? "tint" : "pane", dim: st.l != null && !inn(i) })); g.text("fl", x0 - 7, y2, g.t(["đẹp", "good"]), { size: 12, c: "soft", a: "end" }); y = y2 + 18; } if (st.k) { const y3 = y + 18; P.forEach((v, i) => g.box("p" + i, X(i), y3, 27, 27, { t: String(v), size: 14, bold: true, r: 13, c: i === st.l ? "red" : st.l != null && i === st.r1 + 1 ? "g1" : "g3", fill: "tint", on: i === st.l || (st.l != null && i === st.r1 + 1) })); g.text("pl", x0 - 18, y3, g.t(["dồn", "run"]), { size: 12, c: "soft", a: "end" }); y = y3 + 22; } y += 4; chips("q", Q.map(([a, b], i) => (st.q >= i ? `${a}…${b}: ${answer[i]}` : `${a}…${b}`)), (_, i) => (i === st.q ? "g2!" : st.q > i ? "g2" : ""), { size: 13, h: 27 }); }
    if (st.done) ans(sm ? answer.join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
