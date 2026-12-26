const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1491, Average Salary Excluding the Minimum and Maximum Salary. The average needs only the total, the smallest and the largest value. One pass finds all three, with no sorting. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 7 different salaries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4000, 7000, 2000, 1000, 5500]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4000, 3000, 1000, 2000]] },
    ex1: { name: ["Chỉ còn một người", "One person left"], input: [[1000, 2000, 3000]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 7), S = new Set(); while (S.size < n) S.add(500 * r(2, 18)); return [[...S].sort(() => (r(0, 1) ? 1 : -1))];
  },
  code: [
    "total, lo, hi = 0, salary[0], salary[0]",
    "for s in salary:",
    "    total += s",
    "    lo = min(lo, s)",
    "    hi = max(hi, s)",
    "return (total - lo - hi) / (len(salary) - 2)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 8, S = []; let t = 0, lo = A[0], hi = A[0]; A.forEach((s, i) => { const o = [lo, hi]; t += s; lo = Math.min(lo, s); hi = Math.max(hi, s); S.push({ now: i, t, lo, hi, o }); });
    const answer = (t - lo - hi) / (n - 2); { const q = [...A].sort((a, b) => a - b).slice(1, -1); if (Math.abs(q.reduce((a, b) => a + b, 0) / q.length - answer) > 1e-6) throw new Error("differs from sorting"); }
    const f = (v) => { const d = Math.round(v * 100) / 100, [a, b] = String(d).split("."); return [num(+a) + (b ? "," + b : ""), numE(+a) + (b ? "." + b : "")]; }, all = f(t / n), res = f(answer), whole = Number.isInteger(answer), rest = t - lo - hi;
    push(0, ["Lương trung bình, bỏ cao nhất và thấp nhất", "The average without the top and bottom pay"], ["Mọi mức lương <b>khác nhau</b>. Bỏ một mức thấp nhất và một mức cao nhất, rồi tính trung bình phần còn lại.", "All salaries are <b>different</b>. Drop the lowest and the highest, then average the rest."]);
    push(0, [`Trung bình: ${res[0]}`, `The average: ${res[1]}`], [`Còn ${num(n - 2)} người được tính.`, `${numE(n - 2)} ${n === 3 ? "person is" : "people are"} counted.`], { lo, hi, cut: true });
    push(1, ["Lấy trung bình cả nhóm?", "Average the whole group?"], t / n !== answer ? [`Ra <b>${all[0]}</b>, không phải ${res[0]}. ${whole ? "Còn sắp xếp chỉ để bỏ hai đầu thì mất O(n log n)." : "Chia số nguyên cũng hỏng: phần lẻ <b>bị cắt mất</b>."}`, `It gives <b>${all[1]}</b>, not ${res[1]}. ${whole ? "And sorting just to drop two ends costs O(n log n)." : "Integer division fails as well: the fraction is <b>cut off</b>."}`] : ["Ở đây tình cờ bằng nhau. Còn sắp xếp chỉ để bỏ hai đầu thì mất O(n log n).", "They happen to agree here. And sorting just to drop two ends costs O(n log n)."], {});
    push(1, ["Chỉ cần ba con số", "Three numbers are enough"], ["<b>Tổng</b>, <b>thấp nhất</b>, <b>cao nhất</b>: cả ba tìm được trong cùng một lượt.", "The <b>total</b>, the <b>lowest</b> and the <b>highest</b>: one pass finds all three."]);
    if (toy) { S.forEach((e) => { const s = A[e.now], first = !e.now, a = s < e.o[0], b = s > e.o[1]; push(2, [`Cộng ${num(s)}: tổng ${num(e.t)}`, `Add ${numE(s)}: total ${numE(e.t)}`], first ? ["Người đầu tiên vừa là thấp nhất vừa là cao nhất.", "The first one is both lowest and highest."] : a ? ["Đây là mức <b>thấp nhất</b> mới.", "This is the new <b>lowest</b>."] : b ? ["Đây là mức <b>cao nhất</b> mới.", "This is the new <b>highest</b>."] : ["Nằm giữa, thấp nhất và cao nhất không đổi.", "In between: lowest and highest stay."], { ...e, lines: first ? [0, 1, 2, 3, 4] : [1, 2, 3, 4] }); });
      push(2, [`Bỏ hai đầu: còn ${num(rest)}`, `Drop both ends: ${numE(rest)} left`], [`${num(t)} − ${num(lo)} − ${num(hi)} = ${num(rest)}. Chia cho <b>${num(n - 2)}</b> người, không phải ${num(n)}.`, `${numE(t)} − ${numE(lo)} − ${numE(hi)} = ${numE(rest)}. Divide by <b>${numE(n - 2)}</b>, not ${numE(n)}.`], { t, lo, hi, cut: true, lines: [5] }); }
    else push(2, ["Đi qua từng người một lần", "Go through everyone once"], [`${num(n)} người.`, `${numE(n)} people.`], { lines: [1, 2, 3, 4] });
    end([`<b>${res[0]}</b>.`, `<b>${res[1]}</b>.`], ["Một lượt, nhớ ba số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, three numbers: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Trước khi sắp xếp, hỏi xem có <b>thật sự cần thứ tự</b> không. Và nhớ chia số thực.", "Before sorting, ask whether you <b>really need the order</b>. And use real-number division."], { t, lo, hi, cut: true });
    return { answer, steps, A, n, toy, res };
  },

  draw(st, g, { A, n, toy, res, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều người quá, không vẽ)", "(too many people to draw)"]); else {
      const c = Math.min(56, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, H = 110, u = H / Math.max(...A), base = y + H + 26;
      A.forEach((v, i) => { const e = st.lo !== undefined && (v === st.lo || v === st.hi); g.box("b" + i, X(i), base - v * u / 2, c - 12, v * u, { r: 4, ...look(st.cut ? (e ? "line~" : "g2") : i === st.now ? "g1#" : e ? "g3" : "g0") }); g.text("v" + i, X(i), base - v * u - 10, v, { size: Math.min(14, c * .33), bold: true, c: st.cut && e ? "soft" : "ink" }); });
      g.line("ax", X(0) - c / 2, base + 1, X(n - 1) + c / 2, base + 1, { c: "soft", w: 2 }); y = base + 16;
      if (st.t !== undefined) [["tổng", "total", st.t, "g1"], ["thấp nhất", "lowest", st.lo, "g3"], ["cao nhất", "highest", st.hi, "g3"]].forEach(([p, q, v, k], i) => { const x = W / 2 + (i - 1) * 104; g.text("h" + i, x, y + 8, [p, q], { size: 13 }); g.box("t" + i, x, y + 35, 88, 32, { t: v, size: 16, bold: true, r: 7, ...look(k) }); });
      y += 58;
    }
    if (st.done) ans(res);
    g.text("floor", 0, y, "");
  },
};
