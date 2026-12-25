const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 769, Max Chunks To Make Sorted. Cut after index i exactly when the first i + 1 numbers are 0 to i, and that is the case when their maximum is i. So watch the largest number so far and compare it with the index. Viewers play, pause, step or scrub, switch language, change speed and try random shuffled lists of up to ten numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 1, 4, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 2, 3, 4]] },
    ex1: { name: ["Không cắt được chỗ nào", "No cut at all"], input: [[4, 3, 2, 1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10), a = arr(n, () => 0).map((_, i) => i), w = r(1, n); for (let i = n - 1; i > 0; i--) { const j = r(Math.max(0, i - w), i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    ["lớn nhất = −1,     số khúc = 0", "largest = −1,     pieces = 0"],
    ["với mỗi vị trí i:", "for each index i:"],
    ["    lớn nhất = max(lớn nhất, a[i])", "    largest = max(largest, a[i])"],
    ["    lớn nhất = i:     cắt sau i,     số khúc tăng 1", "    largest = i:     cut after i,     one more piece"],
    ["trả về số khúc", "return pieces"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = [], C = []; let b = -1; A.forEach((v, i) => { b = Math.max(b, v); M.push(b); if (b === i) C.push(i); }); const answer = C.length, cutS = (cs) => { let p = 0; const o = []; cs.forEach((c) => { o.push(...A.slice(p, c + 1).sort((x, y) => x - y)); p = c + 1; }); return o; }, naive = A.map((v, i) => i).filter((i) => i === n - 1 || A[i] < A[i + 1]), ns = cutS(naive), nb = ns.some((v, i) => v !== i), srt = [...A].sort((x, y) => x - y);
    push(0, ["Cắt càng nhiều khúc càng tốt", "Cut into as many pieces as possible"], [`Dãy chứa các số 0 tới ${n - 1}, xếp lộn xộn. Cắt thành các khúc liền nhau, <b>sắp xếp riêng từng khúc</b> rồi ghép lại phải ra dãy tăng dần. Nhiều nhất được mấy khúc?`, `The row holds the numbers 0 to ${n - 1} in some order. Cut it into pieces, <b>sort each piece on its own</b> and join them: the result must be fully sorted. At most how many pieces?`], { i: -1 });
    push(0, [`Nhiều nhất ${answer} khúc`, `At most ${answer}`], ["Sắp xếp từng khúc là cả dãy tăng dần.", "Sorting each piece sorts the whole row."], { i: -1, cs: C, o: srt });
    push(1, ["Cứ thấy số tăng lên là cắt?", "Cut wherever the numbers go up?"], nb ? [`Sắp từng khúc rồi ghép lại được ${ns.join(", ")}: <b>sai</b>. Số nhỏ nằm ở khúc sau thì <b>không thể</b> chạy sang khúc trước.`, `Sorted and joined that gives ${ns.join(", ")}: <b>wrong</b>. A small number in a later piece <b>cannot</b> move to an earlier one.`] : ["Ở đây may mắn đúng, nhưng thường thì sai: số nhỏ nằm ở khúc sau <b>không thể</b> chạy sang khúc trước.", "It happens to work here, but usually fails: a small number in a later piece <b>cannot</b> move to an earlier one."], { i: -1, cs: naive, o: ns, tr: 1 });
    push(2, ["Khi nào được cắt sau vị trí i?", "When may we cut after index i?"], ["Khi các số từ đầu tới i <b>đúng là 0, 1, …, i</b>. Có i + 1 số khác nhau, nên chỉ cần xem <b>số lớn nhất có bằng i không</b>.", "When the numbers up to i are <b>exactly 0, 1, …, i</b>. There are i + 1 different numbers, so just check <b>whether the largest equals i</b>."], { i: -1, m: 1, cs: [], lines: [0] });
    A.forEach((v, i) => push(2, M[i] === i ? [`Lớn nhất ${M[i]} = vị trí ${i}: cắt!`, `Largest ${M[i]} = index ${i}: cut!`] : [`Lớn nhất ${M[i]}, vị trí ${i}: chưa cắt`, `Largest ${M[i]}, index ${i}: no cut yet`], M[i] === i ? [`Đã đủ mặt 0 tới ${i}.`, i ? `0 to ${i} are all here.` : "0 is here."] : [`Số ${M[i]} phải về vị trí ${M[i]}, còn ở phía sau.`, `${M[i]} belongs at index ${M[i]}, further on.`], { i, m: 1, cs: C.filter((c) => c <= i), lines: M[i] === i ? [1, 2, 3] : [1, 2] }));
    end([`Nhiều nhất <b>${answer}</b> khúc.`, `At most <b>${answer}</b> piece${es(answer)}.`], ["Một lượt, một biến: <b>O(n)</b>.", "One pass, one variable: <b>O(n)</b>."], ["Với các số khác nhau 0…n−1, <b>số lớn nhất của phần đầu</b> cho biết phần đầu đã đủ mặt chưa.", "For different numbers 0…n−1 the <b>largest of the beginning</b> tells whether it is complete."], { i: n - 1, m: 1, cs: C, o: srt });
    return { answer, steps, A, M, n, answer };
  },

  draw(st, g, { A, M, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = Math.min(44, (W - 76) / n), x0 = (W - 62 - n * u) / 2 + 62, X = (i) => x0 + (i + 0.5) * u, cy = y + 40, cs = st.cs || [], G = ["g0", "g1", "g2", "g3", "g4"], pc = (i) => { const k = cs.findIndex((c) => c >= i); return k; }, lab = (k, t, yy) => g.text(k, x0 - 8, yy, g.t(t), { size: 12, c: "soft", a: "end" }); const sq = (k, L, yy) => L.forEach((v, i) => { const q = pc(i), wr = st.tr && k === "o" && v !== i; g.box(k + v, X(i), yy, u - 6, 32, { t: String(v), size: 17, bold: true, r: 6, c: wr ? "red" : q >= 0 ? G[q % 5] : "line", fill: q >= 0 || wr ? "tint" : "pane", on: k === "n" && st.i === i && !st.done }); }); A.forEach((_, i) => g.text("i" + i, X(i), cy - 27, String(i), { size: 12, c: "soft" })); lab("l0", ["vị trí", "index"], cy - 27); lab("l1", ["dãy", "row"], cy); sq("n", A, cy); cs.forEach((c) => { if (c < n - 1) g.line("c" + c, x0 + (c + 1) * u, cy - 21, x0 + (c + 1) * u, cy + 21, { c: st.tr ? "red" : "g2", w: 3.5, layer: 2 }); }); y = cy + 22; if (st.m) { const m = cy + 46; lab("l2", ["lớn nhất", "largest"], m); M.forEach((v, i) => { const on = i <= st.i, eq = v === i; g.box("m" + i, X(i), m, u - 6, 28, { t: on ? String(v) : "", size: 15, bold: true, r: 5, c: on ? (eq ? "g2" : "soft") : "line", fill: on ? (eq ? "solid" : "tint") : "none", dash: !on }); }); y = m + 20; } if (st.o) { const o = y + 28; lab("l3", ["đã sắp", "sorted"], o); sq("o", st.o, o); y = o + 22; } y += 4; note("ct", cs.length ? [`${cs.length} khúc`, `${cs.length} piece${cs.length === 1 ? "" : "s"}`] : [" ", " "], { size: 14, bold: true, c: st.tr ? "red" : "ink" });
    if (st.done) ans([`${answer} khúc`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
