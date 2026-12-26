const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 436, Find Right Interval. Each interval asks one question, the first start that is not before my end. Sort the starts once, keep the old numbers beside them, and halving finds the answer. Viewers play, pause, step or scrub, switch language, change speed and try random three to six intervals within 0 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4], [6, 8], [3, 3], [5, 9], [8, 10]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 4], [2, 3], [1, 2]]] },
    ex1: { name: ["Lồng nhau", "Nested"], input: [[[1, 4], [2, 3], [3, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 6), S = new Set(); while (S.size < n) S.add(r(0, 10)); return [[...S].map((s) => [s, r(s, Math.min(12, s + 5))])];
  },
  code: [
    ["xếp các cặp (điểm đầu, số thứ tự) tăng dần", "sort the pairs (start, number) in ascending order"],
    ["với mỗi khoảng [đầu, cuối]:", "for each interval [start, end]:"],
    ["    tìm nhị phân điểm đầu ĐẦU TIÊN ≥ cuối", "    binary search the FIRST start ≥ end"],
    ["    có:     ghi số thứ tự của khoảng đó", "    found:     write down the number of that interval"],
    ["    không có:     ghi −1", "    none:     write down −1"],
  ],

  record([V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = V.length, O = V.map((v, i) => i).sort((a, b) => V[a][0] - V[b][0]), S = [], answer = [], sm = n <= 7 && Math.max(...V.map((v) => v[1])) - Math.min(...V.map((v) => v[0])) <= 14; V.forEach(([a, b], i) => { let lo = 0, hi = n, looks = 0; while (lo < hi) { const m = (lo + hi) >> 1; looks++; if (V[O[m]][0] >= b) hi = m; else lo = m + 1; } answer.push(lo < n ? O[lo] : -1); if (sm) S.push({ i, b, pos: lo, looks }); });
    push(0, ["Khoảng nào đứng ngay bên phải?", "Which interval comes next on the right?"], ["Với mỗi khoảng, tìm khoảng có <b>điểm đầu nhỏ nhất</b> mà vẫn <b>≥ điểm cuối</b> của nó (có thể là chính nó). Trả về số thứ tự, không có thì −1.", "For each interval find the one with <b>the smallest start</b> that is still <b>≥ its end</b> (it may be itself). Return its number, or −1 if there is none."], { k: -1, o: 0 });
    push(0, [sm ? `[${answer.map(num).join(", ")}]` : `${num(answer.filter((x) => x >= 0).length)} khoảng tìm được`, sm ? `[${answer.map(numE).join(", ")}]` : `${numE(answer.filter((x) => x >= 0).length)} interval${es(answer.filter((x) => x >= 0).length)} found one`], ["Số nằm ở ô i là đáp án cho khoảng số i.", "The number in slot i is the answer for interval i."], { k: -1, o: n });
    push(1, ["Với mỗi khoảng, dò hết các khoảng khác?", "Scan all the others for each interval?"], [`Ở đây ${num(n)} × ${num(n)} = ${num(n * n)} lần nhìn. Với 20.000 khoảng là <b>400 triệu</b> lần: <b>O(n²)</b>.`, `Here ${numE(n)} × ${numE(n)} = ${numE(n * n)} look${es(n * n)}. With 20,000 intervals that is <b>400 million</b>: <b>O(n²)</b>.`], { k: -1, o: 0 });
    push(2, ["Xếp các điểm đầu theo thứ tự", "Put the starts in order"], ["Câu hỏi chỉ là: <b>điểm đầu đầu tiên ≥ điểm cuối này</b>. Xếp rồi thì chia đôi được. Nhớ mang theo <b>số thứ tự cũ</b> vì phải trả về nó.", "The question is only: <b>the first start ≥ this end</b>. Once sorted, we can halve. Carry the <b>old number</b> along, since that is what we return."], { k: -1, s: 1, o: 0, lines: [0] });
    if (sm) S.forEach((t, k) => { const f = t.pos < n ? O[t.pos] : -1; push(2, f < 0 ? [`Khoảng ${t.i}: không có đầu nào ≥ ${num(t.b)}`, `Interval ${t.i}: no start ≥ ${numE(t.b)}`] : [`Khoảng ${t.i}: đầu tiên ≥ ${num(t.b)} là ${num(V[f][0])}`, `Interval ${t.i}: the first start ≥ ${numE(t.b)} is ${numE(V[f][0])}`], f < 0 ? [`Mọi điểm đầu đều nhỏ hơn ${num(t.b)}: ghi <b>−1</b>.`, `Every start is below ${numE(t.b)}: write <b>−1</b>.`] : [`Đó là khoảng số <b>${f}</b>${f === t.i ? ", <b>chính nó</b>" : ""}. Chia đôi chỉ nhìn ${t.looks} lần.`, `It belongs to interval <b>${f}</b>${f === t.i ? ", <b>itself</b>" : ""}. Halving takes only ${t.looks} look${es(t.looks)}.`], { k, s: 1, o: k + 1, lines: f < 0 ? [2, 4] : [2, 3] }); }); else push(2, ["Hỏi lần lượt từng khoảng", "Ask for every interval"], [`${num(n)} lần tìm nhị phân.`, `${numE(n)} binary search${n === 1 ? "" : "es"}.`], { k: -1, o: 0, lines: [1, 2, 3, 4] });
    end([sm ? `<b>[${answer.map(num).join(", ")}]</b>` : "Đã trả lời hết.", sm ? `<b>[${answer.map(numE).join(", ")}]</b>` : "All answered."], ["Xếp một lần, rồi n lần chia đôi: <b>O(n log n)</b>.", "One sort, then n halvings: <b>O(n log n)</b>."], ["Hỏi nhiều lần “nhỏ nhất mà ≥ x” trên cùng một tập: <b>xếp một lần rồi tìm nhị phân</b>.", "Asking “the smallest that is ≥ x” many times on one set: <b>sort once, then binary search</b>."], { k: -1, s: 1, o: n });
    return { answer, steps, V: sm ? V : [], O: sm ? O : [], S, n, sm, answer };
  },

  draw(st, g, { V, O, S, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(quá nhiều khoảng để vẽ)", "(too many intervals to draw)"]); else { const lo = Math.min(...V.map((v) => v[0])), hi = Math.max(...V.map((v) => v[1])), x0 = 48, x1 = W - 20, X = (v) => (hi === lo ? (x0 + x1) / 2 : x0 + ((v - lo) / (hi - lo)) * (x1 - x0)), rh = 27, t = S[st.k], f = t && t.pos < n ? O[t.pos] : -1, top = y + 14, bot = top + (n - 1) * rh; if (t) { g.line("cut", X(t.b), top - 12, X(t.b), bot + 14, { c: "g1", w: 1.6, dash: true }); } V.forEach(([a, b], i) => { const yy = top + i * rh, me = t && t.i === i, hit = f === i, c = me ? "g1" : hit ? "g2" : "g0"; g.text("i" + i, 20, yy, String(i), { size: 14, bold: true, c: me ? "g1" : hit ? "g2" : "soft" }); g.line("l" + i, X(a), yy, X(b), yy, { c, w: me || hit ? 5 : 3.5 }); g.box("e" + i, X(b), yy, 9, 9, { t: "", r: 4.5, c, fill: "pane" }); g.box("s" + i, X(a), yy, hit ? 15 : 11, hit ? 15 : 11, { t: "", r: hit ? 7.5 : 5.5, c: hit ? "g2" : c, fill: "solid" }); }); const ax = bot + 24; g.line("ax", x0 - 6, ax, x1 + 6, ax, { c: "soft", w: 1.2 }); for (let v = lo; v <= hi; v++) { g.line("tk" + v, X(v), ax - 3, X(v), ax + 3, { c: "soft", w: 1.2 }); g.text("tl" + v, X(v), ax + 13, mi(v), { size: 11.5, c: t && t.b === v ? "g1" : "soft", bold: !!(t && t.b === v) }); } y = ax + 32; if (st.s) { const cw = Math.min(44, (W - 92) / n), bx = 86 + (W - 92 - n * cw) / 2; g.text("h1", bx - 6, y + 12, g.t(["điểm đầu", "starts"]), { size: 13, a: "end", c: "soft" }); g.text("h2", bx - 6, y + 37, g.t(["số", "number"]), { size: 13, a: "end", c: "soft" }); O.forEach((i, q) => { const lk = !t ? "g0" : q < t.pos ? "soft" : q === t.pos ? "g2" : "g0"; g.box("q" + i, bx + (q + 0.5) * cw, y + 12, cw - 4, 26, { t: mi(V[i][0]), size: 15, bold: true, r: 5, c: lk, fill: q === t?.pos ? "solid" : t && q < t.pos ? "none" : "tint" }); g.text("r" + i, bx + (q + 0.5) * cw, y + 37, String(i), { size: 13, bold: q === t?.pos, c: q === t?.pos ? "g2" : "soft" }); }); } y += 58; const cw = Math.min(40, (W - 92) / n), bx = 86 + (W - 92 - n * cw) / 2; g.text("al", bx - 6, y + 12, g.t(["đáp án", "answer"]), { size: 13, a: "end", c: "soft" }); answer.forEach((v, i) => { const has = i < st.o; g.box("a" + i, bx + (i + 0.5) * cw, y + 12, cw - 4, 28, { t: has ? mi(v) : "", size: 15, bold: true, r: 5, c: !has ? "line" : v < 0 ? "red" : "g2", fill: has ? "tint" : "none", on: t && t.i === i }); g.text("aj" + i, bx + (i + 0.5) * cw, y + 35, String(i), { size: 11.5, c: "soft" }); }); y += 46; }
    g.text("floor", 0, y, "");
  },
};
