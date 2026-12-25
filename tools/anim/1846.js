const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1846, Maximum Element After Decreasing and Rearranging. Each number is only a ceiling, since it may go down but never up. Sort, then climb one step at a time whenever the ceiling allows. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 2, 9, 1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 1, 2, 1]] },
    ex1: { name: ["Số rất lớn", "Very large numbers"], input: [[100, 1, 1000]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 3) ? r(1, 9) : r(10, 1000))];
  },
  code: [
    ["sắp xếp tăng dần,     cao = 0", "sort in increasing order,     height = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    cao = nhỏ hơn giữa x và cao + 1", "    height = min(x, height + 1)"],
    ["trả về cao", "return height"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice().sort((a, b) => a - b), V = []; let h = 0; S.forEach((x) => { h = Math.min(x, h + 1); V.push(h); }); const answer = h, sm = n <= 10, nv = Math.min(n, S[n - 1]);
    push(0, ["Giảm và xếp lại để lên cao nhất", "Lower and reorder to climb highest"], ["Được xếp lại tuỳ ý và <b>giảm</b> bất kỳ số nào. Kết quả phải bắt đầu bằng <b>1</b>, hai số kề nhau chênh không quá <b>1</b>. Số lớn nhất có thể là bao nhiêu?", "Reorder freely and <b>lower</b> any number. The result must start with <b>1</b>, and neighbours differ by at most <b>1</b>. How large can the largest be?"], { a: A });
    push(0, [`Lên được tới ${num(answer)}`, `We can reach ${numE(answer)}`], [sm ? `Ví dụ: ${V.join(", ")}.` : `Từ ${num(n)} số.`, sm ? `For example: ${V.join(", ")}.` : `From ${numE(n)} numbers.`], { a: S, k: n });
    push(1, ["Cứ có n số là lên được n?", "With n numbers, do we reach n?"], nv > answer ? [`Tưởng được <b>${num(nv)}</b>, nhưng các số nhỏ <b>không tăng lên được</b>, nên có bậc bị lặp lại. Thật ra chỉ ${num(answer)}.`, `It looks like <b>${numE(nv)}</b>, but small numbers <b>can’t go up</b>, so some steps repeat. It is really ${numE(answer)}.`] : ["Ở đây thì đúng, nhưng nếu có nhiều số nhỏ giống nhau thì vài bậc <b>bị lặp lại</b>.", "Right here, but with several equal small numbers some steps <b>repeat</b>."], { a: S, wish: true, bad: nv > answer });
    push(2, ["Mỗi số là một cái trần", "Each number is a ceiling"], ["Số nhỏ có trần thấp, nên cho nó đứng <b>ở các bậc đầu</b>. Vậy sắp xếp tăng dần.", "A small number has a low ceiling, so let it serve <b>the first steps</b>. Hence sort in increasing order."], { a: S, k: 0, lines: [0] });
    if (sm) S.forEach((x, i) => { const p = i ? V[i - 1] : 0; push(2, [`Trần ${num(x)}: lên bậc ${V[i]}`, `Ceiling ${numE(x)}: height ${V[i]}`], V[i] === p + 1 ? [V[i] < x ? `Giảm ${num(x)} xuống ${V[i]}, cao hơn trước 1.` : `Vừa đúng trần, cao hơn trước 1.`, V[i] < x ? `Lower ${numE(x)} to ${V[i]}, one above the last.` : "Exactly the ceiling, one above the last."] : [`Trần chỉ ${num(x)} nên <b>không lên được</b>, giữ nguyên bậc.`, `The ceiling is just ${numE(x)}, so <b>no climb</b>: stay level.`], { a: S, k: i + 1, i, lines: [1, 2] }); }); else push(2, ["Lên từng bậc", "Climb step by step"], ["Mỗi số xem một lần.", "Each number once."], { a: S, k: n, lines: [1, 2] });
    end([`Số lớn nhất có thể là <b>${num(answer)}</b>.`, `The largest possible value is <b>${numE(answer)}</b>.`], ["Sắp xếp là phần tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Chỉ được giảm? Coi mỗi số là <b>cái trần</b>, rồi dùng trần thấp trước.", "Only decreases allowed? Treat each number as <b>a ceiling</b> and use the low ones first."], { a: S, k: n, lines: [3] });
    return { answer, steps, V: sm ? V : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { V, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const top = n + 2, H = 150, u = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 14 + H, s = H / top, Y = (v) => yb - Math.min(v, top) * s; st.a.forEach((v, i) => { const cut = v > top, now = st.i === i, k = st.k != null && i < st.k; g.box("c" + i, X(i), (yb + Y(v)) / 2, u - 8, yb - Y(v), { t: "", r: 4, c: k ? "line" : now ? "g1" : "g0", fill: "pane", dash: k, layer: 0 }); if (cut) g.text("m" + i, X(i), Y(v) + 9, "⋮", { size: 14, bold: true, c: "soft" }); if (k) g.box("v" + i, X(i), (yb + Y(V[i])) / 2, u - 8, yb - Y(V[i]), { t: V[i] * s > 15 ? String(V[i]) : "", size: 16, bold: true, r: 4, c: now ? "g1" : "g2", fill: now ? "solid" : "tint" }); else if (st.wish) { const w = Math.min(i + 1, n), bad = w > v; g.box("v" + i, X(i), (yb + Y(w)) / 2, u - 8, yb - Y(w), { t: w * s > 15 ? String(w) : "", size: 16, bold: true, r: 4, c: bad ? "red" : "g2", fill: "tint", dash: bad }); } g.text("t" + i, X(i), yb + 14, String(v), { size: v > 999 ? 13 : 15, bold: true, c: now ? "g1" : "ink" }); }); g.line("ax", X(0) - u / 2, yb, X(n - 1) + u / 2, yb, { c: "soft", w: 1.6 }); y = yb + 32; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
