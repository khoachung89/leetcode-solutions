const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1827, Minimum Operations to Make the Array Increasing. Numbers can only go up, so each one is raised to exactly one more than the already settled number before it; raising further costs more now and later. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 7, 4, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 2, 4, 1]] },
    ex1: { name: ["Đã tăng sẵn", "Already increasing"], input: [[2, 3, 6, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 12))];
  },
  code: [
    "ops, prev = 0, nums[0]",
    "for x in nums[1:]:",
    "    need = max(x, prev + 1)",
    "    ops += need - x",
    "    prev = need",
    "return ops",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = [...A], S = []; let ops = 0;
    for (let i = 1; i < n; i++) { const p = F[i - 1], need = Math.max(A[i], p + 1), up = need - A[i]; ops += up; F[i] = need; S.push({ i, p, need, up, ops, F: [...F] }); }
    const answer = ops; let lift = -Infinity, plain = 0; A.forEach((v, i) => { lift = Math.max(lift, v - i); plain += lift + i - v; }); if (answer !== plain) throw new Error("recorded run differs from the running maximum of nums[i] - i");
    const N = A.map((v, i) => (i && v <= A[i - 1] ? A[i - 1] + 1 : v)), nc = N.reduce((a, v, i) => a + v - A[i], 0), bad = N.map((v, i) => i > 0 && v <= N[i - 1]), w = bad.indexOf(true), ups = S.filter((q) => q.up).map((q) => q.up);
    push(0, ["Làm cho dãy tăng dần", "Make the numbers increase"], ["Mỗi thao tác cộng 1 vào một số. Số sau phải <b>lớn hơn hẳn</b> số trước. Hỏi ít nhất bao nhiêu thao tác?", "One operation adds 1 to one number. Every number must be <b>strictly larger</b> than the one before it. What is the fewest operations?"], { F: A });
    push(0, answer ? [`Ít nhất ${num(answer)} thao tác`, `The fewest: ${numE(answer)} operation${es(answer)}`] : ["Không cần thao tác nào", "No operation is needed"], answer ? ["Phần màu cam là phần <b>cộng thêm</b> vào mỗi số.", "The orange parts are what is <b>added</b> to each number."] : [n > 1 ? "Dãy đã tăng dần sẵn, đáp án là <b>0</b>." : "Chỉ có một số, đáp án là <b>0</b>.", n > 1 ? "The numbers already increase, so the answer is <b>0</b>." : "There is only one number, so the answer is <b>0</b>."], { F, show: 1 });
    push(1, ["So với số bên trái lúc đầu?", "Compare with the original left number?"], w > 0 ? [`Chỉ nhìn dãy ban đầu thì tốn ${num(nc)} thao tác, nhưng ${num(N[w])} vẫn không lớn hơn ${num(N[w - 1])}: số bên trái cũng <b>đã được nâng</b> rồi. Cách này <b>sai</b>.`, `Looking only at the original numbers costs ${numE(nc)} operation${es(nc)}, but ${numE(N[w])} is still not larger than ${numE(N[w - 1])}: the left number <b>was raised too</b>. This is <b>wrong</b>.`] : ["Ở ví dụ này thì vẫn đúng. Nhưng với 7, 4, 5: số 4 nâng lên 8, còn 5 lớn hơn 4 <b>ban đầu</b> nên bị bỏ qua, thành 7, 8, 5. <b>Sai</b>.", "It happens to work on this example. But take 7, 4, 5: the 4 becomes 8, and 5 is left alone because it beats the <b>original</b> 4, giving 7, 8, 5. <b>Wrong</b>."], { F: N, bad });
    push(1, ["Nâng vừa đủ, từ trái sang phải", "Raise just enough, left to right"], ["Số đầu giữ nguyên. Mỗi số sau chỉ cần bằng <b>số trước đã chốt, cộng 1</b>. Nâng cao hơn vừa tốn thêm ngay, vừa bắt các số sau phải cao theo.", "The first number stays. Each later one only needs to be <b>the settled number before it, plus 1</b>. Going higher costs more now and forces the rest higher too."], { F: A });
    push(2, [`Chốt số đầu tiên: ${num(A[0])}`, `Settle the first number: ${numE(A[0])}`], ["Nâng nó không có lợi gì. Số thao tác đang là 0.", "Raising it helps nothing. The count of operations is 0."], { F: A, i: 0, ops: 0, lines: [0] });
    S.forEach((q) => push(2, q.up ? [`${num(A[q.i])} nâng lên ${num(q.need)}: thêm ${num(q.up)}`, `Raise ${numE(A[q.i])} to ${numE(q.need)}: ${numE(q.up)} more`] : [`${num(A[q.i])} > ${num(q.p)}: giữ nguyên`, `${numE(A[q.i])} > ${numE(q.p)}: leave it`], q.up ? [`Số trước đã chốt là ${num(q.p)}, nên ở đây cần ít nhất <b>${num(q.need)}</b>. Tổng cộng ${num(q.ops)} thao tác.`, `The settled number before it is ${numE(q.p)}, so this must be at least <b>${numE(q.need)}</b>. That makes ${numE(q.ops)} operation${es(q.ops)} so far.`] : [`Đã lớn hơn số trước, không tốn thao tác nào. Vẫn là ${num(q.ops)}.`, `It is already larger than the one before, so nothing is spent. The count stays ${numE(q.ops)}.`], { F: q.F, i: q.i, p: q.p, ops: q.ops, lines: [1, 2, 3, 4] }));
    end([ups.length > 1 && ups.length < 9 ? `${ups.map(num).join(" + ")} = <b>${num(answer)}</b> thao tác.` : `Cần <b>${num(answer)}</b> thao tác.`, ups.length > 1 && ups.length < 9 ? `${ups.map(numE).join(" + ")} = <b>${numE(answer)}</b> operations.` : `<b>${numE(answer)}</b> operation${es(answer)} needed.`], ["Đi qua mảng một lần: <b>O(n)</b>. Chỉ nhớ số vừa chốt và tổng.", "One pass over the array: <b>O(n)</b>. Only the last settled number and the count are kept."], ["Khi mỗi lựa chọn chỉ ràng buộc phía sau, hãy <b>tham lam</b>: chọn giá trị nhỏ nhất còn hợp lệ, để phần còn lại dễ nhất.", "When a choice only constrains what comes later, be <b>greedy</b>: take the smallest valid value, which leaves the rest easiest."], { F, lines: [5] });
    return { answer, steps, A, top: Math.max(...F, ...N), as: num(answer) };
  },

  draw(st, g, { A, top, as, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("k", ["xanh: số ban đầu, cam: phần cộng thêm", "blue: original number, orange: added part"], { size: 13 });
    if (st.bad && st.bad.includes(true)) note("k2", ["đỏ: không lớn hơn số trước", "red: not larger than the one before"], { size: 13, c: "red" });
    y += 24; const H = 150, B = bars("b", st.F, H, (v, i) => (st.bad && st.bad[i] ? "red" : "g1"), { top, max: 60 });
    A.forEach((v, i) => { const h = B.base - B.Y(v), w = B.c - 8, up = st.F[i] - v; g.box("o" + i, B.X(i), B.base - h / 2, w, h, { t: "", r: 3, c: st.bad && st.bad[i] ? "red" : "g0", fill: "solid", on: st.i === i }); if (up > 0) g.text("u" + i, B.X(i), B.Y(st.F[i]) - 11, "+" + up, { size: 14, bold: true, c: "g1" }); });
    if (st.p !== undefined) g.line("lv", B.X(st.i - 1) - B.c / 2, B.Y(st.p), B.X(st.i) + B.c / 2, B.Y(st.p), { c: "g3", w: 2.4, dash: true, layer: 2 });
    if (st.p !== undefined) note("lg", [`nét đứt tím: mức ${st.p} phải vượt qua`, `purple dashes: the level ${st.p} to beat`], { size: 13, c: "g3" });
    if (st.ops !== undefined) note("op", [`số thao tác: ${st.ops}`, `operations: ${st.ops}`], { size: 16, bold: true, c: "g2" });
    if (st.done || st.show) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
