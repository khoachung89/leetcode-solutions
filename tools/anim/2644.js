const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2644, Find the Maximum Divisibility Score. Score every divisor by the numbers it divides, compare the score first and the divisor second, because on a tie the smaller divisor wins and the list is in no particular order. Viewers play, pause, step or scrub, switch language, change speed and try random short lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 15, 50], [5, 3, 7, 2]] },
    ex1: { name: ["Mọi điểm đều bằng 0", "Every score is 0"], input: [[7, 11], [5, 3, 4]] },
    ex2: { name: ["Chỉ một ước cao điểm nhất", "A single best divisor"], input: [[4, 7, 9, 3, 9], [5, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 40)), arr(r(3, 5), () => r(2, 9))];
  },
  code: [
    "best_div, best_score = 0, -1",
    "for d in divisors:",
    "    score = sum(1 for x in nums if x % d == 0)",
    "    if (score > best_score or",
    "            score == best_score and d < best_div):",
    "        best_div, best_score = d, score",
    "return best_div",
  ],

  record([A, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sc = D.map((d) => A.filter((x) => x % d === 0).length), top = Math.max(...sc), answer = Math.min(...D.filter((_, i) => sc[i] === top)), S = []; let b = -1; D.forEach((d, i) => { const o = b, why = o < 0 ? 0 : sc[i] > sc[o] ? 1 : sc[i] === sc[o] && d < D[o] ? 2 : sc[i] === sc[o] ? 3 : 4; if (why < 3) b = i; S.push({ i, d, o, why, b }); }); if (D[b] !== answer) throw new Error("the pass differs from the minimum among the top scores");
    const first = D[sc.indexOf(top)], ties = D.filter((_, i) => sc[i] === top), L = D.length, bi = b, some = n * L;
    push(0, ["Ước nào chia hết nhiều số nhất?", "Which divisor divides the most numbers?"], ["Điểm của một ước là số phần tử của nums mà nó <b>chia hết</b>. Nếu bằng điểm, chọn ước <b>nhỏ nhất</b>.", "A divisor scores one for each number in nums that it <b>divides</b>. On a tie, take the <b>smallest</b> divisor."], { k: 0 });
    push(0, [`Đáp án: ước ${num(answer)}`, `The answer: divisor ${numE(answer)}`], [`Điểm cao nhất là ${top}${ties.length > 1 ? `, có ${ties.length} ước cùng đạt. Ước nhỏ nhất là <b>${num(answer)}</b>.` : ", chỉ một ước đạt."}`, `The top score is ${top}${ties.length > 1 ? `, reached by ${ties.length} divisors. The smallest of them is <b>${numE(answer)}</b>.` : ", reached by only one divisor."}`], { k: L, b: bi, fin: 1 });
    push(1, ["Bẫy: gặp trước thì giữ", "The trap: keep whichever came first"], first !== answer ? [`Chỉ thay khi điểm <b>cao hơn hẳn</b> thì ta giữ mãi ước ${num(first)}: sai. Danh sách ước <b>không được sắp xếp</b>, số nhỏ hơn có thể đến sau.`, `Replacing only on a <b>strictly higher</b> score would keep ${numE(first)}: wrong. The divisors are <b>not sorted</b>, so a smaller one may come later.`] : ["Ở đây cách đó vẫn đúng. Nhưng danh sách ước <b>không được sắp xếp</b>, một ước nhỏ hơn cùng điểm có thể đến sau.", "It happens to work here. But the divisors are <b>not sorted</b>, so a smaller one with the same score may come later."], first !== answer ? { k: L, bad: sc.indexOf(top) } : { k: L });
    push(1, ["Thử hết mọi cặp là đủ nhanh", "Trying every pair is fast enough"], [`Ở đây có ${n} × ${L} = ${num(some)} phép chia. Lớn nhất cũng chỉ 1.000 × 1.000 = <b>một triệu</b>.`, `Here that is ${n} × ${L} = ${numE(some)} divisions. At most it is 1,000 × 1,000 = <b>one million</b>.`], { k: 0 });
    push(2, ["Chưa chọn ước nào", "No divisor chosen yet"], ["Điểm tốt nhất bắt đầu từ <b>−1</b>, để ước đầu tiên luôn được nhận, kể cả khi nó được 0 điểm.", "The best score starts at <b>−1</b>, so the first divisor is always taken, even with a score of 0."], { k: 0, b: -1, lines: [0] });
    S.forEach((s) => { const c = sc[s.i], od = s.o < 0 ? 0 : D[s.o], os = s.o < 0 ? -1 : sc[s.o], t = [[`Ước đầu tiên: nhận ${num(s.d)}`, `The first divisor: take ${numE(s.d)}`], [`${c} > ${os}: đổi sang ${num(s.d)}`, `${c} > ${os}: switch to ${numE(s.d)}`], [`Bằng điểm, ${num(s.d)} < ${num(od)}: đổi`, `A tie, ${numE(s.d)} < ${numE(od)}: switch`], [`Bằng điểm, ${num(s.d)} ${s.d === od ? "=" : ">"} ${num(od)}: giữ ${num(od)}`, `A tie, ${numE(s.d)} ${s.d === od ? "=" : ">"} ${numE(od)}: keep ${numE(od)}`], [`${c} < ${os}: giữ ${num(od)}`, `${c} < ${os}: keep ${numE(od)}`]][s.why]; push(2, t, [`Ước ${num(s.d)} chia hết ${c ? `<b>${c}</b>` : "<b>0</b>"} số (các ô có số dư 0).`, `${numE(s.d)} divides <b>${c}</b> number${es(c)} (the cells with remainder 0).`], { k: s.i + 1, now: s.i, b: s.b, lines: s.why < 3 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); });
    push(2, ["Đã xét hết các ước", "Every divisor is done"], [`Trả về <b>${num(answer)}</b>.`, `Return <b>${numE(answer)}</b>.`], { k: L, b: bi, fin: 1, lines: [6] });
    end([`Ước có điểm cao nhất: <b>${num(answer)}</b>.`, `The best divisor: <b>${numE(answer)}</b>.`], ["n số và m ước: <b>O(n · m)</b> thời gian, <b>O(1)</b> bộ nhớ.", "For n numbers and m divisors: <b>O(n · m)</b> time, <b>O(1)</b> memory."], ["Tìm lớn nhất mà có luật khi hòa: so <b>tiêu chí chính trước</b>, rồi mới tới tiêu chí phụ. Đừng dựa vào thứ tự duyệt.", "When a maximum has a tie rule, compare <b>the main measure first</b>, then the second one. Do not lean on the order of the list."], { k: L, b: bi, fin: 1 });
    return { answer, steps, A, D, sc };
  },

  draw(st, g, { A, D, sc, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rows = [[...A, ["điểm", "score"]], ...D.map((d, i) => [...A.map((x) => (i < st.k ? x % d : "")), i < st.k ? sc[i] : ""])], n = A.length;
    note("h", ["số dư khi chia từng số cho từng ước", "the remainder of each number by each divisor"], { size: 13.5 });
    const c = Math.min(50, (W - 60) / (n + 1)), side = 46, x0 = W / 2 - ((n + 1) * c + side) / 2 + side, X = (j) => x0 + (j + .5) * c, h = 37, Y = (i) => y + 20 + i * h;
    rows.forEach((r, i) => { const d = i - 1, win = d === st.b && d >= 0, bad = st.bad === d && d >= 0; if (i) g.box("d" + d, x0 - side / 2 - 2, Y(i), side - 6, 32, { t: String(D[d]), size: 17, bold: true, r: 7, c: bad ? "red" : win ? "g2" : d === st.now ? "g1" : "g3", fill: bad || win || d === st.now ? "solid" : "tint", ink: bad || win || d === st.now ? undefined : "ink" }); r.forEach((v, j) => { const last = j === n, t = g.t(v); if (!i && last) { g.text("sc", X(j), Y(i), t, { size: 14, bold: true, c: "ink" }); return; } const zero = i && !last && v === 0, look1 = !i ? ["g0", "tint"] : v === "" ? ["line", "pane"] : last ? [bad ? "red" : win ? "g2" : "line", bad || win ? "tint" : "pane"] : zero ? ["g0", "solid"] : ["line", "pane"]; g.box("c" + i + "_" + j, X(j), Y(i), c - 4, 32, { t: String(t), size: 16, bold: true, r: 6, c: look1[0], fill: look1[1], ink: zero ? undefined : "ink", dim: v === "" }); }); });
    y += rows.length * h + 6;
    if (st.b !== undefined && !st.done) note("b", st.b < 0 ? ["tốt nhất: chưa có, điểm −1", "best: none yet, score −1"] : [`tốt nhất: ước ${D[st.b]}, điểm ${sc[st.b]}`, `best: divisor ${D[st.b]}, score ${sc[st.b]}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
