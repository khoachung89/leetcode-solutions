const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2078, Two Furthest Houses With Different Colors. Some farthest pair always uses the first or the last house, so each house is compared only with those two ends. Viewers play, pause, step or scrub, switch language, change speed and try random rows of 5 to 8 houses in up to 3 colours.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 6, 1, 1, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 8, 3, 8, 3]] },
    ex1: { name: ["Hai đầu khác màu", "The ends differ"], input: [[4, 4, 4, 4, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 8), p = [r(0, 3), r(4, 6), r(7, 9)], A = arr(n, () => p[Math.min(2, r(0, 5))]); if (A.every((v) => v === A[0])) A[r(1, n - 1)] = A[0] === p[1] ? p[0] : p[1]; return [A];
  },
  code: [
    "n, best = len(colors), 0",
    "for i in range(n):",
    "    if colors[i] != colors[0]:",
    "        best = max(best, i)",
    "    if colors[i] != colors[n - 1]:",
    "        best = max(best, n - 1 - i)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let best = 0, pair = null;
    for (let i = 0; i < n; i++) { const a = A[i] !== A[0], b = A[i] !== A[n - 1], old = best; if (a && i > best) { best = i; pair = [0, i]; } if (b && n - 1 - i > best) { best = n - 1 - i; pair = [i, n - 1]; } S.push({ i, a, b, old, best, pair }); }
    const answer = best; let plain = 0, first = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i] !== A[j]) { plain = Math.max(plain, j - i); if (!i) first = Math.max(first, j); }
    if (answer !== plain) throw new Error("recorded run differs from all pairs");
    const pal = [...new Set(A)], fooled = first !== answer;
    push(0, ["Hai nhà khác màu xa nhau nhất", "The two farthest houses of different colours"], ["Mỗi số là một <b>màu</b>. Khoảng cách là hiệu của hai vị trí.", "Each number is a <b>colour</b>. The distance is the difference of the two indexes."], {});
    push(0, [`Xa nhất: ${answer}`, `The farthest: ${answer}`], [`Nhà ${pair[0]} (màu ${A[pair[0]]}) và nhà ${pair[1]} (màu ${A[pair[1]]}): ${pair[1]} − ${pair[0]} = <b>${answer}</b>.`, `House ${pair[0]} (colour ${A[pair[0]]}) and house ${pair[1]} (colour ${A[pair[1]]}): ${pair[1]} − ${pair[0]} = <b>${answer}</b>.`], { pair });
    push(1, fooled ? ["Chỉ so với nhà đầu tiên?", "Compare with the first house only?"] : ["Thử mọi cặp nhà?", "Try every pair of houses?"], fooled ? [`Nhà xa nhất khác màu nhà 0 chỉ cách <b>${first}</b>: thiếu mất đáp án ${answer}. Còn thử mọi cặp thì tới ${num(n * (n - 1) / 2)} cặp.`, `The farthest house that differs from house 0 is only <b>${first}</b> away: the answer ${answer} is missed. Trying every pair means ${numE(n * (n - 1) / 2)} pairs.`] : [`${n} nhà có <b>${num(n * (n - 1) / 2)}</b> cặp: O(n²), mà phần lớn là các cặp đứng gần nhau.`, `${n} houses make <b>${numE(n * (n - 1) / 2)}</b> pair${es(n * (n - 1) / 2)}: O(n²), and most of them stand close together.`], fooled ? { pair: [0, first], wrong: true } : {});
    push(1, ["Cặp xa nhất luôn chạm một đầu", "A farthest pair always touches an end"], ["Lấy cặp tốt nhất. Nếu cả hai nhà đều ở giữa thì luôn <b>kéo được một hoặc cả hai nhà ra đầu dãy</b> mà vẫn khác màu, và lại xa hơn. Nên chỉ cần so với <b>nhà đầu</b> và <b>nhà cuối</b>.", "Take a best pair. If both were inside, one or both could be <b>moved out to the ends</b>: still different colours, and farther apart. So compare only with the <b>first</b> and <b>last</b> house."], { ends: true });
    push(2, ["Bắt đầu: xa nhất = 0", "Start: best = 0"], ["Mỗi nhà được so hai lần: với nhà đầu và với nhà cuối.", "Each house is compared twice: with the first and with the last."], { ends: true, best: 0, lines: [0] });
    S.forEach((q) => { const l = q.i, r2 = n - 1 - q.i, cand = Math.max(q.a ? l : 0, q.b ? r2 : 0), up = q.best > q.old; push(2, up ? [`Nhà ${q.i}: xa nhất thành ${q.best}`, `House ${q.i}: the best is now ${q.best}`] : cand ? [`Nhà ${q.i}: ${cand}, không hơn ${q.old}`, `House ${q.i}: ${cand}, no better than ${q.old}`] : q.i === 0 || q.i === n - 1 ? [`Nhà ${q.i}: cùng màu với đầu kia`, `House ${q.i}: same colour as the other end`] : [`Nhà ${q.i}: cùng màu cả hai đầu`, `House ${q.i}: same colour as both ends`],
      [`Với nhà đầu: ${q.i === 0 ? "chính nó" : q.a ? `khác màu, cách <b>${l}</b>` : "cùng màu"}. Với nhà cuối: ${q.i === n - 1 ? "chính nó" : q.b ? `khác màu, cách <b>${r2}</b>` : "cùng màu"}.`, `First house: ${q.i === 0 ? "itself" : q.a ? `different colour, <b>${l}</b> away` : "same colour"}. Last house: ${q.i === n - 1 ? "itself" : q.b ? `different colour, <b>${r2}</b> away` : "same colour"}.`], { i: q.i, a: q.a, b: q.b, best: q.best, lines: [1, 2, ...(q.a ? [3] : []), 4, ...(q.b ? [5] : [])] }); });
    end([`Khoảng cách lớn nhất: <b>${answer}</b>.`, `The largest distance: <b>${answer}</b>.`], ["Mỗi nhà so hai lần: <b>O(n)</b>, bộ nhớ O(1).", "Two comparisons per house: <b>O(n)</b>, with O(1) memory."], ["Muốn xa nhất thì thử <b>kéo về hai mép</b>: chứng minh được lời giải tốt nhất chạm mép là bớt hẳn một vòng lặp.", "For the farthest pair, try <b>pushing out to the edges</b>: proving that a best answer touches an edge removes a whole loop."], { pair, lines: [6] });
    return { answer, steps, A, n, pal };
  },

  draw(st, g, { A, n, pal, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(54, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, w = c - 8, C = ["g0", "g3", "g4"], in2 = (i) => st.pair && st.pair.includes(i), top = 30;
    A.forEach((v, i) => {
      const hot = i === st.i || in2(i) || st.ends && (i === 0 || i === n - 1), k = C[pal.indexOf(v) % 3], quiet = (st.pair || st.i >= 0) && !hot && i !== 0 && i !== n - 1;
      g.line("ra" + i, X(i) - w / 2 - 1, top, X(i), top - 18, { c: k, w: hot ? 4 : 2.4 });
      g.line("rb" + i, X(i), top - 18, X(i) + w / 2 + 1, top, { c: k, w: hot ? 4 : 2.4 });
      g.box("h" + i, X(i), top + 20, w, 36, { t: v, size: 18, bold: true, r: 3, c: k, on: hot, fill: hot ? "solid" : "tint", ink: hot ? undefined : "ink" });
      g.text("i" + i, X(i), top + 50, i, { size: 13, bold: i === st.i, c: i === st.i ? "g1" : undefined });
    });
    y = top + 66;
    const span = (k, a, b, yy, good, words) => { const col = good ? "g2" : "red"; g.line(k, X(a), yy, X(b), yy, { c: col, w: 3, dash: !good }); g.line(k + "l", X(a), yy - 6, X(a), yy + 6, { c: col, w: 3 }); g.line(k + "r", X(b), yy - 6, X(b), yy + 6, { c: col, w: 3 }); g.text(k + "t", Math.max(46, Math.min(W - 46, (X(a) + X(b)) / 2)), yy + 16, words, { size: 13.5, bold: true, c: col }); };
    if (st.pair) { span("pr", st.pair[0], st.pair[1], y + 8, !st.wrong, String(st.pair[1] - st.pair[0])); y += 38; }
    if (st.i >= 0) {
      if (st.i > 0) span("sa", 0, st.i, y + 8, st.a, st.a ? String(st.i) : ["cùng màu", "same"]);
      if (st.i < n - 1) span("sb", st.i, n - 1, y + (st.i ? 46 : 8), st.b, st.b ? String(n - 1 - st.i) : ["cùng màu", "same"]);
      y += 76;
    }
    if (st.best !== undefined) note("b", [`xa nhất tới giờ: ${st.best}`, `farthest so far: ${st.best}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
