const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2500, Delete Greatest Value in Each Row. Each row loses its values from largest to smallest, so sort every row and each round becomes one column. The answer is the sum of the column maximums. Viewers play, pause, step or scrub, switch language, change speed and try random grids of 2 to 4 rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 1, 4], [2, 9, 3], [5, 7, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 4], [3, 3, 1]]] },
    ex1: { name: ["Chỉ một hàng", "A single row"], input: [[[5, 1, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const c = r(2, 5); return [arr(r(2, 4), () => arr(c, () => r(1, 20)))];
  },
  code: [
    "rows = [sorted(r) for r in grid]",
    "total = 0",
    "for c in range(len(rows[0])):",
    "    total += max(r[c] for r in rows)",
    "return total",
  ],

  record([G]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, ord = G.map((r0) => r0.map((_, j) => j).sort((a, b) => r0[a] - r0[b] || a - b)), id = G.map((r0) => r0.map((_, j) => j)), at = (i, c) => G[i][ord[i][c]];
    const sim = G.map((r0) => [...r0]), rounds = []; while (sim[0].length) rounds.push(Math.max(...sim.map((q) => { const k = q.indexOf(Math.max(...q)); return q.splice(k, 1)[0]; }))); const plain = rounds.reduce((a, v) => a + v, 0);
    let answer = 0; const best = Array.from({ length: n }, (_, c) => Math.max(...G.map((_, i) => at(i, c))));
    const raw = Array.from({ length: n }, (_, c) => Math.max(...G.map((r0) => r0[c]))), bad = raw.reduce((a, v) => a + v, 0), tot = best.reduce((a, v) => a + v, 0);
    if (tot !== plain) throw new Error("recorded run differs from the simulation");
    const top = G.map((_, i) => ord[i][n - 1]);
    push(0, ["Mỗi lượt, mỗi hàng mất số lớn nhất", "Each round, every row loses its largest"], ["Trong các số vừa xóa, <b>số lớn nhất</b> được cộng vào điểm. Lặp lại tới khi lưới rỗng.", "Of the numbers just deleted, the <b>largest</b> is added to the score. Repeat until the grid is empty."], { ord: id });
    push(0, [`Tổng điểm là ${plain}`, `The total score is ${plain}`], [`${n > 1 ? `Điểm từng lượt: ${rounds.join(" + ")} = <b>${plain}</b>.` : `Chỉ có một lượt, được <b>${plain}</b> điểm.`}`, `${n > 1 ? `Round by round: ${rounds.join(" + ")} = <b>${plain}</b>.` : `There is one round, worth <b>${plain}</b>.`}`], { ord: id });
    push(1, bad === tot ? ["Lấy số lớn nhất mỗi cột ngay?", "Take each column's maximum right away?"] : [`Lấy số lớn nhất mỗi cột ngay: ra ${bad}, sai`, `Each column's maximum right away: ${bad}, wrong`], bad === tot ? ["Lần này ra đúng, nhưng nói chung thì <b>sai</b>: các số cùng cột không bị xóa cùng lượt.", "It happens to work here, but it is <b>wrong</b> in general: numbers in one column are not deleted in the same round."] : ["Các số cùng cột <b>không bị xóa cùng lượt</b>, nên so chúng với nhau là vô nghĩa.", "Numbers in one column are <b>not deleted in the same round</b>, so comparing them means nothing."], { ord: id, mx: raw, upto: n, bad: true });
    push(1, ["Lượt đầu xóa số lớn nhất của từng hàng", "Round one deletes the largest of each row"], [`Đó là ${G.map((r0, i) => r0[top[i]]).join(", ")}, được ${rounds[0]} điểm. Tìm rồi xóa từng lượt tốn O(m · n²), nhưng mỗi hàng thật ra bị xóa theo <b>thứ tự giảm dần</b>.`, `${m > 1 ? "They are" : "It is"} ${G.map((r0, i) => r0[top[i]]).join(", ")}, worth ${rounds[0]}. Searching every round takes O(m · n²), but each row simply goes in <b>decreasing order</b>.`], { ord: id, pick: top });
    push(2, ["Sắp xếp từng hàng tăng dần", "Sort every row in increasing order"], ["Giờ các số bị xóa <b>cùng lượt đứng cùng một cột</b>. Cột cuối là lượt 1.", "Now numbers deleted in the <b>same round share a column</b>. The last column is round 1."], { ord, lines: [0, 1] });
    for (let c = 0; c < n; c++) { answer += best[c]; push(2, [`Cột ${c}: lớn nhất là ${best[c]}`, `Column ${c}: the largest is ${best[c]}`], [`Đây là lượt xóa thứ ${n - c}. Tổng: ${answer - best[c]} + ${best[c]} = <b>${answer}</b>.`, `This is round ${n - c} of the deletions. Total: ${answer - best[c]} + ${best[c]} = <b>${answer}</b>.`], { ord, c, mx: best, upto: c + 1, tot: answer, lines: [2, 3] }); }
    end([`${best.join(" + ")}${n > 1 ? " = " : ""}${n > 1 ? `<b>${answer}</b>` : ""}.`, `${best.join(" + ")}${n > 1 ? " = " : ""}${n > 1 ? `<b>${answer}</b>` : ""}.`], ["Sắp xếp m hàng: <b>O(m · n log n)</b> thời gian, O(m · n) bộ nhớ cho bản sao.", "Sorting m rows: <b>O(m · n log n)</b> time, O(m · n) memory for the copy."], ["Lặp đi lặp lại \"lấy số lớn nhất\"? <b>Sắp xếp một lần</b> là có đủ mọi lượt. Bài họ hàng: 2679.", "Taking \"the largest\" again and again? <b>Sort once</b> and all the rounds are there. Related: 2679."], { ord, mx: best, upto: n, lines: [4] });
    return { answer, steps, G, n };
  },

  draw(st, g, { G, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c0 = Math.min(58, (W - 14) / n), h = 44, y0 = y + 22, X = (c) => W / 2 + (c - (n - 1) / 2) * c0;
    G.forEach((r0, i) => r0.forEach((v, j) => { const c = st.ord[i].indexOf(j), u = st.upto || 0, isMax = c < u && v === st.mx[c]; const col = st.pick ? (st.pick[i] === j ? "g1" : "g0") : st.bad ? (isMax ? "red" : "g0") : c === st.c ? (isMax ? "g2" : "g1") : isMax ? "g2" : "g0"; g.box("e" + i + "_" + j, X(c), y0 + i * h, c0 - 7, h - 7, { t: v, size: 18, bold: true, r: 7, c: col, fill: (st.pick && st.pick[i] === j) || isMax ? "solid" : "tint", ink: (st.pick && st.pick[i] === j) || isMax ? undefined : "ink" }); }));
    y = y0 + G.length * h - 14;
    if (st.mx) { for (let c = 0; c < st.upto; c++) g.text("mx" + c, X(c), y + 8, st.mx[c], { size: 18, bold: true, c: st.bad ? "red" : "g2" }); y += 24; note("ml", ["số lớn nhất của mỗi cột", "largest of each column"], { size: 13 }); }
    if (st.pick) note("pk", ["cam: bị xóa ở lượt đầu", "orange: deleted in round one"], { size: 13 });
    if (st.tot !== undefined) note("tt", [`tổng: ${st.tot}`, `total: ${st.tot}`], { size: 16, bold: true, c: "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
